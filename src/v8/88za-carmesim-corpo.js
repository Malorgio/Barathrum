/* ---------- CARMESIM: O CORPO, O MOVIMENTO E O FOGO ----------
   Gerado por ferramentas/carmesim.py a partir de previas/inimigos/carmesim. Não editar aqui: mude lá e rode o programa. */
{
  const G0=V8.gundar,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0;
  /* o material de Gundar com a névoa do mundo aberto no lugar da névoa da câmara dele */
  const material=(n,op)=>{const m=G0.material(n,op),f=m.onBeforeCompile,k=m.customProgramCacheKey();m.onBeforeCompile=s=>{f(s);s.uniforms.uAmb={value:new THREE.Color(0,0,0)};s.uniforms.uAmb2={value:new THREE.Color(0,0,0)};const a=s.fragmentShader.indexOf('{float ff=1.-exp(-length(vW-cameraPosition)*uDens);'),fim='ff*ff*.35+ff*.65);}',b=s.fragmentShader.indexOf(fim,a);if(a<0||b<0)throw Error('névoa do material');s.fragmentShader=s.fragmentShader.slice(0,a)+'#include <fog_fragment>'+s.fragmentShader.slice(b+fim.length);};m.customProgramCacheKey=()=>k+'-mundo';m.userData.v8a=true;return m;};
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
    /* Superfícies do Carmesim: escama de sangue seco sob fuligem, ventre de osso queimado, chifre rachado, membrana que deixa passar o sol.
       A bolsa sob a garganta incha com uBo (0 a 1) e a pele esticada fica fina: vê-se o óleo dentro. uFe = bolsa furada. */
    
    const CV={uBo:{value:0},uFe:{value:0},uBr:{value:0},uTc:{value:0},tEs:{value:null},uSoD:{value:new THREE.Vector3(0,1,0)},uSoC:{value:new THREE.Color(1,1,1)}};
    const escama=`{float fi=mn(vB*21.),mi=mn(vB*70.),dz=vB.z>2.6?4.25+(vB.z-2.6)*.62:(vB.z<-3.4?3.5+(vB.z+3.4)*.10:3.65),h=vB.y-dz,cab=smoothstep(6.6,7.1,vB.z),as=smoothstep(2.2,3.0,abs(vB.x)),bo=smoothstep(.06,.95,1.-vC.w);
        float dor=mix(smoothstep(-.25,.75,h+.5*(n2-.5)),.62,max(cab,as)*.8);
        vec3 fl=mix(vec3(.050,.021,.018),vec3(.026,.014,.014),n2),ds=mix(vec3(.019,.013,.014),vec3(.034,.015,.015),n4),br=mix(vec3(.105,.066,.046),vec3(.056,.034,.028),n4);
        cc=mix(fl,ds,dor);
        /* placa a placa: miúda no beiço e em volta do olho, larga no alto do focinho e no pescoço */float miu=cab*max(smoothstep(6.62,6.42,vB.y),smoothstep(.34,.16,length((vB-vec3(sign(vB.x)*.485,6.755,7.745))*vec3(1.,1.2,.8)))),gz=0.;vec3 pl=mix(esq(vB*vec3(1.,1.,.78)*mix(15.,19.,step(6.85,vB.z)),nw),esq(vB*vec3(1.,1.,.85)*30.,nw),smoothstep(.35,.65,miu));float sul=smoothstep(.0,.11,pl.x),som=smoothstep(.75,.1,pl.y);
        cc*=mix(.74,1.40,pl.z);cc=mix(cc,vec3(.115,.016,.013),smoothstep(.80,.97,pl.z)*.50*(1.-dor*.5));cc+=vec3(.030,.016,.011)*som*som;float esk=1.;float ve=smoothstep(-.18,-.55,h)*smoothstep(.75,.45,abs(vB.x))*(1.-cab)*(1.-as)*smoothstep(-3.6,-2.8,vB.z);cc=mix(cc,br,ve*.9);
        /* aresta da escama gasta, fundo preto de fuligem */float cv=clamp(vC.y,0.,1.);cc*=mix(.20,1.12,smoothstep(.45,.98,cv));cc=mix(cc,cc*1.9+vec3(.022,.010,.007),smoothstep(.55,.8,fi)*smoothstep(.85,1.,cv)*.55);
        /* carne de homem nas costas e na coxa: clara, ocre, com sangue por baixo */float hm=smoothstep(2.9,1.6,vB.z)*smoothstep(-4.2,-2.6,vB.z)*smoothstep(2.9,1.9,abs(vB.x))*smoothstep(.9,2.0,vB.y)*(1.-ve);vec3 pe=mix(vec3(.092,.046,.034),vec3(.050,.018,.016),smoothstep(.32,.68,n2*.6+n1*.4));pe*=mix(.30,1.15,smoothstep(.40,.97,cv))*mix(.86,1.08,fi);cc=mix(cc,pe,hm*.55);/* o vermelho sobe pela espinha */cc=mix(cc,vec3(.150,.014,.011)*(.6+.8*pl.z),smoothstep(.32,.05,abs(vB.x)+.18*(n2-.5))*smoothstep(.35,.8,h)*(1.-cab)*.75);
        cc*=.50;esk=(1.-ve)*(1.-.30*hm)*(1.-bo*uBo);cc*=mix(1.,mix(.24,1.,sul),esk);
        float fu=smoothstep(.52,.74,n1*.55+n2*.45+cab*.06)*(1.-.55*hm);cc=mix(cc,vec3(.016,.014,.013)*(1.+mi),fu*.72);
        /* cicatriz clara e queimadura do próprio óleo no queixo e no peito */float qe=smoothstep(8.2,9.4,vB.z)*smoothstep(6.55,6.2,vB.y);cc=mix(cc,vec3(.013,.011,.010),qe*.8);
        gRu=mix(.56,.42,smoothstep(.4,.7,fi));gRu=mix(gRu,.86,fu*.8);gRu=mix(gRu,mix(.80,.38+.22*pl.z,sul),esk*.8);gH+=.0030*fi+.0018*mi+esk*(.011*sul+.007*som)*mix(1.,.6,cab);
        /* carne viva: onde o chifre entra, sangue velho em cima do novo */float vi=smoothstep(.10,.60,ca+.2*(n4-.5));vec3 kr=mix(vec3(.055,.004,.006),vec3(.135,.014,.012),smoothstep(.2,.8,n4*.7+mi*.3));cc=mix(cc,kr,vi);gRu=mix(gRu,.14,vi);float es=smoothstep(.56,.66,mn(vB*vec3(13.,1.8,13.)+4.))*cab*smoothstep(7.1,6.5,vB.y)*smoothstep(7.4,7.8,vB.z);cc=mix(cc,vec3(.034,.004,.005),es*.40);gRu=mix(gRu,.30,es*.5);
        /* bolsa: vazia é papo enrugado; cheia, couro esticado até ficar fino. O óleo pesa embaixo e balança; em cima passa luz. No sopro acende por dentro */
        float ch=uBo*bo,tb=((vB.y-4.45)*1.32+(vB.z-4.75)*1.60)/4.30,rv=1.-abs(2.*mn(vB*vec3(4.2,2.0,2.0)+.6*mn(vB*2.3))-1.),vb=smoothstep(.86,.985,rv)+.6*smoothstep(.88,.99,1.-abs(2.*mn(vB*vec3(9.,4.5,4.5)+5.)-1.)),ni=.34+.05*sin(uTc*2.6+vB.x*2.)+.10*(n2-.5),ol=smoothstep(ni+.07,ni-.05,tb);vb=clamp(vb,0.,1.);
        vec3 fi2=mix(vec3(.150,.036,.022),vec3(.235,.082,.038),n2*.6+n4*.4);fi2=mix(fi2,vec3(.040,.012,.009),ol*.85);cc=mix(cc,fi2,ch*.92);cc=mix(cc,vec3(.060,.006,.009),vb*ch*.75);gRu=mix(gRu,mix(.30,.20,ol),ch);gH=mix(gH,.0030*vb+.0016*mi,ch);gH+=bo*(1.-uBo)*.022*mn(vB*vec3(3.,14.,8.));
        vec3 Vv=normalize(vViewPosition),Sv=normalize((viewMatrix*vec4(uSoD,0.)).xyz);float fv=clamp(dot(normalize(vNormal),Vv),0.,1.);gEm+=vec3(1.,.26,.06)*uSoC*ch*(1.-ol)*(1.-.75*vb)*(.010+.055*(1.-fv)+.07*pow(clamp(dot(-Vv,Sv),0.,1.),2.));
        gEm+=vec3(1.,.24,.03)*ch*uBr*(.10+.95*smoothstep(.25,1.,tb)*(.5+.5*n2))*(1.-.85*vb)*(.8+.2*sin(uT*23.+tb*9.));
        gEm+=vec3(1.,.20,.02)*uFe*bo*smoothstep(.46,.74,n2*.55+n4*.45)*(1.1+.5*sin(uT*11.+vB.y*9.));
        /* dentro da boca */float go=smoothstep(.36,.16,abs(vB.x))*smoothstep(9.3,8.6,vB.z)*smoothstep(7.2,7.6,vB.z)*smoothstep(.22,.05,abs(vB.y-6.33));cc=mix(cc,mix(vec3(.055,.008,.010),vec3(.17,.022,.020),n4),go*.9);gEm+=vec3(1.,.28,.04)*uBr*go*(.25+1.1*smoothstep(8.5,7.4,vB.z));}`;
    const chifre=`{float an=mn(vec3(vC.w*44.,1.,2.)),r=mn(vB*vec3(30.,30.,30.)),ra=smoothstep(.035,.005,abs(mn(vB*vec3(9.,2.6,9.)+3.)-.5));cc=mix(vec3(.018,.014,.012),vec3(.115,.082,.056),smoothstep(.1,1.,vC.w)*.55+an*.35+r*.15)*vC.x;float sg=smoothstep(7.35,7.05,vB.y)*smoothstep(7.35,7.75,vB.z)*smoothstep(6.6,6.9,vB.y);cc=mix(cc,vec3(.085,.006,.007),sg*.85);cc=mix(cc,mix(vec3(.055,.008,.008),vec3(.230,.020,.013),smoothstep(.1,.9,vC.w)*.7+an*.3),clamp(vC.z,0.,1.)*.9);gRu=mix(.52,.30,smoothstep(.5,1.,vC.w));gRu=mix(gRu,.2,sg);float rg=fract(vC.w*22.);cc*=mix(.35,1.1,smoothstep(.0,.22,rg));gH+=.007*smoothstep(0.,.2,rg)*(1.-rg);gH+=.006*an+.0025*r;}`;
    const dente=`{float es=mn(vB*vec3(40.,14.,40.));cc=mix(vec3(.22,.13,.055),vec3(.50,.42,.27),smoothstep(.1,.9,vC.w)*.7+es*.3)*vC.x;cc=mix(cc,vec3(.09,.010,.010),smoothstep(.30,.0,vC.w)*.8);gRu=.24;gH+=.0008*es;}`;
    const asa=`{float be=vC.z,un=vC.w,fu=mn(vB*vec3(1.05,1.05,1.05)+9.)*.62+mn(vB*4.1)*.38;
        /* beira rasgada e furos de brasa antiga */float cor=be+.10*(mn(vB*2.6)-.5)+.05*(mn(vB*9.)-.5);if(cor>.965)discard;/* tiras: a pele rasga ao longo do dedo e fica pendurada */float ti=un*7.+.8*mn(vB*.7),fe=smoothstep(.42,.60,mn(vec3(floor(ti)*3.7,2.,5.)));if(abs(fract(ti)-.5)<.24*fe*smoothstep(.60,1.,be+.06*mn(vB*5.)))discard;float bu=fu-.10*smoothstep(.45,1.,be);if(bu<.215)discard;float qb=smoothstep(.285,.215,bu)+smoothstep(.86,.965,cor);
        /* veia corre da mão para a beira e abre em ramos */float q1=abs(fract(un*3.+.55*(mn(vB*.9)-.5)+.5)-.5),q2=abs(fract(un*11.+be*2.4+1.3*(mn(vB*1.7+4.)-.5))-.5),nv=smoothstep(.055,.010,q1)*smoothstep(1.,.5,be),nf=smoothstep(.13,.02,q2)*smoothstep(.12,.4,be),mi=mn(vB*38.);vec3 a=mix(vec3(.105,.010,.008),vec3(.042,.007,.007),n1)*vC.x;cc=a*mix(.7,1.2,mi);cc=mix(cc,vec3(.040,.004,.007),max(nv,nf*.55));/* prega: sombra no fundo, ocre na crista */float pr=1.-abs(fract(un*4.)*2.-1.);cc=mix(cc*.55,cc*1.35+vec3(.014,.004,.002),smoothstep(.15,.9,pr));cc=mix(cc,vec3(.012,.010,.009),clamp(qb,0.,1.)*.9);cc=mix(cc,cc*.45,smoothstep(.5,.75,n2)*.6);
        gRu=mix(.62,.42,mi);gH+=.010*nv+.005*nf+.003*mi+.012*n4;
        vec3 Vv=normalize(vViewPosition),Nv=normalize(vR*nw),Sv=normalize((viewMatrix*vec4(uSoD,0.)).xyz);float tr=clamp(-dot(Nv,Sv)*sign(dot(Nv,Vv)),0.,1.);vec3 lz=mix(vec3(.36,.095,.040),vec3(.10,.008,.010),max(nv,nf*.6))*(1.-clamp(qb,0.,1.));gEm+=lz*uSoC*tr*.11*(.6+.8*mi);}`;
    /* 16 x 16 placas em 512 px, emenda nas bordas */
    const placas=()=>{const n=512,c=16,h=(x,y,q)=>{x=(x+c)%c;y=(y+c)%c;const v=Math.sin(x*127.1+y*311.7+q*74.7)*43758.5;return v-Math.floor(v);},d=new Uint8Array(n*n*4);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const X=i/n*c,Y=j/n*c,x=X|0,y=Y|0;let a=9,b=9,id=0;for(let u=-1;u<2;u++)for(let v=-1;v<2;v++){const p=x+u,q=y+v,D=Math.hypot(p+h(p,q,1)*.86-X,q+h(p,q,2)*.86-Y);if(D<a){b=a;a=D;id=h(p,q,3);}else if(D<b)b=D;}d.set([Math.min(255,(b-a)*255),Math.min(255,a*255),id*255,255],(j*n+i)*4);}
      const t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t;};
    const TOPO=`uniform float uBo,uFe,uBr,uTc;uniform vec3 uSoD,uSoC;
    uniform sampler2D tEs;
    /* escama: distância ao sulco, ao centro, e um número por placa. Vem de uma imagem que se repete, gerada uma vez: barata o bastante para o jogo */
    vec3 esq(vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(12.));w/=w.x+w.y+w.z;p/=16.;return texture2D(tEs,p.zy).xyz*w.x+texture2D(tEs,p.xz+.37).xyz*w.y+texture2D(tEs,p.xy+.71).xyz*w.z;}`;
    const incha=m=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);Object.assign(s.uniforms,CV);
      s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
    uniform float uBo,uTc;
    /* raio para fora do eixo da garganta e quanto a pele estica ali */
    vec3 bolR(vec3 p,out float t,out vec3 ax){vec2 a=vec2(4.45,4.75),d=vec2(1.32,1.60),q=p.yz-a;t=dot(q,d)/dot(d,d);ax=vec3(0.,a+d*t);return normalize(p-ax+vec3(0.,-.077,.064));}
    float bolP(float t){return smoothstep(-.14,.24,t)*smoothstep(1.10,.80,t);}
    float bolK(float w){return smoothstep(.04,.80,1.-w);}`)
      /* só empurra para fora do eixo, nunca ao longo dele: a pele não dobra sobre si mesma */
      .replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n{float t;vec3 ax,r=bolR(position,t,ax);float k=bolK(aC.w)*bolP(t)*uBo;objectNormal=normalize(mix(objectNormal,normalize(r+vec3(0.,.64,.77)*(t-.46)*1.5),k*.9));}')
      .replace('#include <begin_vertex>','#include <begin_vertex>\n{float t;vec3 ax,r=bolR(position,t,ax);float k=bolK(aC.w)*bolP(t),L=dot(position-ax,r),R=.58+.50*pow(max(0.,sin(3.1416*pow(clamp((t+.16)/1.28,0.,1.),1.25))),.55)+.05*sin(t*17.+position.x*3.)+.018*sin(uTc*7.+t*5.)*uBo;transformed+=r*(max(R,L)-L)*k*uBo;transformed-=normal*bolK(aC.w)*.05*(1.-uBo);}');};const k=m.customProgramCacheKey();m.customProgramCacheKey=()=>k+'bolsa4';return m;};
    const materias=(TX)=>{CV.tEs.value=CV.tEs.value||placas();const tx={c:TX['couro-c'],n:TX['couro-n'],ganho:1,sat:0},mt=(n,o)=>material('carmesim-'+n,{...tx,...o}),J=(m,c)=>junta(m,c,{topo:TOPO,uni:CV});
      const M={escama:incha(J(mt('escama',{e:1.3,rel:.55}),escama)),chifre:J(mt('chifre',{e:.6,rel:.35}),chifre),dente:J(mt('dente',{e:.4,rel:.1}),dente),asa:J(mt('asa',{e:1.7,rel:.6}),asa)};M.asa.side=THREE.DoubleSide;M.escama.envMapIntensity=.9;
      M.olho=J(mt('olho',{e:.2,rel:.0}),`{vec3 c=vec3(sign(vB.x)*.485,6.755,7.745),d=(vB-c)/.098;float r=length(d.yz),fd=smoothstep(.10,.05,abs(d.z))*smoothstep(.80,.62,abs(d.y)),ir=mn(vec3(atan(d.y,d.z)*7.,r*3.,1.));cc=mix(vec3(.62,.25,.022),vec3(.22,.030,.008),smoothstep(.25,.95,r)*.8+.3*ir);cc=mix(cc,vec3(.003),fd);cc=mix(cc,vec3(.05,.006,.006),smoothstep(.86,1.,r));gRu=.13;gEm+=cc*vec3(.9,.5,.2)*.30*(1.-fd);}`);return M;};
    return{materias,CV};})();
  const S2=(()=>{
    const PI=Math.PI,H=Math.hypot,{abs,max,min,sin,cos}=Math;
    const lados=(o,L)=>{for(const[s,n]of[[1,'E'],[-1,'D']])for(const[k,p,x,y,z]of L)o[k+n]=[/^(peito|bacia)$/.test(p)?p:p+n,[s*x,y,z]];return o;};
    const PUNHO=[7.1,5.3,2.0],DEDO=[[[12.2,5.38,2.15],[17.0,5.25,.10]],[[11.4,5.32,-1.5],[14.6,5.15,-5.8]],[[9.2,5.28,-3.0],[10.6,5.05,-8.3]],[[6.8,5.20,-3.1],[6.1,4.90,-8.4]]];
    const OSSOS=lados({bacia:[null,[0,3.55,-1.6]],peito:['bacia',[0,3.75,.2]],n1:['peito',[0,4.25,2.6]],n2:['n1',[0,4.85,3.9]],n3:['n2',[0,5.55,4.95]],n4:['n3',[0,6.25,5.85]],cabeca:['n4',[0,6.75,6.85]],queixo:['cabeca',[0,6.36,7.10]],
      r1:['bacia',[0,3.50,-3.4]],r2:['r1',[0,3.30,-5.0]],r3:['r2',[0,3.05,-6.7]],r4:['r3',[0,2.80,-8.4]],r5:['r4',[0,2.60,-10.1]],r6:['r5',[0,2.45,-11.8]],r7:['r6',[0,2.35,-13.5]]},
      [['coxa','bacia',1.05,3.35,-1.9],['canela','coxa',1.60,2.05,-.75],['pe','canela',1.55,1.05,-2.25],['pata','pe',1.55,.24,-1.55],
       ['braco','peito',1.25,4.10,1.7],['ante','braco',3.90,5.00,.5],['punho','ante',...PUNHO],...[0,1,2,3].flatMap(i=>[['f'+i,'punho',...PUNHO],['g'+i,'f'+i,...DEDO[i][0]]])]);
    
    /* ===== pose ===== graus. r = deslocamento da bacia; b bacia, t peito, n pescoço (por junta), c cabeça, q boca, cd = cauda por junta, cw = 7 desvios de lado;
       P[E|D] = {p desvio da pata, a calcanhar, g para fora}; W[E|D] = {m 1 apoia no chão, 0 voa; p punho no chão; el sobe a asa, fx dobra a ponta, sw varre para trás, tw torce, ab 1 aberta 0 dobrada} */
    const GR=PI/180,E3=a=>eul(a[0]*GR,a[1]*GR,a[2]*GR);
    /* dedo dobrado: para trás e para cima, membrana de pé ao lado do corpo */
    const dobra=(s,i,e)=>{const nr=V(0,1,0),O=V(s*PUNHO[0],PUNHO[1],PUNHO[2]),A=V(s*DEDO[i][0][0],DEDO[i][0][1],DEDO[i][0][2]),B=V(s*DEDO[i][1][0],DEDO[i][1][1],DEDO[i][1][2]),nn=V(s,.25,.1);return[leva(A.clone().sub(O),nr,V(s*(.16+.17*i+e*1.2),.66-.15*i+e*.5,-1),nn),leva(B.sub(A),nr,V(s*(-.03+.02*i+e),.10-.10*i+e*.5,-1),nn)];};
    const BEICO=[['cabeca',-.40,3.2],['queixo',-.45,2.9],['queixo',-.62,1.2]],PV=V(0,0,0);
    const poseK=(C,p)=>{C.zera();const Rp=n=>V(...C.def[n][1]);C.raiz=V(...p.r).add(Rp('bacia'));const q=E3(p.b);C.gira('bacia',q.clone());const B=q.clone();q.multiply(E3(p.t));C.gira('peito',q.clone());const T=q.clone();
      let k=T.clone();['n1','n2','n3','n4'].forEach((n,i)=>{k=k.clone().multiply(E3([p.n[0]*[1,1,.9,.8][i]+(p.ns||0)*[1,.4,-.5,-.9][i],p.n[1],p.n[2]]));C.gira(n,k);});k=k.clone().multiply(E3(p.c));C.gira('cabeca',k);C.gira('queixo',k.clone().multiply(E3([p.q,0,0])));
      let r=B.clone();for(let i=0;i<7;i++){r=r.clone().multiply(E3([p.cd[0],p.cd[1]+p.cw[i],0]));C.gira('r'+(i+1),r);}
      let folga=0;for(const[s,n]of[[1,'E'],[-1,'D']]){const f=p.P[n],pt=Rp('pata'+n).add(V(s*f.p[0],f.p[1],f.p[2])),v=Rp('pe'+n).sub(Rp('pata'+n)),qa=eul(f.a*GR,s*f.g*GR,0);C.polos['coxa'+n]=V(0,0,1);const ik=doisOssos(C,'coxa'+n,'canela'+n,'pe'+n,pt.add(v.applyQuaternion(qa)),V(s*.18,.1,1));C.gira('pe'+n,qa);C.gira('pata'+n,eul(0,s*f.g*GR,0));const so=ss(0,16,abs(f.solta));if(so<.01)folga=max(folga,ik.folga);
        else{const o=B.clone().multiply(eul(f.solta*GR,0,0)),o2=o.clone().multiply(eul(f.solta*.5*GR,0,0)),L={coxa:o,canela:o2,pe:o2.clone().multiply(eul(f.solta*.4*GR,0,0)),pata:o2.clone().multiply(eul(f.solta*.8*GR,0,0))};for(const b in L)C.gira(b+n,C.rot[b+n].clone().slerp(L[b],so));}
        const w=p.W[n],Y=eul(0,2*Math.atan2(T.y,T.w),0),ar={},ch={};
        /* voando */{const Q=(e,sw)=>T.clone().multiply(eul(w.tw*GR,-s*sw*GR,s*e*GR,'ZYX')),a=1-w.ab;ar.braco=Q(w.el,w.sw+a*-26);ar.ante=Q(w.el+w.fx,w.sw+a*62);ar.punho=Q(w.el+w.fx*1.5,w.sw+a*50);for(let i=0;i<4;i++){ar['f'+i]=Q(w.el+w.fx*2,w.sw);ar['g'+i]=Q(w.el+w.fx*2.9,w.sw);if(a>.001){const[x,y]=dobra(s,i,0);ar['f'+i].slerp(T.clone().multiply(x),a);ar['g'+i].slerp(T.clone().multiply(y),a);}}}
        if(w.m>.001){/* no chão: apoia no punho, dedos dobrados para trás e para cima */const al=V(s*w.p[0],w.p[1],w.p[2]);C.polos['braco'+n]=V(0,.12,-1);const o=doisOssos(C,'braco'+n,'ante'+n,'punho'+n,al,V(s*.62,.55,-.95));if(w.m>.99)folga=max(folga,o.folga);ch.braco=C.rot['braco'+n];ch.ante=C.rot['ante'+n];ch.punho=eul((w.pg??26)*GR,s*8*GR,0);
          for(let i=0;i<4;i++){const[x,y]=dobra(s,i,w.ex||0);ch['f'+i]=Y.clone().multiply(x);ch['g'+i]=Y.clone().multiply(y);}}
        for(const b in ar)C.gira(b+n,w.m>.999?ch[b]:w.m<.001?ar[b]:ar[b].slerp(ch[b],w.m));}
      C.aplica();
      /* o focinho comprido deita no chão em vez de entrar nele: a cabeça levanta só o que falta */for(let v=0,an=0;v<4;v++){let y=9;for(const[b,z,o]of BEICO){const h=PV.set(0,z,o).applyQuaternion(C.rot[b]).add(C.pos[b]).y+(p.y||0);if(h<y)y=h;}if(y>.0)break;an+=min(28,(.05-y)/3.1/GR);const q=k.clone().multiply(E3([-min(an,80),0,0]));C.gira('cabeca',q);C.gira('queixo',q.clone().multiply(E3([p.q*(1-ss(0,60,an)*.55),0,0])));C.aplica();}
      return folga;};
    return{OSSOS,poseK};})();
  const S3=(()=>{
    /* Movimentos do Carmesim. Metros, segundos, graus. f(t) devolve a pose inteira.
       É pesado: nada nele parte de uma vez. O golpe é lento de armar e larga o corpo exposto depois. bo = bolsa cheia (0 a 1), br = óleo aceso, fe = bolsa furada. */
    const {sin,cos,min,max,abs,PI}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},frac=x=>x-Math.floor(x),gau=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
    const li=(a,b,k)=>{if(typeof a==='number')return mix(a,b,k);if(Array.isArray(a))return a.map((v,i)=>li(v,b[i],k));const o={};for(const n in a)o[n]=li(a[n],b[n],k);return o;};
    const PA={p:[0,0,0],a:0,g:0,solta:0},WG={m:1,p:[3.55,.42,3.3],pg:26,ex:0,el:14,fx:6,sw:0,tw:0,ab:0},Z7=[0,0,0,0,0,0,0];
    const mk=(o={})=>{const{P={},W={},...r}=o;return{r:[0,-1.0,0],b:[1,0,0],t:[2,0,0],n:[6.4,0,0],ns:-3,c:[-22,0,0],q:3,cd:[.6,0],cw:Z7,bo:0,br:0,fe:0,y:0,...r,P:{E:{...PA,...P.E},D:{...PA,...P.D}},W:{E:{...WG,...W.t,...W.E},D:{...WG,...W.t,...W.D}}};};
    const JE={s:k=>k*k*(3-2*k),q:k=>k*k*(1.6-.6*k),b:k=>1-(1-k)**3,l:k=>k},chave=K=>t=>{let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;if(i===K.length-1)return li(K[i][1],K[i][1],0);const[a,A]=K[i],[b,B,j]=K[i+1];return li(A,B,JE[j||'s'](clamp((t-a)/(b-a),0,1)));};
    /* cauda que atrasa o corpo */const onda=(o,t,am,v=1)=>{o.cw=o.cw.map((x,i)=>x+am*(.4+i*.16)*sin(t*v-i*.62));return o;};
    const G0=mk();
    /* peso: o corpo afunda quando algo bate no chão e volta em duas ondas; a cabeça chega depois do peito */
    const baq=(t,t0,A,w=9,k=3.2)=>t<t0?0:-A*Math.exp(-k*(t-t0))*sin(w*(t-t0));
    const atras=(f,dur=0,a=.16,m=.75)=>t=>{const o=f(t),g=f(dur?((t-a)%dur+dur)%dur:max(0,t-a));o.c=li(o.c,g.c,m);o.n=li(o.n,g.n,m*.6);return o;};
    const vigia=t=>{const re=sin(t*2*PI/4),o=mk({r:[.05*sin(t*2*PI/8),-1.0+.045*re,0],t:[2-.8*re,0,0],n:[6.4+.5*re,4.5*sin(t*2*PI/8),0],c:[-22,9*sin(t*2*PI/8+.5),3*sin(t*2*PI/8)],q:3+2*max(0,re)});o.bo=.10+.05*re;return onda(o,t*2*PI/8,3.2,1);};
    /* passo: 4 tempos, 4,6 m por ciclo; a mão da asa planta antes do pé do mesmo lado */
    const AP={T:3.0,S:4.7,DU:.70};
    const anda=t=>{const u=t/AP.T,w=2*PI*u,o=mk(),d=AP.S*AP.DU,pe=f=>{f=frac(f);if(f<AP.DU){const e=f/AP.DU;return{z:d/2-d*e,y:0,a:20*ss(.80,1,e)};}const v=(f-AP.DU)/(1-AP.DU);return{z:mix(-d/2,d/2,v*v*(3-2*v)),y:sin(PI*v)**1.1,a:mix(20,-8,v)*(1-ss(.8,1,v))};};
      for(const[n,fa,fw]of[['E',0,.22],['D',.5,.72]]){const a=pe(u-fa),b=pe(u-fw);o.P[n]={...PA,p:[0,a.y*.55+(a.a>0?a.a*.010:0),a.z+.25],a:a.a};o.W[n]={...WG,p:[WG.p[0]+.25*b.y,WG.p[1]+b.y*.75,WG.p[2]+b.z],pg:26+b.a*1.2};}
      /* cada mão que planta recebe o peito */const q=1-abs(sin((w-1.38)))**.6;o.r=[.24*sin(w+.5),-1.02-.15*q,.05*cos(w*2)];o.b=[1+1.3*sin(w*2),4*sin(w),3.6*sin(w+.4)];o.t=[2+1.6*q,-5*sin(w),-4.4*sin(w+.9)];o.n=[6.2+1.2*cos(w*2),1.4*sin(w+.6),0];o.c=[-21-3*cos(w*2-.6),0,2*sin(w)];return onda(o,w,5.5,1);};
    /* bote: o pescoço arma em S por 0,95 s, a boca desce até o chão à frente */
    const M1=mk({r:[0,-.05,-.55],b:[-9,0,0],t:[-7,0,0],n:[-15,0,0],ns:-16,c:[34,0,0],q:20,W:{t:{p:[3.35,.42,2.9]}}}),M2=mk({r:[0,-.75,.55],b:[8,0,0],t:[9,0,0],n:[9.4,0,0],ns:4,c:[-24,0,0],q:44,W:{t:{p:[3.35,.42,3.1]}}}),M3=mk({...M2,W:{t:{p:[3.35,.42,3.1]}},n:[9.2,0,0],c:[-24,0,0],q:3});
    const morde=t=>{const o=chave([[0,G0],[.80,M1],[1.0,M1],[1.58,M2,'q'],[1.72,M3,'l'],[2.45,M3],[3.8,G0]])(t),k=ss(.5,.75,t)*(1-ss(1.0,1.06,t)),s=ss(1.74,1.86,t)*(1-ss(2.2,2.45,t));o.r[1]+=baq(t,1.58,.30);o.t[0]-=8*baq(t,1.58,.30);o.c[2]+=16*s*sin((t-1.74)*11);o.n[1]+=2.5*s*sin((t-1.74)*11+.6);o.q+=2*k*sin(t*40);return onda(o,t*2,4);};
    /* pancada de asa: 1,10 s; ergue o punho esquerdo acima do ombro e larga o peso */
    const A1=mk({r:[-.35,.05,-.25],b:[-6,-7,-6],t:[-6,-6,-9],n:[-5,6,0],c:[10,6,0],q:16,W:{E:{m:.0,el:34,fx:16,sw:10,ab:.55},D:{p:[2.9,.42,2.7]}}}),A2=mk({r:[.25,-.45,.55],b:[4,7,6],t:[6,8,8],n:[5,3,0],c:[-2,3,0],q:26,W:{E:{p:[3.1,.42,5.6],pg:30,ex:.12},D:{p:[2.9,.42,2.5]}}});
    const pancada=t=>{const o=chave([[0,G0],[.95,A1],[1.25,A1],[1.80,A2,'q'],[2.7,A2],[4.0,G0]])(t);o.r[1]+=baq(t,1.80,.38);o.t[0]-=9*baq(t,1.80,.38);o.W.E.el+=2*ss(.95,1.1,t)*(1-ss(1.25,1.32,t))*sin(t*26);return onda(o,t*2,5);};
    /* cauda: 1,15 s; vira o quadril e varre por trás. Quem fica colado na perna escapa */
    const C1=mk({r:[.35,-.35,0],b:[0,-16,3],t:[-3,-12,0],n:[-2,-12,0],c:[7,-10,0],q:8,cd:[1.6,14]}),C2=mk({r:[-.30,-.45,.1],b:[2,20,-3],t:[-3,12,0],n:[-2,14,0],c:[8,12,0],q:18,cd:[1.9,-19]});
    const cauda=t=>{const o=chave([[0,G0],[.95,C1],[1.30,C1],[1.95,C2,'s'],[2.45,C2],[3.6,G0]])(t),k=(t-1.30)/.65;if(k>0&&k<1.6)o.cw=o.cw.map((x,i)=>x+26*(i/6)*sin(clamp(k-.10*i,0,1)*PI));return o;};
    /* sopro: 1,70 s de bolsa inchando, pescoço alto; 2,4 s de jato varrendo da direita dele para a esquerda; depois, vazio e lento */
    const S1=mk({r:[0,.05,-.45],b:[-9,0,0],t:[-7,0,0],n:[-11,0,0],ns:-6,c:[26,0,0],q:2,bo:1,W:{t:{p:[3.5,.42,2.8],ex:.18}}}),S2=mk({r:[0,-.35,.20],b:[0,0,0],t:[0,-6,0],n:[2.2,-8,0],ns:2,c:[2,-8,0],q:36,bo:.92,br:1,W:{t:{p:[3.6,.42,3.3],ex:.10}}}),S3=mk({...S2,W:{t:{p:[3.6,.42,3.3],ex:.10}},t:[0,6,0],n:[2.2,8,0],c:[2,8,0],q:34,bo:.10,br:.8}),S4=mk({r:[0,-.55,0],b:[2,0,0],t:[4,0,0],n:[9,0,0],c:[2,0,0],q:15,bo:0});
    const sopro=t=>{const o=chave([[0,G0],[1.35,S1],[1.70,S1],[2.12,S2,'s'],[4.40,S3,'l'],[5.1,S4],[6.5,S4],[7.5,G0]])(t),k=ss(2.0,2.15,t)*(1-ss(4.35,4.5,t)),h=ss(.5,1.3,t)*(1-ss(1.7,1.8,t));/* enche em três goladas, cada uma sobe pela garganta */if(t<1.7){o.bo=.34*ss(.15,.45,t)+.33*ss(.60,.90,t)+.33*ss(1.05,1.38,t);for(const g of[.45,.90,1.38])o.n[0]+=-90*baq(t,g-.22,.03,11,5);}else if(k>0)o.bo*=1+.05*sin(t*19);
      /* o jato empurra o corpo para trás */o.r[2]-=.35*k;o.t[0]-=2.5*k;o.c[0]+=1.2*k*sin(t*31);o.n[0]+=.4*k*sin(t*23);o.q+=2*k*sin(t*37);o.c[2]+=1.5*h*sin(t*24);const c=ss(5.1,5.4,t)*(1-ss(6.4,6.8,t));o.t[0]+=2.2*c*sin(t*5.2);o.q+=5*c*sin(t*5.2);return onda(o,t*1.6,3);};
    /* bolsa furada: o óleo acende dentro. 1,5 vez o dano enquanto dura */
    const E1=mk({r:[-.2,-.30,-.5],b:[-6,6,5],t:[-5,8,6],n:[-13,9,0],ns:-8,c:[-22,12,14],q:46,bo:.6,br:1,fe:1,W:{E:{p:[3.7,.42,2.5]},D:{p:[3.0,.42,2.3]}}}),E2=mk({r:[.25,-1.15,.2],b:[7,-4,-5],t:[9,-6,-4],n:[10.5,-7,0],c:[-10,-6,-10],q:38,bo:.12,br:.5,fe:1,W:{t:{p:[3.7,.42,3.0]}}});
    const engasga=t=>{const o=chave([[0,S1],[.42,E1,'b'],[1.6,E1],[2.3,E2],[4.0,mk({...E2,W:{t:{p:[3.7,.42,3.0]}},br:0,fe:.5,q:20})],[5.0,G0]])(t),k=ss(.15,.3,t)*(1-ss(1.6,2.2,t)),c=ss(2.3,2.5,t)*(1-ss(3.8,4.2,t));o.n[1]+=7*k*sin(t*9);o.c[2]+=14*k*sin(t*9-.7);o.c[1]+=8*k*sin(t*13);o.t[0]+=3*c*sin(t*7);o.q+=8*c*sin(t*7);return onda(o,t*5,10*k+3);};
    /* ===== no ar ===== */
    const SO={solta:72},voa0=(o={})=>mk({r:[0,0,0],b:[4,0,0],t:[2,0,0],n:[5,0,0],ns:3,c:[-8,0,0],q:4,cd:[-.6,0],P:{E:SO,D:SO},...o,W:{t:{m:0,ab:1,...(o.W||{}).t},E:(o.W||{}).E,D:(o.W||{}).D}});
    const plana=t=>{const w=t*2*PI/6;return onda(voa0({r:[0,.12*sin(w),0],b:[4+1.2*sin(w),0,2.5*sin(w)],n:[5,3*sin(w),0],c:[-8,4*sin(w+.4),0],W:{t:{el:7+2*sin(w*2),fx:4+1.5*sin(w*2-.8),tw:-3}}}),w,3);};
    /* batida: 2,6 s. Desce aberta com a ponta ficando para trás, sobe dobrada no punho; o corpo sobe só depois da batida, a cabeça fica quase parada no ar */
    const VT=2.6,VD=.45;const bate=t=>{const u=frac(t/VT),d=u<VD,x=d?u/VD:(u-VD)/(1-VD),f=d?cos(PI*x):-cos(PI*x),v=sin(PI*x),h=-cos(2*PI*(u-.10));return onda(voa0({r:[0,.75*h,.12*v*(d?1:-1)],b:[4-3*h,0,0],t:[2+2.2*f,0,0],n:[5+2.2*h,0,0],ns:3+1.5*h,c:[-8+.8*h-2.2*f,0,0],q:4+3*(d?v:0),P:{E:{solta:70+7*sin(2*PI*(u-.3))},D:{solta:70+7*sin(2*PI*(u-.36))}},W:{t:{el:5+35*f,fx:d?3+17*v:3-21*v,sw:d?-7+4*v:-7+15*v,tw:d?9*v:-13*v,ab:d?1:1-.44*v}}}),t*2*PI/VT-.8,3.6);};
    const B0=()=>({...bate(0),y:7});
    /* decola: agacha, ergue-se nas pernas com a asa no alto, e só a batida tira o peso do chão */
    const DA=mk({r:[0,-1.25,-.45],b:[6,0,0],t:[5,0,0],n:[-7,0,0],c:[13,0,0],q:8,W:{t:{p:[3.8,.42,2.8]}}}),DW=mk({r:[0,.05,-.55],b:[-24,0,0],t:[-9,0,0],n:[4,0,0],c:[15,0,0],q:20,cd:[2.4,0],W:{t:{m:0,el:48,fx:4,tw:-4,ab:1}}}),
     DL=mk({r:[0,-.85,-.45],b:[-14,0,0],t:[-6,0,0],n:[0,0,0],c:[12,0,0],q:14,cd:[1.6,0],W:{t:{m:0,el:52,fx:14,ab:1}}}),
     DC=voa0({r:[0,.3,.3],b:[-21,0,0],t:[-5,0,0],n:[6,0,0],c:[6,0,0],q:18,y:2.6,P:{E:{solta:30},D:{solta:36}},W:{t:{el:-32,fx:12,tw:8,ab:1}}}),DU=voa0({r:[0,.2,.3],b:[-15,0,0],t:[-3,0,0],n:[6,0,0],c:[2,0,0],q:10,y:4.0,P:{E:{solta:58},D:{solta:62}},W:{t:{el:36,fx:-10,sw:6,tw:-10,ab:.68}}}),DD=voa0({r:[0,.4,.2],b:[-8,0,0],n:[6,0,0],c:[-3,0,0],q:10,y:6.0,W:{t:{el:-29,fx:9,tw:6,ab:1}}});
    const decola=t=>onda(chave([[0,G0],[.90,DA],[1.20,DA],[1.85,DW],[2.15,DL],[2.75,DC,'s'],[3.55,DU],[4.25,DD],[5.2,B0()]])(t),t*2.2,4);
    /* pousa: freia de pé no ar, uma batida curta, as pernas tocam primeiro e o resto cai em cima dos punhos */
    const PB=voa0({r:[0,.6,-.6],b:[-25,0,0],t:[-7,0,0],n:[6,0,0],c:[14,0,0],q:16,y:5.0,P:{E:{solta:8},D:{solta:14}},W:{t:{el:42,fx:6,sw:-10,tw:-8,ab:1}}}),PC=voa0({r:[0,.4,-.6],b:[-27,0,0],t:[-6,0,0],n:[7,0,0],c:[15,0,0],q:22,y:2.6,P:{E:{solta:-18},D:{solta:-12}},W:{t:{el:-22,fx:14,sw:-14,tw:10,ab:1}}}),PU=voa0({r:[0,.2,-.6],b:[-25,0,0],t:[-6,0,0],n:[6,0,0],c:[13,0,0],q:18,y:.55,P:{E:{solta:-20},D:{solta:-18}},W:{t:{el:30,fx:-6,sw:-6,ab:.86}}}),
     PT=mk({r:[0,-.75,-.45],b:[-17,0,0],t:[-4,0,0],n:[2,0,0],c:[8,0,0],q:18,cd:[2.2,0],W:{t:{m:0,el:20,fx:8,sw:-6,ab:.8}}}),PD=mk({r:[0,-1.15,.25],b:[7,0,0],t:[8,0,0],n:[7,0,0],c:[-4,0,0],q:26,W:{t:{p:[3.9,.42,3.4],ex:.35}}});
    const pousa=atras(t=>{const o=chave([[0,B0()],[.95,PB],[1.65,PC],[2.40,PU],[2.75,PT,'l'],[3.40,PD,'q'],[4.0,PD],[5.6,G0]])(t);o.r[1]+=baq(t,2.75,.22)+baq(t,3.40,.34);return onda(o,t*2.4,5);});
    const dano=atras(t=>{const o=chave([[0,G0],[.34,mk({r:[-.15,-.25,-.3],b:[-5,-4,4],t:[-4,-7,5],n:[-7,-9,0],c:[-6,-9,10],q:32}),'b'],[.60,mk({r:[-.1,-.25,-.2],n:[-4,-6,0],c:[0,-5,5],q:24})],[1.4,G0]])(t);return onda(o,t*6*ss(0,.3,t),5*(1-ss(.4,1.4,t)));});
    /* morte: a coroa pesa. Ajoelha, tenta erguer a cabeça duas vezes; na segunda ela vence e crava no chão */
    const Q1=mk({r:[0,-1.25,.2],b:[7,0,-4],t:[8,0,-3],n:[3,0,0],c:[4,0,8],q:22,W:{E:{p:[4.1,.42,3.0]},D:{p:[3.6,.42,2.4]}}}),Q2=mk({r:[.05,-1.75,.3],b:[7,0,-6],t:[9,0,-6],n:[-8,4,0],c:[14,4,0],q:30,W:{E:{p:[4.5,.42,2.7]},D:{p:[4.0,.42,2.0]}}}),Q3=mk({r:[.10,-2.12,.35],b:[3,0,-9],t:[6,0,-8],n:[10,2,0],c:[-10,2,9],q:18,cd:[1.0,3],W:{E:{p:[5.0,.40,2.2],ex:.25},D:{p:[4.6,.40,1.4],ex:.3}}}),Q4=mk({r:[.12,-2.25,.38],b:[2,0,-11],t:[5,0,-9],n:[10.4,3,0],c:[-34,3,15],q:9,cd:[.55,3],W:{E:{p:[5.3,.38,1.9],ex:.45},D:{p:[4.9,.38,1.1],ex:.5}}});
    const morte=T=>{const t=T/1.25,o=chave([[0,G0],[.9,Q1],[1.5,Q1],[2.3,Q2],[2.8,Q2],[3.5,Q3,'q'],[4.3,li(Q3,Q2,.35)],[5.0,Q4,'q'],[6.4,Q4]])(t),k=ss(1.7,2.2,t)*(1-ss(2.8,3.2,t));o.r[1]+=baq(t,.9,.20)+baq(t,3.5,.16)+baq(t,5.0,.12);o.c[2]+=3*k*sin(t*17);o.n[1]+=1.2*k*sin(t*14);return onda(o,min(t,5)*2,6*(1-ss(4,5.4,t)));};
    /* imp: [quando, força, x, z] do peso que bate no chão: pó, tremor e som */
    const MOV={vigia:{n:'Vigia',dur:8,laco:1,f:vigia},anda:{n:'Anda nos punhos',dur:AP.T,laco:1,v:AP.S/AP.T,f:atras(anda,AP.T),imp:[[.02,.35,1.3,.6],[.22*AP.T,.6,3.3,4.6],[.5*AP.T,.35,-1.3,.6],[.72*AP.T,.6,-3.3,4.6]]},morde:{n:'Bote',dur:3.8,f:morde,fases:[1.0,1.72,3.8],alvo:9.6,imp:[[1.60,.8,0,8.8]]},pancada:{n:'Pancada de asa',dur:4.0,f:pancada,fases:[1.25,1.86,4.0],alvo:6.2,ax:3.1,imp:[[1.80,1.5,3.1,5.8]]},cauda:{n:'Cauda',dur:3.6,f:cauda,fases:[1.30,2.02,3.6],imp:[[1.75,.9,0,-10]]},sopro:{n:'Incha e sopra',dur:7.5,f:sopro,fases:[2.05,4.40,7.5],alvo:19},engasga:{n:'Bolsa furada',dur:5,f:engasga},decola:{n:'Decola',dur:5.2,f:decola,ar:1,imp:[[2.45,1.7,3.5,1],[2.5,1.7,-3.5,1],[4.0,.7,0,0]]},bate:{n:'Voa',dur:VT,laco:1,f:bate,ar:1},plana:{n:'Plana',dur:6,laco:1,f:plana,ar:1},pousa:{n:'Pousa',dur:5.6,f:pousa,ar:1,imp:[[1.5,.9,0,0],[2.75,1.1,1.3,.4],[2.77,1.1,-1.3,.4],[3.40,1.4,3.8,3.4],[3.42,1.4,-3.8,3.4]]},dano:{n:'Dano',dur:1.4,f:dano},morte:{n:'Morte',dur:8,f:morte,imp:[[1.12,.8,0,1.5],[4.4,1,0,5],[6.25,1.4,0,8.5]]}};
    return{MOV,li,mk};})();
  const S4=(()=>{
    /* O que sai da boca: óleo. Sai escuro, acende a um metro e pouco do dente, sobe em fumaça preta e fica queimando onde cai.
       Uma malha de pontos só, sem luz própria por partícula: barato. Serve à prévia e ao jogo. */
    const fazFogo=(THREE,{n=420,chao=()=>0}={})=>{
      const g=new THREE.BufferGeometry(),P=new Float32Array(n*3).fill(-999),A=new Float32Array(n*4),q=[];for(let i=0;i<n;i++)q.push({v:0,x:0,y:-999,z:0,a:0,b:0,c:0,t:0,d:1,s:1,k:0,r:0});
      g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aF',new THREE.BufferAttribute(A,4));
      /* ruído pronto numa imagem que se repete: o jato cobre muita tela, e fazer a conta em cada ponto custava caro */const RN=128,rn=new Uint8Array(RN*RN*4),rg=new Float32Array(1024).map(()=>Math.random());for(let y=0;y<RN;y++)for(let x=0;x<RN;x++){const a=x/4,b=y/4,i=a|0,j=b|0,s=t=>t*t*(3-2*t),X=s(a-i),Y=s(b-j),w=(p,q)=>rg[(q%32)*32+p%32],v=(w(i,j)*(1-X)+w(i+1,j)*X)*(1-Y)+(w(i,j+1)*(1-X)+w(i+1,j+1)*X)*Y;rn.fill(v*255,(y*RN+x)*4,(y*RN+x)*4+4);}const tN=new THREE.DataTexture(rn,RN,RN,THREE.RGBAFormat);tN.wrapS=tN.wrapT=THREE.RepeatWrapping;tN.magFilter=tN.minFilter=THREE.LinearFilter;tN.needsUpdate=true;
      const u={tN:{value:tN},uH:{value:720},uL:{value:1},uE:{value:1}},m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:u,
       vertexShader:'attribute vec4 aF;attribute float aG;varying vec4 vF;varying float vG;uniform float uH;void main(){vF=aF;vG=aG;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(380.,aF.y*uH*projectionMatrix[1][1]*.5/max(.3,-m.z));}',
       fragmentShader:`varying vec4 vF;varying float vG;uniform float uL,uE;uniform sampler2D tN;float n(vec2 a){return texture2D(tN,a*.03125).r;}
       void main(){float t=vF.x,k=vF.z;vec2 p=gl_PointCoord*2.-1.;if(dot(p,p)>1.55)discard;float s=sin(vF.w*6.+t*1.4),c=cos(vF.w*6.+t*1.4);vec2 q=mat2(c,-s,s,c)*p;float no=n(q*2.3+vF.w*31.)*.6+n(q*5.1-vF.w*17.+t*2.)*.4,r=length(p);float f=smoothstep(1.,.15,r+(no-.5)*.95);/* some antes de cortar no chão */f*=smoothstep(-.02,.30,vG-(gl_PointCoord.y-.5));if(f<.01)discard;
        /* 0 jato, 1 poça em chama, 2 brasa */vec3 co;float al;
        if(k<.5){float ol=smoothstep(.055,.01,t),fu=smoothstep(.34,.80,t+(no-.5)*.35);float qt=clamp(f*1.25-t*.55,0.,1.);vec3 ch=mix(vec3(.55,.035,.004),mix(vec3(1.35,.26,.022),vec3(2.1,.86,.16),smoothstep(.62,.98,qt)),smoothstep(.12,.6,qt))*uE;co=mix(ch,vec3(.016,.013,.011)*uL,fu);co=mix(co,vec3(.020,.010,.005)*uL,ol);al=f*mix(.62,.34,fu)*mix(1.,.85,ol)*smoothstep(1.,.75,t);float ad=mix(.62,1.,max(fu,ol));gl_FragColor=vec4(co*al,al*ad);}
        else if(k<1.5){vec2 z=vec2(p.x*1.25,p.y);float w=n(vec2(z.x*2.6+vF.w*9.,z.y*1.7+t*9.+vF.w*3.)),la=smoothstep(.62,.0,abs(z.x)+max(0.,-z.y)*.62+(w-.5)*.75-(z.y>0.?.05:.0)),alt=smoothstep(-1.,.8,z.y+(w-.5)*.8);float qt=clamp(la*1.2-(1.-alt)*.55,0.,1.);co=mix(vec3(.70,.06,.006),vec3(2.4,.95,.16),smoothstep(.2,.8,qt))*uE;al=la*smoothstep(0.,.35,qt)*smoothstep(1.,.7,t)*smoothstep(0.,.06,t);gl_FragColor=vec4(co*al*.8,al*.30);}
        else if(k<2.5){al=smoothstep(1.,.2,r)*smoothstep(1.,.5,t);gl_FragColor=vec4(vec3(1.5,.30,.02)*uE*al,al*.85);}
        /* pó que o peso levanta */else{al=f*.55*smoothstep(1.,.15,t)*smoothstep(0.,.05,t);gl_FragColor=vec4(mix(vec3(.20,.17,.135),vec3(.33,.29,.24),no)*uL*al,al);}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
       }`});
      const G=new Float32Array(n).fill(9);g.setAttribute('aG',new THREE.BufferAttribute(G,1));const o=new THREE.Points(g,m);o.frustumCulled=false;o.renderOrder=6;let i=0;const cai=[];
      const novo=(x,y,z,a,b,c,d,s,k)=>{const p=q[i];i=(i+1)%n;p.v=1;p.x=x;p.y=y;p.z=z;p.a=a;p.b=b;p.c=c;p.t=0;p.d=d;p.s=s;p.k=k;p.r=Math.random();return p;};
      return{o,u,novo,cai,limpa(){for(const p of q)p.v=0;},
       /* cospe: boca (x,y,z), direção unitária, quantos por segundo já multiplicados por dt */
       cospe(x,y,z,dx,dy,dz,k){for(let e=0;e<k;e++){const s=22+7*Math.random(),j=()=>(Math.random()-.5)*3.4;const q=.1+Math.random()*.55;novo(x+dx*q,y+dy*q,z+dz*q,dx*s+j(),dy*s+j(),dz*s+j(),1.25+.85*Math.random(),1.10,0);}},
       /* pó em anel: onde o peso cai */
       po(x,z,f){const h=chao(x,z);for(let e=0;e<14*f;e++){const a=Math.random()*6.283,s=(2+4*Math.random())*f;novo(x+Math.cos(a)*.5,h+.25,z+Math.sin(a)*.5,Math.cos(a)*s,.5+1.1*Math.random()*f,Math.sin(a)*s,1.3+1.3*Math.random(),.9+.8*f*Math.random(),3);}},
       passa(dt){const vi=q;let ativo=0;for(let e=0;e<n;e++){const p=vi[e];if(p.v){p.t+=dt/p.d;if(p.t>=1){p.v=0;p.y=-999;}else{ativo++;if(p.k===0){const f=Math.exp(-dt*(.7+p.t*2.4));p.a*=f;p.c*=f;p.b=p.b*f+(p.t<.3?-5.5:4.2)*dt;const h=chao(p.x,p.z);p.x+=p.a*dt;p.y+=p.b*dt;p.z+=p.c*dt;if(p.y<h+.12&&p.t<.75){if(!p.no&&Math.random()<.40){cai.push([p.x,h,p.z]);novo(p.x,h+.38,p.z,0,0,0,2.2+2.6*Math.random(),1.0+.7*Math.random(),1);}p.no=1;p.y=h+.12;p.b=Math.abs(p.b)*.15+.8;p.a*=.72;p.c*=.72;}}else if(p.k===3){const f=Math.exp(-dt*2.2);p.a*=f;p.c*=f;p.b=p.b*f+.10*dt;p.x+=p.a*dt;p.y+=p.b*dt;p.z+=p.c*dt;}else if(p.k===2){p.b+=.6*dt;p.x+=(p.a+Math.sin(p.t*19+p.r*9)*.5)*dt;p.y+=p.b*dt;p.z+=p.c*dt;}}}else p.no=0;
         P[e*3]=p.x;P[e*3+1]=p.v?p.y:-999;P[e*3+2]=p.z;A[e*4]=p.t;A[e*4+1]=p.v?(p.k===0?p.s*(.20+3.3*Math.pow(p.t,.75)):p.k===1?p.s:p.k===3?p.s*(.5+1.9*Math.sqrt(p.t)):.05*p.s):0;G[e]=p.v&&p.k!==1?(p.y-chao(p.x,p.z))/Math.max(.1,A[e*4+1]):9;A[e*4+2]=p.k;A[e*4+3]=p.r;}
         g.attributes.position.needsUpdate=g.attributes.aF.needsUpdate=g.attributes.aG.needsUpdate=true;o.visible=ativo>0;return ativo;}};};
    return{fazFogo};})();
  V8.carmesim={...S1,...S2,...S3,...S4,Corpo,material};
}
