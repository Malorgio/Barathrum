/* 14. Parede do Juízo: igreja de mosteiro caído, pintada por fora para quem não lê, sobre fundo de ocre vermelho.
   A fachada é o Juízo do Barathrum: a árvore no alto julga, o rio de fogo, os condenados, e no meio deles uma família de Aurelia que já pagou
   três vezes para ser coberta. Andaime podre. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,pintura,painel,telhadoPlano,escada,muroSeco}from'../kit2.js';
/* no jogo o chão do lugar volta ao chão da ilha antes da beira do quadrado gravado */
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
const L=16,W=8.4,H=8.0,RY=-.35,C=Math.cos(RY),S=Math.sin(RY),mun=(u,w)=>[u*C+w*S,-u*S+w*C],loc=(x,z)=>[x*C-z*S,x*S+z*C];
const igreja=(x,z)=>{const[u,w]=loc(x,z);return Math.max(Math.abs(u)-L/2-3.2,Math.abs(w)-W/2-.8);};
const caminho=(x,z)=>{const[u,w]=loc(x,z);return u<-L/2-1?Math.abs(w+1.2*Math.sin(u*.08))-1.1:9;};
/* figuras pintadas: corpo, cabeça, auréola */
const fig=(g,x,y,s,cor,halo=1,vira=0)=>{g.fillStyle=cor;g.beginPath();g.moveTo(x-.20*s,y);g.quadraticCurveTo(x-.19*s,y-.5*s,x-.12*s,y-.72*s);g.lineTo(x+.12*s,y-.72*s);g.quadraticCurveTo(x+.19*s,y-.5*s,x+.20*s,y);g.closePath();g.fill();g.strokeStyle='rgba(20,14,10,.45)';g.lineWidth=.018*s;for(const k of[-.08,0,.08]){g.beginPath();g.moveTo(x+k*s,y-.62*s);g.lineTo(x+k*1.5*s,y-.02*s);g.stroke();}g.fillStyle='rgba(235,220,190,.35)';g.beginPath();g.moveTo(x-.12*s,y-.72*s);g.lineTo(x+.04*s,y-.72*s);g.lineTo(x+.18*s*(vira?-1:1),y-.25*s);g.lineTo(x-.02*s,y-.35*s);g.closePath();g.fill();if(halo){g.fillStyle='#c9a24a';g.beginPath();g.arc(x,y-.84*s,.13*s,0,7);g.fill();}g.fillStyle='#d8b896';g.beginPath();g.arc(x,y-.83*s,.08*s,0,7);g.fill();g.strokeStyle='rgba(30,20,15,.6)';g.lineWidth=.012*s*10;g.beginPath();g.moveTo(x-.16*s,y-.3*s);g.lineTo(x+.16*s*(vira?-1:1),y-.45*s);g.stroke();};
const JUIZO=(g,w,h)=>{g.fillStyle='#8c4a2e';g.fillRect(0,0,w,h);const faixa=y=>{g.fillStyle='#b8873e';g.fillRect(0,y,w,.09);};semente(14);
  /* em cima: a árvore que julga, apóstolos sentados */g.strokeStyle='#e8d9a8';g.lineWidth=.16;g.beginPath();g.moveTo(w/2,2.2);g.lineTo(w/2,.9);g.stroke();for(const[dx,dy]of[[-.7,.35],[.7,.35],[-.45,.15],[.45,.15],[0,.1]]){g.lineWidth=.08;g.beginPath();g.moveTo(w/2,1.25);g.quadraticCurveTo(w/2+dx*.5,1.0,w/2+dx,dy);g.stroke();}g.fillStyle='#e8d9a8';for(const dx of[-.8,-.5,-.2,.2,.5,.8]){g.beginPath();g.moveTo(w/2,2.15);g.quadraticCurveTo(w/2+dx*.6,2.2,w/2+dx,2.25);g.lineTo(w/2+dx,2.2);g.fill();}fig(g,w/2,2.1,.9,'#2a4a3a');faixa(2.25);
  for(let i=0;i<12;i++){const x=.6+i*(w-1.2)/11;if(Math.abs(x-w/2)<1)continue;fig(g,x,2.15,.7,['#7a2a20','#3f6a3a','#a87a2e','#5a3a5e'][i%4]);}
  /* faixas dos que sobem, à esquerda, e o rio de fogo descendo para a direita */
  for(let r=0;r<4;r++){const y=3.1+r*1.15;faixa(y+.15);for(let i=0;i<7;i++)fig(g,.5+i*.62,y+.05,.75,['#7a2a20','#3f6a3a','#a87a2e','#5a3a5e','#2a4a6a'][(i+r)%5],r<2);}
  g.fillStyle='#b8401e';g.beginPath();g.moveTo(w/2-.25,2.35);g.bezierCurveTo(w/2+.5,4,w*.62,5.5,w*.72,h);g.lineTo(w*.96,h);g.bezierCurveTo(w*.86,5.6,w/2+1.2,3.6,w/2+.25,2.35);g.closePath();g.fill();
  g.fillStyle='rgba(240,150,40,.6)';for(let i=0;i<90;i++){const t=R(),x=mix(w/2,w*.84,t)+(R()-.5)*.5,y=mix(2.6,h,t);g.beginPath();g.arc(x,y,.04+R()*.05,0,7);g.fill();}
  /* os condenados à direita, embaixo, escuros; o diabo de pele de bicho */for(let i=0;i<14;i++){const x=w*.66+(i%7)*.42,y=h-.35-Math.floor(i/7)*.95;fig(g,x,y,.72,'#3a2a26',0,1);}
  g.fillStyle='#1d1a18';g.beginPath();g.ellipse(w*.84,h-1.9,.3,.55,0,0,7);g.fill();
  /* a família de Aurelia: três rostos cobertos de cal mais nova, cada vez de um tom */for(const[k,c]of[[0,'#ddd3bf'],[1,'#d2c6ad'],[2,'#e4dcc9']]){g.fillStyle=c;g.fillRect(w*.66+k*.42-.2,h-2.15,.42,.85);}
  /* embaixo à esquerda: o paraíso, jardim e portão */g.fillStyle='#4f6a34';g.fillRect(0,h-1.2,w*.45,1.2);for(let i=0;i<9;i++){g.fillStyle='#2e4a24';g.beginPath();g.arc(.3+i*.5,h-.9,.18,0,7);g.fill();}g.fillStyle='#c9a24a';g.fillRect(w*.42,h-1.6,.25,1.6);};
