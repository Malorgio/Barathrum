/* Vila do Nevoeiro, fase 1: a planta da proposta. Só números, sem three.js: serve a cena, o desenho e as contas.
   x para leste, z para o sul (norte = -z), 1 unidade = 1 m, a mesma origem do jogo (a fogueira). */
export const faz=(D)=>{
const hy=Math.hypot,ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);},mix=(a,b,t)=>a+(b-a)*t;
let sem=90417;const R=()=>{sem=(sem*1664525+1013904223)>>>0;return sem/4294967296;},r_=(a,b)=>a+(b-a)*R();
/* ---- relevo de hoje, lido do jogo em grade de 1 m ---- */
const G=D.rel,base=(x,z)=>{const a=Math.max(0,Math.min(G.n-1.001,x-G.x0)),b=Math.max(0,Math.min(G.n-1.001,z-G.z0)),i=a|0,j=b|0,f=a-i,g=b-j,h=(p,q)=>G.h[q*G.n+p]/100;return mix(mix(h(i,j),h(i+1,j),f),mix(h(i,j+1),h(i+1,j+1),f),g);};
const dentro=(P,x,z)=>{let o=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])o=!o;}return o;};
const segD=(x,z,a,b)=>{const ex=b[0]-a[0],ez=b[1]-a[1],u=Math.max(0,Math.min(1,((x-a[0])*ex+(z-a[1])*ez)/(ex*ex+ez*ez||1)));return hy(x-a[0]-ex*u,z-a[1]-ez*u);};
const polD=(P,x,z)=>{let m=1e9;for(let i=0;i<P.length;i++)m=Math.min(m,segD(x,z,P[i],P[(i+1)%P.length]));return dentro(P,x,z)?-m:m;};
/* ---- o que não sai do lugar ---- */
const FOGO=[0,0],POCO=[9.5,8],FORJA={x:25,z:-6,w:8.1,d:6},CRUZ=[-4.4,6.4];
/* 23/12, pedido de Felipe: a praça vai até o adro, da largura da fachada, e nada fica entre as duas. A Rua do Sino saiu */
const PRACA=[[-7.5,-5.5],[-10.6,-9],[-10.9,-17],[-16.8,-17.8],[-17.2,-26.4],[18,-26.4],[19.4,-14],[20.2,-9.5],[20.2,3.2],[18.8,9.8],[13,15.6],[4,16.2],[-4.5,12.6],[-9.6,5.5]];
/* inclinação da praça: o plano que passa pelas três alturas que já existem (fogueira 0, poço 0, forja +1) */
const decl=.048,dir=[.742,-.670],pracaH=(x,z)=>mix(decl*((x-9.5)*dir[0]+(z-8)*dir[1]),.55,ss(-9,-20,z));/* diante da igreja a praça é plana: os degraus do adro começam iguais de ponta a ponta */
/* ---- St. Cuthbert ---- */
const CAT={z0:-33,torreL:9.2,frente:30,naveL:10.4,lado:12.2,botante:16.4,travessa:19.5,v1:9.5,tramo:6,tramos:5,vT0:39.5,vT1:50.5,vC:62.5,abside:6.4,comp:69,piso:2.4,adro:1.5,altNave:22,cumeeira:31,altLado:11,abobada:21,torre:46,pin:52.5,flecha:49};
const ADRO=[[-15.5,-26.2],[15.5,-26.2],[17.5,-33],[-17.5,-33]];
const PEGADA=[[-15.4,-33],[15.4,-33],[15.4,-42.5],[16.4,-42.5],[16.4,-72.5],[19.9,-72.5],[19.9,-83.5],[14,-83.5],[14,-95.5],[7,-102.5],[-7,-102.5],[-14,-95.5],[-14,-83.5],[-19.9,-83.5],[-19.9,-72.5],[-16.4,-72.5],[-16.4,-42.5],[-15.4,-42.5]];
const CEMI=[[-18.2,-33.2],[-18.2,-43],[-25,-43.4],[-35.6,-40.4],[-38.2,-36.5],[-35,-31],[-25,-30.6]];
/* ---- ruas: [x, z, largura entre paredes no chão] ---- */
const RD=[
 ['vela','Rua da Vela',1,[[-7.5,-2.2,4],[-13,-6.4,3],[-19.5,-1.6,2.6],[-26,-5.6,4.6],[-28.6,-13,2.8],[-37,-12.4,2.6],[-42,-21,3.2],[-53.5,-25.5,3.6]]],
 ['carvao','Rua do Carvão',1,[[20,.6,4],[26,.2,3.4],[31.8,-2.2,3],[35.4,-8.6,2.6],[30.8,-15.6,4.4],[37.4,-21.4,2.8],[44.6,-24.6,3],[44.6,-33,3.4],[50.4,-41.2,3.8]]],
 ['agua','Rua da Água',2,[[-9.2,5.4,4],[-15,10,3.2],[-21.4,7.2,3],[-28,12.4,4.4],[-35,10,2.8],[-42,14,3],[-49,9.4,3.2],[-57.4,10.3,3.4]]],
 ['sal','Rua do Sal',1,[[4,16,4.2],[6.8,21.5,3.2],[2.4,27.5,4.8],[5.2,34,3],[9,40,2.8],[4.4,46.5,3.4],[6.4,53.5,3.6],[4,61.6,4.2]]],
 ['rostos','Rua dos Rostos',1,[[19.6,7.4,4],[25.4,12.4,3],[31.5,8.2,2.6],[37.5,14.2,4.2],[44,11.4,2.8],[52.2,19.2,3.6]]],
 ['lago','Beco do Lago',0,[[15,13.8,2.8],[19.4,18.6,2],[17.4,24.4,1.8],[21,30,2.2],[20.6,36,3]]],
 ['norte','Beco da Encosta',0,[[-16.4,-24.4,3],[-21,-25.2,2.2],[-23.6,-19.4,1.8],[-28.6,-18,2.2],[-28.8,-13,2.4]]],
 ['parteira','Beco da Parteira',0,[[17.6,-23.6,3],[22.6,-24.4,2.2],[28.2,-22.6,1.8],[29.2,-18.8,2.2],[31,-15.6,2.4]]],
 ['cova','Beco do Coveiro',0,[[2.2,28,3],[-6,32.6,2.2],[-13.4,30.4,1.8],[-19.4,34.4,2.4],[-27.4,31.6,2],[-36.4,30.4,2.4],[-39,21,2],[-35.6,11.4,2.6]]],
 ['ruina','Estrada da Ruína',0,[[17.2,-25.8,3],[20.4,-35.6,2.8],[20,-45.6,2.8],[24.6,-54,2.8],[28,-62,2.8]]],
];
const crom=P=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],n=Math.max(4,Math.round(hy(c[0]-b[0],c[1]-b[1])/.5));for(let k=0;k<n;k++){const u=k/n;o.push([0,1,2].map(j=>j===2?mix(b[2],c[2],ss(0,1,u)):.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*u*u+(3*b[j]-a[j]-3*c[j]+d[j])*u*u*u)));}}o.push(P[P.length-1].slice());return o;};
const RUAS=RD.map(([id,nome,valeta,P])=>{const p=crom(P);let s=0;const q=p.map((a,i)=>{if(i)s+=hy(a[0]-p[i-1][0],a[1]-p[i-1][1]);return{x:a[0],z:a[1],w:a[2],s};});return{id,nome,valeta,p:q,L:s};});
/* altura de cada rua: a do terreno de hoje, alisada ao longo do eixo; sai da praça e chega ao adro sem degrau */
const noAdro=(x,z)=>ss(-24.2,-26.4,z);
for(const r of RUAS){const n=r.p.length,h=r.p.map(a=>base(a.x,a.z));for(let i=0;i<n;i++){let t=0,k=0;for(let j=Math.max(0,i-17);j<=Math.min(n-1,i+17);j++){t+=h[j];k++;}let y=t/k;const a=r.p[i];
   if(!['norte','parteira','cova','ruina'].includes(r.id))y=mix(pracaH(a.x,a.z),y,ss(1,15,a.s));
   if(['norte','parteira','ruina'].includes(r.id))y=mix(.55,y,ss(0,r.id==='ruina'?14:11,a.s));
   a.y=y;}}
