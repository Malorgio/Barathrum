/* 7. Cruz das Três Estradas: pedra alta de três braços onde três estradas se encontram no capim. Três faces contam três povos
   fazendo as pazes; a quarta está lisa. O lado do vento está gasto. Em volta, o chão batido de quem jura, um marco de légua e o
   mato onde se espera emboscada. Forma própria do Barathrum: um braço para cada povo, nenhum para o quarto lado. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,muroSeco}from'../kit2.js';
import{talha,fig}from'../pecas.js';
const EST=[[-2.4,1],[.5,.8],[2.2,1]],/* direção de cada estrada e largura */est=(x,z)=>Math.min(...EST.map(([a,w])=>{const c=Math.cos(a),s=Math.sin(a),u=x*c+z*s,v=-x*s+z*c;return u<0?hyp(x,z)-w*1.3:Math.abs(v-1.2*Math.sin(u*.05)*ss(4,20,u))-w;}));
const GIRO=.35;/* a cruz olha para a estrada de leste */
export default{p:[-4406,402],quem:8,ondas:1.2,sombra:[22,44],luz:{...LUZ.capim,sol:[-.66,.42,.60]},
 terra:(x,z,h)=>{const d=hyp(x,z);return h*ss(6,50,d)+.35*(1-ss(3,12,d))+(fbm(x*.14,z*.14,3)-.5)*.5*ss(3,8,d)-.10*ss(1.4,.2,est(x,z))*ss(3,6,d);},
 async monta(K){
  const pd=await mat('pedra',{esc:1.0,cor:[.72,.64,.54],sat:.45,liquen:.65,musgo:.25,escorre:.45,rel:1.3}),lz=await mat('rocha',{esc:1.0,cor:[.60,.58,.54],sat:.2,liquen:.7,musgo:.3}),
   pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7}),pano=await mat('reboco',{esc:.4,cor:[.55,.22,.16],sat:.8,lado:1}),pano2=await mat('reboco',{esc:.4,cor:[.62,.58,.46],sat:.5,lado:1});
  await chaoDe(K,'capim',(x,z)=>{const d=hyp(x,z);return[Math.max(ss(.7,-.6,est(x,z)),ss(5.6,3.4,d)*.85),0,0,.55];});
  const y0=K.alt(0,0)-.12,E=(x,y,z,ry=0,sx=1,sy=sx,sz=sx,rx=0,rz=0)=>m4(0,y0,0,GIRO).multiply(m4(x,y,z,ry,sx,sy,sz,rx,rz));
  /* a base: dois degraus e o tronco de pirâmide, juntas abertas, canto quebrado do lado do vento */
  semente(3);for(const[w,h,y]of[[3.4,.32,0],[2.7,.3,.32]]){const n=Math.round(w/.7);for(let f=0;f<4;f++)for(let i=0;i<n;i++){const u=-w/2+(i+.5)*w/n;if(f===1&&i===n-1&&y===0)continue;const a=f*PI/2;K.inst('bd',bloco(400+i%6,.06,.03),pd,E(Math.cos(a)*u-Math.sin(a)*(w/2-.3),y+h/2,Math.sin(a)*u+Math.cos(a)*(w/2-.3),-a,w/n-.02,h-.015,.6),[.95+R()*.1,.95,.92]);}K.poe(caixa(w-1.1,h,w-1.1),pd,E(0,y+h/2,0));}
  {const g=new THREE.CylinderGeometry(.95*Math.SQRT2,1.18*Math.SQRT2,1.0,4,1);g.rotateY(PI/4);K.poe(g,pd,E(0,.62+.5,0));}
  /* a haste: três faces com painéis talhados, a quarta lisa */
  const HS=3.1,WS=.62,ES=.40,yb=1.62;K.poe(caixa(WS,HS,ES),pd,E(0,yb+HS/2,0));
  const cenas=[(g,w,h)=>{fig.homem(g,w*.3,h*.95,.48);fig.homem(g,w*.7,h*.95,.48,{vira:1});g.lineWidth=.03;g.beginPath();g.moveTo(w*.37,h*.62);g.lineTo(w*.63,h*.62);g.stroke();fig.cipo(g,.04,w-.04,.08,.06);},
   (g,w,h)=>{fig.cavalo(g,w*.5,h*.95,.5);fig.sol(g,w*.5,h*.2,.1);},(g,w,h)=>{for(let i=0;i<3;i++)fig.homem(g,w*(.22+i*.28),h*.95,.4,{vira:i===2});fig.lua(g,w*.5,.12,.07);}];
  for(let f=0;f<4;f++){if(f===3)continue;const a=f*PI/2,d=(f%2?WS:ES)/2+.004,w=(f%2?ES:WS)-.08;for(let k=0;k<3;k++){const g=talha(w,.85,.035,(c,W,H)=>{c.lineWidth=.03;c.strokeRect(.02,.02,W-.04,H-.04);cenas[(k+f)%3](c,W,H);},120);K.poe(g,pd,E(Math.sin(a)*d,yb+.55+k*.98,Math.cos(a)*d,a));}}
  /* a cabeça: três braços, um para cada povo, saindo de três faces; a quarta, a lisa, não tem braço. Cada braço acaba num disco talhado */
  const yh=yb+HS+.35;K.poe(caixa(WS*.9,.9,ES*.9),pd,E(0,yh+.2,0));{const g=new THREE.CylinderGeometry(.2,.34,.4,8);K.poe(g,pd,E(0,yh+.85,0));}
  const sinal=[(q,w,h)=>{fig.sol(q,w/2,h/2,.22);},(q,w,h)=>{fig.lua(q,w/2,h/2,.22);},(q,w,h)=>{fig.cavalo(q,w/2,h*.8,.5);}];
  for(let f=0;f<3;f++){const a=f*PI/2,d=(f%2?WS:ES)/2,ax=Math.sin(a),az=Math.cos(a),L=.8;K.poe(caixa(.36,.38,L),pd,E(ax*(d+L/2),yh+.15,az*(d+L/2),a));
   K.poe(new THREE.CylinderGeometry(.34,.34,.16,20).rotateX(PI/2),pd,E(ax*(d+L+.06),yh+.15,az*(d+L+.06),a));K.poe(talha(.6,.6,.03,sinal[f],100),pd,E(ax*(d+L+.145),yh+.15,az*(d+L+.145),a));}
  /* os panos amarrados por quem jurou, e as pedras que cada um deixa na base */
  for(let i=0;i<5;i++){const g=new THREE.PlaneGeometry(.08,r_(.35,.6),1,4),p=g.attributes.position;for(let j=0;j<p.count;j++)p.setZ(j,Math.sin(p.getY(j)*9+i)*.04);g.translate(0,-g.parameters.height/2,0);K.poe(g,i%2?pano:pano2,E(.0,yh-.05,ES/2+.03+i*.16,0,1,1,1,.15,r_(-.3,.3)));}
  pedras(K,lz,60,()=>{const a=R()*6.28,d=1.9+R()*.8;return[Math.cos(a)*d,Math.sin(a)*d];},[.1,.28],4);
  /* o marco de légua na estrada sul, o muro de campo e o mato da emboscada */
  {const x=10,z=6;K.inst('mc',bloco(420,.08,.04),lz,m4(x,K.alt(x,z)+.4,z,.8,.38,1.0,.3,.05,.04),[1,1,1]);}
  muroSeco(K,lz,[[-36,18],[-22,14],[-12,16]],1.0,.6,{sem:3});muroSeco(K,lz,[[14,-20],[28,-26],[40,-24]],1.0,.6,{sem:4});
  pedras(K,lz,120,()=>{const a=R()*6.28,d=8+R()*50,x=Math.cos(a)*d,z=Math.sin(a)*d;return est(x,z)<1?0:[x,z];},[.12,.8],9);
  await mataDe(K,'capim',(x,z)=>est(x,z)>4,{n:18,r0:24,r1:140});
  for(let i=0;i<3;i++)corvo(K,pt,r_(-20,20),y0+r_(12,20),r_(-20,20),R()*6,1);corvo(K,pt,0,y0+yh+1.06,0,GIRO);
  capimDe(K,'capim',(x,z)=>{const d=hyp(x,z);if(d<2.2)return 0;return ss(-.2,1.2,est(x,z))*(.45+.55*ss(.3,.6,fbm(x*.1,z*.1,3)));},{n:110000,r:64,h:.44,vara:.12});
  K.capim({n:16000,r:110,h:.9,sem:7,cores:[[.12,.15,.05],[.30,.28,.12]],onde:(x,z)=>{const d=hyp(x,z);return d>18&&d<40&&est(x,z)>3?.9*ss(.45,.65,fbm(x*.07+3,z*.07,3)):0;}});},
 vistas:{chegada:{de:[18,1.72,8.5],para:[0,3.5,0],fov:52,jog:[12.5,6.2,-2.0]},faces:{de:[3.6,1.65,2.6],para:[0,3.4,0],fov:50},lisa:{de:[-3.7,1.65,1.4],para:[0,3.2,0],fov:52},longe:{de:[-44,5,30],para:[0,3,0],fov:40}}};
