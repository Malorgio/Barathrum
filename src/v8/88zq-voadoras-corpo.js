/* ---------- MONTARIAS VOADORAS: CORPO, PELE E MOVIMENTO ----------
   Gerado por ferramentas/montarias.py a partir de previas/inimigos/montarias. Não editar aqui: mude lá e rode o programa. */
if(V8.carmesim){
  const G0=V8.gundar,{V,leva,doisOssos,eul,mix,clamp,ss}=G0,{material,Corpo}=V8.carmesim;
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
    /* Superfícies das montarias: pelo de leão com pescoço de carneiro e de dragão, couro da asa, e a asa do cavalo de chama. */
    
    /* a membrana: mesma ideia da asa do Carmesim (beira roída, veia que abre em ramos, luz atravessada), com a cor dada por quem chama */
    const UL={uSoD:{value:new THREE.Vector3(0,1,0)},uSoC:{value:new THREE.Color(1,1,1)},uBr:{value:1}};
    const TOPO='uniform vec3 uSoD,uSoC;uniform float uBr;',asa=(a,b,lz,E,ex='')=>`{vec3 q=vB*${E.toFixed(2)};float be=vC.z,un=vC.w,mi=mn(q*38.),cor=be+.09*(mn(q*2.6)-.5)+.05*(mn(q*9.)-.5);if(cor>.972)discard;float fu=mn(q*1.05+9.)*.62+mn(q*4.1)*.38;if(fu-.06*smoothstep(.45,1.,be)<.125)discard;
      float q1=abs(fract(un*3.+.55*(mn(q*.9)-.5)+.5)-.5),q2=abs(fract(un*11.+be*2.4+1.3*(mn(q*1.7+4.)-.5))-.5),nv=smoothstep(.055,.010,q1)*smoothstep(1.,.5,be),nf=smoothstep(.13,.02,q2)*smoothstep(.12,.4,be),qb=smoothstep(.87,.972,cor);
      cc=mix(vec3(${a}),vec3(${b}),n1)*vC.x*mix(.7,1.2,mi);cc=mix(cc,cc*.45,max(nv,nf*.55));float pr=1.-abs(fract(un*4.)*2.-1.);cc*=mix(.55,1.35,smoothstep(.15,.9,pr));cc=mix(cc,vec3(.012,.011,.010),qb*.8);gRu=mix(.66,.46,mi);gH+=.010*nv+.005*nf+.003*mi+.012*n4;
      vec3 Vv=normalize(vViewPosition),Nv=normalize(vR*nw),Sv=normalize((viewMatrix*vec4(uSoD,0.)).xyz);float tr=clamp(-dot(Nv,Sv)*sign(dot(Nv,Vv)),0.,1.);gEm+=mix(vec3(${lz}),vec3(${lz})*.25,max(nv,nf*.6))*(1.-qb)*uSoC*tr*.11*(.6+.8*mi);${ex}}`;
    const pelo=`{/* pescoços dos ombros: perto do eixo de cada um, e a cabeça na ponta */vec3 pa=vec3(abs(vB.x),vB.yz)-vec3(.72,4.35,1.50),ab=vec3(1.30,1.13,1.22);float tp=clamp(dot(pa,ab)/dot(ab,ab),0.,1.),om=max(smoothstep(1.45,1.15,length(pa-ab*tp)/mix(.66,.33,tp)+(n2-.5)*.3)*smoothstep(.22,.50,tp+(n4-.5)*.2),smoothstep(1.18,1.30,abs(vB.x))*step(2.45,vB.z)*step(4.6,vB.y)),cb=om*step(0.,vB.x),dr=om*step(vB.x,0.),co=smoothstep(-3.2,-3.8,vB.z),as=smoothstep(1.35,2.1,abs(vB.x))*smoothstep(4.3,4.6,vB.y)*smoothstep(1.35,1.1,vB.z),ma=smoothstep(4.15,4.5,vB.z)*smoothstep(6.15,5.85,vB.y)*smoothstep(.8,.6,abs(vB.x));
      float fi=mn(vec3(vB.x*46.,vB.y*17.,vB.z*22.)),fg=mn(vec3(vB.x*15.,vB.y*6.,vB.z*8.));vec3 le=mix(vec3(.098,.056,.031),vec3(.198,.124,.066),fi*.6+n2*.4);
      /* malha escura que some para a barriga, perna suja */float pt=smoothstep(.60,.72,mn(vec3(vB.x*3.4,vB.y*3.0,vB.z*2.6)+7.)*.8+fi*.2)*smoothstep(-.5,.3,nw.y+.4);le=mix(le,vec3(.036,.024,.018),pt*.62);le=mix(le,vec3(.052,.032,.022),smoothstep(.2,1.,nw.y)*.45*n1+.45*smoothstep(1.6,.2,vB.y));le=mix(le,vec3(.235,.178,.112),smoothstep(.1,-.8,nw.y)*.40*smoothstep(1.4,3.,vB.y));le=mix(le,vec3(.215,.165,.112),ma*.50);
      vec3 bo=mix(vec3(.052,.047,.043),vec3(.178,.165,.146),fi*.5+fg*.5);
      /* escama do dragão e da cauda: placa escura, junta de ferrugem, ventre mais claro */vec2 g=vB.z<0.?vec2(atan(vB.x,vB.y-3.6)*7.,vB.z*6.+vB.y*2.):vec2(vB.x*8.+vB.z*5.,vB.y*8.-vB.z*3.),gi=fract(g+vec2(.5*mod(floor(g.y),2.),0.))-.5;float es=1.-smoothstep(.28,.50,length(gi));vec3 cr=mix(vec3(.030,.011,.008),mix(vec3(.112,.044,.028),vec3(.060,.026,.020),n1),es*(.55+.7*n4));cr=mix(cr,vec3(.190,.120,.075)*(.6+.5*es),smoothstep(-.35,-.85,nw.y)*.6);
      cc=mix(mix(mix(le,bo,cb),cr,max(co,dr)),mix(vec3(.040,.022,.016),vec3(.095,.046,.030),fi),as);float cv=clamp(vC.y,0.,1.);cc*=mix(.30,1.05,smoothstep(.35,.95,cv));
      /* nariz, beiço e o fundo da boca */float na=smoothstep(.21,.11,length((vB-vec3(0.,6.17,4.90))*vec3(1.,1.3,1.))),bc=smoothstep(.40,.28,abs(vB.x))*smoothstep(3.70,3.85,vB.z)*smoothstep(4.70,4.55,vB.z)*smoothstep(.27,.20,abs(vB.y-5.48)),bd=dr*smoothstep(.13,.06,abs(vB.y-5.44+.18*(vB.z-2.78)))*smoothstep(2.98,3.1,vB.z)*smoothstep(.16,.09,abs(vB.x+2.05+.467*(vB.z-2.78)));cc=mix(cc,vec3(.020,.014,.013),na);cc=mix(cc,mix(vec3(.050,.008,.009),vec3(.150,.030,.028),n4),max(bc,bd)*.92);
      float mo=max(bc,bd);gRu=mix(mix(mix(.92,.78,fi),.50,max(co,dr)),.30,mo);gH+=mix(.0095*fi+.017*fg,.016*es,max(co,dr))*(1.-mo);}`;
    const materias=(TX,t)=>{const tx={c:TX['couro-c'],n:TX['couro-n'],ganho:1,sat:0},mt=(n,o)=>material('mont-'+t+'-'+n,{...tx,...o}),J=(m,c)=>junta(m,c,{topo:TOPO,uni:UL}),E=t==='asas'?4.2:1.6;
      const M={pele:J(mt('pele',{e:.7,rel:.35}),t==='asas'?`{float k=smoothstep(.045,.0,abs(mn(vB*13.)-.5));cc=mix(vec3(.013,.013,.015),vec3(.046,.046,.052),n4*.6+lu*.4);gEm+=vec3(.06,.34,1.15)*k*smoothstep(.42,.70,n2*.6+n1*.4)*uBr*.85;gRu=.7;gH-=.0010*k;}`:pelo),
        asa:J(mt('asa',{e:t==='asas'?.4:1.2,rel:.6}),t==='asas'?asa('.020,.022,.030','.010,.011,.015','.05,.20,.62',E,'gEm+=vec3(.05,.30,1.05)*(nv*.42+nf*.16*smoothstep(.45,.8,n2)+smoothstep(.90,.968,cor)*1.5*(.6+.6*n4))*uBr;'):asa('.092,.043,.030','.040,.019,.015','.185,.078,.046',E)),
        chifre:J(mt('chifre',{e:.5,rel:.4}),`{float an=mn(vec3(vC.w*44.,1.,2.)),r=mn(vB*30.);cc=mix(vec3(.026,.021,.017),vec3(.150,.120,.085),smoothstep(.1,1.,vC.w)*.5+an*.3+r*.2)*vC.x;${t==='asas'?'cc*=.35;':''}gRu=.5;gH+=.004*an+.002*r;}`),
        dente:J(mt('dente',{e:.4,rel:.1}),`{float es=mn(vB*vec3(40.,14.,40.));cc=mix(vec3(.24,.15,.065),vec3(.52,.45,.31),smoothstep(.1,.9,vC.w)*.7+es*.3)*vC.x;gRu=.28;}`),
        olho:J(mt('olho',{e:.2,rel:0}),`{float pu=smoothstep(.035,.018,abs(abs(vB.x)-.0)-0.);vec3 am=vB.x>1.?vec3(.36,.30,.12):vB.x<-1.?vec3(.62,.16,.03):vec3(.55,.32,.05);cc=am*(.5+.7*mn(vB*70.));cc=mix(cc,vec3(.004),smoothstep(.55,.80,nw.z)*step(0.,vB.z));gRu=.14;}`),
        juba:J(mt('juba',{e:.3,rel:.3}),`{/* catorze fios por mecha: cada um tem tom e comprimento próprios, e a mecha fecha em ponta */float la=step(1.1,vC.x),tm=mix(vC.x*1.33,(vC.x-1.2)*2.,la),sd=floor(vC.x*127.5+.5),w=vC.w,u=vC.z+.035*sin(w*9.+sd),n=floor(u*14.),h=fract(sin(n*12.989+sd*7.233)*4375.85),h2=fract(h*57.31),e=abs(u-.5)*2.,fu=abs(fract(u*14.)-.5)*2.;if(e>1.06-.98*pow(w,1.9)-.20*h)discard;if(w>.70+.32*h)discard;if(fu>1.35-.80*smoothstep(.35,1.,w))discard;float f=mix(h2,1.-fu,.35);/* raiz ferrugem, ponta quase preta; perto da cara, mais clara */cc=mix(vec3(.128,.064,.032),vec3(.032,.020,.015),smoothstep(.20,1.,vC.w+.25*(f-.5)))*tm;cc=mix(cc,vec3(.165,.098,.050)*tm,smoothstep(3.0,3.7,vB.z)*(1.-vC.w)*.5*step(abs(vB.x),1.15));/* lã do carneiro */cc=mix(cc,vec3(.230,.214,.186)*tm,la);cc*=mix(.50,1.50,f)*mix(.45,1.,clamp(vC.y,0.,1.));cc*=mix(.70,1.,smoothstep(0.,.25,vC.w));gRu=mix(.9,.62,f);gH+=.004*f;}`)};
      M.asa.side=M.juba.side=THREE.DoubleSide;return M;};
    /* drake: carvão quase preto, cara de cinza, sangue seco dos lados do pescoço. A asa é outra: couro escuro por cima e, por baixo, pele de osso com veias, luz atravessada */
    const tinge=(m,cod,nome,uni)=>{const f=m.onBeforeCompile,k=m.customProgramCacheKey();m.onBeforeCompile=s=>{f(s);if(uni)Object.assign(s.uniforms,uni);s.fragmentShader=s.fragmentShader.replace('diffuseColor.rgb=cc;',cod+'\ndiffuseColor.rgb=cc;');};m.customProgramCacheKey=()=>k+'+'+nome;return m;};
    const asaD=`{vec3 q=vB*1.;float be=vC.z,un=vC.w,mi=mn(q*34.),cor=be+.05*(mn(q*3.1)-.5)+.03*(mn(q*11.)-.5);if(cor>.982)discard;float fu=mn(q*.9+3.)*.6+mn(q*3.3+7.)*.4;if(fu<.108)discard;
      float q1=abs(fract(un*3.+.55*(mn(q*.9)-.5)+.5)-.5),q2=abs(fract(un*9.+be*2.8+1.5*(mn(q*1.5+4.)-.5))-.5),nv=smoothstep(.050,.008,q1)*smoothstep(1.,.35,be),nf=smoothstep(.10,.015,q2)*smoothstep(.10,.35,be)*smoothstep(1.,.75,be),qb=smoothstep(.80,.982,cor),pr=1.-abs(fract(un*4.)*2.-1.);
      /* a pele de trás tem a frente para baixo; a da frente do braço, para cima */float ax=abs(vB.x),arm=ax<3.9?mix(1.1,.45,(ax-1.15)/2.75):mix(.45,2.,(ax-3.9)/3.2),fr=step(arm,vB.z)*step(ax,7.1),baixo=gl_FrontFacing?1.-fr:fr;
      vec3 ci=mix(vec3(.030,.029,.028),vec3(.062,.058,.053),n1*.6+mi*.4),ba=mix(vec3(.225,.222,.208),vec3(.390,.378,.345),n1*.55+mi*.45);ba=mix(ba,vec3(.150,.088,.068),smoothstep(.50,.05,be)*.42*(.5+n2));ba=mix(ba,ba*.55,smoothstep(.50,.85,n2)*.45);
      cc=mix(ci,ba,baixo);cc=mix(cc,mix(cc*.40,vec3(.050,.016,.013),.35),max(nv,nf*.6)*mix(.5,1.,baixo));cc*=mix(.60,1.28,smoothstep(.15,.9,pr));cc=mix(cc,vec3(.014,.013,.012),qb*.85);gRu=mix(.70,.50,mi);gH+=.010*nv+.005*nf+.003*mi+.012*n4;
      vec3 Vv=normalize(vViewPosition),Nv=normalize(vR*nw),Sv=normalize((viewMatrix*vec4(uSoD,0.)).xyz);float tr=clamp(-dot(Nv,Sv)*sign(dot(Nv,Vv)),0.,1.);gEm+=mix(vec3(.230,.205,.165),vec3(.080,.030,.022),max(nv,nf*.7))*(1.-qb)*uSoC*tr*.10*(.6+.8*mi);}`;
    const deDrake=(M,TX)=>{const c='{float l=dot(cc,vec3(.45,.35,.20));';
      tinge(M.escama,c+`float eixo=4.25+(vB.z-2.6)*.62,ca2=smoothstep(6.7,7.3,vB.z),fx=smoothstep(.30,.02,abs(vB.y-eixo+.05*(n2-.5)-.02)/(.55+.25*n1))*smoothstep(3.0,4.2,vB.z)*(1.-smoothstep(7.0,7.5,vB.z))*smoothstep(.28,.45,abs(vB.x));
        vec3 dk=mix(vec3(.72,.74,.76),vec3(1.55,1.46,1.34),smoothstep(.02,.09,l))*l*1.25+vec3(.0025);vec3 cz=mix(vec3(.030,.030,.029),vec3(.205,.200,.188),smoothstep(.004,.060,l)*(.55+.6*n4));vec3 sg=mix(vec3(.030,.007,.005),vec3(.165,.040,.022),smoothstep(.005,.05,l)*(.5+.7*n2));
        cc=mix(dk,cz,ca2*.72);cc=mix(cc,sg,fx*.85);gEm*=0.;}`,'drake2');
      M.asa=junta(material('mont-drake-asa',{c:TX['couro-c'],n:TX['couro-n'],ganho:1,sat:0,e:1.4,rel:.6}),asaD,{topo:TOPO,uni:UL});M.asa.side=THREE.DoubleSide;
      tinge(M.chifre,c+'cc=mix(vec3(.60,.58,.56),vec3(1.5,1.40,1.22),smoothstep(.5,1.,vC.w))*l*.85;}','drake2');tinge(M.olho,'cc=cc*vec3(1.15,.95,.7);gEm*=.6;','drake2');return M;};
    /* fogo laranja vira azul trocando os canais: a parte mais quente fica quase branca */
    const deAzul=(M,uni)=>{for(const n in M)if(M[n]&&!M[n].az){M[n].az=1;tinge(M[n],n==='manta'?'cc=cc.bgr*vec3(.7,.8,1.);gEm=gEm.bgr*vec3(.8,1.3,1.05);':'gEm=gEm.bgr*vec3(.8,1.3,1.05);','azul',uni);}return M;};
    return{UL,materias,tinge,deDrake,deAzul};})();
  const S2=(()=>{const PI=Math.PI,H=Math.hypot,{abs,max,min,sin,cos}=Math;
    const lados=(o,L)=>{for(const[s,n]of[[1,'E'],[-1,'D']])for(const[k,p,x,y,z]of L)o[k+n]=[/^(peito|bacia)$/.test(p)?p:p+n,[s*x,y,z]];return o;};
    const PUNHO=[7.1,5.3,2.0],DEDO=[[[12.2,5.38,2.15],[17.0,5.25,.10]],[[11.4,5.32,-1.5],[14.6,5.15,-5.8]],[[9.2,5.28,-3.0],[10.6,5.05,-8.3]],[[6.8,5.20,-3.1],[6.1,4.90,-8.4]]];
    /* ===== esqueletos ===== */
    /* a asa do Carmesim nasce em S0; aqui ela é reduzida por k e levada para S */
    const S0=[1.25,4.10,1.7];const ASA={quimera:{S:[.86,4.72,.55],k:.62},asas:{S:[.17,1.40,.30],k:.235}};
    const lev=(t,p)=>{const{S,k}=ASA[t];return p.map((v,c)=>S[c]+(v-S0[c])*k);};
    const ossAsa=(t,pai)=>[['braco',pai,...lev(t,S0)],['ante','braco',...lev(t,[3.90,5.00,.5])],['punho','ante',...lev(t,PUNHO)],...[0,1,2,3].flatMap(i=>[['f'+i,'punho',...lev(t,PUNHO)],['g'+i,'f'+i,...lev(t,DEDO[i][0])]])];
    const RAB={quimera:[[4.25,-3.0],[4.05,-3.8],[3.60,-4.6],[3.15,-5.4],[2.95,-6.25],[3.10,-7.1],[3.55,-7.85],[4.15,-8.40]]};
    const quatro=t=>{const c={bacia:[null,[0,4.05,-2.1]],peito:['bacia',[0,4.15,.3]],n1:['peito',[0,4.75,1.9]],n2:['n1',[0,5.35,2.65]],cabeca:['n2',[0,5.95,3.25]],queixo:['cabeca',[0,5.62,3.55]]};
      for(let i=0;i<7;i++)c['r'+(i+1)]=[i?'r'+i:'bacia',[0,...RAB[t][i]]];/* cabeças dos ombros: b carneiro, d dragão */for(const[l,s]of[['b',1],['d',-1]]){c[l+'1']=['peito',[s*.90,4.55,1.65]];c[l+'2']=[l+'1',[s*1.52,5.00,2.25]];c[l+'3']=[l+'2',[s*2.00,5.42,2.72]];}c.dq=['d3',[-2.08,5.42,2.88]];
      return lados(c,[['coxa','bacia',.95,3.80,-2.25],['canela','coxa',1.30,2.30,-1.45],['pe','canela',1.18,1.20,-2.95],['pata','pe',1.18,.30,-2.55],['um','peito',.95,3.75,1.45],['ra','um',1.16,2.45,.85],['mp','ra',1.10,.78,1.25],['ma','mp',1.10,.30,1.50],...ossAsa(t,'peito')]);};
    const OSQ={drake:V8.carmesim.OSSOS,quimera:quatro('quimera'),asas:lados({peito:[null,[0,1.25,.14]]},ossAsa('asas','peito'))};
    /* ===== pose ===== graus, como em carmesim/corpo.js. Patas: P[E|D] de trás e M[E|D] da frente = {p desvio, a calcanhar, solta pende no ar}.
       W[E|D] = {el sobe a asa, fx dobra a ponta, sw varre para trás, tw torce, ab 1 aberta 0 dobrada} */
    const GR=PI/180,E3=a=>eul(a[0]*GR,a[1]*GR,a[2]*GR);
    /* asa fechada, por direção: braço para trás e para cima, antebraço de volta para a frente, dedos deitados em leque ao longo do flanco */
    const dobra=s=>{const nr=V(0,1,0),nn=V(s,.30,.05),P=(a,b)=>V(s*(b[0]-a[0]),b[1]-a[1],b[2]-a[2]),d=(v,x,y,z)=>leva(v,nr,V(s*x,y,z),nn),O=[1.25,4.10,1.7],A=[3.90,5.0,.5],q={braco:d(P(O,A),.42,.62,-1),ante:d(P(A,PUNHO),.16,.34,1)};q.punho=q.ante.clone();for(let i=0;i<4;i++){q['f'+i]=d(P(PUNHO,DEDO[i][0]),.10-.02*i,-.02-.20*i,-1);q['g'+i]=d(P(...DEDO[i]),-.06,-.16-.20*i,-1);}return q;};
    let DB=null;
    const poseAsa=(C,T,W)=>{DB=DB||{1:dobra(1),[-1]:dobra(-1)};for(const[s,n]of[[1,'E'],[-1,'D']]){const w=W[n],a=1-w.ab,Q=e=>T.clone().multiply(eul(w.tw*GR,-s*w.sw*GR,s*e*GR,'ZYX')),g=(b,e)=>{const q=Q(e);if(a>.001)q.slerp(T.clone().multiply(eul(0,0,s*w.el*.12*GR)).multiply(DB[s][b]),a);C.gira(b+n,q);};
      g('braco',w.el);g('ante',w.el+w.fx);g('punho',w.el+w.fx*1.5);for(let i=0;i<4;i++){g('f'+i,w.el+w.fx*2);g('g'+i,w.el+w.fx*2.9);}}};
    const poseQ=(C,p)=>{C.zera();const Rp=n=>V(...C.def[n][1]);C.raiz=V(...p.r).add(Rp('bacia'));const q=E3(p.b);C.gira('bacia',q.clone());const B=q.clone();q.multiply(E3(p.t));C.gira('peito',q.clone());const T=q.clone();let k=T.clone();['n1','n2'].forEach(n=>{k=k.clone().multiply(E3(p.n));C.gira(n,k);});k=k.clone().multiply(E3(p.c));C.gira('cabeca',k);C.gira('queixo',k.clone().multiply(E3([p.q,0,0])));
      let r=B.clone();for(let i=0;i<7;i++){r=r.clone().multiply(E3([p.cd[0],p.cd[1]+p.cw[i],0]));C.gira('r'+(i+1),r);}
      if(C.def.b1)for(const[l,s]of[['b',1],['d',-1]]){let g=T.clone();for(let i=1;i<4;i++){g=g.clone().multiply(E3([p.ca[0]*.8,s*p.ca[1]*.7,p.ca[2]]));C.gira(l+i,g);}if(s<0)C.gira('dq',g.clone().multiply(E3([3+p.q*.8,0,0])));}
      let folga=0;const pata=(s,n,f,[a,b,c,d],pai,polo)=>{const pt=Rp(d+n).add(V(s*f.p[0],f.p[1],f.p[2])),v=Rp(c+n).sub(Rp(d+n)),qa=eul(f.a*GR,0,0);C.polos[a+n]=V(0,0,polo);const ik=doisOssos(C,a+n,b+n,c+n,pt.add(v.applyQuaternion(qa)),V(s*.12,.1,polo));C.gira(c+n,qa);C.gira(d+n,eul(min(0,f.a)*.4*GR+max(0,f.a)*.15*GR,0,0));const so=clamp(f.so||0,0,1);if(so<.01)folga=max(folga,ik.folga);else{const o=pai.clone().multiply(eul(f.g1*GR,0,s*4*GR)),o2=o.clone().multiply(eul(f.g2*GR,0,0)),o3=o2.clone().multiply(eul(f.g3*GR,0,0)),L={[a]:o,[b]:o2,[c]:o3,[d]:o3.clone().multiply(eul(18*GR,0,0))};for(const e in L)C.gira(e+n,C.rot[e+n].clone().slerp(L[e],so));}};
      for(const[s,n]of[[1,'E'],[-1,'D']]){pata(s,n,p.P[n],['coxa','canela','pe','pata'],B,1);pata(s,n,p.M[n],['um','ra','mp','ma'],T,-1);}
      poseAsa(C,T,p.W);C.aplica();return folga;};
    return{OSQ,poseAsa,poseQ};})();
  const S3=(()=>{
    /* Movimentos das montarias voadoras. Unidades da oficina, segundos, graus. f(t) devolve a pose inteira.
       As de quatro patas têm clipes próprios; o drake usa os do Carmesim; o cavalo de chama usa os do cavalo, com as asas daqui. */
    const {sin,cos,min,max,abs,PI}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},frac=x=>x-Math.floor(x);
    const Z7=[0,0,0,0,0,0,0],PA={p:[0,0,0],a:0,so:0,g1:0,g2:0,g3:0},WD={el:0,fx:0,sw:0,tw:0,ab:0};
    const mq=(o={})=>{const{P={},M={},W={},...r}=o;return{r:[0,-.12,0],b:[0,0,0],t:[0,0,0],n:[0,0,0],c:[4,0,0],q:0,cd:[0,0],cw:Z7,ca:[0,0,0],...r,P:{E:{...PA,...P.t,...P.E},D:{...PA,...P.t,...P.D}},M:{E:{...PA,...M.t,...M.E},D:{...PA,...M.t,...M.D}},W:{E:{...WD,...W.t,...W.E},D:{...WD,...W.t,...W.D}}};};
    const onda=(o,t,am,v=1)=>{o.cw=o.cw.map((x,i)=>x+am*(.4+i*.16)*sin(t*v-i*.62));return o;};
    const parado=t=>{const w=t*2*PI/8,re=sin(w*2);return onda(mq({r:[.04*sin(w),-.12+.03*re,0],t:[-.8*re,0,0],n:[1+.6*re,5*sin(w),0],c:[3,10*sin(w+.5),0],q:1+1.5*max(0,re),ca:[0,9*sin(w*2+1),0],W:{t:{el:1.5*re}}}),w,5);};
    /* andadura: fase de cada pata [traseira E, dianteira E, traseira D, dianteira D], T, passada S, tempo no chão DU, altura */
    const anda=(T,S,DU,al,F,ba,ga)=>t=>{const u=frac(t/T),w=2*PI*u,d=S*DU,pe=f=>{f=frac(f);if(f<DU){const e=f/DU;return{p:[0,0,d/2-d*e],a:22*ss(.72,1,e)};}const v=(f-DU)/(1-DU),e=v*v*(3-2*v);return{p:[0,al*sin(PI*v)**1.1,mix(-d/2,d/2,e)],a:mix(34,-10,v)*(1-ss(.85,1,v))+8*sin(PI*v)};};
      const o=mq({r:[.05*sin(w)*(ga?0:1),-.16-ba+ba*sin(w*(ga?1:2)+.6),0],b:[ga?-ga*cos(w+.4):.8*sin(w*2),ga?0:2.5*sin(w),0],t:[ga?ga*1.4*cos(w-.3):0,ga?0:-3*sin(w),0],n:[ga?-ga*.7*cos(w-.4):1.2*cos(w*2),0,0],c:[ga?2:3,0,0],ca:[ga?-ga*.6*cos(w-1):1.5*cos(w*2),0,0],q:ga?6:2,P:{E:pe(u-F[0]),D:pe(u-F[2])},M:{E:pe(u-F[1]),D:pe(u-F[3])},W:{t:{el:ga?2*sin(w):sin(w*2)}}});return onda(o,w,ga?7:4);};
    const passo=anda(1.5,2.9,.66,.42,[0,.25,.5,.75],.05,0),trote=anda(.86,4.0,.50,.62,[0,.5,.5,0],.10,0),galope=anda(.62,6.6,.32,.95,[0,.52,.10,.64],.16,6);
    /* no ar: pernas recolhidas. A batida desce aberta, com a ponta atrás; sobe dobrada no punho */
    const arP=(k=0)=>({t:{so:1,g1:62+3*k,g2:-52,g3:42}}),arM=(k=0)=>({t:{so:1,g1:34+3*k,g2:-74,g3:46}});
    const VD=.45,asa=(u,am=1)=>{const d=u<VD,x=d?u/VD:(u-VD)/(1-VD),f=d?cos(PI*x):-cos(PI*x),v=sin(PI*x);return{el:6+36*f*am,fx:(d?3+17*v:3-21*v)*am,sw:d?-7+4*v:-7+15*v,tw:d?9*v:-13*v,ab:d?1:1-.40*v*am};};
    const bate=t=>{const u=frac(t/1.35),h=-cos(2*PI*(u-.10)),a=asa(u);return onda(mq({r:[0,.32*h,0],b:[2-2.4*h,0,0],t:[1,0,0],n:[-3+1.6*h,0,0],c:[4-1.5*h,0,0],q:4,cd:[-2.5,0],ca:[6-3*h,0,0],P:arP(h),M:arM(-h),W:{t:a}}),2*PI*u-.8,5);};
    const plana=t=>{const w=t*2*PI/6;return onda(mq({r:[0,.06*sin(w),0],b:[2+sin(w),0,0],n:[-3,3*sin(w),0],c:[4,3*sin(w+.4),0],q:2,cd:[-2.5,0],ca:[8,5*sin(w*2),0],P:arP(),M:arM(),W:{t:{el:9+2*sin(w*2),fx:4+1.5*sin(w*2-.8),tw:-3,ab:1,sw:-4}}}),w*2,4);};
    const MOVQ={parado:{dur:8,laco:1,f:parado},passo:{dur:1.5,laco:1,v:2.9/1.5,f:passo},trote:{dur:.86,laco:1,v:4.0/.86,f:trote},galope:{dur:.62,laco:1,v:6.6/.62,f:galope},bate:{dur:1.35,laco:1,f:bate},plana:{dur:6,laco:1,f:plana},
      agacha:{dur:1,f:()=>mq({r:[0,-1.05,-.25],b:[-3,0,0],t:[5,0,0],n:[-4,0,0],c:[2,0,0],q:5,W:{t:{el:46,fx:8,ab:.75}}})},pisa:{dur:1,f:()=>mq({r:[0,-.85,.1],b:[3,0,0],t:[3,0,0],n:[3,0,0],c:[-2,0,0],q:6,W:{t:{el:30,fx:4,ab:.9}}})}};
    /* só as asas, para o cavalo */const di=w=>({W:{E:{...w},D:{...w}}});
    const MOVA={dobrada:t=>di({...WD,el:-4+1.2*sin(t*1.6)}),bate:t=>di(asa(frac(t/1.35))),plana:t=>di({el:10+2*sin(t*2.1),fx:4,sw:-3,tw:-3,ab:1})};
    
    /* o drake anda mais alto que o Carmesim, com os dedos da asa de pé em leque, como quem se apoia nos punhos */
    const emPe=p=>{if(p.y||p.W.E.m<.5)return p;const w=o=>({...o,ex:.42});return{...p,r:[p.r[0],p.r[1]+.38,p.r[2]],W:{E:w(p.W.E),D:w(p.W.D)}};};
    return{mq,MOVQ,MOVA,emPe};})();
  V8.voadorasCorpo={...S1,...S2,...S3,Corpo};
}
