/* ---------- V8.89zzzz — O CORPO NA TELA ----------
   Pedido de Felipe em 31/12/2026, com prancha: frio, água e sujeira, fome, sede e doença aparecem no próprio olhar e no som,
   cada um em três fases (inicial, moderada, crítica). A HUD não mostra ícone de estado: severidade e efeito ficam na ficha (C).
   Quem diz a fase é V8.estados.corpo() (89zzz-estados.js); aqui só se desenha e se toca. Documento: docs/EFEITOS-DO-CORPO.md.

   Custo: nada enquanto o corpo está inteiro. Com algum estado, uma cópia do quadro e um desenho de tela cheia, um só para todos.
   As contas de cada estado ficam atrás de um "if" do seu valor: estado que não existe não é calculado.
   "Reduzir movimento" para a onda de calor, a pulsação e a visão dupla; a cor e a beira continuam. */
corpoNaTela:{
  const E=V8.estados;if(!E||!E.corpo){console.warn('corpo na tela sem estados');break corpoNaTela;}
  const {clamp,ss,mix}=V8,W=V8.corpoTela={liga:true,s:{frio:0,agua:0,lama:0,fome:0,sede:0,doenca:0,ferro:0},junto:0,dono:null,quadros:0,erro:null,pronto:false};

  /* ================= O DESENHO ================= */
  const VERT='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const FRAG=/*GLSL*/`
  varying vec2 u;
  uniform sampler2D tQ,tG,tA,tC,tR;            /* o quadro; gelo; gotas; lama, veia e rachadura; ferrugem da armadura */
  uniform float uF,uA,uL,uH,uS,uD,uR,uT,uAsp,uMov,uAlt,uC;      /* uC: quanto os estados dividem a tela, de 0 (um só) a 1 */
  float K(float s,float a,float b,float c){return s<1.?s*a:s<2.?mix(a,b,s-1.):mix(b,c,min(s,3.)-2.);}   /* valor em cada fase, sem degrau entre elas */
  float h1(float n){return fract(sin(n*12.9898)*43758.5453);}
  float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
  /* água que escorre: cada coluna tem um fio, que desce aos arrancos e deixa rastro fino */
  vec3 fio(vec2 p,float n,float t,float q){float cx=p.x*uAsp*n,id=floor(cx),h=h1(id+n);if(h>q)return vec3(0.);
    float k=h1(id*3.7+n),v=t*(.035+.06*k)+k*9.;v=fract(v+.045*sin(v*31.));float ca=1.18-1.42*v,y=p.y-ca;
    float x=fract(cx)-.5-(.20*sin(p.y*7.+k*40.)+.07*sin(p.y*19.+k*11.));
    float l=mix(.055,.020,smoothstep(0.,.45,y))*n/14.,m=smoothstep(l,l*.35,abs(x)/ (n/9.))*smoothstep(-.004,.012,y)*smoothstep(.62,.10,y);
    vec2 g=vec2(x/(n/9.),y*.9)/.085;float c=smoothstep(1.,.75,length(g*vec2(1.,.62)));        /* a cabeça do fio, gorda */
    vec2 nn=vec2(x*8.,0.)*m;nn=mix(nn,g*.8,c);return vec3(nn,max(m*.75,c));}
  void main(){
    vec2 p=u*2.-1.;float b=pow(pow(abs(p.x),2.6)+pow(abs(p.y),2.6),.3846);      /* 0 no meio, 1 na beira, 1,3 no canto */
    vec2 d=vec2(0.),ca=vec2(0.),dv=vec2(0.);float bl=0.,kdv=0.;
    /* ---- o que entorta e borra o quadro ---- */
    float gl=0.,fl=0.,br=0.;vec2 gn=vec2(0.);
    if(uF>.01){vec2 e=vec2(1./1280.,1./720.);vec3 g=texture2D(tG,u).rgb;float q=K(uF,.25,.56,.90);
      gl=smoothstep(q,q-.08,g.r)*g.g;
      float fr=ru(u*vec2(uAsp,1.)*34.)*.55+ru(u*vec2(uAsp,1.)*11.+7.)*.45;fl=smoothstep(q+.05,q-.34,g.b)*(.35+.65*fr);br=smoothstep(q-.10,q-.42,g.b+.10*fr)*K(uF,0.,.45,1.);
      gn=vec2(texture2D(tG,u+vec2(e.x,0.)).g-texture2D(tG,u-vec2(e.x,0.)).g,texture2D(tG,u+vec2(0.,e.y)).g-texture2D(tG,u-vec2(0.,e.y)).g)*smoothstep(q,q-.10,g.r);
      d-=gn*.012;bl+=fl*K(uF,2.,4.5,7.)+smoothstep(.55,1.2,b)*K(uF,0.,2.2,3.);}
    float li=1.-uC*clamp(gl*1.3+br*.6+fl*.5,0.,1.);                     /* onde há gelo, as outras marcas não entram: cada uma no seu canto */
    float ag=0.;vec2 an=vec2(0.);
    if(uA>.01){vec3 a=texture2D(tA,u).rgb;float q=K(uA,.34,.66,1.);ag=smoothstep(.06,.11,a.b)*smoothstep(q+.02,q-.02,a.b);an=(a.rg*2.-1.)*ag;
      if(uA>1.02){float w=min(1.,uA-1.);vec3 f=fio(u,9.,uT*uMov,.55*w);vec3 f2=fio(u+vec2(.37,.2),15.,uT*uMov*1.25,.42*w);if(f2.z>f.z)f=f2;f.z*=smoothstep(.22,.55,b)*.6+.4;if(f.z>ag){an=f.xy;ag=max(ag,f.z);}}float la=li*(1.-uC*.75*(1.-smoothstep(.30,.80,b)));ag*=la;an*=la;
      d-=an*vec2(1./uAsp,1.)*.060;bl+=(1.-ag)*smoothstep(.45,1.15,b)*K(uA,0.,1.8,4.5);}
    vec3 cs=vec3(0.);if(uL+uS+uD>.01)cs=texture2D(tC,u).rgb;
    float mL=0.;if(uL>.01){float q=K(uL,.86,.50,.17);mL=smoothstep(q,q+.16,cs.r)*K(uL,.62,.88,.97)*li;li*=1.-uC*mL;}
    if(uS>.01){float w=smoothstep(.10,1.,b)*.75+.25*smoothstep(.30,-.6,p.y);
      float o=sin(u.y*74.-uT*3.1+sin(u.x*13.+uT*.9)*2.2)+.6*sin(u.y*131.-uT*4.7+u.x*21.);d+=vec2(o,.35*o)*.00135*K(uS,.55,1.5,2.1)*w*uMov;
      bl+=smoothstep(.62,1.2,b)*K(uS,0.,1.4,3.4);kdv=K(uS,0.,.10,.34)*uMov;dv=vec2(.0085+.003*sin(uT*.7),.0025*sin(uT*.53));}
    float pu=.5+.5*sin(uT*2.1)*uMov;
    if(uD>.01){float w=smoothstep(.15,1.1,b);d+=vec2(sin(u.y*7.+uT*.83)+.5*sin(u.y*15.-uT*1.3),cos(u.x*6.+uT*.71))*.0040*K(uD,.10,.75,1.9)*uMov*(.35+.65*w);
      ca=(p*vec2(1.,.55)+vec2(.35,-.12))*.0052*K(uD,.34,.95,2.5)*(.25+w);bl+=w*w*K(uD,0.,2.6,5.);}
    /* ---- o quadro ---- */
    vec2 q0=clamp(u+d,.001,.999);vec3 c=texture2D(tQ,q0).rgb;
    if(bl>.35){vec2 r=vec2(1./uAsp,1.)*bl/900.;float g=h2(gl_FragCoord.xy)*6.283;mat2 M=mat2(cos(g),sin(g),-sin(g),cos(g));vec3 s=c;
      s+=texture2D(tQ,q0+M*vec2(.35,.0)*r).rgb+texture2D(tQ,q0+M*vec2(-.25,.55)*r).rgb+texture2D(tQ,q0+M*vec2(-.40,-.62)*r).rgb+texture2D(tQ,q0+M*vec2(.52,-.70)*r).rgb+texture2D(tQ,q0+M*vec2(.86,.45)*r).rgb+texture2D(tQ,q0+M*vec2(-.95,.10)*r).rgb;c=s/7.;}
    vec3 c0=c;
    if(kdv>.01)c=mix(c,max(c*.55,.5*texture2D(tQ,q0+dv).rgb+.5*texture2D(tQ,q0-dv*.8).rgb),kdv);
    if(uD>.01){c.r=mix(c.r,texture2D(tQ,q0+ca).r,.85);c.b=mix(c.b,texture2D(tQ,q0-ca*.8).b,.85);}
    float gr=h2(gl_FragCoord.xy+floor(uT*uMov*18.)*17.3)-.5;
    /* ---- fome: a cor vai embora, o canto fecha ---- */
    if(uH>.01){float l=dot(c,vec3(.27,.60,.13));c=mix(c,l*vec3(1.01,1.,.975),K(uH,.42,.78,.95));
      float t=K(uH,.0,.16,.62)*(1.-smoothstep(.0,.72,b));c=mix(c,c*.78+.150,t);                         /* centro lavado, de olho cansado */
      float a=K(uH,.72,.50,.20),z=K(uH,1.42,1.22,.98),pl=1.+.045*uMov*K(uH,0.,.5,1.)*sin(uT*5.2)*smoothstep(-.2,1.,sin(uT*1.3));
      c*=mix(1.,smoothstep(z*pl,a,b),K(uH,.55,.86,.985));c+=gr*K(uH,.012,.040,.062)*(1.-.5*b);}
    /* ---- sede: âmbar, claro que queima, beira de barro seco ---- */
    if(uS>.01){float l=dot(c,vec3(.27,.60,.13));float k=K(uS,.30,.62,.86);c=mix(c,mix(c,vec3(l),.45)*vec3(1.17,1.,.735)+vec3(.030,.014,0.),k);
      float g=K(uS,.12,.32,.78);c+=g*smoothstep(mix(.34,.20,clamp(uS-2.,0.,1.)),.80,l)*vec3(.46,.37,.22);c=mix(c,c*.86+.10*vec3(1.,.83,.56),k*.6);
      float w=smoothstep(.55,1.18,b);c=mix(c,c*vec3(.70,.50,.30),w*K(uS,.18,.55,.72));
      float ra=cs.b*smoothstep(.66,1.12,b)*K(uS,0.,.20,1.)*li;c*=1.-.80*ra;li*=1.-uC*min(1.,ra*1.5);
      if(uS>2.){float s=(uS-2.)*(.85+.15*sin(uT*1.7)*uMov);c+=s*.30*exp(-3.2*length(vec2(p.x*uAsp*.6,p.y-.62)))*vec3(1.,.9,.68);}}
    /* ---- doença: verde de bile, veia no canto, mancha que pulsa ---- */
    if(uD>.01){float l=dot(c,vec3(.27,.60,.13)),w=smoothstep(.22,1.12,b);c=mix(c,l*vec3(.90,.98,.56)*1.02,K(uD,.12,.24,.40)+w*K(uD,.38,.42,.42));
      float m=ru(p*vec2(uAsp,1.)*2.6+vec2(uT*.05*uMov,3.))*.6+ru(p*vec2(uAsp,1.)*6.1+9.)*.4,v=smoothstep(K(uD,1.02,.74,.50),1.26,b+(m-.5)*K(uD,.12,.42,.62)+.05*pu*K(uD,.3,1.,1.));
      c=mix(c,c*vec3(.22,.21,.10),v*K(uD,.42,.72,.90));
      float ve=cs.g*smoothstep(.50,1.02,b+.06*pu)*K(uD,0.,.70,1.)*li;c=mix(c,vec3(.150,.040,.045)+c*.12,ve*(.72+.28*pu));c+=gr*K(uD,.0,.030,.045);}
    /* ---- água na lente ---- */
    if(uA>.01){float n2=dot(an,an);c=mix(c,c*1.22+.035,ag);c*=1.-ag*.42*smoothstep(.30,1.,n2)*smoothstep(-.2,.7,an.y);c+=ag*vec3(.93,.98,1.)*(.55*pow(max(0.,dot(normalize(vec3(an,.45)),normalize(vec3(-.42,.72,.42)))),26.)+.16*smoothstep(.35,.95,n2)*smoothstep(.1,-.8,an.y));
      float l=dot(c,vec3(.27,.60,.13));c=mix(c,vec3(l)*vec3(.94,1.,1.02),.05*uA);c*=1.-smoothstep(.55,1.25,b)*K(uA,.04,.14,.26);}
    /* ---- lama ---- */
    if(uL>.01){float m=mL,x=.75+.5*ru(u*vec2(uAsp,1.)*46.);
      vec3 co=mix(vec3(.122,.108,.078),vec3(.315,.280,.205),clamp(cs.r*x,0.,1.));c=mix(c,co*(.55+.75*clamp(dot(c,vec3(.33))*1.6,0.,1.)),m);
      float po=smoothstep(.72,.98,h2(floor(u*vec2(uAsp,1.)*210.)))*smoothstep(.25,.95,b)*K(uL,.16,.16,.12);c=mix(c,vec3(.34,.31,.25),po*.8);
      c=mix(c,c*vec3(.66,.61,.52),smoothstep(.45,1.2,b)*K(uL,.06,.24,.52));}
    /* ---- armadura danificada: ferrugem apagada, só nos cantos e na luz da cena. Escolha de Felipe em 31/12, depois de recusar a moldura forte e a trinca ---- */
    if(uR>.01){vec2 f=texture2D(tR,u).rg;float l=dot(c,vec3(.27,.60,.13)),ct=clamp((abs(p.x*p.y)-.42)/.5,0.,1.),q=K(uR,.17,.26,.33),v=f.r+(1.-smoothstep(0.,.35,ct))*.5;
      if(v<q+.35){vec2 r=vec2(.021,.033);float lb=.25*dot(texture2D(tQ,q0+r).rgb+texture2D(tQ,q0-r).rgb+texture2D(tQ,q0+vec2(r.x,-r.y)).rgb+texture2D(tQ,q0+vec2(-r.x,r.y)).rgb,vec3(.27,.60,.13)),lu=l*.55+lb*.45;lu=1.3*lu/(1.+1.7*lu)+.02;      /* a luz em volta, freada: a mancha não brilha no escuro nem clareia no sol */
        c=mix(c,l*vec3(1.03,.94,.84),smoothstep(q+.30,q,v)*K(uR,.22,.32,.42)*li);
        c=mix(c,(.12+1.30*f.g)*vec3(1.,.74,.53)*lu*1.10,smoothstep(q+.07,q-.07,v)*K(uR,.46,.58,.68)*li);}
      c*=1.-smoothstep(.6,1.3,b)*K(uR,.05,.12,.20);}
    /* ---- gelo, por cima de tudo ---- */
    if(uF>.01){float l=dot(c,vec3(.27,.60,.13));c=mix(c,l*vec3(.80,.93,1.10)+vec3(.012,.026,.045),K(uF,.24,.42,.60));c*=1.-K(uF,0.,.05,.24)*(1.-smoothstep(.2,1.,b));
      /* película leitosa, depois a pena de gelo, que brilha na nervura e deixa ver por trás */float lu=.50+.62*smoothstep(0.,.55,l);
      c=mix(c,vec3(.62,.735,.835)*lu,fl*K(uF,.26,.40,.50)*(1.-.30*uC));c=mix(c,vec3(.66,.775,.87)*lu,br*.55*(1.-.35*uC));
      float lz=clamp(dot(gn,vec2(-.7,1.)),-1.,1.);c=mix(c,vec3(.86,.935,1.)*(lu+.14),clamp(pow(gl,.8)*K(uF,.72,.86,.92),0.,.95)*(1.-.40*uC));c*=1.+lz*.34;c+=pow(gl,4.)*.12;}
    /* ---- mais de um estado: o meio volta a ser o mundo e a beira não fecha em preto ---- */
    if(uC>.01){c=mix(c,c0,uC*.55*(1.-smoothstep(.30,1.,b)));vec3 y=vec3(.27,.60,.13);c+=c0*max(0.,.42*uC-dot(c,y)/(dot(c0,y)+.002));}
    gl_FragColor=vec4(clamp(c,0.,1.),1.);}`;
  /*FIM-GLSL*/
  const vaz=(r,g,b)=>{const t=new THREE.DataTexture(new Uint8Array([r,g,b,255]),1,1);t.needsUpdate=true;return t;};
  const U={tQ:{value:null},tG:{value:vaz(255,0,0)},tA:{value:vaz(128,128,0)},tC:{value:vaz(0,0,0)},tR:{value:vaz(255,128,0)},uF:{value:0},uA:{value:0},uL:{value:0},uH:{value:0},uS:{value:0},uD:{value:0},uR:{value:0},uT:{value:0},uAsp:{value:1.6},uMov:{value:1},uC:{value:0},uAlt:{value:900}};
  const mat=new THREE.ShaderMaterial({uniforms:U,vertexShader:VERT,fragmentShader:FRAG,depthTest:false,depthWrite:false,toneMapped:false,fog:false}),cena=new THREE.Scene(),olho=new THREE.Camera(),folha=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat);folha.frustumCulled=false;cena.add(folha);
  let copia=null;const T0=new THREE.Vector2(),Z0=new THREE.Vector2();
  /* as quatro folhas chegam uma vez, quando o corpo começa a sentir alguma coisa (ou seis segundos depois de entrar no jogo) */
  let pedindo=false;const pede=()=>{if(pedindo||!window.__pacote)return;pedindo=true;__pacote('corpo-tela').then(async p=>{const abre=async(n,mi)=>{const s=/^data:/.test(p[n])?p[n]:'data:image/png;base64,'+p[n],i=new Image();i.src=s;await i.decode();const t=new THREE.Texture(i);t.colorSpace=THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;renderer.initTexture(t);return t;};
      U.tG.value=await abre('gelo');U.tA.value=await abre('agua');U.tC.value=await abre('corpo');U.tR.value=await abre('ferrugem');W.pronto=true;}).catch(e=>{W.erro=e.message;console.warn('corpo na tela',e);});};
  const ativo=()=>{const s=W.s;return s.frio+s.agua+s.lama+s.fome+s.sede+s.doenca+s.ferro>.02;};
  const pinta=mesmo=>{const g=renderer.getDrawingBufferSize(Z0),w=g.x,h=g.y;if(!copia||copia.image.width!==w||copia.image.height!==h){if(copia)copia.dispose();copia=new THREE.FramebufferTexture(w,h);copia.minFilter=copia.magFilter=THREE.LinearFilter;copia.colorSpace=THREE.NoColorSpace;U.tQ.value=copia;}
    const s=W.s;U.uF.value=s.frio;U.uA.value=s.agua;U.uL.value=s.lama;U.uH.value=s.fome;U.uS.value=s.sede;U.uD.value=s.doenca;U.uR.value=s.ferro;U.uC.value=W.junto;U.uAsp.value=w/h;U.uAlt.value=h;U.uMov.value=settings.reduceMotion?0:1;U.uT.value=(performance.now()/1000)%3600;
    if(!mesmo)renderer.copyFramebufferToTexture(T0.set(0,0),copia);
    const ac=renderer.autoClear,sa=renderer.shadowMap.autoUpdate,sn=renderer.shadowMap.needsUpdate,ar=renderer.info.autoReset;renderer.autoClear=false;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=false;renderer.info.autoReset=false;
    try{V8.renderCru.call(renderer,cena,olho);}finally{renderer.autoClear=ac;renderer.shadowMap.autoUpdate=sa;renderer.shadowMap.needsUpdate=sn;renderer.info.autoReset=ar;}W.quadros++;};
  /* só depois de um quadro do mundo que foi mesmo desenhado: na tela de passagem o jogo pula quadros, e pintar por cima do nada apagaria a imagem */
  {const r=renderer.render;renderer.render=function(sc,c){if(sc!==scene||c!==camera||renderer.getRenderTarget())return r.apply(this,arguments);const f=renderer.info.render.frame,q=r.apply(this,arguments);
    if(W.liga&&started&&!player.dead&&W.pronto&&renderer.info.render.frame!==f&&!renderer.getRenderTarget()&&ativo())try{pinta();}catch(e){W.liga=false;W.erro=e.message;console.warn('corpo na tela',e);}return q;};}

  /* ================= QUANTO DE CADA UM ================= a fase muda por limite; a imagem vai atrás devagar, sem degrau */
  W.repinta=()=>pinta(true);/* só para as fotos de teste: outro estado sobre o mesmo quadro */
  /* Regra de Felipe em 01/01/2027: estados empilhados não podem quebrar a imersão. É a mesma do som, um dono só.
     O dono é o mais forte; no empate, a ordem de VEZ. Acompanhado, ele cede um pouco; o segundo nunca passa do desenho da fase 1 e os outros, um resto de cor. Sozinho, nada muda.
     Água e lama contam como um. fora: o que também pinta a beira e não passa por aqui (dor, veneno, calor). O número certo de cada um continua na ficha. */
  const VEZ={doenca:.05,frio:.04,sede:.03,fome:.02,agua:.01,ferro:0},PARTE=[[1,3],[.45,1],[.28,.75],[.18,.45]];
  W.reparte=(t,fora=0)=>{const q={};for(const k in W.s){const g=k==='lama'?'agua':k;q[g]=Math.max(q[g]||0,t[k]||0);}
    const pesa=k=>q[k]+VEZ[k]+(k===W.dono?.15:0)/* quem manda só passa a vez a quem for claramente pior */,L=Object.keys(q).filter(k=>q[k]>.02).sort((a,b)=>pesa(b)-pesa(a));W.dono=L[0]||null;let soma=fora;for(const k of L.slice(1))soma+=Math.min(1,q[k]);const junto=L.length?Math.min(1,soma/1.5):0,r={};
    for(const k in W.s){const g=k==='lama'?'agua':k,i=Math.min(L.indexOf(g),3),v=t[k]||0;r[k]=i<0?0:i?Math.min(v*PARTE[i][0],PARTE[i][1]):v*(1-.22*junto);}return{s:r,junto};};
  const beira=()=>clamp((player.pain||0)/100,0,1)+(V8.estados.beira?V8.estados.beira():0);
  let desde=0;const segue=dt=>{if(!started)return;desde+=dt;const s=W.s,vivo=player.dead?0:1,P=W.reparte(E.corpo().tela,beira());W.junto+=(P.junto-W.junto)*Math.min(1,dt*.7);if(W.junto<.004)W.junto=0;for(const k in s){const a=vivo*P.s[k],v=s[k];s[k]=Math.abs(a-v)<.004?a:v+(a-v)*Math.min(1,dt*(a>v?k==='ferro'?2.2:.55:.9));/* a armadura cede de uma vez */}
    if(!pedindo&&(desde>6||ativo()))pede();};
  W.ja=()=>{const P=W.reparte(E.corpo().tela,beira());Object.assign(W.s,P.s);W.junto=P.junto;pede();};/* testes e console: sem esperar a imagem chegar */
  {const o=V8.tickWorld;V8.tickWorld=function(dt){o(dt);segue(Math.min(dt,.2));};}
  /* ================= O QUE SE OUVE =================
     Regra de Felipe em 31/12: o som ilustra o estado e não cansa. Um sinal quando a fase piora; depois, só de vez em quando, e cada vez mais raro enquanto nada muda.
     Com mais de um estado, um dono só: a fase mais alta e, no empate, a ordem de PESO. Os outros dão um sinal baixo ao piorar e calam. Nunca dois sinais em menos de PAUSA segundos.
     Só gravação que o jogo já tinha, ou corte dela (ferramentas/som/corpo.py). A boca é uma só: tosse e fôlego passam por V8.corpoSom.diz, onde a dor vem na frente.
     No perigo tudo isso cala: criatura que ameaça se ouve primeiro. */
  const R=Math.random,X=W.som={liga:true,n:{},laco:{},log:[],dono:null},tem=n=>!!(realAudio.ready&&(realAudio.buffers[n]||realAudio.buffers[n+'1']));
  const conta=(n,ok)=>{if(ok){X.n[n]=(X.n[n]||0)+1;X.log.push(n);if(X.log.length>60)X.log.shift();}return ok;};
  const diz=(n,v,p,rate=1)=>tem(n)&&V8.corpoSom&&V8.corpoSom.diz?conta(n,V8.corpoSom.diz(n,v,p,rate)):false,toca=(n,v,o={})=>tem(n)?conta(n,V8.som(n,player.pos.x,player.pos.z,{v,ref:9,prio:0,bus:'corpo',livre:1,...o})):false;
  /* fundo do dono: vento na roupa, zumbido, voz que não existe. Entra com a fase e quase some depois de meio minuto */
  const G={},laco=(n,alvo,rate=1,corte=16000,bus='ambiente')=>{X.laco[n]=+alvo.toFixed(3);let q=G[n];if(!q){if(alvo<=.002)return;const b=realAudio.buffers[n]||realAudio.buffers[n+'1'];if(!b)return;const g=audioCtx.createGain(),f=audioCtx.createBiquadFilter();g.gain.value=0;f.type='lowpass';f.frequency.value=corte;f.connect(g);if(bus==='ambiente'&&ambMaster)g.connect(ambMaster);else{g.bus=bus;g.connect(audioCtx.destination);}q=G[n]={g,bus,fio:V8.fio(b,f,rate,g.gain)};}
    q.g.gain.setTargetAtTime(alvo*(q.bus==='ambiente'?1:settings.volume),audioCtx.currentTime,alvo>.002?2.4:1.6);};
  const NUNCA=1e9,PAUSA=22,PESO={doenca:5,frio:4,sede:3,fome:2,agua:1},VOLTA={frio:[0,NUNCA,100,60],fome:[0,NUNCA,110,65],sede:[0,NUNCA,95,55],doenca:[0,NUNCA,90,60],agua:[0,NUNCA,NUNCA,150]};
  const voz={};for(const k in PESO)voz[k]={f:0,novo:0,t:NUNCA,n:0};
  /* de quanto em quanto tempo o dono volta: varia, e estica até o triplo enquanto a fase é a mesma */const espera=(k,f,n)=>VOLTA[k][f]*(.8+R()*.4)*(1+.5*Math.min(4,n));
  let folga=0,pulso=0,bate=0,passos=0,pe=0,peT='',tq=0,B=null,abaf=0,idade=0,chac=0;
  const FAZ={/* m: 1 para o dono, menos para quem só avisa */
    frio(f,m){return f===1?diz('respExausta',.15*m,1,1.06):f===2||R()<.5?toca('dentes',[0,0,.32,.42][f]*m):diz('respExausta',.28*m,2,.86);},
    fome(f,m){return toca('roncoFome',[0,.26,.40,.54][f]*m,{rate:f>2?.9:1});},
    sede(f,m){return f===3&&R()<.25?diz('vozTosse',.22*m,2,1.06):diz('respSeca',[0,.15,.26,.36][f]*m,2,f>2?1.08:1);},
    doenca(f,m){const ok=diz('vozTosse',[0,.30,.44,.54][f]*m,3,f>2?.94:1);if(ok&&f>1&&m===1)setTimeout(()=>{if(started&&!player.dead&&!V8.pausa)toca('vozTosse',.36,{rate:(.92+R()*.1)*.91});},640+R()*200);return ok;},
    agua(f,m){return B.molhado||player.wet>15?toca('gotaMina1',[0,.14,.20,.26][f]*m,{de:R()*12,dur:.9}):f>1?diz('respGasta',.15*m,1,.88):true;}};
  /* o item que quebra: [gravação, volume, altura, atraso em ms]. Metal: chapa que estala, depois a que solta, depois a que parte e cai. Couro e pano: costura que abre e rasga */
  const QUEBRA={metal:[0,[['chapa1',.42,.84,0],['malha2',.30,.9,70]],[['chapa4',.62,.70,0],['corrente2',.30,.92,110],['chapa2',.26,1.05,330]],[['armaMetalGrave1',.85,.78,0],['chapa3',.80,.60,25],['correnteSolta',.42,.9,240],['chapa1',.46,1.12,520],['chapa2',.30,1.22,760]]],
    couro:[0,[['couro2',.46,.8,0],['tabuaRange1',.16,1.3,60]],[['rasga1',.72,1.05,0],['couro4',.34,.8,220]],[['rasga1',.95,.80,0],['galhoParte2',.42,.8,40],['couro1',.44,.7,300],['corrente1',.16,1.25,420]]]};
  const quebra=W.quebra=(f,metal)=>{for(const[n,v,r,at]of QUEBRA[metal?'metal':'couro'][f]||[]){const vai=()=>{if(started&&!V8.pausa)toca(n,v,{rate:r*(.97+R()*.06),prio:2});};at?setTimeout(vai,at):vai();}};W.QUEBRA=QUEBRA;let ferroId=null,ferroV=0,ferroF=0;
  const ouve=dt=>{if(!X.liga||!audioCtx||!realAudio.ready||!started)return;const vivo=!player.dead,sub=V8.nado&&V8.nado.sub>.5;
    if((tq-=dt)<=0){const pt=.3-tq;tq=.3;B=E.corpo();const m=vivo&&!sub?1:0;let d=null;
      for(const k in voz){const v=voz[k],f=B[k];if(f>v.f){v.novo=45;v.n=0;v.t=espera(k,f,0);}else if(f<v.f){v.n=0;v.novo=0;v.t=f?espera(k,f,1):NUNCA;}v.f=f;if(v.novo>0)v.novo-=pt;if(f&&(!d||f*10+PESO[k]>voz[d].f*10+PESO[d]))d=k;}
      const id=d?d+B[d]:null;if(id!==X.dono){X.dono=id;idade=0;bate=d&&B[d]>2&&d!=='doenca'&&d!=='agua'?9:0;}else idade+=pt;
      const some=m*mix(1,.22,ss(10,32,idade)),f=d?B[d]:0;laco('ventoFresta',d==='frio'?some*[0,.04,.08,.13][f]:0,.9,1500);laco('zumbido',d==='fome'&&f>2?some*.04:0,.5,9000,'corpo');laco('sussurro',d==='doenca'&&f>2?some*.06:0,.7,1500,'corpo');abaf=m*(d==='doenca'&&f>2&&idade<40?1:0);}
    if(!vivo)ferroId=null;if(!vivo||sub||!B)return;const perigo=V8.duck>.25;folga-=dt;chac-=dt;
    /* o coração: umas batidas quando a fase 3 chega e quando o sinal volta, nunca sem parar */
    const co={sede3:[.62,.30,1.18],fome3:[1.05,.26,.92],frio3:[1.75,.28,.80]}[X.dono];if(co&&bate>0&&!perigo&&(pulso-=dt)<=0){pulso=co[0]*(.95+R()*.1);bate--;toca('coracao',co[1]*Math.min(1,bate/4+.25),{rate:co[2],prio:-1});}
    /* a armadura: estala quando muda de fase, chacoalha quando leva golpe já frouxa. Trocar ou consertar não faz barulho aqui */
    {const a=B.armadura,v=a.v;if(a.id===ferroId&&v>ferroV+.01&&v-ferroV<6/* golpe tira um ponto; salto maior é morte ou jogo carregado */){if(B.ferro>ferroF)quebra(B.ferro,a.metal);else if(B.ferro>1&&chac<=0){chac=5;toca(a.metal?'chapa':'couro',.22+.06*(B.ferro>2),{rate:a.metal?.72+R()*.2:.8,prio:1});}}ferroId=a.id;ferroV=v;ferroF=B.ferro;}
    /* o pé: só um som por cima do passo do chão, o mais forte. Nos primeiros dez passos dá para ouvir; depois, um em sete */
    const P=V8.somVivo?V8.somVivo.passos|0:0;if(P!==passos){passos=P;const q=B.agua>1?B.imundo?'passoLama':'passoPoca':B.ferro>2?B.armadura.metal?'malha5':'couro':'';if(q!==peT){peT=q;pe=0;}if(q&&(++pe<=10?pe%2:pe%(B.agua>1?7:16)===0))toca(q,q==='passoLama'?.15+.07*(B.agua>2):q==='passoPoca'?.15:.13,{prio:-1,rate:.84+R()*.12});}
    if(perigo||folga>0)return;const d=X.dono&&X.dono.slice(0,-1);if(!d)return;const v=voz[d];v.t-=dt;
    let k=v.novo>0||v.t<=0?d:null;if(!k&&v.f<3)for(const o in voz)if(o!==d&&voz[o].novo>0&&(!k||voz[o].f>voz[k].f))k=o;if(!k)return;const q=voz[k],volta=q.novo<=0;
    if(FAZ[k](q.f,k===d?1:.6)){if(volta&&k===d&&q.f>2)bate=5;q.novo=0;q.n++;q.t=espera(k,q.f,q.n);folga=PAUSA;}else folga=1.5;};
  {const o=updateAmbient;updateAmbient=function(dt){o(dt);if(dt>0)ouve(Math.min(dt,.1));};}
  /* febre alta: o mundo fica do outro lado da parede. A voz e o golpe perto continuam inteiros */
  {const o=V8.tickMesa;let ant=0;if(o)V8.tickMesa=function(dt){o(dt);const m=V8.mesa;if(!m||!m.agua||!audioCtx||V8.nado&&V8.nado.sub>.5||abaf===ant)return;ant=abaf;for(const f of m.agua)if(f!==m.casa)f.setTargetAtTime(abaf?4200:20000,audioCtx.currentTime,.9);};}

  /* ================= PARA TESTAR ================= "corpo fome 2", "corpo tudo 1", "corpo limpo". Mexe nos valores de verdade: a ficha, a tela, o som e o efeito vão juntos */
  const O=V8.oficio,POE={frio:f=>{player.cold=[0,54,72,96][f];},agua:f=>{player.wet=[0,30,85,100][f];O.suj=[0,O.limite()*.7,O.limite()*.9,100][f];},fome:f=>{player.hunger=[100,26,13,1.5][f];},sede:f=>{player.thirst=[100,26,13,1.5][f];},
    doenca:f=>{player.diseases.length=0;if(f){const c=player.classe;player.classe=null;contractDisease('febre');player.classe=c;for(const d of player.diseases)d.t=[0,120,400,800][f];}},
    armadura:f=>{const id=player.armor;armorDur[id]=armorMaxDur(id)*[1,.36,.14,0][f];if(f&&ARMORS[id].prot>0&&X.liga)quebra(f,ARMORS[id].metal>=.5);}},SIN={agua:'agua','água':'agua',sujeira:'agua',lama:'agua',gelo:'frio',congelamento:'frio','doença':'doenca',febre:'doenca',ferrugem:'armadura',ferro:'armadura'};
  W.poe=(k,f)=>{for(const n of k==='tudo'?Object.keys(POE):[k])POE[n](f);};
  if(V8.console&&V8.console.C)V8.console.C.corpo={g:'Personagem',d:'põe frio, água e sujeira, fome, sede, doença ou armadura gasta na fase que você quiser',u:'corpo <frio | agua | fome | sede | doenca | armadura | tudo | limpo> <0-3>',op:()=>[...Object.keys(POE),'tudo','limpo'],f:a=>{const D=V8.console.diz,k=SIN[a[0]]||a[0];if(k==='limpo'){W.poe('tudo',0);return D('Corpo inteiro.');}
    if(!k||!(POE[k]||k==='tudo')){const C=E.corpo();return D('frio '+C.frio+'/3  ·  água e sujeira '+C.agua+'/3  ·  fome '+C.fome+'/3  ·  sede '+C.sede+'/3  ·  doença '+C.doenca+'/3  ·  armadura '+C.ferro+'/3','m');}const f=Math.max(0,Math.min(3,a[1]===undefined?2:+a[1]|0));if(V8.console.S.god)D('O modo deus cura o corpo a cada quadro. Desligue com "god".','e');W.poe(k,f);D(k+' na fase '+f+'. A imagem chega em alguns segundos.');}};
}
