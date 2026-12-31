/* 28. Morro da Estaca: morro de terra batida com dois degraus de fosso e rampa, alto o bastante para vigiar o brejo. No topo, o que
   sobrou da paliçada: estacas podres, tortas, muitas caídas. Um fogo de caçador, um abrigo de galho e couro. Do lado do brejo a terra
   escorregou e deixou a encosta nua. Debaixo da água, uma estrada que só o morro sabe onde começa. Referência: Kernavė, hillforts. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,pali}from'../kit2.js';
import{fumaca}from'../pecas.js';
const AG=-.4,HT=17,RT=13,morro=(x,z)=>{const d=hyp(x,z*1.15)+3*(noise(Math.atan2(z,x)*2,7)-.5);if(d<RT)return HT;let y=HT-(d-RT)*.75;y+=2.2*ss(0,1,1-Math.abs(d-RT-6)/2.4)-1.8*ss(0,1,1-Math.abs(d-RT-8)/1.4);y+=1.6*ss(0,1,1-Math.abs(d-RT-14)/2.4)-1.4*ss(0,1,1-Math.abs(d-RT-16)/1.3);return Math.max(0,y);},
 rampa=(x,z)=>{const a=Math.atan2(z,x),d=hyp(x,z);const t=((a+PI)/(2*PI)+1.5-(d-RT)/38)%1;return Math.abs(t-.5)*2*PI*d-2.2;},escorre=(x,z)=>hyp(x+16,z-12)-9;
export default{p:[-1800,1700],quem:16,ondas:.8,sombra:[36,72],luz:{...LUZ.capim,sol:[-.62,.36,.66],bruma:.0016},
 terra:(x,z,h)=>{const m=morro(x,z),d=hyp(x,z);const brejo=-.9+(fbm(x*.05,z*.05,3)-.5)*1.4;return Math.max(brejo,m+(fbm(x*.11,z*.11,3)-.5)*.7)+(d<RT?(fbm(x*.2,z*.2,3)-.5)*.4:0);},
 async monta(K){
  K.ag=AG;const vi=await mat('viga',{esc:1.2,tri:0,cor:[.36,.30,.24],sat:.4,musgo:.55,molha:.3}),tb=await mat('casca',{esc:.6,cor:[.34,.28,.22]}),cou=await mat('reboco',{esc:.5,cor:[.38,.27,.18],sat:.8,lado:1}),
   ro=await mat('rocha',{esc:1.0,cor:[.50,.48,.44],sat:.2,liquen:.5,musgo:.3}),cin=await mat('lama',{esc:.6,cor:[.10,.09,.08]}),pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7});
  await chaoDe(K,'capim',(x,z)=>{const y=K.alt(x,z);return[Math.max(ss(.6,-.6,hyp(x,z)>RT?rampa(x,z):9)*.8,ss(1.5,-1,escorre(x,z))*.95),ss(AG+.9,AG+.1,y),ss(.6,-.3,escorre(x,z))*.6,.5];});
  K.agua(AG,{cor:[.030,.030,.022],op:.94,ond:.25});
  /* a paliçada podre: falhas, estacas caídas por dentro, as de pé tortas */
  const P=[...Array(45)].map((_,i)=>{const a=i/44*2*PI;return[Math.cos(a)*(RT-.6),Math.sin(a)*(RT-.6)/1.15];});
  pali(K,vi,P,2.4,.32,{falha:.42,ponta:1,sem:4});semente(9);for(let i=0;i<60;i++){const a=R()*6.28,d=RT-r_(1,4),x=Math.cos(a)*d,z=Math.sin(a)*d/1.15;K.poe(tora(r_(1.4,2.6),r_(.07,.1),7,3,.03),vi,m4(x,K.alt(x,z)+.08,z,R()*6,1,1,1,PI/2-.04,0));}
  /* o abrigo de caçador: varas em tripé e couro, fogo em pedra */
  {const cx=-3,cz=2,y=K.alt(cx,cz);for(let k=0;k<5;k++){const a=k*1.25;K.poe(tora(3.2,.05,6,2),tb,m4(cx+Math.cos(a)*.9,y+1.4,cz+Math.sin(a)*.9,0,1,1,1,Math.sin(a)*.4,-Math.cos(a)*.4));}
   const g=new THREE.ConeGeometry(1.5,2.6,9,1,true,0,PI*1.4),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)*(1+(fbm(p.getY(i)*2,p.getZ(i)*2,2)-.5)*.1));g.computeVertexNormals();K.poe(g,cou,m4(cx,y+1.25,cz,.8));
   const fx=cx+3,fz=cz+1.2;K.parede('fg',ro,{y0:0,y1:.25,L:2*PI*.5,hh:[.14,.2],ll:[.2,.32],esp:.22,sem:14,de:(q,yy)=>({p:[fx+Math.cos(q/.5)*.5,K.alt(fx,fz)-.05+yy,fz+Math.sin(q/.5)*.5],ry:PI/2-q/.5})});K.poe(new THREE.CylinderGeometry(.42,.45,.04,14),cin,m4(fx,K.alt(fx,fz)+.02,fz));fumaca(K,[fx,K.alt(fx,fz)+.2,fz],6,1.0,.62,18);}
  /* no brejo: estacas da estrada afogada em linha, só as pontas */
  for(let i=0;i<34;i++){const t=i/33,x=-30-t*60+r_(-.4,.4),z=24+t*30+r_(-.4,.4);if(R()<.3)continue;for(const f of[-1,1])K.poe(tora(r_(.3,.9),.06,6,2,.02),vi,m4(x+f*1.1,AG+.1,z+f*.8,0,1,1,1,r_(-.15,.15),r_(-.15,.15)));}
  pedras(K,ro,120,()=>{const a=R()*6.28,d=20+R()*30,x=Math.cos(a)*d,z=Math.sin(a)*d;return K.alt(x,z)<AG+.3?0:[x,z];},[.15,.6],7);
  await mataDe(K,'capim',(x,z)=>K.alt(x,z)>AG+.6&&hyp(x,z)>40,{n:20,r0:44,r1:150});
  for(let i=0;i<7;i++)corvo(K,pt,r_(-30,30),HT+r_(10,22),r_(-30,30),R()*6,1);
  capimDe(K,'capim',(x,z)=>{const y=K.alt(x,z);if(y<AG+.25||escorre(x,z)<0)return 0;return(hyp(x,z)<RT?.9:.7)*ss(-.1,1,rampa(x,z))*ss(.25,.55,fbm(x*.1,z*.1,3)+.1);},{n:110000,r:70,h:.42,vara:.12});
  K.capim({n:30000,r:150,h:.9,sem:5,cores:[[.20,.20,.08],[.42,.36,.18]],onde:(x,z)=>{const y=K.alt(x,z);return y<AG+.6&&y>AG-.5?.8:0;}});},
 vistas:{chegada:{de:[-44,1.72,34],para:[0,10,0,1],fov:54,jog:[-37,29,2.2]},topo:{de:[6,1.65,8],para:[-6,1.2,-2],fov:62},brejo:{de:[-4,HT+1.6,-6,1],para:[-60,0,50,1],fov:58},longe:{de:[70,24,-50,1],para:[0,10,0,1],fov:40}}};
