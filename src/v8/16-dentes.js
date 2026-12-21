/* ---------- V8.29 — OS DENTES BRANCOS ----------
   O horizonte deixa de ser um ruído só dando a volta. Cada pico tem nome, lugar e forma:
   o ombro largo do Covil, o espigão do Dente do Ferreiro, a sela do Colo da Forja, a Viúva
   com parede de um lado e aresta do outro, o Circo do Sino em concha, os Sete Irmãos em
   torre, a Serra da Cinza baixa e gasta. A crista é desenhada; o ruído só desgasta por cima.
   Vale para o anel do horizonte (20-territorio.js). O sul, com a garganta e a estrada, fica
   como estava. Rumo em graus a partir do norte (−z), no sentido do relógio. */
{
  const {ss,clamp,mix,fbm}=V8,hyp=Math.hypot,R2D=180/Math.PI,D2R=Math.PI/180;
  const dif=(a,b)=>{let d=a-b;while(d>180)d-=360;while(d<-180)d+=360;return d;};
  /* ruído que dá a volta sem emenda: k ondulações por grau */
  const roda=(b,k,s,o=4)=>{const R=k*360/(2*Math.PI);return fbm(Math.cos(b*D2R)*R+s,Math.sin(b*D2R)*R+s*1.7,o);};
  /* [nome, rumo, raio da crista, altura, meia-largura esq. e dir. (graus), forma esq. e dir. (<1 parede, >1 aresta), aspereza] */
  /* meia-largura em graus: a 880 m, 10° são 150 m de flanco; montanha de verdade nunca é agulha */
  const PICOS=[
    ['covil',307,440,250,26,18,.62,.62,.18],
    ['ferreiro',327,800,360,6,13,.8,1.9,.55],
    ['dente1',337,840,270,7,7,1.2,1.2,.5],['dente2',346,850,290,6,8,1.25,1.25,.5],
    ['viuva',4,880,470,7,24,.55,1.6,.32],
    ['circoO',13,905,330,9,9,1.1,1.1,.4],['circoL',33,885,312,9,10,1.1,1.1,.4],
    ['irmaos',53,840,270,15,17,.9,.9,.3],
    ['cinza1',98,700,175,24,22,.65,.65,.12],['cinza2',130,640,160,20,24,.65,.65,.12],
    ['oeste1',236,600,160,20,18,.75,.75,.2],['oeste2',266,640,180,18,20,.75,.75,.2],['oeste3',292,560,150,12,14,.8,.8,.2]];
  /* torres que se somam ao maciço: os Sete Irmãos */
  /* [rumo, altura acima do maciço, meia-largura, forma]: espaçamento e porte desiguais, cada irmão é um */
  const TORRES=[[41,40,1.7,1.6],[44.6,30,2.6,1.2],[49.4,52,1.9,1.9],[53,64,2.8,1.5],[58.2,44,1.6,2.2],[62.3,34,2.4,1.3],[66.8,26,1.8,1.7]];
  /* altura e raio da crista entre os picos, por rumo */
  const BASE=[[0,225],[30,215],[60,205],[80,130],[150,105],[210,105],[240,115],[300,125],[312,105],[317,82],[322,150],[345,230],[360,225]];
  const RAIO=[[0,880],[30,880],[60,830],[90,700],[150,650],[210,650],[270,620],[300,520],[308,450],[318,640],[326,800],[360,880]];
  const tab=(T,b)=>{b=((b%360)+360)%360;for(let i=1;i<T.length;i++)if(b<=T[i][0]){const[a0,v0]=T[i-1],[a1,v1]=T[i],t=(b-a0)/(a1-a0),s=t*t*(3-2*t);return mix(v0,v1,s);}return T[T.length-1][1];};
  const crista=b=>{let h=tab(BASE,b),r=tab(RAIO,b),dom=null,dv=0,asp=.2,covil=0;
    r+=90*Math.max(0,1-Math.abs(dif(b,22))/9);/* o circo se abre para trás */
    for(const p of PICOS){const d=dif(b,p[1]),w=d<0?p[4]:p[5],e=d<0?p[6]:p[7],u=1-Math.abs(d)/w;if(u<=0)continue;const v=p[3]*Math.pow(u,e);
      if(p[0]==='covil')covil=Math.max(covil,u);if(v>h){const k=clamp((v-h)/(p[3]*.25),0,1);r=mix(r,p[2],k);asp=mix(asp,p[8],k);h=v;dom=p[0];dv=u;}}
    for(const t of TORRES){const u=1-Math.abs(dif(b,t[0]))/t[2];if(u>0)h+=t[1]*Math.pow(u,t[3]);}
    /* aspereza: a crista quebra em dentes onde a pedra é dura, e quase nada onde é gasta */
    const j=1-Math.abs(roda(b,.55,3.1,4)*2-1),j2=roda(b,2.4,8.3,3)-.5;h+=h*asp*(.10*(j-.5)+.05*j2);
    return{h,r,dom,asp,covil};};
  V8.picos=PICOS;V8.crista=crista;
  /* altura no anel: x,z do mundo; devolve altura, máscara de neve e nervura para o tom */
  V8.dentes=(x,z)=>{const r=hyp(x,z),b=Math.atan2(x,-z)*R2D,C=crista(b),di=C.r-r;let h,rib;
    if(di>0){const Win=clamp(C.r*.62,200,520),s=clamp(1-di/Win,0,1);let f=Math.pow(s,1.5);
      /* nervuras descem da crista para o vale; entre elas, ravinas */
      rib=1-Math.abs(roda(b+di*.012,.32,11.7,3)*2-1);f*=mix(1,.62+.5*rib,ss(.05,.7,1-s));h=C.h*f;}
    else{rib=.5;const fr=1-.28*ss(0,260,-di),tras=(tab(BASE,b+11)*.95+70*(roda(b,.2,5.5,3)-.3))*ss(20,220,-di);h=Math.max(C.h*fr,tras);}
    const er=(1-Math.abs(fbm(x*.011+3,z*.011+9,4)*2-1))-.5;h+=er*.10*C.h*clamp(h/Math.max(1,C.h),0,1);
    return{h:Math.max(0,h),neve:1-.9*C.covil,rid:rib,dom:C.dom};};
}
/* ---------- as paredes do vale da estrada ----------
   Ao sul o chão é de verdade (15-longe.js), então a forma entra na altura do chão, não só
   na malha de longe: quem anda até lá pisa no mesmo morro que viu de Salmoura. Cada maciço
   é um pico com encosta íngreme virada para a estrada e lado manso para fora; juntos fazem
   a crista. O ruído antigo sobra baixo, só como pé de morro. */
{
  const {ss,clamp,fbm}=V8,hyp=Math.hypot;
  /* [x, z, altura, raio do lado manso, raio do lado íngreme, rumo da parede (rad, 0 = +x), forma] */
  const W=0,E=Math.PI,SE=-Math.PI*.25,SO=-Math.PI*.75;
  const M=V8.macicosSul=[
    [-1000,820,566,627,280,W,1.25],[-1190,1070,435,515,336,W,1.3],[-830,1470,486,314,190,W,1.6],[-1260,1620,384,582,403,W,1.2],[-1060,1960,312,493,291,SE,1.2],
    [560,600,268,717,526,E,1.0],[740,1010,312,650,470,E,1.05],[820,1480,508,448,269,E,1.35],[1000,1720,435,493,358,E,1.3],[610,2060,319,448,291,SO,1.2]];
  V8.macicos=(x,z)=>{let s=0,mx=0;for(const m of M){const dx=x-m[0],dz=z-m[1],d=hyp(dx,dz);if(d>m[3])continue;
      /* de que lado estou: o lado da parede tem raio curto, o outro raio longo */
      const c=d>1e-3?(dx*Math.cos(m[5])+dz*Math.sin(m[5]))/d:0,R=m[4]+(m[3]-m[4])*(1-c)*.5,u=1-d/R;if(u<=0)continue;
      const h=m[2]*Math.pow(u,m[6]);s+=Math.exp(h/30);mx=Math.max(mx,h);}
    if(mx<=0)return 0;let h=30*Math.log(s);
    /* nervuras e ravinas descendo, mais fundas no alto */
    const rv=1-Math.abs(fbm(x*.0065+7,z*.0065+3,4)*2-1);h*=.82+.30*rv*ss(.15,.7,mx/560);
    return Math.max(0,h);};
}