/* cruzamentos: o beco chega na altura da rua que ele encontra */
const amarra=(id,fim,alvo)=>{const r=RUAS.find(q=>q.id===id),t=RUAS.find(q=>q.id===alvo),e=fim?r.p[r.p.length-1]:r.p[0];let b=null,bd=1e9;for(const a of t.p){const d=hy(a.x-e.x,a.z-e.z);if(d<bd){bd=d;b=a;}}const dy=b.y-e.y;for(const a of r.p){const s=fim?r.L-a.s:a.s;a.y+=dy*(1-ss(0,10,s));}};
amarra('norte',1,'vela');amarra('parteira',1,'carvao');amarra('cova',0,'sal');amarra('cova',1,'agua');
const GR=new Map();for(const r of RUAS)for(const a of r.p)for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const k=(Math.floor(a.x/4)+i)*1000+Math.floor(a.z/4)+j;let l=GR.get(k);if(!l)GR.set(k,l=[]);l.push([a,r]);}
const viz=(x,z)=>GR.get(Math.floor(x/4)*1000+Math.floor(z/4))||[];
const ruaPerto=(x,z)=>{let b=null,bd=1e9,br=null;for(const[a,r]of viz(x,z)){{const d=hy(a.x-x,a.z-z)-a.w/2;if(d<bd){bd=d;b=a;br=r;}}}return[bd,b,br];};
/* ---- chão da proposta ---- */
const chao=(x,z)=>{let h=base(x,z);
  /* terra assentada: cemitério mais alto que a rua, adro e plataforma megalítica da catedral */
  const dc=polD(CEMI,x,z);if(dc<1.2)h=mix(Math.max(h,1.55+.25*Math.sin(x*.7+z*.4)),h,ss(-.1,1.2,dc));
  const da=polD(ADRO,x,z);
  let W=0,Y=0;for(const[a]of viz(x,z)){const d=hy(a.x-x,a.z-z)-a.w/2;if(d>5)continue;const w=Math.pow(1-ss(-a.w/2,5,d),4)+1e-6;W+=w;Y+=w*a.y;}
  const[dr]=ruaPerto(x,z),dp=polD(PRACA,x,z);
  if(W>0)h=mix(Y/W,h,ss(.6,5,dr));
  h=mix(pracaH(x,z),h,ss(0,5,dp));
  if(da<0&&z<-26.2)h=Math.max(h,mix(.55,CAT.adro,Math.min(1,Math.ceil((-26.2-z)/.32)/6)));
  if(polD(PEGADA,x,z)<0)h=CAT.adro;
  return h;};
