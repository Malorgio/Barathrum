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
