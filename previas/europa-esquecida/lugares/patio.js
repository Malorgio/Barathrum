/* 11. Pátio dos Mortos: cercado de granito escuro com arco de entrada, ossário de nichos com os crânios de nome, calvário de muitas figuras,
   covas apertadas e a capela. A vila mudou de lugar; os mortos ficaram. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{casaPedra}from'../pecas.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,lapide,corvo,gente,arco,muroSeco,hera}from'../kit2.js';
/* no jogo o chão do lugar volta ao chão da ilha antes da beira do quadrado gravado */
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
const A=17,B=12.5,RY=.18,C=Math.cos(RY),S=Math.sin(RY),loc=(x,z)=>[x*C-z*S,x*S+z*C],mun=(u,w)=>[u*C+w*S,-u*S+w*C];
const dentro=(x,z)=>{const[u,w]=loc(x,z);return Math.max(Math.abs(u)-A,Math.abs(w)-B);};
const caminho=(x,z)=>{const[u,w]=loc(x,z);return w>B-1?Math.abs(u-1.2*Math.sin(w*.1))-1.2:u>-2&&u<2&&w>-3?Math.abs(u)-1.0:9;};
export default{p:[-322,1420],quem:6,ondas:.8,sombra:[24,48],luz:{...LUZ.mata,sol:[-.66,.36,.56],cobre:.72,bruma:.0014},
 terra:(x,z,h)=>borda(x,z,h,22,34,(x,z,h)=>{const d=dentro(x,z);return mix(.25+(fbm(x*.2,z*.2,3)-.5)*.25,h*.5,ss(0,40,d))+.12*Math.exp(-((d+.6)**2)/.6);}),
 async monta(K){
  const gr=await mat('pedra',{esc:1.5,cor:[.46,.46,.47],sat:.25,liquen:.85,musgo:.35,escorre:.5,rel:1.2}),gl=await mat('rocha',{esc:1.0,cor:[.52,.52,.53],sat:.2,liquen:.9,musgo:.4}),
   vi=await mat('viga',{esc:1.2,tri:0,cor:[.45,.40,.36]}),tb=await mat('tabua',{esc:1.1,tri:0,cor:[.55,.50,.44]}),br=await mat('alven',{esc:2,cor:[.30,.30,.29],sat:.4}),te=await mat('rocha',{esc:.6,cor:[.30,.31,.34],sat:.3,liquen:.6}),
   os=await mat('reboco',{esc:.3,cor:[.74,.68,.56],sat:.5}),esc=await mat('lama',{esc:1,cor:[.05,.045,.04]}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7}),tr=await mat('lama',{esc:1.1,cor:[.40,.33,.27]});
  await chaoDe(K,'mata',(x,z)=>[ss(.6,-.5,caminho(x,z)),0,0,dentro(x,z)<0?.35:.6],{fotos:{base:'relva',verde:'mata',caminho:'terra',lama:'lama'}});
  /* muro do cercado, de pedra assentada, com coroamento; aberto no arco da frente */
  const muro=(u0,w0,u1,w1,sem)=>{const L=hyp(u1-u0,w1-w0),uu=(u1-u0)/L,ww=(w1-w0)/L,ry=Math.atan2(-ww,uu)+RY;K.parede('mu',gr,{y0:-.5,y1:1.9,L,hh:[.22,.40],ll:[.4,1.1],esp:.6,red:.12,tor:.06,tom:.16,sem,pula:(s,y)=>w0===B&&w1===B&&Math.abs(u0+uu*s)<2.2,de:(s,y)=>{const[x,z]=mun(u0+uu*s,w0+ww*s);return{p:[x,K.alt(x,z)+y-.1,z],ry};}});
   for(let s=0;s<L;s+=.95){const u=u0+uu*s,w=w0+ww*s;if(w0===B&&w1===B&&Math.abs(u)<2.6)continue;const[x,z]=mun(u,w);K.inst('cor',bloco(240,.08,.03),gr,m4(x,K.alt(x,z)+1.96,z,ry,.92,.2,.78),[.95,.95,.95]);}};
  muro(-A,B,A,B,1);muro(A,B,A,-B,2);muro(A,-B,-A,-B,3);muro(-A,-B,-A,B,4);
  /* o arco de entrada, com cornija e três pináculos */
  {const[x,z]=mun(0,B),M=m4(x,K.alt(x,z)-.1,z,RY);arco(K,gr,M,3.0,2.4,.9,7);for(let y=0;y<.5;y+=.25)K.poe(bloco(241,.06,.02),gr,M.clone().multiply(m4(0,4.15+y,0,0,4.2-y*1.6,.24,1.0)));for(const s of[-1,0,1]){const g=new THREE.ConeGeometry(.22,1.1,8);K.poe(g,gr,M.clone().multiply(m4(s*1.8,4.95+(s?0:.4),0)));}}
  /* a capela no fundo */
  const[cx,cz]=mun(-4,-B+4.4);casaPedra(K,{pd:gr,vi,tb,br,te,arg:br,id:'cap'},{x:cx,z:cz,ry:RY,L:10,W:6.2,h:4.2,cai:2.6,sem:3,vaos:[[5,0,1.3,2.5],[2,1.6,.5,1.3],[8,1.6,.5,1.3]]});
  /* o ossário: galeria de nichos com crânios em caixas, cada um com nome */
  {const[x,z]=mun(10.5,-B+2.6),y=K.alt(x,z),em=(u,yy,w,a=0)=>m4(x,y,z,RY).multiply(m4(u,yy,w,a));K.parede('os',gr,{y0:-.4,y1:3.2,L:9,hh:[.22,.40],ll:[.4,1.0],esp:.55,sem:8,pula:(s,yy,l,t)=>{if(yy+t/2<.92||yy-t/2>2.38)return false;const k=Math.round((s-1.02)/1.6);return k>=0&&k<6&&Math.abs(s-1.02-k*1.6)<.52+l/2-.04;},de:(s,yy)=>{const p=new THREE.Vector3(s-4.5,yy,1.4).applyAxisAngle(V(0,1,0),RY);return{p:[x+p.x,y+p.y,z+p.z],ry:RY};}});
   K.poe(caixa(9,3.0,2.0),br,em(0,1.4,-.2));for(let k=0;k<6;k++){const u=-4.5+.5+.52+k*1.6;K.poe(caixa(1.04,1.4,.3),esc,em(u,1.6,.95));for(let j=0;j<3;j++){const g=new THREE.SphereGeometry(.10,10,8);g.scale(.85,1,1.1);K.poe(g,os,em(u-.3+j*.3,1.10,1.25));K.poe(caixa(.24,.2,.24),tb,em(u-.3+j*.3,.93,1.25));const g2=new THREE.SphereGeometry(.10,10,8);g2.scale(.85,1,1.1);K.poe(g2,os,em(u-.15+j*.3,1.62,1.2));K.poe(caixa(.24,.2,.24),tb,em(u-.15+j*.3,1.45,1.2));}}
   for(let k=0;k<6;k++){const u=-4.5+1.02+k*1.6;K.poe(bloco(250+k,.06,.03),gr,em(u,2.52,1.4).multiply(m4(0,0,0,0,1.5,.3,.56)));K.poe(bloco(256+k,.06,.03),gr,em(u,.80,1.42).multiply(m4(0,0,0,0,1.4,.2,.62)));}for(let k=0;k<7;k++){const u=-4.5+1.02-.8+k*1.6;if(u<-4.4||u>4.4)continue;K.poe(bloco(262+k,.06,.03),gr,em(u,1.65,1.4).multiply(m4(0,0,0,0,.56,1.5,.55)));}K.poe(caixa(9.6,.3,2.9),te,em(0,3.3,.1));K.poe(caixa(9.6,.3,2.2),te,em(0,3.6,.1));}
  /* o calvário: base alta, três cruzes e o povo de pedra em volta */
  {const[x,z]=mun(4.5,3),y=K.alt(x,z)-.1,em=(u,yy,w,a=0)=>m4(x,y,z,RY).multiply(m4(u,yy,w,a));K.parede('cv',gr,{y0:0,y1:2.6,L:4*4.2,hh:[.24,.42],ll:[.45,1.1],esp:.55,sem:9,de:(s,yy)=>{const f=Math.floor(s/4.2),t=s-f*4.2-2.1,Q=[[t,-2.1,0],[2.1,t,PI/2],[-t,2.1,PI],[-2.1,-t,-PI/2]][f%4],p=new THREE.Vector3(Q[0],yy,Q[1]).applyAxisAngle(V(0,1,0),RY);return{p:[x+p.x,y+p.y,z+p.z],ry:RY+Q[2]+PI};}});
   K.poe(caixa(4.0,2.6,4.0),br,em(0,1.3,0));K.poe(caixa(4.6,.28,4.6),gr,em(0,2.72,0));for(const[u,h]of[[0,6.4],[-1.3,4.6],[1.3,4.6]]){K.poe(caixa(.26,h,.26),gr,em(u,2.86+h/2,0));K.poe(caixa(1.3*(h/6.4),.24,.24),gr,em(u,2.86+h*.82,0));}
   /* o povo de pedra: corpo, braços juntos e cabeça, talhados na mesma pedra do calvário */
   const fig=(i,u,w,a,s=1)=>{const p=new THREE.Vector3(u,2.86,w).applyAxisAngle(V(0,1,0),RY),X=x+p.x,Y=y+p.y,Z=z+p.z,ry=a+RY;K.poe(new THREE.CylinderGeometry(.12*s,.20*s,.80*s,10),gl,m4(X,Y+.40*s,Z,ry));K.poe(new THREE.CylinderGeometry(.13*s,.12*s,.16*s,10),gl,m4(X,Y+.86*s,Z,ry));K.poe(new THREE.SphereGeometry(.105*s,12,9),gl,m4(X,Y+1.04*s,Z,ry));K.poe(new THREE.CylinderGeometry(.05*s,.05*s,.34*s,6),gl,m4(X+Math.sin(ry)*.13*s,Y+.66*s,Z+Math.cos(ry)*.13*s,ry,1,1,1,1.3,0));};
   semente(4);for(let i=0;i<16;i++){const a=i/16*2*PI,r=1.75;fig(i,Math.cos(a)*r,Math.sin(a)*r,-a-PI/2,r_(.85,1.05));}fig(3,0,.45,0,1.0);fig(5,-.5,-.4,PI,.9);}
  /* as covas: apertadas, tortas, umas recém-abertas para tirar os ossos */
  semente(77);for(let i=-13;i<=13;i++)for(let j=-9;j<=9;j++){const u=i*1.25+r_(-.25,.25),w=j*1.25+r_(-.25,.25);if(Math.abs(u-4.5)<3.6&&Math.abs(w-3)<3.6||Math.abs(u+4)<6&&w<-B+8.2||u>5.5&&w<-B+4.8||Math.abs(u)<1.6&&w>-4||R()<.35)continue;const[x,z]=mun(u,w);lapide(K,R()<.6?gr:gl,x,z,RY+r_(-.1,.1),r_(.45,1.05),r_(.4,.65),r_(.10,.16),R()<.08?1.3:0);}
  for(const[u,w]of[[-9,4],[12,6.5]]){const[x,z]=mun(u,w);K.poe(caixa(.8,.04,1.9),esc,m4(x,K.alt(x,z)+.03,z,RY));for(let i=0;i<30;i++){const s=r_(.1,.26);K.inst('sei'+(i%5),(K.Gs||(pedras(K,gl,0,()=>0),K.Gs))[i%5],tr,m4(x+r_(.6,1.2),K.alt(x,z)+.1,z+r_(-1,1),R()*6,s*1.5,s,s*1.4),[1,1,1]);}}
  hera(K,4500,()=>{const u=r_(-A,A),y=r_(0,1.9);if(noise(u*.3,2)<.55)return 0;const[x,z]=mun(u,-B-.31);return[x,K.alt(x,z)+y,z,RY+PI];});
  {const[qx,qz]=mun(4.5,3);corvo(K,pt,qx,K.alt(qx,qz)+9.25,qz,1);}for(let i=0;i<5;i++)corvo(K,pt,r_(-14,14),r_(10,18),r_(-12,12),R()*6,1);
  pedras(K,gl,90,()=>{const a=R()*6.28,d=24+R()*40;return[Math.cos(a)*d,Math.sin(a)*d];},[.12,.7],7);
  await mataDe(K,'mata',(x,z)=>dentro(x,z)>8&&caminho(x,z)>3,{n:30,r0:34,r1:120});
  gente(K,[]);
  capimDe(K,'mata',(x,z)=>{const d=dentro(x,z);if(Math.abs(d)<.7)return 0;return ss(-.1,1,caminho(x,z))*(d<0?.5:1)*(.4+.6*ss(.25,.6,fbm(x*.11,z*.11,3)));},{n:100000,r:60,h:.36});},
 vistas:K=>{const v=(u,y,w)=>{const[x,z]=mun(u,w);return[x,y,z];},j=(u,w,a)=>{const[x,z]=mun(u,w);return[x,z,a+RY];};return{chegada:v2(v(1,1.72,B+14),v(0,3.2,0),54,j(-1.6,B+9,PI)),calvario:v2(v(-2.6,1.62,7.4),v(4.5,4.2,3),58,j(-.8,5.9,PI*.75)),ossario:v2(v(9.2,1.6,-3.2),v(10.8,1.4,-B+3.8),58),alto:v2(v(-30,18,30),v(0,0,0),46)};}};
const v2=(de,para,fov,jog)=>({de,para,fov,jog});