/* ---- casas ---- */
const cantos=(c,m=0)=>{const co=Math.cos(c.ry),si=Math.sin(c.ry),a=c.w/2+m,b=c.d/2+m;return[[-a,-b],[a,-b],[a,b],[-a,b]].map(([u,v])=>[c.x+u*co+v*si,c.z-u*si+v*co]);};
const sat=(A,B)=>{for(const P of[A,B])for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],nx=b[1]-a[1],nz=a[0]-b[0];let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const p of A){const t=p[0]*nx+p[1]*nz;a0=Math.min(a0,t);a1=Math.max(a1,t);}for(const p of B){const t=p[0]*nx+p[1]*nz;b0=Math.min(b0,t);b1=Math.max(b1,t);}const e=.04*hy(nx,nz);if(a1<=b0+e||b1<=a0+e)return false;}return true;};
const casas=[],fixa=(id,x,z,ry,w,d,and,o={})=>{casas.push({id,x,z,ry,w,d,and,fixa:1,...o});};
/* a viúva e o celeiro ficam onde estão; a taverna vem para a praça; a cabana do jogador fica no beco */
fixa('viuva',-15,-13,.5,6,5,2,{fica:1});
fixa('celeiro',-25,20,.25,8,6,1,{fica:1});
fixa('sobrado',23.3,-15,-Math.PI/2+.07,9.6,7.2,3);fixa('caravana',-20,48.5,3.14,12,7.2,2,{fica:1});fixa('guarita',11,54.6,-1.5,4.8,4.8,2,{fica:1});fixa('guarita',24.6,-40.6,-1.3,4.8,4.8,2,{fica:1});
fixa('taverna',12.9,21.4,Math.PI+.42,11,8,3);
const RES=[[-31,18.6,4.6],[34,40,14.2],[FORJA.x,FORJA.z,5.2]];
const CURRAL=D.curral||[-34,4,9,7];
const livreCasa=(c,tol)=>{const C=cantos(c);if(casas.some(o=>hy(o.x-c.x,o.z-c.z)<16&&sat(C,cantos(o))))return false;
  for(let i=0;i<=8;i++)for(let j=0;j<=6;j++){const u=(i/8-.5)*c.w,v=(j/6-.5)*c.d,co=Math.cos(c.ry),si=Math.sin(c.ry),x=c.x+u*co+v*si,z=c.z-u*si+v*co;
    if(ruaPerto(x,z)[0]<-tol||polD(PRACA,x,z)<-tol*.6||polD(ADRO,x,z)<.3||polD(PEGADA,x,z)<2.2||polD(CEMI,x,z)<.3)return false;
    if(!dentro(D.anel,x,z)||polD(D.anel,x,z)>-1.2)return false;if(RES.some(r=>hy(r[0]-x,r[1]-z)<r[2]))return false;
    if(Math.abs(x-CURRAL[0])<CURRAL[2]/2+.6&&Math.abs(z-CURRAL[1])<CURRAL[3]/2+.6)return false;
    if(Math.abs(x-FORJA.x)<FORJA.w/2+.5&&Math.abs(z-FORJA.z)<FORJA.d/2+.8)return false;}
  return true;};
