/* ---------- DRAGÃO NEGRO: O CORPO, O MOVIMENTO E O ÁCIDO ----------
   Gerado por ferramentas/negro.py a partir de previas/inimigos/negro. Não editar aqui: mude lá e rode o programa. */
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
    /* Superfícies do Negro: couro de breu molhado, placa de osso preta, ventre de afogado, limo, asa podre. O ácido descora o que toca: queixo, papo e dentes. */
    
    const CV={uAc:{value:0},uTc:{value:0},tEs:{value:null},uSoD:{value:new THREE.Vector3(0,1,0)},uSoC:{value:new THREE.Color(1,1,1)}};
    const escama=`{float fi=mn(vB*23.),mi=mn(vB*75.),yc=vB.z>2.9?1.95+(vB.z-2.9)*.075:(vB.z<-4.?1.72+(vB.z+4.)*.07:1.72),h=vB.y-yc,cab=smoothstep(7.,7.4,vB.z),mb=smoothstep(1.35,1.75,abs(vB.x));
        float dor=mix(smoothstep(-.15,.55,h+.35*(n2-.5)),.65,max(cab,mb)*.8),ve=smoothstep(-.12,-.48,h+.18*(n2-.5))*smoothstep(1.45,.95,abs(vB.x))*(1.-cab);
        /* breu: preto com fundo verde e azul, gasto na aresta */vec3 pl=mix(esq(vB*vec3(1.,1.,.8)*9.,nw),esq(vB*vec3(1.,1.,.85)*26.,nw),max(cab*.9,(1.-dor)*.85));float sul=smoothstep(.0,.12,pl.x),cv=clamp(vC.y,0.,1.);
        cc=mix(mix(vec3(.030,.034,.028),vec3(.052,.050,.036),n2),mix(vec3(.013,.016,.016),vec3(.026,.030,.026),n4),dor);cc*=mix(.75,1.35,pl.z);cc+=vec3(.020,.022,.016)*smoothstep(.8,.1,pl.y)*dor;cc*=mix(1.,mix(.28,1.,sul),1.-ve);
        /* ventre: pele de afogado, mole, com veia; é por onde ele morre */float vei=smoothstep(.050,.0,abs(mn(vB*vec3(5.,8.,5.)+3.)-.5));vec3 vt=mix(vec3(.150,.140,.104),vec3(.290,.255,.190),n2*.5+n4*.5);vt=mix(vt,vec3(.080,.060,.066),vei*.7);vt=mix(vt,vt*vec3(.95,.62,.56),smoothstep(.55,.78,mn(vB*4.+9.))*.6);cc=mix(cc,vt*mix(.7,1.1,fi),ve*.92);
        cc*=mix(.30,1.10,smoothstep(.40,.97,cv));gRu=mix(.34,.20,smoothstep(.4,.7,n1));gRu=mix(gRu,mix(.55,.22,sul),dor*.7);gRu=mix(gRu,.36,ve);gH+=.0022*fi+.0012*mi+(1.-ve)*(.010*sul+.004*smoothstep(.7,.1,pl.y));
        /* lodo que seca em cima e escorre dos lados */float lo=smoothstep(.50,.70,n1*.45+n2*.35+n4*.2+.10*smoothstep(.2,.8,h))*(1.-cab*.6)*(1.-ve);cc=mix(cc,mix(vec3(.046,.040,.026),vec3(.100,.088,.056),n4*.6+fi*.4),lo*.62);gRu=mix(gRu,.80,lo*.7);
        float li=smoothstep(.58,.68,mn(vB*3.7+11.)*.6+mn(vB*38.)*.4)*smoothstep(.15,.6,nw.y);cc=mix(cc,mix(vec3(.026,.038,.010),vec3(.066,.084,.024),fi),li*.85);gRu=mix(gRu,.75,li);
        /* ácido velho: descora em riscos que descem da boca para o papo */float bq=smoothstep(7.6,8.2,vB.z)*smoothstep(2.30,2.05,vB.y),pp=smoothstep(4.2,7.2,vB.z)*smoothstep(-.15,-.45,h);float ris=smoothstep(.46,.66,mn(vB*vec3(15.,1.7,15.)+5.));vec3 ac=mix(vec3(.21,.200,.105),vec3(.38,.35,.215),n4);float qa=clamp(bq*(.25+.75*ris)+pp*ris*.7,0.,1.);cc=mix(cc,ac,qa*.62);gRu=mix(gRu,.62,qa*.5);
        /* ferida dos pontos: carne nova sobre velha, molhada */float vi=smoothstep(.12,.62,ca+.18*(n4-.5));vec3 kr=mix(vec3(.060,.008,.010),vec3(.190,.036,.030),smoothstep(.2,.8,n4*.6+mi*.4));kr=mix(kr,vec3(.30,.27,.12),smoothstep(.60,.75,mn(vB*31.+8.))*.55);cc=mix(cc,kr,vi);gRu=mix(gRu,.13,vi);
        /* ácido fresco na fresta */float fr=uAc*smoothstep(7.8,8.2,vB.z)*smoothstep(2.36,2.20,vB.y)*smoothstep(1.70,1.95,vB.y)*smoothstep(.40,.62,mn(vec3(vB.x*22.,vB.y*2.6+uTc*.55,vB.z*22.)));cc=mix(cc,vec3(.36,.38,.10),fr*.75);gRu=mix(gRu,.10,fr);
        float ag=smoothstep(.34,.16,vB.y+.06*n2);cc*=mix(1.,.55,ag);gRu=mix(gRu,.12,ag);}`;
    const chifre=`{float an=mn(vec3(vC.w*44.,1.,2.)),r=mn(vB*30.),ra=smoothstep(.035,.005,abs(mn(vB*vec3(9.,2.6,9.)+3.)-.5));cc=mix(vec3(.016,.017,.015),vec3(.088,.080,.056),smoothstep(.35,1.,vC.w)*.6+an*.25+r*.15)*vC.x;float rg=fract(vC.w*18.);cc*=mix(.40,1.1,smoothstep(.0,.22,rg));cc*=1.-.5*ra;float li=smoothstep(.60,.70,mn(vB*6.+2.)*.6+mn(vB*41.)*.4)*smoothstep(.1,.6,nw.y);cc=mix(cc,vec3(.045,.058,.018),li*.8);gRu=mix(.46,.26,smoothstep(.4,1.,vC.w));gRu=mix(gRu,.8,li);gH+=.006*smoothstep(0.,.2,rg)*(1.-rg)+.004*an+.002*r-.003*ra;}`;
    const dente=`{float es=mn(vB*vec3(46.,12.,46.)),ra=smoothstep(.030,.005,abs(mn(vB*vec3(26.,5.,26.))-.5));cc=mix(vec3(.13,.095,.036),vec3(.44,.39,.235),smoothstep(.05,.85,vC.w)*.6+es*.4)*vC.x;cc*=1.-.45*ra;cc=mix(cc,vec3(.080,.012,.010),smoothstep(.16,.0,vC.w)*.8);cc=mix(cc,vec3(.33,.35,.11),uAc*smoothstep(.55,.75,es)*.5);gRu=.22;gH+=.0009*es-.0008*ra;}`;
    const asa=`{float be=vC.z,un=vC.w,fu=mn(vB*1.35+9.)*.60+mn(vB*5.1)*.40;float cor=be+.12*(mn(vB*2.6)-.5)+.06*(mn(vB*9.)-.5);if(cor>.955)discard;float ti=un*6.+.8*mn(vB*.7),fe=smoothstep(.40,.60,mn(vec3(floor(ti)*3.7,2.,5.)));if(abs(fract(ti)-.5)<.22*fe*smoothstep(.55,1.,be+.06*mn(vB*5.)))discard;/* podre: furo de borda mole */float bu=fu-.12*smoothstep(.40,1.,be);if(bu<.235)discard;float qb=smoothstep(.30,.235,bu)+smoothstep(.85,.955,cor);
        float q1=abs(fract(un*3.+.55*(mn(vB*.9)-.5)+.5)-.5),q2=abs(fract(un*11.+be*2.4+1.3*(mn(vB*1.7+4.)-.5))-.5),nv=smoothstep(.055,.010,q1)*smoothstep(1.,.5,be),nf=smoothstep(.13,.02,q2)*smoothstep(.12,.4,be),mi=mn(vB*38.);cc=mix(vec3(.044,.046,.030),vec3(.018,.022,.018),n1)*mix(.7,1.25,mi);cc=mix(cc,vec3(.030,.016,.016),max(nv,nf*.5));cc=mix(cc,vec3(.105,.098,.055),clamp(qb,0.,1.)*.55);cc=mix(cc,vec3(.050,.064,.020),smoothstep(.56,.70,n2*.6+mi*.4)*.55);
        gRu=mix(.42,.26,mi);gH+=.010*nv+.005*nf+.003*mi+.010*n4;
        vec3 Vv=normalize(vViewPosition),Nv=normalize(vR*nw),Sv=normalize((viewMatrix*vec4(uSoD,0.)).xyz);float tr=clamp(-dot(Nv,Sv)*sign(dot(Nv,Vv)),0.,1.);gEm+=mix(vec3(.17,.150,.055),vec3(.055,.020,.014),max(nv,nf*.6))*(1.-clamp(qb,0.,1.)*.5)*uSoC*tr*.10*(.6+.8*mi);}`;
    const limo=`{float f=mn(vB*vec3(60.,6.,60.));cc=mix(vec3(.020,.028,.010),vec3(.075,.090,.030),f)*mix(1.15,.55,vC.z);if(vC.z>.55&&mn(vB*vec3(30.,9.,30.))<.38)discard;gRu=.42;gH+=.001*f;}`;
    const placas=()=>{const n=512,c=16,h=(x,y,q)=>{x=(x+c)%c;y=(y+c)%c;const v=Math.sin(x*127.1+y*311.7+q*74.7)*43758.5;return v-Math.floor(v);},d=new Uint8Array(n*n*4);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const X=i/n*c,Y=j/n*c,x=X|0,y=Y|0;let a=9,b=9,id=0;for(let u=-1;u<2;u++)for(let v=-1;v<2;v++){const p=x+u,q=y+v,D=Math.hypot(p+h(p,q,1)*.86-X,q+h(p,q,2)*.86-Y);if(D<a){b=a;a=D;id=h(p,q,3);}else if(D<b)b=D;}d.set([Math.min(255,(b-a)*255),Math.min(255,a*255),id*255,255],(j*n+i)*4);}
      const t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t;};
    const TOPO=`uniform float uAc,uTc;uniform vec3 uSoD,uSoC;uniform sampler2D tEs;
    vec3 esq(vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(12.));w/=w.x+w.y+w.z;p/=16.;return texture2D(tEs,p.zy).xyz*w.x+texture2D(tEs,p.xz+.37).xyz*w.y+texture2D(tEs,p.xy+.71).xyz*w.z;}`;
    const materias=(TX)=>{CV.tEs.value=CV.tEs.value||placas();const tx={c:TX['couro-c'],n:TX['couro-n'],ganho:1,sat:0},mt=(n,o)=>material('negro-'+n,{...tx,...o}),J=(m,c)=>junta(m,c,{topo:TOPO,uni:CV});
      const M={escama:J(mt('escama',{e:1.1,rel:.55}),escama),chifre:J(mt('chifre',{e:.6,rel:.35}),chifre),dente:J(mt('dente',{e:.3,rel:.1}),dente),asa:J(mt('asa',{e:1.5,rel:.6}),asa),limo:J(mt('limo',{e:.3,rel:.3}),limo)};M.asa.side=M.limo.side=THREE.DoubleSide;M.escama.envMapIntensity=1.05;
      /* olho leitoso, pupila deitada: vê vulto */M.olho=J(mt('olho',{e:.2,rel:0}),`{vec3 c=vec3(sign(vB.x)*.425,2.532,8.17),d=(vB-c)/.072;float r=length(d.yz),fd=smoothstep(.13,.06,abs(d.y+.05))*smoothstep(.74,.5,abs(d.z));cc=mix(vec3(.40,.39,.27),vec3(.17,.15,.07),smoothstep(.3,.95,r)*.8+.3*mn(vec3(atan(d.y,d.z)*7.,r*3.,1.)));cc=mix(cc,vec3(.012,.012,.010),fd*.85);cc=mix(cc,vec3(.05,.01,.01),smoothstep(.86,1.,r));gRu=.10;}`);return M;};
    return{materias,CV};})();
  const S2=(()=>{
    const PI=Math.PI,H=Math.hypot,{abs,max,min,sin,cos}=Math;
    const A0=[.78,2.45,1.5],A1=[3.0,2.95,.35],A2=[5.6,3.15,1.35],DEDO=[[[9.0,3.15,.95],[12.0,3.0,-.95]],[[8.1,3.1,-1.2],[10.1,2.95,-3.7]],[[6.5,3.05,-2.0],[7.2,2.9,-4.8]]];
    const T=[[1.72,-4.0,.98],[1.62,-5.4,.80],[1.50,-6.8,.62],[1.38,-8.1,.46],[1.28,-9.4,.32],[1.20,-10.6,.21],[1.16,-12.2,.05]];
    const NK=[[0,1.95,2.9],[0,2.10,4.1],[0,2.20,5.3],[0,2.25,6.4],[0,2.30,7.4]];
    /* três pontos da pele entre o último dedo e o flanco: abertos, e recolhidos junto da costela */const PELE=[[[5.3,2.95,-2.0],[1.50,2.10,-2.3]],[[3.3,2.75,-2.1],[1.46,2.22,-1.3]],[[1.75,2.45,-1.5],[1.30,2.34,-.7]],[[2.7,2.62,1.85],[1.12,2.20,1.35]]];/* o quarto: a pele da frente, do ombro ao pulso */
    const OSSOS=(()=>{const o={bacia:[null,[0,1.75,-2.4]],meio:['bacia',[0,1.78,-.7]],peito:['meio',[0,1.82,1.0]]};NK.slice(0,4).forEach((p,i)=>o['n'+(i+1)]=[i?'n'+i:'peito',p]);o.cabeca=['n4',NK[4]];o.queixo=['cabeca',[0,2.10,7.62]];
      for(let i=0;i<6;i++)o['r'+(i+1)]=[i?'r'+i:'bacia',[0,T[i][0],T[i][1]]];
      for(const[s,n]of[[1,'E'],[-1,'D']])for(const[k,p,x,y,z]of[['ombro','peito',1.05,1.75,1.9],['cot','ombro',1.90,1.50,1.30],['mao','cot',1.88,.24,2.05],['coxa','bacia',.98,1.65,-2.55],['joe','coxa',1.95,1.48,-1.95],['pe','joe',1.82,.24,-2.75],['a0','peito',...A0],['a1','a0',...A1],['a2','a1',...A2],...[0,1,2].flatMap(i=>[['f'+i,'a2',...A2],['g'+i,'f'+i,...DEDO[i][0]]]),...[0,1,2,3].map(i=>['h'+i,'peito',...PELE[i][0]])])o[k+n]=[/^(peito|bacia)$/.test(p)?p:p+n,[s*x,y,z]];return o;})();
    
    /* ===== pose ===== graus. r = deslocamento da bacia; b bacia, m meio, t peito, n = 4 inclinações do pescoço, ny = giro por junta, nz = rolagem; c cabeça, q boca;
       cd = cauda por junta [sobe, lado], cw = 6 desvios de lado, cz = rolagem da lâmina; P[mE|mD|pE|pD] = {p desvio, a dobra}; w = asa 0 colada, 1 aberta; el sobe a asa; ac = ácido na boca */
    const GR=PI/180,E3=a=>eul(a[0]*GR,a[1]*GR,a[2]*GR);
    const VD=(A,B)=>V(B[0]-A[0],B[1]-A[1],B[2]-A[2]);
    const poseK=(C,p)=>{C.zera();const Rp=n=>V(...C.def[n][1]);C.raiz=V(...p.r).add(Rp('bacia'));const B=E3(p.b);C.gira('bacia',B.clone());const Me=B.clone().multiply(E3(p.m));C.gira('meio',Me);const Tq=Me.clone().multiply(E3(p.t));C.gira('peito',Tq.clone());
      let k=Tq.clone();for(let i=0;i<4;i++){k=k.clone().multiply(E3([p.n[i],p.ny,p.nz]));C.gira('n'+(i+1),k);}k=k.clone().multiply(E3(p.c));C.gira('cabeca',k);C.gira('queixo',k.clone().multiply(E3([p.q,0,0])));
      let r=B.clone();for(let i=0;i<6;i++){r=r.clone().multiply(E3([p.cd[0],p.cd[1]+p.cw[i],p.cz/6]));C.gira('r'+(i+1),r);}
      let folga=0;for(const[s,n]of[[1,'E'],[-1,'D']]){for(const[o,a,b,m,pz]of[['m','ombro','cot','mao',-.55],['p','coxa','joe','pe',.55]]){const f=p.P[o+n],alvo=Rp(m+n).add(V(s*f.p[0],f.p[1],f.p[2]));C.polos[a+n]=V(s*.9,.25,pz);const ik=doisOssos(C,a+n,b+n,m+n,alvo,V(s*1.0,.35,pz));folga=max(folga,ik.folga);C.gira(m+n,eul(f.a*GR,s*(f.g||0)*GR,0));}
        /* asa: colada, o braço vai para trás, o antebraço volta e os dedos deitam no flanco */const w=p.w,nr=V(0,1,0),nn=V(s,.45,0),q=(n0,n1,d)=>Tq.clone().multiply(leva(V(s*(n1[0]-n0[0]),n1[1]-n0[1],n1[2]-n0[2]),nr,V(s*d[0],d[1],d[2]),nn)),ab=(e,sw=0)=>Tq.clone().multiply(eul((p.tw||0)*GR,-s*sw*GR,s*e*GR,'ZYX')),
         F={a0:q(A0,A1,[.26,.20,-1]),a1:q(A1,A2,[.14,-.16,1])},O={a0:ab(p.el,p.sw||0),a1:ab(p.el+(p.fx||0),p.sw||0)};for(let i=0;i<3;i++){F['f'+i]=q(A2,DEDO[i][0],[.03+.03*i,-.03-.05*i,-1]);F['g'+i]=q(...DEDO[i],[-.02,-.07-.03*i,-1]);O['f'+i]=ab(p.el+(p.fx||0)*1.8,p.sw||0);O['g'+i]=ab(p.el+(p.fx||0)*2.6,p.sw||0);}
         O.a2=O.a1.clone();F.a2=Tq.clone();for(const b in O)C.gira(b+n,F[b].clone().slerp(O[b],w));
        /* pele: encolhe em prega ao recolher */const pe=C.junta('peito'),R0=Rp('peito'),L=v=>V(s*v[0],v[1],v[2]),no=v=>L(v).sub(R0).applyQuaternion(Tq).add(pe),j0=no(A0),j1=j0.clone().add(L(A1).sub(L(A0)).applyQuaternion(O.a0));PELE.forEach(([ab_,fe],i)=>{const a=i<2?L(ab_).sub(L(A1)).applyQuaternion(O.a1).add(j1):L(ab_).sub(L(A0)).applyQuaternion(O.a0).add(j0).lerp(no(ab_),.5);C.livre['h'+i+n]=no(fe).lerp(a,ss(0,1,w));C.gira('h'+i+n,Tq.clone().slerp(i<2?O.a1:O.a0,w*(i<2?1:.5)));const k=mix(.16,1,w);C.osso['h'+i+n].scale.set(k,mix(.7,1,w),mix(.42,1,w));});}
      C.aplica();
      /* o queixo deita no chão em vez de entrar nele */const ch=p.fu??.06;for(let v=0,an=0;v<5;v++){let y=9;for(const[o,Y,z]of[['queixo',1.78,8.1],['queixo',1.80,9.5],['cabeca',2.2,9.7]]){const d=C.def[o][1],h=V(0,Y-d[1],z-d[2]).applyQuaternion(C.rot[o]).add(C.pos[o]).y;if(h<y)y=h;}if(y>ch-.01)break;an+=min(20,(ch+.03-y)/2.0/GR);const q=k.clone().multiply(E3([-min(an,60),0,0]));C.gira('cabeca',q);C.gira('queixo',q.clone().multiply(E3([p.q,0,0])));C.aplica();}
      return folga;};
    return{OSSOS,poseK};})();
  const S3=(()=>{
    /* Movimentos do Negro. Metros, segundos, graus. f(t) devolve a pose inteira.
       Ele não morde: a boca está costurada. Bate com o crânio e a focinheira, corta com a cauda e, quando não segura mais, o ácido sai por entre os dentes.
       Para soprar precisa erguer o pescoço: é aí que o papo mole aparece. */
    const {sin,cos,min,max,abs,PI}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},frac=x=>x-Math.floor(x);
    const li=(a,b,k)=>{if(typeof a==='number')return mix(a,b,k);if(Array.isArray(a))return a.map((v,i)=>li(v,b[i],k));const o={};for(const n in a)o[n]=li(a[n],b[n],k);return o;};
    const PA={p:[0,0,0],a:0,g:8},Z6=[0,0,0,0,0,0];
    const mk=(o={})=>{const{P={},...r}=o;return{r:[0,-.08,0],b:[0,0,0],m:[0,0,0],t:[0,0,0],n:[-7,-8,2,9],ny:0,nz:0,c:[8,0,0],q:1,cd:[.8,0],cw:Z6,cz:0,fu:.06,w:0,el:20,fx:0,tw:0,sw:0,ac:.25,...r,P:Object.fromEntries(['mE','mD','pE','pD'].map(n=>[n,{...PA,...P[n]}]))};};
    const JE={s:k=>k*k*(3-2*k),a:k=>k*k*(1.6-.6*k),b:k=>1-(1-k)**3,l:k=>k},chave=K=>t=>{let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;if(i===K.length-1)return li(K[i][1],K[i][1],0);const[a,A]=K[i],[b,B,j]=K[i+1];return li(A,B,JE[j||'s'](clamp((t-a)/(b-a),0,1)));};
    const onda=(o,t,am)=>{o.cw=o.cw.map((x,i)=>x+am*(.35+i*.22)*sin(t-i*.75));return o;};
    /* o baque desce o corpo e volta em duas ondas */
    const baq=(t,t0,A,w=9,k=3.4)=>t<t0?0:-A*Math.exp(-k*(t-t0))*sin(w*(t-t0));
    const G0=mk();
    const vigia=t=>{const w=2*PI*t/8,re=sin(w*2),o=mk({r:[.05*sin(w),-.08+.028*re,0],t:[-.6*re,1.5*sin(w),0],m:[.4*re,0,0],n:[-7-1.2*re,-8,2,9],ny:4.5*sin(w-.4),c:[8+1.5*re,5*sin(w-.9),2.5*sin(w)]});o.ac=.25+.12*re;return onda(o,w,4.5);};
    /* passo de lagarto: a espinha serpenteia e puxa cada pata; 1,9 m por ciclo */
    const AP={T:3.4,S:2.3,DU:.70};
    const passo=(f,alto)=>{f=frac(f);const d=AP.S*AP.DU;if(f<AP.DU){const e=f/AP.DU;return{p:[0,0,d/2-d*e],a:16*ss(.82,1,e),g:8};}const v=(f-AP.DU)/(1-AP.DU),e=v*v*(3-2*v);return{p:[.28*sin(PI*v),alto*sin(PI*v**.9),mix(-d/2,d/2,e)],a:mix(16,-10,v)*(1-ss(.85,1,v)),g:8};};
    const anda=t=>{const u=t/AP.T,w=2*PI*u,o=mk();o.P.mE=passo(u,.42);o.P.pD=passo(u-.08,.36);o.P.mD=passo(u+.5,.42);o.P.pE=passo(u+.42,.36);const k=sin(w+.6);o.r=[.10*sin(w+.2),-.13+.03*cos(w*2),0];o.b=[0,8*k,2.2*sin(w)];o.m=[0,-7*k,0];o.t=[.5,-8*k,-2.2*sin(w)];o.n=[-6,-7,2,8];o.ny=3.2*sin(w+1.1);o.c=[7+1.5*cos(w*2),-5*sin(w+1.3),2*sin(w)];return onda(o,w+.6,9);};
    /* cabeçada: recolhe o pescoço para um lado e chicoteia o crânio rente ao chão. 1,05 s de aviso */
    const H1=mk({r:[.10,-.10,-.25],b:[0,-4,2],m:[0,-7,0],t:[-3,-9,0],n:[-12,-6,4,12],ny:-15,nz:-3,c:[4,-14,-10],P:{mE:{p:[.25,0,.20]}}}),H2=mk({r:[-.05,-.22,.30],b:[1,3,-1],m:[1,6,0],t:[3,8,0],n:[5,1,-3,-2],ny:3,nz:2,c:[4,6,14],q:2.5}),H3=mk({r:[-.12,-.20,.25],b:[1,6,-2],m:[1,8,0],t:[2,11,0],n:[2,-1,-1,1],ny:15,nz:4,c:[3,16,18],q:2.5});
    const cabeca=t=>{const o=chave([[0,G0],[.80,H1],[1.05,H1],[1.52,H2,'a'],[1.84,H3,'l'],[2.25,H3,'b'],[3.4,G0]])(t);o.r[1]+=baq(t,1.56,.09);return onda(o,t*2,5);};
    /* lâmina da cauda: 1,2 s; ergue a cauda, deita a lâmina e ceifa a meia altura */
    const L1=mk({r:[.12,-.05,.1],b:[-3,16,0],m:[1,-6,0],t:[2,-8,0],ny:-5,c:[6,-8,0],cd:[4.2,11],cw:[0,0,1,2,3,4],cz:-60}),L2=mk({r:[-.05,-.14,0],b:[-1,-6,0],m:[0,3,0],t:[0,4,0],ny:4,c:[7,6,0],cd:[1.0,-3],cz:-84}),L3=mk({r:[-.14,-.12,0],b:[-1,-18,0],m:[0,7,0],t:[0,9,0],ny:6,c:[7,10,0],cd:[1.2,-14],cz:-84});
    const cauda=t=>{const o=chave([[0,G0],[.92,L1],[1.20,L1],[1.62,L2,'a'],[1.98,L3,'l'],[2.4,L3,'b'],[3.7,G0]])(t),k=(t-1.20)/.75;if(k>0&&k<1.7)o.cw=o.cw.map((x,i)=>x+15*(i/5)*sin(clamp(k-.11*i,0,1)*PI));return o;};
    /* sopro: 1,8 s erguendo o pescoço, com o ácido pingando antes; 2,2 s de jorro da direita dele para a esquerda; depois a cabeça cai, vazia */
    const S1=mk({r:[0,-.04,-.35],b:[-3,0,0],m:[-5,0,0],t:[-10,0,0],n:[-32,-24,-2,20],c:[36,0,0],q:1,ac:.85,P:{mE:{p:[.22,0,.10]},mD:{p:[.22,0,.10]}}}),S1b=mk({...S1,n:[-33,-26,-4,18],c:[34,0,0],q:3,ac:1,P:{mE:{p:[.22,0,.10]},mD:{p:[.22,0,.10]}}}),
      S2=mk({r:[0,-.10,.10],b:[-1,0,0],m:[-3,-2,0],t:[-6,-3,0],n:[-17,-13,4,17],ny:-7,c:[25,-9,0],q:9,ac:1,P:{mE:{p:[.22,0,.10]},mD:{p:[.22,0,.10]}}}),S3=mk({...S2,m:[-3,2,0],t:[-6,3,0],ny:7,c:[25,9,0],q:8,P:{mE:{p:[.22,0,.10]},mD:{p:[.22,0,.10]}}}),S4=mk({r:[0,-.24,0],t:[3,0,0],n:[5,2,0,-2],c:[3,0,5],q:3,ac:.7});
    const sopro=t=>{const o=chave([[0,G0],[1.35,S1],[1.80,S1b],[2.10,S2,'a'],[4.25,S3,'l'],[5.0,S4],[6.2,S4],[7.2,G0]])(t),h=ss(.9,1.7,t)*(1-ss(1.8,1.95,t)),k=ss(2.0,2.15,t)*(1-ss(4.2,4.35,t)),c=ss(4.9,5.2,t)*(1-ss(6.0,6.4,t));/* a boca força contra os pontos */o.q+=1.6*h*abs(sin(t*21));o.c[2]+=2.5*h*sin(t*27);o.t[0]-=1.2*k;o.r[2]-=.10*k;o.c[0]+=1.1*k*sin(t*29);o.q+=1.5*k*sin(t*33);o.t[0]+=2*c*sin(t*4.6);o.c[2]+=4*c*sin(t*4.6);return onda(o,t*1.5,4);};
    /* abre a asa e se levanta nas mãos: ameaça, para parecer maior do que é */
    const W1=mk({r:[0,.02,-.15],b:[-4,0,0],m:[-5,0,0],t:[-7,0,0],n:[-20,-12,6,18],c:[24,0,0],q:4,w:1,el:26,fx:-4,tw:-14,ac:.6,cd:[2.4,0],P:{mE:{p:[.15,0,.15]},mD:{p:[.15,0,.15]}}}),W0=mk({r:[0,-.20,-.05],t:[2,0,0],n:[0,-4,2,6],c:[6,0,0],w:.10,el:36,fx:26});
    const ameaca=t=>{const o=chave([[0,G0],[.55,W0],[1.5,W1],[3.3,W1],[4.1,W0],[4.9,G0]])(t),k=ss(1.4,1.7,t)*(1-ss(3.2,3.5,t));o.el+=4*k*sin(t*5);o.c[1]+=9*k*sin(t*2.2);o.q+=1.5*k*sin(t*23);return onda(o,t*2.4,6);};
    /* some no lodo: só fica o alto do crânio e a fileira de placas */
    const M1=mk({r:[0,-1.98,0],b:[0,0,0],n:[-2,-1,1,1],c:[1,0,0],ac:0,fu:-.55,cd:[.3,0],P:{mE:{p:[.55,-.05,.35],g:30},mD:{p:[.55,-.05,.35],g:30},pE:{p:[.45,-.05,-.35],g:20},pD:{p:[.45,-.05,-.35],g:20}}});
    const afunda=t=>{const o=chave([[0,G0],[1.8,M1],[4.2,M1],[5.0,mk({r:[0,.0,.25],b:[-3,0,0],t:[-6,0,0],n:[-18,-10,4,14],c:[18,0,0],q:4,ac:.5}),'a'],[6.4,G0]])(t);o.c[1]+=5*ss(1.8,2.4,t)*(1-ss(3.8,4.2,t))*sin(t*1.6);return onda(o,t*1.4,5);};
    const D1=mk({r:[-.10,-.12,-.25],b:[-2,-4,3],m:[-2,-5,0],t:[-5,-8,4],n:[-16,-8,6,10],ny:-7,c:[10,-12,14],q:7,ac:.7});
    const dano=t=>onda(chave([[0,G0],[.44,D1],[.70,mk({r:[-.06,-.12,-.18],t:[-3,-5,2],n:[-11,-8,3,9],ny:-4,c:[8,-7,8],q:4,ac:.5})],[1.4,G0]])(t),t*6*ss(0,.3,t),6*(1-ss(.4,1.4,t)));
    /* papo aberto: o ácido volta para dentro; ele sacode a cabeça e perde o jorro */
    const F1=mk({r:[0,-.02,-.30],b:[-3,0,0],m:[-4,5,0],t:[-9,8,4],n:[-34,-20,8,22],ny:6,c:[10,14,16],q:8,ac:1}),F2=mk({r:[.05,-.36,.05],b:[1,-3,0],t:[4,-5,-3],n:[8,3,-2,-3],ny:-5,c:[4,-8,-14],q:5,ac:1});
    const engasga=t=>{const o=chave([[0,S1],[.35,F1,'b'],[1.6,F1],[2.3,F2],[4.0,F2],[5.0,G0]])(t),k=ss(.15,.35,t)*(1-ss(1.6,2.1,t)),c=ss(2.3,2.5,t)*(1-ss(3.7,4.1,t));o.ny+=5*k*sin(t*8);o.c[2]+=14*k*sin(t*8-.8);o.q+=2*k*sin(t*17);o.t[0]+=2.4*c*sin(t*6);o.c[0]+=4*c*sin(t*6-.6);return onda(o,t*5,9*k+3);};
    /* morte: a costura arrebenta. A boca se abre pela primeira vez, sem força nenhuma */
    const pf={mE:{p:[.60,-.03,.45],g:36},mD:{p:[.50,-.03,-.10],g:24},pE:{p:[.40,-.03,-.55],g:24},pD:{p:[.50,-.03,.20],g:34}},X1=mk({r:[0,-.02,-.35],b:[-4,0,2],m:[-4,0,0],t:[-10,3,2],n:[-34,-22,6,22],ny:3,c:[20,4,8],q:5,ac:1}),X2=mk({r:[.06,-.70,0],b:[0,2,-3],m:[1,3,0],t:[3,4,-3],n:[-10,-2,8,10],ny:4,c:[8,6,-12],q:7,ac:1,w:.12,el:4,P:pf}),X3=mk({r:[.10,-1.00,.05],b:[1,3,-5],m:[0,4,0],t:[1,5,-3],n:[2,1,-1,0],ny:5,nz:-3,c:[1,6,-16],q:12,ac:.9,cd:[.3,3],w:.34,el:-3,P:pf}),X4=mk({...X3,r:[.11,-1.04,.05],q:24,c:[-1,7,-19],ac:.5,w:.40,el:-5,P:pf});
    const morte=t=>{const o=chave([[0,G0],[.9,X1],[1.7,X1],[2.7,X2,'a'],[3.6,X3,'a'],[4.4,X3],[5.6,X4],[7,X4]])(t),k=ss(.8,1.1,t)*(1-ss(1.7,2.1,t));o.ny+=3*k*sin(t*7);o.c[2]+=9*k*sin(t*7-.8);o.q+=2*k*sin(t*19);o.r[1]+=baq(t,2.7,.10)+baq(t,3.6,.07);return onda(o,min(t,4)*2,7*(1-ss(3,4.6,t)));};
    /* imp: [quando, força, x, z] do peso que bate na água. jato: [começo, fim, força] */
    const MOV={vigia:{n:'Vigia',dur:8,laco:1,f:vigia},anda:{n:'Rasteja',dur:AP.T,laco:1,v:AP.S/AP.T,f:anda,imp:[[.02,.5,1.9,2.9],[.08*AP.T,.45,-1.8,-1.9],[.5*AP.T,.5,-1.9,2.9],[.58*AP.T,.45,1.8,-1.9]]},cabeca:{n:'Cabeçada',dur:3.4,f:cabeca,fases:[1.05,1.86,3.4],golpe:1.52,alvo:8.9},cauda:{n:'Lâmina da cauda',dur:3.7,f:cauda,fases:[1.20,2.02,3.7],golpe:1.68,alvo:-10.4},
      sopro:{n:'Ergue e jorra',dur:7.2,f:sopro,fases:[2.0,4.25,7.2],alvo:14.5,jato:[2.02,4.28,1]},ameaca:{n:'Abre a asa',dur:4.9,f:ameaca},afunda:{n:'Some no lodo',dur:6.4,f:afunda,imp:[[1.1,.7,1,1],[1.3,.7,-1,-1],[4.5,1.3,.8,3],[4.6,1.3,-.8,3]]},engasga:{n:'Papo furado',dur:5,f:engasga,jato:[.2,2.0,.25],alvo:9.5},dano:{n:'Leva golpe',dur:1.4,f:dano},morte:{n:'Morte',dur:7,f:morte,jato:[3.9,5.2,.035],imp:[[2.7,1.0,1.2,1],[2.72,1.0,-1.2,1],[3.6,1.2,0,6.5]]}};
    return{MOV,li,mk};})();
  const S4=(()=>{
    /* O que o Negro cala: ácido. Sai em jato grosso por entre os dentes, cai pelo próprio peso e ferve onde bate. Mesma malha de pontos do fogo do Carmesim. */
    const fazAcido=(THREE,{n=420,chao=()=>0}={})=>{
      const g=new THREE.BufferGeometry(),P=new Float32Array(n*3).fill(-999),A=new Float32Array(n*4),q=[];for(let i=0;i<n;i++)q.push({v:0,x:0,y:-999,z:0,a:0,b:0,c:0,t:0,d:1,s:1,k:0,r:0});
      g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('aF',new THREE.BufferAttribute(A,4));
      /* ruído pronto numa imagem que se repete: o jato cobre muita tela, e fazer a conta em cada ponto custava caro */const RN=128,rn=new Uint8Array(RN*RN*4),rg=new Float32Array(1024).map(()=>Math.random());for(let y=0;y<RN;y++)for(let x=0;x<RN;x++){const a=x/4,b=y/4,i=a|0,j=b|0,s=t=>t*t*(3-2*t),X=s(a-i),Y=s(b-j),w=(p,q)=>rg[(q%32)*32+p%32],v=(w(i,j)*(1-X)+w(i+1,j)*X)*(1-Y)+(w(i,j+1)*(1-X)+w(i+1,j+1)*X)*Y;rn.fill(v*255,(y*RN+x)*4,(y*RN+x)*4+4);}const tN=new THREE.DataTexture(rn,RN,RN,THREE.RGBAFormat);tN.wrapS=tN.wrapT=THREE.RepeatWrapping;tN.magFilter=tN.minFilter=THREE.LinearFilter;tN.needsUpdate=true;
      const u={tN:{value:tN},uH:{value:720},uL:{value:1},uE:{value:1}},m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:u,
       vertexShader:'attribute vec4 aF;attribute float aG;attribute vec3 aV;varying vec2 vD;varying vec4 vF;varying float vG;uniform float uH;void main(){vF=aF;vG=aG;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;{vec4 b=projectionMatrix*modelViewMatrix*vec4(position+aV*.02,1.);vec2 d=b.xy/b.w-gl_Position.xy/gl_Position.w;d.x*=projectionMatrix[1][1]/projectionMatrix[0][0];float l=length(d);vD=l>1e-5?d/l:vec2(1.,0.);}gl_PointSize=min(380.,aF.y*uH*projectionMatrix[1][1]*.5/max(.3,-m.z));}',
       fragmentShader:`varying vec2 vD;varying vec4 vF;varying float vG;uniform float uL,uE;uniform sampler2D tN;float n(vec2 a){return texture2D(tN,a*.03125).r;}
       void main(){float t=vF.x,k=vF.z;vec2 p=gl_PointCoord*2.-1.;if(dot(p,p)>1.55)discard;float s=sin(vF.w*6.+t*1.4),c=cos(vF.w*6.+t*1.4);vec2 q=mat2(c,-s,s,c)*p;float no=n(q*2.3+vF.w*31.)*.6+n(q*5.1-vF.w*17.+t*2.)*.4,r=length(p);float f=smoothstep(1.,.15,r+(no-.5)*.95);/* some antes de cortar no chão */f*=smoothstep(-.02,.30,vG-(gl_PointCoord.y-.5));if(f<.01)discard;
        /* 0 jato, 1 poça em chama, 2 brasa */vec3 co;float al;
        if(k<.5){/* gota comprida, deitada no rumo em que voa */vec2 z=vec2(p.x*vD.x-p.y*vD.y,(p.x*vD.y+p.y*vD.x)*mix(6.2,2.2,t));f=smoothstep(1.,.0,length(z)+(no-.5)*.45);if(f<.01)discard;float ve=smoothstep(.45,1.,t);vec3 li=mix(vec3(.135,.145,.030),vec3(.33,.35,.105),smoothstep(.25,1.05,f*.55+no*.7-p.y*.10))*uL;co=mix(li,vec3(.25,.26,.16)*uL,ve);al=f*mix(.58,.20,ve)*smoothstep(1.,.7,t);gl_FragColor=vec4(co*al,al);}
        else if(k<1.5){discard;}
        else if(k<2.5){al=smoothstep(1.,.2,r)*smoothstep(1.,.5,t);gl_FragColor=vec4(mix(vec3(.17,.18,.035),vec3(.62,.64,.30),smoothstep(.2,-.6,p.y))*uL*al,al*.92);}
        /* pó que o peso levanta */else{al=f*.15*smoothstep(1.,.15,t)*smoothstep(0.,.05,t);gl_FragColor=vec4(mix(vec3(.27,.285,.185),vec3(.47,.48,.36),no)*uL*al,al);}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
       }`});
      const VE=new Float32Array(n*3);g.setAttribute('aV',new THREE.BufferAttribute(VE,3));const G=new Float32Array(n).fill(9);g.setAttribute('aG',new THREE.BufferAttribute(G,1));const o=new THREE.Points(g,m);o.frustumCulled=false;o.renderOrder=6;let i=0;const cai=[];
      const novo=(x,y,z,a,b,c,d,s,k)=>{const p=q[i];i=(i+1)%n;p.v=1;p.x=x;p.y=y;p.z=z;p.a=a;p.b=b;p.c=c;p.t=0;p.d=d;p.s=s;p.k=k;p.r=Math.random();return p;};
      return{o,u,novo,cai,limpa(){for(const p of q)p.v=0;},
       /* cospe: boca (x,y,z), direção unitária, quantos por segundo já multiplicados por dt */
       cospe(x,y,z,dx,dy,dz,k){for(let e=0;e<k;e++){const s=13.5+3.5*Math.random(),j=()=>(Math.random()-.5)*1.5;const q=.1+Math.random()*.55;novo(x+dx*q,y+dy*q,z+dz*q,dx*s+j()*.7,dy*s+j()*.7,dz*s+j()*.7,1.5+.8*Math.random(),.70+.55*Math.random(),0);}},
       /* pó em anel: onde o peso cai */
       po(x,z,f){const h=chao(x,z);for(let e=0;e<14*f;e++){const a=Math.random()*6.283,s=(2+4*Math.random())*f;novo(x+Math.cos(a)*.5,h+.25,z+Math.sin(a)*.5,Math.cos(a)*s,.5+1.1*Math.random()*f,Math.sin(a)*s,1.3+1.3*Math.random(),.9+.8*f*Math.random(),3);}},
       passa(dt){const vi=q;let ativo=0;for(let e=0;e<n;e++){const p=vi[e];if(p.v){p.t+=dt/p.d;if(p.t>=1){p.v=0;p.y=-999;}else{ativo++;if(p.k===0){const f=Math.exp(-dt*.35);p.a*=f;p.c*=f;p.b=p.b*f+-9.8*dt;const h=chao(p.x,p.z);p.x+=p.a*dt;p.y+=p.b*dt;p.z+=p.c*dt;if(p.y<h+.12&&p.t<.75){if(!p.no&&Math.random()<.40){cai.push([p.x,h,p.z]);novo(p.x,h+.25,p.z,(Math.random()-.5)*.8,.5+.6*Math.random(),(Math.random()-.5)*.8,2.4+2*Math.random(),1.1+.7*Math.random(),3);}p.no=1;p.y=h+.12;p.b=Math.abs(p.b)*.15+.8;p.a*=.72;p.c*=.72;}}else if(p.k===3){const f=Math.exp(-dt*2.2);p.a*=f;p.c*=f;p.b=p.b*f+.45*dt;p.x+=p.a*dt;p.y+=p.b*dt;p.z+=p.c*dt;}else if(p.k===2){p.b-=9.8*dt;p.x+=p.a*dt;p.y+=p.b*dt;p.z+=p.c*dt;}}}else p.no=0;
         VE[e*3]=p.a;VE[e*3+1]=p.b;VE[e*3+2]=p.c;P[e*3]=p.x;P[e*3+1]=p.v?p.y:-999;P[e*3+2]=p.z;A[e*4]=p.t;A[e*4+1]=p.v?(p.k===0?p.s*(.45+1.5*p.t):p.k===1?p.s:p.k===3?p.s*(.5+1.9*Math.sqrt(p.t)):.05*p.s):0;G[e]=p.v&&p.k!==1?(p.y-chao(p.x,p.z))/Math.max(.1,A[e*4+1]):9;A[e*4+2]=p.k;A[e*4+3]=p.r;}
         g.attributes.aV.needsUpdate=g.attributes.position.needsUpdate=g.attributes.aF.needsUpdate=g.attributes.aG.needsUpdate=true;o.visible=ativo>0;return ativo;}};};
    return{fazAcido};})();
  V8.negro={...S1,...S2,...S3,...S4,Corpo,material};
}
