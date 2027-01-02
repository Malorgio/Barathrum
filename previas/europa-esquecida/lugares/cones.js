/* 39. Fazenda dos Cones: casas de pedra seca em cone, base caiada e telhado de lajes cinzentas em falsa cúpula com pináculo;
   muro de pedra entre as oliveiras, cisterna. Sem argamassa de propósito: tira-se a pedra-chave e a casa deixa de existir antes do fiscal chegar.
   Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente,nua}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,muroSeco,arvores}from'../kit2.js';
const CONES=[[0,0,2.6,1],[5.6,1.4,2.2,1],[2.6,5.6,2.0,1],[-4.8,2.2,2.3,1],[-1.6,-5.4,2.0,1],[10.5,-5,2.2,0]];/* x, z, raio, inteiro */
const OLIVAS=(()=>{semente(39);const L=[];for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const x=i*9.5+r_(-1.4,1.4),z=j*9.5+r_(-1.4,1.4);if(hyp(x,z)<18||R()<.36)continue;L.push([x,z,r_(3.6,5.2),i*11+j]);}return L;})();
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
export default{p:[5600,3120],quem:19,ondas:.6,sombra:[26,52],luz:{...LUZ.areia,sol:[-.55,.58,.60]},
 terra:(x,z,h)=>borda(x,z,h,38,50,(x,z,h)=>{const d=hyp(x,z);return mix(.2+(fbm(x*.07,z*.07,3)-.5)*.5,h*.4,ss(20,80,d))+.01*x;}),
 async monta(K){
  K.escPedra=1.6;const cal=await mat('reboco',{esc:1.0,cor:[1.22,1.19,1.12],sat:.5,escorre:.35,musgo:.03}),lz=await mat('rocha',{esc:.8,cor:[.66,.65,.62],sat:.2,liquen:.7,musgo:.1}),pd=await mat('rocha',{esc:1.0,cor:[.86,.80,.70],sat:.3,liquen:.5}),ps=await mat('pedra',{esc:1.0,cor:[1.0,.96,.88],sat:.35,liquen:.3}),
   md=await mat('madeira',{esc:1.2,tri:0,cor:[.5,.45,.40]}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7});
  await chaoDe(K,'areia',(x,z)=>[hyp(x,z)<11?.55:0,0,0,.30]);
  for(const[x,z,r,ok]of CONES){const y0=K.alt(x,z)-.2,hb=2.4,ab=x>0?-PI/2:PI/2;
   /* a base: pedra caiada em fiadas grossas, porta baixa */
   K.parede('cb'+x,ok?cal:pd,{y0:-.4,y1:hb,L:2*PI*r,hh:[.24,.42],ll:[.4,1.0],esp:.55,red:.14,tor:.05,tom:.08,sem:(x*3+z)|0,pula:(s,y,l,t)=>{let d=s/r-ab;d=Math.atan2(Math.sin(d),Math.cos(d))*r;return(ok&&Math.abs(d)<.45+l*.4&&y<1.75)||(!ok&&y>1.0+1.2*noise(s*.8,x));},de:(s,y)=>({p:[x+Math.cos(s/r)*r,y0+y,z+Math.sin(s/r)*r],ry:PI/2-s/r})});
   if(!ok){pedras(K,ps,90,()=>{const a=R()*6.28,d=r+R()*2.4;return[x+Math.cos(a)*d,z+Math.sin(a)*d];},[.15,.35],(x*7)|0);continue;}
   /* o cone: lajes em anel, cada fiada mais para dentro, inclinadas para fora para a chuva escorrer */
   const HC=r*1.65,rc=y=>Math.max(.12,(r+.05)*(1-(y-hb)/HC));K.parede('cc'+x,lz,{y0:hb,y1:hb+HC,L:y=>2*PI*rc(y),hh:[.10,.16],ll:[.3,.6],esp:.36,red:.08,tor:.05,tom:.14,sem:(x*5+z+3)|0,de:(s,y)=>({p:[x+Math.cos(s/rc(y))*(rc(y)-.06),y0+y,z+Math.sin(s/rc(y))*(rc(y)-.06)],ry:PI/2-s/rc(y),rx:-.65})});
   {const g=new THREE.CylinderGeometry(.05,r-.1,HC,24,1);g.translate(0,hb+HC/2,0);K.poe(g,lz,m4(x,y0,z));}
   /* o pináculo caiado e o sinal pintado na laje */
   {const g=new THREE.SphereGeometry(.22,12,8);K.poe(new THREE.CylinderGeometry(.18,.24,.5,12),cal,m4(x,y0+hb+HC-.05,z));K.poe(g,cal,m4(x,y0+hb+HC+.35,z));}
   K.poe(caixa(.9,1.7,.06),md,m4(x+Math.cos(ab)*(r+.02),y0+.85,z+Math.sin(ab)*(r+.02),PI/2-ab));}
  /* muros de pedra seca em quadras entre as oliveiras, e a cisterna com tampa */
  for(let i=-5;i<=5;i+=2){muroSeco(K,pd,[[-44,i*8+4],[-15,i*8+4]],.9,.6,{sem:i+20,cai:.15,esc:1.8});muroSeco(K,pd,[[15,i*8+4],[44,i*8+4]],.9,.6,{sem:i+40,cai:.15,esc:1.8});}
  {const x=-8,z=-6,y=K.alt(x,z);K.parede('cis',cal,{y0:-.2,y1:.8,L:2*PI*1.1,hh:[.2,.3],ll:[.3,.6],esp:.35,sem:12,de:(s,yy)=>({p:[x+Math.cos(s/1.1)*1.1,y+yy,z+Math.sin(s/1.1)*1.1],ry:PI/2-s/1.1})});K.poe(new THREE.CylinderGeometry(1.2,1.2,.12,16),lz,m4(x,y+.86,z));}
  /* oliveiras: tronco torto e copa de folha miúda cinza-verde, nos pontos dos galhos */
  const cc=await mat('casca',{esc:1.0,tri:0,cor:[.55,.50,.44],liquen:.6});const mfo=await mat('relva',{esc:.25,tri:0,cor:[1.5,1.6,1.3],sat:.45,lado:1}),gf=(()=>{/* folha de oliveira: estreita e pontuda nas duas pontas, quatro triângulos, dobrada de leve na nervura */
   const l=.10,w=.02,P=[0,-l/2,0, -w*.9,-l*.18,.002, w*.9,-l*.18,.002, -w*.75,l*.2,.002, w*.75,l*.2,.002, 0,l/2,.004],I=[0,2,1, 1,2,4, 1,4,3, 3,4,5];
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g;})();
  for(const[x,z,h,k]of OLIVAS){const g=nua(k+300,h,.25),y=K.alt(x,z)-.1;K.poe(g,cc,m4(x,y,z,0,1.25,1,1.25));const p=g.attributes.position,n=p.count;semente(k);for(let i=0;i<2400;i++){const q=Math.floor(R()*n);if(p.getY(q)<h*.35)continue;const t=r_(.55,1.0);K.inst('fo',gf,mfo,m4(x+p.getX(q)*1.25+r_(-.3,.3),y+p.getY(q)+r_(-.25,.25),z+p.getZ(q)*1.25+r_(-.3,.3),R()*6,1.15,1.15,1.15,r_(-1,1),r_(-1,1)),[.78*t,.84*t,.70*t]);}}
  pedras(K,ps,140,()=>{const a=R()*6.28,d=12+R()*40;return[Math.cos(a)*d,Math.sin(a)*d];},[.1,.4],7);
  for(let i=0;i<4;i++)corvo(K,pt,r_(-20,20),K.alt(0,0)+r_(14,20),r_(-16,16),R()*6,1);
  gente(K,[[2,7.6,-2.4,-1.2]]);
  capimDe(K,'areia',(x,z)=>{if(CONES.some(([cx,cz,r])=>hyp(x-cx,z-cz)<r+.4))return 0;return(hyp(x,z)<11?.25:.7)*(.35+.6*ss(.25,.6,fbm(x*.1,z*.1,3)));},{n:80000,r:64,h:.28});},
 vistas:{chegada:{de:[18,1.72,18],para:[0,2.6,0],fov:56,jog:[13.5,13.6,-2.4]},patio:{de:[-3.2,1.65,9.4],para:[1.8,2.6,0],fov:62},caido:{de:[16,1.65,-10],para:[10.5,.8,-5],fov:58,jog:[17.2,-6.2,-1.6]},folhas:{de:[-21.4,2.0,18.6],para:[-24,2.6,16],fov:40},oliveiras:{de:[-30,1.7,26],para:[-2,2,2],fov:54}}};