const frente=(p0,p1,lado,w,d,o)=>{/* p0→p1 na linha da parede; a casa fica do lado de fora */const dx=p1[0]-p0[0],dz=p1[1]-p0[1],l=hy(dx,dz)||1,nx=-dz/l*lado,nz=dx/l*lado,mx=(p0[0]+p1[0])/2,mz=(p0[1]+p1[1])/2;return{x:mx+nx*d/2,z:mz+nz*d/2,ry:Math.atan2(-nx,-nz),w,d,...o};};
const corre=(L,lado,o)=>{let s=o.s0||0;const at=s=>{let i=1;while(i<L.length-1&&L[i].s<s)i++;const a=L[i-1],b=L[i],t=Math.max(0,Math.min(1,(s-a.s)/(b.s-a.s||1))),l=hy(b.x-a.x,b.z-a.z)||1,nx=-(b.z-a.z)/l*lado,nz=(b.x-a.x)/l*lado,w=mix(a.w,b.w,t)/2+.02;return[mix(a.x,b.x,t)+nx*w,mix(a.z,b.z,t)+nz*w];};
  const fim=L[L.length-1].s-(o.s1||0);while(s<fim-3.6){let ok=false;for(const w of[r_(6.4,7.8),6.4,5.4,4.6]){for(const d of[r_(7,8.6),6.2,5]){let p0=at(s),e=s+w;while(e<fim&&hy(at(e)[0]-p0[0],at(e)[1]-p0[1])<w)e+=.15;if(e>fim)break;const p1=at(e),q=frente(p0,p1,lado,w,d,{});for(const rec of[0,.25,.55]){const c={...q,x:q.x-Math.sin(q.ry)*rec,z:q.z-Math.cos(q.ry)*rec};if(!livreCasa(c,.28))continue;c.and=R()<(o.tres||.45)?3:2;c.rua=o.id;casas.push(c);s=e+(R()<.16?r_(1.1,1.7):.02);ok=true;break;}if(ok)break;}if(ok)break;}if(!ok)s+=.4;}};
{const P=PRACA.concat([PRACA[0]]);let s=0;const L=P.map((p,i)=>{if(i)s+=hy(p[0]-P[i-1][0],p[1]-P[i-1][1]);return{x:p[0],z:p[1],w:0,s};});for(const l of[-1])corre(L,l,{id:'praca',tres:.75});}
for(const id of['vela','carvao','agua','sal','rostos','norte','parteira','cova','lago'])for(const l of[1,-1]){const r=RUAS.find(q=>q.id===id);corre(r.p,l,{id,s0:1,s1:id==='sino'?1:4,tres:/sino|carvao|vela|sal/.test(id)?.5:.34});}
/* altura: piso na cota mais alta da soleira; a base de pedra desce até o chão mais baixo */
let kc=0;for(const c of casas){c.k=kc++;/* fase 2: estas duas perdem um andar para a igreja aparecer da Rua do Sal (trecho cego: 23 m para 12 m) */if(c.rua==='sal'&&[[3.3,41.2],[8.2,30.5]].some(q=>hy(q[0]-c.x,q[1]-c.z)<1))c.and=2;const C=cantos(c),co=Math.cos(c.ry),si=Math.sin(c.ry);let hi=-99,lo=99;for(let i=0;i<=4;i++)for(const v of[c.d/2+.15,c.d/2-.6,0,-c.d/2]){const u=(i/4-.5)*c.w,h=chao(c.x+u*co+v*si,c.z-u*si+v*co);if(v>c.d/2)hi=Math.max(hi,h);lo=Math.min(lo,h);}
  c.y=hi+.12;c.lo=Math.min(lo,hi)-.35;const antiga=c.id==='celeiro';c.pe=antiga?4.2:3;c.pa=2.55;c.bal=antiga?0:(c.rua&&/norte|parteira|cova|lago/.test(c.rua)?.6:.5);c.beiral=c.pe+(c.and-1)*c.pa;c.empena=c.w<=7.9&&!antiga&&c.id!=='taverna'?1:0;const vao=c.empena?c.w:c.d+c.bal*(c.and-1);c.cume=c.beiral+Math.min(5.2,vao/2*1.18);}
