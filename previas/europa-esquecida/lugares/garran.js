/* 4a. Anel dos Garran: forte de terra redondo, muro seco por cima do barranco e estacas por dentro; duas casas de barro e palha,
   curral, meda de feno. À noite tudo entra. O vizinho a quem o avô fechou o portão está enterrado debaixo da soleira. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,casaRedonda,barranco,pali,cerca,muroSeco,pedras,lapide,colmo,corvo,gente,meda}from'../kit2.js';
/* no jogo o chão do lugar volta ao chão da ilha antes da beira do quadrado gravado */
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
const R0=21,PORTA=-1.95,/* ângulo do portão, para a estrada do sul */GX=Math.cos(PORTA),GZ=Math.sin(PORTA);
const ang=(x,z)=>Math.atan2(z,x),rua=(x,z)=>{const u=x*GX+z*GZ,w=-x*GZ+z*GX;return u>0&&u<R0+30?Math.abs(w+1.6*Math.sin(u*.08))-1.3:9;};
const CASAS=[[-5,4,3.6,.6],[6.5,6.8,3.0,2.4]],CURRAL=[[3,-9],[11,-6],[12.5,1],[8,-1.5],[3,-3]];
export default{p:[-3584,22],quem:3,ondas:1.0,sombra:[26,52],luz:{...LUZ.capim,sol:[-.58,.42,.70],cobre:.64},
 terra:(x,z,h)=>borda(x,z,h,30,42,(x,z,h)=>{const d=hyp(x,z),a=ang(x,z),pl=h*.06+(fbm(x*.15,z*.15,3)-.5)*.35;let y=mix(pl,h*.55,ss(R0+14,R0+60,d));y+=barranco(d,R0,4.2,2.3,[PORTA],a);y-=1.5*(1-cl(Math.abs(d-R0-6.5)/2.6))**.9*ss(2,4.5,Math.abs(Math.atan2(Math.sin(a-PORTA),Math.cos(a-PORTA)))*d);return y;}),
 async monta(K){
  const pd=await mat('rocha',{esc:1.0,cor:[.60,.60,.58],sat:.25,liquen:.7,musgo:.4}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.55,.48,.42],sat:.5,musgo:.2}),
   br=await mat('reboco',{esc:.6,cor:[.62,.52,.40],sat:.7,escorre:.55,musgo:.15}),co=await mat('junco',{esc:.8,cor:[.62,.54,.38],musgo:.30,sat:.8}),cf=await mat('junco',{esc:.3,cor:[.92,.78,.52]}),
   ms={br,vi,co,cf},lz=await mat('pedra',{esc:1.1,cor:[.50,.51,.48],sat:.35,liquen:.9,musgo:.5}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7}),fe=await mat('palha',{esc:.5,cor:[.85,.70,.44]});
  await chaoDe(K,'capim',(x,z)=>{const d=hyp(x,z);return[Math.max(ss(.6,-.5,rua(x,z)),d<R0-3?.45*ss(.35,.62,fbm(x*.2,z*.2,3)):0,...CASAS.map(([cx,cz,r])=>ss(r+2.4,r+.6,hyp(x-cx,z-cz))*.7)),d<R0-2&&x>2&&x<13&&z>-10&&z<2?.8:0,0,.55];});
  /* muro de pedra seca no alto do barranco, aberto no portão; estacas por dentro */
  const anel=(r,a0,a1,n=40)=>[...Array(n+1)].map((_,i)=>{const a=mix(a0,a1,i/n);return[Math.cos(a)*r,Math.sin(a)*r];});
  const g=.13;muroSeco(K,pd,anel(R0+.4,PORTA+g,PORTA+PI,30),1.0,.85,{sem:3});muroSeco(K,pd,anel(R0+.4,PORTA+PI,PORTA+2*PI-g,30),1.0,.85,{sem:4,cai:.2});
  pali(K,vi,anel(R0-2.6,PORTA+.20,PORTA+2*PI-.20,90),2.4,.26,{sem:6,falha:.06,ponta:1});
  /* portão: dois postes grossos e folha de tábua aberta para dentro */
  for(const s of[-1,1]){const a=PORTA+s*.11,x=Math.cos(a)*(R0-1),z=Math.sin(a)*(R0-1);K.poe(tora(3.4,.2,9,5,.03),vi,m4(x,K.alt(x,z)+1.4,z));}
  {const a=PORTA+.11,x=Math.cos(a)*(R0-1.2),z=Math.sin(a)*(R0-1.2),y=K.alt(x,z);for(let i=0;i<9;i++){K.poe(caixa(.24,2.3,.08),vi,m4(x-Math.cos(PORTA+.9)*.27*i,y+1.2,z-Math.sin(PORTA+.9)*.27*i,-PORTA-.9+PI/2));}}
  /* a soleira: laje com cruz riscada, onde todos pisam */
  {const x=GX*(R0-.3),z=GZ*(R0-.3);lapide(K,lz,x,z,-PORTA+PI/2,.18,1.7,.95,0);}
  /* casas */
  for(const[cx,cz,r,pa]of CASAS)await casaRedonda(K,ms,{x:cx,z:cz,r,h:1.85,cone:r*1.05,porta:pa,sem:cx|0});
  /* curral de varas, chão pisado; meda de feno e manjedoura */
  cerca(K,vi,CURRAL,1.25,{sem:9});
  meda(K,fe,vi,-9,-6,1.8,3.3);
  {const x=10,z=-3.2,y=K.alt(x,z);K.poe(caixa(2.2,.5,.6),vi,m4(x,y+.3,z,.3));}
  pedras(K,pd,140,()=>{const a=R()*6.28,d=R0+9+R()*50;return rua(Math.cos(a)*d,Math.sin(a)*d)<1?0:[Math.cos(a)*d,Math.sin(a)*d];},[.12,.8],15);
  pedras(K,pd,60,()=>{const a=R()*6.28,d=R0-1+R()*3;return[Math.cos(a)*d,Math.sin(a)*d];},[.15,.5],16);
  corvo(K,pt,-10,K.alt(-10,10)+.1,10,2);corvo(K,pt,14,K.alt(14,12)+.1,12,4);
  await mataDe(K,'capim',(x,z)=>rua(x,z)>3,{n:18,r0:52,r1:140});
  gente(K,[[4,-1.2,1.0,.4],[5,-12.5,8.4,2.9],[6,3.0,9.5,-2.2]]);
  const lv=(x,z)=>{const d=hyp(x,z);if(CASAS.some(([cx,cz,r])=>hyp(x-cx,z-cz)<r+.3))return 0;if(hyp(x+9,z+6)<2)return 0;return ss(-.1,1,rua(x,z))*(d<R0-3?.35:1)*(x>2&&x<13&&z>-10&&z<2&&d<R0?.1:1)*(.4+.6*ss(.25,.6,fbm(x*.11,z*.11,3)));};
  capimDe(K,'capim',lv,{n:120000,r:70,h:.38});K.capim({n:20000,r:130,h:.48,sem:5,cores:[[.155,.18,.06],[.37,.32,.14]],onde:(x,z)=>hyp(x,z)>66?.8*ss(.2,.5,fbm(x*.09,z*.09,3)):0});},
 vistas:{chegada:{de:[GX*(R0+34),1.72,GZ*(R0+34)+4],para:[0,2,0],fov:54,jog:[GX*(R0+27),GZ*(R0+27)+2.4,PORTA+PI-.15]},portao:{de:[GX*(R0+4),1.7,GZ*(R0+4)],para:[2,1.4,4],fov:62,jog:[GX*(R0+.6)+1.2,GZ*(R0+.6),PORTA+PI]},dentro:{de:[-15,1.68,-1.5],para:[3,1.4,6],fov:60},alto:{de:[46,24,40],para:[0,0,0],fov:46}}};
