/* 2. Celas da Ilhota: um cabeço de pedra na beira do mar, com terraço murado e seis celas em colmeia de pedra seca, sem argamassa.
   Três têm a porta murada por fora, com o dono dentro, a pedido dele. Na borda do terraço, a parede dos nomes: lajes riscadas com os
   nomes dos afogados, uma linha por barco. Cisterna de chuva, cruz de laje. Eram sete; são três. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,pedras,corvo,gente,muroSeco}from'../kit2.js';
import{talha}from'../pecas.js';
const TER=[2,-1],/* o terraço */
 CELAS=[[-5.5,-4.0,2.1,0,0],[0.2,-6.2,2.3,0,1],[5.8,-3.6,2.0,1,0],[7.0,2.6,1.9,1,0],[-6.8,2.4,1.9,1,0],[-1.8,4.2,1.6,0,0]];/* x, z, raio, murada, maior */
const degrau=(x,z)=>{const t=cl((x+26)/16),cx=-26+t*16,cz=-3+2*t;return[hyp(x-cx,z-cz),t];};
export default{p:[700,-4000],quem:7,ondas:.8,sombra:[28,56],luz:{...LUZ.pinho,sol:[-.60,.34,.70],forca:3.4,bruma:.0024},
 terra:(x,z,h)=>{const dt=hyp(x-TER[0],z-TER[1]);return h*ss(6,30,dt)+2.6*(1-ss(10.5,24,dt))+(fbm(x*.11,z*.11,4)-.5)*1.2*ss(11,14,dt)*(1-ss(24,34,dt))+(fbm(x*.3,z*.3,3)-.5)*.12;},
 async monta(K){
  const pd=await mat('pedra',{esc:1.3,cor:[.50,.50,.48],sat:.25,liquen:.8,musgo:.25,escorre:.3,rel:1.2}),ro=await mat('rocha',{esc:1.0,cor:[.40,.40,.39],sat:.2,liquen:.55,musgo:.2,molha:.25}),
   pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7}),esc=await mat('lama',{esc:1,cor:[.04,.04,.04]}),ag2=await mat('lama',{esc:.6,cor:[.06,.07,.07]}),pn=await mat('pedra',{esc:.9,cor:[.68,.66,.62],sat:.2,liquen:.15,musgo:.02});
  await chaoDe(K,'pinho',(x,z)=>{const y=K.alt(x,z),dt=hyp(x-TER[0],z-TER[1]),[dd,t]=degrau(x,z);return[Math.max(ss(1.4,.6,dd)*(t>0&&t<1?1:0),ss(10.5,8,dt)*.5),0,ss(11,16,dt)*(1-ss(24,30,dt))*.7,.75-.4*ss(11,8,dt)];},{tons:{base:[.44,.42,.30],verde:[.40,.46,.30]}});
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
  for(let i=0;i<30;i++){const t=i/30,x=-26+t*16,z=-3+2*t;K.inst('dg',bloco(340+i%5,.08,.04),pd,m4(x,K.alt(x,z)-.08,z,Math.atan2(2,16)+PI/2,1.6,.2,.5),[.9,.9,.88]);}
  pedras(K,ro,320,()=>{const a=R()*6.28,d=12+R()*16,x=TER[0]+Math.cos(a)*d,z=TER[1]+Math.sin(a)*d;return degrau(x,z)[0]<1.6?0:[x,z];},[.3,1.6],11);
  /* a parede dos nomes: lajes em pé na borda do terraço, cada uma riscada com linhas de nomes */
  for(let k=0;k<7;k++){const a=-.9+k*.17,x=TER[0]+Math.cos(a)*9.6,z=TER[1]+Math.sin(a)*9.6,ry=PI/2-a+PI,y=K.alt(x,z)-.25;K.inst('pn',bloco(360+k%4,.06,.03),pd,m4(x,y+.6,z,ry,.9,1.25,.18),[1,1,.98]);K.poe(talha(.78,.95,.012,(q,w,hh)=>{q.lineWidth=.012;for(let i=0;i<9;i++){q.beginPath();q.moveTo(.06,.08+i*.095);q.lineTo(.06+r_(.35,.66),.08+i*.095);q.stroke();}},110),pd,m4(x,y+.66,z,ry).multiply(m4(0,0,.095,0)));}
  for(let i=0;i<14;i++)corvo(K,pt,r_(-30,30),r_(14,30),r_(-30,30),R()*6,1);
  capimDe(K,'pinho',(x,z)=>{const dt=hyp(x-TER[0],z-TER[1]);if(CELAS.some(([cx,cz,r])=>hyp(x-cx-TER[0],z-cz-TER[1])<r+.3))return 0;return K.alt(x,z)>1.2?(dt<10.5?.6:.4)*ss(.35,.6,fbm(x*.12,z*.12,3)):0;},{n:40000,r:40,h:.24});},
 vistas:{chegada:{de:[-32,1.72,-8],para:[0,3.4,-2],fov:52,jog:[-27,-5.6,1.4]},terraco:{de:[8.2,1.7,5.2],para:[-1.5,1.3,-4.5],fov:62},murada:{de:[4.6,1.65,.4],para:[9,.9,1.6],fov:52},longe:{de:[-50,12,42],para:[0,2,0],fov:40}}};
