/* 12. As Filas e o Corredor: fileiras de pedra bruta que descem de altas a baixas pelo campo seco e acabam num monte de terra com
   corredor de lajes. A entrada tem a pedra de soleira gravada com uma árvore deitada e uma fresta por cima, por onde a luz de um amanhecer de
   inverno chega ao fundo. Um pastor conta as pedras uma vez por ano, e a conta sobe. Forma própria do Barathrum, da família das filas de pedra e dos montes de corredor. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente}from'../kit2.js';
import{talha,ovelha}from'../pecas.js';
const MX=0,MZ=-34,RM=15,HM=5.6,ENT=PI*.32,/* a boca do corredor olha para o sudeste */
 monte=(x,z)=>{const d=hyp(x-MX,z-MZ);return d<RM?HM*Math.pow(1-(d/RM)**4,.55):0;},
 FIL=[...Array(7)].map((_,i)=>-15+i*5);/* fileiras ao longo de z, do sul para o monte */
export default{p:[1890,-1708],quem:11,ondas:1.1,sombra:[30,60],luz:{...LUZ.seco,sol:[-.75,.24,.62],forca:3.9,cor:[1,.80,.58],cobre:.5},
 terra:(x,z,h)=>{const d=hyp(x,z-10);return h*ss(30,110,d)*.6+(fbm(x*.08,z*.08,3)-.5)*.9+monte(x,z)+(z+40)*.012;},
 async monta(K){
  const pb=await mat('rocha',{esc:1.0,cor:[.62,.60,.56],sat:.2,liquen:.85,musgo:.15}),pg=await mat('pedra',{esc:1.3,cor:[.70,.68,.64],sat:.25,liquen:.6,rel:1.2}),
   qz=await mat('pedra',{esc:.8,cor:[.95,.93,.88],sat:.15,liquen:.2}),esc=await mat('lama',{esc:1,cor:[.03,.03,.03]}),la=await mat('reboco',{esc:.4,cor:[.82,.78,.70],sat:.3}),pele=await mat('reboco',{esc:.4,cor:[.22,.18,.14]}),pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7});
  await chaoDe(K,'seco',(x,z)=>{const m=monte(x,z),cor=Math.abs(x-MX-Math.cos(ENT)*0)<1&&0;return[Math.max(...FIL.map(f=>ss(.9,.2,Math.abs(x-f))*ss(-40,-30,-z)*.3)),0,0,.5+.3*ss(.4,1.6,m)];});
  /* as fileiras: pedras em pé, altas perto do monte e baixas no fim, algumas caídas, falhas onde alguém levou */
  semente(12);let k=0;for(const fx of FIL)for(let z=40;z>-15;z-=r_(2.6,3.4)){const t=cl((40-z)/55),h=mix(.55,3.1,t*t)*r_(.75,1.15),x=fx+r_(-.4,.4)+.15*Math.sin(z*.1);if(R()<.08)continue;const cai=R()<.07,w=h*r_(.42,.6),e=h*r_(.28,.4),y=K.alt(x,z);
   const g=new THREE.BoxGeometry(1,1,1,3,6,2),p=g.attributes.position;semente(k*3+1);const s1=R()*9;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),q=1-.35*(Y+.5)**2;p.setXYZ(i,X*q+(fbm(Y*3+s1,Z*3,3)-.5)*.18,Y+(fbm(X*3,Z*3+s1,3)-.5)*.12*(Y>.4?1:0),Z*q+(fbm(X*3,Y*3+s1,3)-.5)*.16);}g.computeVertexNormals();
   K.poe(g,pb,cai?m4(x,y+e*.35,z,r_(-.4,.4),w,h,e,PI/2-.15,r_(-.2,.2)):m4(x,y+h/2-.25,z,r_(-.3,.3),w,h,e,r_(-.05,.05),r_(-.06,.06)),[r_(.88,1.05),r_(.88,1.0),.9]);k++;}
  /* o monte: lajes de borda em anel, quartzo branco caído na frente */
  semente(4);for(let i=0;i<64;i++){const a=i/64*2*PI;if(Math.abs(Math.atan2(Math.sin(a-ENT),Math.cos(a-ENT)))<.09)continue;const x=MX+Math.cos(a)*(RM+.3),z=MZ+Math.sin(a)*(RM+.3);K.inst('kb',bloco(500+i%6,.10,.05),pg,m4(x,K.alt(x,z)+.35,z,PI/2-a,1.45,1.0,.5,-.1,0),[.9+R()*.15,.9,.88]);}
  pedras(K,qz,260,()=>{const a=ENT+r_(-.55,.55),d=RM+r_(.6,3.2);return[MX+Math.cos(a)*d,MZ+Math.sin(a)*d];},[.08,.22],5);
  /* a boca: dois esteios, lintel, a fresta de luz por cima, e a pedra de soleira gravada */
  {const c=Math.cos(ENT),s=Math.sin(ENT),ex=MX+c*(RM-.7),ez=MZ+s*(RM-.7),y=K.alt(MX+c*(RM+2.2),MZ+s*(RM+2.2))-.12,E=(u,yy,v,sx,sy,sz)=>m4(ex+c*v-s*u,y+yy,ez+s*v+c*u,PI/2-ENT,sx,sy,sz);
   for(const f of[-1,1])K.inst('es',bloco(520,.08,.04),pg,E(f*.72,.95,-.1,.5,1.9,.7),[.95,.95,.92]);K.inst('es',bloco(521,.08,.04),pg,E(0,2.05,-.1,2.1,.36,1.0),[1,1,1]);
   K.inst('es',bloco(522,.08,.04),pg,E(0,2.62,-.5,1.6,.3,.9),[.95,.95,.9]);for(const f of[-1,1])K.inst('es',bloco(523,.08,.04),pg,E(f*.62,2.4,-.5,.36,.4,.8),[.95,.95,.9]);K.poe(caixa(.9,.26,.05),esc,E(0,2.4,-.04,1,1,1));
   K.poe(caixa(.98,1.8,.05),esc,E(0,.9,-.08,1,1,1));
   const g=talha(3.0,1.1,.06,(q,w,h)=>{q.lineWidth=.05;/* a árvore deitada: o tronco ao longo da pedra, raízes de um lado e galhos do outro, e as marcas da conta do pastor */q.beginPath();q.moveTo(.5,h/2);q.lineTo(2.5,h/2);q.stroke();for(let k=0;k<5;k++){const a=-.9+k*.45;q.beginPath();q.moveTo(.5,h/2);q.quadraticCurveTo(.3,h/2+Math.sin(a)*.2,.08,h/2+Math.sin(a)*.42);q.stroke();q.beginPath();q.moveTo(2.5,h/2);q.lineTo(2.5+Math.cos(a)*.36,h/2+Math.sin(a)*.4);q.stroke();}for(let k=0;k<14;k++){q.fillRect(.7+k*.12,.08,.035,.16);}},110);
   K.poe(g,pg,E(0,.5,2.1,1,1,1));K.inst('es',bloco(524,.06,.03),pg,E(0,.42,1.85,3.1,.95,.5),[.95,.95,.92]);}
  /* ovelhas do pastor que conta, corvos */
  for(const[x,z,r]of[[16,18,.4],[19,22,1.8],[22,16,3],[-20,24,.9]])ovelha(K,la,pele,x,z,r,1,1);
  for(let i=0;i<4;i++)corvo(K,pt,r_(-30,30),r_(12,22),r_(-40,20),R()*6,1);
  pedras(K,pb,120,()=>{const a=R()*6.28,d=30+R()*60;return[Math.cos(a)*d,Math.sin(a)*d];},[.15,.9],7);
  await mataDe(K,'pinho',(x,z)=>(x<-30||x>30)&&hyp(x,z)>40,{n:60,r0:44,r1:150,h:[7,13]});
  capimDe(K,'seco',(x,z)=>{const m=monte(x,z);return(m>0?.9:.6)*ss(.3,.6,fbm(x*.1,z*.1,3)+.2);},{n:100000,r:62,h:.34});},
 vistas:{chegada:{de:[8,1.72,46],para:[0,2,0],fov:56,jog:[6,40,PI+.1]},filas:{de:[-17.5,1.6,22],para:[-14,1.2,-12],fov:58},boca:{de:[9.5,1.65,-17],para:[MX+Math.cos(ENT)*RM,1.4,MZ+Math.sin(ENT)*RM],fov:56},alto:{de:[30,16,30],para:[0,1,-12],fov:46}}};
