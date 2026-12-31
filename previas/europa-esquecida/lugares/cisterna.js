/* 23. Aldeia da Cisterna: aldeia de pedra clara que cabe toda dentro do muro, no alto de um morro seco. Uma rua de pedra, uma praça
   com a boca da cisterna, uma torre de sino, casas de telha de barro encostadas umas nas outras. A água é contada por balde.
   Dezessete pessoas e um conselho; ninguém nasceu ali em onze anos. Junto da cisterna, a tábua da água: um risco por balde, por casa, por dia. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,muroSeco,torreQuadrada,telhadoPlano}from'../kit2.js';
import{casaPedra}from'../pecas.js';
import{arvores}from'../pecas.js';
const A=30,B=22,dentro=(x,z)=>(x/A)**2+(z/B)**2,rua=(x,z)=>Math.abs(z-2.2*Math.sin(x*.09))-1.6,PR=[4,1],praca=(x,z)=>hyp(x-PR[0],z-PR[1])-5.5,
 CASAS=[[-20,-6,.1],[-13,-9,-.1],[-6,-10,.05],[12,-9,-.1],[19,-6,.25],[-21,7,PI-.1],[-14,8.5,PI],[-7,9,PI+.05],[13,8,PI-.15],[20,6,PI-.3],[-2,-15.5,0],[6,-15,.1],[-9,15,PI],[3,15,PI]];
export default{p:[2264,1928],quem:14,ondas:.9,sombra:[30,60],luz:{...LUZ.seco,sol:[-.66,.48,.58]},
 terra:(x,z,h)=>{const q=dentro(x,z);return 7.5*(1-ss(.9,2.6,q))+h*ss(1.2,2.6,q)+(fbm(x*.09,z*.09,3)-.5)*1.2*ss(1.05,1.6,q)*(1-ss(2.2,2.8,q))+(fbm(x*.3,z*.3,3)-.5)*.12;},
 async monta(K){
  K.escPedra=1.6;/* pedras maiores: menos peças no jogo */
  const pd=await mat('pedra',{esc:1.2,cor:[.86,.82,.74],sat:.3,liquen:.45,musgo:.03,escorre:.4,rel:1.1}),tl=await mat('alven',{esc:.6,cor:[.72,.44,.32],sat:.65,musgo:.08}),
   vi=await mat('viga',{esc:1.2,tri:0,cor:[.44,.38,.32],sat:.5}),tb=await mat('tabua',{esc:1.1,tri:0,cor:[.52,.46,.38]}),br=await mat('reboco',{esc:.8,cor:[.86,.80,.70],sat:.4,escorre:.5}),arg=await mat('alven',{esc:2,cor:[.50,.46,.40]}),
   te=await mat('rocha',{esc:.9,cor:[.62,.58,.52],sat:.25,lado:1}),pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7}),fe=await mat('ferro',{esc:.6,cor:[.20,.18,.16],metal:.5,rug:.6});
  await chaoDe(K,'seco',(x,z)=>{const q=dentro(x,z);return[Math.max(q<1?ss(.6,-.6,rua(x,z)):0,ss(.6,-.6,praca(x,z)),ss(1.2,.2,Math.abs(x+A+2-4*Math.sin(z*.1)))*ss(-2,6,-z+4)*0),0,q<1?.6:0,.55];},{tons:{caminho:[.80,.76,.68],lama:[.78,.74,.66]}});
  /* o muro em volta, com a porta do lado oeste */
  {const P=[];for(let i=0;i<=72;i++){const a=i/72*2*PI;if(Math.abs(Math.atan2(Math.sin(a-PI),Math.cos(a-PI)))<.07)continue;P.push([Math.cos(a)*(A+1),Math.sin(a)*(B+1)]);}muroSeco(K,pd,P,3.2,.9,{sem:3,esc:2.8,cai:.25});}
  /* as casas, encostadas, com telha de barro */
  CASAS.forEach(([x,z,ry],i)=>casaPedra(K,{pd,vi,tb,br,te:tl,arg,id:'c'},{x,z,ry,L:r_(5.8,7.2),W:r_(5,5.8),h:r_(3,4.4),cai:1.3,sem:i+5,vaos:[[r_(1.6,2.4),0,1,2],[r_(4,5),1.4,.7,.8],[r_(4,5),2.9,.7,.8]].slice(0,R()<.5?2:3)}));
  /* a torre do sino e a igrejinha junto à praça */
  {const{y0,em}=torreQuadrada(K,pd,{x:-1,z:-3,ry:.05,l0:3.6,l1:3.3,h:16,sem:4,nome:'to',jan:[[0,0,12.6,.6,1.6],[1,0,12.6,.6,1.6],[2,0,12.6,.6,1.6],[3,0,12.6,.6,1.6],[0,0,0,.9,2.1]]});telhadoPlano(K,te,em(0,15.95,0),3.3,3.3,2.4,{beiral:.25,quatro:1});
   const g=new THREE.LatheGeometry([[0,1.2],[.3,1.18],[.42,1.0],[.48,.6],[.62,.25],[.72,0],[.62,0],[.5,.25],[.38,.6],[0,.95]].map(([a,b])=>new THREE.Vector2(a*.6,b*.6)),24);K.poe(g,fe,em(0,12.9,0));}
  /* a praça: cisterna de pedra com tampa de ferro, balde e corda, os degraus gastos */
  {const[cx,cz]=PR,y=K.alt(cx,cz)-.08;K.parede('ci',pd,{y0:-.2,y1:.85,L:2*PI*1.05,hh:[.25,.32],ll:[.5,.8],esp:.3,red:.08,tor:.03,sem:9,de:(s,yy)=>({p:[cx+Math.cos(s/1.05)*1.05,y+yy,cz+Math.sin(s/1.05)*1.05],ry:PI/2-s/1.05})});
   K.poe(new THREE.CylinderGeometry(1.2,1.2,.12,24),pd,m4(cx,y+.9,cz));K.poe(new THREE.CylinderGeometry(.55,.55,.05,20),fe,m4(cx,y+.98,cz));for(const f of[-1,1])K.poe(tora(1.6,.05,6,2),fe,m4(cx+f*.9,y+1.7,cz));K.poe(tora(1.8,.04,6,2),fe,m4(cx,y+2.5,cz,0,1,1,1,0,PI/2));
   K.poe(new THREE.CylinderGeometry(.16,.13,.28,12,1,true),tb,m4(cx+.4,y+1.12,cz+.3));/* a tábua da água: um poste com a tábua de riscos, cada coluna uma casa */
   K.poe(tora(2.2,.07,6,2),vi,m4(cx+2.2,y+1.1,cz-.8));K.poe(caixa(1.3,.8,.05),tb,m4(cx+2.2,y+1.6,cz-.75));for(let i=0;i<17;i++)for(let k=0;k<1+(i*7)%5;k++)K.poe(caixa(.012,.07,.01),fe,m4(cx+2.2-.6+i*.07,y+1.85-k*.1,cz-.72));
   for(let k=0;k<3;k++)K.inst('dc',bloco(560+k,.05,.03),pd,m4(cx,y-.02-k*.12,cz,0,4-k*.3,.18,4-k*.3).multiply(m4(0,0,0)),[.95,.95,.9]);}
  /* lá fora: oliveiras em socalco, muros de pedra seca */
  const L=[];semente(8);for(let i=0;i<60&&L.length<26;i++){const a=R()*6.28,d=1.45+R()*1.2,x=Math.cos(a)*A*d,z=Math.sin(a)*B*d;L.push([x,z,3.4+R()*1.6,i,.35]);}await arvores(K,L,{cor:[.55,.52,.44]});
  for(const k of[1.75])muroSeco(K,pd,[...Array(30)].map((_,i)=>{const a=-PI*.2+i/29*PI*1.1;return[Math.cos(a)*A*k,Math.sin(a)*B*k];}),.9,.6,{sem:k*10|0,esc:1.7});
  pedras(K,pd,140,()=>{const a=R()*6.28,d=1.3+R()*1.6;return[Math.cos(a)*A*d,Math.sin(a)*B*d];},[.12,.6],7);
  await mataDe(K,'seco',(x,z)=>dentro(x,z)>4,{n:12,r0:80,r1:150});
  for(let i=0;i<5;i++)corvo(K,pt,r_(-30,30),r_(22,32),r_(-30,30),R()*6,1);
  capimDe(K,'seco',(x,z)=>{const q=dentro(x,z);if(q<1.12)return 0;return .7*ss(.3,.6,fbm(x*.1,z*.1,3)+.1);},{n:80000,r:70,h:.32});},
 vistas:{chegada:{de:[-58,2.0,-10],para:[0,7,0,1],fov:52,jog:[-50,-8,1.4]},rua:{de:[-24,1.65,1.4],para:[0,2.2,0],fov:62},praca:{de:[9.5,1.6,4.5],para:[3.8,1.2,1],fov:58},longe:{de:[-90,14,70],para:[0,9,0,1],fov:40}}};
