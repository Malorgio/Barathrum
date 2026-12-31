/* 38. Aldeia que Cai: aldeia em cima de um morro de tufo que se desfaz; as casas da borda cortadas ao meio, a adega cavada no paredão,
   a cisterna funda no meio da praça. A borda perde uma casa por inverno. Referência: Civita di Bagnoregio, Craco. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{casaPedra}from'../pecas.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,rochaVertical,telhadoPlano}from'../kit2.js';
const ALTO=22,P=[[-120,-20],[-40,-8],[-18,-3],[0,0],[18,-2],[40,-8],[120,-24]];/* borda do morro, que olha para +z */
const bz=x=>{for(let i=1;i<P.length;i++)if(x<=P[i][0]){const t=(x-P[i-1][0])/(P[i][0]-P[i-1][0]);return mix(P[i-1][1],P[i][1],t);}return P[P.length-1][1];};
const CASAS=[[-14,-11,.05,7,6],[-4,-13,-.05,6.5,6],[6,-12,.1,7,5.6],[15,-10,-.1,6,5.4],[-10,-21,0,7,6],[3,-23,.1,7,6],[13,-21,-.05,6.5,5.6],[-20,-17,.2,6,5.4]];
const BORDA=[[-6,-3.6,0,6.5,6],[8,-4.2,.1,6,5.6]];/* as cortadas ao meio, pendendo sobre o paredão */
export default{p:[3900,900],quem:18,ondas:.5,sombra:[32,64],luz:{...LUZ.seco,sol:[-.62,.46,.60],bruma:.0012},
 terra:(x,z,h)=>{const d=z-bz(x);/* em cima: o morro; embaixo: o barranco de argila com sulcos */let y=mix(-ALTO+(fbm(x*.05,z*.05,3)-.5)*3-2.5*Math.abs(Math.sin(x*.35+fbm(x*.1,z*.1,2)*3))*ss(4,30,d),(fbm(x*.08,z*.08,3)-.5)*.6,ss(-2.6,-4.6,d));return y-ss(30,90,d)*4;},
 async monta(K){
  const tf=await mat('rocha',{esc:1.5,cor:[.86,.74,.58],sat:.5,escorre:.3,liquen:.35}),tfd=await mat('rocha',{esc:1.0,cor:[.52,.42,.32],sat:.4,escorre:0,lado:1}),pd=await mat('pedra',{esc:1.3,cor:[.80,.68,.52],sat:.5,liquen:.35,escorre:.4}),
   br=await mat('alven',{esc:2,cor:[.42,.38,.32]}),te=await mat('alven',{esc:.5,cor:[.66,.40,.28],sat:.9,lado:1}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.50,.44,.38],sat:.5}),tb=await mat('tabua',{esc:1.1,tri:0,cor:[.56,.50,.44],sat:.4}),
   md=await mat('madeira',{esc:1.2,tri:0,cor:[.5,.45,.40]}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7}),ms={pd,vi,tb,br,te,arg:br,id:'cai'};
  await chaoDe(K,'seco',(x,z)=>{const d=z-bz(x);return[d<-4&&Math.abs(x)<26?ss(.6,-.5,Math.abs(z+16.5)-1.6):0,0,d>2?.55:0,.35];});
  /* o paredão de tufo, com as bocas das adegas embaixo e janelas de quartos cortados no alto */
  const vaos=[[118,1.0,1.4,2.2,5],[126,1.4,1.2,2.0,5],[133,.8,1.6,2.4,6],[141,1.2,1.3,2.1,5],[112,ALTO-6,1.0,1.4,2],[124,ALTO-5.6,2.6,2.4,1.4],[137,ALTO-5.8,2.2,2.2,1.2]];
  const{pt:em,base,off}=rochaVertical(K,tf,tfd,{P,h:s=>ALTO+1.6+.8*noise(s*.1,4),vaos,sem:4,inclina:.10,camada:.75,rugo:1.6,yb:-ALTO-1.2+K.alt(0,6)+ALTO});
  for(const[s,y]of vaos.slice(0,4)){const[x,z,ux,uz]=em(s),n=off(s,y+1)+.02;K.poe(caixa(1.2,1.9,.06),md,m4(x-uz*(n-.4),base+y+1,z+ux*(n-.4),Math.atan2(-uz,ux)));}
  /* casas de cima */
  for(const[x,z,ry,L,W]of CASAS)casaPedra(K,ms,{x,z,ry,L,W,h:3.4+R()*1.2,cai:1.8,sem:(x*5+z)|0,vaos:[[L/2,0,1.1,2.1],[1.4,1.4,.6,.9],[L-1.4,1.4,.6,.9]]});
  /* as cortadas: parede de trás e meia lateral de pé, quarto aberto para o vazio, viga solta */
  for(const[x,z,ry,L,W]of BORDA){const y0=K.alt(x,z-1.5)-.1;K.parede('bd'+x,pd,{y0:-.6,y1:4.2,L,hh:[.2,.36],ll:[.35,.9],esp:.5,sem:(x+60)|0,pula:(q,y)=>Math.abs(q-L/2)<.5&&y<2.1,de:(q,y)=>({p:[x+q-L/2,y0+y,z-W/2],ry})});
   for(const s of[-1,1])K.parede('bl'+x+s,pd,{y0:-.6,y1:4.2,L:W*.7,hh:[.2,.36],ll:[.35,.9],esp:.5,sem:(x+s*9+80)|0,pula:(q,y)=>y>4.2-q*.9,de:(q,y)=>({p:[x+s*L/2,y0+y,z-W/2+q],ry:ry+PI/2})});
   for(let i=0;i<4;i++)K.poe(caixa(.16,.2,W*.8),vi,m4(x-L/2+.8+i*1.6,y0+3.0,z-W*.2,ry,1,1,1,i===3?.25:0,0));K.poe(caixa(L,.06,W*.55),tb,m4(x,y0+3.12,z-W*.32,ry));}
  /* a cisterna no meio da praça: boca redonda de pedra, tampa de tábua, roldana */
  {const x=2,z=-16.5,y=K.alt(x,z);K.parede('ci',pd,{y0:-.2,y1:.9,L:2*PI*1.0,hh:[.2,.3],ll:[.3,.6],esp:.3,sem:11,de:(s,yy)=>({p:[x+Math.cos(s)*1.0,y+yy,z+Math.sin(s)*1.0],ry:PI/2-s})});K.poe(caixa(1.8,.06,.9),tb,m4(x,y+.94,z+.4,.2));for(const f of[-1,1])K.poe(tora(2.4,.07,6,3),vi,m4(x+f*1.1,y+1.2,z));K.poe(tora(2.4,.06,6,3),vi,m4(x,y+2.3,z,0,1,1,1,0,PI/2));}
  /* o que já caiu: pedra de casa e tufo no pé do paredão */
  pedras(K,pd,260,()=>{const x=r_(-30,30),z=bz(x)+r_(1,12);return[x,z];},[.2,1.0],13);
  for(let i=0;i<5;i++)corvo(K,pt,r_(-20,20),K.alt(0,-10)+r_(10,18),r_(-14,8),R()*6,1);
  await mataDe(K,'seco',(x,z)=>z-bz(x)>12||z-bz(x)<-30,{n:14,r0:30,r1:130});
  gente(K,[[3,-1.6,-17.8,.8]]);
  capimDe(K,'seco',(x,z)=>{const d=z-bz(x);if(d>-5&&d<3)return 0;if(CASAS.some(([cx,cz,ry,L,W])=>Math.abs(x-cx)<L/2+.3&&Math.abs(z-cz)<W/2+.3))return 0;return d<0?.5:(.25+.5*ss(.3,.6,fbm(x*.1,z*.1,3)));},{n:80000,r:70,h:.30});},
 vistas:K=>{const A=(x,z,h)=>[x,K.alt(x,z)+h,z,1];return{baixo:{de:A(26,72,6),para:A(0,-9,4),fov:42,jog:[22,66,PI+.4]},paredao:{de:A(-14,16,1.6),para:[-3,K.alt(-3,7)+4,-1,1],fov:58},praca:{de:A(19,-16,1.65),para:A(-10,-16.8,2.2),fov:62,jog:[14.5,-15.6,-1.7]},borda:{de:A(-.6,-8.2,1.65),para:[-8,K.alt(-.6,-8.2)+.8,4,1],fov:64}};}};
