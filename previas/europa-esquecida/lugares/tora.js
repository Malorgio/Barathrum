/* 29. Aldeia da Tora: casas de tora com barro na junta e telhado de tabuinha, o sino de incêndio no cavalete do meio, pilhas de tábua e baldes de resina.
   A casa do meio queimou e nunca foi refeita; ali mora quem começou o fogo. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{paredeTora}from'../pecas.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,telhadoPlano,sino,cerca}from'../kit2.js';
/* no jogo o chão do lugar volta ao chão da ilha antes da beira do quadrado gravado */
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
const CASAS=[[-14,-8,.3,8,6],[-2,-14,-.1,7,5.6],[11,-10,-.4,8.5,6],[15,5,-1.5,7,5.4],[-15,7,1.6,7.5,5.8],[2,12,3.0,8,6]],QUEIMADA=[0,0,.2,7.5,6];
const rua=(x,z)=>Math.abs(hyp(x,z)-6.5)-1.6;
export default{p:[-1436,-1026],quem:15,ondas:1.0,sombra:[28,56],luz:{...LUZ.pinho,sol:[-.62,.38,.62]},
 terra:(x,z,h)=>borda(x,z,h,22,34,(x,z,h)=>{const d=hyp(x,z);return h*ss(24,70,d)*.8+(fbm(x*.12,z*.12,3)-.5)*.6+.04*z;}),
 async monta(K){
  const tr=await mat('casca',{esc:.6,tri:0,cor:[.55,.46,.38]}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.50,.42,.36],sat:.5}),sh=await mat('tabua',{esc:.4,tri:0,cor:[.46,.42,.38],sat:.4,musgo:.25,lado:1}),
   br=await mat('reboco',{esc:.4,cor:[.58,.50,.40],sat:.6}),ca=await mat('viga',{esc:1.0,tri:0,cor:[.10,.09,.08],sat:.3}),cin=await mat('lama',{esc:.7,cor:[.14,.13,.12]}),
   fe=await mat('ferro',{esc:.5,cor:[.55,.46,.30],metal:.5,rug:.5}),tb=await mat('tabua',{esc:1.1,tri:0,cor:[.70,.62,.50],sat:.5}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7}),pd=await mat('rocha',{esc:1.0,cor:[.55,.54,.52],sat:.2,liquen:.5,musgo:.3});
  await chaoDe(K,'pinho',(x,z)=>[Math.max(ss(.6,-.5,rua(x,z)),ss(.6,-.5,Math.abs(x+1.2*Math.sin(z*.1))-1.3)*ss(6,9,Math.abs(z))),hyp(x,z)<4.5?.7:0,0,.45]);
  const casa=(x,z,ry,L,W,ok=1)=>{const y0=Math.min(K.alt(x,z),K.alt(x+L/2,z),K.alt(x-L/2,z))-.15,B=m4(x,y0,z,ry);for(const[g,l,w]of[[0,L,W/2],[PI,L,W/2],[PI/2,W,L/2],[-PI/2,W,L/2]]){const M=B.clone().multiply(m4(0,0,0,g)),h=ok?2.7:1.2+R()*.9;paredeTora(K,ok?tr:ca,M,0,l,h,w,g===0&&ok?[-.5,.5,2.0]:null,.13);if(ok)K.poe(caixa(l,h,.06),br,M.clone().multiply(m4(0,h/2,w-.02)));}
   if(ok){const g=new THREE.BufferGeometry(),A=W/2,t=2.2;g.setAttribute('position',new THREE.Float32BufferAttribute([-A,0,0,A,0,0,0,t,0],3));g.computeVertexNormals();for(const s of[1,-1])K.poe(g,vi,B.clone().multiply(m4(s*(L/2+.13),2.7,0,PI/2)));telhadoPlano(K,sh,B.clone().multiply(m4(0,2.68,0)),L+.4,W,2.3,{beiral:.6});K.poe(caixa(1.0,2.0,.07),tb,B.clone().multiply(m4(0,1.0,W/2+.14)));K.poe(caixa(.5,.45,.06),pt,B.clone().multiply(m4(2.2,1.5,W/2+.14)));}
   return B;};
  for(const[x,z,ry,L,W]of CASAS)casa(x,z,ry,L,W);
  /* a casa do meio: toco de parede queimada, vigas caídas, cinza, e uma lona onde ele dorme */
  {const[x,z,ry,L,W]=QUEIMADA,B=casa(x,z,ry,L,W,0),y=K.alt(x,z);semente(6);for(let i=0;i<9;i++)K.poe(tora(r_(3,6),.12,8,4,.05),ca,B.clone().multiply(m4(r_(-2.5,2.5),r_(.3,1.2),r_(-2,2),R()*3,1,1,1,PI/2+r_(-.4,.4),r_(-.3,.3))));
   {const g=new THREE.CircleGeometry(3.4,24);g.rotateX(-PI/2);K.poe(g,cin,m4(x,y+.03,z));}const g=new THREE.PlaneGeometry(2.4,1.8,10,8),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,.6*Math.exp(-(p.getX(i)**2)/.6)*(1-Math.abs(p.getY(i))/1.0)+(noise(p.getX(i)*3,p.getY(i)*3)-.5)*.04);g.rotateX(-PI/2);g.computeVertexNormals();br.side=THREE.DoubleSide;K.poe(g,br,B.clone().multiply(m4(1.8,.1,1.2,.3)));}
  /* o sino de incêndio num cavalete, com a corda */
  {const x=-5.2,z=3.6,y=K.alt(x,z);for(const s of[-1,1])K.poe(tora(4.4,.12,8,4,.02),vi,m4(x+s*1.0,y+2.0,z,0,1,1,1,0,s*.18));K.poe(tora(2.4,.1,8,4),vi,m4(x,y+4.1,z,0,1,1,1,0,PI/2));sino(K,fe,m4(x,y+3.15,z),.7);K.poe(tora(2.8,.012,5,3),vi,m4(x+.2,y+1.6,z+.1,0,1,1,1,.04,.1));}
  /* tábua serrada em pilha, toras, baldes de resina nos pinheiros */
  for(const[x,z,ry]of[[20,-2,.2],[-22,-2,1.5]]){const y=K.alt(x,z);for(let k=0;k<6;k++)for(let i=0;i<8;i++)K.poe(caixa(.24,.05,4.2),tb,m4(x+(i-3.5)*.28*Math.cos(ry),y+.1+k*.11,z-(i-3.5)*.28*Math.sin(ry),ry));for(let k=0;k<3;k++)for(let i=0;i<4-k;i++)K.poe(tora(5,.25,10,4),tr,m4(x+3*Math.sin(ry)+(i-1.5+k*.5)*.5*Math.cos(ry),y+.25+k*.44,z+3*Math.cos(ry)-(i-1.5+k*.5)*.5*Math.sin(ry),ry,1,1,1,PI/2,0));}
  cerca(K,vi,[[-26,-20],[-20,-24],[-8,-26]],1.1,{sem:3});
  pedras(K,pd,80,()=>{const a=R()*6.28,d=24+R()*40;return[Math.cos(a)*d,Math.sin(a)*d];},[.15,.7],7);
  for(let i=0;i<4;i++)corvo(K,pt,r_(-20,20),K.alt(0,0)+r_(16,24),r_(-16,16),R()*6,1);
  await mataDe(K,'pinho',(x,z)=>hyp(x,z)>27&&!(Math.abs(x-2)<7&&z>18)&&!(x<-30&&z>25),{n:180,r0:28,r1:150,h:[12,20]});
  gente(K,[[3,-2.2,3.6,-2.4]]);
  capimDe(K,'pinho',(x,z)=>{if(hyp(x,z)<4.6||CASAS.some(([cx,cz,ry,L,W])=>hyp(x-cx,z-cz)<Math.max(L,W)/2+.4))return 0;return ss(-.1,1,rua(x,z))*(.35+.65*ss(.25,.6,fbm(x*.11,z*.11,3)));},{n:90000,r:64,h:.34});},
 vistas:{chegada:{de:[2,1.72,34],para:[0,2.6,0],fov:56,jog:[3.5,26,PI+.1]},queimada:{de:[-3.6,1.65,8.6],para:[.8,.6,-.6],fov:58},sino:{de:[-9.8,1.6,8.4],para:[-5,3,3.4],fov:56,jog:[-7.4,6.6,2.5]},longe:{de:[-46,10,40],para:[0,2,0],fov:44}}};