const SANTOS=(n,fundo)=>(g,w,h)=>{g.fillStyle=fundo;g.fillRect(0,0,w,h);semente(n);g.fillStyle='#8a2c22';g.fillRect(0,h-.9,w,.9);for(let i=0;i<w/.5;i++){g.fillStyle=i%2?'#a8742e':'#6a2a20';g.fillRect(i*.5,h-.9,.25,.9);}for(let r=0;r<4;r++){const y=1.3+r*1.5,n2=Math.floor(w/1.05);g.fillStyle='#b8873e';g.fillRect(0,y+.12,w,.07);for(let i=0;i<n2;i++){const x=.55+i*1.05;g.strokeStyle='#c9a24a';g.lineWidth=.04;g.beginPath();g.moveTo(x-.45,y+.1);g.lineTo(x-.45,y-.95);g.arc(x,y-.95,.45,PI,0);g.lineTo(x+.45,y+.1);g.stroke();fig(g,x,y,.95+(R()-.5)*.1,['#7a2a20','#3f6a3a','#a87a2e','#5a3a5e','#d8c8a8'][(i*3+r+n)%5],1,i%2);}}};
export default{p:[3432,-1482],quem:7,ondas:.7,sombra:[26,50],luz:{...LUZ.cinza,sol:[-.70,.42,-.25]},
 terra:(x,z,h)=>borda(x,z,h,22,34,(x,z,h)=>{const d=igreja(x,z);return mix(.2+(fbm(x*.15,z*.15,3)-.5)*.3,h*.5,ss(2,50,d));}),
 async monta(K){
  const rb=await mat('reboco',{esc:1.0,cor:[.82,.78,.70],escorre:.5,musgo:.08}),pd=await mat('pedra',{esc:1.5,cor:[.58,.55,.52],sat:.35,liquen:.6,musgo:.1}),
   sh=await mat('tabua',{esc:.5,tri:0,cor:[.42,.38,.34],sat:.4,musgo:.3,lado:1}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.40,.34,.30],sat:.5,musgo:.4}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7}),md=await mat('madeira',{esc:1.2,tri:0,cor:[.5,.45,.40]});
  await chaoDe(K,'cinza',(x,z)=>[Math.max(ss(.6,-.5,caminho(x,z)),ss(1.5,-.5,igreja(x,z))*.6),0,0,.45]);
  /* o corpo da igreja: paredes de cal; a pintura em painéis por cima, cada face com a sua */
  const y0=Math.min(...[[-L/2,-W/2],[L/2,-W/2],[-L/2,W/2],[L/2,W/2]].map(([u,w])=>K.alt(...mun(u,w))))-.25,em=(u,y,w,a=0)=>m4(...[mun(u,w)[0],y0+y,mun(u,w)[1]],RY+a);
  K.poe(caixa(L,H,W),rb,em(0,H/2,0));{const g=new THREE.CylinderGeometry(W/2,W/2,H,32,1,true,0,PI);const t=pintura(PI*W/2,H,SANTOS(7,'#8c4a2e'),{chuva:.5}),q=new THREE.MeshStandardMaterial({map:t,roughness:.95,side:THREE.DoubleSide}),o=new THREE.Mesh(g,q);o.applyMatrix4(em(L/2,H/2,0,0));o.castShadow=o.receiveShadow=true;K.c.add(o);}
  for(const[u,w,a]of[[-L/2+.3,W/2,0],[-L/2+.3,-W/2,PI],[L/2-.6,W/2,0],[L/2-.6,-W/2,PI],[-1,W/2,0],[-1,-W/2,PI]])for(let k=0;k<3;k++)K.poe(caixa(.9,3.2-k*.9,.5+.35*(2-k)),rb,em(u,(3.2-k*.9)/2,w+(a?-1:1)*(.25+.17*(2-k)),a).multiply(m4(0,0,0,0,1,1,1,-.06*(a?-1:1),0)));
  K.parede('plinto',pd,{y0:-.4,y1:.55,L:2*(L+W)+2.4,hh:[.22,.4],ll:[.4,1.0],esp:.4,sem:3,de:(s,yy)=>{const P=2*(L+W)+2.4,q=[[L+.6,(t)=>[-L/2-.3+t,W/2+.3,0]],[W+.6,(t)=>[L/2+.3,W/2+.3-t,PI/2]],[L+.6,(t)=>[L/2+.3-t,-W/2-.3,PI]],[W+.6,(t)=>[-L/2-.3,-W/2-.3+t,-PI/2]]];let t=s;for(const[l,f]of q){if(t<=l){const[u,w,a]=f(t),[x,z]=mun(u,w);return{p:[x,y0+yy,z],ry:RY+a};}t-=l;}return{p:[0,-99,0],ry:0};}});
  /* a fachada do Juízo, do lado da estrada (oeste); o lado da chuva (norte) quase apagado */
  painel(K,pintura(W,H,JUIZO,{chuva:.35}),em(-L/2-.02,H/2,0,-PI/2),W,H);
  painel(K,pintura(L,H,SANTOS(3,'#2f5a8c'),{chuva:.25}),em(0,H/2,W/2+.02,0),L,H);
  painel(K,pintura(L,H,SANTOS(5,'#7e4630'),{chuva:1.1}),em(0,H/2,-W/2-.02,PI),L,H);
  /* telhado largo de tabuinha, beiral fundo que protege a pintura; a abside com cone baixo */
  telhadoPlano(K,sh,em(0,H-.05,0),L+.4,W,5.2,{beiral:1.7,quatro:1});{const g=new THREE.ConeGeometry(W/2+1.6,3.4,24,1,true,0,PI);K.poe(g,sh,em(L/2+.2,H+1.6,0,PI/2));}
  for(let i=0;i<L/.55;i++)for(const f of[-1,1])K.poe(caixa(.12,.14,1.7),vi,em(-L/2+.3+i*.55,H-.06,f*(W/2+.75)));
  /* porta e janelas pequenas no sul */for(const[u,y,w,h]of[[-3,0,1.2,2.4],[2.4,3.2,.5,1.2],[5.6,3.2,.5,1.2]])K.poe(caixa(w,h,.06),u===-3?md:pt,em(u,y+h/2,W/2+.06));
  /* o andaime podre encostado na fachada: varas, travessas, duas tábuas, uma caída */
  {semente(3);const V0=[];for(let i=0;i<4;i++)V0.push(-3.3+i*2.2);for(const w of V0)for(const d of[.7,1.9]){K.poe(tora(7.2,.07,7,4,.03),vi,em(-L/2-d,3.4,w,0).multiply(m4(0,0,0,0,1,1,1,r_(-.04,.04),r_(-.05,.05))));}
   for(const y of[2.2,4.6])for(const w of V0){K.poe(tora(1.5,.05,6,3),vi,em(-L/2-1.3,y,w,0).multiply(m4(0,0,0,PI/2,1,1,1,0,PI/2)));}
   for(const y of[2.3])K.poe(caixa(1.3,.05,6.8),md,em(-L/2-1.3,y+.07,0));K.poe(caixa(1.3,.05,3.6),md,em(-L/2-1.3,4.67,-1.6,0).multiply(m4(0,0,0,0,1,1,1,.0,.12)));K.poe(caixa(.3,.05,3.4),md,em(-L/2-3.4,.12,2.2,.5));
   escada(K,md,[...[mun(-L/2-2.6,3)[0]],K.alt(...mun(-L/2-2.6,3))-.05,mun(-L/2-2.6,3)[1]],[mun(-L/2-1.2,2.8)[0],y0+2.4,mun(-L/2-1.2,2.8)[1]]);}
  /* potes de tinta no andaime */{const m=new THREE.MeshStandardMaterial({roughness:.8});for(const[k,c]of[[0,0x2f5a8c],[1,0xb8401e],[2,0xb8873e]]){const q=m.clone();q.color.setHex(c);const g=new THREE.CylinderGeometry(.09,.08,.16,12);const o=new THREE.Mesh(g,q);o.applyMatrix4(em(-L/2-1.1,2.46,-1+k*.3));o.castShadow=true;K.c.add(o);}}
  /* o que sobrou do mosteiro: muro baixo, a base da torre do sino */
  muroSeco(K,pd,[...Array(9)].map((_,i)=>mun(-24+i*6,-16+(i%2)*.6)),1.1,.7,{sem:3,cai:.3});muroSeco(K,pd,[mun(26,-14),mun(27,4),mun(24,16)],1.1,.7,{sem:4,cai:.4});
  {const[x,z]=mun(14,-11),y=K.alt(x,z)-.2;K.parede('tsin',pd,{y0:0,y1:3.4,L:4*3.6,hh:[.24,.4],ll:[.4,1.0],esp:.55,sem:6,pula:(s,yy)=>yy>1.6+noise(s*.6,2)*2.2,de:(s,yy)=>{const f=Math.floor(s/3.6),t=s-f*3.6-1.8,Q=[[t,-1.8,0],[1.8,t,PI/2],[-t,1.8,PI],[-1.8,-t,-PI/2]][f%4],p=new THREE.Vector3(Q[0],yy,Q[1]).applyAxisAngle(V(0,1,0),RY);return{p:[x+p.x,y+p.y,z+p.z],ry:RY+Q[2]};}});}
  pedras(K,pd,120,()=>{const a=R()*6.28,d=14+R()*50;return[Math.cos(a)*d,Math.sin(a)*d];},[.12,.7],7);
  corvo(K,pt,...(()=>{const[x,z]=mun(0,0);return[x,y0+H+4.3,z];})(),.4);for(let i=0;i<4;i++)corvo(K,pt,r_(-14,14),y0+r_(14,20),r_(-12,12),R()*6,1);
  await mataDe(K,'cinza',(x,z)=>igreja(x,z)>14,{n:12,r0:36,r1:120});
  gente(K,[]);
  capimDe(K,'cinza',(x,z)=>{const d=igreja(x,z);if(d<.4)return 0;return ss(-.1,1,caminho(x,z))*(.35+.65*ss(.25,.6,fbm(x*.11,z*.11,3)));},{n:90000,r:64,h:.32});},
 vistas:K=>{const v=(u,y,w)=>{const[x,z]=mun(u,w);return[x,y,z];},j=(u,w,a)=>{const[x,z]=mun(u,w);return[x,z,a+RY];};return{fachada:{de:v(-L/2-17,1.7,-2),para:v(-L/2,4.4,0),fov:52,jog:j(-L/2-6.5,-4.2,PI/2)},rostos:{de:v(-L/2-4.4,1.7,.4),para:v(-L/2,1.9,1.5),fov:50},chuva:{de:v(-L/2-6,1.7,-W/2-9),para:v(2,3.4,-W/2),fov:56},sul:{de:v(4,1.7,W/2+15),para:v(0,4,0),fov:56,jog:j(1.2,W/2+6,PI)}};}};
