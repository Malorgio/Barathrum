/* ALDERMERE — planta cotada. Metros; x para leste, z para sul, origem no centro do mapa.
   Tirada da prancha de Felipe (26/12/2026). O desenho e o jogo leem este arquivo: mudou aqui, muda nos dois.
   Régua: a igreja (83 m de comprido). As ruas seguem o corte da prancha: 14 m a principal, 6 m a comum. */
export const COTA={agua:4.0,cais:7.4,rua:7.8,muralha:11.5,/* chão ao pé do muro */ilha:8.2,fundo:1.2};
export const RUA={principal:14,larga:9,comum:6,beco:3,cais:8};
const hyp=Math.hypot,min=Math.min,max=Math.max,clamp=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v);};
export const curva=(P,n=8)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],d=P[min(P.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,u=t*t,w=u*t;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*u+(3*b[j]-a[j]-3*c[j]+d[j])*w)));}}o.push(P[P.length-1]);return o;};
/* distância de um ponto a uma linha: [d, quanto andou, lado] */
export const ate=(L,x,z)=>{let m=1e9,an=0,on=0,la=1;for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],dx=b[0]-a[0],dz=b[1]-a[1],l=hyp(dx,dz)||1e-6,t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(l*l),0,1),d=hyp(x-a[0]-dx*t,z-a[1]-dz*t);if(d<m){m=d;on=an+l*t;la=dx*(z-a[1])-dz*(x-a[0])>0?1:-1;}an+=l;}return[m,on,la];};
export const dentro=(Q,x,z)=>{let c=false;for(let i=0,j=Q.length-1;i<Q.length;j=i++){const a=Q[i],b=Q[j];if(a[1]>z!==b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;};
/* ================= RIO: nasce na serra a leste, abre em dois na ilha, sai a oeste e desce a Salmoura ================= */
export const RIO={
  leste:{w:20,L:curva([[478,-22],[420,2],[366,34],[322,60],[289,68],[262,64],[226,36]])},
  norte:{w:15,L:curva([[262,64],[226,36],[190,2],[150,-33],[102,-56],[51,-64],[4,-56],[-36,-34],[-66,-6],[-100,14],[-128,20]])},
  sul:{w:15,L:curva([[262,64],[232,84],[194,99],[143,109],[92,106],[41,95],[-7,77],[-40,57],[-68,36],[-100,24],[-128,20]])},
  oeste:{w:21,L:curva([[-100,18],[-128,20],[-177,4],[-228,-32],[-268,-72],[-312,-84],[-348,-50],[-356,20],[-344,100],[-318,180],[-290,262],[-262,350]])}};
export const agua=(x,z)=>{let m=1e9;for(const k in RIO){const d=ate(RIO[k].L,x,z)[0]-RIO[k].w;if(d<m)m=d;}return m;};/* negativo: dentro d'água */
/* ================= MURALHA ================= */
export const TORRES=[[-134,-162],[-46,-189],[49,-198],[141,-169],[210,-118],[266,-56],[316,24],[262,108],[158,167],[60,186],[-22,188],[-139,167],[-241,103],[-313,22],[-292,-32],[-238,-96]];
export const VAOS_DE_AGUA=[[6,7],[14,15]];/* entre essas torres o muro vira ponte com grade */
export const PORTOES=[{n:'Portão de Ferrugal',t:0,rumo:'Ferrugal e o norte'},{n:'Portão de Aurelia',t:3,rumo:'Aurelia e Hrafnvik'},{n:'Portão das Pedras',t:8,rumo:'Ukhumar'},{n:'Portão do Sal',t:10,rumo:'Salmoura'},{n:'Portão do Brejo',t:11,rumo:'a Lagoa e a Vila do Nevoeiro'},{n:'Portão do Poente',t:13,rumo:'Derradeira'}];
export const noMuro=(x,z)=>dentro(TORRES,x,z);
export const doMuro=(x,z)=>ate([...TORRES,TORRES[0]],x,z)[0];
/* ================= RUAS ================= */
export const RUAS=[
  {n:'Rua do Sino, norte',w:14,L:[[-134,-162],[-112,-108],[-90,-46],[-84,-24]]},
  {n:'Rua do Sino, sul',w:14,L:[[-84,54],[-98,96],[-118,136],[-139,167]]},
  {n:'Rua da Lã',w:6,L:[[-46,-189],[-34,-130],[-22,-76]]},
  {n:'Rua dos Tintureiros',w:6,L:[[49,-198],[49,-140],[49,-88]]},
  {n:'Rua de Aurelia',w:9,L:[[141,-169],[128,-120],[118,-78]]},
  {n:'Rua das Pedras',w:9,L:[[158,167],[154,150],[148,132]]},
  {n:'Rua dos Livros',w:6,L:[[-22,188],[12,150],[30,118]]},
  {n:'Rua do Poente',w:9,L:[[-313,22],[-262,46],[-200,48],[-140,52],[-84,54]]},
  {n:'Rua do Muro Norte',w:6,L:curva([[-134,-150],[-46,-174],[49,-182],[134,-154],[200,-106],[252,-50],[292,16]])},
  {n:'Rua do Muro Sul',w:6,L:curva([[-292,32],[-232,92],[-139,152],[-22,173],[60,170],[148,152],[232,108]])},
  {n:'Travessa das Hortas',w:3,L:[[-112,-108],[-70,-118],[-38,-124]]},{n:'Beco do Fuso',w:3,L:[[-34,-130],[8,-134],[49,-136]]},
  {n:'Beco dos Fornos',w:3,L:[[49,-132],[90,-128],[128,-120]]},{n:'Travessa Longa',w:6,L:[[128,-120],[176,-78],[226,-26],[258,10]]},
  {n:'Beco do Sineiro',w:3,L:[[-30,15],[8,12]]},{n:'Beco do Couro',w:3,L:[[-200,48],[-190,84],[-176,126]]},{n:'Rua dos Copistas',w:6,L:[[-98,96],[-50,116],[-14,126],[24,130],[90,142],[152,142]]},
  {n:'Beco da Cera',w:3,L:[[-262,46],[-226,72],[-190,84],[-98,96]]}];
/* cais: a rua corre 13 m para dentro da beira d'água */
export const CAIS=[{n:'Cais do Norte',w:8,L:curva([[-240,-81],[-206,-55],[-168,-24],[-128,-10],[-92,-20],[-60,-42],[-22,-72],[4,-86],[51,-93],[108,-85],[164,-58],[206,-24],[244,14],[276,40]],6)},
  {n:'Cais do Sul',w:8,L:curva([[-250,-10],[-214,16],[-176,36],[-132,48],[-84,54],[-50,82],[-14,106],[36,124],[92,135],[148,137],[204,126],[246,106]],6)}];
/* ================= PONTES: de margem a margem ================= */
export const PONTES=[{n:'Ponte do Sino',a:[-84,-28],b:[-49,8],w:14,casas:true,arcos:3},{n:'Ponte do Sino, sul',a:[-49,22],b:[-84,52],w:14,casas:true,arcos:3},
  {n:'Ponte de Aurelia',a:[116,-82],b:[107,-34],w:9,arcos:3},{n:'Ponte das Pedras',a:[140,82],b:[147,134],w:9,arcos:3},{n:'Ponte dos Livros',a:[44,68],b:[33,122],w:7,arcos:3},{n:'Ponte do Poente',a:[-326,23],b:[-384,28],w:9,arcos:3,fora:true}];
/* ================= PRAÇAS E LUGARES ================= */
export const PRACAS=[{n:'Praça da Fonte',Q:[[-184,-46],[-150,-66],[-112,-62],[-100,-34],[-126,-22],[-164,-34]],fonte:[-139,-46]},
  {n:'Praça da Feira',Q:[[-104,-136],[-52,-146],[-40,-96],[-88,-84]],bancas:true},
  {n:'Adro de St. Cuthbert',Q:[[52,-30],[150,-24],[196,14],[204,48],[180,70],[120,74],[54,60]]},
  {n:'Largo dos Livros',Q:[[-78,100],[-60,106],[-62,122],[-84,116]]}];
export const IGREJA={n:'Igreja de St. Cuthbert',c:[108,20],l:83,w:34,/* porta para oeste, de frente para a praça da ilha */ang:0};
export const CLAUSTRO={n:'Claustro',c:[36,16],l:40,w:62};
export const ESCOLA={n:'Escola dos Copistas',c:[-34,140],l:44,w:30,ang:.12};
export const PORTO={n:'Porto do rio',L:[[-226,-10],[-176,24],[-132,37]],pieres:5};
export const HORTAS=[[[-204,-86],[-140,-128],[-116,-96],[-168,-66]],[[60,-172],[116,-160],[108,-134],[60,-138]],[[60,148],[140,154],[144,162],[60,176]],[[-120,170],[-60,176],[-62,152],[-112,146]],[[-10,44],[26,44],[14,58],[-4,52]]];
/* ================= COTA DO CHÃO ================= */
const LIV=[[7.4,0],[7.8,14],[9.2,60],[11.5,130]];
export const chao=(x,z)=>{const a=agua(x,z);if(a<=0)return max(COTA.fundo,COTA.agua-.5-ss(0,-7,a)*2.6);let h=LIV[3][0];for(let i=0;i<3;i++)if(a<LIV[i+1][1]){h=LIV[i][0]+(LIV[i+1][0]-LIV[i][0])*(a-LIV[i][1])/(LIV[i+1][1]-LIV[i][1]);break;}return h;};
/* ================= LOTES: casas geminadas de frente para a rua ================= */
export const lotes=()=>{let s=20261226;const R=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;},O=[],bate=(Q,m)=>{for(const o of O){const dx=o.x-Q.x,dz=o.z-Q.z;if(dx*dx+dz*dz>(o.r+Q.r)**2)continue;if(sat(o,Q,m))return true;}return false;};
  const cantos=(o,m=0)=>{const c=Math.cos(o.ang),q=Math.sin(o.ang),w=o.w/2-m,d=o.d/2-m;return[[-w,-d],[w,-d],[w,d],[-w,d]].map(([a,b])=>[o.x+a*c-b*q,o.z+a*q+b*c]);};
  const sat=(A,B,m)=>{const a=cantos(A,m),b=cantos(B,m);for(const t of[A.ang,A.ang+Math.PI/2,B.ang,B.ang+Math.PI/2]){const c=Math.cos(t),q=Math.sin(t),p=a.map(v=>v[0]*c+v[1]*q),r=b.map(v=>v[0]*c+v[1]*q);if(max(...p)<=min(...r)||max(...r)<=min(...p))return false;}return true;};
  const obra=[{x:IGREJA.c[0],z:IGREJA.c[1],w:IGREJA.l+8,d:IGREJA.w+26,ang:0,r:60},{x:CLAUSTRO.c[0],z:CLAUSTRO.c[1],w:CLAUSTRO.l+3,d:CLAUSTRO.w+3,ang:0,r:40},{x:ESCOLA.c[0],z:ESCOLA.c[1],w:ESCOLA.l+3,d:ESCOLA.w+3,ang:ESCOLA.ang,r:28},{x:-15,z:-13,w:9,d:9,ang:0,r:6.5}/* a casa da viúva, que fica onde sempre esteve */];
  const VIAS=[...CAIS,...RUAS],ILHA=[{n:'Rua da Ilha, norte',w:6,L:[[-40,8],[-20,0],[4,-22],[17,-32],[60,-36]]},{n:'Rua da Ilha, sul',w:6,L:[[-40,22],[-12,42],[16,56],[44,64]]}];
  const serve=(o,via)=>{const cq=cantos(o),bd=[];for(let i=0;i<4;i++)for(const t of[0,.25,.5,.75]){const a=cq[i],b=cq[(i+1)%4];bd.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);}/* a borda inteira: beco estreito passava entre dois cantos */for(const[x,z]of[...bd,[o.x,o.z]]){if(!noMuro(x,z)||doMuro(x,z)<5.5||agua(x,z)<4.5)return false;for(const v of[...VIAS,...ILHA])if(ate(v.L,x,z)[0]<v.w/2-(v===via?.02:0))return false;for(const p of PONTES)if(ate([p.a,p.b],x,z)[0]<p.w/2+3)return false;for(const p of PRACAS)if(dentro(p.Q,x,z))return false;for(const h of HORTAS)if(dentro(h,x,z))return false;}for(const b of obra)if(hyp(b.x-o.x,b.z-o.z)<b.r+o.r&&sat(b,o,0))return false;return true;};
  const poe=(L,w0,via,lados,tipo)=>{for(const la of lados){let an=2;const tot=L.reduce((a,p,i)=>i?a+hyp(p[0]-L[i-1][0],p[1]-L[i-1][1]):0,0);while(an<tot-3){const w=5.4+R()*3.2,d=8.6+R()*3,m=an+w/2;let q=m,i=0;for(;i<L.length-2;i++){const l=hyp(L[i+1][0]-L[i][0],L[i+1][1]-L[i][1]);if(q<=l)break;q-=l;}const a=L[i],b=L[i+1],l=hyp(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/l,uz=(b[1]-a[1])/l,nx=-uz*la,nz=ux*la,k=w0/2+d/2+.15,o={x:a[0]+ux*q+nx*k,z:a[1]+uz*q+nz*k,w,d,ang:Math.atan2(uz,ux),fx:-nx,fz:-nz,r:hyp(w,d)/2,an:R()<.55?3:R()<.6?4:2,via:via.n,tipo};if(serve(o,via)&&!bate(o,.12)){O.push(o);an+=w;}else an+=1.2;}}};
  for(const p of PRACAS.slice(0,2))poe([...p.Q,p.Q[0]],0,p,[-1],'praca');
  for(const v of RUAS.filter(v=>v.w>=9))poe(v.L,v.w,v,[-1,1],'loja');
  poe(CAIS[0].L,8,CAIS[0],[-1],'cais');poe(CAIS[1].L,8,CAIS[1],[1],'cais');for(const v of ILHA)poe(v.L,v.w,v,[-1,1],'ilha');
  for(const v of RUAS.filter(v=>v.w<9))poe(v.L,v.w,v,[-1,1],v.w<4?'beco':'casa');
  /* a ilha: casas do adro, de costas para o rio e de frente para a igreja */{const p=PRACAS[2];poe([...p.Q,p.Q[0]],0,p,[-1],'ilha');}
  for(const p of PONTES)if(p.casas){const l=hyp(p.b[0]-p.a[0],p.b[1]-p.a[1]),ux=(p.b[0]-p.a[0])/l,uz=(p.b[1]-p.a[1])/l,n=Math.floor((l-4)/5.6);for(const la of[-1,1])for(let i=0;i<n;i++){const m=2+(i+.5)*(l-4)/n,nx=-uz*la,nz=ux*la;if(agua(p.a[0]+ux*m+nx*6.4,p.a[1]+uz*m+nz*6.4)>-1)continue;/* sobre o cais não: ele passa livre pela cabeça da ponte */O.push({x:p.a[0]+ux*m+nx*6.4,z:p.a[1]+uz*m+nz*6.4,w:(l-4)/n,d:4.4,ang:Math.atan2(uz,ux),fx:-nx,fz:-nz,r:4,an:2,via:p.n,tipo:'ponte'});}}
  return O;};
export const ILHA_RUAS=[{n:'Rua da Ilha, norte',w:6,L:[[-40,8],[-20,0],[4,-22],[17,-32],[60,-36]]},{n:'Rua da Ilha, sul',w:6,L:[[-40,22],[-12,42],[16,56],[44,64]]}];
