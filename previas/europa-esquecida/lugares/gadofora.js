/* 36. Igreja do Gado Fora: igreja de tijolo e pedra que vira fortaleza; torre redonda no canto, fresta em vez de janela, andar de cima com forno e cama.
   Na planície não há onde esconder; o gado fica do lado de fora, no curral de varas, e o ladrão sabe. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,caixaFaixas,torreRedonda,telhadoPlano,cerca,muroSeco}from'../kit2.js';
/* no jogo o chão do lugar volta ao chão da ilha antes da beira do quadrado gravado */
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
const RY=.4,C=Math.cos(RY),S=Math.sin(RY),mun=(u,w)=>[u*C+w*S,-u*S+w*C],loc=(x,z)=>[x*C-z*S,x*S+z*C];
const igreja=(x,z)=>{const[u,w]=loc(x,z);return Math.max(Math.abs(u)-10,Math.abs(w)-6);};
const CURRAL=[[14,-8],[30,-6],[32,10],[16,12],[14,-8]].map(([u,w])=>mun(u,w));
const caminho=(x,z)=>{const[u,w]=loc(x,z);return w>6?Math.abs(u+1+1.2*Math.sin(w*.07))-1.2:9;};
export default{p:[1948,-1076],quem:16,ondas:.6,sombra:[28,56],luz:{...LUZ.seco,sol:[-.62,.40,.62],cobre:.55,bruma:.0012},
 terra:(x,z,h)=>borda(x,z,h,30,42,(x,z,h)=>mix(.2+(fbm(x*.08,z*.08,3)-.5)*.5,h*.4,ss(10,80,igreja(x,z)))),
 async monta(K){
  K.escPedra=1.8;/* pedras maiores: menos peças no jogo */
  const pd=await mat('pedra',{esc:1.5,cor:[.70,.66,.58],sat:.4,liquen:.4,musgo:.05}),tj=await mat('alven',{esc:.9,cor:[.72,.44,.32],sat:.8}),te=await mat('alven',{esc:.4,cor:[.62,.34,.24],sat:.9,lado:1}),
   vi=await mat('viga',{esc:1.2,tri:0,cor:[.50,.44,.38],sat:.5}),md=await mat('madeira',{esc:1.2,tri:0,cor:[.5,.45,.40]}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7}),lm=await mat('lama',{esc:.8,cor:[.36,.28,.20]});
  await chaoDe(K,'seco',(x,z)=>{const[u,w]=loc(x,z),cu=u>14&&u<31&&w>-7&&w<11;return[Math.max(ss(.6,-.5,caminho(x,z)),ss(1.4,-.5,igreja(x,z))*.5),cu?.8:0,0,.45];});
  /* o corpo: tijolo em faixas sobre base de pedra, frestas no alto e porta pequena; telhado alto de telha */
  const[x0,z0]=mun(0,0);const{y0,em}=caixaFaixas(K,pd,tj,{x:x0,z:z0,ry:RY,L:20,W:11,h:9.5,f:.9,ft:.5,empena:4.8,sem:1,
    vaos:[[10,0,1.3,2.4],[4,6.2,.22,1.3],[7,6.2,.22,1.3],[13,6.2,.22,1.3],[16,6.2,.22,1.3],[2.5,2.6,.2,.9],[17.5,2.6,.2,.9]]});
  telhadoPlano(K,te,em(0,9.45,0),20.2,11,5.4,{beiral:.55});K.poe(caixa(1.3,2.4,.08),md,em(0,1.2,5.55));
  /* a galeria de defesa no alto do oitão: tábuas em balanço com buracos de despejo */
  for(let i=0;i<7;i++)K.poe(caixa(.18,.18,1.6),vi,em(-6+i*2,8.2,6.0));K.poe(caixa(13,.08,1.4),md,em(0,8.35,6.0));for(let i=0;i<12;i++)if(i%3)K.poe(caixa(1.0,1.2,.06),md,em(-5.6+i*1.02,8.98,6.65));
  /* a torre redonda no canto, mais alta que o telhado, com frestas */
  {const[tx,tz]=mun(-10.2,-6.2);const{y0:ty}=torreRedonda(K,pd,{x:tx,z:tz,r0:2.6,r1:2.4,h:17,sem:4,nome:'tt',vaos:[[0,6,.2,1.1],[2,9,.2,1.1],[4,12,.2,1.1],[1,15,.2,1.1],[3,15,.2,1.1],[5,15,.2,1.1]]});
   {const g=new THREE.ConeGeometry(3.1,4.2,24);K.poe(g,te,m4(tx,ty+17+2.0,tz));}K.parede('tb',pd,{y0:-.6,y1:2,L:2*PI*2.75,hh:[.24,.4],ll:[.4,1.0],esp:.6,sem:5,de:(s,y)=>({p:[tx+Math.cos(s/2.75)*2.75,ty+y,tz+Math.sin(s/2.75)*2.75],ry:PI/2-s/2.75})});}
  /* fumaça do forno de cima: chaminé curta */K.poe(caixa(.9,2.2,.9),tj,em(6,13.2,1.4));
  /* curral de fora e o cocho */
  cerca(K,vi,CURRAL,1.3,{sem:5});{const[x,z]=mun(22,2);K.poe(caixa(3.0,.5,.7),md,m4(x,K.alt(x,z)+.3,z,RY));}
  /* o muro baixo do adro, caído em partes */
  muroSeco(K,pd,[[-16,-12],[-16,12],[-4,13]].map(([u,w])=>mun(u,w)),1.2,.7,{sem:3,cai:.35});muroSeco(K,pd,[[3,13],[12,12],[12,-11],[-16,-12]].map(([u,w])=>mun(u,w)),1.2,.7,{sem:4,cai:.4});
  pedras(K,pd,90,()=>{const a=R()*6.28,d=24+R()*50;return[Math.cos(a)*d,Math.sin(a)*d];},[.15,.6],7);
  for(let i=0;i<5;i++)corvo(K,pt,r_(-20,20),y0+r_(20,28),r_(-16,16),R()*6,1);{const[tx,tz]=mun(-10.2,-6.2);corvo(K,pt,tx,y0+23.2,tz,1);}
  await mataDe(K,'seco',(x,z)=>igreja(x,z)>30,{n:10,r0:40,r1:140});
  gente(K,[]);
  capimDe(K,'seco',(x,z)=>{const d=igreja(x,z);if(d<.6)return 0;const[u,w]=loc(x,z);return(u>14&&u<31&&w>-7&&w<11?.25:1)*ss(-.1,1,caminho(x,z))*(.35+.6*ss(.25,.6,fbm(x*.1,z*.1,3)));},{n:90000,r:70,h:.32});},
 vistas:K=>{const v=(u,y,w)=>{const[x,z]=mun(u,w);return[x,y,z];},j=(u,w,a)=>{const[x,z]=mun(u,w);return[x,z,a+RY];};return{chegada:{de:v(-3,1.72,38),para:v(-2,7,0),fov:54,jog:j(-1.4,30,PI+.1)},porta:{de:v(3.5,1.65,14),para:v(0,5,0),fov:62,jog:j(1.6,10,PI)},curral:{de:v(36,1.7,18),para:v(6,4,-2),fov:58},torre:{de:v(-24,1.7,-16),para:v(-10,9,-6),fov:56,jog:j(-19.5,-13.8,1.0)}};}};
