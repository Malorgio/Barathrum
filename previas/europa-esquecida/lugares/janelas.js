/* 24. Encosta das Janelas: casas brancas de cal, empilhadas na encosta acima do lago, cada uma com uma fileira de janelas escuras de
   madeira e telhado de laje. A rua é uma escada. Os pescadores subiram quando a água levou a rua de baixo; no lago ainda se vêem as
   pontas das casas afogadas. Uma janela acende numa casa vazia. Referência: Berat e Gjirokastër. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,muroSeco,telhadoPlano}from'../kit2.js';
const AG=-14,inc=.42,/* subida por metro para o norte */chao=(x,z)=>-z*inc+3*Math.sin(x*.035)+(fbm(x*.06,z*.06,3)-.5)*1.6,escada=(x,z)=>Math.abs(x-6*Math.sin(z*.05)-2)-1.2;
export default{p:[-1100,1950],quem:15,ondas:.8,sombra:[34,70],luz:{...LUZ.capim,sol:[-.55,.42,.72],forca:3.9},
 terra:(x,z,h)=>{const y=chao(x,z);return Math.max(AG-3+(fbm(x*.05,z*.05,3)-.5),y-ss(16,44,z)*Math.max(0,y-AG+2)*.6);},
 async monta(K){
  K.ag=AG;K.costa=(x,z)=>K.alt(x,z)-AG+5;const pd=await mat('pedra',{esc:1.2,cor:[.70,.66,.60],sat:.3,liquen:.5,musgo:.1,escorre:.4}),cal=await mat('reboco',{esc:1.0,cor:[1.12,1.10,1.04],sat:.4,escorre:.55,musgo:.05}),
   lz=await mat('rocha',{esc:.8,cor:[.50,.48,.46],sat:.2,liquen:.6,lado:1}),md=await mat('madeira',{esc:1.0,tri:0,cor:[.30,.24,.19],sat:.6}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.32,.26,.20]}),
   esc=await mat('lama',{esc:1,cor:[.04,.04,.04]}),luz=new THREE.MeshStandardMaterial({color:0x000000,emissive:0xffb060,emissiveIntensity:2.2}),pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7});
  await chaoDe(K,'capim',(x,z)=>{const y=K.alt(x,z);return[ss(.6,-.5,escada(x,z))*.8,ss(AG+1.2,AG+.2,y),0,.55];});
  K.agua(AG,{cor:[.030,.040,.036],op:.93,ond:.4});
  /* uma casa: base de pedra, corpo de cal, fileira de janelas no andar de cima, telhado de laje em quatro águas */
  semente(24);const casas=[];const casa=(x,z,ry,L,W,h,vazia,acesa)=>{const c=Math.cos(ry),s=Math.sin(ry),y0=Math.min(...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>K.alt(x+a*L/2*c+b*W/2*s,z-a*L/2*s+b*W/2*c)))-.2,E=(u,y,w,a=0,sx=1,sy=1,sz=1)=>m4(x+u*c+w*s,y0+y,z-u*s+w*c,ry+a,sx,sy,sz),hb=K.alt(x,z)-y0+1.2;
   K.parede('cb',pd,{y0:-.4,y1:hb,L:2*(L+W),hh:[.2,.32],ll:[.3,.75],esp:.5,salto:0,gira:.01,sem:casas.length+3,de:(q,y)=>{let u,w,a;if(q<L){u=q-L/2;w=W/2;a=0;}else if(q<L+W){u=L/2;w=W/2-(q-L);a=PI/2;}else if(q<2*L+W){u=L/2-(q-L-W);w=-W/2;a=PI;}else{u=-L/2;w=-W/2+(q-2*L-W);a=-PI/2;}const p=E(u,y,w);const e=new THREE.Vector3().setFromMatrixPosition(p);return{p:[e.x,e.y,e.z],ry:ry+a};}});
   K.poe(caixa(L,h-hb,W),cal,E(0,hb+(h-hb)/2,0));const n=Math.max(2,Math.floor(L/1.25));for(let i=0;i<n;i++){const u=-L/2+(i+.5)*L/n,yw=h-1.15;K.poe(caixa(.62,.95,.06),i===1&&acesa?luz:esc,E(u,yw,W/2+.01));K.poe(caixa(.74,.08,.12),md,E(u,yw+.52,W/2+.03));K.poe(caixa(.74,.08,.12),md,E(u,yw-.52,W/2+.03));for(const f of[-1,1])K.poe(caixa(.07,1.0,.1),md,E(u+f*.34,yw,W/2+.03));K.poe(caixa(.04,.95,.04),md,E(u,yw,W/2+.04));}
   if(h-hb>3.5)for(let i=0;i<n-1;i++){const u=-L/2+(i+1)*L/n;K.poe(caixa(.5,.7,.05),esc,E(u,hb+1.1,W/2+.01));}
   K.poe(caixa(.9,1.9,.07),md,E(-L/2+1.2,hb-1.0+.95,W/2+.04));telhadoPlano(K,lz,E(0,h-.02,0),L,W,1.7,{beiral:.75,quatro:1});if(vazia)K.poe(caixa(.62,.95,.05),esc,E(L/2-.8,h-1.15,W/2+.012));
   casas.push([x,z,Math.max(L,W)/2+.6]);};
  for(let row=0;row<7;row++){const z=-8-row*5.4,n=9;for(let i=0;i<n;i++){const x=-34+i*8.2+(row%2)*3.6+r_(-1,1);if(escada(x,z)<3.2)continue;casa(x,z+r_(-.6,.6),r_(-.06,.06)+.04*Math.sin(x*.1),r_(5.6,7.6),r_(4.4,5.6),r_(5.6,7.2)+row*.15,R()<.15,row===3&&i===4);}}
  /* a escada de pedra entre as casas, com muro de arrimo */
  for(let z=4;z>-48;z-=.34){const x=6*Math.sin(z*.05)+2;K.inst('dg',bloco(580+(z*7|0)%5,.06,.03),pd,m4(x,K.alt(x,z)-.06,z,0,2.2,.18,.42),[.92,.92,.88]);}
  muroSeco(K,pd,[[-40,-3],[-20,-2],[0,-2.5],[20,-2],[40,-3]],1.4,.7,{sem:6});
  /* as casas afogadas: as pontas dos telhados no lago */
  for(const[x,z]of[[-12,24],[3,27],[16,25]]){const y=AG+.25;telhadoPlano(K,lz,m4(x,y-.3,z,.05),6,5,1.1,{beiral:.4,quatro:1});K.poe(caixa(6,1.2,5),cal,m4(x,y-.9,z,.05));}
  /* a burra da água, varal, gente */
  pedras(K,pd,160,()=>{const a=R()*6.28,d=10+R()*60,x=Math.cos(a)*d,z=Math.sin(a)*d;return casas.some(([cx,cz,r])=>hyp(x-cx,z-cz)<r)||K.alt(x,z)<AG+.3?0:[x,z];},[.12,.7],7);
  await mataDe(K,'capim',(x,z)=>z<-50||(z>-4&&K.alt(x,z)>AG+1),{n:24,r0:40,r1:150});
  for(let i=0;i<6;i++)corvo(K,pt,r_(-40,40),r_(10,40),r_(-50,10),R()*6,1);
  capimDe(K,'capim',(x,z)=>{if(casas.some(([cx,cz,r])=>hyp(x-cx,z-cz)<r))return 0;return K.alt(x,z)<AG+.4?0:ss(-.1,1,escada(x,z))*(.4+.5*ss(.3,.6,fbm(x*.1,z*.1,3)));},{n:90000,r:70,h:.36});},
 vistas:{chegada:{de:[-6,AG+2.5,40,1],para:[0,6,-20,1],fov:52},escada:{de:[4.8,1.65,2],para:[1,5,-22],fov:62},janelas:{de:[-8,1.7,-3],para:[-8,5,-30],fov:56},lago:{de:[30,AG+12,38,1],para:[-4,2,-16,1],fov:46}}};