const cantosAlto=c=>{const b=c.bal*(c.and-1);const q={...c,d:c.d+b,x:c.x+Math.sin(c.ry)*b/2,z:c.z+Math.cos(c.ry)*b/2};return q;};
/* ---- muro de quintal onde não há fachada: fecha a rua entre uma casa e outra ---- */
const MUROS=[];for(const r of RUAS){if(r.id==='ruina')continue;for(const l of[1,-1]){let run=[];const fecha=()=>{if(run.length>2)MUROS.push({rua:r.id,p:run,baixo:run.some(q=>q[3])});run=[];};
  for(let i=2;i<r.p.length-(r.valeta||r.id==='lago'?8:2);i++){const a=r.p[i],b=r.p[i+1]||a,c=r.p[i-1],L=hy(b.x-c.x,b.z-c.z)||1,o=a.w/2+.28,x=a.x-(b.z-c.z)/L*l*o,z=a.z+(b.x-c.x)/L*l*o;
    const cur=Math.abs(x-CURRAL[0])<CURRAL[2]/2+1.6&&Math.abs(z-CURRAL[1])<CURRAL[3]/2+3;
    let ruim=!dentro(D.anel,x,z)||polD(D.anel,x,z)>-1||polD(PRACA,x,z)<.9||polD(ADRO,x,z)<.8||polD(PEGADA,x,z)<1||hy(x+31,z-18.6)<4||hy(x-34,z-40)<15.2||Math.abs(x-FORJA.x)<FORJA.w/2+1&&Math.abs(z-FORJA.z)<FORJA.d/2+4||casas.some(c=>hy(c.x-x,c.z-z)<9&&dentro(cantos(c,.12),x,z));
    if(!ruim)for(const[q,s]of viz(x,z))if(s!==r&&hy(q.x-x,q.z-z)<q.w/2+.2||s===r&&hy(q.x-x,q.z-z)<q.w/2-.1){ruim=true;break;}
    if(ruim){fecha();continue;}run.push([x,z,chao(x,z),cur?1:0]);}fecha();}}
