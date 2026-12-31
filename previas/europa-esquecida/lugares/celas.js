/* 2. Celas da Ilhota: rochedo no mar com um terraço murado e seis celas em colmeia de pedra seca, sem argamassa. Três têm a porta murada
   por fora, com o dono dentro, a pedido dele. Uma cisterna de chuva, uma cruz de laje, a escada que o mar lambe. Eram sete; são três.
   Referência: Skellig Michael e os clocháns de Dingle. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,pedras,corvo,gente,muroSeco}from'../kit2.js';
const AG=0,ilha=(x,z)=>hyp(x*1.0,z*1.25)-34-8*(noise(Math.atan2(z,x)*1.6,3)-.5),TER=[2,-1],/* o terraço */
 CELAS=[[-5.5,-4.0,2.1,0,0],[0.2,-6.2,2.3,0,1],[5.8,-3.6,2.0,1,0],[7.0,2.6,1.9,1,0],[-6.8,2.4,1.9,1,0],[-1.8,4.2,1.6,0,0]];/* x, z, raio, murada, maior */
const degrau=(x,z)=>{const t=cl((x+40)/36),cx=-40+t*36,cz=-3+10*t*t-12*t;return[hyp(x-cx,z-cz),t];};
export default{p:[700,-4000],quem:7,ondas:.8,sombra:[28,56],luz:{...LUZ.pinho,sol:[-.60,.34,.70],forca:3.4,bruma:.0024},
 terra:(x,z,h)=>{const il=ilha(x,z),dt=hyp(x-TER[0],z-TER[1]);let y=-5+(fbm(x*.03,z*.03,3)-.5)*2;const top=13.5-ss(2,30,dt)*7+(fbm(x*.11,z*.11,4)-.5)*2.6*ss(10,13,dt);y=mix(top,y,ss(-14,7,il))+(fbm(x*.07,z*.07,3)-.5)*2.2*ss(-12,-2,il)*ss(6,-2,il);
  y=mix(8.4+(fbm(x*.3,z*.3,3)-.5)*.25,y,ss(10,13,dt));return y;},
 async monta(K){
  K.ag=AG;const pd=await mat('pedra',{esc:1.3,cor:[.50,.50,.48],sat:.25,liquen:.8,musgo:.25,escorre:.3,rel:1.2}),ro=await mat('rocha',{esc:1.0,cor:[.40,.40,.39],sat:.2,liquen:.55,musgo:.2,molha:.25}),
   pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7}),esc=await mat('lama',{esc:1,cor:[.04,.04,.04]}),ag2=await mat('lama',{esc:.6,cor:[.06,.07,.07]}),pn=await mat('pedra',{esc:.9,cor:[.68,.66,.62],sat:.2,liquen:.15,musgo:.02});
  await chaoDe(K,'pinho',(x,z)=>{const y=K.alt(x,z),dt=hyp(x-TER[0],z-TER[1]),[dd,t]=degrau(x,z);return[Math.max(ss(1.4,.6,dd)*(t>0&&t<1?1:0),ss(10.5,8,dt)*.5),ss(1.2,.1,y)*.8,0,.75-.4*ss(11,8,dt)];},{tons:{base:[.44,.42,.30],verde:[.40,.46,.30]}});
  K.agua(AG,{cor:[.025,.035,.040],op:.94,ond:.7});
  /* a cela em colmeia: fiadas que avançam para dentro até fechar; porta baixa com lintel, ou murada por fora */
  const colmeia=(x,z,r,mu,i)=>{const y0=K.alt(x,z)-.25,H=r*1.55,rc=y=>Math.max(.12,r*Math.sqrt(Math.max(0,1-(y/H)**1.6))),pa=Math.atan2(TER[1]-z,TER[0]-x),ab=(s,y,l,t)=>{let d=s/rc(y)-pa;d=Math.atan2(Math.sin(d),Math.cos(d))*rc(y);return Math.abs(d)<.36+l*.42&&y<1.05;};
   K.parede('cel',pd,{y0:-.3,y1:H,L:y=>2*PI*rc(y),hh:[.10,.22],ll:[.22,.6],esp:.6,red:.26,tor:.13,tom:.26,salto:.06,gira:.06,sem:i*7+3,pula:mu?undefined:ab,de:(s,y)=>{const q=rc(y),a=s/q,k=-(rc(y+.2)-q)/.2;return{p:[x+Math.cos(a)*q,y0+y,z+Math.sin(a)*q],ry:PI/2-a,rx:-Math.atan(k)*.85};}});
   {const g=new THREE.SphereGeometry(r-.35,20,10,0,2*PI,0,PI/2);g.scale(1,H/r*.95,1);K.poe(g,esc,m4(x,y0,z));}
   const ex=x+Math.cos(pa)*(r+.05),ez=z+Math.sin(pa)*(r+.05);K.inst('lin',bloco(301,.08,.03),pd,m4(ex,y0+1.12,ez,PI/2-pa,1.1,.22,.5),[1,1,1]);
   if(mu)K.parede('mur'+i,pn,{y0:0,y1:1.0,L:.9,hh:[.08,.15],ll:[.12,.28],esp:.4,red:.2,tor:.1,tom:.3,sem:i+40,de:(s,y)=>({p:[ex+Math.sin(pa)*(s-.45)+Math.cos(pa)*.14,y0+y,ez-Math.cos(pa)*(s-.45)+Math.sin(pa)*.06],ry:PI/2-pa})});
   else K.poe(caixa(.75,1.0,.05),esc,m4(ex-Math.cos(pa)*.2,y0+.5,ez-Math.sin(pa)*.2,PI/2-pa));};
  CELAS.forEach(([x,z,r,mu],i)=>colmeia(x+TER[0],z+TER[1],r,mu,i));
  /* o muro do terraço, que segura a terra sobre o abismo */
  {const P=[];for(let i=0;i<=24;i++){const a=i/24*2*PI;P.push([TER[0]+Math.cos(a)*11.2*(1+.06*Math.sin(a*3)),TER[1]+Math.sin(a)*10.4]);}muroSeco(K,pd,P.slice(0,21),1.1,.75,{sem:5});}
  /* a cisterna: tanque raso de lajes, água escura de chuva */
  {const cx=TER[0]+1.5,cz=TER[1]+.6,y=K.alt(cx,cz);K.parede('cis',pd,{y0:-.3,y1:.45,L:2*PI*1.1,hh:[.14,.2],ll:[.3,.5],esp:.35,sem:9,de:(s,yy)=>({p:[cx+Math.cos(s/1.1)*1.1,y+yy,cz+Math.sin(s/1.1)*1.1],ry:PI/2-s/1.1})});K.poe(new THREE.CircleGeometry(.95,24).rotateX(-PI/2),ag2,m4(cx,y+.25,cz));}
  /* a cruz de laje e as lápides sem nome */
  {const cx=TER[0]-2.5,cz=TER[1]-.5,y=K.alt(cx,cz)-.2;K.inst('cz',bloco(320,.06,.03),pd,m4(cx,y+.8,cz,.3,.32,1.6,.12),[1.05,1.05,1.0]);K.inst('cz',bloco(320,.06,.03),pd,m4(cx,y+1.25,cz,.3,.9,.26,.12),[1.05,1.05,1.0]);
   for(let i=0;i<4;i++)K.inst('lp',bloco(330+i,.08,.04),pd,m4(cx+1.2+i*.7,y+.25,cz+.6,.3+r_(-.1,.1),.3,.55,.08,r_(-.08,.08),r_(-.1,.1)),[.95,.95,.92]);}
  /* a escada: degraus de laje cravados na rocha, do cais ao terraço */
  for(let i=0;i<64;i++){const t=i/64,x=-40+t*36,z=-3+10*t*t-12*t;K.inst('dg',bloco(340+i%5,.08,.04),pd,m4(x,K.alt(x,z)-.08,z,Math.atan2(-(10*2*t-12),36)+PI/2,1.6,.2,.5),[.9,.9,.88]);}
  pedras(K,ro,900,()=>{const a=R()*6.28,d=12+R()*34,x=Math.cos(a)*d,z=Math.sin(a)*d*.8;return ilha(x,z)>4||degrau(x,z)[0]<1.6?0:[x,z];},[.4,2.4],11);
  for(let i=0;i<14;i++)corvo(K,pt,r_(-30,30),r_(14,30),r_(-30,30),R()*6,1);
  capimDe(K,'pinho',(x,z)=>{const dt=hyp(x-TER[0],z-TER[1]);if(CELAS.some(([cx,cz,r])=>hyp(x-cx-TER[0],z-cz-TER[1])<r+.3))return 0;return K.alt(x,z)>1.2?(dt<10.5?.6:.4)*ss(.35,.6,fbm(x*.12,z*.12,3)):0;},{n:40000,r:40,h:.24});},
 vistas:{chegada:{de:[-44,4.5,-10,1],para:[0,9,-2,1],fov:52},terraco:{de:[8.2,1.7,5.2],para:[-1.5,1.3,-4.5],fov:62},murada:{de:[4.6,1.65,.4],para:[9,.9,1.6],fov:52},longe:{de:[-80,18,60],para:[0,8,0,1],fov:40}}};
