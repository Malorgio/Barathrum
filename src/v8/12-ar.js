/* ---------- V8.2b — O AR: névoa em camadas, bíblia por bioma ----------
   Uma conta por pixel, dentro do shader que já roda; nenhuma folha transparente.
   1 distância · 2 altura (assenta no vale, poupa torre e monte) · 3 muralha do
   anel dos sinos · 4 seis bolsões vivos (lago, túmulos, criatura, sangue; o fogo
   usa valor negativo e abre clareira) · 5 luz do astro atravessando a névoa. */
{
  const C=h=>new THREE.Color(h),{mix,ss,clamp}=V8,v4=()=>({x:0,y:0,z:0,w:0}); // objeto puro: partilhado por referência entre materiais
  const A={uNa:{value:v4()},uNb:{value:v4()},uNc:{value:v4()},uNs:{value:v4()},uNl:{value:v4()},uNg:{value:v4()}};for(let i=0;i<6;i++)A['uB'+i]={value:v4()};
  V8.arU=A;  for(const k in THREE.ShaderLib){const u=THREE.ShaderLib[k].uniforms;if(u&&u.fogColor)for(const q in A)u[q]=A[q];}
  const K=THREE.ShaderChunk;
  K.fog_pars_vertex='#ifdef USE_FOG\nvarying float vFogDepth;varying vec3 vFogR;\n#endif';
  K.fog_vertex='#ifdef USE_FOG\nvFogDepth=-mvPosition.z;vFogR=mvPosition.xyz*mat3(viewMatrix);\n#endif';
  K.fog_pars_fragment=`#ifdef USE_FOG
   uniform vec3 fogColor;varying float vFogDepth;varying vec3 vFogR;
   uniform vec4 uNa,uNb,uNc,uNs,uNl,uNg,uB0,uB1,uB2,uB3,uB4,uB5;
   #ifdef FOG_EXP2
   uniform float fogDensity;
   #else
   uniform float fogNear;uniform float fogFar;
   #endif
   float nvB(vec4 b,vec3 p){if(b.w==0.)return 0.;vec2 q=p.xz-b.xy;return b.w*exp(-dot(q,q)/(b.z*b.z));}
  #endif`;
  /* uNa: densidade da altura, queda, y0, t · uNb: cor da névoa baixa, muralha · uNc: raio da muralha, sol.xyz · uNs: cor do sol·força · uNl: queda dos bolsões */
  K.fog_fragment=`#ifdef USE_FOG
   {float d=length(vFogR);vec3 wp=cameraPosition+vFogR;
    #ifdef FOG_EXP2
    float f0=1.-exp(-fogDensity*fogDensity*d*d);
    #else
    float f0=smoothstep(fogNear,fogFar,d);
    #endif
    /* a névoa pesa embaixo: o que sobe acima do olho sai dela aos poucos, e o cume lê */f0*=1.-.58*smoothstep(10.,130.,wp.y-cameraPosition.y);
    float n=.5+.25*sin(wp.x*.071+uNa.w*.21+sin(wp.z*.043-uNa.w*.13)*1.7)+.25*sin(wp.z*.089-uNa.w*.17+wp.x*.037);
    float ya=clamp(cameraPosition.y-uNa.z,-6.,60.)*uNa.y,yb=clamp(wp.y-uNa.z,-6.,60.)*uNa.y,dy=yb-ya;
    float I=abs(dy)<.01?exp(-ya):(exp(-ya)-exp(-yb))/dy;
    float tau=uNa.x*d*I*(.45+n*1.1);
    float low=exp(-max(0.,wp.y-uNl.x-(n-.5)*.8)*uNl.y),px=min(d*.16,1.);
    /* os seis bolsões uma vez só: a soma serve à névoa que entra e à que se abre */float bs=nvB(uB0,wp)+nvB(uB1,wp)+nvB(uB2,wp)+nvB(uB3,wp)+nvB(uB4,wp)+nvB(uB5,wp);
    tau+=max(0.,bs*(.35+1.3*n))*low*px;
    if(uNb.w>0.){float r=length(wp.xz-vec2(0.,-2.));tau+=uNb.w*smoothstep(uNc.x,uNc.x+26.,r+n*7.)*exp(-max(0.,wp.y-uNl.x-2.)*.16);}
    float op=min(bs,0.);
    tau*=exp(op*1.6);
    float f1=1.-exp(-tau),s=max(dot(vFogR/max(d,.001),uNc.yzw),0.);
    vec3 c=mix(fogColor,uNb.xyz,f1/(f1+f0*.9+.001));c+=uNs.xyz*(s*s*.22*uNg.w*2.+pow(s,5.)*.45+pow(s,24.)*.4)*(f0*.5+f1*.5);
    float fT=clamp(1.-(1.-f0)*(1.-f1),0.,uNs.w);${new URLSearchParams(location.search).get('serra')!=='velha'?`
    #ifdef FOG_EXP2
    /* as serras novas: em dia aberto o morro perto não pode ter mais névoa que a serra atrás dele; ela fica no fundo do vale. Com tempo fechado a névoa volta inteira e só cede no alto do morro */
    fT=mix(min(fT,mix(.60,.27+.22*uNg.w,smoothstep(5.,32.,wp.y))),fT*mix(1.,.66,smoothstep(40.,130.,wp.y)),smoothstep(.0085,.0150,fogDensity));
    #endif`:''}
    /* a poeira do lugar tinge o que está longe antes de cobrir: a luz e a sombra ficam, a cor de cada textura se aproxima da cor do ar */
    if(uNg.w>0.){float lu=dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722));gl_FragColor.rgb=mix(gl_FragColor.rgb,uNg.xyz*lu,uNg.w*(1.-exp(-d*.0125)));}
    gl_FragColor.rgb=mix(gl_FragColor.rgb,c,fT);}
  #endif`;
  V8.ar=A;

  /* ================= BÍBLIA ATMOSFÉRICA =================
     cor do ar por hora (dia, crepúsculo, noite), k: quanto manda sobre a hora,
     d: densidade ao longe, h/q: névoa baixa e queda, sol/ceu: luz, exp: exposição,
     p: partícula, abafa/eco: som, frio: peso no corpo */
  V8.BIOMAS={
    vale:     {nome:'O vale aberto',conta:'O mundo que sobrou.',c:[0xa9ada6,0x9a7f6c,0x27303e],k:.15,d:1,h:.004,q:.20,sol:1,ceu:1,exp:1,p:['cinza',.25],abafa:.1,eco:.14},
    vila:     {nome:'Vila e anel de sinos',conta:'Segurança emprestada. Calor humano cercado.',x:0,z:0,r:44,c:[0xc0b296,0xc08a5c,0x3b3128],k:.34,d:.62,h:.0015,q:.30,sol:1.04,ceu:1.04,exp:1.02,p:['po',.5],abafa:0,eco:.22,muro:1},
    bosque:   {nome:'Bosque antigo',conta:'Território alheio. A natureza não negocia.',x:-116,z:60,r:64,c:[0x66785a,0x4c5840,0x141d1b],k:.62,d:1.7,h:.030,q:.42,sol:.66,ceu:1.15,exp:1.32,p:['esporo',1],abafa:1,eco:.10,cedo:1},
    morto:    {nome:'Bosque morto',conta:'Aqui parou de crescer.',x:68,z:-8,r:32,c:[0x8f8876,0x7c6754,0x211f24],k:.45,d:1.4,h:.016,q:.36,sol:.8,ceu:.92,exp:1,p:['cinza',.8],abafa:.5,eco:.14},
    lago:     {nome:'Lago sinistro',conta:'O que foi jogado e não voltou.',x:34,z:42,r:27,c:[0x93a3a8,0x77818c,0x1e2a35],k:.58,d:1.5,h:.012,q:.55,sol:.8,ceu:1,exp:1,p:['vapor',.8],abafa:.6,eco:.34,som:1},
    cemiterio:{nome:'Cemitério',conta:'O sol respeita o muro. Um nome riscado que alguém ainda lê.',x:-56,z:30,r:29,c:[0x8b8f8d,0x777478,0x262b33],k:.68,d:1.5,h:.040,q:.95,sol:.42,ceu:1.16,exp:.98,p:['terra',.6],abafa:.35,eco:.16},
    planicie: {nome:'Planície de cinza',conta:'O mundo que não se importa.',x:104,z:98,r:88,c:[0xd0cdc6,0xb89a86,0x3a393f],k:.80,d:1.75,h:.010,q:.10,sol:1.16,ceu:1.06,exp:1.02,p:['vento',1],abafa:0,eco:.06},
    campos:   {nome:'Campos do sul',conta:'Alguém semeou. Ninguém colheu.',x:-22,z:74,r:36,c:[0xcdb27a,0xbf8650,0x2e2b2c],k:.60,d:1.25,h:.008,q:.42,sol:1.02,ceu:1,exp:1,p:['po',.7],abafa:0,eco:.08},
    montanha: {nome:'Montanha nevada',conta:'Altura e julgamento.',x:-130,z:-108,r:74,c:[0xb9cbdc,0x9a9fc0,0x33445f],k:.66,d:1.15,h:.018,q:.10,sol:1.12,ceu:1.22,exp:.94,p:['neve',1],abafa:.2,eco:.5,frio:1},
    vale2:    {nome:'Vale do Rei Afogado',conta:'O reino que afundou sem morrer.',x:16,z:128,r:48,c:[0x7f9184,0x6d7a70,0x1c2a2a],k:.72,d:1.9,h:.040,q:.48,sol:.5,ceu:.98,exp:1,p:['vapor',1],abafa:.8,eco:.4,som:1},
    castelo:  {nome:'Castelo em ruínas',conta:'Poder que caiu e ainda cobra.',x:135,z:-100,r:50,c:[0xa8906e,0x96694e,0x302a2c],k:.74,d:2.0,h:.014,q:.30,sol:1.1,ceu:.86,exp:1,p:['pedra',.9],abafa:.1,eco:.55},
    catedral: {nome:'Adro da catedral',conta:'Céu de chumbo. A fé virou barricada.',x:0,z:-60,r:34,c:[0x82868e,0x72656c,0x23262f],k:.55,d:1.5,h:.014,q:.20,sol:.6,ceu:.94,exp:.97,p:['cinza',.6],abafa:.1,eco:.6},
    pedras:   {nome:'Círculo Ancestral',conta:'Preço mais velho que o pacto.',x:92,z:30,r:33,c:[0xa3a3b4,0x93809a,0x2e2f48],k:.72,d:1.35,h:.006,q:.4,sol:.9,ceu:1.2,exp:1.03,p:['polen',1],abafa:.9,eco:.3,anel:1},
    estrada:  {nome:'Estrada morta',conta:'Gente que escolheu o risco.',x:14,z:74,r:24,c:[0xb09a7c,0xa0785a,0x2b2627],k:.40,d:1.1,h:.012,q:.5,sol:.95,ceu:.95,exp:1,p:['terra',.8],abafa:0,eco:.08},
    covil:    {nome:'Encosta do covil',conta:'O ar já foi respirado por algo maior.',x:-154,z:-56,r:36,c:[0xa5907c,0x9a6650,0x35262a],k:.60,d:1.4,h:.012,q:.2,sol:.8,ceu:.9,exp:.98,p:['cinza',1.2],abafa:.2,eco:.5},
    mar:      {nome:'Costa e mar',conta:'A ilha acaba aqui. A névoa, não.',x:0,z:0,r:1,c:[0xb4bfc2,0xa98f80,0x232f3c],k:.62,d:.30,h:.003,q:.22,sol:1.05,ceu:1.12,exp:1.02,p:['vento',.18],abafa:0,eco:.10,frio:.35},
    ukhumar:  {nome:'Ukhumar',conta:'Água é lei. O resto é areia.',x:0,z:0,r:1,c:[0xcdb48c,0xc08a58,0x2b2a33],k:.66,d:.34,h:.0008,q:.30,sol:1.14,ceu:1.04,exp:1.02,p:['po',.8],abafa:0,eco:.18},
    aurelia:  {nome:'Aurelia',conta:'Tudo aqui tem preço, até o sol.',x:0,z:0,r:1,c:[0xc6bba2,0xc0875a,0x2a2c38],k:.6,d:.36,h:.0009,q:.30,sol:1.12,ceu:1.04,exp:1.04,p:['po',.6],abafa:0,eco:.24},
    derradeira:{nome:'Derradeira',conta:'A última porta antes da névoa.',x:0,z:0,r:1,c:[0x98a2aa,0x8a828a,0x222b38],k:.62,d:.42,h:.0021,q:.26,sol:.88,ceu:1.0,exp:1.03,p:['cinza',.22],abafa:.05,eco:.2},
    nevoeiro: {nome:'Vila do Nevoeiro',conta:'Três estradas e uma sopa quente.',x:0,z:0,r:1,c:[0xb3bcc0,0xb0957e,0x25303c],k:.58,d:.46,h:.0020,q:.42,sol:1.06,ceu:1.04,exp:1.04,p:['vapor',.25],abafa:.08,eco:.16},
    /* três cidades que respiravam o ar da terra em volta (26/12). O centro entra em 89zya */
    ferrugal: {nome:'Ferrugal',conta:'O vale já foi verde. A fuligem lembra.',x:0,z:0,r:1,c:[0xa39384,0xae6a42,0x2c2424],k:.64,d:1.0,h:.0045,q:.16,sol:.94,ceu:.96,exp:1.02,p:['cinza',.55],abafa:.1,eco:.34},
    hrafnvik: {nome:'Hrafnvik',conta:'O paredão guarda o frio e devolve a voz.',x:0,z:0,r:1,c:[0x9db0bf,0x9d929c,0x24344a],k:.62,d:.9,h:.0060,q:.17,sol:.92,ceu:1.04,exp:.96,p:['neve',.22],abafa:.1,eco:.5,frio:.3},
    salmoura: {nome:'Salmoura',conta:'O sal entra na roupa, na madeira e na conversa.',x:0,z:0,r:1,c:[0xb4bfbd,0xc08a62,0x22303c],k:.66,d:1.0,h:.1100,q:.50,sol:1.06,ceu:1.06,exp:1.03,p:['vapor',.45],abafa:.05,eco:.14},
    /* as terras da ilha (26/12): cada uma com o seu ar. O peso vem do relevo, não de um círculo */
    gelo:     {nome:'Terra do gelo',conta:'O frio não odeia ninguém. Só espera.',x:0,z:0,r:1,c:[0x9fbad2,0xa89aa4,0x24364c],k:.66,d:1.1,h:.005,q:.20,sol:.92,ceu:1.02,exp:.86,p:['neve',.30],abafa:.1,eco:.2,terra:1},
    areia:    {nome:'Terra seca',conta:'O vento guarda o que a água largou.',x:0,z:0,r:1,c:[0xcfb58c,0xbf8a5c,0x2d2b32],k:.66,d:1,h:.003,q:.20,sol:1.10,ceu:1,exp:1.02,p:['po',.8],abafa:0,eco:.10,terra:1},
    cinza:    {nome:'Terra queimada',conta:'O fogo passou. A fuligem ficou.',x:0,z:0,r:1,c:[0x9c8f82,0xa0603e,0x2a2528],k:.68,d:1.2,h:.006,q:.20,sol:.92,ceu:.94,exp:1,p:['cinza',.7],abafa:.2,eco:.10,terra:1},
    brejo:    {nome:'Brejo',conta:'O chão bebe devagar.',x:0,z:0,r:1,c:[0x8b9a7c,0x97845a,0x1a2824],k:.64,d:1.2,h:.012,q:.34,sol:.88,ceu:1.02,exp:1.02,p:['vapor',.45],abafa:.4,eco:.12,terra:1},
    mata:     {nome:'Mata da ilha',conta:'Entra-se fácil.',x:0,z:0,r:1,c:[0x8fa083,0xb0875a,0x18241f],k:.56,d:1.05,h:.006,q:.30,sol:.95,ceu:1.05,exp:1.05,p:['esporo',.45],abafa:.5,eco:.10,terra:1},
    capim:    {nome:'Campo aberto',conta:'O mundo que sobrou.',x:0,z:0,r:1,c:[0xc0b48a,0xc88a54,0x28323e],k:.48,d:1,h:.004,q:.20,sol:1.04,ceu:1,exp:1,p:['po',.30],abafa:.1,eco:.14,terra:1},
    /* a mata alagada da foz (16zo): escura de dia, com vapor rente à água */
    afogada:  {nome:'Mata Afogada',conta:'O rio parou aqui. O resto também.',x:0,z:0,r:1,c:[0x6d785c,0x7d6a48,0x141c18],k:.70,d:2.3,h:.030,q:.48,sol:.55,ceu:.80,exp:1.02,p:['vapor',.7],abafa:.7,eco:.20,terra:1},
    fundo:    {nome:'Névoa profunda',conta:'O acordo em pessoa.',x:-60,z:64,r:30,c:[0x8d8a80,0x7f7672,0x2d2b31],k:.92,d:3.4,h:.055,q:.12,sol:.22,ceu:1.12,exp:1,p:['sobe',1.2],abafa:1.4,eco:.5,semnome:1}};
  const BL=Object.entries(V8.BIOMAS).filter(([k])=>k!=='vale').map(([id,b])=>(b.id=id,b));V8.BIOMAS.vale.id='vale';
  /* interiores: cor, névoa, altura no chão, partícula */
  const DENTRO={cripta:[0x2a3436,.030,1.5,'umido'],mina:[0x3a3026,.012,.8,'minerio'],minaferrugal:[0x3a3026,.010,.8,'minerio'],salasferrugal:[0x3a322a,.004,.4,'pedra'],salasnevoeiro:[0x34312c,.003,.4,'pedra'],catedral:[0x3c3a40,.007,.5,'pedra'],masmorra:[0x2c3036,.018,1.2,'umido'],prisao:[0x2c3036,.016,1.2,'umido']};

  /* ---- estado com inércia: ninguém cruza uma linha no chão ---- */
  const W={},num=['k','d','h','q','sol','ceu','exp','abafa','eco','frio','som','cedo','muro','semnome','anel'],S={cd:[C(0),C(0),C(0)]};for(const k of num)S[k]=V8.BIOMAS.vale[k]||0;S.cd.forEach((c,i)=>c.setHex(V8.BIOMAS.vale.c[i]));
  V8.bioma=S;V8.pesos=W;const T=num.reduce((o,k)=>(o[k]=0,o),{}),tc=[C(0),C(0),C(0)],x0=C(0),x1=C(0),x2=C(0);let pronto=false,dono='vale',resp=0;
  /* o relevo diz em que terra se pisa; dentro das cidades e no mar, elas mandam */
  V8.arNovo=!/[?&]ar=antes/.test(location.search);const TE={};let teX=1e9,teZ=1e9;
  const terras=(x,z)=>{if(Math.abs(x-teX)+Math.abs(z-teZ)<3)return TE;teX=x;teZ=z;const I=V8.ilha,P=V8.relevo&&V8.relevo.peso;for(const k of['gelo','areia','cinza','brejo','mata','capim','afogada'])TE[k]=0;const seco=ss(-60,20,I.costa(x,z));if(!P||seco<=0||x*x+z*z<62500)return TE;
    let s=0;for(const k of['gelo','areia','cinza','brejo'])s+=TE[k]=ss(.12,.62,P(k,x,z)||0);if(s>1)for(const k of['gelo','areia','cinza','brejo'])TE[k]/=s;const r=Math.max(0,1-s)*ss(250,420,Math.hypot(x,z)),m=Math.max(I.bosque?ss(.08,.5,I.bosque(x,z)):0,ss(.2,.7,P('mata',x,z)||0),.8*ss(.2,.7,P('pinho',x,z)||0));TE.mata=r*m;TE.capim=r*(1-m);for(const k in TE)TE[k]*=seco;if(V8.alagado){const[a,b]=V8.alagado.ar(x,z);if(a>0){for(const k in TE)TE[k]*=1-a;TE[b?'afogada':'brejo']+=a;}}return TE;};V8.terras=terras;
  V8.misturaBioma=function(dt){const px=player.pos.x,pz=player.pos.z,te=terras(px,pz);let s=0,mx=0;dono='vale';for(const b of BL){const d=Math.hypot(px-b.x,pz-b.z);let w=ss(b.r*1.12,b.r*.50,d);if(b.id==='vila')w*=1-ss(-28,-42,pz)*.9;/* o ar seco vai até os arredores (16m) */if(b.id==='ukhumar'&&V8.arredU)w=Math.max(w,V8.arredU.ar(px,pz));if(b.id==='ukhumar'||b.id==='aurelia'||b.id==='derradeira'||b.id==='nevoeiro'||b.id==='ferrugal'||b.id==='hrafnvik'||b.id==='salmoura')w*=4;if(b.id==='mar')w=V8.ilha.marK(px,pz)*3;if(b.terra)w=V8.arNovo?te[b.id]:0;W[b.id]=w;s+=w;if(w>mx&&w>.35){mx=w;dono=b.id;}}
    /* além do mapa a névoa profunda manda */const bd=Math.max(Math.abs(px),Math.abs(pz)),f=ss(158,186,bd)*(V8.nevoaLonge?V8.nevoaLonge(px,pz):1)*(1-.92*V8.ilha.abertoK(px,pz))*(V8.arNovo?1-.95*Math.min(1,te.gelo+te.areia+te.cinza+te.brejo+te.mata+te.capim+te.afogada):1);/* em terra firme manda o ar da terra; a névoa profunda fica para além da costa */W.fundo=Math.max(W.fundo,f*2.2);s=0;for(const b of BL)s+=W[b.id];if(f>.5)dono='fundo';
    const r0=Math.max(0,1-s),tot=s+r0;W.vale=r0;for(const k of num)T[k]=0;for(const c of tc)c.setRGB(0,0,0);for(const b of[...BL,V8.BIOMAS.vale]){const w=W[b.id]/tot;if(w<.002)continue;for(const k of num)T[k]+=(b[k]||0)*w;for(let i=0;i<3;i++){x0.setHex(b.c[i]);tc[i].r+=x0.r*w;tc[i].g+=x0.g*w;tc[i].b+=x0.b*w;}}
    const r=pronto?Math.min(1,dt*.85):1;pronto=true;for(const k of num)S[k]+=(T[k]-S[k])*r;for(let i=0;i<3;i++)S.cd[i].lerp(tc[i],r);S.id=dono;return S;};
  /* o sino abre o ar: a névoa recua e o Peso se desfaz enquanto ele ressoa */
  V8.tocaSino=function(x,z,forte=1){V8.sinoT=Math.max(V8.sinoT||0,22*forte);const d=Math.hypot(player.pos.x-x,player.pos.z-z);if(player.zone==='vila'&&d<170){if(!V8.som('bell',x,z,{v:.9*forte,ref:26,max:170,prio:3}))bellTone(110,2.6,.30*forte/(1+d/60));if(d>18)V8.ouve&&V8.ouve('um sino, '+(d>70?'longe':'perto'),x,z);}};
  V8.nev={sino:0,recuo:1,vento:1};
  /* bolsões: candidatos fixos + fogo + criaturas + sangue; ficam os seis que mais importam aqui */
  const FIX=V8.bolsoesAr=[[34,40,17,.85,'lago'],[-56,30,17,1.1,'cem'],[16,122,30,.95,'rio'],[-110,66,30,.5,'bos'],[-128,44,22,.5,'bos'],[-60,66,26,1.2,'fun'],[135,-100,26,.4,'cas'],[7,-32,9,.7,'cem'],[92,30,24,.55,'ped'],[68,-8,20,.45,'bos'],[-24,66,20,.4,'bos'],[0,0,11,-1.1,'fogo'],[92,30,10.5,-1.6,'fogo']];
  const cand=[];let bt=0;const slots=Array.from({length:6},()=>({k:null,w:0,x:0,z:0,r:1,tw:0}));
  function bolsoes(dt,g){bt-=dt;if(bt<=0){bt=.35;cand.length=0;const px=player.pos.x,pz=player.pos.z;
      for(const[x,z,r,w,id]of FIX){const d=Math.hypot(x-px,z-pz);if(d<r+95)cand.push({k:id+x,x,z,r,w:w<0?w:w*g[id==='lago'||id==='rio'||id==='sal'?'agua':id==='cem'?'cem':'mata'],s:(w<0?2.2:1)*Math.abs(w)*r/(d+12)});}
      for(const e of enemies)if(e.especie&&!e.gone&&e.zone==='vila'){const d=Math.hypot(e.pos.x-px,e.pos.z-pz);if(d<48)cand.push({k:'e'+e.chZ,e,r:e.boss?9:5.5,w:e.dead?.25:.85,s:3*(d<30?1:.4)});}
      if(typeof camp!=='undefined'&&camp&&camp.x!==undefined)cand.push({k:'camp',x:camp.x,z:camp.z,r:8,w:-1.1,s:2});
      for(const c of V8.carcacas||[])if(c.zone==='vila'&&!c.esp)cand.push({k:'c'+c.x,x:c.x,z:c.z,r:6,w:.40*g.mata,s:.5});
      cand.sort((a,b)=>b.s-a.s);cand.length=Math.min(6,cand.length);
      for(const s of slots){const c=cand.find(c=>c.k===s.k);if(c){s.tw=c.w;s.c=c;}else s.tw=0;}
      for(const c of cand)if(!slots.some(s=>s.k===c.k)){const s=slots.find(s=>!s.k||Math.abs(s.w)<.02&&s.tw===0);if(s){s.k=c.k;s.c=c;s.w=0;s.tw=c.w;}}}
    slots.forEach((s,i)=>{s.w+=(s.tw-s.w)*Math.min(1,dt*1.1);if(Math.abs(s.w)<.004&&s.tw===0){s.w=0;s.k=null;}const u=A['uB'+i].value;if(s.c&&s.k){const p=s.c.e?s.c.e.pos:s.c;u.x=p.x+(s.c.e?0:Math.sin(t*.05+i)*1.6);u.y=p.z+(s.c.e?0:Math.cos(t*.04+i*2)*1.6);u.z=s.c.r*(1+.10*Math.sin(t*.11+i*1.9));u.w=s.w;}else u.w=0;});}

  /* ---- aplica sobre o resultado da hora e do clima ---- */
  const _us=updateSky;updateSky=function(dt){_us(dt);const w=weather.cur,a=A;a.uNa.value.w=t;a.uNs.value.w=.985;
    const fy=floorYAt(player.zone,player.pos.x,player.pos.z);
    if(player.zone!=='vila'){for(let i=0;i<6;i++)a['uB'+i].value.w=0;a.uNb.value.w=0;const D=DENTRO[player.zone];a.uNs.value.x=a.uNs.value.y=a.uNs.value.z=0;a.uNg.value.w=0;if(D){x0.setHex(D[0]);Object.assign(a.uNb.value,{x:x0.r*.22,y:x0.g*.22,z:x0.b*.22});Object.assign(a.uNa.value,{x:D[1],y:D[2],z:fy+.25});}else a.uNa.value.x=0;S.id=player.zone;return;}
    const B=V8.misturaBioma(dt),L=V8.S,day=dayCycle.daylight,cre=ss(.02,.22,day)*ss(.78,.35,day),noite=1-ss(.02,.35,day),es=season().id,h=dayCycle.hour;
    /* bosque fecha a luz mais cedo */const cedo=1-B.cedo*.45*ss(15.2,17.6,h)*ss(20,18.5,h);
    x1.copy(B.cd[0]).lerp(B.cd[2],noite).lerp(B.cd[1],cre*.85);if(B.semnome>.02){/* tom que o olho não nomeia: nunca para no mesmo lugar */const q=t*.07;x2.setRGB(.30+.05*Math.sin(q),.29+.045*Math.sin(q*1.31+2),.31+.05*Math.sin(q*.83+4));x2.multiplyScalar(V8.lum(x1)/V8.lum(x2));x1.lerp(x2,Math.min(1,B.semnome)*.75);}
    if(es==='inverno')x1.lerp(x0.setHex(0x9fb4cc).multiplyScalar(mix(.16,.8,day)),.22);else if(es==='colheita')x1.lerp(x0.setHex(0xcfae78).multiplyScalar(mix(.14,.85,day)),.16);else if(es==='cinzas')x1.lerp(x0.setHex(0x8a857e).multiplyScalar(mix(.14,.75,day)),.40);
    const lf=V8.lum(L.fog),li=V8.lum(x1),alvo=mix(lf,li,.35*B.k);x1.multiplyScalar(alvo/Math.max(.002,li));
    L.fog.lerp(x1,B.k);const hz=x0.copy(x1);L.hor.lerp(hz,B.k*.8);L.mid.lerp(hz,B.k*.34);
    /* respiração: lenta, nunca cortina */resp=1+.16*Math.sin(t*.09)+.09*Math.sin(t*.23+1.3);
    const manha=ss(4.6,6.2,h)*ss(9.6,7.2,h),tarde=ss(16.6,18.6,h)*ss(21.5,19.6,h),venta=1/(1+Math.max(0,w.wind-.5)*1.1);
    V8.nev.sino=Math.max(0,V8.nev.sino-dt*.16);const rec=1-.55*Math.min(1,V8.nev.sino),estN=es==='degelo'?1.5:es==='cinzas'?1.45:es==='inverno'?1.1:.9,sg=1+.5*(V8.cheiro?V8.cheiro():0),esc=V8.tocha&&!V8.tocha()&&noite>.5?1.2:1;
    const g=V8.nev.g=(1-.75*V8.ilha.limpo(player.pos.x,player.pos.z))*resp*venta*rec*estN*sg*esc*(1+noite*.45+manha*.9+tarde*.6+w.fog*24+w.rainAmt*.5)*(w.clear>.5?.75:1);
    L.dens=Math.min(.040,L.dens*mix(1,B.d,.9)*mix(1,venta,.4)*rec*(es==='cinzas'?1.2:1));
    /* o mar acaba na névoa, aos poucos (16j) */const fimMar=V8.ilha.fimK(player.pos.x,player.pos.z);L.dens*=mix(1,.24,V8.ilha.limpo(player.pos.x,player.pos.z));if(fimMar>0)L.dens=mix(L.dens,.026,fimMar);
    /* o ar seco de Ukhumar e o alto de Aurelia: a névoa só passa com clima */const ku=Math.min(1,((W.ukhumar||0)+(W.aurelia||0))/2);if(ku>0)L.dens=mix(L.dens,Math.min(L.dens,.0036+w.fog*.02),ku);/* a encosta de Ferrugal: fuligem no ar, mas da estrada se vê a guilda */const kf=V8.ferrugal&&V8.ferrugal.peso?V8.ferrugal.peso(player.pos.x,player.pos.z):0;if(kf>0)L.dens=mix(L.dens,Math.min(L.dens,.0034+w.fog*.02),kf);const nav=Math.max(V8.aurelia&&V8.aurelia.coberto||0,V8.derradeira&&V8.derradeira.coberto||0);L.dens*=1-.7*nav;/* dentro da basílica o ar é de cera, não de névoa */
    /* tempo limpo é limpo: o ar só fecha quando o clima manda. A cor do lugar tinge, não pinta */
    const fecha=Math.max(ss(.0088,.0135,w.fog||0),.5*ss(.3,1,w.rainAmt||0),.6*ss(.3,.8,w.snow||0),fimMar),abre=mix(mix(.40,.72,V8.ilha.limpo(player.pos.x,player.pos.z)),1,fecha);L.dens*=abre;/* e com teto: sem clima, a encosta a 150 m ainda tem pedra e sombra, em vez de virar uma folha cinza na frente da serra nítida */L.dens=Math.min(L.dens,mix(mix(.0046,.0022,V8.ilha.abertoK(player.pos.x,player.pos.z)),.04,Math.pow(fecha,1.6)));
    const cidade=Math.min(1,Math.max(B.muro||0,((W.aurelia||0)+(W.ukhumar||0)+(W.derradeira||0)+(W.nevoeiro||0))/4));/* na cidade há lampião; no campo a noite precisa da lua */
    {const c=L.fog,l=V8.lum(c),q=.52*(1-.5*cre)*(V8.arNovo?.42:1);c.r=mix(c.r,l,q);c.g=mix(c.g,l,q);c.b=mix(c.b,l,q);const u=V8.lum(x1);x1.r=mix(x1.r,u,q);x1.g=mix(x1.g,u,q);x1.b=mix(x1.b,u,q);}
    /* ar violeta não existe: o verde nunca fica abaixo da média do vermelho com o azul */for(const c of[L.fog,L.hor,L.mid,x1]){const m=(c.r+c.b)/2;if(c.g<m)c.g=mix(c.g,m,.8);}
    scene.fog.color.copy(L.fog);scene.fog.density=L.dens;scene.background.copy(L.fog);
    /* Salmoura vive sobre a água: a névoa baixa assenta no lago, não no pé de quem anda. A tábua sai dela, o telhado lê, o canal some ao longe */
    const ks=V8.salmoura?Math.min(1,(W.salmoura||0)/4):0,yl=ks>0?mix(fy,Math.min(fy,V8.salmoura.P.AGUA),ks):fy;
    /* névoa baixa: mais clara que o ar de dia, lua nela à noite */
    x2.copy(L.fog).multiplyScalar(mix(1.22,1.06,noite)).lerp(x1,.3);
    Object.assign(a.uNa.value,{x:Math.min(B.h*g*mix(.34,mix(1,.5,ks),fecha),mix(.0032+.006*manha+.003*tarde+ks*(.030+.026*manha+.018*tarde+.012*noite),1,fecha))*(1-.7*ku)*(1-.6*kf)*(1-.95*nav),y:B.q,z:yl+.2+.25*ks});a.uNl.value.x=yl;a.uNl.value.y=mix(.85,.5,Math.min(1,w.fog*30));
    Object.assign(a.uNb.value,{x:x2.r,y:x2.g,z:x2.b,w:ss(60,34,Math.hypot(player.pos.x,player.pos.z+2))*(.10+.85*noite+.45*manha+.5*tarde+w.fog*34)*rec*estN});
    const sd=dayCycle.sunElev>-.04?dayCycle.sunDir:dayCycle.moonDir,si=(dayCycle.sunElev>-.04?.16:.018)*(1-ss(.35,1,V8.cover))*B.sol;Object.assign(a.uNc.value,{x:40,y:sd.x,z:sd.y,w:sd.z});a.uNs.value.x=L.dir.r*si;a.uNs.value.y=L.dir.g*si;a.uNs.value.z=L.dir.b*si;/* tempo limpo nunca cobre o morro inteiro: o véu para em pouco mais da metade, e só o clima (ou a manhã) fecha */a.uNs.value.w=Math.min(.985,mix(.52+.24*manha+.10*tarde,1,Math.max(fecha,cidade*.6)));
    /* a cor da poeira: o ar do lugar com o sol dentro; vale 1 de luz, para tingir sem clarear nem escurecer */{const G=a.uNg.value;if(V8.arNovo){const f=L.fog,q=L.dir,lf=Math.max(.01,V8.lum(f)),lq=Math.max(.01,V8.lum(q)),m=.34*(1-noite)*(1-.75*Math.min(1,W.gelo||0));/* no gelo a sombra é azul e o sol não esquenta */G.x=f.r/lf*(1-m)+q.r/lq*m;G.y=f.g/lf*(1-m)+q.g/lq*m;G.z=f.b/lf*(1-m)+q.b/lq*m;G.w=(.50+.10*cre-.20*noite)*(1-.5*nav);}else G.w=0;}
    bolsoes(dt,{agua:g*(.35+.9*(manha+tarde)+.5*noite),cem:(.35+.55*noite+.25*w.fog*30)*resp*rec*estN,mata:g*.6});
    celestialLight.intensity*=B.sol*cedo;celestialLight.color.copy(L.dir).lerp(x1,.18*B.k);hemi.intensity*=B.ceu*mix(1,cedo,.6)*(1+noite*mix(3.4,1.2,cidade)+cre*.22);hemi.color.copy(L.sky).lerp(x1,.28*B.k);renderer.toneMappingExposure=L.exp*B.exp*(1+.34*cre+mix(2.1,1.5,cidade)*noite);
    const U=skyGroup.userData.dome.material.uniforms;U.mid.value.copy(L.mid);U.hor.value.copy(L.fog).lerp(L.hor,.5);V8.aerial.hor.value.copy(U.hor.value);V8.aerial.k.value*=mix(1,Math.min(1.6,B.d),.6)*(1-.72*V8.ilha.abertoK(player.pos.x,player.pos.z))*(1-.5*kf)*mix(.55,1,fecha)*(1+noite*1.8)*(1+fimMar*32);/* de noite a serra nevada brilhava mais que o céu */
    /* vento com rumo: tudo o que voa obedece */const rj=.65+.35*Math.sin(t*.31)+.25*Math.max(0,Math.sin(t*.83+2));V8.vt[0]=(.25+w.wind*1.5)*rj*(B.id==='planicie'?1.6:B.id==='bosque'?.45:1);V8.vt[1]=V8.vt[0]*.28*Math.sin(t*.043);};

  /* ================= PARTÍCULA: um volume só em torno da câmera ================= */
  for(const p of[ash,dust,motes,ashFall]){p.visible=false;p.layers.set(31);}
  /* [cor, tamanho, queda, deriva do vento, rodopio, opacidade, alto do volume, brilho próprio, alongado] */
  const TP={cinza:[0x8d8880,.045,-.42,.8,.5,.75,14,0,0],po:[0xd8c090,.030,-.02,.35,.4,.42,7,0,0],esporo:[0xc9cfa0,.036,.05,.25,.7,.55,6,.15,0],vapor:[0xb4c0c4,.85,.07,.4,.3,.10,2.2,0,0],terra:[0xa08a68,.034,-.05,.6,.4,.45,3,0,0],vento:[0xcdbf9e,.05,-.04,3.4,.25,.42,5,0,1],neve:[0xf0f5fa,.048,-.55,2.1,.7,.8,12,0,0],pedra:[0xc4b8a2,.028,-.06,.2,.35,.5,8,0,0],polen:[0xd9d6a0,.042,.015,.1,.9,.6,5,.30,0],sobe:[0x9a968e,.055,.45,-.7,.9,.7,9,0,0],umido:[0x9fb0b4,.5,.04,.05,.2,.07,2,0,0],minerio:[0xb09a78,.026,-.05,.05,.3,.5,4,0,0],lar:[0xd6b88a,.022,-.02,.03,.3,.35,3,0,0]};
  const NP=720,pg=new THREE.BufferGeometry(),pa=new Float32Array(NP*3),ps=new Float32Array(NP);{const r=V8.rnd(515);for(let i=0;i<NP;i++){pa[i*3]=r();pa[i*3+1]=r();pa[i*3+2]=r();ps[i]=r();}}pg.setAttribute('position',new THREE.BufferAttribute(pa,3));pg.setAttribute('s',new THREE.BufferAttribute(ps,1));
  const PU={t:V8.uTime,cam:{value:new THREE.Vector3()},cor:{value:C(0xffffff)},dr:{value:new THREE.Vector3()},q:{value:new THREE.Vector4()},h:{value:700},y0:{value:0},bx:{value:new THREE.Vector3(26,10,26)},al:{value:0}};
  const pm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:PU,vertexShader:`attribute float s;uniform vec3 cam,dr,bx;uniform float t,h,y0;uniform vec4 q;varying float a;varying float l;void main(){vec3 o=position*bx+dr*(.6+s*.8)+vec3(sin(t*.7*q.y+s*40.),sin(t*.5+s*70.)*.5,cos(t*.6*q.y+s*55.))*q.y;vec3 b=vec3(cam.x,y0+bx.y*.5-.1,cam.z);vec3 w=mod(o-b+bx*.5,bx)-bx*.5+b;vec4 m=viewMatrix*vec4(w,1.);float d=-m.z;a=smoothstep(bx.x*.5,bx.x*.30,length(w.xz-cam.xz))*smoothstep(.5,2.2,d)*smoothstep(y0-.1,y0+.35,w.y)*(.4+.6*s);gl_PointSize=clamp(q.x*(.6+s)*h/max(d,.5),1.,q.x>.3?260.:14.);l=q.x>.3?1.:0.;gl_Position=projectionMatrix*m;}`,
    fragmentShader:`uniform vec3 cor;uniform float al;uniform vec4 q;varying float a,l;void main(){vec2 p=gl_PointCoord-.5;p.y*=1.+q.w*3.5;float r=length(p);gl_FragColor=vec4(cor,al*a*(l>.5?smoothstep(.5,.0,r):smoothstep(.5,.22,r)));
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});
  const vol=new THREE.Points(pg,pm);vol.frustumCulled=false;vol.renderOrder=5;vol.userData.keep=true;scene.add(vol);let tipo='',al=0;const dr=PU.dr.value;
  V8.tickAr=function(dt){const fora=player.zone==='vila',es=season().id;let q='',k=0;if(fora){const b=V8.BIOMAS[S.id]||V8.BIOMAS.vale;[q,k]=b.p;k*=ss(.3,.8,W[S.id]??1);if(es==='cinzas'&&q!=='sobe'&&q!=='vapor'){q='cinza';k=1.3;}else if(es==='colheita'&&S.id==='vila')k=1;if(q==='po'&&dayCycle.isNight)k*=.2;if(weather.cur.rainAmt>.15&&q!=='vapor')k=0;if(q==='polen'&&dayCycle.isNight)k*=1.3;if(q==='vapor')k*=Math.min(1.4,V8.nev.g||1);if(weather.cur.snow>.3&&q!=='neve'){k*=.3;}}else{q=DENTRO[player.zone]?DENTRO[player.zone][3]:'lar';k=1;}
    if(q!==tipo){al-=dt*.7;if(al<=0||!tipo){al=0;tipo=q;}}else al+=(k-al)*Math.min(1,dt*.7);const c=TP[tipo]||TP.po,lu=fora?mix(.11,.95,dayCycle.daylight)+(V8.tocha&&V8.tocha()&&dayCycle.isNight?.30:0)+c[7]*.5:.42;
    PU.cor.value.setHex(c[0]).multiplyScalar(lu);PU.al.value=al*c[5];PU.q.value.set(c[1],c[4],0,c[8]);dr.x+=V8.vt[0]*c[3]*dt*(fora?1:.05);dr.y+=c[2]*dt;dr.z+=V8.vt[1]*c[3]*dt;PU.bx.value.y=c[6];PU.cam.value.copy(camera.position);PU.y0.value=floorYAt(player.zone,player.pos.x,player.pos.z);PU.h.value=renderer.domElement.height*.95;vol.visible=al>.02;
    pg.setDrawRange(0,c[1]>.3?90:NP);
    if(!started||player.dead)return;
    /* fôlego no frio, poeira no passo */
    const frio=fora&&(S.frio>.4||es==='inverno'||weather.cur.snow>.3||dayCycle.isNight&&weather.cur.cold>1);bf-=dt*(player.st<player.maxSt*.4?1.8:1);if(frio&&bf<0){bf=2.7;const s=Math.sin(player.yaw),c2=Math.cos(player.yaw),y=P.g.position.y+1.62;for(let i=0;i<5;i++)V8.particula(player.pos.x+s*.28,y,player.pos.z+c2*.28,{l:1+Math.random()*.6,v:[s*.5+V8.vt[0]*.15,.12,c2*.5],s:.05,s1:.34,a:.20,c:[.75,.8,.85],br:1.4});}
    const v=Math.hypot(player.vel.x,player.vel.z);if(fora&&v>4.6&&weather.cur.rainAmt<.1&&V8.wet<.2&&(pz_-=dt)<0){pz_=.30;V8.poeira(player.pos.x,player.pos.z,['planicie','estrada','covil'].includes(S.id)?4:S.id==='vila'?2:1);}
    if(S.frio>.3&&fora)player.cold=Math.min(100,player.cold+dt*.22*S.frio*(player.torchOn?.5:1));};
  let bf=2,pz_=0;
  /* o vento leva cheiro: quem está a favor dele percebe antes */
  V8.vento=e=>{const dx=e.pos.x-player.pos.x,dz=e.pos.z-player.pos.z,d=Math.hypot(dx,dz)||1,f=Math.hypot(...V8.vt)||1,c=(dx*V8.vt[0]+dz*V8.vt[1])/(d*f);return 1+c*.30*Math.min(1,f);};
}
