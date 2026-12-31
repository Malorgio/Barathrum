/* 15. Igreja das Colunas Emprestadas: igreja baixa feita do que sobrou do império: tambores de coluna deitados na parede, lápides,
   degraus de mármore, um nome imperial de cabeça para baixo sobre a porta. Em cima, uma torre grande demais para ela. Perto, as casas
   da aldeia de quarenta pessoas e as colunas que ainda esperam no capim, porque a igreja também é pedreira. Forma própria do Barathrum: a torre ficou ao lado, maior que a igreja inteira. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,muroSeco,caixaFaixas,telhadoPlano,torreQuadrada}from'../kit2.js';
import{talha,casaPedra}from'../pecas.js';
const GI=.25,L=9.6,W=8.2,HN=4.6,estrada=(x,z)=>Math.abs(z-30-4*Math.sin(x*.03))-2.2,patio=(x,z)=>hyp((x-1)*.8,z-8)-9;
const CASAS=[[-19,4,.6],[-16,-12,1.9],[18,-8,-1.3],[21,9,-.9]];
export default{p:[3594,66],quem:12,ondas:1.0,sombra:[26,52],luz:{...LUZ.seco,sol:[-.62,.50,.60]},
 terra:(x,z,h)=>{const d=hyp(x,z);return h*ss(14,70,d)*.8+(fbm(x*.1,z*.1,3)-.5)*.7*ss(7,12,d)+(noise(x*.3,z*.3)-.5)*.12;},
 async monta(K){
  const pd=await mat('pedra',{esc:1.3,cor:[.70,.62,.50],sat:.5,liquen:.5,musgo:.05,escorre:.45,rel:1.2}),mm=await mat('pedra',{esc:.7,cor:[.92,.90,.86],sat:.2,liquen:.35,escorre:.4}),
   te=await mat('rocha',{esc:.9,cor:[.56,.52,.48],sat:.3,liquen:.6,lado:1}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.42,.36,.30],sat:.5}),tb=await mat('tabua',{esc:1.1,tri:0,cor:[.46,.40,.34]}),
   br=await mat('reboco',{esc:.8,cor:[.78,.70,.58],sat:.5,escorre:.5}),tl=await mat('alven',{esc:.7,cor:[.70,.42,.30],sat:.7}),esc=await mat('lama',{esc:1,cor:[.04,.04,.04]}),pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7}),arg=await mat('alven',{esc:2,cor:[.42,.38,.32]});
  await chaoDe(K,'seco',(x,z)=>[Math.max(ss(.8,-.6,estrada(x,z)),ss(1,-1,patio(x,z))*.7,ss(1,.2,Math.abs(x-1-1.2*Math.sin(z*.2)))*ss(9,14,z)*ss(30,26,z)*.8),0,0,.5]);
  /* a nave: pedra miúda, sem faixa de tijolo, porta no oeste */
  const{y0,em}=caixaFaixas(K,pd,pd,{x:0,z:0,ry:GI,L,W,h:HN,ft:0,sem:3,nome:'ig',vaos:[[L/2,0,1.3,2.3],[2.1,2.4,.32,.9],[L-2.1,2.4,.32,.9]]});
  K.poe(caixa(L-1.1,HN,W-1.1),arg,em(0,HN/2,0));K.poe(caixa(1.3,2.3,.05),esc,em(0,1.15,W/2-.1));
  /* os empréstimos: tambores deitados com a ponta para fora, lápides de lado, pedaços de friso */
  semente(21);const face=(i,u,y,d=0)=>{const F=[[0,W/2,0],[L/2,0,PI/2],[0,-W/2,PI],[-L/2,0,-PI/2]][i],a=F[2];return em(F[0]+Math.cos(a)*u+Math.sin(a)*d,y,F[1]-Math.sin(a)*u+Math.cos(a)*d,a);};
  for(let n=0;n<26;n++){const i=n%4,ll=i%2?W:L,u=r_(-ll/2+.8,ll/2-.8),y=r_(.3,HN-.6);if(i===0&&Math.abs(u)<1.3&&y<2.8)continue;const r=r_(.22,.36);K.poe(new THREE.CylinderGeometry(r,r,.62,20).rotateX(PI/2),mm,face(i,u,y,.06),[r_(.9,1.05),r_(.9,1.02),.95]);}
  for(let n=0;n<12;n++){const i=(n*3)%4,ll=i%2?W:L,u=r_(-ll/2+1,ll/2-1),y=r_(.5,HN-1);if(i===0&&Math.abs(u)<1.6)continue;const g=talha(.5,.9,.02,(q,w,h)=>{q.lineWidth=.025;q.strokeRect(.04,.04,w-.08,h-.08);for(let k=0;k<4;k++)q.fillRect(.1,.18+k*.14,w-.2-(k%2)*.1,.05);},90);K.poe(g,mm,face(i,u,y,.03).multiply(m4(0,0,0,0,1,1,1,0,R()<.5?PI/2:0)));K.poe(caixa(.5,.9,.06),mm,face(i,u,y,0).multiply(m4(0,0,0,0,1,1,1,0,0)));}
  /* sobre a porta: a inscrição imperial de cabeça para baixo */
  {const g=talha(2.6,.5,.03,(q,w,h)=>{q.translate(w,h);q.rotate(PI);q.font='bold 0.27px serif';q.fillText('IMP·CAES·AVG·PROV',.12,.36);q.lineWidth=.02;q.strokeRect(.04,.04,w-.08,h-.08);},120);K.poe(g,mm,face(0,0,2.75,.05));K.poe(caixa(2.6,.5,.07),mm,face(0,0,2.75,.01));}
  /* degraus de mármore de tamanhos que não combinam */
  for(let k=0;k<3;k++)K.inst('dg',bloco(540+k,.05,.03),mm,face(0,r_(-.15,.15),-.05+k*.17,W*0+.9-k*.32).multiply(m4(0,0,0,r_(-.06,.06),2.6-k*.4+r_(-.2,.2),.2,.55)),[.95,.95,.92]);
  /* o telhado de lajes e a torre grande demais em cima da nave */
  telhadoPlano(K,te,em(0,HN-.05,0),L,W,1.4,{beiral:.35,quatro:1});
  const tx=(L/2+2.3)*Math.cos(GI),tz=-(L/2+2.3)*Math.sin(GI);const{em:et}=torreQuadrada(K,pd,{x:tx,z:tz,ry:GI,l0:5.6,l1:4.6,h:15.5,sem:7,nome:'tor',jan:[[0,0,12.6,.6,1.3],[1,0,12.6,.6,1.3],[2,0,12.6,.6,1.3],[3,0,12.6,.6,1.3],[0,0,6.4,.3,.7],[3,0,0,1.2,2.4]]});
  telhadoPlano(K,te,et(0,15.45,0),4.6,4.6,2.6,{beiral:.3,quatro:1});
  /* a abside no leste: meia-volta com telhado de lajes em meia-pirâmide */
  {const ax=-L/2,R0=2.6;K.parede('ab',pd,{y0:-.5,y1:3.4,L:PI*R0,hh:[.22,.36],ll:[.35,.9],esp:.55,sem:41,de:(s,y)=>{const a=s/R0+PI/2;const p=V(ax+Math.cos(a)*R0,y,Math.sin(a)*R0).applyAxisAngle(V(0,1,0),GI);return{p:[p.x,y0+p.y,p.z],ry:PI/2-a+GI};}});
   const g=new THREE.ConeGeometry(R0+.35,1.4,16,1,true,PI,PI);K.poe(g,te,em(ax,3.4+.7,0,PI/2));}
  /* a aldeia: casas de pedra com telha de barro */
  CASAS.forEach(([x,z,ry],i)=>casaPedra(K,{pd,vi,tb,br,te:tl,arg,id:'c'},{x,z,ry,L:r_(6.5,8.5),W:r_(5,6),h:2.8,cai:1.5,sem:i+3,vaos:[[2,0,1,2],[4.8,1.1,.7,.8]]}));
  muroSeco(K,pd,[[-26,-20],[-12,-24],[4,-24],[18,-20]],1.0,.6,{sem:4});
  /* as colunas que esperam no capim: tambores, um capitel, a ponta de um friso */
  for(const[x,z,r,l,ry]of[[6,14,.34,1.1,.4],[7.5,15.5,.32,.9,1.7],[-6,15,.3,1.3,2.2],[9,12,.36,.7,.9]])K.poe(new THREE.CylinderGeometry(r,r,l,20).rotateZ(PI/2),mm,m4(x,K.alt(x,z)+r-.08,z,ry));
  K.poe(caixa(.8,.4,.8),mm,m4(-4.4,K.alt(-4.4,16)+.15,16,.3,1,1,1,.06,.1));
  pedras(K,pd,140,()=>{const a=R()*6.28,d=14+R()*50,x=Math.cos(a)*d,z=Math.sin(a)*d;return estrada(x,z)<1?0:[x,z];},[.12,.7],7);
  await mataDe(K,'seco',(x,z)=>estrada(x,z)>3&&hyp(x,z)>30,{n:14,r0:30,r1:130});
  for(let i=0;i<4;i++)corvo(K,pt,r_(-20,20),y0+r_(18,26),r_(-20,20),R()*6,1);corvo(K,pt,tx,K.alt(tx,tz)+18.2,tz,1);
  capimDe(K,'seco',(x,z)=>{if(patio(x,z)<0||CASAS.some(([cx,cz])=>hyp(x-cx,z-cz)<5.5))return 0;return ss(-.2,1,estrada(x,z))*(.5+.5*ss(.3,.6,fbm(x*.1,z*.1,3)));},{n:80000,r:62,h:.32});},
 vistas:{chegada:{de:[6,1.72,24],para:[0,5,0],fov:56,jog:[3,19,PI+.1]},porta:{de:[1.5,1.6,9.2],para:[.9,2.4,3.6],fov:56},torre:{de:[-12,1.6,10],para:[0,9,0],fov:56},longe:{de:[40,10,-30],para:[0,5,0],fov:42}}};