/* ---- quem ocupa qual casa: as de porta aberta vão para a vaga mais perto que comporte a planta de hoje ---- */
const anel=D.anel,hoje=D.casas.filter(c=>dentro(anel,c.x,c.z));
const fixas={'-15,-13':'viuva','-25,20':'celeiro','31,24':'taverna','-21.5,-37.5':'sobrado','-20,48.5':'caravana'};
const MUDA=[];for(const h of hoje.slice().sort((a,b)=>b.w*b.d-a.w*a.d)){const f=fixas[h.x+','+h.z];if(h.id==='guarita'){const c=casas.filter(q=>q.id==='guarita').sort((a,b)=>hy(a.x-h.x,a.z-h.z)-hy(b.x-h.x,b.z-h.z))[0];MUDA.push({nome:'guarita',de:[h.x,h.z],para:[c.x,c.z],w:h.w,d:h.d,W:c.w,D:c.d,dist:hy(c.x-h.x,c.z-h.z),aberta:1});continue;}const nome=h.id||f||null;if(f){const c=casas.find(q=>q.id===f);MUDA.push({nome:f,de:[h.x,h.z],para:[c.x,c.z],w:h.w,d:h.d,W:c.w,D:c.d,dist:hy(c.x-h.x,c.z-h.z),aberta:h.aberta||f==='viuva'?1:0});continue;}
  if(!nome){MUDA.push({nome:null,de:[h.x,h.z]});continue;}
  let b=null,bd=1e9;for(const c of casas){if(c.id||c.w<h.w-.6||c.d<h.d-.3)continue;const alvo={padaria:[4,-14],sineiro:[13,-22],coveiro:[-26,-27]}[nome]||[h.x,h.z];const d=hy(c.x-alvo[0],c.z-alvo[1]);if(d<bd){bd=d;b=c;}}
  if(!b){MUDA.push({nome,de:[h.x,h.z],sem:1});continue;}b.id=nome;b.W0=h.w;b.D0=h.d;MUDA.push({nome,de:[h.x,h.z],para:[b.x,b.z],w:h.w,d:h.d,W:b.w,D:b.d,dist:hy(b.x-h.x,b.z-h.z),aberta:h.aberta});}
