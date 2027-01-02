/* 34. Aldeia Debaixo da Pedra: blocos de granito maiores que as casas, e as casas metidas entre eles, com parede só onde falta pedra.
   A casa do meio tem um bloco por telhado: desceu numa noite, e medem com um palito que está partido. Oito famílias de cabreiro, queijo
   na sombra, cabras no curral de pedra, uma passagem estreita entre dois blocos que serve de atalho. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente,solda}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,muroSeco}from'../kit2.js';
import{casaPedra,ovelha}from'../pecas.js';
const BL=[[0,0,7.5,5.2,.3],[-13,-4,8,6,1.2],[12,-6,9,6.4,2.3],[-6,-15,10,7,.7],[9,-18,7,5.5,1.9],[-20,10,6,4.5,2.8],[18,9,6.5,4.6,.2],[-2,-28,12,8,1.5],[24,-24,8,6,2.6],[-26,-20,9,6,.9]],/* x, z, raio, altura, giro */
 rua=(x,z)=>Math.abs(x-3*Math.sin(z*.1)+2)-1.2,livre=(x,z,m=0)=>BL.every(([bx,bz,r])=>hyp(x-bx,z-bz)>r+m);
export default{p:[2140,572],quem:18,ondas:1.1,sombra:[30,60],luz:{...LUZ.seco,sol:[-.70,.46,.54]},
 terra:(x,z,h)=>{const d=hyp(x,z);return h+(fbm(x*.1,z*.1,3)-.5)*.9*(1-ss(30,40,d))+(noise(x*.3,z*.3)-.5)*.15;},
 async monta(K){
  const gr=await mat('rocha',{esc:2.2,cor:[.74,.70,.64],sat:.25,liquen:.75,musgo:.08,escorre:.35,rel:1.3}),pd=await mat('pedra',{esc:1.1,cor:[.72,.68,.60],sat:.3,liquen:.5,escorre:.4}),
   tl=await mat('alven',{esc:.6,cor:[.70,.42,.30],sat:.65,musgo:.12}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.40,.34,.28],sat:.5}),tb=await mat('tabua',{esc:1.1,tri:0,cor:[.48,.42,.34]}),br=await mat('reboco',{esc:.8,cor:[.86,.82,.74],sat:.4,escorre:.5}),
   arg=await mat('alven',{esc:2,cor:[.45,.42,.38]}),esc=await mat('lama',{esc:1,cor:[.04,.04,.04]}),la=await mat('reboco',{esc:.4,cor:[.48,.40,.32],sat:.6}),pele=await mat('reboco',{esc:.4,cor:[.16,.13,.10]}),qj=await mat('reboco',{esc:.3,cor:[.92,.86,.62],sat:.5}),pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7});
  await chaoDe(K,'seco',(x,z)=>[ss(.6,-.6,rua(x,z))*.8,0,0,.7]);
  /* os blocos: granito arredondado, rachado, meio enterrado; o do meio pousado sobre a casa */
  semente(34);for(const[x,z,r,h,g]of BL){const geo=solda(new THREE.IcosahedronGeometry(1,5)),p=geo.attributes.position,s1=R()*20;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),k=1+(fbm(X*1.2+s1+Z*.7,Y*1.2+Z*.9,4)-.5)*.55+(fbm(X*4+Z*3,Y*4+s1,3)-.5)*.10+.05*Math.sin(X*7+Z*5);p.setXYZ(i,X*k,Math.max(Y,-.45)*k,Z*k);}geo.computeVertexNormals();
   const mid=x===0&&z===0,y=Math.min(...[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>K.alt(x+a*r*.8,z+b*r*.7)))+(mid?2.6:h*.12);K.poe(geo,gr,m4(x,y,z,g,mid?r:r*.78,mid?h*.5:h*.82,mid?r*.82:r*.66),[r_(.92,1.04),r_(.92,1.0),.95]);}
  /* a casa do meio: só as paredes, o bloco é o telhado; porta e janela pequena */
  {const y=K.alt(0,0)-.1;K.parede('cm',pd,{y0:-.4,y1:2.8,L:2*PI*4.6,hh:[.2,.34],ll:[.3,.8],esp:.55,sem:3,de:(s,yy)=>{const a=s/4.6;return{p:[Math.cos(a)*4.6,y+yy,Math.sin(a)*4.4],ry:PI/2-a};},pula:(s,yy,l,t)=>{const a=s/4.6,d=Math.atan2(Math.sin(a-1.4),Math.cos(a-1.4))*4.6;return(Math.abs(d)<.5+l*.42&&yy<2.0)||(Math.abs(d-2.2)<.3+l*.42&&yy>1.1&&yy<1.8);}});
   K.poe(caixa(1.0,2.0,.05),esc,m4(Math.cos(1.4)*4.65,y+1,Math.sin(1.4)*4.45,PI/2-1.4));
   /* o palito partido, cravado entre a parede e a pedra */K.poe(tora(1.1,.02,5,2),vi,m4(Math.cos(1.0)*4.75,y+2.6,Math.sin(1.0)*4.55,0,1,1,1,.1,0));K.poe(tora(.5,.02,5,2),vi,m4(Math.cos(1.0)*4.9,K.alt(Math.cos(1.0)*4.9,Math.sin(1.0)*4.7)+.02,Math.sin(1.0)*4.7,1,1,1,1,PI/2,0));}
  /* as outras casas: encostadas nos blocos, com telha de barro */
  for(const[x,z,ry,L,W]of[[-6.5,-6.8,.4,6,4.6],[6.5,-11.5,-.3,5.5,4.4],[-12,4.6,.2,6,4.8],[13,1.5,-.1,5.6,4.4],[2,-21.5,.05,7,5],[-15,-11,.9,5,4.2],[16,-14,-.6,5.6,4.4]])casaPedra(K,{pd,vi,tb,br,te:tl,arg,id:'c'},{x,z,ry,L,W,h:2.6,cai:1.2,sem:(x*3+z)|0,vaos:[[1.6,0,1,2],[L-1.4,1.0,.6,.7]]});
  /* o curral de pedra e as cabras, o queijo à sombra */
  muroSeco(K,pd,[[10,14],[16,16],[22,14],[24,6]],1.2,.6,{sem:4});for(const[x,z,r]of[[16,12,.4],[18,11,2.1],[14,13.5,3],[20,13,1.2],[12,11,.8]])ovelha(K,la,pele,x,z,r,1,.85);
  for(let i=0;i<6;i++)K.poe(new THREE.CylinderGeometry(.16,.16,.1,16),qj,m4(-2.2+i*.38,K.alt(-2,5.4)+.92,5.3));K.poe(caixa(2.6,.06,.5),tb,m4(-1.2,K.alt(-1,5.4)+.85,5.3));for(const f of[-1,1])K.poe(caixa(.06,.85,.4),tb,m4(-1.2+f*1.2,K.alt(-1,5.4)+.42,5.3));
  pedras(K,gr,260,()=>{const a=R()*6.28,d=6+R()*60,x=Math.cos(a)*d,z=Math.sin(a)*d;return livre(x,z,.5)&&rua(x,z)>.6?[x,z]:0;},[.2,1.6],7);
  await mataDe(K,'seco',(x,z)=>livre(x,z,3)&&hyp(x,z)>30,{n:12,r0:30,r1:140});
  for(let i=0;i<5;i++)corvo(K,pt,r_(-30,30),r_(14,26),r_(-30,30),R()*6,1);
  capimDe(K,'seco',(x,z)=>livre(x,z,.3)?.7*ss(-.1,1,rua(x,z))*ss(.3,.6,fbm(x*.1,z*.1,3)+.1):0,{n:80000,r:60,h:.30});},
 vistas:{chegada:{de:[-2,1.72,24],para:[0,3,-4],fov:58,jog:[-1.2,18,PI]},meio:{de:[1.6,1.6,9.6],para:[.4,2.4,3],fov:58},casas:{de:[.6,1.65,-5.2],para:[8,1.8,-12.5],fov:60},longe:{de:[50,14,40],para:[0,3,-6],fov:42}}};
