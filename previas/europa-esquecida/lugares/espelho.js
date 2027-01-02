/* 10. Pedra do Espelho: uma laje de arenito em pé, sozinha no capim entre pinheiros, com um bicho que não existe na ilha, o espelho
   e a árvore de raiz para cima. O espelho está virado para o mar. Um canto foi raspado por quem vende pó de pedra.
   Os pastores não encostam: o capim em volta cresce alto. Forma própria do Barathrum: o bicho, o espelho e a árvore. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente}from'../kit2.js';
import{talha}from'../pecas.js';
const GIRO=-2.6,/* a face do espelho olha para o mar, ao norte */mar=(x,z)=>999,trilha=(x,z)=>Math.abs(z-14-6*Math.sin(x*.04))-.8;
const bicho=(g,w,h)=>{g.save();g.translate(w*.5,h*.55);g.scale(w*.9,w*.9);g.beginPath();g.ellipse(0,0,.30,.12,0,0,7);g.fill();g.beginPath();g.moveTo(.24,-.05);g.quadraticCurveTo(.42,-.22,.40,-.08);g.quadraticCurveTo(.47,-.03,.36,.02);g.fill();
 g.lineWidth=.035;g.beginPath();g.moveTo(.38,-.16);g.quadraticCurveTo(.30,-.36,.14,-.32);g.stroke();for(const x of[-.18,.16]){g.beginPath();g.moveTo(x,.08);g.quadraticCurveTo(x+.04,.2,x+.12,.22);g.stroke();}g.beginPath();g.moveTo(-.28,-.02);g.bezierCurveTo(-.45,-.1,-.42,-.3,-.30,-.32);g.stroke();
 g.beginPath();g.arc(-.05,-.01,.05,0,7);g.arc(.08,0,.04,0,7);g.globalCompositeOperation='destination-out';g.fill();g.restore();g.globalCompositeOperation='source-over';};
const face=(g,w,h)=>{g.lineWidth=.03;g.strokeRect(.03,.03,w-.06,h-.06);
 /* a árvore de raiz para cima, que a ilha conhece */g.lineWidth=.035;g.beginPath();g.moveTo(w*.5,h*.06);g.lineTo(w*.5,h*.30);g.stroke();for(const s of[-1,1])for(let k=0;k<3;k++){g.beginPath();g.moveTo(w*.5,h*(.10+k*.06));g.quadraticCurveTo(w*(.5+s*.12),h*(.08+k*.06),w*(.5+s*(.18+k*.04)),h*(.03+k*.07));g.stroke();}for(const s of[-1,1]){g.beginPath();g.moveTo(w*.5,h*.30);g.quadraticCurveTo(w*(.5+s*.1),h*.33,w*(.5+s*.2),h*.32);g.stroke();}
 bicho(g,w,h);
 /* o espelho embaixo, com a onda no lugar do rosto */g.lineWidth=.03;g.beginPath();g.arc(w*.5,h*.84,.13,0,7);g.stroke();g.beginPath();g.moveTo(w*.5,h*.84+.13);g.lineTo(w*.5,h*.84+.24);g.stroke();g.beginPath();for(let k=0;k<=12;k++){const x=w*.5-.09+k*.015;g.lineTo(x,h*.84+Math.sin(k*1.1)*.025);}g.stroke();};
