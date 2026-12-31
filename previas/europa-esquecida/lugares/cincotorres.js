/* 27. As Cinco Torres: cinco torres de pedra escura, uma por família, com as casas baixas encostadas; no alto de cada uma, um andar de vigia
   de tábua em balanço; neve no beiral, lenha empilhada, a quinta torre com a porta murada. Quem morre no inverno espera lá em cima até o degelo.
   Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,muroSeco,torreQuadrada,caixaFaixas,telhadoPlano}from'../kit2.js';
/* no jogo o chão do lugar volta ao chão da ilha antes da beira do quadrado gravado */
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
const T=[[-14,-6,.15,22,1],[-3,-12,-.1,24,2],[8,-7,.3,21,3],[16,4,.05,23,4],[-8,8,.2,20,5]];/* x, z, giro, altura, família */
const rua=(x,z)=>Math.abs(z-1.5*Math.sin(x*.08)+1.5)-1.4;
export default{p:[1514,-1816],quem:14,ondas:.9,sombra:[30,60],luz:{...LUZ.gelo,sol:[-.55,.40,.70],forca:3.0,cobre:.66},
 terra:(x,z,h)=>borda(x,z,h,26,38,(x,z,h)=>{const d=hyp(x,z);return h*ss(20,70,d)*.8+(fbm(x*.12,z*.12,3)-.5)*.6+.03*x;}),
 async monta(K){
  K.escPedra=1.5;/* pedras maiores: menos peças no jogo */
  const pd=await mat('pedra',{esc:1.5,cor:[.48,.47,.46],sat:.3,liquen:.6,musgo:.1,neve:.45,escorre:.4}),te=await mat('rocha',{esc:.8,cor:[.40,.40,.42],sat:.2,neve:.85,lado:1}),
   vi=await mat('viga',{esc:1.2,tri:0,cor:[.42,.36,.30],sat:.5}),md=await mat('madeira',{esc:1.2,tri:0,cor:[.46,.40,.34]}),tb=await mat('tabua',{esc:1.1,tri:0,cor:[.50,.45,.40]}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7}),cs=await mat('casca',{esc:.5,cor:[.45,.38,.30]});
  await chaoDe(K,'gelo',(x,z)=>[ss(.6,-.5,rua(x,z))*.7,0,0,.35]);
  for(const[x,z,ry,h,f]of T){const fech=f===5;const{y0,em}=torreQuadrada(K,pd,{x,z,ry,l0:5.4,l1:4.4,h,sem:f,
     jan:[[0,0,1.0,1.0,1.9],[0,-.9,h-4.2,.55,1.1],[0,.9,h-4.2,.55,1.1],[1,0,h-4.2,.55,1.1],[2,0,h-4.2,.55,1.1],[3,0,h-4.2,.55,1.1],[0,0,h*.55,.3,.6],[2,0,h*.4,.3,.6]].filter(q=>!(fech&&q[2]<2))});
   /* o alto: um andar de vigia de tábua em balanço, sobre mãos-francesas, e o telhado de lajes em quatro águas por cima */
   K.poe(caixa(5.8,2.3,5.8),tb,em(0,h+1.15,0));K.poe(caixa(6.0,.22,6.0),vi,em(0,h+.02,0));
   for(let s=0;s<4;s++)for(const o of[-1.6,0,1.6]){const a=s*PI/2,cx=Math.cos(a),cz=Math.sin(a);K.poe(caixa(.16,.16,1.3),vi,em(cx*2.5+(-cz)*o,h-.42,cz*2.5+cx*o,PI/2-a).multiply(m4(0,0,0,0,1,1,1,.62,0)));}
   for(let s=0;s<4;s++){const a=s*PI/2,cx=Math.cos(a),cz=Math.sin(a);K.poe(caixa(.9,.5,.06),pt,em(cx*2.93,h+1.3,cz*2.93,-a+PI/2));}
   telhadoPlano(K,te,em(0,h+2.28,0),6.2,6.2,2.0,{beiral:.35,quatro:1});
   if(!fech){K.poe(caixa(1.0,1.9,.06),md,em(0,1.95,2.55));}else{K.parede('mu'+f,pd,{y0:1,y1:2.9,L:1.0,hh:[.18,.3],ll:[.3,.5],esp:.5,sem:f+40,de:(q,y)=>{const p=V(q-.5,y,2.6).applyAxisAngle(V(0,1,0),ry);return{p:[x+p.x,y0+p.y,z+p.z],ry};}});}
   /* a casa baixa encostada, de pedra, telhado de laje */
   {const u=0,w=-5.5,cx=x+Math.sin(ry)*w,cz=z+Math.cos(ry)*w;const{em:e2}=caixaFaixas(K,pd,pd,{x:cx,z:cz,ry,L:7.5,W:5.8,h:3.2,ft:0,empena:1.6,sem:f+10,nome:'ca',vaos:[[2.4,0,1.1,2.0],[5.6,1.2,.6,.7]]});telhadoPlano(K,te,e2(0,3.15,0),7.7,5.8,1.6,{beiral:.45});
    /* lenha empilhada contra a parede */for(let i=0;i<40;i++){const a=(i%10)*.32-1.5,b=Math.floor(i/10)*.3;K.poe(tora(.9,.13,7,2),cs,e2(-3.3,.15+b,a+.4,PI/2).multiply(m4(0,0,0,0,1,1,1,PI/2,0)));}}}
  muroSeco(K,pd,[[-26,-18],[-20,-20],[-6,-22],[10,-20],[24,-14]],1.1,.7,{sem:3});muroSeco(K,pd,[[26,10],[22,18],[8,22]],1.1,.7,{sem:4});
  pedras(K,pd,110,()=>{const a=R()*6.28,d=24+R()*40;return[Math.cos(a)*d,Math.sin(a)*d];},[.15,.7],7);
  for(let i=0;i<5;i++)corvo(K,pt,r_(-20,20),K.alt(0,0)+r_(26,34),r_(-16,16),R()*6,1);{const[x,z,ry,h]=T[1];corvo(K,pt,x+.4,K.alt(x,z)-.4+h+4.2,z,1);}
  await mataDe(K,'gelo',(x,z)=>hyp(x,z)>30&&rua(x,z)>3,{n:120,r0:32,r1:150});
  gente(K,[[2,2.4,1.8,-2.8]]);
  capimDe(K,'gelo',(x,z)=>{if(T.some(([tx,tz])=>hyp(x-tx,z-tz)<4.2))return 0;return ss(-.1,1,rua(x,z))*ss(.35,.65,fbm(x*.1,z*.1,3));},{n:50000,r:64,h:.26});},
 vistas:{chegada:{de:[-34,1.72,22],para:[0,10,-2],fov:56,jog:[-27.5,17,2.3]},rua:{de:[3,1.65,24],para:[0,8,-6],fov:62,jog:[1.2,17,PI+.2]},porta:{de:[-5,1.6,20],para:[-8,3.0,8],fov:56},longe:{de:[50,14,-46],para:[0,10,0],fov:44}}};
