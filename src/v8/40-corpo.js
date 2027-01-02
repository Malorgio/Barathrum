/* ---------- V8.4 — CORPO ----------
   Cada pessoa era uma pilha de ~60 cilindros e esferas. Agora é UMA malha
   contínua, com ossos: as juntas antigas do jogo viram o esqueleto, então toda
   animação, arma e colisão continuam valendo. Roupa, armadura, rosto e cabelo
   são esculpidos por função a partir das medidas da pessoa. */
{
  const {mix,ss,clamp,rnd,fbm,hash2}=V8,PI=Math.PI,TAU=PI*2;
  const B={hips:0,waist:1,torso:2,neck:3,head:4,armL:5,elbowL:6,wristL:7,armR:8,elbowR:9,wristR:10,legL:11,kneeL:12,ankleL:13,legR:14,kneeR:15,ankleR:16};
  const col=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b];};
  const mul=(c,k)=>[c[0]*k,c[1]*k,c[2]*k],lerpC=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k)];
  /* canais de superfície: aspereza, metal, textura */
  const CH={pano:0,couro:1,metal:2,malha:3,pele:4,cabelo:5,pelo:6};

  /* ---- textura de detalhe: quatro relevos em uma imagem ---- */
  const DN=256,dd=new Uint8Array(DN*DN*4);
  {const per=(x,y,p)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),w=(a,b)=>hash2(((a%p)+p)%p+p*7.7,((b%p)+p)%p+p*2.9);
      return(w(i,j)*(1-u)+w(i+1,j)*u)*(1-v)+(w(i,j+1)*(1-u)+w(i+1,j+1)*u)*v;};
   for(let y=0;y<DN;y++)for(let x=0;x<DN;x++){const u=x/DN,v=y/DN,k=(y*DN+x)*4;
     const tx=u*32,ty=v*32,over=(Math.floor(tx)+Math.floor(ty))%2,fx=Math.abs(tx%1-0.5)*2,fy=Math.abs(ty%1-0.5)*2;
     const n=per(u*8,v*8,8)*0.5+per(u*24,v*24,24)*0.3+per(u*64,v*64,64)*0.2;
     dd[k]=255*clamp((over?1-fx*fx:1-fy*fy)*0.62+n*0.5,0,1);
     let w1=9,w2=9;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const cx=Math.floor(u*22)+i,cy=Math.floor(v*22)+j,hx=hash2((cx+22)%22,(cy+22)%22+5),hy=hash2((cx+22)%22+9,(cy+22)%22);
       const d=Math.hypot(u*22-cx-hx,v*22-cy-hy);if(d<w1){w2=w1;w1=d;}else if(d<w2)w2=d;}
     dd[k+1]=255*clamp(ss(0,0.34,w2-w1)*0.6+n*0.55,0,1);
     dd[k+2]=255*clamp(per(u*7,v*7,7)*0.55+per(u*90,v*5,90)*0.0+n*0.5,0,1);
     const row=Math.floor(v*20),mx=(u*20+(row%2)*0.5)%1-0.5,my=(v*20)%1-0.5,rr=Math.hypot(mx,my*0.9);
     dd[k+3]=255*clamp(1-Math.abs(rr-0.34)*5.5,0,1);}}
  const detT=new THREE.DataTexture(dd,DN,DN,THREE.RGBAFormat);detT.wrapS=detT.wrapT=THREE.RepeatWrapping;detT.magFilter=THREE.LinearFilter;
  detT.minFilter=THREE.LinearMipmapLinearFilter;detT.generateMipmaps=true;detT.anisotropy=4;detT.needsUpdate=true;
  const bU={det:{value:detT},uTime:V8.uTime,uWet:{value:0}};V8.bodyU=bU;
  /* chama na mão fica a um palmo do braço: a queda da luz não pode ir ao infinito perto da fonte, senão a manga vira uma mancha laranja. De longe a conta é a mesma */
  V8.luzMansa=THREE.ShaderChunk.lights_pars_begin.replace('1.0 / max( pow( lightDistance, decayExponent ), 0.01 )','1.0 / ( pow( lightDistance, decayExponent ) + 26.0 * exp( -1.1 * lightDistance ) )');if(V8.luzMansa===THREE.ShaderChunk.lights_pars_begin)console.warn('luz da mão sem freio');
  V8.bodyMat=function(ex,pre){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:1,side:THREE.DoubleSide,envMapIntensity:1});m.userData.v8a=true;
    const uH=ex||V8.H.uni();m.userData.ex=uH;m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,bU,uH);
      sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aS;attribute vec2 aFt;varying vec4 vS;varying vec2 vDu,vFt;varying vec3 vBp;uniform float uTime,uAnd;uniform vec3 uPano;\n'+V8.H.GLSL)
        .replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvec3 v8dp,v8dn;v8rosto(v8dp,v8dn);objectNormal=normalize(objectNormal+v8dn);')
        .replace('#include <begin_vertex>',`#include <begin_vertex>
          vS=aS;vDu=uv;vFt=aFt;vBp=position;transformed+=v8dp;
          /* pano solto: fica para trás de quem anda, ondula com o passo e respira parado. Na frente quase não recua, para não entrar na perna */
          if(aS.w<-.0004&&aS.w>-.0195){float k=clamp(-aS.w/.019,0.,1.);k*=k;float v=min(uAnd,6.5),t=uTime*(1.5+v*.9),f=position.z<0.?1.:.22;transformed.z-=k*f*(.030*v+(.008+.010*v)*sin(t*2.1+position.x*7.-position.y*5.));transformed.x+=k*(.007+.006*v)*sin(t*1.6+position.y*6.+position.z*4.);transformed.y+=k*f*.012*v;/* mola: arrancada, freada, curva e pouso chegam ao pano depois do corpo (50-andar) */transformed.x+=k*(uPano.x+uPano.y*position.z*3.);transformed.z+=k*(uPano.z-uPano.y*position.x*3.)*(position.z*uPano.z<0.?.45:1.);transformed.y+=k*.35*length(uPano.xz);}
          if(aS.w>0.5){float bt=fract(uTime*0.21+floor(aS.w)*0.137);float bl=smoothstep(0.0,0.012,bt)*(1.0-smoothstep(0.022,0.040,bt));transformed.y-=fract(aS.w)*0.034*bl;transformed.z+=fract(aS.w)*0.006*bl;}`)
        /* canela debaixo da saia: a menos de 10 cm do pano, o pano ganha */
        .replace('#include <project_vertex>','#include <project_vertex>\nif(aFt.x<-6.){vec4 q=projectionMatrix*vec4(mvPosition.xy,mvPosition.z-.10,1.);gl_Position.z=q.z/q.w*gl_Position.w;}');
      sh.fragmentShader=sh.fragmentShader.replace('#include <lights_pars_begin>',V8.luzMansa).replace('#include <common>',`#include <common>
        varying vec4 vS;varying vec2 vDu,vFt;varying vec3 vBp;uniform sampler2D det,uPele,uFios;uniform vec3 uPm;uniform float uWet;
        /* o tempo no rosto: vinco de testa, pé de galinha, bolsa, sulco do nariz, canto da boca, pescoço. p é o rosto aberto num plano (m) */
        uniform vec4 uRo,uCic[3];uniform vec2 uCiw[3];
        float gG(float d,float w){return exp(-d*d/(w*w));}
        float rug(vec2 p){float a=uRo.z;if(a<.04||abs(p.x)>.115)return 0.;float x=abs(p.x),y=p.y,e=uRo.x,o=uRo.y,s=uRo.w,h=0.;
          if(y>o+.028){for(int i=0;i<4;i++){float k=float(i);h-=gG(y-o-.038-.0105*k-.0021*sin(p.x*72.+s*9.+k*1.7)+x*x*1.3,.0010+.0006*a)*smoothstep(.052,.022,x+.007*sin(k*2.1+s*5.));}}
          if(y>o&&x<.016)h-=gG(x-.0065-(y-o-.02)*.12,.0012)*smoothstep(.006,.014,y-o)*smoothstep(.040,.026,y-o);
          vec2 q=vec2(x-e-.014,y-o);float r=length(q),n=atan(q.y,q.x+1e-5);if(r<.030)h-=.85*pow(.5+.5*cos(n*9.+s*3.),5.)*smoothstep(.003,.008,r)*smoothstep(.028,.012,r)*smoothstep(1.25,.75,abs(n));
          if(y<o&&y>o-.035){float d=y-o+.0125-20.*(x-e)*(x-e);float w=smoothstep(.020,.009,abs(x-e));h-=(.8*gG(d,.0013)+.45*gG(d+.0062,.0012))*w;}
          float t=clamp((.004-y)/.056,0.,1.);if(t>0.&&t<1.)h-=1.25*gG(x-mix(.0155,.031,pow(t,.8)),.0027)*smoothstep(0.,.14,t)*smoothstep(1.,.7,t);
          t=(-.042-y)/.032;if(t>0.&&t<1.)h-=.9*gG(x-mix(.0255,.0305,t),.0015)*smoothstep(0.,.2,t)*smoothstep(1.,.6,t);
          if(y<-.095)h-=.30*gG(mod(y+.004*sin(p.x*40.+s*6.),.021)-.0105,.0021);
          h-=smoothstep(.45,1.,a)*.13*smoothstep(.50,.72,texture2D(det,p*vec2(9.,3.)+s).b)*smoothstep(.022,.040,x);
          return h*smoothstep(.04,.80,a);}
        /* cicatriz: corte que fechou alto e liso, com ponto de agulha; ou queimadura, pele repuxada */
        vec2 cicf(vec2 p){float h=0.,c=0.;for(int i=0;i<3;i++){float w=uCiw[i].x;if(w<=0.)continue;vec4 q=uCic[i];vec2 u=q.zw-q.xy;float L=length(u),t=clamp(dot(p-q.xy,u)/(L*L),0.,1.);vec2 d=p-q.xy-u*t;float s=(d.x*u.y-d.y*u.x)/L+.0014*sin(t*8.+q.x*90.),D=max(abs(s),length(d)-.0014);
            if(uCiw[i].y>.5){float n=texture2D(det,p*4.).b*.6+texture2D(det,p*9.).b*.4,m=smoothstep(w,w*.45,length(d)+(n-.5)*.016);h+=m*(n-.5)*4.5;c=max(c,m*(.55+1.1*abs(n-.5)*2.));}
            else{float a=w*(.45+.75*sin(3.1416*clamp(t*.92+.04,0.,1.)));h+=.60*gG(D,a)-.18*gG(D-a*1.9,a*.8);c=max(c,gG(D,a*1.25));float pt=abs(fract(t*L/.0085)-.5);c=max(c,.55*step(abs(s),a*3.1)*step(a*2.,abs(s))*smoothstep(.16,.06,pt));}}return vec2(h,c);}
        float dH(vec2 u){float c=vS.z;vec4 d=texture2D(det,c>4.5?u*vec2(2.6,0.22):c>3.5?u*4.5:c<0.5?u*2.2:c<1.5?u*1.9:u);
          return c<0.5?d.r:c<1.5?d.g:c<2.5?d.b*0.55:c<3.5?d.a*1.5:c<4.5?d.g*0.11:c<5.5?d.r*0.8:d.g*1.6;}
        /* a escala do meio: vinco do pano, couro que cede, chapa batida */
        float mH(vec2 u){float c=vS.z;return c<1.6?texture2D(det,u*vec2(.62,.30)+.17).b*.65+texture2D(det,u*vec2(.33,.81)+.4).b*.35:texture2D(det,u*.9+.31).b;}
        float gQ(vec2 f){float br=step(10.,f.y);return pow(abs(sin(atan(f.x,f.y-br*20.)*mix(13.,5.,br))),.5);}
        float gH,gR=-1.0;vec3 gK;
        /* 7 fio de foto · 8 pele de foto · 9 olho */
        vec3 foto(vec3 c){if(vS.z>8.5){float r=length(vFt),a=atan(vFt.y,vFt.x);float f=texture2D(det,vec2(a*1.9,r*.35)).r*.6+texture2D(det,vec2(a*5.1,r*.2)).g*.4;
            vec3 b=mix(vec3(.56,.50,.46),vec3(.40,.20,.16),smoothstep(.55,1.0,r)*.55*(.4+f));vec3 i=gK*mix(.9,2.6,smoothstep(.16,.42,r))*(.55+.9*f);i*=1.0-.75*smoothstep(.38,.47,r);
            b=mix(i,b,smoothstep(.455,.50,r));b*=smoothstep(.155,.19,r);gR=.07;gH=.5;return b*(1.0-.32*smoothstep(-.05,.62,vFt.y))/max(gK,vec3(.001));} /* a cor do vértice multiplica depois */
          if(vS.z>7.5){vec3 q=texture2D(uPele,vFt).rgb/uPm;float l=dot(q,vec3(.3,.59,.11));gH=l;gR=vS.x+(1.0-l)*.12;vec3 o=c*mix(vec3(l),q,.85);
            if(vS.w>.01){float n=mix(.47,texture2D(det,vFt*vec2(148.,122.)).g*.5+texture2D(det,vFt*vec2(262.,234.)).r*.5,1.-smoothstep(1.2,3.2,length(vViewPosition)));/* o pelo rente é ponto fino de perto e sombra lisa de longe, nunca mancha */o=mix(o,vec3(.022,.016,.012),clamp(vS.w*2.0*smoothstep(.62,.30,n)+vS.w*1.25,0.,.92));}return o;}
          vec2 f=texture2D(uFios,vFt).rg;
          /* a borda do cabelo é fio, não recorte: onde a foto fica rala, cada fio acaba num ponto seu, no sentido em que ele sai da cabeça */
          if(f.g<.97){const vec2 px=vec2(1./3072.,1./1792.);float a0=texture2D(uFios,vFt+px*vec2(7.,0.),2.5).g-texture2D(uFios,vFt-px*vec2(7.,0.),2.5).g,a1=texture2D(uFios,vFt+px*vec2(0.,7.),2.5).g-texture2D(uFios,vFt-px*vec2(0.,7.),2.5).g;
            vec2 q=vFt*vec2(3072.,1792.),g=length(vec2(a0,a1))>.004?normalize(vec2(a0,a1)):vec2(0.,1.);float s=dot(q,vec2(-g.y,g.x)),n=fract(sin(floor(s*.42)*91.7)*437.5),m=fract(sin(floor(s*.16+3.)*57.3)*917.1);if(f.g<.10+.80*(n*.62+m*.38))discard;}
          float sn=vDu.x!=0.?texture2D(det,vDu*vec2(5.,.30)).r*.55+texture2D(det,vDu*vec2(13.,.7)+.3).g*.45:.5;sn=clamp((sn-.5)*2.1+.5,0.,1.);
          gH=f.r;gR=clamp(vS.x+(.5-sn)*.22,.45,1.);return c*(.10+pow(f.r*2.25,1.35)*.84)*(.48+1.04*sn);}`)
      .replace('#include <map_fragment>',`if(vS.w<-0.02){float hn=texture2D(det,vDu*vec2(3.1,0.22)).r*0.6+texture2D(det,vDu*vec2(7.3,0.5)).g*0.4;if(1.0+vS.w<0.16+hn*0.62)discard;}gH=dH(vDu);float gC=vS.z,gRe=0.;vec3 gRc=vec3(0.);
        float acol=gC>.2&&gC<.3?1.:0.;if(acol>.5){float q=gQ(vFt);diffuseColor.rgb*=.42+.62*q;}
        if(gC<.2&&vFt.y>5.){/* remendo: retalho torto, costurado à mão */vec2 i=floor(vFt),f=fract(vFt)-.5;vec3 a=fract(sin(vec3(dot(i,vec2(127.1,311.7)),dot(i,vec2(269.5,183.3)),dot(i,vec2(419.2,371.9))))*43758.5453);float c=cos(a.x*.9-.2),s=sin(a.x*.9-.2);vec2 q=mat2(c,s,-s,c)*(f-(a.yz-.5)*.36),d=abs(q)-vec2(.13+.10*a.y,.11+.11*a.z);float e=max(d.x,d.y);if(a.x<.42&&e<0.){gRe=1.;gRc=mix(vec3(.125,.108,.082),vec3(.070,.080,.092),step(.5,fract(a.y*7.)))*(.72+.5*gH);float pt=step(.45,fract((d.x>d.y?q.y:q.x)*26.));if(e>-.030&&e<-.016)gRc=mix(gRc,vec3(.30,.27,.20),pt);if(e>-.008)gRc*=.45;}}
        gK=vColor.rgb;if(gC>6.5)diffuseColor.rgb=foto(diffuseColor.rgb);else diffuseColor.rgb*=gC<0.5?0.70+gH*0.52:gC<1.5?0.66+gH*0.56:gC<2.5?0.74+gH*0.70:gC<3.5?0.30+gH*0.62:gC<4.5?0.95+gH*0.4:gC<5.5?0.55+gH*0.80:0.5+gH*0.5;
        if(gRe>.5)diffuseColor.rgb=gRc/max(vColor.rgb,vec3(.003));
        vec2 pR=vec2(vDu.x*.2,vDu.y/3.);float gV=0.,gVd=0.;if(gC>7.5&&gC<8.5&&vDu.x!=0.&&pR.y>-.17&&pR.y<.16){gVd=1.-smoothstep(3.,8.,length(vViewPosition));float a=uRo.z,rg=rug(pR);vec2 ci=cicf(pR);gV=rg+ci.x;
          diffuseColor.rgb*=1.+.30*rg;float x=abs(pR.x)-uRo.x,y=pR.y-uRo.y+.010;diffuseColor.rgb*=1.-vec3(.20,.28,.24)*(.25+.95*a)*exp(-(x*x*3800.+y*y*13000.));
          if(a>.3){float m=texture2D(det,pR*vec2(2.1,1.8)+uRo.w*3.).b,m2=texture2D(det,pR*vec2(5.3,4.7)+uRo.w).b;diffuseColor.rgb*=1.-vec3(.24,.34,.40)*smoothstep(.56,.70,m*.45+m2*.55)*smoothstep(.3,1.,a);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.10,.90,.86),smoothstep(.45,.7,m)*a*.6);}
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.42,1.12,1.10)+vec3(.030,.014,.012),clamp(ci.y,0.,1.)*.85);gR=mix(gR,.42,clamp(ci.y,0.,1.)*.6);}
        float gM=0.;if(gC<3.6){gM=mH(vDu);float su=smoothstep(.40,.72,texture2D(det,(gC<.5?vBp.xy*.42+vBp.z*vec2(.21,.13):vDu*.19)+.07).b),ri=texture2D(det,vDu*vec2(1.3,.42)+.6).g;
          if(gC<.5){diffuseColor.rgb*=mix(1.06,.80,su)*(.90+.20*gM);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.060,.050,.038)*(.6+gH),su*.20);}
          else if(gC<1.6){diffuseColor.rgb*=mix(1.06,.60,su)*(.76+.50*gM);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.7+vec3(.030,.024,.017),smoothstep(.66,.86,ri*.55+gM*.55)*.75);}
          else diffuseColor.rgb*=mix(1.05,.55,su*(1.-ri*.5));}
        diffuseColor.rgb*=mix(1.0,0.66,uWet*(gC>1.5&&gC<4.5||gC>7.5?0.2:1.0));`)
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=gR>=0.0?clamp(gR,.05,1.)*mix(1.,.62,gC<8.5?uWet:0.):clamp(vS.x+(0.5-gH)*(gC>1.5&&gC<2.5?0.34:0.10)+(gC<3.6?(.5-gM)*(gC<.5?.10:.42):0.),0.12,1.0)*mix(1.0,0.55,uWet);')
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=vS.y;')
      .replace('#include <normal_fragment_maps>',`{float st=gC<0.5?0.0024:gC<1.5?0.0038:gC<2.5?0.0022:gC<3.5?0.0060:gC<4.5?0.0018:gC<5.5?0.0060:0.011;
        float fd=1.0-smoothstep(5.0,16.0,length(vViewPosition));
        if(gC>6.5){if(fd>0.01&&gC<8.5){vec2 a=dFdx(vFt),b=dFdy(vFt);float hx,hy,k=gC>7.5?.00055*mix(.55,1.25,uRo.z):.0022;if(gC>7.5){vec3 w=vec3(.3,.59,.11)/uPm;hx=dot(texture2D(uPele,vFt+a).rgb,w)-gH;hy=dot(texture2D(uPele,vFt+b).rgb,w)-gH;}else{hx=texture2D(uFios,vFt+a).r-gH;hy=texture2D(uFios,vFt+b).r-gH;}
          hx*=k*fd;hy*=k*fd;if(gVd>.01){vec2 da=dFdx(vDu)*vec2(.2,.3333),db=dFdy(vDu)*vec2(.2,.3333);if(abs(da.x)+abs(db.x)<.02){hx+=(rug(pR+da)+cicf(pR+da).x-gV)*.00105*gVd;hy+=(rug(pR+db)+cicf(pR+db).x-gV)*.00105*gVd;}}vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*faceDirection;vec3 gr=sign(dt)*(hx*r1+hy*r2);normal=normalize(abs(dt)*normal-gr);}}
        else if(fd>0.01){vec2 dux=dFdx(vDu),duy=dFdy(vDu);float hx=(dH(vDu+dux)-gH)*st*fd,hy=(dH(vDu+duy)-gH)*st*fd;if(gC<3.6){float mk=(gC<.5?.009:gC<1.6?.018:.006)*(1.-smoothstep(12.,26.,length(vViewPosition)));hx+=(mH(vDu+dux)-gM)*mk;hy+=(mH(vDu+duy)-gM)*mk;}if(gC>.2&&gC<.3){float q0=gQ(vFt);hx+=clamp(gQ(vFt+dFdx(vFt))-q0,-.5,.5)*.009*fd;hy+=clamp(gQ(vFt+dFdy(vFt))-q0,-.5,.5)*.009*fd;}
          /* trama esticada de um lado só (emenda do pano) vira risca: ali o relevo some */{float ee=dot(dux,dux)+dot(duy,duy),iso=smoothstep(.14,.42,2.*abs(dux.x*duy.y-dux.y*duy.x)/max(ee,1e-12));hx*=iso;hy*=iso;}
          vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*faceDirection;
          vec3 gr=sign(dt)*(hx*r1+hy*r2);normal=normalize(abs(dt)*normal-gr);}}`);};
    if(pre){/* só a profundidade: a mesma conta de vértice e os mesmos recortes, sem pintura cara */const f=m.onBeforeCompile,g='float roughnessFactor=gR';m.onBeforeCompile=sh=>{f(sh);if(sh.fragmentShader.split(g).length!==2)throw new Error('corpo: gancho da profundidade');sh.fragmentShader=sh.fragmentShader.replace(g,`vec3 lz=vec3(.25),nz=normalize(vNormal);
#if NUM_HEMI_LIGHTS>0
lz+=mix(hemisphereLights[0].groundColor,hemisphereLights[0].skyColor,.5+.5*dot(nz,hemisphereLights[0].direction));
#endif
#if NUM_DIR_LIGHTS>0
lz+=directionalLights[0].color*.7*max(0.,dot(nz,directionalLights[0].direction));
#endif
gl_FragColor=vec4(diffuse*vColor.rgb*lz*RECIPROCAL_PI,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
return;`+g);};/* deixa a cor da peça com sol e céu, sem textura nem sombra: na aresta as duas passadas não cobrem os mesmos pontos do pixel, e sem tinta o fundo aparecia em pontos claros (02/01) */m.polygonOffset=true;m.polygonOffsetFactor=1;m.polygonOffsetUnits=2;m.name='corpoPre';}
    m.customProgramCacheKey=()=>pre?'v8corpo23tpre':'v8corpo22t';return m;};
  /* 28/12: o corpo do jogador pintava também o que ele mesmo esconde (avesso, camada de baixo): 16 a 20 ms no M1. Primeiro a profundidade, depois a pintura só do que se vê. A peça segue o corpo sozinha: malha, ossos e camada são os dele */
  V8.corpoPre=b=>{const m0=b.material,o=new THREE.SkinnedMesh(b.geometry,V8.bodyMat(m0.userData.ex,1)),liga=(k,get)=>Object.defineProperty(o,k,{configurable:true,enumerable:true,get,set(){}});o.bind(b.skeleton,b.bindMatrix);
    liga('geometry',()=>b.geometry);liga('skeleton',()=>b.skeleton);liga('layers',()=>b.layers);liga('boundingSphere',()=>b.boundingSphere);liga('castShadow',()=>false);liga('visible',()=>!V8.semPre&&b.material===m0);
    o.renderOrder=-20;o.name='corpoPre';o.userData.keep=o.userData.pre=true;b.add(o);return o;};

  /* cicatrizes, no mesmo plano do rosto: [x1,y1,x2,y2,largura,queimadura] */
  const CIC=V8.CIC={olho:[[.022,.072,.033,-.030,.0017]],face:[[.064,.012,.030,-.046,.0019]],boca:[[.011,-.016,.020,-.074,.0015]],nariz:[[-.028,.022,.024,.004,.0015]],testa:[[-.020,.094,.032,.058,.0017]],queixo:[[-.012,-.060,.026,-.078,.0016]],garra:[[.014,.072,.030,-.044,.0015],[.028,.076,.047,-.040,.0018],[.044,.066,.064,-.030,.0015]],queimado:[[.072,.030,.060,-.050,.030,1]]};
  const cicDe=V8.cicDe=sp=>{if(sp.kid)return[];const s=sp.seed??.5,R=rnd(Math.floor(s*77773)+31),q=R(),pe=sp.cic!==undefined?(sp.cic?1:0):sp.player?0:(sp.vida?.72:sp.fem?.12:.24)+(sp.old||0)*.14,K=Object.keys(CIC);if(q>=pe&&!sp.cic)return[];const L=sp.vida?K:['olho','boca','nariz','testa','queixo','face','queimado'];let n=sp.cic||L[Math.floor(R()*L.length)];const g=sp.cic?1:R()<.5?-1:1;let o=(CIC[n]||[]).map(c=>[c[0]*g,c[1],c[2]*g,c[3],c[4],c[5]||0]);if(!sp.cic&&sp.vida&&n!=='garra'&&R()<.35){const m=L[Math.floor(R()*L.length)];if(m!==n&&m!=='garra')o=o.concat(CIC[m].map(c=>[-c[0]*g,c[1],-c[2]*g,c[3],c[4],c[5]||0]));}return o.slice(0,3);};

  /* ---- construtor: anéis ligados, com peso por osso ---- */
  class Body{
    constructor(){this.p=[];this.u=[];this.c=[];this.s=[];this.si=[];this.sw=[];this.i=[];this.weld=[];this.id=[];this.ft=[];this.nf=[];}
    get n(){return this.p.length/3;}
    v(x,y,z,u,v,c,s,w,lid=0){this.p.push(x,y,z);this.u.push(u,v);this.c.push(c[0],c[1],c[2]);this.s.push(s[0],s[1],s[2],lid);
      const a=[0,0,0,0],b=[0,0,0,0];let t=0;for(let i=0;i<w.length&&i<4;i++){a[i]=w[i][0];b[i]=Math.max(0,w[i][1]);t+=b[i];}
      for(let i=0;i<4;i++)b[i]/=t||1;this.si.push(...a);this.sw.push(...b);this.id.push(0);this.ft.push(0,0);return this.n-1;}
    /* anéis: {y,x,z,rx,rz,w,c,s,e}; o.f(a,k,r)→[raio,dy,dz?]; o.a0/a1 para peças abertas; o.axis 'z' deita o tubo */
    tube(R,seg,o={}){const a0=o.a0??0,a1=o.a1??TAU,full=a1-a0>TAU-0.01,N=R.length,first=this.n;let L=0;
      for(let k=0;k<N;k++){const r=R[k];if(k){const q=R[k-1];L+=Math.hypot(r.y-q.y,(r.z||0)-(q.z||0),r.rx-q.rx);}
        for(let j=0;j<=seg;j++){const a=a0+(a1-a0)*j/seg,e=r.e||1;let sa=Math.sin(a),ca=Math.cos(a);
          if(e!==1){sa=Math.sign(sa)*Math.pow(Math.abs(sa),e);ca=Math.sign(ca)*Math.pow(Math.abs(ca),e);}
          const m=o.f?o.f(a,k/(N-1),r,k):null,f=m?(m[0]??1):1,dy=m?(m[1]||0):0;
          const x=(r.x||0)+sa*r.rx*f;let y=r.y+dy,z=(r.z||0)+ca*r.rz*f;
          if(o.axis==='z'){y=r.y+ca*r.rz*f;z=(r.z||0)+dy;}
          const c=o.c?o.c(a,k/(N-1),r):(r.c||[0.5,0.5,0.5]);const w=o.w?o.w(x,y,z,r,k/(N-1)):r.w;
          this.v(x,y,z,a/TAU*Math.max(1,Math.round((R[0].rx+R[N-1].rx)*3.2*4))*(o.uk||1),L*4*(o.uk||1),c,r.s||o.s,w,o.lid?o.lid(k/(N-1)):0);}}
      for(let k=0;k<N-1;k++)for(let j=0;j<seg;j++){const a=first+k*(seg+1)+j,b=a+seg+1;if(o.axis==='z')this.i.push(a,a+1,b+1,a,b+1,b);else this.i.push(a,b,b+1,a,b+1,a+1);}
      if(full)for(let k=0;k<N;k++)this.weld.push([first+k*(seg+1),first+k*(seg+1)+seg]);
      return first;}
    /* elipsoide (ou calota) com polo em qualquer direção */
    ball(c,r,o={}){const sa=o.sa||10,sb=o.sb||6,p0=o.p0??0,p1=o.p1??PI,d=o.dir||[0,1,0],first=this.n;
      const D=new THREE.Vector3(...d).normalize(),X=new THREE.Vector3(Math.abs(D.y)>0.9?0:0,Math.abs(D.y)>0.9?0:1,Math.abs(D.y)>0.9?1:0).cross(D).normalize(),Z=X.clone().cross(D);
      for(let k=0;k<=sb;k++)for(let j=0;j<=sa;j++){const q=k/sb,ph=p0+(p1-p0)*q,a=(o.a0||0)+((o.a1??TAU)-(o.a0||0))*j/sa,f=o.f?o.f(a,q):1;
        const s=Math.sin(ph)*f,h=Math.cos(ph)*f,ux=X.x*Math.cos(a)*s+Z.x*Math.sin(a)*s+D.x*h,uy=X.y*Math.cos(a)*s+Z.y*Math.sin(a)*s+D.y*h,uz=X.z*Math.cos(a)*s+Z.z*Math.sin(a)*s+D.z*h;
        const x=c[0]+ux*r[0],y=c[1]+uy*r[1],z=c[2]+uz*r[2];
        this.v(x,y,z,a*r[0]*4,q*r[1]*9,o.cf?o.cf(q,a):o.c,o.s,o.wf?o.wf(x,y,z,q):o.w,o.lid?o.lid(q):0);}
      for(let k=0;k<sb;k++)for(let j=0;j<sa;j++){const a=first+k*(sa+1)+j,b=a+sa+1;this.i.push(a,b+1,b,a,a+1,b+1);}
      if((o.a1??TAU)-(o.a0||0)>6.28)for(let k=0;k<=sb;k++)this.weld.push([first+k*(sa+1),first+k*(sa+1)+sa]);}
    build(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setIndex(this.i);g.computeVertexNormals();
      const N=g.attributes.normal;for(const [a,b] of this.weld){const x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(b,x/l,y/l,z/l);}
      for(const[i,x,y,z]of this.nf)N.setXYZ(i,x,y,z);
      g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));
      g.setAttribute('aS',new THREE.Float32BufferAttribute(this.s,4));g.setAttribute('aFt',new THREE.Float32BufferAttribute(this.ft,2));g.setAttribute('aId',new THREE.Float32BufferAttribute(this.id,1));g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(this.si,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(this.sw,4));
      g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,1.15,0),1.9);return g;}
  }

  /* ---- reproporção: pernas de gente, ombro de gente ---- */
  const HUM={hips:1.16,leg:[0.125,-0.03],knee:-0.53,ankle:-0.50,waist:0.12,torso:0.22,arm:[0.250,0.30],elbow:-0.40,wrist:-0.36,neck:0.355,head:0.095};
  const ANAO={hips:0.80,leg:[0.155,-0.03],knee:-0.35,ankle:-0.32,waist:0.12,torso:0.20,arm:[0.335,0.28],elbow:-0.32,wrist:-0.28,neck:0.37,head:0.10};
  function reprop(k,J,m,wd){k.hipsBaseY=m.hips;k.torsoBaseY=m.torso;k.hips.position.set(0,m.hips,0);k.waist.position.set(0,m.waist,0);k.torso.position.set(0,m.torso,0);
    k.legL.position.set(-m.leg[0],m.leg[1],0);k.legR.position.set(m.leg[0],m.leg[1],0);J.kneeL.position.set(0,m.knee,0);J.kneeR.position.set(0,m.knee,0);J.ankleL.position.set(0,m.ankle,0);J.ankleR.position.set(0,m.ankle,0);
    k.armL.position.set(-m.arm[0]*wd,m.arm[1],0);k.armR.position.set(m.arm[0]*wd,m.arm[1],0);J.elbowL.position.set(0,m.elbow,0);J.elbowR.position.set(0,m.elbow,0);J.wristL.position.set(0,m.wrist,0);J.wristR.position.set(0,m.wrist,0);
    k.neck.position.set(0,m.neck,0);k.head.position.set(0,m.head,0);}

  const SKINS=[0xc39a7c,0xa97c5e,0x8a6148,0xd09c77,0x6d4a36,0xb88a6a],HAIR=[0x2a1d14,0x4a3220,0x6b4a2c,0x17120e,0x8b8378,0x7a3f22];
  const S_={pano:[0.96,0,CH.pano],la:[1,0,CH.pelo],couro:[0.70,0,CH.couro],pele:[0.62,0,CH.pele],cabelo:[0.90,0,CH.cabelo],aco:[0.36,0.92,CH.metal],ferro:[0.56,0.85,CH.metal],malha:[0.42,0.80,CH.malha],pelo:[1,0,CH.pelo],osso:[0.7,0,CH.pele]};
  const C_={couro:col(0x5a3d28),couroE:col(0x33231a),aco:col(0xa9adb2),acoE:col(0x6d7177),bronze:col(0x9a7444),ferro:col(0x5e5b57),ferrugem:col(0x6d4630),linho:col(0x9c8d72),palha:col(0xa08548),pelo:col(0x5c4834),osso:col(0xb9ab90)};

  V8.buildBody=function(m,sp){
    if(sp.rosto)sp={...sp,beard:0,stub:0};/* a cabeça vem de 89mc: aqui fica só o pescoço */const b=new Body(),r=rnd(Math.floor((sp.seed??0.5)*99991)+7),CH_=sp.hum&&(sp.player||sp.cheia),FN=CH_?1.6:1,lo=CH_?1.5:sp.lo>1?0.46:sp.lo?0.72:1,SG=n=>Math.max(6,Math.round(n*lo));
    const g=sp.girth??1,bel=(sp.belly??0)*(sp.hum?0.35:1),fem=sp.fem?1:0,wd=sp.wide??1,old=sp.old??0;
    const yH=m.hips,yW=yH+m.waist,yT=yW+m.torso,yS=yT+m.arm[1],yN=yT+m.neck,yHd=yN+m.head,yL=yH+m.leg[1],yK=yL+m.knee,yA=yK+m.ankle,yE=yS+m.elbow,yWr=yE+m.wrist;
    const hu=sp.hum,ax=m.arm[0]*wd,lx=m.leg[0],dw=sp.dwarf?1.28:1,G=hu?dw:g*dw;
    /* peleHex: a pele das cabeças novas, pela conta de V8.rostos.tinge, para mão, pescoço e rosto saírem da mesma cor */
    const skin=sp.peleHex!==undefined?mul(col(sp.peleHex),1/1.55):mul(col(SKINS[sp.skin??Math.floor(r()*SKINS.length)]),mix(0.86,1.06,r())*(sp.deadSkin?0.62:1));if(sp.deadSkin){skin[1]*=1.06;skin[2]*=1.14;}
    const hairC=col(sp.hairHex??HAIR[old>0.6?4:Math.floor(r()*4)]);
    const c1=sp.c1||col(0x4a4034),c2=sp.c2||mul(c1,0.68),c3=sp.c3||lerpC(c1,[0.2,0.16,0.11],0.5);
    /* pesos */
    const wTor=y=>y>yT+0.02?[[B.torso,1]]:y>yW?[[B.torso,ss(yW-0.02,yT+0.04,y)],[B.waist,1-ss(yW-0.02,yT+0.04,y)]]:[[B.waist,ss(yH-0.04,yW+0.02,y)],[B.hips,1-ss(yH-0.04,yW+0.02,y)]];
    const wSkirt=(x,y)=>{if(y>yH)return wTor(y);const t=ss(yH,yK+0.05,y)*0+ss(yH+0.02,yH-0.42,y)*0.78,s=ss(-0.09,0.09,x),kn=ss(yK+0.05,yA,y)*0;return[[B.hips,1-t],[B.legR,t*s],[B.legL,t*(1-s)]];};
    const armW=(s,y)=>{const A=s<0?B.armL:B.armR,E=A+1,W=A+2;if(y>yE+0.07)return[[A,1]];if(y>yE-0.07){const q=ss(yE+0.07,yE-0.07,y);return[[A,1-q],[E,q]];}
      if(y>yWr+0.03)return[[E,1]];const q=ss(yWr+0.03,yWr-0.02,y);return[[E,1-q],[W,q]];};
    const shW=(s,x,y)=>{const q=ss(ax-0.10,ax+0.005,Math.abs(x))*ss(yS+0.16,yS+0.02,y)*0.9+0.1*ss(ax-0.1,ax,Math.abs(x));const w=armW(s,y);return q>0.98?w:[[B.torso,1-q],...w.map(e=>[e[0],e[1]*q])];};
    const legW=(s,y)=>{const A=s<0?B.legL:B.legR,K=A+1,F=A+2;if(y>yL-0.04){const q=ss(yL+0.10,yL-0.04,y);return[[B.hips,1-q],[A,q]];}
      if(y>yK+0.115)return[[A,1]];if(y>yK-0.095){const q=ss(yK+0.115,yK-0.095,y);return[[A,1-q],[K,q]];}
      if(y>yA+0.07)return[[K,1]];const q=ss(yA+0.07,yA+0.0,y);return[[K,1-q],[F,q]];};
    /* ---- medidas do tronco, usadas por corpo, roupa e couraça ---- */
    const TP=[[yL-0.06,0.170,0.140,0],[yH+0.00,0.205+fem*0.014,0.150,-0.006],[yH+0.07,0.200+fem*0.006,0.142,-0.004],[yW+0.04,0.172-fem*0.016,0.126,0.004],[yT-0.05,0.178-fem*0.010,0.130,0.008],[yT+0.05,0.200,0.146,0.010],
      [yT+0.15,0.222,0.160,0.010],[yT+0.235,0.232,0.152,0.002],[yS+0.005,0.226,0.126,-0.010],[yS+0.055,0.172,0.100,-0.014],[yS+0.088,0.126,0.090,-0.014],[yN+0.03,0.072,0.074,-0.004]];
    /* medidas do corpo humano: raio por altura e direção, recentrado */
    const TN=hu&&(()=>{const n=hu.lv.length,M=hu.m0,hy=M.hips,ht=hy+M.waist+M.torso,L=[[hy+M.leg[1],yL],[hy,yH],[ht,yT],[ht+M.arm[1],yS],[ht+M.neck,yN]],mp=y=>{let i=0;while(i<3&&y>L[i+1][0])i++;return L[i][1]+(y-L[i][0])*(L[i+1][1]-L[i][1])/(L[i+1][0]-L[i][0]);},o=[];
      for(let j=0;j<n;j++){const t=hu.tr.subarray(j*17,j*17+17),zc=(t[0]-t[16])/2,pts=[];for(let k=0;k<17;k++){const a=k/16*PI,x=Math.sin(a)*t[k],z=Math.cos(a)*t[k]-zc;pts.push([Math.atan2(x,z),Math.hypot(x,z)]);}pts.sort((a,b)=>a[0]-b[0]);
        const rc=[];for(let k=0;k<17;k++){const a=k/16*PI;let i=0;while(i<15&&pts[i+1][0]<a)i++;const A=pts[i],C=pts[i+1];rc.push(mix(A[1],C[1],clamp((a-A[0])/Math.max(1e-4,C[0]-A[0]),0,1)));}o.push({y:mp(hu.lv[j]),zc,rc,rx:rc[8],rz:(rc[0]+rc[16])/2});}
      return o.sort((a,b)=>a.y-b.y);})();
    const tnAt=y=>{let i=0;while(i<TN.length-2&&y>TN[i+1].y)i++;return[TN[i],TN[i+1],clamp((y-TN[i].y)/Math.max(1e-4,TN[i+1].y-TN[i].y),0,1)];},raio=(rc,a)=>{const q=Math.abs(a)/PI*16,i=Math.min(15,Math.floor(q));return mix(rc[i],rc[i+1],q-i);};
    const torsoAt=y=>{if(hu){const[A,C,q]=tnAt(y),be=bel*Math.exp(-Math.pow((y-(yW+0.06))/0.15,2)),sw=y>yT+0.1?mix(1,wd,ss(yT,yS,y)*(1-ss(yS+0.04,yN,y))):1;return{rx:mix(A.rx,C.rx,q)*dw*sw+be*0.05,rz:mix(A.rz,C.rz,q)*dw+be*0.07,z:mix(A.zc,C.zc,q)*dw+be*0.045};}
      let i=0;while(i<TP.length-2&&y>TP[i+1][0])i++;const A=TP[i],C=TP[i+1],q=clamp((y-A[0])/(C[0]-A[0]),0,1),be=bel*Math.exp(-Math.pow((y-(yW+0.06))/0.15,2));
      const sw=y>yT+0.1?mix(1,wd,ss(yT,yS,y)*(1-ss(yS+0.04,yN,y))):1;return{rx:mix(A[1],C[1],q)*mix(G,dw,ss(yS,yN,y))*sw+be*0.05,rz:mix(A[2],C[2],q)*mix(G,dw,ss(yS,yN,y))+be*0.07,z:mix(A[3],C[3],q)+be*0.045};};
    const chestF=(a,y)=>{if(hu){const[A,C,q]=tnAt(Math.max(y,yL-0.05)),rx=mix(A.rx,C.rx,q),rz=mix(A.rz,C.rz,q),x=Math.sin(a)*rx,z=Math.cos(a)*rz,h=Math.atan2(x,z);return mix(1,mix(raio(A.rc,h),raio(C.rc,h),q)/Math.hypot(x,z),0.92);}const f=Math.cos(a),s=Math.sin(a);let k=1;const up=Math.exp(-Math.pow((y-(yT+(fem?0.155:0.19)))/(fem?0.062:0.075),2));
      if(f>0)k+=up*(fem?0.17:0.065)*Math.exp(-Math.pow((Math.abs(s)-0.46)/0.26,2));if(f<0)k+=0.05*Math.exp(-Math.pow((y-(yT+0.22))/0.09,2))*Math.exp(-Math.pow((Math.abs(s)-0.5)/0.3,2))-0.05*Math.exp(-Math.pow(s/0.16,2));return k;};
    const ringsT=(y0,y1,n,inf,c,s,skirt)=>{const R=[];for(let i=0;i<n;i++){const y=mix(y0,y1,i/(n-1)),t=torsoAt(Math.max(y,yL-0.05));const fl=skirt?Math.max(0,(yH-y))*skirt:0;
      R.push({y,z:t.z,rx:t.rx+inf+fl,rz:t.rz+inf+fl*1.05,c:mul(c,0.82+0.18*ss(y0-0.1,y0+0.25,y)),s});}return R;};
    const wT=(x,y)=>{if(y<yH)return wSkirt(x,y);const q=ss(ax-0.10,ax+0.03,Math.abs(x))*ss(yT+0.12,yS,y)*0.55,w=wTor(y);return q>0.01?[...w.map(e=>[e[0],e[1]*(1-q)]),[x<0?B.armL:B.armR,q]]:w;};
    /* camada de tronco: serve para camisa, gibão, cota, couraça */
    const coat=(y0,y1,inf,c,s,o={})=>b.tube((hu&&y1>yS+0.08?(y1=yN-0.022):0,ringsT(y0,y1,Math.round((o.n||Math.max(7,Math.round((y1-y0)/0.062)))*FN),inf,c,s,o.flare??0.16)),SG(o.seg||26),{a0:o.a0,a1:o.a1,uk:o.uk,
      w:(x,y)=>wT(x,y),c:o.c,f:(a,q,R)=>{let k=chestF(a,R.y)*(o.f?o.f(a,q,R):1);const fo=R.y<yW?ss(yW,y0,R.y)*(o.fold??0.06):0;if(fo)k+=fo*(Math.sin(a*9+sp.seed*20)*0.6+Math.sin(a*5+1.7)*0.5);return[k,o.dy?o.dy(a,q):0];}});
    const mbAt=(T,n,f)=>{f=clamp(f,0,n-1.001);const i=Math.floor(f),q=f-i,L=new Float32Array(16);for(let k=0;k<16;k++)L[k]=mix(T[i*16+k],T[i*16+16+k],q);return L;};
    const brL=y=>mbAt(hu.br,11,y>yE?clamp(((yS-y)/(yS-yE)-0.04)/0.96*5,0,5):5+clamp(((yE-y)/(yE-yWr)-0.03)/0.96,0,1)*5),pnL=y=>mbAt(hu.pn,13,y>yK?clamp(((yL-y)/(yL-yK)-0.04)/0.96*6,0,6):6+clamp(((yK-y)/(yK-yA)-0.03)/0.96,0,1)*6);
    const mbF=(L,s,a)=>{const rx=(L[4]+L[12])/2,rz=(L[0]+L[8])/2,x=Math.sin(a)*rx,z=Math.cos(a)*rz;let h=Math.atan2(x*s,z);if(h<0)h+=TAU;const q=h/TAU*16,i=Math.floor(q)%16;return mix(L[i],L[(i+1)%16],q%1)/Math.hypot(x,z);};
    const sleeve=(s,y0,y1,inf,c,S,o={})=>{const R=[],n=Math.round((o.n||9)*FN);for(let i=0;i<n;i++){const y=mix(y0,y1,i/(n-1)),rr=armR_(y);const tp=ss(-0.01,0.105,y-yS),cu=hu&&y>yS?Math.sqrt(Math.max(0.02,1-Math.pow((y-yS)/0.104,2))):1;R.push({x:s*(ax-tp*(hu?0.060:0.085)),y:y-(hu&&y>yS?(y-yS)*0.30:0),rx:(rr[0]+inf)*(hu?cu:i===0&&y>yS+0.08?0.12:1)+(o.flare||0)*Math.pow(i/(n-1),2),rz:(rr[1]+inf)*(hu?mix(1,cu,0.8):i===0&&y>yS+0.08?0.12:1)+(o.flare||0)*Math.pow(i/(n-1),2),c:mul(c,o.lip&&(i===0||i===n-1)?0.6:0.80+0.2*Math.sin(i*1.7+sp.seed*9)*0.5+0.1),s:S});}
      b.tube(R,SG(o.seg||14),{a0:o.a0,a1:o.a1,w:(x,y)=>shW(s,x,y),f:(a,q,R)=>{const w=o.f?o.f(a,q,R):[1+(o.wr??0.035)*Math.sin(q*21+a*2)];return hu?[(w[0]??1)*mix(1,mbF(brL(R.y),s,a),ss(yS+0.06,yS-0.03,R.y)),w[1]||0]:w;}});};
    const brk=1;const AR=[[yS+0.105,0.030,0.030],[yS+0.085,0.060,0.060],[yS+0.045,0.076,0.080],[yS-0.02,0.081,0.086],[yS-0.12,0.073,0.079],[yE+0.10,0.070,0.074],[yE,0.060,0.062],[yE-0.09,0.066,0.062],[yE-0.2,0.054,0.050],[yWr+0.02,0.038,0.034],[yWr-0.02,0.037,0.030]];
    function armR_(y){if(hu){const L=brL(y),k=dw*(y>yS?mix(1,0.36,Math.pow(clamp((y-yS)/0.105,0,1),1.7)):1);return[(L[4]+L[12])/2*k,(L[0]+L[8])/2*k];}let i=0;while(i<AR.length-2&&y<AR[i+1][0])i++;const A=AR[i],C=AR[i+1],q=clamp((A[0]-y)/(A[0]-C[0]),0,1),k=mix(1,G,0.75)*(fem?0.88:1);return[mix(A[1],C[1],q)*k,mix(A[2],C[2],q)*k];}
    const LR=[[yL+0.06,0.132,0.140,0],[yL-0.06,0.118,0.128,0.002],[yL-0.22,0.100,0.110,0.006],[yK+0.08,0.076,0.084,0.006],[yK,0.070,0.076,0.010],[yK-0.10,0.072,0.078,-0.010],[yK-0.19,0.072,0.080,-0.018],[yA+0.14,0.046,0.052,-0.008],[yA+0.04,0.042,0.050,-0.004]];
    const legR_=y=>{if(hu){const L=pnL(y),k=dw*(y>yL?1.04:1);return[(L[4]+L[12])/2*k,(L[0]+L[8])/2*k,0];}let i=0;while(i<LR.length-2&&y<LR[i+1][0])i++;const A=LR[i],C=LR[i+1],q=clamp((A[0]-y)/(A[0]-C[0]),0,1),k=mix(1,G,0.8)*(y>yK?1+fem*0.05:1);return[mix(A[1],C[1],q)*k,mix(A[2],C[2],q)*k,mix(A[3],C[3],q)];};
    const legT=(s,y0,y1,inf,c,S,o={})=>{const R=[],n=Math.round((o.n||12)*FN);for(let i=0;i<n;i++){const q=i/(n-1),y=mix(y0,y1,q),L=legR_(y);R.push({x:s*lx,y,z:L[2],rx:L[0]+inf+(o.flare||0)*(1-q),rz:L[1]+inf+(o.flare||0)*(1-q),c:mul(c,(o.lip&&(i===0||i===n-1)?0.6:1)*mix(0.95,0.72,ss(yK,yA,y)*(o.mud??1))),s:S});}
      b.tube(R,SG(o.seg||14),{a0:o.a0,a1:o.a1,w:(x,y)=>legW(s,y),f:(a,q,R)=>{const w=o.f?o.f(a,q,R):[1+(o.wr??0.03)*Math.sin(q*26+a*2+s)];return hu?[(w[0]??1)*mix(1,mbF(pnL(R.y),s,a),ss(yL+0.04,yL-0.10,R.y)),w[1]||0]:w;}});};
    /* malha pronta do corpo humano: copia só os vértices usados no nível pedido */
    const malha=(T,put,flip)=>{const M=new Map();for(let i=0;i<T.length;i+=3)for(const q of flip?[0,2,1]:[0,1,2]){const v=T[i+q];let n=M.get(v);if(n===undefined){n=put(v);M.set(v,n);}b.i.push(n);}return M;};
    const HL=CH_?0:sp.lo>1?2:sp.player?0:sp.lo?1:2;
    /* malha cheia: cada canto traz a sua coordenada da foto; a costura é soldada depois */
    const cheia=(Q,put,flip,ok)=>{const M=new Map(),V1=new Map(),T=Q.t,U=Q.u,uv=Q.uv;for(let i=0;i<T.length;i+=3){if(ok&&!(ok(T[i])&&ok(T[i+1])&&ok(T[i+2])))continue;for(const q of flip?[0,2,1]:[0,1,2]){const v=T[i+q],u=U[i+q],k=v*8192+u;let n=M.get(k);
        if(n===undefined){n=put(v);M.set(k,n);b.ft[n*2]=uv[u*2]/65535;b.ft[n*2+1]=uv[u*2+1]/65535;const a=V1.get(v);if(a===undefined)V1.set(v,n);else b.weld.push([a,n]);}b.i.push(n);}}};
    const SP=[0.52,0,8];
    const foot=(s,c,S,o={})=>{if(CH_&&sp.bare&&!o.lam){const F=s<0?B.ankleL:B.ankleR,P=hu.pes,A=s<0?B.kneeL:B.kneeR;cheia(V8.H.cheia.pe,v=>{const y=P[v*3+1]*dw,k=ss(0.10,0.17,y);return b.v(s*lx+P[v*3]*dw*s,y,P[v*3+2]*dw,0,0,mul(c,0.62+0.38*ss(0,0.05,y)),SP,[[F,1-k],[A,k]]);},s<0,sp.traje&&(v=>P[v*3+1]*dw<.21));return;}
      if(hu&&sp.bare&&!o.lam){const F=s<0?B.ankleL:B.ankleR,P=hu.pes,A=s<0?B.kneeL:B.kneeR;malha(V8.H.pe(sp.player?520:260),v=>{const x=P[v*3]*dw*s,y=P[v*3+1]*dw,z=P[v*3+2]*dw;const k=ss(0.10,0.17,y),d=0.62+0.38*ss(0,0.07,y);
        const n=b.v(s*lx+x,y,z,x*3,z*3+y*3,mul(c,d),S,[[F,1-k],[A,k]]);return n;},s<0);return;}const F=s<0?B.ankleL:B.ankleR,k=dw*(o.k||1),R=[[-0.085,0.045,0.026,0.050],[-0.07,0.055,0.042,0.058],[-0.02,0.058,0.046,0.068],[0.05,0.058,0.050,0.060],[0.12,0.046,0.058,0.046],[0.18,0.036,0.054,0.036],[0.225+(o.toe||0)*0.5,0.028,0.038,0.026],[0.245+(o.toe||0),0.022,0.010,0.012]].map((f,i)=>({x:s*(lx+0.006),y:f[1]*k,z:f[0]*k,rx:f[2]*k,rz:Math.min(f[3],f[1])*k,c:mul(c,i%2&&o.lam?0.7:0.86),s:S,w:[[F,1]]}));
      b.tube(R,SG(12),{axis:'z',f:(a,q,R)=>[Math.cos(a)<-0.3?1:1]});b.tube(R.map(f=>({...f,rx:f.rx*1.05,rz:0.011,y:0.011,c:mul(C_.couroE,0.5)})),SG(12),{axis:'z'});};
    const hand=(s,c,S,o={})=>{const W=s<0?B.wristL:B.wristR,x=s*ax,k=dw*(fem?0.9:1),w=[[W,1]],y=yWr;
      if(CH_){const P=hu.mao,A=s<0?B.elbowL:B.elbowR,k=dw,gl=S!==S_.pele,La=-hu.m0.wrist/1.05,Lb=-hu.m0.elbow/1.06,lim=!gl&&sp.rolled?La+0.07:0.07;
        cheia(V8.H.cheia.mao,v=>{const X=P[v*3]*k,Y=P[v*3+1],Z=P[v*3+2]*k,y1=Y<0?yWr+Y*k:Y<La?yWr+Y/La*(yE-yWr):yE+(Y-La)/Lb*(yS-yE),q=ss(-0.01,0.05,Y),un=ss(-0.15,-0.19,Y);
          const n=b.v(x+s*X*(gl?1.10:1),y1,Z*(gl?1.10:1),X*6+0.3,Y*6,gl?mul(c,0.8+0.3*ss(-0.1,0,Y)):lerpC(lerpC(c,[c[0]*1.05,c[1]*0.86,c[2]*0.82],un*0.3),[0.26,0.045,0.032],sp.ferida?0.75*ss(0.0,0.022,Y)*ss(0.112,0.075,Y)*ss(0.36,0.62,fbm(X*46+3,Y*60+Z*46,3)):0),gl?S:SP,Y>0.05?armW(s,y1):[[W,1-q],[A,q]]);(b.dd=b.dd||[]).push([n,v,s]);return n;},s<0,v=>P[v*3+1]<lim);return;}
      if(hu){const P=hu.mao,A=s<0?B.elbowL:B.elbowR,k=dw,gl=S!==S_.pele,inf=gl?1.10:1;malha(V8.H.mao(sp.player?820:420),v=>{const X=P[v*3]*k,Y=P[v*3+1]*k,Z=P[v*3+2]*k,q=ss(-0.01,0.05,Y),un=ss(-0.15,-0.19,Y);
          const n=b.v(x+s*X*inf,y+Y,Z*inf,X*6+0.3,Y*6,gl?mul(c,0.8+0.3*ss(-0.1,0,Y)):lerpC(mul(c,0.97),[c[0]*1.05,c[1]*0.80,c[2]*0.74],un*0.35+0.12*ss(0.02,-0.09,Y)),S,[[W,1-q],[A,q]]);(b.dd=b.dd||[]).push([n,v,s]);return n;},s<0);return;}
      b.tube([[0.02,0.034,0.026],[-0.03,0.036,0.026],[-0.065,0.044,0.024],[-0.095,0.043,0.020],[-0.108,0.036,0.014]].map(f=>({x,y:y+f[0]*k,z:0.004,rx:f[2]*k,rz:f[1]*k,c,s:S,w})),SG(10));
      if(sp.lo>1)return;for(let i=0;i<4;i++){const z=(-0.030+i*0.0205)*k,l=[0.068,0.082,0.086,0.074][i]*k,cu=o.curl??0.55;
        b.tube([0,0.34,0.68,1].map((q,j)=>({x:x-s*Math.sin(q*cu*1.6)*l*0.62,y:y-0.10*k-Math.cos(q*cu)*q*l,z,rx:(0.0112-q*0.0030)*k,rz:(0.0110-q*0.0028)*k,c:mul(c,j===3?1.1:0.94),s:S,w})),6);}
      b.tube([0,0.4,0.75,1].map(q=>({x:x-s*(0.012+q*0.022)*k,y:y-(0.030+q*0.066)*k,z:(0.036+Math.sin(q*1.9)*0.022)*k,rx:(0.0135-q*0.004)*k,rz:(0.0140-q*0.004)*k,c,s:S,w})),6);};
    /* ---- peças de armadura reutilizáveis ---- */
    const plate=(c,s,o={})=>coat(o.y0??yW+0.02,yS+0.035,o.inf??0.034,c,s,{seg:28,fold:0,flare:0,n:11,f:(a,q,R)=>{const f=Math.cos(a);return 1+(f>0.5?(f-0.5)*(o.ridge??0.14)*ss(0,0.4,q)*ss(1.02,0.7,q):0)+(q<0.06?0.06:0);},c:(a,q,R)=>mul(c,(q<0.07||q>0.95?0.55:1)*(0.86+0.14*Math.cos(a*2)))});
    const pauld=(c,s,k=1,n=4)=>{for(const sx of[-1,1])for(let i=0;i<n;i++){const t=i/Math.max(1,n-1),rr=(0.128-0.004*i)*k*mix(1,G,0.6);
      b.ball([sx*(ax+0.006),yS-0.012-t*0.085*k,-0.004],[rr,rr*0.98,rr*1.10],{dir:[sx*0.62,0.80,0],p0:i?0.95:0,p1:i?1.42:1.18,sa:SG(16),sb:i?2:5,c,s,cf:(q)=>mul(c,(i?q>0.6:q>0.85)?0.52:0.95),wf:(x,y,z)=>{const q=0.35+0.65*t;return[[B.torso,1-q],[sx<0?B.armL:B.armR,q]];}});}};
    const vamb=(c,s,inf=0.016)=>{for(const sx of[-1,1]){sleeve(sx,yE-0.05,yWr+0.035,inf,c,s,{n:6,flare:0.005,lip:1,f:(a)=>[1+0.05*Math.max(0,Math.cos(a))]});
      b.ball([sx*ax,yE,-0.004],[0.082,0.082,0.086],{dir:[0,0.1,-1],p1:1.5,sa:SG(12),sb:4,s,cf:q=>mul(c,q>0.8?0.5:1),w:[[sx<0?B.armL:B.armR,0.5],[sx<0?B.elbowL:B.elbowR,0.5]]});
      b.ball([sx*(ax+0.045),yE,0.0],[0.030,0.060,0.062],{dir:[sx,0,0],p1:1.5,sa:SG(10),sb:2,c:mul(c,0.8),s,w:[[sx<0?B.armL:B.armR,0.5],[sx<0?B.elbowL:B.elbowR,0.5]]});}};
    const rere=(c,s)=>{for(const sx of[-1,1])sleeve(sx,yS-0.07,yE+0.07,0.018,c,s,{n:5,lip:1,wr:0});};
    const greave=(c,s,thigh)=>{for(const sx of[-1,1]){legT(sx,yK-0.07,yA+0.045,0.016,c,s,{n:8,lip:1,mud:0.5,f:a=>[1+0.09*Math.pow(Math.max(0,Math.cos(a)),6)]});
      b.ball([sx*lx,yK,0.022],[0.086,0.092,0.088],{dir:[0,0.12,1],p1:1.45,sa:SG(12),sb:4,s,cf:q=>mul(c,q>0.8?0.5:1),w:[[sx<0?B.legL:B.legR,0.5],[sx<0?B.kneeL:B.kneeR,0.5]]});
      b.ball([sx*(lx+0.058),yK,0.0],[0.026,0.062,0.066],{dir:[sx,0,0],p1:1.5,sa:SG(10),sb:2,c:mul(c,0.8),s,w:[[sx<0?B.legL:B.legR,0.5],[sx<0?B.kneeL:B.kneeR,0.5]]});
      if(thigh)legT(sx,yL-0.10,yK+0.085,0.018,c,s,{n:6,lip:1,mud:0,a0:-1.9,a1:1.9,f:a=>[1+0.05*Math.pow(Math.max(0,Math.cos(a)),5)]});}};
    const fauld=(c,s,n=4,len=0.06)=>{for(let i=0;i<n;i++){const y=yW+0.035-i*len;coat(y-len*1.25,y,0.040+i*0.008,c,s,{n:3,fold:0,flare:0.14,seg:26,c:(a,q)=>mul(c,q<0.2?0.5:0.96)});}};
    const tasset=(c,s,len=0.22)=>{for(const sx of[-1,1]){const A=sx<0?B.legL:B.legR,R=[];for(let i=0;i<6;i++){const q=i/5,y=yL+0.02-q*len;R.push({x:sx*(lx+0.01),y,z:0.012,rx:0.158*mix(1,G,0.7)-q*0.004,rz:0.176*mix(1,G,0.7),s});}
      b.tube(R,SG(8),{a0:-0.95+sx*0.3,a1:0.95+sx*0.3,c:(a,q)=>mul(c,(Math.round(q*5)%2?0.72:1)),w:(x,y)=>[[B.hips,0.45],[A,0.55]],f:(a,q)=>[1,-(1-Math.pow(a-sx*0.3,2))*0.03*(q>0.9?1:0)]});}};
    const gorget=(c,s)=>b.tube([[yS+0.045,0.175,0.130,-0.01],[yS+0.085,0.128,0.112,-0.006],[yN+0.005,0.094,0.096,0],[yN+0.07,0.090,0.094,0.004]].map((f,i)=>({y:f[0],rx:f[1]*dw+0.012,rz:f[2]*dw+0.014,z:f[3],c:mul(c,i%3?0.95:0.6),s,w:i>2?[[B.torso,0.5],[B.neck,0.5]]:[[B.torso,1]]})),SG(20));
    const belt=(y,c,s,bc,h=0.045)=>{const t=torsoAt(y);b.tube([0,0.12,0.88,1].map((q,i)=>({y:y+(q-0.5)*h,z:t.z,rx:t.rx+(i%3?0.040:0.026),rz:t.rz+(i%3?0.040:0.026),c,s,w:wTor(y)})),SG(24),{f:a=>[chestF(a,y)]});
      b.ball([0.0,y,t.z+t.rz+0.040],[0.034,0.030,0.012],{dir:[0,0,1],p1:1.6,sa:8,sb:2,c:bc||C_.bronze,s:S_.ferro,w:wTor(y)});};
    const pouch=(sx,y,k=1)=>{const t=torsoAt(y);b.ball([sx*(t.rx+0.045),y-0.07,t.z+0.05],[0.045*k,0.066*k,0.058*k],{sa:10,sb:6,f:(a,q)=>1+0.06*Math.sin(a*3),cf:q=>mul(C_.couro,q<0.4?0.95:0.62),s:S_.couro,w:[[B.hips,1]]});};
    const furCollar=(c=C_.pelo,k=1,fo=0)=>{for(let l=0;l<3;l++)b.tube([0,1,2,3].map(i=>({y:yS+0.12+fo-i*0.052*k-l*0.02,z:-0.016,rx:(0.105+i*0.062*k+l*0.012)*wd+fo*1.2,rz:(0.105+i*0.030*k+l*0.016)+fo*1.7,c:mul(c,[0.6,1,0.9,0.5][i]*(0.8+l*0.14)),s:S_.pelo})),SG(34),{w:(x,y)=>wT(x,y),f:(a,q)=>[1+(hash2(Math.round(a*20),l)-0.5)*0.22*q+0.03*Math.sin(a*13),-(hash2(Math.round(a*20),l+4))*0.05*q]});};
    const CAPA=[];const cloakBack=(c,s,len,o={})=>{const R=[],n=sp.armor?18:10,nb=b.n;for(let i=0;i<n;i++){const q=i/(n-1),y=yS+0.10-q*len,t=torsoAt(clamp(y,yW,yS+0.02));R.push({y,z:t.z-0.012-q*0.07-(o.fora||0)*.5,rx:(i?t.rx*(TJ?1.04:1.16)+0.02:0.12)+q*(TJ?0.10:0.07)+(o.fora||0)*(i?1+q*.8:.6),rz:(i?t.rz+0.055:0.115)+q*0.05+(o.fora||0)*(i?1+q*.8:.6),c:mul(c,0.66+0.34*(1-q)),s});}
      b.tube(R,SG(26),{a0:o.a0??1.15,a1:TAU-(o.a0??1.15),w:(x,y,z)=>{if(y>yH+0.05)return wT(x,y);const t=ss(yH+0.05,yK,y)*0.5;const s2=ss(-0.15,0.15,x);return[[B.waist,1-t*0.8],[B.legR,t*0.5*s2],[B.legL,t*0.5*(1-s2)]];},f:(a,q)=>[1+q*(0.10*Math.sin(a*11+1)+0.05*Math.sin(a*6)),o.rag?-hash2(Math.round(a*18),3)*0.14*(q>0.95?1:0):0]});for(let q=nb;q<b.n;q++)b.s[q*4+3]=-.0005-.0185*ss(yS-.10,yS-len*.95,b.p[q*3+1]);CAPA.push([nb,b.n]);};

    /* ---- cabeça ---- */
    const hk=sp.dwarf?1.10:1,hx=hk*(sp.dwarf?1.07:1);let cx=0,cz=0;if(hu)for(let j=7;j<14;j++){cx=Math.max(cx,hu.cs[j*17+8]);cz=Math.max(cz,(hu.cs[j*17]+hu.cs[j*17+16])/2);}
    const K=hu?Math.max(cx*hx/0.100,cz*hk/0.126):dw>1?1.06:fem?0.95:1,RY=0.160*K,hc=hu?[0,yHd+(hu.cas[0]+hu.cas[2])*hk-RY,hu.m.headZ+hu.cas[1]*hk]:[0,yHd+0.148*K,0.016],RX=hu?cx*hx:0.100*K*(dw>1?1.08:1),RZ=hu?cz*hk:0.126*K,gaunt=sp.gaunt??r()*0.8,noseK=0.8+r()*0.5,jawK=(fem?0.60:0.70)+r()*0.10,brK=fem?0.4:0.8+r()*0.5;
    const G2=(x,w)=>Math.exp(-(x*x)/(w*w));
    const bump=(X,Y)=>{if(hu)return 0;const x=Math.abs(X)/K,y=Y/K;let h=0;h+=0.0085*brK*G2(y-0.031,0.011)*G2(x-0.030,0.034);h-=0.0165*G2(x-0.035,0.019)*G2(y-0.008,0.014);
      const nw=0.0095+0.0085*ss(-0.004,-0.040,y);h+=(0.006+0.027*noseK*ss(0.026,-0.036,y))*G2(x,nw)*ss(0.032,0.010,y)*ss(-0.0545,-0.044,y);h+=0.006*G2(x-0.016,0.007)*G2(y+0.042,0.008);
      h+=0.009*G2(x-0.060,0.022)*G2(y+0.024,0.020);h-=0.0085*gaunt*G2(x-0.056,0.018)*G2(y+0.066,0.026);h-=0.004*old*G2(x-0.034,0.007)*G2(y+0.058,0.022);
      const lw=0.027;h+=0.0075*G2(x,lw)*(G2(y+0.0735,0.0062)+1.05*G2(y+0.0865,0.0070));h-=0.0070*G2(x,lw*0.95)*G2(y+0.0795,0.0026);h-=0.004*G2(x,0.02)*G2(y+0.101,0.008);
      h+=0.0120*G2(x,0.026)*G2(y+0.122,0.018);return h*K;};
    const csR=(Y,th)=>{const v=Math.acos(clamp((Y-hu.cas[0]*hk)/(hu.cas[2]*hk),-1,1))/PI*24,i=Math.min(23,Math.floor(v)),q=v-i,h=Math.min(1,Math.abs(th)/PI)*16,j=Math.min(15,Math.floor(h)),f=h-j,g=(a,b)=>hu.cs[a*17+b];return mix(mix(g(i,j),g(i,j+1),f),mix(g(i+1,j),g(i+1,j+1),f),q);};
    const skull=(th,ph,inf=0)=>{if(hu){let t=th;while(t>PI)t-=TAU;while(t<-PI)t+=TAU;const y=Math.cos(ph)*(RY+inf),Y=hc[1]-yHd+y*(RY/(RY+inf)),r=csR(Y,t)*hk+inf*Math.pow(Math.max(0,Math.sin(ph)),0.35);return[Math.sin(t)*r*hx/hk,y,Math.cos(t)*r];}const sp_=Math.sin(ph),cp=Math.cos(ph);let x=sp_*Math.sin(th)*(RX+inf),y=cp*(RY+inf),z=sp_*Math.cos(th)*(RZ+inf);
      const low=clamp(-y/RY,0,1);x*=1-(1-jawK)*ss(0.25,1,low)*1.1+0.10*ss(0.2,0.55,low)*ss(1,0.6,low);if(z<0)z*=1-0.52*ss(0.12,0.75,low)+0.10*ss(0.0,0.5,y/RY);else z*=1-0.06*ss(0.5,1,low);
      if(y>0.4*RY&&z>0)z*=1-0.10*ss(0.4,1,y/RY);if(z>0){const f=ss(0.0,0.55,Math.cos(th));z+=bump(x,y)*f;if(inf>0)z+=0;}return[x,y,z];};
    const faceZ=(X,Y)=>{const y=Y/RY,ph=Math.acos(clamp(y,-1,1)),low=clamp(-y,0,1),kx=1-(1-jawK)*ss(0.25,1,low)*1.1+0.10*ss(0.2,0.55,low)*ss(1,0.6,low),q=clamp(X/(RX*Math.sin(ph)*kx),-1,1);return Math.sin(ph)*Math.sqrt(1-q*q)*RZ*(1-0.06*ss(0.5,1,low))+bump(X,Y);};
    const wH=[[B.head,1]];
    /* ---- o corte da barba: cada pessoa tem o seu ----
         bi bigode, ca canto da boca, mo mosca, qx queixo, md mandíbula, fa bochecha, su suíça; q/l/b comprimento no queixo, no lado e no bigode (m); fal falha; dn densidade */
      const CB={rala:{bi:.6,ca:.4,mo:.5,qx:.75,md:.6,fa:.2,su:.4,q:.006,l:.005,b:.005,fal:.46,dn:.55},falhada:{bi:.85,ca:.1,mo:.2,qx:1,md:.75,fa:.1,su:.3,q:.016,l:.008,b:.008,fal:.5,dn:.8},
        curta:{bi:1,ca:1,mo:1,qx:1,md:1,fa:.75,su:1,q:.013,l:.009,b:.009,fal:.18,dn:1},cheia:{bi:1,ca:1,mo:1,qx:1,md:1,fa:1,su:1,q:.042,l:.020,b:.015,fal:.08,dn:1.05},longa:{bi:1,ca:1,mo:1,qx:1,md:1,fa:.9,su:1,q:.120,l:.024,b:.019,fal:.08,dn:1.05},
        bifida:{bi:1,ca:1,mo:1,qx:1,md:1,fa:.6,su:.9,q:.095,l:.020,b:.022,fal:.1,dn:1.05,bif:1},atada:{bi:1,ca:1,mo:1,qx:1,md:.9,fa:.5,su:.8,q:.135,l:.016,b:.018,fal:.1,dn:1.05,ata:1},bigode:{bi:1,ca:1,mo:0,qx:0,md:0,fa:0,su:.7,q:.010,l:.007,b:.026,fal:.05,dn:1.3},
        cavanhaque:{bi:1,ca:1,mo:1,qx:1,md:0,fa:0,su:.4,q:.032,l:.010,b:.013,fal:.08,dn:1.2},queixo:{bi:0,ca:0,mo:0,qx:1,md:1,fa:.15,su:1,q:.055,l:.018,b:.006,fal:.1,dn:1.05},suicas:{bi:1,ca:.9,mo:0,qx:0,md:.95,fa:.95,su:1,q:.008,l:.023,b:.015,fal:.1,dn:1.05}};
      const bO=sp.bO??sp.beard??0,bh=k=>hash2((sp.seed??.5)*991+k*7.3,k*3.1+.7),bL=bO<.05?['rala','bigode','curta','falhada','cavanhaque','suicas']:bO<.13?['cheia','cavanhaque','queixo','suicas','curta','bigode','falhada']:['longa','bifida','cheia','atada','queixo'];
      const BC=V8.CB=CB,BE=sp.beard&&!sp.dwarf?{...(CB[sp.barba]||CB[bL[Math.floor(bh(1)*bL.length)%bL.length]])}:null;if(BE&&!sp.barba){const k=.72+.62*bh(2);BE.q*=k;BE.l*=.8+.5*bh(3);BE.b*=.8+.5*bh(4);BE.fal=Math.max(.04,BE.fal+(bh(5)-.5)*.16);BE.lin=(bh(6)-.5)*.018;}if(BE)BE.cr=bh(7);
      const barbaZ=v=>{const Q=V8.H.base,x=Q[v*3],X=Math.abs(x),Y=Q[v*3+1],Z=Q[v*3+2],E=BE;if(!E||X>.079&&Z<.052||V8.H.reg[v]===5||Z<0||X<.024&&Y<-.016&&Y>-.058&&Z<.1195&&Z>.06)return 0;
        const l=clamp(X/.0275,0,1),top=mix(-.0258,-.0345,Math.pow(l,1.6)),bot=mix(-.0530,-.0415,Math.pow(l,1.9)),lb=ss(top+.002,top-.001,Y)*ss(bot-.002,bot+.001,Y)*ss(1.10,.98,X/.0275);
        const zb=ss(.041,.031,X)*ss(top-.004,top,Y),zc=ss(.022,.028,X)*ss(.046,.037,X)*ss(top+.002,top-.002,Y)*ss(-.066,-.054,Y),zq=ss(.042,.027,X)*ss(-.045,-.054,Y),zm=ss(.015,.009,X)*ss(bot+.001,bot-.002,Y)*ss(-.066,-.060,Y),zj=ss(-.046,-.060,Y-.052*ss(.030,.085,X)),zs=ss(.056,.068,X)*ss(-.058,-.040,Y);
        let w=mix(E.fa,E.su,zs);w=mix(w,E.md,zj);w=mix(w,E.qx,zq);w=mix(w,E.mo,zm);w=mix(w,E.ca,zc);w=mix(w,E.bi,zb);
        const li=ss(-.014,-.030,Y-ss(.030,.080,X)*.034-ss(.072,.088,X)*.03-(E.lin||0)),n=fbm(x*62+(sp.seed??.5)*71,Y*62+Z*20,3);
        return w*mix(li,ss(-.009,-.016,Y),zb)*ss(-.122,-.104,Y)*ss(0,.035,Z)*(1-lb)*ss(E.fal*.95-.13,E.fal*.95+.13,n);};
    if(hu){const HH=V8.H,P=hu.cab,Q=HH.base,bo=HH.boca,oz=hu.m.headZ,e0=HH.olho,lab=lerpC(skin,fem?[0.34,0.075,0.065]:[0.30,0.085,0.07],fem?0.62:0.42),stub=fem||sp.kid?0:sp.beard?0.75:(sp.stub??r()*0.5),fl=sp.deadSkin?0:1,sob=sp.bald&&old>0.6?mul(hairC,1.1):mul(hairC,0.62),ic=[skin[0]*1.12,skin[1]*0.76,skin[2]*0.68];
      /* cicatriz: um em cada três adultos traz uma, sempre a mesma; e sujeira de trabalho na testa, na maçã e no pescoço */
      const rc=rnd(Math.floor((sp.seed??0.5)*77773)+31),CIL=CH_?[]:cicDe(sp),suj=sp.kid?.10:.06+.16*rc();
      const marca=(c,v)=>{const x=Q[v*3],y=Q[v*3+1],fr=ss(.02,.06,Q[v*3+2]);for(const[a,d,e,f,la,qe]of CIL){if(qe)continue;const X=.1*Math.atan2(x,Q[v*3+2]+.02),ux=e-a,uy=f-d,L=ux*ux+uy*uy,t=clamp(((X-a)*ux+(y-d)*uy)/L,0,1),D=Math.hypot(X-a-ux*t+.0018*Math.sin(t*9),y-d-uy*t),h=fr*ss(.0050,.0012,D)*(.55+.45*Math.sin(Math.PI*clamp(t*1.1-.05,0,1)));if(h>0)c=lerpC(c,[skin[0]*1.22,skin[1]*.98,skin[2]*.96],h*.8);const b=fr*G2(D-.0052,.0018);c=mul(c,1-.24*b*(t>0&&t<1?1:.3));}
        const n=fbm(x*26+(sp.seed||0)*91,y*19,3);return lerpC(c,[.075,.056,.040],suj*ss(.46,.70,n)*(.5+.5*ss(.0,-.10,y)));};
      const corC=v=>{const X=Math.abs(Q[v*3]),Y=Q[v*3+1],Z=Q[v*3+2],cv=HH.cav[v]/127,fr=ss(0.03,0.075,Z);let c=mul(skin,(1-clamp(cv,0,1)*0.22)*(1-0.30*ss(-0.11,-0.17,Y)*ss(0.02,0.06,Z)));
          const dO=Math.hypot(X-e0[0],Y-e0[1],Z-e0[2])/e0[3];if(dO<0.96)c=mul(c,0.66);if(old>0.3)c=lerpC(c,mul(skin,0.6),fr*old*0.35*G2(Math.hypot(X-e0[0],(Y-e0[1])*1.25)-0.017,0.010));
          if(X<0.024&&Z>0.06&&Z<0.1195&&Y<-0.016&&Y>-0.058)c=[0.10,0.028,0.024];if(X<0.012&&cv>0.6&&Y<0.002&&Y>-0.022&&Z>0.105)c=mul(c,0.4);return marca(c,v);};
      const barbaS0=v=>{const X=Math.abs(Q[v*3]),Y=Q[v*3+1],Z=Q[v*3+2],l=clamp(X/0.0275,0,1),top=mix(-0.0278,-0.0365,Math.pow(l,1.6)),bot=mix(-0.0512,-0.0395,Math.pow(l,1.9)),lb=Z>0.085?ss(top+0.0016,top-0.0012,Y)*ss(bot-0.0018,bot+0.0012,Y)*ss(1.02,0.92,l):0;
          return ss(-0.012,-0.034,Y-ss(0.030,0.085,X)*0.044)*ss(-0.140,-0.105,Y)*ss(-0.01,0.03,Z)*(1-lb)*ss(0.0,0.008,Math.abs(Y+0.005)+Math.max(0,X-0.012));};
      const cor=v=>{const X=Math.abs(Q[v*3]),Y=Q[v*3+1],Z=Q[v*3+2],cv=HH.cav[v]/127,fr=ss(0.03,0.075,Z);if(HH.reg[v]===5)return mul([0.50,0.44,0.34],(sp.deadSkin?0.5:1)*mix(0.45,1,ss(0.085,0.115,Z)));
          let c=mul(skin,0.94+0.12*fbm(Q[v*3]*40+sp.seed*50,Y*40,3));c=mul(c,1-clamp(cv,0,1)*0.42*(0.5+0.5*fr)+clamp(-cv,0,1)*0.05);
          c=lerpC(c,ic,fl*fr*(0.34*G2(X,0.017)*G2(Y+0.004,0.016)+0.30*G2(X-0.048,0.022)*G2(Y-0.008,0.022)));                       // nariz e maçãs
          if(X>0.078&&Z<0.055&&Z>-0.03)c=lerpC(c,ic,0.35*fl);                                                                      // orelhas
          const ed=Math.hypot(X-e0[0],(Y-e0[1])*1.25);c=lerpC(c,mul(skin,0.52),fr*(0.55+old*0.25)*G2(ed-0.017,0.010)*(Y<e0[1]+0.004?0.9:0.7));
          const dO=Math.hypot(X-e0[0],Y-e0[1],Z-e0[2])/e0[3];if(dO<0.96)c=mul(c,Y>e0[1]+0.004?0.30:0.55);                                 // beira da pálpebra
          /* lábios: em cima do sulco até o arco, embaixo até a dobra do queixo */
          const lx_=clamp(X/0.0275,0,1),top=mix(-0.0278,-0.0365,Math.pow(lx_,1.6)),bot=mix(-0.0512,-0.0395,Math.pow(lx_,1.9)),lb=Z>0.085?ss(top+0.0016,top-0.0012,Y)*ss(bot-0.0018,bot+0.0012,Y)*ss(1.02,0.92,lx_):0;c=lerpC(c,lab,lb*0.9);
          if(X<0.026&&Math.abs(Y+0.0381)<0.0022&&Z>0.10)c=mul(c,0.34);if(X<0.024&&Z>0.06&&Z<0.1195&&Y<-0.016&&Y>-0.058)c=[0.10,0.028,0.024];                                        // linha e fundo da boca
          if(X<0.012&&cv>0.6&&Y<0.002&&Y>-0.022&&Z>0.105)c=mul(c,0.35);                                                                // narina
          const bh=ss(-0.012,-0.034,Y-ss(0.030,0.085,X)*0.044)*ss(-0.140,-0.105,Y)*ss(-0.01,0.03,Z)*(1-lb)*ss(0.0,0.008,Math.abs(Y+0.005)+Math.max(0,X-0.012));if(stub)c=lerpC(c,mul(hairC,0.42),stub*0.62*bh*(0.75+0.5*hash2(v,3)));
          const by=e0[1]+0.0205-ss(0.030,0.056,X)*0.0075+ss(0.004,0.022,X)*0.002,bw=mix(0.0062,0.0026,ss(0.022,0.058,X))*(fem?0.72:1.12),br=ss(bw*1.35,bw*0.5,Math.abs(Y-by))*ss(0.0065,0.013,X)*ss(0.063,0.053,X)*fr;c=lerpC(c,sob,br*0.92);
          return marca(mul(c,1-0.30*ss(-0.11,-0.17,Y)*ss(0.02,0.06,Z)),v);};
      const T=HH.tri([4600,2500,1150][sp.helm==='grande'||sp.helm==='celada'||sp.helm==='bacinete'||sp.armor==='completa'?2:HL]),put=v=>{const x=P[v*3]*hx,y=P[v*3+1]*hk,z=P[v*3+2]*hk,t=HH.wTor[v]/255,q=HH.wPes[v]/255,h=Math.max(0,1-t-q),n=b.v(x,yHd+y,oz+z,Math.atan2(Q[v*3],Q[v*3+2]+0.02)*0.5,Q[v*3+1]*3,cor(v),HH.reg[v]===5?[0.30,0,CH.pele]:(X=>X?[0.40,0,CH.pele]:S_.pele)(Math.abs(Q[v*3])<0.026&&Q[v*3+1]<-0.028&&Q[v*3+1]>-0.051&&Q[v*3+2]>0.1),[[B.head,h],[B.neck,q],[B.torso,t]]);b.id[n]=1+v;return n;};
      let tp=-9;for(let i=1;i<P.length;i+=3)tp=Math.max(tp,P[i]);b.pesc={P,T:HH.cheia.cab.t,wT:HH.wTor,wP:HH.wPes,yHd,oz,hx,hk,olho:hu.olho,alto:yHd+tp*hk,B};
      if(CH_)cheia(HH.cheia.cab,v=>{const n=put(v);if(sp.rosto){const k=V8.cabeca.afunda(b.pesc,P[v*3+1],P[v*3+2]),c=b.pesc.oz-.02;b.p[n*3]*=k;b.p[n*3+2]=c+(b.p[n*3+2]-c)*k;}b.c.splice(n*3,3,...corC(v));(b._cab=b._cab||[]).push([n,v]);b.s.splice(n*4,4,Math.abs(Q[v*3])<0.026&&Q[v*3+1]<-0.028&&Q[v*3+1]>-0.051&&Q[v*3+2]>0.1?0.40:0.52,0,8,Math.min(0.45,(BE?Math.max(barbaZ(v)*(.42+.22*hash2(Q[v*3]*900,Q[v*3+1]*900)),barbaS0(v)*.10):(sp.beard?.95:stub)*.55*barbaS0(v))));return n;},0,sp.rosto&&(v=>V8.cabeca.fica(b.pesc,P[v*3+1],P[v*3+2])));else malha(T,put);if(HL<2&&!sp.rosto)malha(HH.dente,v=>{const n=put(v);b.p[n*3]*=0.82;b.p[n*3+2]-=0.0075;return n;});
      if(!sp.rosto)for(const s of[-1,1]){const e=hu.olho,er=e[3]*0.945*hk,iris=sp.glow?sp.glow:col([0x46565c,0x3a2717,0x4c5438,0x291b12][Math.floor((sp.seed*37)%4)]),n0=b.n;
        b.ball([s*e[0]*hx,yHd+e[1]*hk,oz+e[2]*hk],[er,er,er*1.01],{dir:[s*0.06,-0.02,1],sa:CH_?28:14,sb:CH_?18:10,p1:1.75,s:[0.06,0,CH.pele],w:wH,cf:q=>{const a=q*1.75;return a<0.17?(sp.glow||[0.003,0.003,0.003]):a<0.40?mul(iris,0.62+a*1.4):a<0.46?mul(iris,0.28):a<0.6?[0.40,0.365,0.335]:[0.36,0.30,0.275];}});
        for(let i=n0;i<b.n;i++){const z=(b.p[i*3+2]-oz-e[2]*hk)/er;b.id[i]=1+20000+Math.round(100*ss(0.35,0.95,z));if(CH_&&!sp.glow){b.s[i*4]=0.07;b.s[i*4+2]=9;b.c[i*3]=iris[0];b.c[i*3+1]=iris[1];b.c[i*3+2]=iris[2];b.ft[i*2]=(b.p[i*3]-s*e[0]*hx)/er;b.ft[i*2+1]=(b.p[i*3+1]-yHd-e[1]*hk)/er;if(z<0)b.ft[i*2]=2;}}}}
    else{
    {const NU=SG(sp.player?46:34),NV=SG(sp.player?44:32),first=b.n;const lips=lerpC(skin,[0.30,0.08,0.07],0.62),stub=sp.fem||sp.kid?0:r()*0.5;
      for(let j=0;j<=NV;j++){const v=j/NV,ph=PI*(v+0.055*Math.sin(v*TAU)*-1);for(let i=0;i<=NU;i++){const u=i/NU*2-1,th=PI*(0.46*u+0.54*u*u*u),p=skull(th,ph),X=p[0]/K,Y=p[1]/K,front=ss(0.1,0.6,Math.cos(th));
          let c=mul(skin,0.92+0.14*fbm(th*3+sp.seed*50,ph*4,3));
          const ax_=Math.abs(X);c=lerpC(c,mul(skin,0.50),front*0.75*G2(ax_-0.035,0.017)*G2(Y-0.009,0.012));c=lerpC(c,[skin[0]*1.10,skin[1]*0.74,skin[2]*0.66],front*0.24*(G2(X,0.016)*G2(Y+0.036,0.016)+G2(ax_-0.052,0.022)*G2(Y+0.030,0.020)));
          c=lerpC(c,lips,front*0.85*G2(X,0.026)*(G2(Y+0.0735,0.0055)+G2(Y+0.086,0.0062)));c=mul(c,1-front*0.62*G2(X,0.027)*G2(Y+0.0795,0.0030));
          c=lerpC(c,mul(hairC,0.55),front*stub*0.5*ss(-0.048,-0.066,Y)*(1-G2(X,0.024)*G2(Y+0.08,0.012)));c=mul(c,1-0.45*ss(-0.115,-0.158,Y));
          b.v(hc[0]+p[0],hc[1]+p[1],hc[2]+p[2],th*0.5,ph*0.5,c,S_.pele,ph>2.6?[[B.head,0.8],[B.neck,0.2]]:wH);}}
      for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const a=first+j*(NU+1)+i;b.i.push(a,a+NU+1,a+NU+2,a,a+NU+2,a+1);}
      for(let j=0;j<=NV;j++)b.weld.push([first+j*(NU+1),first+j*(NU+1)+NU]);}
    const ph_=1+Math.floor((sp.seed??0.5)*97);
    for(const s of[-1,1]){const ex=s*0.0345*K,ey=0.008*K,ez=faceZ(ex,ey)-0.0045*K,er=0.0135*K,iris=sp.glow?sp.glow:col([0x4a5a5c,0x3a2a1a,0x5a6a48,0x2a1c12][Math.floor((sp.seed*37)%4)]);
      b.ball([ex,hc[1]+ey,hc[2]+ez],[er,er,er],{dir:[s*0.05,0,1],sa:12,sb:8,p1:1.9,s:[0.16,0,CH.pele],w:wH,cf:q=>q<0.14?(sp.glow||[0.004,0.004,0.004]):q<0.34?iris:[0.40,0.36,0.32]});
      b.ball([ex,hc[1]+ey,hc[2]+ez],[er*1.22,er*1.22,er*1.18],{dir:[0,0.94,0.34],sa:12,sb:3,p1:0.98,cf:q=>mul(skin,q>0.8?0.28:0.66),s:S_.pele,w:wH,lid:q=>ph_+0.92*q});
      b.ball([ex,hc[1]+ey,hc[2]+ez],[er*1.18,er*1.2,er*1.14],{dir:[0,-0.95,0.30],sa:12,sb:2,p1:0.92,c:mul(skin,0.66),s:S_.pele,w:wH});
      b.ball([s*0.036*K,hc[1]+0.0335*K,hc[2]+faceZ(s*0.036*K,0.0335*K)-0.001],[0.0195*K,0.0046*K*(fem?0.6:1),0.0052*K],{sa:8,sb:4,c:mul(hairC,0.7),s:S_.cabelo,w:wH,f:(a,q)=>1+0.2*Math.sin(a*5)});
      b.ball([s*RX*0.985,hc[1]-0.008*K,hc[2]-0.010],[0.010*K,0.031*K,0.018*K],{dir:[s,0,0.25],sa:10,sb:4,cf:q=>mul(skin,q<0.35?0.55:0.92),s:S_.pele,w:wH});}
    /* pescoço */
    b.tube([[yS+0.075,0.094,0.080,-0.012],[yS+0.11,0.068,0.068,-0.008],[yN+0.06,0.060,0.064,0],[yHd+0.03,0.060,0.068,0.006],[yHd+0.075,0.058,0.070,0.012]].map((f,i)=>({y:f[0],rx:f[1]*dw*(fem?0.88:1),rz:f[2]*dw*(fem?0.9:1),z:f[3],c:mul(skin,[0.8,0.82,0.74,0.56,0.46][i]),s:S_.pele,w:i<1?[[B.torso,1]]:i<3?[[B.torso,0.4-i*0.15],[B.neck,0.6+i*0.15]]:[[B.neck,0.5],[B.head,0.5]]})),SG(16));

    }
    /* ---- cabelo e barba: casca com mechas ---- */
    /* fios de foto: penteado, sobrancelha e cílio, presos ponto a ponto ao rosto da pessoa */
    const pelo=(nome,c,o={})=>{const q=V8.H.pelo(nome),P=hu.cab,n0=b.n,N=q.r.length/3,oz=hu.m.headZ,pg=v=>{const i=v*3;return[P[i],P[i+1],P[i+2]];};
      for(let i=0;i<N;i++){const p=[0,0,0];for(let k=0;k<3;k++){const a=pg(q.r[i*3+k]),w=q.w[i*3+k]/8191;p[0]+=a[0]*w;p[1]+=a[1]*w;p[2]+=a[2]*w;}
        const y=p[1]+q.o[i*3+1],cai=o.solto?ss(-0.07,-0.20,y)*0.6:0,n=b.v((p[0]+q.o[i*3])*hx,yHd+y*hk,oz+(p[2]+q.o[i*3+2])*hk,...(o.vivo?[0,0]:(()=>{/* fios saem do redemoinho, no alto e atrás */const X=p[0]+q.o[i*3],Y=y-.03,Z=p[2]+q.o[i*3+2]+.01,u=Y*.90-Z*.44,w=Y*.44+Z*.90;return[(Math.atan2(X,w)/TAU+.5)*3+.01,Math.atan2(Math.hypot(X,w),u)*2];})()),c,[o.r??0.80,0,7],cai>0.01?[[B.head,1-cai],[B.neck,cai*0.35],[B.torso,cai*0.65]]:wH);b.ft[n*2]=q.uv[i*2];b.ft[n*2+1]=q.uv[i*2+1];if(o.vivo)b.id[n]=1+q.r[i*3];}
      const ye=yHd+hu.olho[1]*hk-0.001;for(let i=0;i<q.t.length;i+=3){const[a,d,e]=[n0+q.t[i],n0+q.t[i+1],n0+q.t[i+2]];if(o.solto&&Math.max(b.p[a*3+1],b.p[d*3+1],b.p[e*3+1])<yHd-.27)continue;if(o.cima&&(b.p[a*3+1]+b.p[d*3+1]+b.p[e*3+1])/3<ye)continue;b.i.push(a,d,e);}};
    /* barba de fios: pequenas mechas de foto plantadas na pele, no sentido em que o pelo cresce */
    const barbaF=(len,c)=>{const T=V8.H.cheia.cab.t,P=hu.cab,Q=V8.H.base,oz=hu.m.headZ,R=rnd(Math.floor((sp.seed??0.5)*9973)+5),A=[],V=v=>[P[v*3],P[v*3+1],P[v*3+2]];let ac=0;
      for(let i=0;i<T.length;i+=3){const w=(barbaM(T[i])+barbaM(T[i+1])+barbaM(T[i+2]))/3;if(w<0.25)continue;const a=V(T[i]),d=V(T[i+1]),e=V(T[i+2]),u=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],q=[e[0]-a[0],e[1]-a[1],e[2]-a[2]],n=[u[1]*q[2]-u[2]*q[1],u[2]*q[0]-u[0]*q[2],u[0]*q[1]-u[1]*q[0]],l=Math.hypot(...n)||1;ac+=l*w;A.push([ac,a,u,q,n.map(x=>x/l),w]);}
      if(!A.length)return;const E=BE,TOT=.0175,N=Math.round(clamp(5500*E.dn*Math.min(1.1,ac/(V8.barbaA||(V8.barbaA=ac>.02?ac:.034))),500,6000)),gris=clamp((sp.old||0)*.9-.25+(bh(8)-.5)*.3,0,.9),ruivo=bh(9)<.3?.55*bh(10):0,cr=.25+.75*E.cr,cR=mul([c[0]*1.55+.012,c[1]*1.05+.003,c[2]*.70],1);
      for(let k=0;k<N;k++){const q=(k+R())/N*ac;let lo_=0,hi=A.length-1;while(lo_<hi){const m=(lo_+hi)>>1;if(A[m][0]<q)lo_=m+1;else hi=m;}const[,a,u,e,n,w]=A[lo_];let x=R(),y=R();if(x+y>1){x=1-x;y=1-y;}
        const o=[0,1,2].map(i=>a[i]+u[i]*x+e[i]*y),X=Math.abs(o[0]),sg=o[0]<0?-1:1,qx=ss(-.045,-.100,o[1])*ss(.058,.014,X)*ss(-.02,.03,o[2]),bg=ss(-.046,-.038,o[1])*ss(.044,.036,X)*ss(.07,.09,o[2]),
          /* a mecha: fios vizinhos caem juntos, viram para o mesmo lado e têm a mesma cor */kx=Math.round(o[0]*130+Math.sin(o[1]*90)*.6),ky=Math.round(o[1]*75),t1=hash2(kx+bh(11)*50,ky+3),t2=hash2(kx*3+7,ky*5+bh(12)*40),
          L=mix(mix(E.l,E.q,qx),E.b*(.55+.45*ss(.004,.026,X)),bg)*(.55+.40*R()+.40*t1)*(.45+.55*w);
        let d=bg>.5?[sg*(.35+.9*ss(.002,.020,X))+(R()-.5)*.25,-.85-.8*ss(.018,.034,X),.16+n[2]*.1]:[n[0]*.25+(t2-.5)*.42*cr+(R()-.5)*.24-(E.bif||E.ata?0:sg*.10*qx),-1,n[2]*.14+.08+(t1-.5)*.24*cr+(R()-.5)*.14];const dn=d[0]*n[0]+d[1]*n[1]+d[2]*n[2],k1=dn<.16?.16-dn:0;d=d.map((v,i)=>v+n[i]*k1);const dl=Math.hypot(...d);d=d.map(v=>v/dl);
        let t=[d[1]*n[2]-d[2]*n[1],d[2]*n[0]-d[0]*n[2],d[0]*n[1]-d[1]*n[0]];const tl=Math.hypot(...t)||1,W=(.0006+.0006*R())*(1+Math.min(.9,L*13));t=t.map(v=>v/tl);
        const cz=R()<gris*(.35+.9*qx+.3*bg),cc=cz?lerpC(c,[.36,.345,.32],.38+.50*gris+.12*R()):mul(ruivo?lerpC(c,cR,ruivo*(.6+.6*t2)):c,.60+.34*R()+.34*(t1-.4)),g=L>.07?5:L>.03?4:2,fx=(790+R()*330)/3072,fw=(300+R()*80)/3072,f0=b.n,cai=L*qx>.05,on=L*cr*(.05+.07*t2),fa=t1*TAU,vo=1.2+1.6*E.cr;
        for(let i=0;i<=g;i++){const f=i/g,cv=f*f;for(const s of[-1,1]){const h=f<.01?.5:1-.80*cv,on_=on*Math.sin(f*vo*TAU*.8+fa)*f;let p=[0,1,2].map(j=>o[j]+d[j]*L*f+t[j]*(s*h*W+on_)+n[j]*(-.0010+.0026*f)+(j===1?-L*.10*cv:j===2?-L*.12*cv*qx:0));
            if(qx>.1&&L>.03){const af=ss(0,.9,f)*qx;/* a barba comprida afina na ponta; a bífida parte em duas; a atada junta no anel */if(E.ata){const m=ss(0,.55,f);p[0]*=1-.86*m*qx;p[2]=mix(p[2],.082+t[2]*s*h*W+(t2-.5)*.012,.75*m*qx);}else if(E.bif)p[0]=mix(p[0],sg*(.016+.014*f)+p[0]*.22,af*.85);else p[0]*=1-.42*af;}
            const m=b.v(p[0]*hx,yHd+p[1]*hk,oz+p[2]*hk,0,0,mul(cc,.70+.42*f),[.62,0,7],cai&&f>.5?[[B.head,.82],[B.torso,.18]]:wH);b.ft[m*2]=fx+fw*f;b.ft[m*2+1]=(1536+(s<0?64:112))/1792;b.nf.push([m,n[0]*.75,Math.max(-.15,n[1])*.6+.12,Math.max(.1,n[2])*.75+.22]);b.id[m]=0;}}
        for(let i=0;i<g;i++){const z=f0+i*2;b.i.push(z,z+1,z+3,z,z+3,z+2);}}
      if(E.ata&&E.q>.07){const ya=yHd+(-.105-E.q*.62)*hk;b.tube([0,1,2,3].map(i=>({y:ya+.007-i*.0045,z:oz+.080*hk,rx:.0078,rz:.0078,c:C_.bronze,s:S_.ferro,w:[[B.head,.82],[B.torso,.18]]})),10);}};
    const CORTE=len=>sp.corte||(fem?(sp.braids?'braid01':sp.bun?'ponytail01':len>0.17?'long01':len>0.11?'bob01':'short04'):sp.braids?'braid01':sp.bun?'ponytail01':len>0.13?'long01':['short02','short01','short04'][Math.floor((sp.seed??0.5)*53)%3]);
    if(CH_&&!sp.blind&&!sp.rosto){pelo(fem?'eyebrow001':'eyebrow009',mul(hairC,fem?0.55:0.7),{vivo:1,r:0.7});pelo('eyelashes01',[0.030,0.021,0.016],{vivo:1,r:0.7,cima:1});}
    /* couro cabeludo: testa, têmpora, volta da orelha e nuca */
    const couroM=(v,rec)=>{const Q=V8.H.base,X=Math.abs(Q[v*3]),Y=Q[v*3+1],Z=Q[v*3+2];if(V8.H.reg[v]===5)return 0;const tst=mix(0.1065,0.098,ss(0.0,0.045,X))-ss(0.048,0.070,X)*0.034+rec*0.030*ss(0.012,0.040,X)*ss(0.075,0.05,X),lado=mix(0.030,-0.004,ss(0.030,-0.010,Z)),nuca=-0.060,h=Z>0.045?mix(lado,tst,ss(0.045,0.078,Z)):Z>-0.012?lado:mix(lado,nuca,ss(-0.012,-0.045,Z));
      if(X>0.080&&Y<0.066&&Y>-0.045&&Z<0.056&&Z>-0.030)return 0;return ss(h-0.004,h+0.008,Y);};
    /* ---- cabelo de fios: cortes que os penteados prontos não têm ----
       m onde nasce; L comprimento (m); d para onde vai [x,y,z] a partir da raiz; vo volume; on onda; ab altura em que a tesoura corta; fi fios; W largura */
    const TOPO=(X,Y,Z)=>ss(.058,.044,X-.010*ss(.05,.12,Y))*ss(.055,.075,Y),COROA=(X,Y,Z)=>Math.hypot(X,(Z+.028)*.92);
    const FC={
      raspado:{m:()=>1,L:()=>.0028,d:(x,y,z)=>[x*3,-.4,.3-z*3],vo:.35,fi:5200,W:.00055,seg:1},
      cuia:{m:()=>1,L:(X,Y,Z)=>Y<.030?.006:.15,d:(x,y,z)=>[x*9,-.25,(z+.02)*9],vo:.30,on:.05,ab:(X,Z)=>Z>.055?.070:Z>-.02?.030:.018,fi:3000,W:.0019,seg:6},
      tonsura:{m:(X,Y,Z)=>Y<.06?1:ss(.050,.058,COROA(X,Y,Z)),L:(X,Y,Z)=>Y<.02?.010:.052,d:(x,y,z)=>[x*9,-.35,(z+.02)*9],vo:.30,on:.05,ab:(X,Z)=>Z>.055?.078:.022,fi:3000,W:.0017,seg:4},
      coroa:{m:(X,Y,Z)=>ss(.080,.062,Y+.35*Math.max(0,Z)),L:()=>.006,d:(x,y,z)=>[x*3,-1,-.5],vo:.07,on:0,rente:1,fi:2600,W:.0011,seg:3},
entradas:{m:(X,Y,Z)=>1-.97*ss(.012,.052,Z+.25*Math.max(0,X-.03))*ss(.064,.082,Y),L:(X,Y,Z)=>Y>.07?.040:.012,d:(x,y,z)=>[x*3,-.2,-1],vo:.20,on:.06,rente:1,fi:3000,W:.0014,seg:4},
      jogado:{m:()=>1,L:(X,Y,Z)=>Y>.055?.105:.030,d:(x,y,z)=>[x*3.2,-.10,-1.1],vo:.55,on:.09,fi:2800,W:.0019,seg:6},
      viking:{m:(X,Y,Z)=>1,L:(X,Y,Z)=>TOPO(X,Y,Z)>.5?.20:.0045,d:(x,y,z,X)=>TOPO(X,y,z)>.5?[-x*2.4,-.05,-1.2]:[x*3,-.6,-.4],vo:.42,on:.06,fi:4200,W:.0018,seg:8,mis:(X,Y,Z)=>TOPO(X,Y,Z)>.5},
      moicano:{m:()=>1,L:(X,Y,Z)=>X<.017&&Y>.0?.050*(.75+.5*ss(-.02,.06,Z)):.004,d:(x,y,z,X)=>X<.017?[x*2,1.0,-.35]:[x*3,-.6,-.3],vo:1.6,on:.04,fi:4600,W:.0014,seg:3,ergue:1,mis:(X,Y)=>X<.017&&Y>0},
      repartido:{m:()=>1,L:(X,Y,Z)=>.10+.10*ss(.0,.10,Y),d:(x,y,z)=>[(x<0?-1:1)*(1.1-.6*ss(.0,.05,Math.abs(x))),-.30,-.12],vo:.34,on:.12,fi:3200,W:.0020,seg:8},
      ondulado:{m:()=>1,L:(X,Y,Z)=>.15+.09*ss(0,.10,Y),d:(x,y,z)=>[(x+.012<0?-1:1)*1.0,-.30,-.30],vo:.55,on:.42,fi:3300,W:.0020,seg:9},
      coque:{m:()=>1,L:()=>.17,no:[0,.112,-.088],d:()=>[0,0,-1],vo:.16,on:.04,fi:3000,W:.0017,seg:6}};V8.FC=Object.keys(FC);
    const fiosC=(nome,c,o={})=>{const E=FC[nome],T=V8.H.cheia.cab.t,P=hu.cab,Q=V8.H.base,oz=hu.m.headZ,R=rnd(Math.floor((sp.seed??.5)*7919)+11),A=[],V=v=>[P[v*3],P[v*3+1],P[v*3+2]];let ac=0;const rc=o.rec||0,M=new Map(),me=v=>{let q=M.get(v);if(q===undefined)M.set(v,q=couroM(v,rc)*clamp(E.m(Math.abs(Q[v*3]),Q[v*3+1],Q[v*3+2]),0,1));return q;};
      /* o crânio desta pessoa, medido: raio por direção a partir do meio da cabeça. Nenhum fio entra nele */const C=[0,.042,.004],NT=40,NF=22,CR=new Float32Array(NT*NF);
      {const nv=P.length/3;for(let v=0;v<nv;v++){if(V8.H.reg[v]===5)continue;const x=P[v*3]-C[0],y=P[v*3+1]-C[1],z=P[v*3+2]-C[2],l=Math.hypot(x,y,z);if(P[v*3+1]<-.12)continue;const a=(Math.atan2(x,z)/TAU+.5)*NT,q=Math.acos(clamp(y/l,-1,1))/PI*NF;for(let da=-1;da<=1;da++)for(let dq=-1;dq<=1;dq++){const i=(Math.floor(a)+da+NT)%NT,j=clamp(Math.floor(q)+dq,0,NF-1),o=j*NT+i;if(!da&&!dq)CR[o]=Math.max(CR[o],l);else if(CR[o]===0)CR[o]=l*.985;}}
       for(let i=0;i<NT;i++)for(let j=0;j<NF;j++)if(!CR[j*NT+i])CR[j*NT+i]=.09;let t=0;for(let i=0;i<NT;i++)t+=CR[i]/NT;for(let i=0;i<NT;i++)CR[i]=Math.max(CR[i],t);}
      const crR=(x,y,z)=>{const l=Math.hypot(x,y,z)||1e-4,a=((Math.atan2(x,z)/TAU+.5)*NT-.5+NT)%NT,q=clamp(Math.acos(clamp(y/l,-1,1))/PI*NF-.5,0,NF-1.001),i=Math.floor(a)%NT,i2=(i+1)%NT,j=Math.floor(q),fa=a-Math.floor(a),fq=q-j;return mix(mix(CR[j*NT+i],CR[j*NT+i2],fa),mix(CR[j*NT+NT+i],CR[j*NT+NT+i2],fa),fq);},RR=[1,1,1];
      for(let i=0;i<T.length;i+=3){const w=(me(T[i])+me(T[i+1])+me(T[i+2]))/3;if(w<.30)continue;const a=V(T[i]),d=V(T[i+1]),e=V(T[i+2]),u=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],q=[e[0]-a[0],e[1]-a[1],e[2]-a[2]],n=[u[1]*q[2]-u[2]*q[1],u[2]*q[0]-u[0]*q[2],u[0]*q[1]-u[1]*q[0]],l=Math.hypot(...n)||1,mi=E.mis?(E.mis(Math.abs(a[0]),a[1],a[2])?1.7:.8):1;ac+=l*w*mi;A.push([ac,a,u,q,n.map(x=>x/l),w]);}
      if(!A.length)return;const cor=sp.seed??.5,gris=clamp((sp.old||0)*1.1-.35,0,.85),jit=.82+.36*hash2(cor*317,4.4),on0=(E.on||0)*(.7+.6*hash2(cor*211,8.1)),mo=sp.player?1:.62,N=Math.round(E.fi*mo),W0=E.W*(sp.player?1.1:1.45);
      for(let k=0;k<N;k++){const qa=(k+R())/N*ac;let lo_=0,hi=A.length-1;while(lo_<hi){const m=(lo_+hi)>>1;if(A[m][0]<qa)lo_=m+1;else hi=m;}const[,a,u,e,n,w]=A[lo_];let x=R(),y=R();if(x+y>1){x=1-x;y=1-y;}const p=[0,1,2].map(i=>a[i]+u[i]*x+e[i]*y),X=Math.abs(p[0]),kx=Math.round(Math.atan2(p[0],p[2]-.004)*15),ky=Math.round(p[1]*55),t1=hash2(kx+cor*50,ky+3),t2=hash2(kx*3+7,ky*5+cor*40);
        const curto=E.L(X,p[1],p[2])<.012,L=(p[1]<-.015&&E.seg<9&&!E.no?Math.min(E.L(X,p[1],p[2]),nome==='repartido'?9:.016):E.L(X,p[1],p[2]))*(curto?.7+.6*R():jit*(.72+.26*R()+.20*t1))*(.55+.45*w),g=curto?1:E.seg,st=L/g,jo_=(R()-.5)*.005,fa=t1*TAU,vo=E.vo*(.6+.8*t2);let d=E.d(p[0],p[1],p[2],X).slice(),h=[...p],pts=[[...p]],ds=[];
        if(E.no)d=[0,1,2].map(j=>E.no[j]-p[j]);
        for(let i=0;i<g;i++){const f=(i+1)/g;let q=d;if(E.no)q=[0,1,2].map(j=>E.no[j]-h[j]);let dl=Math.hypot(...q)||1;q=q.map(v=>v/dl);if(E.no&&dl<.012){break;}
          /* raiz sai da pele e deita; depois o peso manda, colado à forma da cabeça */const rx=[h[0]-C[0],h[1]-C[1],h[2]-C[2]],rl=Math.hypot(...rx)||1,nr=rx.map(v=>v/rl),pe_=E.no||E.ergue||curto?0:Math.max(p[1]<.0?.85:0,ss(.10,.85,f)*(on0>.7?.55:1));let v=[q[0]+(t2-.5)*.16,q[1],q[2]+(t1-.5)*.16];
          if(E.ergue&&!curto)v=[q[0]*.4+(t2-.5)*.12,q[1],q[2]*(.4+.9*f)];else{let dn=v[0]*nr[0]+v[1]*nr[1]+v[2]*nr[2];v=v.map((z,j)=>z-nr[j]*dn);let vl=Math.hypot(...v)||1;v=v.map(z=>z/vl);v=[mix(v[0],-nr[0]*.10,pe_),mix(v[1],-1,pe_),mix(v[2],-nr[2]*.10,pe_)];const so=vo*.75*Math.pow(1-f,2)*(E.no?.3:1);v=v.map((z,j)=>z+nr[j]*so);}const vl=Math.hypot(...v)||1;v=v.map(z=>z/vl);
          let z=[0,1,2].map(j=>h[j]+v[j]*st);
          if(on0&&!curto){const am=on0*.0065*Math.min(1,f*1.6),fq=f*TAU*(on0>.7?2.2:1.5)+fa;z=[z[0]+am*Math.cos(fq),z[1]+am*.5*Math.sin(fq*1.1),z[2]+am*Math.sin(fq)];}
          /* fora do crânio */{const cx=[z[0]-C[0],z[1]-C[1],z[2]-C[2]],ce=Math.hypot(...cx),mi=crR(...cx)+(.0024+.0062*vo*Math.sin(Math.PI*Math.min(1,.15+f*.75))+.0032*t2);if(z[1]>-.030&&!curto&&ce<mi){const kf=mi/ce;for(let j=0;j<3;j++)z[j]=C[j]+cx[j]*kf;}}
          /* na testa e no rosto, abre para os lados */if(z[1]<.075&&z[2]>.040&&!E.ab&&!curto&&!E.ergue){const min=.074+.006*t2;if(Math.abs(z[0])<min)z[0]=(z[0]+(p[0]<0?-1e-4:1e-4)<0?-1:1)*mix(Math.abs(z[0]),min,.85);z[2]=Math.min(z[2],.052);}
          /* pescoço e ombro */if(z[1]<-.030&&!curto&&!E.no&&z[1]>-.15){const an=Math.atan2(z[0],z[2]-hu.cas[1]),rr=csR(Math.max(z[1],-.12),an)+.006+.005*t2,rh=Math.hypot(z[0],z[2]-hu.cas[1])||1e-3;if(rh<rr){z[0]*=rr/rh;z[2]=hu.cas[1]+(z[2]-hu.cas[1])*rr/rh;}}
          /* fio curto não atravessa a orelha */if(E.seg<9&&!E.no&&Math.abs(z[0])>.066&&z[1]<.052&&z[1]>-.034&&z[2]>-.024&&z[2]<.056)break;
          if(E.seg<9&&!E.no&&!E.mis&&nome!=='repartido'&&z[1]<-.042)break;
          const yc=E.ab?E.ab(Math.abs(z[0]),z[2])+jo_:-9;if(z[1]<yc){if(h[1]<=yc)break;const kk=(h[1]-yc)/Math.max(1e-5,h[1]-z[1]);z=[0,1,2].map(j=>h[j]+(z[j]-h[j])*kk);pts.push(z);break;}
          pts.push(z);h=z;}
        const G=pts.length-1;if(G<1)continue;const cz=R()<gris,cc=cz?lerpC(c,[.34,.325,.30],.30+.45*gris+.15*R()):mul(c,.66+.30*R()+.34*(t1-.3)),fx=(790+R()*330)/3072,fw=(300+R()*80)/3072,f0=b.n,W=W0*(.7+.6*R());
        for(let i=0;i<=G;i++){const f=i/G,q=pts[i],q0=pts[Math.max(0,i-1)],q1=pts[Math.min(G,i+1)],dd=[q1[0]-q0[0],q1[1]-q0[1],q1[2]-q0[2]];let no=[(q[0]-C[0])/RR[0],(q[1]-C[1])/RR[1]*(q[1]<0?.15:1),(q[2]-C[2])/RR[2]];const nl=Math.hypot(...no)||1;no=no.map(v=>v/nl);let t=[dd[1]*no[2]-dd[2]*no[1],dd[2]*no[0]-dd[0]*no[2],dd[0]*no[1]-dd[1]*no[0]];const tl=Math.hypot(...t)||1;t=t.map(v=>v/tl);
          const lar=W*(curto?1-.5*f:f<.01?.6:1-.62*f*f*(E.ab||E.no?.35:1)),ca=q[1]<-.07?ss(-.07,-.20,q[1])*.6:0;
          for(const s of[-1,1]){const m=b.v((q[0]+t[0]*s*lar)*hx,yHd+(q[1]+t[1]*s*lar)*hk,oz+(q[2]+t[2]*s*lar)*hk,0,0,mul(cc,(.58+.42*Math.min(1,f*2.2))*(.96+.12*f)),[.60,0,7],ca>.01?[[B.head,1-ca],[B.neck,ca*.35],[B.torso,ca*.65]]:wH);b.ft[m*2]=fx+fw*f;b.ft[m*2+1]=(1536+(s<0?64:112))/1792;b.nf.push([m,no[0]*.85+n[0]*.15,no[1]*.85+n[1]*.15+.05,no[2]*.85+n[2]*.15]);b.id[m]=0;}}
        for(let i=0;i<G;i++){const z=f0+i*2;b.i.push(z,z+1,z+3,z,z+3,z+2);}}
      if(E.no)b.ball((()=>{const d=E.no.map((v,j)=>v-C[j]),l=Math.hypot(...d),k=(crR(...d)+.016)/l;return[0,yHd+(C[1]+d[1]*k)*hk,oz+(C[2]+d[2]*k)*hk];})(),[.031,.028,.030],{sa:14,sb:9,f:(a,q)=>1+.10*Math.sin(a*2+q*11)+.04*Math.sin(a*7+q*3),cf:q=>mul(c,.55+.40*q),s:S_.cabelo,w:wH});};
    /* quem usa o quê: a escolha da pessoa, ou um corte de homem ou de mulher do tempo dela */
    let cabe_=null;const CABE=()=>cabe_||(cabe_=(()=>{if(sp.cabe)return sp.cabe;if(sp.corte)return sp.corte;const h=hash2((sp.seed??.5)*613+2.7,9.3),tira=L=>L[Math.floor(h*L.length)%L.length],le=sp.hairLen;
      if(fem)return sp.braids?'braid01':sp.bun?tira(['ponytail01','coque']):(le??.16)>.11?tira(['long01','bob01','ondulado','repartido','braid01','ponytail01','coque','long01']):tira(['bob01','short03','repartido']);
      if(sp.braids)return'braid01';if(sp.bun)return'coque';if(TJ&&TJ.corpo==='habito'&&!sp.kid)return'tonsura';if((sp.old||0)>.45&&h<.45)return'entradas';
      return(le??.06)>.12?tira(['long01','repartido','viking','ondulado','bob01','coque']):tira(['short02','cuia','short01','jogado','raspado','short01','jogado','cuia','entradas','short02']);})());
    /* o couro debaixo dos fios toma a cor deles: entre um fio e outro não se vê careca */
    const couroC=(E,c)=>{const Q=V8.H.base;for(const[n,v]of b._cab||[]){const X=Math.abs(Q[v*3]),Y=Q[v*3+1],Z=Q[v*3+2],m=clamp(couroM(v,0)*E.m(X,Y,Z),0,1);if(m<.02)continue;const w=m*(E.L(X,Y,Z)<.012?.68:.92);for(let j=0;j<3;j++)b.c[n*3+j]=mix(b.c[n*3+j],c[j]*.55,w);}};
    const penteia=()=>{const c=mul(hairC,1.25);const n=CABE();if(FC[n]){couroC(FC[n],c);if(!FC[n].rente)fiosC(n,c);}else pelo(n,c,{solto:1});};
    const hairShell=(len,o={})=>{if(hu){const Q=V8.H.base,P=hu.cab,T=V8.H.tri(HL>1?1150:HL?2500:4600),M=new Map(),rec=(o.rec||0)+(fem?0:0.35*(hash2(sp.seed*97,3))),fc=!o.rec&&FC[CABE()],me=v=>{let q=M.get(v);if(q===undefined){const X=Math.abs(Q[v*3]),Y=Q[v*3+1],Z=Q[v*3+2];M.set(v,q=couroM(v,rec)*(o.rec?ss(0.105,0.055,Y):1)*(fc?clamp(fc.m(X,Y,Z),0,1)*(fc.L(X,Y,Z)<.012?.34:1):1));}return q;},sel=[];
        for(let i=0;i<T.length;i+=3)if(me(T[i])+me(T[i+1])+me(T[i+2])>0.12)sel.push(T[i],T[i+1],T[i+2]);
        const NL=HL>1?1:o.rec?2:HL?3:4,vol=o.vol??1,risca=(sp.seed*13%1-0.5)*0.05;
        for(let l=0;l<NL;l++){const f=(l+1)/NL;malha(sel,v=>{const X=Q[v*3],Y=Q[v*3+1],Z=Q[v*3+2],w=me(v),th=Math.atan2(X-risca*ss(0.06,0.15,Y),Z-0.01),me_=Math.floor(th*9+Math.sin(Y*60+th*3)*0.5),st=hash2(me_+sp.seed*31,5+l),on=Math.sin(th*27+Y*35+l*1.7),tr_=ss(0.045,-0.030,Z),d=Math.hypot(X,Y-0.035,Z-0.01)||1,
              esp=(0.0022+(0.0075+0.0055*vol*(0.6+0.8*st)+0.0016*on)*f*(o.rec?0.35:1))*w*(1+0.35*ss(0.02,0.09,Z)*ss(0.08,0.13,Y)),
              baixo=ss(0.075,-0.050,Y)*Math.max(tr_,ss(0.060,0.080,Math.abs(X))*ss(0.07,0.03,Z)),cai=len*baixo*w*(0.62+0.5*st)*(0.75+0.25*f);
            let x=(P[v*3]+X/d*esp)*hx,y=P[v*3+1]+(Y-0.035)/d*esp-cai,z=P[v*3+2]+(Z-0.01)/d*esp;
            if(cai>0.012){const a=Math.atan2(x/hx,z-hu.cas[1]),rr=csR(Math.max(y,-0.13),a)+0.007+0.006*f+0.05*Math.max(0,-0.10-y),rh=Math.hypot(x/hx,z-hu.cas[1]);if(rh<rr){x*=rr/rh;z=hu.cas[1]+(z-hu.cas[1])*rr/rh;}}
            return b.v(x,yHd+y*hk,hu.m.headZ+z*hk,th*5+l*.3,(Y-cai)*4,mul(hairC,(0.50+0.62*st+0.10*on)*(0.50+0.50*f)*(1-0.35*ss(0.02,0.1,cai)*(1-f))),S_.cabelo,cai>0.08?[[B.head,0.5],[B.neck,0.2],[B.torso,0.3]]:wH,w-1.001);});}
        return;}
      const N=SG(54),M=o.m||10,first=b.n,R=rnd(Math.floor(sp.seed*777)+3);const st=[];for(let i=0;i<=N;i++)st.push(R());
      for(let l=0;l<(o.layers||2);l++)for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const th=PI*(i/N*2-1),q=j/M,side=Math.abs(th)/PI,k=i%N;
          const hem=side<0.30?mix(0.094,0.085,side/0.3)-0.018*ss(0.2,0.3,side)*(1-(o.rec||0)):side<0.5?mix(0.067,-0.012,ss(0.30,0.46,side)):mix(-0.012,-0.085,ss(0.5,0.8,side));
          const hy=hem*K-len*ss(0.36,0.60,side)*(0.82+0.3*st[k])-(o.fr||0)*(side<0.3?st[k]:0),topPh=0.0,y0=RY+0.012;
          let y=mix(y0,hy,Math.pow(q,0.9)),cy=Math.max(y,-0.10*K),ph=Math.acos(clamp(cy/(RY+0.012),-1,1)),p=skull(th,ph,0.010+0.007*l);
          const lock=(st[k]-0.5)*0.010+0.0045*Math.sin(i*2.4+l)+0.012*(1-q)*ss(0.0,0.4,q)*(o.vol??1);let nx=p[0]*(1+lock/RX),nz=p[2]*(1+lock/RZ)-(p[2]>0?bump(p[0],cy)*0.9:0);
          if(y<cy){const d=cy-y;nz-=d*0.10;nx*=1+d*0.35;}
          b.v(hc[0]+nx,hc[1]+y+(y<cy?0:0),hc[2]+nz,i/N*9,q*(1+len*4)*1.5+l*0.4,mul(hairC,(0.50+0.62*st[(k*7+l*3)%N])*(0.72+0.28*ss(0,0.5,q))*(l?1:0.7)),S_.cabelo,y<-0.12?[[B.head,0.45],[B.neck,0.25],[B.torso,0.3]]:wH);}
      for(let l=0;l<(o.layers||2);l++){const f=first+l*(M+1)*(N+1);for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=f+j*(N+1)+i;b.i.push(a,a+N+1,a+N+2,a,a+N+2,a+1);}}};
    /* barba rente ao rosto: a própria pele do queixo, puxada para fora em mechas */
    const barbaM=barbaZ;
    const beard=(len,o={})=>{if(BE)len=Math.max(.012,BE.q*.8);if(CH_&&!sp.dwarf){barbaF(len,mul(sp.beardHex?col(sp.beardHex):hairC,1.15));return;}if(hu){const Q=V8.H.base,P=hu.cab,T=CH_?V8.H.cheia.cab.t:V8.H.tri(HL>1?1150:HL?2500:4600),c=sp.beardHex?col(sp.beardHex):hairC,M=new Map(),me=v=>{let q=M.get(v);if(q===undefined)M.set(v,q=barbaM(v));return q;},sel=[];
        for(let i=0;i<T.length;i+=3)if(me(T[i])+me(T[i+1])+me(T[i+2])>0.12)sel.push(T[i],T[i+1],T[i+2]);
        const NL=CH_?(len>0.1?9:6):len>0.1?4:3;for(let l=0;l<NL;l++){const f=(l+1)/NL;malha(sel,v=>{const X=Q[v*3],Y=Q[v*3+1],Z=Q[v*3+2],w=me(v),ba=ss(-0.035,-0.105,Y)*ss(0.075,0.0,Math.abs(X)),st=hash2(Math.round(X*260)+sp.seed*31,Math.round(Z*90)+3),d=Math.hypot(X,Z-0.02)||1,esp=(0.0016+Math.min(0.016,len*0.10))*w*f*(0.7+0.6*st)*(Y>-0.028?0.55:1),cai=len*w*ba*f*(0.55+0.6*st)*ss(0.0,0.07,Z+0.02),x=(P[v*3]+X/d*esp)*hx*(1-ba*f*Math.min(0.42,len*1.9)),y=(P[v*3+1]-cai-esp*0.25)*hk,z=(P[v*3+2]+(Z-0.02)/d*esp+cai*0.10)*hk;
            return b.v(x,yHd+y,hu.m.headZ+z,X*22,Y*7-cai*3,mul(c,(0.42+0.60*st)*(0.55+0.45*f)),S_.cabelo,cai>0.07?[[B.head,0.75],[B.torso,0.25]]:wH,w-1.001);});}
        return;}
      const N=SG(34),M=9,c=sp.beardHex?col(sp.beardHex):hairC,R=rnd(Math.floor(sp.seed*555)+9),st=[];for(let i=0;i<=N;i++)st.push(R());
      for(let l=0;l<2;l++){const first=b.n;for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const u=i/N*2-1,th=u*1.72,q=j/M,au=Math.abs(u),top=(au<0.20?-0.058:mix(-0.056,0.0,ss(0.20,0.95,au)))*K,bot=(-0.146-len*Math.pow(Math.cos(u*1.45),2)*(0.75+0.4*st[i]))*K,y=mix(top,bot,q),cy=Math.max(y,-0.132*K);
            const p=skull(th,Math.acos(clamp(cy/RY,-1,1)),0.004+0.006*l),d=cy-y,bulk=Math.sin(Math.min(1,q*1.5)*PI*0.5)*0.011+(st[i]-0.5)*0.008,tp=1-ss(0,len*K+0.02,d)*0.62;
            b.v(hc[0]+p[0]*(1+bulk/RX)*tp,hc[1]+y,hc[2]+p[2]*(1+bulk/RZ)*mix(1,0.92,ss(0,0.2,d))+d*0.05,i/N*5,q*(1+len*3),mul(c,(0.45+0.65*st[(i*5+l)%N])*(l?1:0.65)),S_.cabelo,d>0.08?[[B.head,0.7],[B.torso,0.3]]:wH);}
        for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=first+j*(N+1)+i;if(j<2&&Math.abs(i/N*2-1)<0.13&&j===1)continue;b.i.push(a,a+N+1,a+N+2,a,a+N+2,a+1);}}};
    const hood=(c,s,o={})=>{/* o molde antigo abria até o alto da cabeça: gente usa o capuz de pano de verdade, com a mesma murça */if(hu&&!o.so)veste('capuz',c,s,{cab:2,fora:.013});else if(!o.so)for(const [inf,k,A] of[[0.030,1,0.98],[0.022,0.45,0.94]])b.tube([0,1,2,3,4,5,6,7,8].map(i=>{const T=[[0.205,0.018,0.030,-0.030],[0.188,0.075,0.085,-0.020],[0.135,0.118,0.134,-0.004],[0.06,0.134,0.154,0.004],[-0.02,0.136,0.156,0.004],[-0.10,0.126,0.142,0],[-0.17,0.120,0.126,-0.008],[-0.235,0.190,0.146,-0.016],[-0.30,0.262,0.168,-0.018]][i];
        return{y:hc[1]+T[0]*K,z:hc[2]+T[3]-0.010,rx:(T[1]+inf-0.022)*(i>6?wd*dw:K),rz:T[2]+inf-0.022,c:mul(c,k*(i>5?0.8:1)),s,w:i<5?wH:i<7?[[B.head,0.35],[B.neck,0.3],[B.torso,0.35]]:[[B.torso,1]]};}),SG(28),{a0:A,a1:TAU-A,f:(a,q)=>[1+0.035*Math.sin(a*6+q*9),q<0.2?0.02*Math.max(0,-Math.cos(a)):0]});
      b.tube((o.so?/* sobre a malha, só a gola: a murça inteira furava o peito */[[-0.16,0.118,0.134],[-0.195,0.142,0.146],[-0.225,0.168,0.140],[-0.25,0.180,0.118]]:[[-0.16,0.118,0.134],[-0.20,0.150,0.150],[-0.25,0.205,0.162],[-0.31,0.268,0.176]]).map((T,i)=>({y:hc[1]+T[0]*K,z:hc[2]-0.026,rx:T[1]*(i>1?wd*dw:K),rz:T[2],c:mul(c,[0.5,0.9,0.85,0.6][i]),s})),SG(28),{w:(x,y)=>wT(x,y),f:(a,q)=>[1+0.05*Math.sin(a*7+1),-0.05*Math.max(0,Math.cos(a))*q]});};
    const hat=(c,s,o={})=>{const y=hc[1]+0.085*K;b.tube([[0.10,0.015,0.015],[0.095,0.060,0.075],[0.072,0.086,0.108],[0.0,0.108,0.134],[-0.006,0.135,0.160],[-0.018,o.brim||0.235,(o.brim||0.235)*1.05],[-0.024,(o.brim||0.235)*0.985,(o.brim||0.235)*1.03],[-0.012,0.11,0.13]].map((T,i)=>({y:y+T[0]*(o.h||1),z:hc[2]-0.004,rx:T[1]*K,rz:T[2]*K,c:mul(c,i===3?0.45:0.9),s,w:wH})),SG(28),{f:(a,q,R)=>[1,R.rx>0.2?0.018*Math.sin(a*3+sp.seed*9)-0.012*Math.cos(a*2):0]});};
    const cap=(c,s,o={})=>b.tube([[0.178,0.010],[0.168,0.052],[0.135,0.088],[0.085,0.108],[0.038,0.1125],[0.026,0.1125]].map((T,i)=>({y:hc[1]+T[0]*K,z:hc[2]-0.004,rx:(T[1]+0.005)*K,rz:T[1]*1.24*K,c:mul(c,i>3?0.6:0.95),s,w:wH})),SG(24),{f:(a,q)=>[1+(o.puff||0)*Math.sin(q*3)*0.2,q>0.5?-0.06*Math.max(0,-Math.cos(a)):0]});
    const scarf=(c,s)=>{b.tube([[0.180,0.014],[0.165,0.066],[0.120,0.102],[0.05,0.122],[-0.03,0.124],[-0.10,0.112],[-0.15,0.098],[-0.20,0.120]].map((T,i)=>({y:hc[1]+T[0]*K,z:hc[2]-0.006,rx:T[1]*K,rz:T[1]*1.2*K,c:mul(c,0.78+0.2*Math.sin(i*2)),s,w:i<6?wH:[[B.head,0.4],[B.torso,0.6]]})),SG(24),{a0:0.86,a1:TAU-0.86,f:(a,q)=>[1+0.03*Math.sin(a*8+q*12)]});
      b.tube([[-0.125,0.088],[-0.155,0.094],[-0.185,0.104],[-0.215,0.128]].map((T,i)=>({y:hc[1]+T[0]*K,z:hc[2]-0.010,rx:T[1]*K,rz:T[1]*1.08*K,c:mul(c,i%2?0.9:0.6),s,w:[[B.neck,0.5],[B.torso,0.5]]})),SG(20));};
    const helmet=(kind,c,s)=>{const e=0.5*PI,H=(T,o={})=>b.tube(T.map((f,i)=>({y:hc[1]+f[0]*K,z:hc[2]+(f[3]||0),rx:f[1]*K,rz:f[2]*K,c:mul(c,f[4]||1),s,w:wH})),SG(28),o);
      const dark=(T,o)=>b.tube(T.map(f=>({y:hc[1]+f[0]*K,z:hc[2]+(f[3]||0),rx:f[1]*K,rz:f[2]*K,c:[0.004,0.004,0.005],s:[1,0,CH.couro],w:wH})),SG(14),o);
      if(kind==='grande'){H([[0.192,0.004,0.004],[0.190,0.094,0.112,0,0.9],[0.178,0.118,0.140,0,0.55],[0.03,0.127,0.153],[0.018,0.130,0.157,0,0.6],[-0.02,0.130,0.157,0,0.9],[-0.13,0.122,0.148],[-0.185,0.112,0.134,0,0.5]],{f:a=>[1+0.07*Math.pow(Math.max(0,Math.cos(a)),8)]});
        dark([[0.016,0.131,0.160],[0.003,0.131,0.160]],{a0:0.10,a1:0.86});dark([[0.016,0.131,0.160],[0.003,0.131,0.160]],{a0:-0.86,a1:-0.10});
        b.ball([0,hc[1]-0.03*K,hc[2]+0.168*K],[0.012,0.135*K,0.006],{dir:[0,0,1],p1:1.6,sa:6,sb:3,c:C_.bronze,s:S_.ferro,w:wH});
        for(let i=0;i<12;i++)b.ball([(i%2?1:-1)*(0.030+0.016*(i%6>>1))*K,hc[1]+(-0.055-0.022*Math.floor(i/6)*1.2)*K,hc[2]+(0.158-0.004*(i%6>>1))*K],[0.0038,0.0038,0.003],{dir:[0,0,1],p1:1.6,sa:6,sb:1,c:[0.005,0.005,0.005],s:[1,0,1],w:wH});}
      else if(kind==='bacinete'||kind==='celada'){H([[0.215,0.004,0.004,-0.02],[0.200,0.040,0.052,-0.015],[0.160,0.086,0.108,-0.008],[0.09,0.116,0.142],[0.02,0.121,0.148],[-0.02,0.122,0.148]],{f:a=>[1+0.05*Math.pow(Math.max(0,Math.cos(a)),10)]});
        H([[-0.02,0.122,0.148],[-0.08,0.120,0.140],[-0.14,0.120,0.142,-0.008],[-0.175,0.136,0.170,-0.016,0.55]],{a0:1.0,a1:TAU-1.0});
        H([[0.040,0.126,0.154,0,0.6],[0.018,0.128,0.160]],{a0:-1.3,a1:1.3});dark([[0.018,0.126,0.157],[0.004,0.126,0.157]],{a0:-1.0,a1:1.0});
        H([[0.004,0.128,0.162,0,0.7],[-0.05,0.126,0.176],[-0.10,0.118,0.160],[-0.15,0.106,0.136,0,0.55]],{a0:-1.3,a1:1.3,f:a=>[1+0.16*Math.pow(Math.max(0,Math.cos(a)),5)]});}
      else if(kind==='chapeu'){H([[0.200,0.004,0.004],[0.190,0.045,0.058],[0.150,0.092,0.116],[0.095,0.114,0.140],[0.072,0.118,0.144,0,0.6],[0.055,0.175,0.200],[0.030,0.215,0.238,0,0.7],[0.026,0.210,0.232,0,0.4],[0.06,0.116,0.14,0,0.4]],{f:a=>[1+0.04*Math.pow(Math.abs(Math.cos(a)),12)]});}
      else if(kind==='nasal'){H([[0.222,0.004,0.004],[0.200,0.034,0.044],[0.150,0.082,0.102],[0.090,0.111,0.137],[0.050,0.118,0.145,0,0.95],[0.046,0.123,0.150,0,0.6],[0.026,0.123,0.150,0,0.75]],{});
        b.ball([0,hc[1]-0.014*K,hc[2]+0.150*K],[0.012,0.052*K,0.007],{dir:[0,0,1],p1:1.7,sa:8,sb:3,c:mul(c,0.8),s,w:wH});}};
    const coif=(c=C_.acoE)=>{b.tube([[0.186,0.006],[0.172,0.060],[0.128,0.098],[0.055,0.1165],[-0.03,0.118],[-0.10,0.108],[-0.15,0.098]].map((T,i)=>({y:hc[1]+T[0]*K,z:hc[2]-0.004,rx:T[1]*K,rz:T[1]*1.21*K,c,s:S_.malha,w:i<6?wH:[[B.head,0.6],[B.neck,0.4]]})),SG(26),{a0:0.80,a1:TAU-0.80});
      b.tube([[-0.118,0.092,0.120],[-0.16,0.096,0.108],[-0.205,0.130,0.122],[-0.25,0.205,0.150],[-0.30,0.262,0.168]].map((T,i)=>({y:hc[1]+T[0]*K,z:hc[2]-0.012,rx:T[1]*(i>2?wd*dw:K),rz:T[2],c:mul(c,0.9),s:S_.malha})),SG(26),{w:(x,y)=>y>yN+0.06?[[B.head,0.6],[B.neck,0.4]]:wT(x,y)});};

    /* armadura da forja (41b): a parte mole é roupa modelada, a dura é chapa medida sobre ela */
    const FJ=hu&&V8.roupa&&V8.batechapa?1:0,AR_=FJ&&sp.armor&&V8.ARMADURAS[sp.armor]||null,cinge=AR_&&!sp.kid&&AR_.aperta||0,TA=AR_?AR_.traje({sp,C_,S_,c1,c2,mul,lerpC,col}):null,_te=TA&&sp.terra&&Object.assign(TA,{calca:sp.terra.calca},TA.S?{}:{manga:sp.terra.manga}),A=AR_?'':sp.armor||'',TJ=!A&&hu&&V8.roupa&&(TA||sp.traje)||null;
    /* peça de pano modelada: soma as formas da pessoa e prende cada ponto aos ossos dela */
    const homem=()=>V8.H.homem||(V8.H.homem=V8.H.pessoa({seed:.5,girth:1,mus:0}).m0);
    const veste=(n,cor,S,o={})=>{const Q=V8.roupa.peca(n),P=V8.roupa.pos(n,hu.W),T=Q.t[CH_?0:sp.lo>1?2:1],M=new Map(),axm=hu.m.arm[0],ff=o.fora||0;
      /* a roupa nasceu na medida de origem (a do homem, quando a peça só existe nele): cada altura vai para a junta desta pessoa */
      const dH=fem&&!sp.kid&&V8.roupa.deHomem(n);if(dH||!sp.kid&&!sp.dwarf){const H0=dH?homem():hu.m0,fp=hu.fp||1,alt=q=>{const h=q.hips,t=h+q.waist+q.torso,s=t+q.arm[1],k=h+q.leg[1]+q.knee;return{t:[0,k+q.ankle,k,h,h+q.waist,t,s,t+q.neck,t+q.neck+q.head],b:[s+q.elbow+q.wrist,s+q.elbow,s]};},A0=alt(H0),A1=alt(hu.m),
          mapa=(X,Y,y)=>{if(y<=X[0])return Y[0]+y-X[0];for(let i=1;i<X.length;i++)if(y<=X[i])return mix(Y[i-1],Y[i],(y-X[i-1])/(X[i]-X[i-1]||1));return Y[Y.length-1]+y-X[X.length-1];},da=hu.m.arm[0]-H0.arm[0],kx=mix(1,hu.m.arm[0]/H0.arm[0],.7),dl=hu.m.leg[0]-H0.leg[0];
        for(let v=0;v<P.length/3;v++){const a=Math.abs(Q.a[v])/127,sg=a>.02?Math.sign(Q.a[v]):Math.sign(P[v*3])||1,y=P[v*3+1],pn=ss(H0.hips-.02,H0.hips-.22,y),x=P[v*3],xt=mix(x*(o.cab?1:kx),x+sg*dl,pn);
          P[v*3]=mix(xt,x+sg*da,a);if(fp!==1&&!o.cab&&y<.17&&a<.02){const q=mix(fp,1,ss(.09,.17,y)),c=sg*hu.m.leg[0];P[v*3]=c+(P[v*3]-c)*q;P[v*3+2]*=q;}P[v*3+1]=mix(mapa(A0.t,A1.t,y),mapa(A0.b,A1.b,y),a);
          if(dH&&n==='tunica'&&P[v*3+2]>0){const q=(P[v*3+1]-(A1.t[5]+.055))/.105;P[v*3+2]+=.008*Math.exp(-q*q)*(1-a);}}}
      /* a bota nasceu para fora do tornozelo e a barra da calça para dentro: o sapato saía pelo lado. As duas vão para o eixo da canela */
      if(hu&&o.perna&&!sp.kid){const cal=/^calca|^bufante/.test(n),b0=cal?.07:.12,b1=cal?.15:.20;let x0=9,x1=-9;for(let v=0;v<P.length;v+=3)if(P[v+1]>b0&&P[v+1]<b1){const x=Math.abs(P[v]);if(x<x0)x0=x;if(x>x1)x1=x;}
        if(x1>x0){const d=lx+.004-(x0+x1)/2;for(let v=0;v<P.length;v+=3){const g=Math.sign(P[v])||1;P[v]+=g*d*(cal?ss(.42,.16,P[v+1]):1);if(n==='bota'&&TJ&&!TJ.bufante){/* o cano entra na barra da calça */const k=1-.16*ss(.13,.19,P[v+1]),c=g*(lx+.004);P[v]=c+(P[v]-c)*k;P[v+2]=.012+(P[v+2]-.012)*k;}}}}
      /* sal: crosta clara que sobe da barra */let y0=9;if(o.sal){for(let i=1;i<P.length;i+=3)if(P[i]<y0)y0=P[i];if(o.longa&&y0<yH)y0=yH+.02-(yH+.02-y0)*o.longa;}const rs=(sp.seed??.5)*37;
      /* a calça nasceu com as pernas coladas por dentro, como membrana, até perto do joelho: abaixo do fundilho cada perna ganha a sua face de dentro */
      const sep=o.perna===1&&/^calca|^bufante/.test(n)&&!sp.kid,yC=yL-.075,CX=.016,LA=v=>{const y=P[v*3+1];return y>yC?0:P[v*3]<-CX?-1:P[v*3]>CX?1:0;};let lado8=0;
      for(let i=0;i<T.length;i++){if(sep&&i%3===0){const A=[T[i],T[i+1],T[i+2]],L=A.map(LA);lado8=Math.sign(L[0]+L[1]+L[2])||(P[A[0]*3]+P[A[1]*3]+P[A[2]*3]<0?-1:1);}
        if(o.acima&&i%3===0&&P[T[i]*3+1]<o.acima&&P[T[i+1]*3+1]<o.acima&&P[T[i+2]*3+1]<o.acima){i+=2;continue;}if(o.abaixo&&i%3===0&&Math.max(P[T[i]*3+1],P[T[i+1]*3+1],P[T[i+2]*3+1])>o.abaixo){i+=2;continue;}const v=T[i],meio8=sep&&P[v*3+1]<=yC&&(Math.abs(P[v*3])<=CX||P[v*3]*lado8<0),ch8=meio8?v+lado8*1e6:v;let q=M.get(ch8);if(q===undefined){let x=P[v*3],y=P[v*3+1],z=P[v*3+2];const a=Math.abs(Q.a[v])/127,s=a>.02?Math.sign(Q.a[v]):Math.sign(x)||1,nx=Q.n[v*3]/127,ny=Q.n[v*3+1]/127,nz=Q.n[v*3+2]/127;
          x+=nx*ff;y=Math.max(.002,y+ny*ff);z+=nz*ff;if(o.cab===2){const h=ss(yN+.06,yN+.16,y);y+=.016*h;z-=.016*h;}
          /* o pano acompanha o tronco: acima do cinto sobra um dedo, não um palmo */
if(o.perna===1&&!sp.kid&&z<0)z+=.022*ss(yL-.32,yL-.20,y);/* o fundilho recolhe debaixo da saia */
          if(o.perna===1&&cinge===1&&!sp.fem&&y<yL+.06){/* a chapa aperta a saia também na frente: ali a coxa recolhe para dentro dela */const r=ss(yL-.30,yL-.18,y),c=Math.sign(x)*lx*.9,d=Math.hypot(x-c,z)||1,q=Math.max(0,d-.030*r)/d;if(z>0||Math.abs(x)>lx){x=c+(x-c)*q;z*=q;}}
          if(o.perna===1&&y>yL-.03&&!sp.kid){const E=torsoAt(y),an=Math.atan2(x/E.rx,(z-E.z)/E.rz),rb=Math.hypot(Math.sin(an)*E.rx,Math.cos(an)*E.rz)*chestF(an,y)+.006,h=Math.hypot(x,z-E.z),k=h>rb?mix(1,(rb+(h-rb)*.15)/h,ss(yL-.03,yL+.06,y)):1;x*=k;z=E.z+(z-E.z)*k;}
          if(!o.cab&&!o.perna&&a<.5&&y<yS+.02&&(y>yL-.34||cinge)){const E=torsoAt(Math.max(y,yL-.02)),an=Math.atan2(x/E.rx,(z-E.z)/E.rz),f=chestF(an,Math.max(y,yL-.02)),rb=Math.hypot(Math.sin(an)*E.rx,Math.cos(an)*E.rz)*f,e=Math.hypot(x,z-E.z)-rb,fo=.016+ff;
            if(e<.030&&y>yL-.34&&y<yW&&z<E.z+.02){/* a nádega não fura a saia */const k=(rb+mix(e,.030,ss(yL-.34,yL-.22,y)*(1-ss(yW-.06,yW,y))*ss(.02,-.03,z-E.z)))/(rb+e);x*=k;z=E.z+(z-E.z)*k;}
            else if(e>fo&&(y>yW-.10||cinge)){const k=(rb+fo+(e-fo)*mix(1,cinge===1?(z<E.z&&y<yH+.06?.75:.18):cinge?.28:.42,(1-a*2)*(cinge===1?1:ss(yW-(cinge?.24:.10),yW+(cinge?-.06:.02),y))*(1-ss(yS-.10,yS+.02,y))))/(rb+e);x*=k;z=E.z+(z-E.z)*k;}}
          if(o.fina&&y<.46){const f=1-(o.cano?.58:.20)*(o.cano?ss(.47,.37,y):ss(.46,.35,y)),c=(x<0?-1:1)*lx;x=c+(x-c)*f;z=-.012+(z+.012)*f;}/* a calça entra no cano */
          if(o.larga&&y>.50){const f=1-.24*ss(.50,.70,y);x*=f;z=-.01+(z+.01)*f;}/* o pano largo recolhe sob a túnica */
          if(o.longa&&y<yH+.02){const d=yH+.02-y;y-=d*(o.longa-1);x*=1+d*.35;z*=1+d*.35;}
          /* a manga nasceu de braço aberto: baixa e recolhe o ombro */
          if(o.ombro){const l=ss(.10,.22,Math.abs(x))*ss(yS-.20,yS-.02,y);y-=.030*l;x-=s*.020*l;}
          if(!o.cab){x+=s*(ax-axm)*a+x*(wd-1)*(1-a)*ss(yT,yS,y)*(1-ss(yS+0.04,yN,y));if(bel&&a<.6&&!o.perna){const be=bel*Math.exp(-Math.pow((y-(yW+0.06))/0.15,2))*(1-a);x*=1+be*.25;z=z*(1+be*.45)+be*.045;}}
          if(meio8){const g=legR_(y),k=ss(yC,yC-.05,y),xi=lado8*Math.max(.004,lx-g[0]*(hu?mbF(pnL(y),lado8,lado8<0?PI/2:-PI/2):1)-.012);x=mix(lado8*.006,xi,k);z=g[2]+(z-g[2])*mix(.8,.30,k);}
          const zo=Q.z[v],cv=clamp(1-(Q.c[v]-128)/128*.55,.55,1.18),mud=o.lama?mix(1-o.lama*2.2,1,ss(0,.42,y)):1,k=cv*mud*(.90+.16*fbm(x*7+3,y*6+z*7,3)),cc=zo&&o.z&&o.z[zo]||cor,Sv=o.zs&&o.zs[zo]?o.zs[zo]:zo===2&&o.z&&o.z[2]?S_.couro:zo===4?S_.pelo:S;
          let w;if(o.perna===2){const l=ss(.10,.17,y);w=[[x<0?B.ankleL:B.ankleR,1-l],[x<0?B.kneeL:B.kneeR,l]];}else if(o.perna){const l=meio8?ss(-1,1,lado8*ss(yC+.02,yC-.03,y)):ss(-.03,.03,x);w=meio8&&y<yC-.03?legW(lado8,y):l>.98||l<.02||y<yL-.16?legW(x<0?-1:1,y):[...legW(1,y).map(e=>[e[0],e[1]*l]),...legW(-1,y).map(e=>[e[0],e[1]*(1-l)])];}
          else if(o.cab){const h=o.cab===1?1:ss(yN-.05,yN+.09,y);w=[[B.head,h],[B.torso,(1-h)*(1-a)],[s<0?B.armL:B.armR,(1-h)*a]];}
          else{let t=y<yH?wSkirt(x,y):wTor(y);if(o.curta&&y<yH){const h=ss(yH+.02,yH-.20,y)*.97,l=ss(-.09,.09,x);t=[[B.hips,1-h],[B.legR,h*l],[B.legL,h*(1-l)]];}else if(y<yH&&!o.perna){/* saia comprida: passa de uma perna à outra na largura toda. Estreita, a passagem enrugava o pano ao andar */const l=Math.max(0,Math.min(1,.5+x/.32)),h=t[1][1]+t[2][1],q=y<yK?.84*ss(yK+.05,yA+.12,y):0;t=[t[0],[B.legR,h*(1-q)*l],[B.legL,h*(1-q)*(1-l)],[B.kneeR,h*q*l],[B.kneeL,h*q*(1-l)]];}else if(y<yK){const q=.84*ss(yK+.05,yA+.12,y),lk=ss(-.07,.07,x),tk=(t[1][1]+t[2][1])*q;t=[t[0],[t[1][0],t[1][1]*(1-q)],[t[2][0],t[2][1]*(1-q)],[B.kneeR,tk*lk],[B.kneeL,tk*(1-lk)]];/* a barra segue a canela: sentado, ela não fura mais a saia */}w=a>.02?[...t.map(e=>[e[0],e[1]*(1-a)]),...armW(s,y).map(e=>[e[0],e[1]*a])]:t;if(a>.02&&a<.98&&!sp.kid){/* passagem curta: o pano da axila não abre como asa */const q=ss(.18,.80,a);w=[...t.map(e=>[e[0],e[1]*(1-q)]),...armW(s,y).map(e=>[e[0],e[1]*q])];}}
          if(w.length>4){/* o motor aceita quatro ossos: tira o quinto de todos, sem degrau, senão o pano enruga */const m=new Map();for(const[q,k]of w)m.set(q,(m.get(q)||0)+k);w=[...m].sort((p,q)=>q[1]-p[1]);if(w.length>4){const c=w[4][1];w=w.slice(0,4).map(e=>[e[0],e[1]-c]);if(w[0][1]<1e-4)w[0][1]=1;}}
          const sl=o.sal?o.sal*ss(y0+.30,y0+.04,y+.16*(fbm(x*9+rs,y*5+z*9,3)-.5)):0;q=b.v(x,y,z,Q.uv[v*2]*Q.uk,Q.uv[v*2+1]*Q.uk,sl>.01?lerpC(mul(cc,k),[.30,.295,.27],sl):mul(cc,k),Sv,w);if(o.remendo&&!zo){b.ft[q*2]=Q.uv[v*2]*Q.uk*.60+rs;b.ft[q*2+1]=Q.uv[v*2+1]*Q.uk*.60+60;}if(Sv[2]===.25){/* matelassê: o gomo corre em volta do tronco ou do braço */b.ft[q*2]=a>.5?x-s*ax:x;b.ft[q*2+1]=(a>.5?20:0)+z;}if(!o.perna&&!o.cab&&y<yH)b.s[q*4+3]=-.0005-.0185*ss(yH,Math.max(yK-.25,.12),y);/* quanto o pano balança: nada no cinto, tudo na barra */if(!meio8)b.nf.push([q,nx,ny,nz]);M.set(ch8,q);}b.i.push(q);}};
    /* ---- pernas e botas: sempre ---- */
    const heavyLeg=['completa','placa','armaduraBispo','meiaArmadura','talas','bandas','placaEnferrujada'].includes(A);
    if(TJ){const t=TJ,saia=t.corpo!=='tunica';if(!saia)veste(t.bufante?'bufante':'calca',t.calca,S_.pano,{perna:1,lama:t.lama*1.3,sal:t.sal*.8,remendo:t.remendo,acima:t.pele||AR_&&AR_.greva?.24:0,fina:t.pele||AR_&&AR_.greva||sp.pecas&&sp.pecas.pes,cano:t.pele,larga:t.bufante});
      if(t.sand){for(const s of[-1,1])foot(s,skin,S_.pele,{});if(t.sand!==2)veste('sandalia',C_.couro,S_.couro,{perna:2});}else if(t.pele)veste('botaPele',mul(C_.couro,.5),S_.couro,{perna:1,lama:t.lama,fora:saia?0:.005,abaixo:saia?.2:0,z:{4:t.cano||[.150,.115,.080]},zs:t.cano?{4:S_.couro}:null});else veste('bota',t.botaAco?C_.aco:t.couro||C_.couro,t.botaAco?S_.aco:S_.couro,{perna:1,lama:t.lama});
      /* debaixo da saia só havia o pé: correndo ou de joelhos ele aparecia solto. A canela vai até perto do joelho */if(saia&&sp.lo<2){const n0=b.n;for(const s of[-1,1])legT(s,yK-.07,yA+(t.sand?.02:.05),t.sand?-.006:-.011,t.sand?skin:t.meia||mul(C_.linho,.30),t.sand?S_.pele:S_.pano,{n:5,flare:0,wr:0});for(let q=n0;q<b.n;q++)b.ft[q*2]=-9;}}
    else for(const s of[-1,1]){legT(s,yL+0.05,CH_&&sp.bare?yA+0.17:yA+0.03,heavyLeg?0.006:0.014,sp.trouser||c2,S_.pano,{n:15,flare:0,wr:heavyLeg?0.015:0.05});
      if(A==='completa')foot(s,C_.aco,S_.aco,{lam:1,toe:0.05,k:1.06});
      else{foot(s,sp.bare?skin:C_.couroE,sp.bare?S_.pele:S_.couro,{});if(!sp.bare)legT(s,yK-(sp.boot??0.17),yA+0.0,0.020,C_.couroE,S_.couro,{n:6,lip:1,wr:0.05,mud:1});
        if(!heavyLeg&&!sp.bare)for(let i=0;i<3;i++)legT(s,yA+0.085+i*0.07,yA+0.070+i*0.07,0.027,C_.couro,S_.couro,{n:2,wr:0,mud:0.4});}}
    /* ---- tronco e braços ---- */
    const glove=['completa','placa','armaduraBispo','meiaArmadura','talas','bandas','placaEnferrujada','malha'].includes(A);
    const LV=sp.pecas&&sp.pecas.maos,lvC=LV==='ferro'?C_.acoE:LV==='la'?mul(C_.linho,.55):C_.couroE,lvS=LV==='ferro'?S_.ferro:LV==='la'?S_.la:S_.couro;/* a luva da casa Luvas veste a mão inteira, dedo por dedo; antes só havia o punho dela */
    for(const s of[-1,1]){hand(s,glove?(A==='malha'?C_.couro:C_.acoE):LV?lvC:TJ&&TJ.luva?C_.couroE:skin,glove?(A==='malha'?S_.couro:S_.ferro):LV?lvS:TJ&&TJ.luva?S_.couro:S_.pele);
      if(TJ){if(TJ.corpo!=='tunica'){const n0=b.n;sleeve(s,yE+0.19,yWr+0.015,0.004,TJ.corpo==='habito'?TJ.cor:TJ.camisa||mul(C_.linho,1.25),S_.pano,{n:12,wr:0.03,flare:0.002});for(let q=n0;q<b.n;q++)if(b.p[q*3+1]>yE-.05)b.ft[q*2]=-9;}}/* a camisa cobre o antebraço dentro da manga larga; do cotovelo para cima, o vestido ganha dela */
      else if(!sp.rolled)sleeve(s,yS+0.10,yWr+0.02,A?0.008:0.018,c1,S_.pano,{n:14,wr:A?0.02:0.055,flare:sp.wideSleeve?0.05:0.004});
      else{if(!CH_)sleeve(s,yE+0.03,yWr-(hu?0.022:-0.01),0.0,skin,S_.pele,{n:10,wr:0});sleeve(s,yS+0.10,yE-0.03,0.020,c1,S_.pano,{n:10,wr:0.06});sleeve(s,yE+0.015,yE-0.05,0.030,mul(c1,0.8),S_.pano,{n:4,wr:0.12});}}
    const hem=sp.dress?yA+0.06:sp.hem??(heavyLeg?yL-0.12:yL-0.26);
    if(TJ){const t=TJ;coat(t.corpo==='vestido'?yT+0.13:yS+0.012,yS+(t.corpo==='vestido'?0.092:0.056),t.corpo==='vestido'?0.002:-0.020,t.camisa||mul(C_.linho,1.25),S_.pano,{n:7,seg:t.corpo==='vestido'?12:22,fold:0,flare:0,...(t.corpo==='vestido'?{a0:-.5,a1:.5}:{})});veste(t.corpo,t.cor,t.S||S_.pano,{fora:t.fora||0,zs:t.zs||(t.S?{1:t.S}:null),curta:t.corpo==='tunica',longa:t.longa,ombro:t.corpo!=='vestido',sal:t.sal,remendo:t.remendo,lama:t.corpo==='tunica'&&!t.longa?0:t.lama,z:{1:t.manga,2:C_.couroE,3:t.fita}});if(t.avental)veste('avental',t.avental==='couro'?C_.couroE:mul(C_.linho,.95),t.avental==='couro'?S_.couro:S_.pano,{curta:t.corpo==='tunica',fora:t.corpo==='tunica'?(fem?.022:0):.010,remendo:t.remendo&&t.avental!=='couro',lama:t.lama*.6});if(t.faixa)veste('faixa',t.faixa,S_.pano,{});if(t.rede)veste('rede',[.30,.245,.155],S_.pano,{});}
    else coat(hem,yS+0.092,heavyLeg?0.004:A?0.010:0.018,c1,S_.pano,{n:sp.dress?22:17,seg:30,flare:sp.dress?0.22:heavyLeg?0.02:0.17,fold:sp.dress?0.12:A?0.02:0.08,dy:(a,q)=>sp.rag&&q<0.02?-hash2(Math.round(a*14),sp.seed*9)*0.10:0});
    if(sp.apron&&!TJ)coat(yL-0.32,yS-0.10,0.044,sp.apronC||C_.linho,S_.pano,{a0:-0.82,a1:0.82,n:18,seg:16,flare:sp.dress?0.23:0.18,fold:sp.dress?0.12:0.08});
    if(sp.vest){coat(yL-0.10,yS+0.06,0.036,c3,sp.vestS||S_.couro,{a0:0.30,a1:TAU-0.30,seg:30,n:16,fold:0.08,flare:0.19});}
    if(!heavyLeg){if(!TJ)belt(yW-0.005,C_.couroE,S_.couro,C_.bronze);if(!sp.kid&&(!TJ||TJ.corpo==='tunica'&&!TJ.avental)){if(!AR_&&!sp.player){pouch(1,yH+0.05);if(r()<0.5)pouch(-1,yH+0.05,0.8);}}}
    if(sp.shawl){b.tube([0,1,2,3,4].map(i=>({y:yS+0.12-i*0.075,z:-0.012,rx:(0.10+i*0.060)*wd*dw,rz:0.10+i*0.026,c:mul(c3,0.9-0.12*(i%2)),s:S_.la})),SG(28),{w:(x,y)=>wT(x,y),f:(a,q)=>[1+0.04*Math.sin(a*7),-0.12*q*Math.pow(Math.max(0,Math.cos(a)),2)]});}
    if(sp.cloak&&!(TA&&TA.capa))cloakBack(sp.cloakC||c3,TJ?S_.pano:S_.la,sp.cloakL||0.95,{rag:sp.rag});if(TA&&TA.capa)cloakBack(TA.capa,TA.capaS||S_.la,TA.capaL||1.12,{rag:TA.capaS===S_.pelo,fora:TA.capaF});if(TA&&TA.gola)furCollar(TA.gola,TA.golaK||1.1,.026);
    /* ---- doze armaduras, cada uma com a sua geometria ---- */
    const steel=sp.steel||C_.aco,stS=sp.steelS||S_.aco;
    switch(A){
      case'acolchoada':{const q=lerpC(C_.linho,c1,0.25);coat(yL-0.20,yS+0.095,0.040,q,S_.pano,{n:26,seg:40,fold:0.02,f:(a,t,R)=>1+0.030*Math.abs(Math.sin(a*8+R.y*26))*Math.abs(Math.sin(a*8-R.y*26)),c:(a,t,R)=>mul(q,0.62+0.40*Math.abs(Math.sin(a*8+R.y*26)*Math.sin(a*8-R.y*26)))});
        for(const s of[-1,1])sleeve(s,yS+0.10,yWr+0.06,0.034,q,S_.pano,{n:22,seg:20,f:(a,t)=>[1+0.07*Math.abs(Math.sin(t*30))]});belt(yW,C_.couro,S_.couro);cap(q,S_.pano);break;}
      case'couro':{coat(yL-0.14,yS+0.06,0.034,C_.couro,S_.couro,{fold:0.02,n:14,c:(a,t)=>mul(C_.couro,t<0.05||t>0.95?0.5:Math.abs(Math.abs(a-PI)-PI)<0.06?0.35:1)});for(let i=0;i<5;i++){const y=yT-0.06+i*0.06,t=torsoAt(y);b.ball([0,y,t.z+(t.rz+0.036)*1.02],[0.042,0.006,0.006],{dir:[0,0,1],p1:1.6,sa:6,sb:2,c:C_.couroE,s:S_.couro,w:wTor(y)});}
        pauld(C_.couro,S_.couro,0.92,2);vamb(C_.couro,S_.couro,0.014);belt(yW,C_.couroE,S_.couro);break;}
      case'couroBatido':{coat(yL-0.18,yS+0.06,0.036,C_.couroE,S_.couro,{fold:0.02,n:14});for(let j=0;j<9;j++)for(let i=0;i<18;i++){const y=yL-0.14+j*0.072,a=(i+(j%2)*0.5)/18*TAU,t=torsoAt(Math.max(y,yL)),fl=Math.max(0,yH-y)*0.16,k=chestF(a,y);if(y>yS)continue;
          b.ball([Math.sin(a)*(t.rx+0.038+fl)*k,y,t.z+Math.cos(a)*(t.rz+0.038+fl)*k],[0.0095,0.0095,0.0095],{dir:[Math.sin(a),0,Math.cos(a)],p1:1.5,sa:6,sb:2,c:C_.aco,s:S_.ferro,w:wT(Math.sin(a)*t.rx,y)});}
        pauld(C_.couroE,S_.couro,1,3);vamb(C_.couroE,S_.couro);belt(yW,C_.couro,S_.couro);cap(C_.couroE,S_.couro);break;}
      case'couroRef':{coat(yL-0.14,yS+0.06,0.034,C_.couro,S_.couro,{n:14});for(let j=0;j<3;j++)for(let i=0;i<9;i++){const a=(i/8-0.5)*2.4,y=yT+0.17-j*0.12,t=torsoAt(y);b.ball([Math.sin(a)*(t.rx+0.040),y,t.z+Math.cos(a)*(t.rz+0.042)],[0.030,0.056,0.010],{dir:[Math.sin(a),0,Math.cos(a)],p1:1.6,sa:8,sb:2,cf:q=>mul(C_.osso,q>0.7?0.5:1),s:S_.osso,w:wT(0,y)});}pauld(C_.couro,S_.couro,1,3);vamb(C_.couro,S_.couro);break;}
      case'camisaMalha':{coat(yL-0.10,yS+0.095,0.034,C_.acoE,S_.malha,{n:15,seg:30,fold:0.05});for(const s of[-1,1])sleeve(s,yS+0.10,yE+0.05,0.032,C_.acoE,S_.malha,{n:8,flare:0.012});belt(yW,C_.couro,S_.couro);coif();break;}
      case'malha':{coat(yL-0.34,yS+0.095,0.036,C_.acoE,S_.malha,{n:20,seg:32,fold:0.08,flare:0.20});for(const s of[-1,1]){sleeve(s,yS+0.10,yWr+0.03,0.030,C_.acoE,S_.malha,{n:13});legT(s,yL,yA+0.05,0.022,C_.acoE,S_.malha,{n:12});}
        coat(yL-0.22,yS+0.05,0.046,c1,S_.pano,{a0:-0.95,a1:0.95,n:14,seg:14,fold:0.05,flare:0.18});coat(yL-0.22,yS+0.05,0.046,c1,S_.pano,{a0:PI-0.95,a1:PI+0.95,n:14,seg:14,fold:0.05,flare:0.18});belt(yW,C_.couroE,S_.couro);pauld(C_.acoE,S_.ferro,0.94,2);coif();helmet('nasal',steel,stS);break;}
      case'gibaoPeles':case'mantoPele':case'couracaOgro':{const og=A==='couracaOgro';for(let l=0;l<3;l++)coat(yL-0.24+l*0.17,yS+0.05-l*0.0,0.036+l*0.010,mul(C_.pelo,0.7+l*0.18),l===1?S_.couro:S_.pelo,{n:11,seg:38,fold:0.04,a0:l===1?0.2:0,a1:l===1?TAU-0.2:TAU,dy:(a,t)=>t<0.05?-hash2(Math.round(a*19),l)*0.09:0});furCollar(og?mul(C_.pelo,0.7):C_.pelo,og?1.3:1.1);
        for(const s of[-1,1]){sleeve(s,yE-0.04,yWr+0.05,0.030,C_.pelo,S_.pelo,{n:6,f:(a,t)=>[1+0.14*hash2(Math.round(a*9),Math.round(t*9))]});legT(s,yK-0.04,yA+0.05,0.032,C_.pelo,S_.pelo,{n:8,f:(a,t)=>[1+0.16*hash2(Math.round(a*9),Math.round(t*9)+s)]});}
        if(A==='mantoPele')cloakBack(mul(C_.pelo,0.8),S_.pelo,1.15,{rag:1});if(og)for(let i=0;i<5;i++)b.ball([(i-2)*0.066,yT+0.19-Math.abs(i-2)*-0.012,torsoAt(yT+0.18).rz+0.07],[0.012,0.040,0.014],{sa:6,sb:5,c:C_.osso,s:S_.osso,w:[[B.torso,1]]});belt(yW,C_.couroE,S_.couro);break;}
      case'escamas':{coat(yL-0.16,yS+0.06,0.028,C_.couroE,S_.couro,{n:12});for(let j=0;j<13;j++){const y=yS+0.030-j*0.047,t=torsoAt(Math.max(y,yL)),fl=Math.max(0,yH-y)*0.17,n=24;for(let i=0;i<n;i++){const a=(i+(j%2)*0.5)/n*TAU,k=chestF(a,y),da=0.155,cc=mul(hash2(i,j)>0.72?C_.bronze:C_.acoE,0.75+0.4*hash2(i,j+7)),P_=(aa,yy,o)=>{const ro=0.034+fl+o;return b.v(Math.sin(aa)*(t.rx+ro)*k,yy,t.z+Math.cos(aa)*(t.rz+ro)*k,aa*2,yy*4,o>0.01?cc:mul(cc,0.35),S_.ferro,wT(Math.sin(aa)*t.rx,y));};
            const A1=P_(a-da,y+0.012,0.002),A2=P_(a+da,y+0.012,0.002),A3=P_(a+da*0.9,y-0.030,0.013),A4=P_(a,y-0.056,0.018),A5=P_(a-da*0.9,y-0.030,0.013);b.i.push(A1,A5,A4,A1,A4,A3,A1,A3,A2);}}
        pauld(C_.bronze,S_.ferro,1,4);vamb(C_.couro,S_.couro);belt(yW,C_.couroE,S_.couro);helmet('chapeu',C_.acoE,S_.ferro);break;}
      case'peitoral':{plate(steel,stS,{});belt(yW,C_.couroE,S_.couro);for(const s of[-1,1])b.tube([0,1,2,3].map(i=>({x:s*0.150*wd,y:yS+0.035+Math.sin(i/3*PI)*0.050,z:0.10-i*0.075,rx:0.022,rz:0.008,c:C_.couro,s:S_.couro,w:[[B.torso,1]]})),6,{axis:'z'});gorget(mul(steel,0.8),stS);vamb(C_.couro,S_.couro);break;}
      case'talas':{coat(yL-0.10,yS+0.06,0.028,C_.couroE,S_.couro,{n:12});for(let i=0;i<20;i++){const a=i/20*TAU;coat(yL-0.06,yS-0.02,0.040,mul(i%2?C_.acoE:steel,0.95),S_.ferro,{a0:a-0.125,a1:a+0.125,n:8,seg:2,fold:0,flare:0.16,f:(aa)=>1+0.02*Math.cos((aa-a)*12)});}
        for(const y of[yT+0.16,yT+0.0])belt(y,C_.couro,S_.couro,C_.ferro,0.022);pauld(C_.acoE,S_.ferro,1.02,4);rere(C_.acoE,S_.ferro);vamb(C_.acoE,S_.ferro);greave(C_.acoE,S_.ferro);gorget(C_.acoE,S_.ferro);helmet('nasal',C_.acoE,S_.ferro);break;}
      case'bandas':case'placaEnferrujada':{const ru=A!=='bandas',c=ru?lerpC(C_.ferro,C_.ferrugem,0.6):steel,s=ru?[0.82,0.55,CH.metal]:S_.ferro;for(let i=0;i<9;i++){const y=yS+0.02-i*0.062;coat(y-0.078,y,0.036+0.004*(i%2),mul(c,0.85+0.2*hash2(i,3)),s,{n:4,fold:0,flare:0.16,f:(a,q)=>1+0.030*Math.sin(q*PI),c:(a,q)=>mul(c,(q<0.15?0.42:0.95)*(ru?0.7+0.6*fbm(a*3,i*1.3,2):1))});}
        pauld(c,s,1.08,5);vamb(c,s);greave(c,s);fauld(c,s,2,0.07);helmet(ru?'celada':'chapeu',c,s);break;}
      case'meiaArmadura':{coat(yL-0.26,yS+0.095,0.030,C_.acoE,S_.malha,{n:16,fold:0.06});for(const s of[-1,1])sleeve(s,yS+0.1,yE-0.02,0.028,C_.acoE,S_.malha,{n:9});plate(steel,stS,{});fauld(steel,stS,2);tasset(steel,stS,0.17);pauld(steel,stS,1.05,4);vamb(steel,stS);greave(steel,stS,false);gorget(steel,stS);helmet('celada',steel,stS);break;}
      case'placa':case'armaduraBispo':{const c=A==='placa'?steel:lerpC(steel,C_.bronze,0.35);plate(c,stS,{ridge:0.18});fauld(c,stS,3);tasset(c,stS,0.2);pauld(c,stS,1.12,4);rere(c,stS);vamb(c,stS);greave(c,stS,true);gorget(c,stS);helmet('bacinete',c,stS);if(A!=='placa')cloakBack(col(0x5a1a22),S_.pano,1.2);break;}
      case'completa':{plate(steel,stS,{ridge:0.20,inf:0.040});coat(yS-0.10,yS-0.085,0.052,C_.bronze,S_.ferro,{n:2,fold:0,a0:-1.1,a1:1.1,seg:14});fauld(steel,stS,4);tasset(steel,stS,0.26);pauld(steel,stS,1.24,5);rere(steel,stS);vamb(steel,stS,0.020);greave(steel,stS,true);gorget(steel,stS);helmet('grande',steel,stS);break;}
    }
    /* ---- peças avulsas, por encaixe ---- */
    if(sp.pecas){const p=FJ?{...sp.pecas,ombros:0,bracos:0,antebracos:0,joelhos:0,pescoco:sp.pecas.pescoco==='ferro'?0:sp.pecas.pescoco}:sp.pecas,fe=v=>v==='ferro'?[C_.acoE,S_.ferro]:v==='la'?[mul(C_.linho,0.55),S_.la]:[C_.couroE,S_.couro];
      if(p.ombros)pauld(...fe(p.ombros),p.ombros==='ferro'?1.06:0.98,p.ombros==='ferro'?4:3);if(p.bracos)rere(...fe('ferro'));if(p.antebracos)vamb(...fe(p.antebracos));if(p.joelhos)greave(...fe('ferro'));if(p.pernas)for(const s of[-1,1])legT(s,yL,yA+0.06,0.020,mul(C_.linho,0.6),S_.pano,{n:10});
      if(p.maos)for(const s of[-1,1])sleeve(s,yWr+0.07,yWr-0.03,0.020,...fe(p.maos),{n:4});if(p.pes)for(const s of[-1,1])legT(s,yK-0.10,yA-0.02,0.026,p.pes==='pelo'?C_.pelo:C_.couroE,p.pes==='pelo'?S_.pelo:S_.couro,{n:7});
      if(p.cintura){belt(yW,C_.couroE,S_.couro,C_.bronze,0.030);for(const s of[-1,1]){const t=torsoAt(yW);b.ball([s*(t.rx+0.045),yW-0.05,t.z+0.05],[0.045,0.055,0.035],{sa:8,sb:6,c:C_.couro,s:S_.couro,w:wT(0,yW)});}}
      if(p.pescoco==='pelo')furCollar();else if(p.pescoco)gorget(...fe(p.pescoco));if(p.costas)cloakBack(p.costas==='pelo'?mul(C_.pelo,0.8):col(0x3b3a31),p.costas==='pelo'?S_.pelo:S_.la,1.12,p.costas==='pelo'?{rag:1}:undefined);}
    /* ---- cabeça vestida ---- */
    const elmoF=AR_&&AR_.elmo||'',covered=/fechado|bacinete|bico/.test(elmoF)||['completa'].includes(A)||sp.helm==='grande'||sp.helm==='bacinete'||sp.helm==='celada',worn=covered||['malha','camisaMalha','talas','escamas','bandas','meiaArmadura','placa','armaduraBispo','placaEnferrujada','acolchoada','couroBatido'].includes(A)||sp.helm||elmoF||TA&&TA.cabeca;
    if(FJ&&sp.helm==='coifa')veste('capuz',mul(C_.acoE,.8),S_.malha,{cab:2,fora:-.002});if(sp.helm&&!FJ){if(sp.helm==='coifa')coif();else helmet(sp.helm,steel,stS);}
    /* venda de linho sobre os olhos */
    if(TJ&&TJ.venda&&hu){const y=yHd+hu.olho[1]*hk,rx=RX+.009,rz=RZ+.012;b.tube([-1,-.8,.8,1].map((q,i)=>({y:y+q*.024,z:hc[2],rx:rx+(i%3?.003:-.004),rz:rz+(i%3?.003:-.004),c:mul(TJ.venda,i%3?1:.7),s:S_.pano,w:wH})),SG(26));}
    /* conta de Lumen: metal raro, claro mesmo na sombra */
    if(TJ&&TJ.conta){const y=yS-.030,q=torsoAt(y),z=q.z+q.rz+.052;b.ball([0,y,z-.004],[.017,.017,.007],{dir:[0,0,1],sa:14,sb:4,c:C_.bronze,s:S_.ferro,w:wTor(y)});b.ball([0,y,z+.004],[.0095,.0095,.008],{sa:12,sb:8,c:[1.5,1.62,1.55],s:[.25,0,CH.pele],w:wTor(y)});}
    if(TJ&&TJ.cabeca&&!(sp.helm&&FJ)){if(TJ.cabS&&TJ.cabeca==='capuz')hood(TJ.cabC,TJ.cabS,{so:1});veste(TJ.cabeca,TJ.cabC,TJ.cabS||S_.pano,{cab:TJ.cabeca==='gorro'?1:2,fora:TJ.cabeca==='gorro'?.004:TJ.cabS?-.002:.013});}else if(sp.hood)hood(sp.hoodC||mul(c1,0.8),S_.la);else if(!worn){if(sp.hat)hat(sp.hat==='palha'?C_.palha:C_.couroE,sp.hat==='palha'?S_.pano:S_.couro,sp.hat==='palha'?{}:{brim:0.19});else if(sp.cap)cap(sp.capC||C_.couro,S_.couro);else if(sp.scarf)scarf(sp.scarfC||c2,S_.pano);}
    if(!sp.rosto&&hu&&(sp.hood||sp.scarf)&&!worn&&!sp.deadSkin)hairShell(fem?0.03:0.012,{vol:0,layers:1});
    if(!sp.rosto&&!sp.hood&&!sp.scarf&&!worn){if(sp.bald&&sp.player);else if(sp.bald)CH_&&!sp.hat&&!sp.cap?(couroC(FC.coroa,mul(hairC,1.25))):hairShell(0.02,{rec:1,layers:1,vol:0.2});else if(CH_&&!sp.hat&&!sp.cap&&!sp.horns&&!sp.mitre){sp.hairLen??(fem?0:r());penteia();}else{hairShell(sp.hairLen??(fem?0.16:r()*0.10),{vol:sp.hat||sp.cap?0:1});if(sp.bun)b.ball([0,hc[1]+0.06*K,hc[2]-0.150*K],[0.050,0.046,0.044],{sa:12,sb:7,f:(a,q)=>1+0.10*Math.sin(a*3+q*9),cf:q=>mul(hairC,0.6+0.5*q),s:S_.cabelo,w:wH});}}
    if(sp.beard&&!covered)beard(sp.beard);
    if(sp.braids&&(sp.dwarf||!CH_&&fem))for(const s of[-1,1])b.tube([0,1,2,3,4,5,6,7].map(i=>({x:s*(0.052+i*0.003),y:hc[1]-0.17-i*0.040,z:hc[2]+0.115,rx:0.018*(1+0.25*(i%2)),rz:0.017*(1+0.25*(i%2)),c:i===6?C_.bronze:mul(hairC,0.9),s:i===6?S_.ferro:S_.cabelo,w:[[B.head,0.5],[B.torso,0.5]]})),8);
    if(sp.furCollar)furCollar();if(sp.horns)for(const s of[-1,1])b.tube([0,1,2,3,4,5].map(i=>({x:s*(0.10+Math.sin(i*0.3)*0.14),y:hc[1]+0.08+i*i*0.010,z:hc[2]+0.01*i,rx:0.030*(1-i/5.4),rz:0.030*(1-i/5.4),c:mul(C_.osso,0.5),s:S_.osso,w:wH})),8);
    if(sp.mitre){b.tube([[0.06,0.116,0.140],[0.16,0.124,0.130],[0.28,0.116,0.086],[0.38,0.070,0.044],[0.45,0.006,0.008]].map((T,i)=>({y:hc[1]+T[0],z:hc[2],rx:T[1],rz:T[2],c:i===0?C_.bronze:mul(c1,1.1),s:i===0?S_.ferro:S_.pano,w:wH})),20);b.tube([[0.04,0.120,0.146],[0.075,0.122,0.146]].map(T=>({y:hc[1]+T[0],z:hc[2],rx:T[1],rz:T[2],c:C_.bronze,s:S_.ferro,w:wH})),20);}
    if(sp.blind)b.tube([[0.034,0.107,0.132],[0.008,0.108,0.134],[-0.012,0.106,0.131]].map(T=>({y:hc[1]+T[0],z:hc[2],rx:T[1],rz:T[2],c:mul(C_.linho,0.45),s:S_.pano,w:wH})),22);
    if(sp.pack){const t=torsoAt(yT+0.1);b.ball([0,yT+0.06,t.z-t.rz-0.12],[0.15,0.19,0.10],{sa:12,sb:8,f:(a,q)=>1+0.06*Math.sin(a*4+q*6),cf:q=>mul(C_.couro,0.6+0.4*Math.abs(Math.cos(q*5))),s:S_.couro,w:[[B.torso,1]]});b.tube([-1,-0.9,0,0.9,1].map((q,i)=>({x:0,y:yT+0.29,z:0,rx:1,rz:1,c:C_.linho,s:S_.la,w:[[B.torso,1]]})).slice(0,0),6);}
    let CH0=null;
    if(FJ&&(AR_||sp.helm&&sp.helm!=='coifa'||sp.pecas)){const no=q=>{const o={};for(let i=0;i<4;i++)o[b.si[q*4+i]]=(o[b.si[q*4+i]]||0)+b.sw[q*4+i];return o;},P0=b.p,som=(o,...k)=>k.reduce((t,i)=>t+(o[i]||0),0),CL=[];for(let i=0;i<b.n;i++){const o=no(i);CL.push(som(o,B.armL,B.elbowL,B.armR,B.elbowR)>.3?(P0[i*3]<0?1:2):som(o,B.wristL,B.wristR,B.head,B.neck)>.5?9:P0[i*3+1]<yL-.12&&som(o,B.legL,B.kneeL,B.ankleL,B.legR,B.kneeR,B.ankleR)>.86?(P0[i*3]<0?3:4):0);}
      /* a capa não conta na medida: contando, a chapa crescia com ela e furava o pano */for(const[i0,i1]of CAPA)for(let i=i0;i<i1;i++)CL[i]=9;
      /* perfil: a elipse que abraça tudo o que está vestido naquela altura */
      const perfil=(cl,x0,y0,y1,lim)=>{const D=.02,N=Math.ceil((y1-y0)/D)+1,T=Array.from({length:N},()=>[0,-9,9,0]),L=[];for(let i=0;i<b.n;i++)if(CL[i]===cl||cl===0&&CL[i]>2&&CL[i]<5){const x=P0[i*3]-x0,y=P0[i*3+1],z=P0[i*3+2],j=Math.round((y-y0)/D);if(j<0||j>=N||lim&&Math.abs(x)>lim)continue;const t=T[j];t[0]=Math.max(t[0],Math.abs(x));t[1]=Math.max(t[1],z);t[2]=Math.min(t[2],z);L.push([j,x,z]);}
        let u=null;for(const t of T){if(t[1]<-5){if(u){t[0]=u[0];t[1]=u[1];t[2]=u[2];}}else u=t;}for(let j=N-2;j>=0;j--)if(T[j][1]<-5)T[j]=[...T[j+1]];
        const S=T.map((_,j)=>{let a=0,f=-9,c=9;for(let q=Math.max(0,j-1);q<=Math.min(N-1,j+1);q++){a=Math.max(a,T[q][0]);f=Math.max(f,T[q][1]);c=Math.min(c,T[q][2]);}return[a,(f-c)/2,(f+c)/2];}),K_=S.map(()=>1);
        for(const[j,x,z]of L){const t=S[j];K_[j]=Math.max(K_[j],Math.min(1.14,Math.hypot(x/t[0],(z-t[2])/t[1])));}
        const Z=S.map((_,j)=>{const o=[0,0,0];let n=0;for(let q=Math.max(0,j-2);q<=Math.min(N-1,j+2);q++){n++;o[0]+=S[q][0]*K_[q];o[1]+=S[q][1]*K_[q];o[2]+=S[q][2];}return o.map(v=>v/n);});
        return y=>{const f=clamp((y-y0)/D,0,N-1.001),i=Math.floor(f),q=f-i,rx=mix(Z[i][0],Z[i+1][0],q);return{x:x0,rx:cl?rx:mix(rx,Math.min(rx,ax*.84),ss(yW,yT,y)),rz:mix(Z[i][1],Z[i+1][1],q),z:mix(Z[i][2],Z[i+1][2],q)};};};
      if(AR_&&AR_.greva)for(let i=0;i<b.n;i++)if(CL[i]===3||CL[i]===4){const y=P0[i*3+1],q=mix(1,.84,ss(yA+.02,yA+.08,y)*(1-ss(yK-.04,yK+.06,y))),c=CL[i]===3?-lx:lx;P0[i*3]=c+(P0[i*3]-c)*q;P0[i*3+2]*=q;}/* a perna recolhe dentro da greva */
      const M_={yH,yW,yT,yS,yN,yHd,yL,yK,yA,yE,yWr,ax,lx,hc,RX,RY,RZ,olhoY:yHd+hu.olho[1]*hk,olhoX:hu.olho[0]*hx,B,wT,wTor,armW,legW,T:perfil(0,0,yK,yS+.08,ax-.02),br:[perfil(1,-ax,yWr-.02,yS+.06),perfil(2,ax,yWr-.02,yS+.06)],pn:[perfil(3,-lx,yA+.045,yL-.12),perfil(4,lx,yA+.045,yL-.12)]};
      /* o pano que está debaixo da chapa encolhe para dentro dela */
      if(AR_&&AR_.aperta){const y0=AR_.aperta===2?yH-.17:yW+.01;for(let i=0;i<b.n;i++){if(CL[i]===9||CL[i]>2)continue;const y=P0[i*3+1];if(y<y0-.02||y>yS+.05)continue;const E=M_.T(y),x=P0[i*3],z=P0[i*3+2]-E.z,t=Math.atan2(x/E.rx,z/E.rz),h=Math.hypot(x/E.rx,z/E.rz);if(h<.97||Math.abs(x)>ax-.035&&CL[i]||y>V8.topoChapa(t,yS)+.012)continue;const q=.97/h;P0[i*3]=x*q;P0[i*3+2]=E.z+z*q;}}
      if(!sp.cheia)CH0=V8.batechapa(AR_,M_,sp);
      /* o pano cai por fora da chapa: em cada direção acha o ferro mais saliente dali para cima e passa por fora dele */
      if(CH0&&CAPA.length){const NA=48,DY=.02,Y0=yK-.3,NY=Math.ceil((yN+.1-Y0)/DY),G=new Float32Array(NA*NY),q=CH0.attributes.position,ang=(x,z)=>Math.floor((Math.atan2(x,z)/TAU+1)%1*NA)%NA;
        for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i)-M_.T(y).z,j=Math.floor((y-Y0)/DY);if(j<0||j>=NY||y>yS+.04||Math.abs(x)>ax-.01||z>.03)continue;const g=ang(x,z)+j*NA;G[g]=Math.max(G[g],Math.hypot(x,z));}
        const H=new Float32Array(NA*NY);for(let j=NY-1;j>=0;j--)for(let a=0;a<NA;a++){let m=j<NY-1?H[a+(j+1)*NA]:0;for(let v=-2;v<=2;v++)for(let u=-1;u<=1;u++){const jj=j+v;if(jj>=0&&jj<NY)m=Math.max(m,G[(a+u+NA)%NA+jj*NA]);}H[a+j*NA]=m;}
        for(const[i0,i1]of CAPA)for(let i=i0;i<i1;i++){const y=P0[i*3+1],c=M_.T(y).z,x=P0[i*3],z=P0[i*3+2]-c,h=Math.hypot(x,z),j=clamp(Math.floor((y-Y0)/DY),0,NY-1),f=H[ang(x,z)+j*NA];if(f&&h<f+.014){const k=(f+.014)/h;P0[i*3]=x*k;P0[i*3+2]=c+z*k;}}}}
    const me8=V8.esq72.ossoDe(m,hu,wd).medidas;V8.esq72.reparte(b,me8);const gB=b.build();gB.userData.chapa=CH0;if(b.pesc&&sp.rosto)gB.userData.pescoco={...b.pesc,frente:frente8(b,gB.userData.chapa,yN),medidas:me8,elmo:!!(worn||sp.helm&&sp.helm!=='coifa'),coberta:!!(worn||sp.hood||sp.scarf||sp.hat||sp.cap||TJ&&TJ.cabeca)};return gB;};

  /* relevo do peito e das costas já vestidos, em quadrados de 1,5 cm: [fundo, frente, meio] */
  const frente8=(b,ch,yN)=>{const D=.015,NX=36,NY=36,y1=yN+.06,G=new Float32Array(NX*NY*2);const poe=(x,y,z)=>{const i=Math.floor(x/D+NX/2),j=Math.floor((y1-y)/D);if(i<0||j<0||i>=NX||j>=NY)return;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const u=i+a,v=j+c;if(u<0||v<0||u>=NX||v>=NY)continue;const q=(u+v*NX)*2;G[q]=Math.min(G[q],z);G[q+1]=Math.max(G[q+1],z);}};
    for(let i=0;i<b.n;i++)poe(b.p[i*3],b.p[i*3+1],b.p[i*3+2]);if(ch){const q=ch.attributes.position;for(let i=0;i<q.count;i++)poe(q.getX(i),q.getY(i),q.getZ(i));}
    const f=(x,y)=>{const u=clamp(x/D+NX/2-.5,0,NX-1.01),v=clamp((y1-y)/D-.5,0,NY-1.01),i=Math.floor(u),j=Math.floor(v),a=u-i,c=v-j,g=k=>mix(mix(G[(i+j*NX)*2+k],G[(i+1+j*NX)*2+k],a),mix(G[(i+(j+1)*NX)*2+k],G[(i+1+(j+1)*NX)*2+k],a),c),z0=g(0),z1=g(1);return z1-z0<.05?null:[z0,z1,(z0+z1)/2];};f.y1=y1;return f;};

  /* ---- vestir um rig antigo com o corpo novo ---- */
  const reg=[];V8.bodies=reg;
  function strip(k,keep){const K=new Set(keep.filter(Boolean));const rec=o=>{for(const c of [...o.children]){if(K.has(c)||c.userData.keep)continue;if(c.isMesh){o.remove(c);}else if(!c.isLight)rec(c);}};rec(k.g);}
  const bonesOf=(k,J)=>[k.hips,k.waist,k.torso,k.neck,k.head,k.armL,J.elbowL,J.wristL,k.armR,J.elbowR,J.wristR,k.legL,J.kneeL,J.ankleL,k.legR,J.kneeR,J.ankleR];
  const _tmp=new THREE.Matrix4();
  V8.dress=function(k,sp,keep){
    const J=k.J||(k.J=k.joints);sp.wide??=1;sp.hum=V8.H.pessoa(sp);const m=sp.dwarf?ANAO:sp.hum.m;
    if(!k.body)strip(k,keep);reprop(k,J,m,sp.wide);
    const pose=[];const bones=bonesOf(k,J);for(const b of bones){pose.push([b,b.rotation.clone(),b.position.clone(),b.scale.clone()]);b.rotation.set(0,0,0);b.scale.setScalar(1);}
    k.hips.position.set(0,m.hips,0);k.torso.position.y=m.torso;
    /* os 17 de comando viram 72 de pele (39d-esqueleto) */
    const{r,inv}=V8.esq72.prende(bones,k.g,k,m,sp.hum,sp.wide);
    const geo=V8.buildBody(m,sp);
    if(k.body){k.body.geometry.dispose();k.body.geometry=geo;}
    else{const mesh=new THREE.SkinnedMesh(geo,V8.bodyMat());mesh.castShadow=true;mesh.receiveShadow=true;mesh.frustumCulled=true;mesh.boundingSphere=geo.boundingSphere.clone();
      mesh.userData.corpo=true;k.g.add(mesh);k.body=mesh;mesh.bind(V8.esq72.esqueleto(r,inv),new THREE.Matrix4());reg.push(k);if(k===P)V8.corpoPre(mesh);}
    {const s=k.body.skeleton;s.boneInverses=inv;s.bones=r.B;s.r=r;s.frame=-1;}
    if(k.chapa){k.g.remove(k.chapa);k.chapa.geometry.dispose();k.chapa=null;}
    if(geo.userData.chapa){const c=k.chapa=new THREE.SkinnedMesh(geo.userData.chapa,k===P?V8.chapaDele:V8.chapaM);c.castShadow=!!sp.player;c.receiveShadow=true;c.userData.keep=c.userData.corpo=true;c.boundingSphere=geo.boundingSphere.clone();k.g.add(c);c.bind(k.body.skeleton,new THREE.Matrix4());}
    for(const [b,ro,po,sc] of pose){b.rotation.copy(ro);}
    if(k.gL)k.gL.dispose();k.gL=null;k.gF=geo;k.spec8=sp;k.porte=undefined;k.m8=m;k.ex=k.body.material.userData.ex;k.ex.uExK.value=1;{const E=V8.H.olho,C=cicDe(sp);k.ex.uRo.value.set(.1*Math.atan2(E[0],E[2]+.02+E[3]),E[1],sp.kid?0:clamp(sp.old||0,0,1),sp.seed??.5);for(let i=0;i<3;i++){const c=C[i];k.ex.uCiw.value[i].set(c?c[4]:0,c?c[5]:0);if(c)k.ex.uCic.value[i].set(c[0],c[1],c[2],c[3]);}}k.ex.uPele.value=sp.fem?V8.H.pele.m:V8.H.pele.h;k.ex.uPm.value=sp.fem?V8.H.pele.mm:V8.H.pele.hm;if(k.gC){k.gC.dispose();k.gC=null;}if(V8.cabeca)V8.cabeca.poe(k,sp);return k;};

  /* ---- quem é quem ---- */
  const toneOf=h=>{const c=col(h),l=Math.max(0.004,V8.lum({r:c[0],g:c[1],b:c[2]})),w=0.028+Math.pow(l,0.62)*0.42;const k=mul(c,w/l);const g=(k[0]+k[1]+k[2])/3;return lerpC(k,[g,g,g],0.18);};
  V8.dressVillager=function(v){v.stoop??=0;v.blinkPh??=Math.random()*9;v.breathPh??=Math.random()*6.28; // nascidos depois da carga vinham sem isto: pescoço NaN
    const o=v.spec||{},k=v.k,s=Math.abs(Math.sin((o.seed??0.3)*91.7+v.home.x*1.3+v.home.z*0.7)),r=rnd(Math.floor(s*1e6)+11),n=v.name||'';
    const femN=/A |Aldeã$|Viúva|Marta|Druida|Benzedeira|Feirante|Filha|Dona|Moça/.test(n)&&!/O /.test(n.slice(0,2)),fem=v.look&&v.look.fem!==undefined?!!v.look.fem:!o.dwarf&&(femN||o.dress||(!o.named&&!/^O /.test(n)&&!/Padre|Velho|Guarda|Merc|Viaj|Aldeão|eiro|Pescador/.test(n)&&r()<0.45));
    const c1=toneOf(o.cloth??[0x4a4034,0x5a4a38,0x3e4450,0x54443a][Math.floor(r()*4)]),old=/Velho|Padre|Benzedeira|Druida|Viúva/.test(n)?0.9:r()*0.6;
    const sp={seed:s,lo:1,dwarf:!!o.dwarf,fem,old,c1,c2:lerpC(mul(c1,0.55),[0.06,0.05,0.04],0.4),girth:0.92+r()*0.26,belly:/Taverneiro|Moleiro|Comerciante/.test(n)?1.0:r()<0.3?r()*0.8:0,wide:fem?0.88:0.95+r()*0.12,
      dress:fem&&!o.dwarf,apron:/Taverneiro|Feirante|Ferreiro/.test(n)||o.apron||r()<0.28,vest:!fem&&r()<0.5,rolled:!fem&&r()<0.45,shawl:fem&&r()<0.6,hood:!!o.hood,cloak:!!o.cloak||(!o.named&&r()<0.18),
      hairLen:fem?0.10+r()*0.16:r()*0.10,bun:fem&&r()<0.6,kid:v.isKid||v.menino};
    if(/Ferreiro|Forj/.test(n)){sp.apronC=C_.couro;sp.girth=1.18;sp.wide=1.1;}
    if(o.tool==='martelo'&&o.apron&&!o.dwarf){sp.girth=1.16;sp.wide=1.08;}
    if(o.dwarf){sp.beard=0.30;sp.braids=1;sp.cap=1;sp.girth=1.12;sp.hairLen=0.06;sp.vest=1;sp.vestS=S_.pelo;}
    else if(!fem&&!sp.kid){if(o.beard)sp.beard=0.20;else if(r()<0.6)sp.beard=0.02+r()*r()*0.14;if(old>0.5&&r()<0.5)sp.bald=1;}
    if(o.beardColor)sp.beardHex=o.beardColor;if(o.hair)sp.hairHex=o.hair;
    if(!sp.hood&&!o.dwarf&&!sp.kid){const q=r();if(fem){if(q<0.5)sp.scarf=1;}else if(q<0.32)sp.hat='palha';else if(q<0.46)sp.hat='couro';else if(q<0.62)sp.cap=1;}
    const a=v.archetype;if(a==='guarda'){Object.assign(sp,{armor:'camisaMalha',helm:'chapeu',fem:false,dress:false,hat:0,scarf:0,hood:0,apron:0,steel:C_.acoE,steelS:S_.ferro});}
    if(a==='mercenario')Object.assign(sp,{armor:'escamas',furCollar:1,fem:false,dress:false,hat:0,scarf:0,hood:0,apron:0});
    if(a==='viajante')Object.assign(sp,{cloak:1,pack:1,hood:1,fem:false,dress:false,apron:0});
    if(a==='comerciante')Object.assign(sp,{apron:1,scarf:1,hat:0});
    if(v.look&&!o.dwarf){const{archetype,c1:h1,apronC,...lk}=v.look;Object.assign(sp,lk);if(h1!==undefined){sp.c1=toneOf(h1);sp.c2=lerpC(mul(sp.c1,0.55),[0.06,0.05,0.04],0.4);}if(apronC)sp.apronC=C_.couro;}
    if(!sp.kid&&(a==='guarda'||a==='mercenario'||a==='viajante'||/Guard|Vigia|Merc|Caça|Ferr|Pescad|Capit|Sentinela|Soldad|Lenha|Carrasco|Marinh/i.test(n+' '+(v.role||v.job||v.oficio||'')))){sp.vida=1;sp.mus??=.72+.28*r();}
    if(sp.kid){sp.girth=0.95;sp.belly=0;sp.beard=0;sp.cloak=0;sp.old=0;}
    if(v.sal&&V8.trajeSal)sp.traje=V8.trajeSal(sp,v);
    else if(v.der&&V8.trajeDer)sp.traje=V8.trajeDer(sp,v);
    else if(v.ukh&&V8.trajeUkhur)sp.traje=V8.trajeUkhur(sp,v);
    else if(v.hra&&V8.trajeHra)sp.traje=V8.trajeHra(sp,v);
    else if(v.fer&&V8.trajeRugl)sp.traje=V8.trajeRugl(sp,v);
    else if(v.sel&&V8.trajeAure)sp.traje=V8.trajeAure(sp,v);
    else if(V8.trajeAlder&&!sp.dwarf&&!sp.armor&&!sp.pecas&&!sp.helm&&Math.hypot(v.home.x,v.home.z)<260)sp.traje=V8.trajeAlder(sp,v);
    V8.dress(k,sp,[k.tool]);if(k.tool){k.tool.visible=!sp.kid;k.tool.scale.set(.62,.80,.62);k.tool.position.set(-0.020,-0.088,0.014);k.tool.rotation.x=-0.72;}k.joints=null;k.owner=v;return v;};
  V8.dressKnight=function(k){const o=k.spec||{},s=Math.abs(Math.sin((k.g.id||1)*12.9)),r=rnd(Math.floor(s*1e6)+3),boss=o.bossId;
    const glow=[1.9,1.25,0.42],c1=toneOf(o.clothHex??0x1d1b17),sp={seed:s,c1,c2:mul(c1,0.6),deadSkin:1,gaunt:1.3,girth:0.86+r()*0.22,wide:1+r()*0.06,glow,rag:1,old:0.8,bald:r()<0.5,hairLen:0.12,hood:r()<0.5,
      armor:['placaEnferrujada','','camisaMalha','couro','','placaEnferrujada'][Math.floor(r()*6)],cloak:r()<0.5};
    if(sp.armor)sp.hood=sp.armor==='couro';
    if(boss)Object.assign(sp,{hood:false,cloak:true,cloakL:1.35,girth:1.18,wide:1.12});
    if(boss==='guardiao')Object.assign(sp,{armor:'placa',steel:C_.ferro,steelS:S_.ferro,horns:1});else if(boss==='carcereiro')Object.assign(sp,{armor:'placaEnferrujada',horns:1});
    else if(boss==='bispo')Object.assign(sp,{armor:'',dress:1,mitre:1,shawl:1,wideSleeve:1,bald:1,c1:col(0x6a5a52)});else if(boss==='capataz')Object.assign(sp,{armor:'gibaoPeles',blind:1,bald:1,belly:1});else if(boss==='acidente')Object.assign(sp,{armor:'',cloak:false,hood:false,dress:1,fem:1,bald:false,hairLen:.42,shawl:1,girth:.78,wide:.9,gaunt:1.7,c1:col(0x26302c)});else if(boss)Object.assign(sp,{armor:'completa',steel:C_.ferro,steelS:S_.ferro});
    V8.dress(k,sp,[k.sword,k.shield,k.cape]);if(k.cape){k.torso.remove(k.cape);k.cape=null;}
    k.shield.position.set(-0.11,-0.16,0.02);k.joints={elbowL:k.J.elbowL,elbowR:k.J.elbowR};if(V8.fixBlade)V8.fixBlade(k.sword);return k;};
  V8.playerSpec=()=>{const id=player.armor,a=ARMORS[id]||{};const base={seed:0.4137,player:1,c1:toneOf(a.c??0x4a4034),girth:1.0,wide:1,mus:.92,skin:1,hairHex:0x3a281a,hairLen:0.07,beard:0.035,barba:'curta',armor:id==='trapos'?'':id,vest:id==='trapos',gaunt:0.6};
    if(id==='trapos')Object.assign(base,V8.roupa?{vest:0,bare:1,ferida:1,rag:1,traje:{povo:'trapos',corpo:'tunica',cor:[.118,.092,.064],manga:[.150,.122,.088],calca:[.060,.052,.043],camisa:[.200,.170,.125],longa:1.12,sand:2,lama:.42,remendo:1,sal:0}}:{rolled:1,bare:1,ferida:1,c1:col(0x6e6250),c3:C_.couro,rag:1});return Object.assign(base,window.__v8look||{});};

  /* vestir todos os que já existem e os que ainda vão nascer */
  {const all=new Set([...villagers,...residents]);if(merchant.npc&&merchant.npc.k)all.add(merchant.npc);for(const v of lifeKids)all.add(v);
   for(const v of all)if(v.k&&v.k.joints)V8.dressVillager(v);
   for(const e of enemies)if(e.k&&e.k.joints&&e.k.cape!==undefined&&e.k.sword)V8.dressKnight(e.k);
   const _mv=makeVillager;makeVillager=function(...a){const v=_mv(...a);V8.dressVillager(v);return v;};
   const _mk=makeKnight;makeKnight=function(...a){const k=_mk(...a);return V8.dressKnight(k);};}

  /* ---- o jogador ---- */
  beltTorch.position.set(-0.27,1.12,-0.12);handFlame.position.set(-0.36,1.30,0.22);
  V8.dress(P,V8.playerSpec(),[P.sword,P.shield,P.cape,quiver,backBow,beltTorch,handFlame]);
  quiver.scale.setScalar(0.82);quiver.position.set(0.10,0.10,-0.25);backBow.position.set(-0.06,0.06,-0.26);backBow.scale.setScalar(0.85);
  /* arco às costas: duas hastes curvas e a corda, não um aro fechado */
  {while(backBow.children.length)backBow.remove(backBow.children[0]);const C=new THREE.CatmullRomCurve3([[.10,.78],[.02,.70],[-.10,.46],[-.17,.16],[-.15,0],[-.17,-.16],[-.10,-.46],[.02,-.70],[.10,-.78]].map(q=>new THREE.Vector3(q[0],q[1],0))),t=new THREE.TubeGeometry(C,30,.019,6,false);const a=new THREE.Mesh(t,wood);a.castShadow=true;const c=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,1.54,4),plaster);c.position.x=.10;const pu=new THREE.Mesh(new THREE.CylinderGeometry(.026,.026,.17,8),woodD);pu.position.x=-.155;backBow.add(a,c,pu);backBow.rotation.set(.10,.1,.55);}
  P.joints={elbowL:P.J.elbowL,elbowR:P.J.elbowR};P.shield.position.set(-0.10,-0.17,0.02);
  {const g=new THREE.PlaneGeometry(0.60,1.30,16,16),p=g.attributes.position; // capa com dobras, presa nos ombros
   for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),q=(0.65-y)/1.30;p.setX(i,x*(0.74+0.46*q));p.setY(i,y+0.14);p.setZ(i,-0.04-q*q*0.14-Math.abs(x)*0.10*(1-q)+Math.sin(x*34)*0.022*ss(0,0.5,q)-Math.cos(x*5)*0.02+0.05);}
   g.computeVertexNormals();P.cape.geometry.dispose();P.cape.geometry=g;P.cape.userData.base=null;P.cape.position.set(0,-0.26,-0.19);V8.fixAlbedo(P.cape.material);}
  const _eq=equipArmor;
  equipArmor=function(id){_eq(id);P.torso.scale.set(1,1,1);const sp=V8.playerSpec(),key=JSON.stringify(sp);
    if(P._v8key!==key){P._v8key=key;V8.dress(P,sp,[]);}
    cleanOverlay();P.joints={elbowL:P.J.elbowL,elbowR:P.J.elbowR};P.shield.visible=id!=='trapos';P.cape.visible=false;/* a capa agora é do corpo, onde a armadura tem capa */};
  /* a camada V7 desenhava placas soltas por cima: esvazia e mantém só o escudo */
  function cleanOverlay(){const keep=new Set([P.sword,P.shield,P.cape,quiver,backBow,beltTorch,handFlame,P.body]);strip(P,[...keep]);}
  P.torso.scale.set(1,1,1);cleanOverlay();P.cape.visible=false;P.shield.visible=player.armor!=='trapos';

  /* escudos com curvatura, tábuas, aro e umbo; lâminas com seção em losango */
  V8.buildShield=function(type){const G=P.shield;while(G.children.length)G.remove(G.children[0]);const b=new Body(),W=[[0,1]],D={broquel:[0.19,0.19,0],pequeno:[0.27,0.34,1],grande:[0.31,0.46,2],torre:[0.33,0.60,3]}[type]||[0.27,0.34,1];
    const edge=a=>{const c=Math.cos(a),s=Math.sin(a);if(D[2]===0)return 1;if(D[2]===3)return 1/Math.pow(Math.pow(Math.abs(c),7)+Math.pow(Math.abs(s),7),1/7);return c>0.1?1/Math.pow(Math.pow(Math.abs(c),5)+Math.pow(Math.abs(s),5),1/5):mix(1,1.0-0.10*Math.abs(s),-c);};
    const face=(off,mat)=>{const N=40,M=8,f=b.n;for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const a=i/N*TAU,q=j/M,e=edge(a),z=Math.sin(a)*D[0]*q*e,y=Math.cos(a)*D[1]*q*e,rim=q>0.9,x=-0.055+off+(z*z)*(D[2]?1.15:0.3)+(rim?-0.010:0);
          const pl=Math.floor((z+1)*13),c=off?mul(C_.couroE,0.8):rim?mul(C_.ferro,0.9):D[2]===0?mul(C_.acoE,0.9):(Math.abs(y-D[1]*0.30)<0.02)?mul(C_.ferro,0.8):mul(lerpC(C_.couro,[0.14,0.10,0.07],0.5),0.7+0.5*hash2(pl,3));
          const me=!off&&(rim||D[2]===0||Math.abs(y-D[1]*0.30)<0.02);b.v(x,y,z,z*5,y*1.6,c,me?S_.ferro:S_.couro,W);}
        for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=f+j*(N+1)+i;b.i.push(a,a+N+1,a+N+2,a,a+N+2,a+1);}};
    face(0);face(0.022);b.ball([-0.060,0,0],[0.052,0.072,0.072],{dir:[-1,0,0],p1:1.55,sa:16,sb:5,cf:q=>mul(C_.aco,q>0.8?0.5:0.85),s:S_.ferro,w:W});
    b.tube([-0.12,-0.06,0.06,0.12].map((y,i)=>({y,x:i%3?0.03:0.0,rx:0.008,rz:0.022,c:C_.couro,s:S_.couro,w:W})),6);
    const g=b.build();g.deleteAttribute('skinIndex');g.deleteAttribute('skinWeight');g.computeBoundingSphere();const m=new THREE.Mesh(g,V8.shieldM||(V8.shieldM=V8.bodyMat()));m.castShadow=m.receiveShadow=true;m.userData.tipo=type;G.add(m);};
  V8.tickShield=()=>{const c=P.shield.children[0];if(!c||c.userData.tipo!==player.shieldType)V8.buildShield(player.shieldType);};
  {const blade=(w,h,d)=>{const P3=[],I=[],n=6;for(let j=0;j<=n;j++){const q=j/n,y=h/2-q*h,k=j===n?0.02:1-q*0.34;for(const [x,z] of[[w*0.5,0],[0,d*0.5],[-w*0.5,0],[0,-d*0.5]])P3.push(x*k,y,z*k);}
      for(let j=0;j<n;j++)for(let i=0;i<4;i++){const a=j*4+i,b=j*4+(i+1)%4;I.push(a,a+4,b+4,a,b+4,b);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P3,3));g.setIndex(I);const f=g.toNonIndexed();f.computeVertexNormals();return f;};
   const _bw=buildWeaponVisual;const fix=G=>{for(const o of G.children){const p=o.geometry.parameters;if(o.geometry.type==='BoxGeometry'&&p&&p.width<=0.07&&p.height>0.5){o.geometry=blade(0.020,p.height*1.0,Math.min(p.depth,0.085)*(p.height>1?0.80:0.9));o.material=new THREE.MeshStandardMaterial({color:0xaab0b6,metalness:0.92,roughness:0.28,envMapIntensity:1});o.material.userData.v8a=true;}
      else if(o.geometry.type==='ConeGeometry'&&p.height<0.3&&p.radialSegments===4)o.visible=false;else if(o.geometry.type==='BoxGeometry'&&p.width>0.3&&p.height<0.08)o.scale.set(0.62,0.75,0.6);}};
   /* empunhadura: o cabo atravessa o punho fechado e a lâmina sai à frente dele */
   const couroM=new THREE.MeshStandardMaterial({color:0x3a2618,roughness:.85}),ferroM=new THREE.MeshStandardMaterial({color:0x6d6a64,metalness:.85,roughness:.42});
   const cabo=G=>{if(G.userData.cabo)for(const m of G.userData.cabo)G.remove(m);G.userData.cabo=null;const gd=G.children.find(o=>o.geometry.type==='BoxGeometry'&&o.geometry.parameters.width>0.3&&o.geometry.parameters.height<0.08);if(!gd)return;
     const c=new THREE.Mesh(new THREE.CylinderGeometry(0.0155,0.0135,0.19,9),couroM),p=new THREE.Mesh(new THREE.SphereGeometry(0.026,10,7),ferroM);c.position.y=gd.position.y+0.11;p.position.y=gd.position.y+0.215;p.scale.set(.7,1,1);c.castShadow=p.castShadow=true;G.add(c,p);G.userData.cabo=[c,p];};
   V8.empunha=(G,id,s=1)=>{const arco=id==='arco'||id==='besta';G.position.set(arco?0:-0.020*s,arco?-0.1:-0.088,arco?0.04:0.014);G.rotation.x=arco?0:-0.62;};
   buildWeaponVisual=function(id){P.sword.userData.cabo=null;_bw(id);fix(P.sword);cabo(P.sword);V8.empunha(P.sword,id);};fix(P.sword);cabo(P.sword);V8.empunha(P.sword,player.weapon);
   V8.fixBlade=G=>{fix(G);cabo(G);V8.empunha(G);};for(const k of reg)if(k.sword&&k!==P)V8.fixBlade(k.sword);}

  /* cópia para o retrato do inventário: religa a malha aos ossos da cópia */
  P.g.clone=function(){const src=[],dst=[];const inner=new THREE.Group();const copy=(a,b)=>{src.push(a);dst.push(b);for(const ch of a.children){if(ch.isLight||ch.userData.pre)continue;let n;
        if(ch.isSkinnedMesh){n=new THREE.SkinnedMesh(ch.geometry,ch.material);n.userData.re=ch;n.frustumCulled=false;}else n=ch.clone(false);b.add(n);copy(ch,n);}};
    copy(P.g,inner);inner.traverse(o=>{if(o.isSkinnedMesh){const s=o.userData.re.skeleton;const r=s.r,B=r.B.map((q,i)=>q.deduzido?{matrixWorld:new THREE.Matrix4(),deduzido:q.deduzido}:dst[src.indexOf(q)]);o.bind(V8.esq72.esqueleto({c:r.c.map(q=>dst[src.indexOf(q)]),raiz:inner,k:r.k,B,p:r.p},s.boneInverses.map(q=>q.clone())),new THREE.Matrix4());o.userData={};}});
    for(const [n,x,z] of[['armL',0,-0.14],['armR',0,0.14]]){const q=dst[src.indexOf(P[n])];q.rotation.set(x,0,z);}
    for(const q of[P.legL,P.legR,P.J.kneeL,P.J.kneeR,P.J.ankleL,P.J.ankleR,P.hips,P.waist,P.torso])dst[src.indexOf(q)].rotation.set(0,0,0);dst[src.indexOf(P.hips)].position.y=P.m8.hips;
    /* com a câmera colada, o corpo vivo encolhe a cabeça e some para não tapar a vista: o retrato nunca herda isso */
    inner.visible=true;for(const q of[P.head,P.helm]){const c=q&&dst[src.indexOf(q)];if(c&&q===P.head){c.scale.setScalar(1);c.rotation.set(0,0,0);c.visible=true;}}
    inner.scale.set(-0.94,0.94,0.94);/* mão direita é a direita */inner.position.y=0.04;const out=new THREE.Group();out.add(inner);return out;};
}