export default{p:[-1472,-3544],quem:10,ondas:1.2,sombra:[22,44],luz:{...LUZ.pinho,sol:[-.50,.32,.80],forca:3.3,bruma:.0020},
 terra:(x,z,h)=>{const d=hyp(x,z);return h*ss(8,34,d)+.3*(1-ss(2,10,d))+(fbm(x*.1,z*.1,3)-.5)*.5*(1-ss(26,34,d));},
 async monta(K){
  const ar=await mat('pedra',{esc:.8,cor:[.76,.62,.50],sat:.6,liquen:.55,musgo:.3,escorre:.5,rel:1.1}),ro=await mat('rocha',{esc:1.0,cor:[.48,.47,.44],sat:.2,liquen:.6,musgo:.3}),
   rp=await mat('pedra',{esc:.6,cor:[.92,.80,.66],sat:.5}),pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7});
  await chaoDe(K,'pinho',(x,z)=>[ss(.6,-.5,trilha(x,z))*.8,0,0,.55],{tons:{base:[.50,.46,.34]}});
  /* a laje: 2,4 m fora da terra, um pouco torta, borda irregular; face com os símbolos, costas com uma cruz de entrelaço apagada */
  const y0=K.alt(0,0)-.55,W=1.05,HL=2.9,EL=.24,M=m4(0,y0,0,GIRO,1,1,1,.03,-.05);
  {const g=new THREE.BoxGeometry(W,HL,EL,10,24,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=(y+HL/2)/HL,k=1-.22*t*t;p.setX(i,x*k+(fbm(y*2,z*3,3)-.5)*.05);if(y>HL/2-.01)p.setY(i,y-.18*(x/W*2)**2-.06*(noise(x*4,1)-.5));p.setZ(i,z*(1-.15*t)+(fbm(x*3,y*3,3)-.5)*.03);}g.translate(0,HL/2,0);g.computeVertexNormals();K.poe(g,ar,M);}
  K.poe(talha(W*.88,HL*.62,.03,face,140),ar,M.clone().multiply(m4(0,.6+HL*.62/2+.22,EL/2*.92,0)));
  K.poe(talha(W*.8,HL*.5,.018,(g,w,h)=>{g.lineWidth=.05;g.beginPath();g.moveTo(w/2,.05);g.lineTo(w/2,h-.05);g.moveTo(.08,h*.3);g.lineTo(w-.08,h*.3);g.stroke();g.lineWidth=.02;for(let i=0;i<14;i++){g.beginPath();g.arc(w/2+(i%2?.1:-.1),.12+i*.09,.06,0,7);g.stroke();}},110),ar,M.clone().multiply(m4(0,.8+HL*.5/2+.2,-EL/2*.9,PI)));
  /* o canto raspado: claro, sem líquen, com o pó no chão */
  {const g=new THREE.PlaneGeometry(.26,.42);K.poe(g,rp,M.clone().multiply(m4(W*.36,.9,EL/2*.93+.004,0,1,1,1,0,.2)));pedras(K,rp,14,()=>{const a=GIRO+r_(-.4,.4);return[Math.sin(a)*.5+r_(-.2,.2),Math.cos(a)*.5+r_(-.2,.2)];},[.03,.07],3);}
  /* calços de pedra no pé */
  pedras(K,ro,16,()=>{const a=R()*6.28,d=.45+R()*.4;return[Math.cos(a)*d,Math.sin(a)*d];},[.15,.35],4);
  pedras(K,ro,140,()=>{const a=R()*6.28,d=10+R()*60;return[Math.cos(a)*d,Math.sin(a)*d];},[.2,1.2],7);
  await mataDe(K,'pinho',(x,z)=>hyp(x,z)>22&&trilha(x,z)>3&&z>-30,{n:70,r0:24,r1:150,h:[7,14]});
  for(let i=0;i<3;i++)corvo(K,pt,r_(-16,16),y0+r_(10,18),r_(-16,16),R()*6,1);
  /* ninguém pisa perto: capim alto num círculo, baixo e ralo fora */
  capimDe(K,'pinho',(x,z)=>{const d=hyp(x,z);if(d<.55)return 0;return mix(1,(.4+.4*ss(.3,.6,fbm(x*.1,z*.1,3)))*ss(-.2,1,trilha(x,z)),ss(2.5,7,d));},{n:100000,r:56,h:.44,vara:.16});
},
 vistas:{chegada:{de:[-4,1.72,16],para:[0,1.4,0],fov:50,jog:[-2.2,13,PI]},face:{de:[-1.2,1.55,-2.6],para:[0,1.6,0],fov:50},costas:{de:[2.4,2.2,4.4],para:[-10,-3,-40],fov:56},longe:{de:[30,6,24],para:[0,1,0],fov:40}}};
