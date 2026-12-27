/* GERADO por ferramentas/aldermere-rio.py a partir da planta cotada e de aldermere-rio-relevo.js. Não editar à mão. */
if(V8.ALDRIO){
const PL=(()=>{
/* ALDERMERE — planta cotada. Metros; x para leste, z para sul, origem no centro do mapa.
   Tirada da prancha de Felipe (26/12/2026). O desenho e o jogo leem este arquivo: mudou aqui, muda nos dois.
   Régua: a igreja (83 m de comprido). As ruas seguem o corte da prancha: 14 m a principal, 6 m a comum. */
const COTA={agua:4.0,cais:7.4,rua:7.8,muralha:11.5,/* chão ao pé do muro */ilha:8.2,fundo:1.2};
const RUA={principal:14,larga:9,comum:6,beco:3,cais:8};
const hyp=Math.hypot,min=Math.min,max=Math.max,clamp=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v);};
const curva=(P,n=8)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],d=P[min(P.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,u=t*t,w=u*t;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*u+(3*b[j]-a[j]-3*c[j]+d[j])*w)));}}o.push(P[P.length-1]);return o;};
/* distância de um ponto a uma linha: [d, quanto andou, lado] */
const ate=(L,x,z)=>{let m=1e9,an=0,on=0,la=1;for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],dx=b[0]-a[0],dz=b[1]-a[1],l=hyp(dx,dz)||1e-6,t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(l*l),0,1),d=hyp(x-a[0]-dx*t,z-a[1]-dz*t);if(d<m){m=d;on=an+l*t;la=dx*(z-a[1])-dz*(x-a[0])>0?1:-1;}an+=l;}return[m,on,la];};
const dentro=(Q,x,z)=>{let c=false;for(let i=0,j=Q.length-1;i<Q.length;j=i++){const a=Q[i],b=Q[j];if(a[1]>z!==b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;};
/* ================= RIO: nasce na serra a leste, abre em dois na ilha, sai a oeste e desce a Salmoura ================= */
const RIO={
  leste:{w:20,L:curva([[478,-22],[420,2],[366,34],[322,60],[289,68],[262,64],[226,36]])},
  norte:{w:15,L:curva([[262,64],[226,36],[190,2],[150,-33],[102,-56],[51,-64],[4,-56],[-36,-34],[-66,-6],[-100,14],[-128,20]])},
  sul:{w:15,L:curva([[262,64],[232,84],[194,99],[143,109],[92,106],[41,95],[-7,77],[-40,57],[-68,36],[-100,24],[-128,20]])},
  oeste:{w:21,L:curva([[-100,18],[-128,20],[-177,4],[-228,-32],[-268,-72],[-312,-84],[-348,-50],[-356,20],[-344,100],[-318,180],[-290,262],[-262,350]])}};
const agua=(x,z)=>{let m=1e9;for(const k in RIO){const d=ate(RIO[k].L,x,z)[0]-RIO[k].w;if(d<m)m=d;}return m;};/* negativo: dentro d'água */
/* ================= MURALHA ================= */
const TORRES=[[-134,-162],[-46,-189],[49,-198],[141,-169],[210,-118],[266,-56],[316,24],[262,108],[158,167],[60,186],[-22,188],[-139,167],[-241,103],[-313,22],[-292,-32],[-238,-96]];
const VAOS_DE_AGUA=[[6,7],[14,15]];/* entre essas torres o muro vira ponte com grade */
const PORTOES=[{n:'Portão de Ferrugal',t:0,rumo:'Ferrugal e o norte'},{n:'Portão de Aurelia',t:3,rumo:'Aurelia e Hrafnvik'},{n:'Portão das Pedras',t:8,rumo:'Ukhumar'},{n:'Portão do Sal',t:10,rumo:'Salmoura'},{n:'Portão do Brejo',t:11,rumo:'a Lagoa e a Vila do Nevoeiro'},{n:'Portão do Poente',t:13,rumo:'Derradeira'}];
const noMuro=(x,z)=>dentro(TORRES,x,z);
const doMuro=(x,z)=>ate([...TORRES,TORRES[0]],x,z)[0];
/* ================= RUAS ================= */
const RUAS=[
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
const CAIS=[{n:'Cais do Norte',w:8,L:curva([[-240,-81],[-206,-55],[-168,-24],[-128,-10],[-92,-20],[-60,-42],[-22,-72],[4,-86],[51,-93],[108,-85],[164,-58],[206,-24],[244,14],[276,40]],6)},
  {n:'Cais do Sul',w:8,L:curva([[-250,-10],[-214,16],[-176,36],[-132,48],[-84,54],[-50,82],[-14,106],[36,124],[92,135],[148,137],[204,126],[246,106]],6)}];
/* ================= PONTES: de margem a margem ================= */
const PONTES=[{n:'Ponte do Sino',a:[-84,-28],b:[-49,8],w:14,casas:true,arcos:3},{n:'Ponte do Sino, sul',a:[-49,22],b:[-84,52],w:14,casas:true,arcos:3},
  {n:'Ponte de Aurelia',a:[116,-82],b:[107,-34],w:9,arcos:3},{n:'Ponte das Pedras',a:[140,82],b:[147,134],w:9,arcos:3},{n:'Ponte dos Livros',a:[44,68],b:[33,122],w:7,arcos:3},{n:'Ponte do Poente',a:[-326,23],b:[-384,28],w:9,arcos:3,fora:true}];
/* ================= PRAÇAS E LUGARES ================= */
const PRACAS=[{n:'Praça da Fonte',Q:[[-184,-46],[-150,-66],[-112,-62],[-100,-34],[-126,-22],[-164,-34]],fonte:[-139,-46]},
  {n:'Praça da Feira',Q:[[-104,-136],[-52,-146],[-40,-96],[-88,-84]],bancas:true},
  {n:'Adro de St. Cuthbert',Q:[[52,-30],[150,-24],[196,14],[204,48],[180,70],[120,74],[54,60]]},
  {n:'Largo dos Livros',Q:[[-78,100],[-60,106],[-62,122],[-84,116]]}];
const IGREJA={n:'Igreja de St. Cuthbert',c:[108,20],l:83,w:34,/* porta para oeste, de frente para a praça da ilha */ang:0};
const CLAUSTRO={n:'Claustro',c:[36,16],l:40,w:62};
const ESCOLA={n:'Escola dos Copistas',c:[-34,140],l:44,w:30,ang:.12};
const PORTO={n:'Porto do rio',L:[[-226,-10],[-176,24],[-132,37]],pieres:5};
const HORTAS=[[[-204,-86],[-140,-128],[-116,-96],[-168,-66]],[[60,-172],[116,-160],[108,-134],[60,-138]],[[60,148],[140,154],[144,162],[60,176]],[[-120,170],[-60,176],[-62,152],[-112,146]],[[-10,44],[26,44],[14,58],[-4,52]]];
/* ================= COTA DO CHÃO ================= */
const LIV=[[7.4,0],[7.8,14],[9.2,60],[11.5,130]];
const chao=(x,z)=>{const a=agua(x,z);if(a<=0)return max(COTA.fundo,COTA.agua-.5-ss(0,-7,a)*2.6);let h=LIV[3][0];for(let i=0;i<3;i++)if(a<LIV[i+1][1]){h=LIV[i][0]+(LIV[i+1][0]-LIV[i][0])*(a-LIV[i][1])/(LIV[i+1][1]-LIV[i][1]);break;}return h;};
/* ================= LOTES: casas geminadas de frente para a rua ================= */
const lotes=()=>{let s=20261226;const R=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;},O=[],bate=(Q,m)=>{for(const o of O){const dx=o.x-Q.x,dz=o.z-Q.z;if(dx*dx+dz*dz>(o.r+Q.r)**2)continue;if(sat(o,Q,m))return true;}return false;};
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
const ILHA_RUAS=[{n:'Rua da Ilha, norte',w:6,L:[[-40,8],[-20,0],[4,-22],[17,-32],[60,-36]]},{n:'Rua da Ilha, sul',w:6,L:[[-40,22],[-12,42],[16,56],[44,64]]}];

return{COTA,RUA,curva,ate,dentro,RIO,agua,TORRES,VAOS_DE_AGUA,PORTOES,noMuro,doMuro,RUAS,CAIS,PONTES,PRACAS,IGREJA,CLAUSTRO,ESCOLA,PORTO,HORTAS,chao,lotes,ILHA_RUAS};})();V8.planta=PL;
/* relevo da cidade do rio: patamares que sobem da água ao muro; fora dele, encosta até o chão de sempre e leito escavado */
{
  const {ss,mix,clamp}=V8,I=V8.ilha,hyp=Math.hypot,g0=groundH;
  /* distância à água (negativa dentro) e ao muro (positiva dentro), numa grade de 2 m: a conta exata só perto da margem */
  const X0=-420,Z0=-260,ST=2,NX=461,NZ=316,A=new Float32Array(NX*NZ),C=4,cx=Math.ceil(NX/C)+1,cz=Math.ceil(NZ/C)+1,G=new Float32Array(cx*cz);
  for(let j=0;j<cz;j++)for(let i=0;i<cx;i++)G[j*cx+i]=PL.agua(X0+i*C*ST,Z0+j*C*ST);
  for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const a=i/C|0,b=j/C|0,f=i/C-a,g=j/C-b,k=b*cx+a,v=(G[k]*(1-f)+G[k+1]*f)*(1-g)+(G[k+cx]*(1-f)+G[k+cx+1]*f)*g;A[j*NX+i]=Math.abs(v)<16?PL.agua(X0+i*ST,Z0+j*ST):v;}
  const agua=(x,z)=>{const u=(x-X0)/ST,v=(z-Z0)/ST;if(u<0||v<0||u>=NX-1||v>=NZ-1)return 1e3;const i=u|0,j=v|0,f=u-i,g=v-j,k=j*NX+i;return(A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+NX]*(1-f)+A[k+NX+1]*f)*g;};
  const muro=(x,z)=>{if(x<-420||x>420||z<-300||z>300)return-1e3;const d=PL.doMuro(x,z);return PL.noMuro(x,z)?d:-d;};
  const LIV=[[7.4,0],[7.8,14],[9.2,60],[11.5,130]],pat=a=>{for(let i=0;i<3;i++)if(a<LIV[i+1][1])return mix(LIV[i][0],LIV[i+1][0],(a-LIV[i][1])/(LIV[i+1][1]-LIV[i][1]));return 11.5;};
  /* a leste o rio vem da serra em corredeira; dentro dos muros e a oeste a água é parada */
  const nivel=(x,z)=>4+Math.max(0,x-296)*.19,leito=(x,z,a)=>nivel(x,z)-.5-2.6*ss(0,-7,a);
  const dentro=(x,z)=>x>X0&&x<X0+(NX-1)*ST&&z>Z0&&z<Z0+(NZ-1)*ST;
  const some=(x,z)=>ss(362,330,z)*ss(498,470,x);/* onde o leito desenhado acaba */
  const h=(x,z)=>{const g=g0(x,z);if(!dentro(x,z))return g;const m=muro(x,z),a=agua(x,z);
    if(m>0)return a<=0?leito(x,z,a):pat(a);
    const n=nivel(x,z),t=ss(4,64,-m);let c=mix(pat(Math.max(0,a)),g,t);const q=some(x,z);if(q<=0)return c;
    if(a<=0)return mix(c,leito(x,z,a),q);
    const up=n+.35+a*(.34+.004*a),dn=n+.5-Math.max(0,a-9)*.25;/* longe da água, e antes da borda da grade, a encosta volta à altura de sempre: sem isso o leito acabava num degrau de 120 m a oeste */c=mix(c,Math.max(dn,Math.min(up,c)),q*(1-ss(45,115,a))*(a<20?1:ss(-418,-376,x)*ss(-258,-226,z)));return c;};
  groundH=h;V8.rebaixo=(x,z)=>h(x,z)-g0(x,z);
  /* dentro dos muros só batem as coisas da cidade: a encosta das estradas empurrava por cima da mureta do cais */
  {const c=collide;collide=function(pos,r,zone='vila'){if(zone!=='vila'||!V8.planta||!V8.planta.cidade(pos.x,pos.z))return c(pos,r,zone);for(const o of obstacles){if(o.casa)continue;const dx=pos.x-o.x,dz=pos.z-o.z,m=o.r+r,d=hyp(dx,dz);if(d<m&&d>.001){pos.x=o.x+dx/d*m;pos.z=o.z+dz/d*m;}}};}
  const naVia=(()=>{const V=[...PL.CAIS,...PL.RUAS,...PL.ILHA_RUAS],B=V.map(v=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const[x,z]of v.L){a=Math.min(a,x);b=Math.min(b,z);c=Math.max(c,x);d=Math.max(d,z);}return[a-9,b-9,c+9,d+9];}),bo=(Q,x,z)=>{const d=PL.ate([...Q,Q[0]],x,z)[0];return PL.dentro(Q,x,z)?d:-d;};
    /* positivo sobre o calçamento, em metros até a beira */
    return(x,z)=>{let m=-9;for(let i=0;i<V.length;i++){const b=B[i];if(x<b[0]||z<b[1]||x>b[2]||z>b[3])continue;m=Math.max(m,V[i].w/2-PL.ate(V[i].L,x,z)[0]);}for(const p of PL.PRACAS)m=Math.max(m,bo(p.Q,x,z));return m;};})();
  const cidade=(x,z)=>x>-330&&x<330&&z>-210&&z<200&&muro(x,z)>-7,rio=(x,z)=>dentro(x,z)&&agua(x,z)<(muro(x,z)>0?0:3)&&some(x,z)>.3;
  const fora=(x,z)=>cidade(x,z)||rio(x,z);
  const _t=terrainAt;terrainAt=function(zn,x,z){if(zn==='vila'&&dentro(x,z)){const a=agua(x,z);if(a<-.2&&some(x,z)>.5&&!(V8.naPonte&&V8.naPonte(x,z)))return a>-1.6?{name:'beira do rio',speed:.7,stam:1.25,noise:1.1,wet:1,vadeia:true}:{name:'o rio',speed:.5,stam:1.5,noise:1.1,water:true,deep:true,wet:1};
    if(muro(x,z)>0)return naVia(x,z)>0?{name:'calçamento',speed:1.04,stam:.95,noise:1.25}:{name:'terra batida',speed:1,stam:1,noise:1};}return _t(zn,x,z);};
  {const c=I.cidade,s=V8.semCapim,l=I.livre,b=I.bosque,p=I.pele;
   I.cidade=(x,z)=>fora(x,z)||!!(c&&c(x,z));V8.semCapim=(x,z)=>fora(x,z)||!!(s&&s(x,z));I.livre=(x,z)=>!fora(x,z)&&l(x,z);I.bosque=(x,z)=>fora(x,z)?0:b(x,z);
   I.pele=(Q,x,z)=>{const r=p(Q,x,z)||Q;if(fora(x,z)){r.g=0;r.t=Math.max(r.t,.8);}return r;};
   const d=I.chaoDe;I.chaoDe=(x,z,s_,l_)=>{const q=d(x,z,s_,l_);return cidade(x,z)?q-1.8*ss(-4.6,-2.2,muro(x,z)):dentro(x,z)&&s_>=5&&agua(x,z)<s_?q-3:q;};}
  /* árvore, cerca e pedra soltas do vale antigo não ficam no meio da rua */
  for(let i=CERCAS.length-1;i>=0;i--)if(fora(CERCAS[i][0],CERCAS[i][1]))CERCAS.splice(i,1);
  if(tree.list)tree.list=tree.list.filter(t=>!fora(t[0],t[1]));
  /* ---- A VILA SE MUDA: casa que abre vai para um lote de verdade; todo ponto do vale antigo tem o seu lugar novo ----
     muda(x,z): perto de casa vai com a casa; St. Cuthbert vai com a igreja; o resto da praça velha cabe na Praça da Feira.
     Só responde pelo vale antigo, e nenhum lugar novo cai nele: aplicar duas vezes não muda nada */
  const L=V8.planta.L=PL.lotes(),velho=(x,z)=>hyp(x,z)<63||Math.abs(x)<24&&z<-31&&z>-107,VC=[];
  {const livre=L.filter(l=>l.tipo!=='ponte'&&l.tipo!=='beco'&&!velho(l.x,l.z)&&!velho(l.x+l.fx*7,l.z+l.fz*7)&&l.w>5.9&&hyp(l.x+95,l.z+85)<95),nota=(l,id)=>hyp(l.x+88,l.z+96)-(/taverna|padaria|ferreiro|ervas|cervejaria/.test(id)?(l.tipo==='praca'?60:l.tipo==='loja'?30:0):0)-(id==='taverna'?(l.w*l.d-60)*4:0)-(id==='pescador'&&l.tipo==='cais'?90:0);
   const ord=CASAS.filter(c=>velho(c.x,c.z)).sort((a,b)=>(b.id==='taverna')-(a.id==='taverna')||(/padaria|ferreiro|ervas|cervejaria|pescador/.test(b.id||'')-/padaria|ferreiro|ervas|cervejaria|pescador/.test(a.id||'')));
   for(const c of ord){let b=null,bn=1e9;for(const l of livre){if(l.casa)continue;const n=nota(l,c.id||'');if(n<bn){bn=n;b=l;}}if(!b){console.warn('Aldermere do rio: faltou lote',c.id);break;}b.casa=c;const an={x:c.x,z:c.z,ry:c.ry,w:c.w,d:c.d};VC.push([an,c]);
     let y=-9;for(const u of[-.5,0,.5])for(const v of[-.5,0,.5])y=Math.max(y,h(b.x-b.fz*u*b.w+b.fx*v*b.d,b.z+b.fx*u*b.w+b.fz*v*b.d));b.FL=y+.12;Object.assign(c,{x:b.x,z:b.z,ry:Math.atan2(b.fx,b.fz),w:b.w-.3,d:b.d-.3,h:Math.min(c.h,2.85),FLn:b.FL,movida:[an.x,an.z]});}}
  /* o castelo em ruínas e o Círculo Ancestral ficavam onde agora há rua: vão inteiros para fora dos muros. [x, z, raio, dx, dz] */
  const BLOCO=PL.BLOCO=[[135,-97,36,95,-118],[92,30,21,-88,-300]];
  const FIXO=[/* a horta velha virou rua: a colheita vai para a horta do norte */[-26,6,-176,-88],[-20,16,-165,-95],[-30,20,-154,-103],[18,12,-160,-84],[26,20,-148,-92],[16,22,-138,-101],[-23,11,-152,-88],[9.5,8,-139,-40.4],[30,37,-206,-30],[12,120,-206,-30]];
  const seco=p=>{let[x,z]=p;if(!cidade(x,z))return p;for(let i=0;i<40&&agua(x,z)<2;i++){const e=1,a=agua(x+e,z)-agua(x-e,z),b=agua(x,z+e)-agua(x,z-e),l=hyp(a,b)||1;x+=a/l*.6;z+=b/l*.6;}return[x,z];};
  const muda=V8.muda=(x,z)=>seco(muda0(x,z)),muda0=(x,z)=>{for(const f of FIXO)if(hyp(x-f[0],z-f[1])<1.2)return[f[2],f[3]];for(const b of BLOCO)if(hyp(x-b[0],z-b[1])<b[2])return[x+b[3],z+b[4]];if(!velho(x,z))return[x,z];let b=null,bd=7.5;for(const v of VC){const d=hyp(v[0].x-x,v[0].z-z);if(d<bd){bd=d;b=v;}}
    if(b){const[a,c]=b,co=Math.cos(a.ry),si=Math.sin(a.ry),dx=x-a.x,dz=z-a.z;let u=dx*co-dz*si,v=dx*si+dz*co;u=clamp(u*c.w/a.w,-c.w/2,c.w/2);if(v>a.d/2-.4)v+=(c.d-a.d)/2;else if(Math.abs(v)>a.d/2||Math.abs(dx*co-dz*si)>a.w/2)v=c.d/2+1.4;/* atrás e ao lado agora é parede do vizinho: fica à porta */const C=Math.cos(c.ry),Q=Math.sin(c.ry);return[c.x+u*C+v*Q,c.z-u*Q+v*C];}
    if(Math.abs(x)<24&&z<-24)return[108-(z+69),20+x];return[-72+x*.36,-114+z*.36];};
  /* as pedras soltas desses dois lugares vão junto, cada uma no chão do seu ponto; o covil vazio e o resto do vale somem em 89zh3 */
  for(const o of[...scene.children]){if(!o.position)continue;const p=o.position;for(const b of BLOCO)if(hyp(p.x-b[0],p.z-b[1])<b[2]&&p.y<120){const y=g0(p.x,p.z);p.x+=b[3];p.z+=b[4];p.y+=h(p.x,p.z)-y;if(!o.matrixAutoUpdate)o.updateMatrix();break;}}
  for(const o of obstacles)for(const b of BLOCO)if(hyp(o.x-b[0],o.z-b[1])<b[2]){o.x+=b[3];o.z+=b[4];break;}
  STONE.x+=BLOCO[1][3];STONE.z+=BLOCO[1][4];
  /* nomes do mapa e ar de cada lugar */
  for(let i=PLACES.length-1;i>=0;i--){const q=PLACES[i];[q.x,q.z]=muda(q.x,q.z);if(!/fogueira|poco|capela|cripta|catedral|ferreiro/.test(q.id)&&cidade(q.x,q.z))PLACES.splice(i,1);}
  if(V8.BIOMAS)for(const k in V8.BIOMAS){const b=V8.BIOMAS[k];if(!(b.r>1))continue;if(k==='vila'){b.x=0;b.z=0;b.r=250;}else if(k==='catedral'){b.x=108;b.z=20;b.r=52;}else if(k==='fundo'){b.x=-150;b.z=262;}else{const[x,z]=muda(b.x,b.z);if(cidade(x,z)){b.r=1;b.x=0;b.z=0;}else{b.x=x;b.z=z;}}}
  {const leva=o=>{const[a,b]=muda(o.x,o.z);if(a===o.x&&b===o.z)return false;o.x=a;o.z=b;return true;};
   for(const v of villagers)if((v.zone||'vila')==='vila'){leva(v.home);leva(v.pos);}
   for(const o of interactables)if(o.zone==='vila'){const x=o.x,z=o.z;if(leva(o)&&o.mesh&&o.mesh.position&&hyp(o.mesh.position.x-x,o.mesh.position.z-z)<2)o.mesh.position.set(o.x,h(o.x,o.z),o.z);}
   const ai=addInteract;addInteract=function(zn,x,z,...r){if(zn==='vila')[x,z]=muda(x,z);return ai(zn,x,z,...r);};
   const mv=makeVillager;makeVillager=function(x,z,...r){[x,z]=muda(x,z);return mv(x,z,...r);};}
  Object.assign(V8.planta,{sdAgua:agua,sdMuro:muro,nivel,naVia,cidade,rioEm:rio,alto:h,semCidade:g0,fora});
}

}
