/* ---------- O TORMENTO: COURO EM BRASA, FOGO E MOVIMENTO ----------
   Gerado por ferramentas/tormento.py a partir de previas/inimigos/tormento. Não editar aqui: mude lá e rode o programa. */
{
  const{material,MOV:MCAV}=V8.cavalo;
  const S0=(()=>{const H=Math.hypot,PI=Math.PI;
    /* relevo pela tela: altura em metros vira inclinação da normal */
    const BUMP=`vec3 bate(vec3 N,vec3 vp,float h){vec3 sx=dFdx(vp),sy=dFdy(vp),r1=cross(sy,N),r2=cross(N,sx);float de=dot(sx,r1);vec3 g=sign(de)*(dFdx(h)*r1+dFdy(h)*r2);vec3 q=abs(de)*N-g;float l=dot(q,q);return l>1e-24&&l<1e12?q*inversesqrt(l):N;}float gH=0.;`;
    /* ponto de luz inválido ou forte demais não vaza para a imagem */
    const s_fim=m=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.fragmentShader=s.fragmentShader.replace('#include <dithering_fragment>','{vec3 z=gl_FragColor.rgb;float q=max(z.r,max(z.g,z.b));gl_FragColor.rgb=q>=0.&&q<1e5?z*min(1.,5./max(q,1e-3)):vec3(0.);}\n#include <dithering_fragment>');};};
    const junta=(m,cod,{fim='',uni={},topo=''}={})=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);Object.assign(s.uniforms,uni);s.vertexShader=s.vertexShader.replace('attribute vec4 aC;','attribute vec4 aC;attribute vec4 aE;varying vec4 vE;').replace('vC=aC;','vC=aC;vE=aE;');
       s.fragmentShader=s.fragmentShader.replace('varying vec4 vC;','varying vec4 vC;varying vec4 vE;'+topo+BUMP).replace('cc*=mix(.30,1.,vC.y);diffuseColor.rgb=cc;',cod+'\ncc*=mix(.30,1.,vC.y);diffuseColor.rgb=cc;').replace('#include <aomap_fragment>','#include <aomap_fragment>').replace('#include <clearcoat_normal_fragment_begin>','normal=bate(normal,-vViewPosition,gH);{vec3 fw=fwidth(normal);roughnessFactor=max(roughnessFactor,min(.75,length(fw)*.55));}'+fim+'\n#include <clearcoat_normal_fragment_begin>');};s_fim(m);const k=m.customProgramCacheKey();m.customProgramCacheKey=()=>k+'+'+cod.length+topo.length;return m;};
    const barro=`{float ba=smoothstep(.40,.02,vB.y+(n2-.5)*.30+(n4-.5)*.16);float gr=mn(vB*160.);vec3 lm=vec3(.070,.050,.033)*(.45+.6*n4+.35*gr);cc=mix(cc,lm,ba*.88);gRu=mix(gRu,mix(.50,.95,n2),ba);gMe=mix(gMe,.0,ba);gH+=ba*(.0010*n4+.0005*gr);}`;
    return{junta};})();
  const S1=(()=>{const{junta}=S0;
    /* Superfícies do Tormento: couro que virou carvão e rachou, brasa por baixo, arreio de guerra queimado. uFo = força do fogo; uAp = quanto dele já se apagou (some em cinza, com beira acesa). */
    
    const TV={uFo:{value:1},uAp:{value:0},uTt:{value:0}};
    const TOPO=`uniform float uFo,uAp,uTt;
    /* placa de carvão: distância até a fresta, em três dimensões */vec2 cel(vec3 g){vec3 gi=floor(g),gf=fract(g);float a=9.,b=9.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){vec3 o=vec3(float(i),float(j),float(k)),h=fract(sin(vec3(dot(gi+o,vec3(127.1,311.7,74.7)),dot(gi+o,vec3(269.5,183.3,246.1)),dot(gi+o,vec3(113.5,271.9,124.6))))*43758.5);float d=length(o+h*.86-gf);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(b-a,a);}
    vec3 brasa(float q){return mix(vec3(.34,.012,.0015),mix(vec3(1.25,.17,.012),vec3(2.6,1.05,.20),smoothstep(.55,1.,q)),smoothstep(.10,.60,q));}`;
    /* some de baixo para cima, em flocos */
    const SOME=`{float ds=mn(vB*9.+3.)*.55+mn(vB*34.)*.45,q=uAp*1.75-(1.-clamp(vB.y/2.1,0.,1.))*.55-ds*.62;if(q>.12)discard;float bd=smoothstep(-.02,.115,q)*step(.001,uAp);gEm+=brasa(bd*.80)*bd*bd*.9;cc=mix(cc,vec3(.13,.12,.115),smoothstep(-.42,-.05,q)*step(.001,uAp)*.7);gEm*=mix(1.,.35,smoothstep(-.6,-.1,q)*step(.001,uAp)*(1.-bd));}`;
    const J=(m,c)=>junta(m,c+SOME,{topo:TOPO,uni:TV});
    const materias=TX=>{const mt=(n,o)=>material('tor-'+n,o);
      const pelo=J(mt('pelo',{c:TX['couro-c'],n:TX['couro-n'],e:.5,ganho:1,sat:0,rel:.35,ru:[.5,.6]}),`{vec3 p=vB;vec3 hd=p-vec3(0.,1.965,.985);float hs=-.815*hd.y+.579*hd.z,hn=.579*hd.y+.815*hd.z,cab=smoothstep(-.06,.02,hs)*step(-.22,hn),pn=smoothstep(.98,.80,p.y);
        /* carvão corre no sentido do pelo: placa comprida no tronco, em anel na perna */vec3 es=mix(vec3(17.,15.,8.0),vec3(24.,11.,24.),pn)*mix(.75,1.5,smoothstep(.35,.7,mn(vB*2.6)));vec2 c1=cel(p*es+1.1*vec3(n2,n4,n1)),c2=cel(p*es*2.9+7.);
        float w1=mix(.03,.11,smoothstep(.35,.75,n1*.6+n2*.4)),fr=smoothstep(w1,.0,c1.x),fi=smoothstep(.07,.0,c2.x);
        /* onde queima por dentro: peito, vão da costela, garganta, virilha */float cos_=smoothstep(.20,.95,sin(p.z*46.+p.y*4.))*smoothstep(.15,.22,abs(p.x))*smoothstep(-.34,-.22,p.z)*smoothstep(.34,.20,p.z)*smoothstep(.86,.98,p.y)*smoothstep(1.38,1.22,p.y);
        float dent=max(max(smoothstep(.95,.55,length((p-vec3(0.,1.02,.42))*vec3(1.6,1.5,1.5))),smoothstep(.55,.2,length((p-vec3(0.,1.02,-.45))*vec3(1.2,1.3,1.6)))*.8),max(cab*smoothstep(.30,.50,hs)*.8,smoothstep(.62,1.,p.y)*smoothstep(1.7,1.2,p.y)*.35));
        float pul=.72+.28*sin(uTt*2.1+p.z*3.-p.y*2.);float ma=smoothstep(.36,.66,n1*.5+n2*.5);
        cc=mix(vec3(.012,.011,.011),vec3(.042,.037,.034),c1.y*.8+lu*.4);cc=mix(cc,vec3(.115,.108,.100),smoothstep(.55,.80,n2*.5+n4*.5)*smoothstep(.0,.55,nw.y)*.75);/* cinza no dorso */cc*=mix(1.,.35,max(fr,fi*.5));
        /* a brasa não corre por toda fresta: vive em bolsões, e o resto é carvão frio */float bol=smoothstep(.50,.72,mn(vB*4.3+5.)*.6+n2*.25+n4*.15+dent*.22);float q=(fr*(.30+.70*ma)*bol+fi*.45*bol*ma+cos_*(.50+.5*n4)*smoothstep(.28,.6,n2+.25*n4))*(.12+1.0*dent)*pul;q=max(q,cos_*.45*pul*n2*1.4);gEm+=brasa(clamp(q*uFo,0.,1.))*smoothstep(.05,.22,q)*uFo*1.25;gEm+=vec3(.20,.018,.002)*dent*ma*bol*uFo*.30;
        gRu=mix(.62,.92,c1.y);gH-=cos_*.0040;cc*=mix(.45,1.,smoothstep(0.,.22,c1.x));
        /* boca e narina: a fornalha */float nar=cab*smoothstep(.030,.010,length(vec2(hs-.535,hn-.034)))*smoothstep(.030,.045,abs(p.x));gEm+=vec3(2.2,.62,.07)*nar*uFo*pul;
        /* casco: ferro em brasa embaixo */float cs=smoothstep(.35,.65,ca),ch=smoothstep(.075,.0,p.y);cc=mix(cc,vec3(.020,.018,.018),cs);gEm+=brasa(clamp((ch*1.1+.25*n4)*uFo,0.,1.))*cs*ch*uFo*1.5;gRu=mix(gRu,.45,cs);}`);
      const couro=J(mt('couro',{c:TX['couro-c'],n:TX['couro-n'],e:.30,ganho:.22,sat:.2,rel:1.2,modo:'couro',sujo:0}),`{float k=smoothstep(.030,.0,abs(mn(vB*34.)-.5));cc*=.55+.6*n4;cc*=1.-.6*k;gEm+=brasa(k*smoothstep(.5,.75,n1*.5+n2*.5)*.75*uFo)*k*smoothstep(.5,.7,n2)*uFo*.6;gRu=.85;gH-=.0012*k;}`);
      /* manta de guerra: o vermelho sobrou em pedaço; furo de beira acesa */
      const manta=J(mt('manta',{c:TX['feltro-c'],n:TX['feltro-n'],e:.22,ganho:1,sat:0,rel:1.2,modo:'pano',sujo:0}),`{float fu=mn(vB*7.+2.)*.55+mn(vB*19.)*.30+n4*.15,be=smoothstep(1.02,.80,vB.y)*.16;fu-=be;if(fu<.40)discard;float bo=smoothstep(.455,.405,fu),tr=mn(vec3(vB.x*30.,vB.y*420.,vB.z*30.));cc=mix(vec3(.105,.016,.011),vec3(.018,.015,.014),smoothstep(.62,.47,fu))*mix(.6,1.2,tr);gEm+=brasa(bo*(.55+.45*sin(uTt*3.+vB.z*21.))*uFo)*bo*uFo*1.1;gRu=.95;gH+=.0009*tr;}`);
      const lona=J(mt('lona',{c:TX['canhamo-c'],n:TX['canhamo-n'],e:.28,ganho:.16,sat:.2,rel:1.2,modo:'pano',sujo:0}),`{cc*=.5+n4;gRu=.95;}`);
      const fe=`{float fu=smoothstep(.42,.66,n1*.4+n2*.35+n4*.25);cc=mix(vec3(.060,.058,.062),vec3(.085,.036,.016),fu*.8)*(.6+.8*lu);gRu=mix(.42,.86,fu);gMe=mix(1.,.2,fu);`;
      const ferro=J(mt('ferro',{c:TX['ferro-c'],n:TX['ferro-n'],e:.4,ganho:.75,sat:.4,metal:1,modo:'ferro',env:1.2}),fe+`}`);
      /* testeira: esteve na pira; a beira de baixo ainda está vermelha */
      const chapa=J(mt('chapa',{c:TX['ferro-c'],n:TX['ferro-n'],e:.45,ganho:1.25,sat:.15,rel:.4,metal:1,modo:'ferro',env:1.3}),fe+`float hs=-.815*(vB.y-1.965)+.579*(vB.z-.985),k=smoothstep(.20,.46,hs+.06*(n2-.5));gEm+=brasa(k*(.42+.25*n4)*uFo)*k*uFo*.55;gH+=.0010*n2+.0006*n4;float fi=smoothstep(.0028,.0012,abs(hs-.075))+smoothstep(.0028,.0012,abs(hs-.085));gH-=.0008*fi;cc*=1.-.5*fi;}`);chapa.side=manta.side=THREE.DoubleSide;
      const olho=J(mt('olho',{e:.2,rel:0,ganho:1,sat:0,c:TX['couro-c'],n:TX['couro-n']}),`{cc=vec3(.01);gEm+=vec3(3.2,1.35,.26)*uFo;}`);
      return{pelo,olho,couro,manta,lona,corda:lona,ferro,chapa};};
    return{TV,materias};})();
  const S2=(()=>{
    /* O fogo do Tormento. Crina, topete e cauda são língua de fogo presa no corpo: cada uma guarda por onde a raiz passou e sobe com o calor; por isso deita para trás sozinha no galope.
       No chão: casco em brasa, chama baixa e fagulha. Três desenhos ao todo, sem luz por partícula. Serve à prévia e ao jogo. */
    const {sin,cos,max,min,sqrt}=Math,mix=(a,b,t)=>a+(b-a)*t;
    const RU=`float hs2(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5);}float rn(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(hs2(i),hs2(i+vec2(1,0)),f.x),mix(hs2(i+vec2(0,1)),hs2(i+1.),f.x),f.y);}
    vec3 cor(float q){return mix(vec3(.50,.022,.002),mix(vec3(1.10,.165,.010),vec3(2.1,.72,.105),smoothstep(.62,1.05,q)),smoothstep(.10,.60,q));}`,FIM='\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}';
    const fazLabareda=({es=1,raizes,chao=()=>0,U})=>{
      let k=77;const r=()=>{k=(k*16807)%2147483647;return k/2147483647;};
      const N=9,L=raizes.map(q=>({...q,s:r()*9,w:new THREE.Vector3(),h:[]})),nv=L.length*N*2,P=new Float32Array(nv*3),T=new Float32Array(nv*3),D=new Float32Array(nv*4),I=[];
      L.forEach((q,i)=>{for(let j=0;j<N;j++)for(let e=0;e<2;e++)D.set([j/(N-1),e?1:-1,q.s,q.la*es],(i*N*2+j*2+e)*4);for(let j=0;j<N-1;j++){const a=i*N*2+j*2;I.push(a,a+1,a+2,a+1,a+3,a+2);}});
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aT',new THREE.BufferAttribute(T,3));g.setAttribute('aD',new THREE.BufferAttribute(D,4));g.setIndex(I);
      const u={uT:{value:0},uF:{value:1}},ch={transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor};
      const m=new THREE.Mesh(g,new THREE.ShaderMaterial({...ch,uniforms:u,vertexShader:`attribute vec3 aT;attribute vec4 aD;varying vec4 vD;void main(){vD=aD;vec4 w=modelViewMatrix*vec4(position,1.);vec3 t=normalize((modelViewMatrix*vec4(aT,0.)).xyz+vec3(0.,1e-4,0.)),s=normalize(cross(t,normalize(-w.xyz)));w.xyz+=s*aD.y*aD.w;w.z+=.02;gl_Position=projectionMatrix*w;}`,
       fragmentShader:`varying vec4 vD;uniform float uT,uF;${RU}void main(){float a=vD.x,x=vD.y,s=vD.z;x+=(rn(vec2(a*3.2-uT*3.4+s,s*3.))-.5)*1.1*smoothstep(.05,.7,a);float n=rn(vec2(x*2.2+s*7.,a*4.2-uT*5.2))*.6+rn(vec2(x*5.+s,a*10.-uT*9.))*.4;float l=(.95-.75*a)*smoothstep(-.02,.10,a)*uF,f=smoothstep(l,l*.15,abs(x)+(n-.5)*1.25*smoothstep(0.,.35,a));f*=smoothstep(1.,.55,a+(n-.5)*.55);if(f<.01)discard;float q=clamp(f*1.05-a*.80+.02-.30*(1.-n)*smoothstep(0.,.3,a),0.,1.);gl_FragColor=vec4(cor(q)*f*mix(.42,.62,a),f*mix(.50,.18,a));`+FIM}));m.frustumCulled=false;m.renderOrder=6;
      /* chão: pegada e chama baixa, uma instância por pisada */
      const NP=90,gq=new THREE.PlaneGeometry(1,1),pq=new THREE.InstancedBufferGeometry(),cq=new THREE.InstancedBufferGeometry();const aP=new THREE.InstancedBufferAttribute(new Float32Array(NP*4).fill(-99),4),aQ=new THREE.InstancedBufferAttribute(new Float32Array(NP*3),3);for(const q of[pq,cq]){q.index=gq.index;q.setAttribute('position',gq.attributes.position);q.setAttribute('aP',aP);q.setAttribute('aQ',aQ);q.instanceCount=NP;}/* aP = x,y,z,nascimento; aQ = giro, semente, força */
      const pe=new THREE.Mesh(pq,new THREE.ShaderMaterial({...ch,uniforms:{...u,uNev:U.nev},polygonOffset:true,polygonOffsetFactor:-2,vertexShader:`attribute vec4 aP;attribute vec3 aQ;varying vec2 v;varying float vA,vS;uniform float uT;void main(){v=position.xy*2.;vS=aQ.y;vA=uT-aP.w;float c=cos(aQ.x),s=sin(aQ.x);vec2 q=position.xy*.62;vec3 w=aP.xyz+vec3(c*q.x+s*q.y,.018,-s*q.x+c*q.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
       fragmentShader:`varying vec2 v;varying float vA,vS;${RU}void main(){if(vA<0.||vA>26.)discard;/* casco: meia-lua aberta atrás */vec2 p=v*vec2(1.,-1.);float n=rn(p*6.+vS*9.),r=length(p*vec2(1.05,.92)),an=abs(r-.30),ab=step(p.y,-.12)*smoothstep(.16,.02,abs(p.x));float fe=smoothstep(.085,.03,an+(n-.5)*.05)*(1.-ab),qu=smoothstep(.95,.15,r+(n-.5)*.6);float vi=smoothstep(26.,16.,vA),b=exp(-vA*.42);float al=(qu*.70+fe*.25)*vi;gl_FragColor=vec4(cor(clamp(fe*b*1.1,0.,1.))*fe*b*1.4+vec3(.35,.03,.003)*qu*b*b*.6+vec3(.004)*al,al);`+FIM}));pe.frustumCulled=false;pe.renderOrder=2;
      const cc=new THREE.Mesh(cq,new THREE.ShaderMaterial({...ch,uniforms:u,vertexShader:`attribute vec4 aP;attribute vec3 aQ;varying vec2 v;varying float vA,vS;uniform float uT;void main(){vS=aQ.y;float d=(3.+5.*fract(aQ.y*7.3))*min(1.,aQ.z*1.4);vA=(uT-aP.w)/d;v=vec2(position.x*2.,position.y+.5);float k=(.30+.42*aQ.z)*smoothstep(0.,.05,vA)*(1.-.55*vA);vec4 w=viewMatrix*vec4(aP.xyz+vec3(0.,v.y*k*1.5-.03,0.),1.);w.x+=position.x*k*1.15;gl_Position=projectionMatrix*w;}`,
       fragmentShader:`varying vec2 v;varying float vA,vS;uniform float uT;${RU}void main(){if(vA<0.||vA>1.)discard;float w=rn(vec2(v.x*2.4+vS*9.,v.y*2.1-uT*3.6+vS*3.))*.65+rn(vec2(v.x*6.,v.y*5.-uT*7.+vS))*.35,l=smoothstep(.72,.0,abs(v.x)+v.y*.55+(w-.5)*.9);l*=smoothstep(1.,.6,v.y+(w-.5)*.5)*smoothstep(0.,.10,v.y)*smoothstep(1.,.65,vA);if(l<.01)discard;gl_FragColor=vec4(cor(clamp(l*1.2-v.y*.5,0.,1.))*l*.8,l*.35);`+FIM}));cc.frustumCulled=false;cc.renderOrder=6;
      /* fagulha e fumo: ponto que sabe de onde saiu; a conta do caminho é do sombreador */
      const NF=520,gf=new THREE.BufferGeometry(),fP=new Float32Array(NF*3),fV=new Float32Array(NF*3),fD=new Float32Array(NF*4).fill(-99);gf.setAttribute('position',new THREE.BufferAttribute(fP,3));gf.setAttribute('aV',new THREE.BufferAttribute(fV,3));gf.setAttribute('aD',new THREE.BufferAttribute(fD,4));/* aD = nascimento, vida, tamanho, tipo */
      const uf={...u,uH:{value:720},uL:{value:.35}},fa=new THREE.Points(gf,new THREE.ShaderMaterial({...ch,uniforms:uf,vertexShader:`attribute vec3 aV;attribute vec4 aD;varying vec3 vD;uniform float uT,uH;void main(){float t=uT-aD.x,k=t/aD.y;vD=vec3(k,aD.w,fract(aD.x*37.7));if(k<0.||k>1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;}float a=aD.w>.5?1.1:1.9;vec3 p=position+aV*(1.-exp(-a*t))/a+vec3(0.,aD.w>.5?.75:.55,0.)*t;p.xz+=vec2(sin(t*5.+aD.x*31.),cos(t*4.3+aD.x*17.))*.10*t;vec4 w=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*w;gl_PointSize=min(260.,aD.z*(aD.w>.5?.6+2.6*k:1.)*uH*projectionMatrix[1][1]*.5/max(.3,-w.z));}`,
       fragmentShader:`varying vec3 vD;uniform float uL,uT;${RU}void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);if(r>1.)discard;if(vD.y>.5){float n=rn(p*2.2+vD.z*40.+uT*.4),f=smoothstep(1.,.1,r+(n-.5)*.7)*smoothstep(0.,.18,vD.x)*smoothstep(1.,.35,vD.x);gl_FragColor=vec4(mix(vec3(.050,.022,.010),vec3(.016,.015,.015)*uL*2.,smoothstep(0.,.4,vD.x))*f*.34,f*.34);}else{float f=smoothstep(1.,.2,r)*smoothstep(1.,.5,vD.x);gl_FragColor=vec4(mix(vec3(2.8,1.1,.18),vec3(1.0,.10,.006),vD.x)*f,f*.6);}`+FIM}));fa.frustumCulled=false;fa.renderOrder=7;
      let ip=0,jf=0,re=0,rf=0,fx=0;const solta=(x,y,z,a,b,c,vida,tam,tipo)=>{fP.set([x,y,z],jf*3);fV.set([a,b,c],jf*3);fD.set([u.uT.value,vida*(.6+.8*Math.random()),tam*(.6+.8*Math.random()),tipo],jf*4);jf=(jf+1)%NF;fx=1;};
      const o=new THREE.Group();o.add(pe,m,cc,fa);const q=new THREE.Vector3(),b=new THREE.Vector3(),va=new THREE.Vector3(),ant=new THREE.Vector3();let zero=1;
      const API={o,u,uf,L,limpa(){for(const l of L)l.h.length=0;aP.array.fill(-99);aP.needsUpdate=true;fD.fill(-99);gf.attributes.aD.needsUpdate=true;zero=1;},
       /* o mundo pulou (volta do laço): leva tudo junto */salta(x,z){for(const l of L)for(const h of l.h){h[1]+=x;h[3]+=z;}for(let i=0;i<NP;i++){aP.array[i*4]+=x;aP.array[i*4+2]+=z;}for(let i=0;i<NF;i++){fP[i*3]+=x;fP[i*3+2]+=z;}aP.needsUpdate=true;fx=1;ant.x+=x;ant.z+=z;},
       pisa(x,z,gi,f){aP.setXYZW(ip,x,chao(x,z),z,u.uT.value);aQ.setXYZ(ip,gi,Math.random(),min(1,f));aP.needsUpdate=aQ.needsUpdate=true;ip=(ip+1)%NP;for(let e=0;e<4+16*f;e++){const a=Math.random()*6.28,s=(.4+2.2*Math.random())*sqrt(f);solta(x,chao(x,z)+.05,z,cos(a)*s,.5+2.4*Math.random()*sqrt(f),sin(a)*s,.9,.030,0);}},
       /* onde(osso,ponto,alvo) põe no alvo a posição do mundo; F = força */
       anda(dt,F,onde){const t=u.uT.value+=dt;u.uF.value=min(1.25,F);o.visible=true;m.visible=F>.02;L.forEach((l,i)=>{onde(l.b,l.p,l.w);const h=l.h;h.unshift([t,l.w.x,l.w.y,l.w.z]);while(h.length>2&&h[h.length-2][0]<t-l.vi)h.pop();
          for(let j=0;j<N;j++){const a=j/(N-1)*l.vi*mix(.55,1,min(1,F));let e=0;while(e<h.length-1&&h[e+1][0]>t-a)e++;const A=h[e],B=h[min(h.length-1,e+1)],f=A===B?0:min(1,max(0,(A[0]-(t-a))/max(1e-5,A[0]-B[0])));b.set(mix(A[1],B[1],f),mix(A[2],B[2],f),mix(A[3],B[3],f));q.copy(l.w).lerp(b,l.ar);const v=a*(l.so+a*1.6)*min(1.15,F);
           q.y+=v;q.x+=(sin(t*4.1+l.s*5.-a*9.)*.30+l.dx)*a;q.z+=(cos(t*3.6+l.s*3.-a*8.)*.26+l.dz)*a;const c=(i*N+j)*6;P[c]=P[c+3]=q.x;P[c+1]=P[c+4]=q.y;P[c+2]=P[c+5]=q.z;}
          for(let j=0;j<N;j++){const c=(i*N+j)*6,A=(i*N+max(0,j-1))*6,B=(i*N+min(N-1,j+1))*6;for(let e=0;e<3;e++)T[c+e]=T[c+3+e]=P[B+e]-P[A+e];}});
         g.attributes.position.needsUpdate=g.attributes.aT.needsUpdate=true;
         const w=L[0].w;if(zero||dt<=0){va.set(0,0,0);zero=0;}else va.lerp(q.copy(w).sub(ant).divideScalar(dt),.2);ant.copy(w);re+=dt*70*F;rf+=dt*16*F;while(re>1){re--;const l=L[Math.random()*L.length|0];solta(l.w.x,l.w.y+.1,l.w.z,va.x*.35+(Math.random()-.5)*.7,.6+1.1*Math.random(),va.z*.35+(Math.random()-.5)*.7,1.3,.020,0);}while(rf>1){rf--;const l=L[Math.random()*L.length|0];solta(l.w.x,l.w.y+.35,l.w.z,va.x*.3,.5,va.z*.3,2.0,.40,1);}
         if(fx){gf.attributes.position.needsUpdate=gf.attributes.aV.needsUpdate=gf.attributes.aD.needsUpdate=true;fx=0;}}};return API;};
    /* onde o fogo pega no cavalo de guerra: osso, ponto do repouso, vida, sobe, largura, quanto fica para trás */
    const raizes=(CRISTA,def)=>{let k=31;const r=()=>{k=(k*16807)%2147483647;return k/2147483647;},R=[],A=(b,p,vi,so,la,ar=.42,dx=0,dz=0)=>R.push({b,p,vi:vi*(.8+.4*r()),so:so*(.85+.3*r()),la:la*(.75+.5*r()),ar,dx,dz});
      for(let i=0;i<34;i++){const f=i/33*3.999,e=f|0,t=f-e,a=CRISTA[e],b=CRISTA[e+1],p=a.map((v,c)=>mix(v,b[c],t));A(e<2?'n1':e<3?'n2':'n3',[(r()-.5)*.035,p[1]+.015,p[2]],.44,.95,.082,.42,(r()-.5)*.35,-.35);}
      for(let i=0;i<7;i++)A('cabeca',[(i-3)*.013,1.99,.985-.01*i],.30,.8,.045,.42,0,-.2);
      for(let i=0;i<26;i++){const q=i/25,b=q<.34?'rabo0':q<.68?'rabo1':'rabo2';A(b,[(r()-.5)*.05,mix(1.38,1.02,q),mix(-.83,-.965,min(1,q*2.2))],.62,.35,.085,.50,(r()-.5)*.4,-.95-.4*r());}
      for(let i=0;i<9;i++)A('bacia',[(r()-.5)*.20,1.475,-.44-.04*i],.24,.65,.045,.40,0,-.2);
      for(const s of[1,-1]){for(let i=0;i<5;i++)A('lomba',[s*.225,1.02+.05*i,-.20+.03*i],.20,.5,.032,.35,s*.35,-.1);A('cabeca',[s*.046,1.965-.815*.535+.579*.03,.985+.579*.535+.815*.03],.16,.25,.022,.35,s*.7,.3);
        for(const e of['FE','FD','TE','TD'])if((e[1]==='E')===(s>0)){const p=def['qua'+e][1];for(let i=0;i<4;i++){const a=(i-1.5)*.9;A('can'+e,[p[0]+sin(a)*.036,p[1]+.02+.03*i,p[2]-cos(a)*.045],.24,.55,.040,.40,0,-.15);}}}
      return R;};
    return{fazLabareda,raizes};})();
  const S3=(()=>{const C=MCAV;
    /* Movimentos do Tormento. O corpo é o do Cavalo e anda como cavalo; muda o que ele quer: ser seguido. fo = força do fogo, ap = quanto já virou cinza. */
    
    const {sin,min,max,abs}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
    const com=(o,fo,ap=0)=>{o.fo=fo;o.ap=ap;return o;};
    /* parado na estrada, de costas, olha por cima da espádua para ver se vem alguém */
    const novo=o=>{const F={};for(const n in o.F)F[n]={...o.F[n],p:[...o.F[n].p]};const r={...o,F};for(const n of['r','b','l','t','n1','n2','n3','c'])r[n]=[...o[n]];return r;};
    const espera=t=>{const o=novo(C.parado.f(t%10)),k=ss(1.2,2.6,t)*(1-ss(7.4,8.8,t)),pa=max(0,sin((t-4)*7))*ss(4,4.3,t)*(1-ss(5.4,5.8,t));o.n1=[mix(o.n1[0],-4,k),mix(o.n1[1],30,k),0];o.n2=[mix(o.n2[0],-2,k),mix(o.n2[1],30,k),0];o.n3=[mix(o.n3[0],4,k),mix(o.n3[1],22,k),0];o.c=[mix(o.c[0],16,k),mix(o.c[1],20,k),-7*k];o.b[1]+=3*k;o.t[1]+=9*k;o.oE=[-6*k,-30*k,0];o.F.FE.p[1]+=.20*pa;o.F.FE.k=48*pa;o.F.FE.a=34*pa;return com(o,.62+.10*sin(t*2.1)+.35*pa);};
    /* ergue-se do chão: a cinza junta, a brasa abre, e ele empina */
    const acende=t=>{const e=novo(t>2.6?C.empinar.f(min(2.6,t-2.6)):C.parado.f(0));if(t<=2.6){const k=1-ss(1.6,2.6,t);e.n1[0]+=24*k;e.n2[0]+=14*k;e.n3[0]+=8*k;e.c[0]-=10*k;}return com(e,.05+.55*ss(1.2,2.6,t)+.75*ss(2.7,3.4,t)*(1-ss(4.2,5.2,t)),1-ss(.1,2.3,t));};
    /* perdeu quem o seguia: a cabeça desce, o fogo baixa, e sobra cinza no vento */
    const apaga=t=>{const o=novo(C.parado.f(0)),k=ss(.2,2.2,t);o.n1[0]+=34*k;o.n2[0]+=16*k;o.n3[0]+=10*k;o.c[0]-=14*k;o.r[1]-=.035*k;o.oE=[0,0,22*k];o.oD=[0,0,-22*k];return com(o,.62*(1-ss(.8,3.6,t)),ss(2.2,5.6,t));};
    const rel=(n,fo,ex={})=>({...C[n],...ex,f:t=>com(C[n].f(t),typeof fo==='function'?fo(t):fo)});
    const MOV={espera:{n:'Espera e olha para trás',dur:10,laco:1,f:espera,bate:[[4.95,'FE',.5]]},acende:{n:'Levanta da cinza',dur:5.2,f:acende,bate:[[4.55,'FE',1],[4.55,'FD',1]]},
      passo:rel('passo',.60),trote:rel('trote',.80),galope:rel('galope',1.0,{n:'Galope: o rastro'}),parar:rel('parar',t=>mix(1,.62,ss(.6,2.2,t))),virar:rel('virar',.70),
      empinar:rel('empinar',t=>.7+.5*ss(.3,.9,t)*(1-ss(1.7,2.4,t)),{n:'Empina: não chegue'}),coice:rel('coice',.85,{n:'Coice em quem encosta'}),apaga:{n:'Apaga: perdeu o rastro',dur:6.2,f:apaga}};
    return{MOV};})();
  V8.tormentoCorpo={...S1,...S2,...S3};
}
