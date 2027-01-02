/* 25. Mosteiro da Horta Fria: igreja de pedra e tijolo em faixas com cúpula sobre tambor, refeitório comprido, celas encostadas ao muro baixo
   e a horta em canteiros sob a neve. Quem se abriga paga em silêncio, trabalho e confissão, e a confissão é escrita. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,muroSeco,caixaFaixas,cupula,telhadoPlano,meda}from'../kit2.js';
const RY=.25,C=Math.cos(RY),S=Math.sin(RY),mun=(u,w)=>[u*C+w*S,-u*S+w*C],loc=(x,z)=>[x*C-z*S,x*S+z*C];
const recinto=(x,z)=>{const[u,w]=loc(x,z);return Math.max(Math.abs(u)-26,Math.abs(w)-20);};
const horta=(x,z)=>{const[u,w]=loc(x,z);return u>4&&u<23&&w>4&&w<17;};
const caminho=(x,z)=>{const[u,w]=loc(x,z);return w>18?Math.abs(u-2+1.5*Math.sin(w*.08))-1.2:(Math.abs(u-2)<1.4&&w>-6)?Math.abs(u-2)-1.2:9;};
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
export default{p:[-1350,-1800],quem:12,ondas:.8,sombra:[28,56],luz:{...LUZ.gelo,sol:[-.62,.30,.62],forca:2.8},
 terra:(x,z,h)=>borda(x,z,h,38,50,(x,z,h)=>{const r=recinto(x,z);let y=mix(.2+(fbm(x*.15,z*.15,3)-.5)*.35,h*.5,ss(0,50,r));if(horta(x,z)){const[u,w]=loc(x,z);y+=.18*ss(.5,.2,Math.abs(((w-4)%2.6+2.6)%2.6-1.3)-.85);}return y;}),
 async monta(K){
  const pd=await mat('pedra',{esc:1.5,cor:[.66,.62,.56],sat:.4,liquen:.5,musgo:.1,neve:.3}),tj=await mat('alven',{esc:.9,cor:[.66,.38,.28],sat:.8,neve:.2}),co=await mat('ferro',{esc:.6,cor:[.40,.42,.42],metal:.35,rug:.55,neve:.75}),
   te=await mat('tabua',{esc:.5,tri:0,cor:[.44,.40,.36],sat:.4,musgo:.2,lado:1}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.45,.40,.36],sat:.5}),md=await mat('madeira',{esc:1.2,tri:0,cor:[.5,.45,.40]}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7}),
   ne=new THREE.MeshStandardMaterial({color:0xb4b8c0,roughness:.9}),fe=await mat('palha',{esc:.5,cor:[.70,.62,.46],neve:.6}),tr=await mat('terra',{esc:.8,cor:[.42,.36,.30],sat:.6,neve:.85}),tb=await mat('tabua',{esc:.5,tri:0,cor:[.78,.70,.60],sat:.5,musgo:.15,neve:.35});
  await chaoDe(K,'gelo',(x,z)=>[ss(.9,-.7,caminho(x,z)+.5*(fbm(x*.4,z*.4,3)-.5))*(.04+.05*fbm(x*.15,z*.15,3)),horta(x,z)?.5:0,0,.35]);
  /* a trilha: lajes soltas, meio cobertas de neve, onde os pés já acharam caminho */
  {semente(25);const lj=await mat('pedra',{esc:1.5,cor:[.62,.60,.56],sat:.3,liquen:.4,neve:.55});for(let w=-5;w<56;w+=.78){const u=w>18?2-1.5*Math.sin(w*.08):2,[x,z]=mun(u+r_(-.25,.25),w+r_(-.15,.15));if(recinto(x,z)>40)break;
    K.inst('tl',bloco(840+((w*5)|0)%6,.08,.03),lj,m4(x,K.alt(x,z)-.05,z,RY+r_(-.4,.4),r_(.45,.7),.12,r_(.35,.55)),[.95,.95,.95]);}}
  /* a igreja: nave em faixas, abside, cúpula */
  {const[x,z]=mun(-6,-4);const{y0,em}=caixaFaixas(K,pd,tj,{x,z,ry:RY,L:13,W:8,h:6.4,empena:2.4,sem:1,vaos:[[6.5,0,1.5,2.8],[3,3.2,.5,1.4],[10,3.2,.5,1.4]]});
   telhadoPlano(K,co,em(0,6.35,0),13.2,8,2.5,{beiral:.5});const M=em(0,8.6,0);cupula(K,pd,tj,co,M,2.4,2.6);
   {const g=new THREE.CylinderGeometry(3.6,3.6,6.0,24,1,false,PI/2,PI);K.poe(g,pd,em(-6.5,3.0,0));const q=new THREE.SphereGeometry(3.75,18,8,PI/2,PI,0,PI/2);K.poe(q,co,em(-6.5,6.0,0));}
   K.poe(caixa(1.5,2.8,.08),md,em(6.5-6.5,1.4,4.05));}
  /* o refeitório comprido, de pedra só, telhado de tabuinha com neve, chaminé */
  {const[x,z]=mun(-13,10);const{em}=caixaFaixas(K,pd,pd,{x,z,ry:RY+PI/2,L:18,W:7,h:3.4,ft:0,empena:2.6,sem:2,nome:'rf',vaos:[[4,0,1.2,2.2],[8,1.3,.6,1.0],[12,1.3,.6,1.0],[15,1.3,.6,1.0]]});
   telhadoPlano(K,te,em(0,3.35,0),18.2,7,2.6,{beiral:.5});K.poe(caixa(18.6,.25,9.2),ne,em(0,3.35+1.3,0,0).multiply(m4(0,0,0,0,1,.4,.55)));K.poe(caixa(.8,2.4,.8),pd,em(5,5.2,1.6));}
  /* celas encostadas no muro do fundo */
  {const[x,z]=mun(8,-16);const{em}=caixaFaixas(K,pd,tj,{x,z,ry:RY,L:20,W:4.6,h:3,f:1.4,ft:.24,sem:3,nome:'ce',vaos:[2,5,8,11,14,17].map(u=>[u,0,.9,2.0])});telhadoPlano(K,te,em(0,2.98,-.6),20.2,5.8,1.2,{beiral:.4});}
  /* muro baixo do recinto */
  {const P=[[-26,-20],[26,-20],[26,20],[3.6,20]].map(([u,w])=>mun(u,w)),Q=[[.4,20],[-26,20],[-26,-20]].map(([u,w])=>mun(u,w));muroSeco(K,pd,P,1.3,.7,{sem:4});muroSeco(K,pd,Q,1.3,.7,{sem:5});}
  /* a horta: canteiros levantados com neve, varas de feijão, meda de palha, poço */
  {semente(9);for(let w=5.3;w<16.5;w+=2.6){const[x0,z0]=mun(13.5,w),chao=(g,dy)=>{g.applyMatrix4(m4(x0,0,z0,RY));const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+K.alt(p.getX(i),p.getZ(i))+dy);g.computeVertexNormals();return g;};
    /* o monte de terra, abaulado, com neve por cima e terra escura nos lados */
    {const g=new THREE.PlaneGeometry(16.6,1.34,66,8);g.rotateX(-PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),e=Math.min(1,(8.3-Math.abs(x))/.5),v=Math.abs(z)/.67;p.setY(i,(.30*Math.sqrt(Math.max(0,1-v*v))*e+(fbm(x*.7,z*3+w,3)-.5)*.07)-.04);}K.poe(chao(g,0),tr,m4(0,0,0,0));}
    /* a moldura de tábua dos dois lados e nas pontas, meio enterrada */
    for(const f of[-1,1]){K.poe(chao(new THREE.BoxGeometry(17,.30,.06,34,1,1).translate(0,.06,f*.72),0),tb,m4(0,0,0,0));K.poe(chao(new THREE.BoxGeometry(.06,.30,1.5,1,1,3).translate(f*8.5,.06,0),0),tb,m4(0,0,0,0));}
    for(let u=5.5;u<22;u+=1.1){if(R()<.4)continue;const[x,z]=mun(u,w);K.poe(tora(1.6,.02,5,2),vi,m4(x,K.alt(x,z)+.7,z,0,1,1,1,r_(-.1,.1),r_(-.1,.1)));}}
   const[mx,mz]=mun(24,-2);meda(K,fe,vi,mx,mz,1.4,2.6);const[px,pz]=mun(10,0);K.parede('po',pd,{y0:0,y1:.9,L:2*PI*.9,hh:[.2,.3],ll:[.3,.6],esp:.3,sem:11,de:(s,y)=>({p:[px+Math.cos(s/.9)*.9,K.alt(px,pz)+y-.1,pz+Math.sin(s/.9)*.9],ry:PI/2-s/.9})});for(const f of[-1,1])K.poe(tora(2.2,.06,6,3),vi,m4(px+f*1.0,K.alt(px,pz)+1.1,pz));K.poe(tora(2.3,.05,6,3),vi,m4(px,K.alt(px,pz)+2.1,pz,0,1,1,1,0,PI/2));}
  pedras(K,pd,90,()=>{const a=R()*6.28,d=34+R()*40;return[Math.cos(a)*d,Math.sin(a)*d];},[.15,.7],7);
  {const[qx,qz]=mun(-6,-4);corvo(K,pt,qx,K.alt(qx,qz)+13.9,qz,0);}for(let i=0;i<4;i++)corvo(K,pt,r_(-20,20),r_(16,24),r_(-20,20),R()*6,1);
  await mataDe(K,'gelo',(x,z)=>recinto(x,z)>8&&caminho(x,z)>3,{n:110,r0:36,r1:150});
  gente(K,[]);
  capimDe(K,'gelo',(x,z)=>{const r=recinto(x,z);if(horta(x,z))return 0;return(r<0?.25:.8)*ss(-.1,1,caminho(x,z))*ss(.35,.65,fbm(x*.1,z*.1,3));},{n:50000,r:64,h:.26});},
 vistas:K=>{const v=(u,y,w)=>{const[x,z]=mun(u,w);return[x,y,z];},j=(u,w,a)=>{const[x,z]=mun(u,w);return[x,z,a+RY];};return{chegada:{de:v(1,1.72,40),para:v(-4,5,-2),fov:54,jog:j(2.6,31,PI+.1)},patio:{de:v(6,1.65,5),para:v(-6,4.5,-4),fov:60,jog:j(2.4,2.2,PI*.8)},horta:{de:v(24,1.7,18.6),para:v(10,.4,8),fov:60},alto:{de:v(-44,24,48),para:v(0,0,0),fov:46}};}};