/* as casas de antes sem nome e sem interior viram as fechadas mais próximas: levam a parede e quem mora nelas */
for(const m of MUDA)if(!m.nome){let b=null,bd=1e9;for(const c of casas){if(c.id||c.muda)continue;const d=hy(c.x-m.de[0],c.z-m.de[1]);if(d<bd){bd=d;b=c;}}if(b){b.muda=1;m.para=[b.x,b.z];m.fechada=1;}}
/* ---- contas de vista ---- */
const perfil=(c,u,v)=>{const b=c.bal*(c.and-1);if(c.empena){return c.y+c.beiral+(c.cume-c.beiral)*Math.max(0,1-Math.abs(u)/(c.w/2));}const m=c.d/2+b/2,vv=v-b/2;return c.y+c.beiral+(c.cume-c.beiral)*Math.max(0,1-Math.abs(vv)/m);};
const tapa=(E,T)=>{const dx=T[0]-E[0],dz=T[2]-E[2],L=hy(dx,dz);for(const c of casas){const co=Math.cos(c.ry),si=Math.sin(c.ry),b=c.bal*(c.and-1);const ex=E[0]-c.x,ez=E[2]-c.z,u0=ex*co-ez*si,v0=ex*si+ez*co,du=dx*co-dz*si,dv=dx*si+dz*co;let t0=0,t1=1;for(const[o,d,a,q]of[[u0,du,-c.w/2,c.w/2],[v0,dv,-c.d/2,c.d/2+b]]){if(Math.abs(d)<1e-9){if(o<a||o>q){t1=-1;break;}continue;}let p=(a-o)/d,r=(q-o)/d;if(p>r)[p,r]=[r,p];t0=Math.max(t0,p);t1=Math.min(t1,r);}if(t0>=t1)continue;if(E[1]+(T[1]-E[1])*t0>c.y+c.cume)continue;for(let k=0;k<=6;k++){const t=mix(t0,t1,k/6),y=E[1]+(T[1]-E[1])*t;const u=u0+du*t,v=v0+dv*t;if(y<perfil(c,u,v)&&!(v>c.d/2&&y<c.y+c.pe))return true;}}return false;};
/* a boca da mina olha para o sul, num pátio: o muro do Beco do Coveiro abre 4 m para se chegar a ela */
for(let i=MUROS.length-1;i>=0;i--){const m=MUROS[i],o=[];let r=[];for(const q of m.p)if(hy(q[0]+37.2,q[1]-24)<2.1){if(r.length>2)o.push({...m,p:r});r=[];}else r.push(q);if(r.length!==m.p.length){if(r.length>2)o.push({...m,p:r});MUROS.splice(i,1,...o);}}
const SEGM=[];for(const m of MUROS)if(!m.baixo)for(let i=0;i<m.p.length-1;i+=3)SEGM.push([m.p[i],m.p[Math.min(m.p.length-1,i+3)]]);
const ALVOS=[];for(const s of[-1,1])for(const h of[24,30,36,42,46,51])for(const dx of[-4,0,4])for(const dz of[0,9])ALVOS.push([s*10.4+dx,h+CAT.piso-0,CAT.z0-dz-.2]);for(const v of[40,55,70,85])for(const h of[24,30])ALVOS.push([0,h+CAT.piso,CAT.z0-v]);
const vistas=()=>RUAS.concat([{id:'praca',nome:'Praça do mercado',p:(()=>{const o=[];for(let x=-8;x<20;x+=2)for(let z=-10;z<16;z+=2)if(polD(PRACA,x,z)<-1)o.push({x,z,y:pracaH(x,z),s:o.length});return o;})()}]).map(r=>{let n=0,v=0,cego=0,mc=0,ult=0;for(const a of r.p){if(r.id!=='praca'&&!dentro(anel,a.x,a.z))continue;if(r.id!=='praca'&&a.s-ult<.95&&a.s)continue;ult=a.s;n++;const E=[a.x,a.y+1.65,a.z];const ok=ALVOS.some(t=>!tapa(E,t));if(ok){v++;cego=0;}else{cego++;mc=Math.max(mc,cego);}}return{id:r.id,nome:r.nome,m:n,ve:v,pct:Math.round(100*v/n),cego:mc};});
const fimDaRua=()=>RUAS.map(r=>{let m=0;for(let i=0;i<r.p.length;i+=3){const a=r.p[i],E=[a.x,50,a.z];let L=0;for(let j=i+2;j<r.p.length;j+=2){const b=r.p[j];let ta=false;for(const c of casas){const C=cantos(c);for(let k=0;k<4;k++){const p=C[k],q=C[(k+1)%4],d=(b.x-a.x)*(q[1]-p[1])-(b.z-a.z)*(q[0]-p[0]);if(Math.abs(d)<1e-9)continue;const t=((p[0]-a.x)*(q[1]-p[1])-(p[1]-a.z)*(q[0]-p[0]))/d,u=((p[0]-a.x)*(b.z-a.z)-(p[1]-a.z)*(b.x-a.x))/d;if(t>0&&t<1&&u>0&&u<1){ta=true;break;}}if(ta)break;}if(!ta)for(const[p,q]of SEGM){const d=(b.x-a.x)*(q[1]-p[1])-(b.z-a.z)*(q[0]-p[0]);if(Math.abs(d)<1e-9)continue;const t=((p[0]-a.x)*(q[1]-p[1])-(p[1]-a.z)*(q[0]-p[0]))/d,u=((p[0]-a.x)*(b.z-a.z)-(p[1]-a.z)*(b.x-a.x))/d;if(t>0&&t<1&&u>0&&u<1){ta=true;break;}}if(!ta)L=Math.max(L,hy(b.x-a.x,b.z-a.z));}m=Math.max(m,L);}return{id:r.id,nome:r.nome,comp:+r.L.toFixed(1),linha:+m.toFixed(1),wmin:Math.min(...r.p.map(a=>a.w)),wmax:Math.max(...r.p.map(a=>a.w)),y0:+r.p[0].y.toFixed(2),y1:+r.p[r.p.length-1].y.toFixed(2),decl:+(100*Math.max(...r.p.slice(8).map((a,i)=>Math.abs(a.y-r.p[i].y)/(a.s-r.p[i].s)))).toFixed(1)};});
const areaPol=P=>{let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1];}return Math.abs(a/2);};
return{base,chao,pracaH,dentro,polD,PRACA,ADRO,PEGADA,CEMI,CAT,CRUZ,POCO,FORJA,FOGO,CURRAL,RUAS,casas,cantos,cantosAlto,ruaPerto,MUROS,MUDA,hoje,vistas,fimDaRua,areaPol,tapa,segD,R,r_,ss,mix};
};
