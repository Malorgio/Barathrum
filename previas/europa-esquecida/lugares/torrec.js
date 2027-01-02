/* 1c. Torre dos Corvos: torre redonda de pedra escura num cabeço de gelo, gelo nas juntas, branco de ave escorrendo das janelas,
   ninhos em todas as aberturas e corvos por toda parte. A porta fica alta, com uma escada de mão coberta de gelo. Marco para o barco
   que perdeu a Boca. Forma própria do Barathrum: em vez do cone de pedra, uma coroa de madeira para os corvos pousarem. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,torreRedonda,pedras,corvo,ninho}from'../kit2.js';
import{escada,porta}from'../pecas.js';
const ALT=22.5,PORTA=[2.2,3.6,1.65,.74],caminho=(x,z)=>Math.abs(x+4.5*Math.sin(z*.06)-1.5)-1.0;
export default{p:[-682,-5380],quem:6,ondas:1.3,sombra:[26,50],luz:{...LUZ.gelo,sol:[-.55,.30,.72]},
 terra:(x,z,h)=>{const d=hyp(x,z);return h*ss(8,50,d)+2.2*(1-ss(4,30,d))+(fbm(x*.15,z*.15,3)-.5)*.7*ss(3.6,9,d)+(noise(x*.05,z*.05)-.5)*1.4*ss(14,40,d);},
 async monta(K){
  const pd=await mat('pedra',{esc:1.6,cor:[.36,.36,.37],sat:.25,liquen:.35,musgo:.05,neve:.5,escorre:.55,rel:1.2}),arg=await mat('alven',{esc:2,cor:[.20,.20,.21],sat:.3}),
   md=await mat('madeira',{esc:1.4,tri:0,cor:[.50,.46,.42],neve:.6}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.38,.34,.30]}),fe=await mat('ferro',{esc:.8,cor:[.45,.40,.36],metal:.4,rug:.7}),
   pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7}),gl=await mat('casca',{esc:.3,cor:[.30,.27,.23]}),esc=await mat('lama',{esc:1,cor:[.04,.04,.04]}),
   tbt=await mat('tabua',{esc:.6,tri:0,cor:[.40,.36,.32],sat:.4,neve:.7,lado:1}),ro=await mat('rocha',{esc:1.0,cor:[.42,.42,.44],sat:.2,liquen:.4,neve:.75});
  await chaoDe(K,'gelo',(x,z)=>{const d=hyp(x,z);return[Math.max(ss(.6,-.5,z>6?caminho(x,z):9),ss(4.4,3.0,d)*.6),0,0,.55+.25*ss(10,30,d)];});
  /* a torre: pedra escura em fiadas, janelas pequenas tortas, quatro janelas no alto para os quatro ventos */
  const vaos=[PORTA,[PORTA[0]+1.8,8.6,.8,.32],[PORTA[0]-1.4,12.8,.8,.32],[PORTA[0]+.4,16.8,.85,.34],...[0,1,2,3].map(i=>[i*PI/2+.5,19.8,1.25,.5])];
  const{y0,raio}=torreRedonda(K,pd,{r0:2.7,r1:2.2,h:ALT,vaos,sem:31});
  {const g=new THREE.CylinderGeometry(raio(ALT)-.4,raio(0)-.4,ALT,40,1,true);g.translate(0,ALT/2,0);arg.side=THREE.DoubleSide;K.poe(g,arg,m4(0,y0,0));}
  K.parede('tc',pd,{y0:-.7,y1:.3,L:2*PI*2.95,hh:[.3,.5],ll:[.6,1.2],esp:.6,red:.14,tor:.07,de:(s,y)=>({p:[Math.cos(s/2.95)*2.95,y+y0,Math.sin(s/2.95)*2.95],ry:PI/2-s/2.95}),sem:4});
  /* cornija */
  const r1=raio(ALT),HC=3.6,rc=y=>Math.max(.10,(r1+.1)*(1-(y-ALT-.2)/HC));
  K.parede('tc',pd,{y0:ALT,y1:ALT+.22,L:2*PI*(r1+.15),hh:[.2,.24],ll:[.5,.9],esp:.6,de:(s,y)=>({p:[Math.cos(s/(r1+.15))*(r1+.12),y+y0,Math.sin(s/(r1+.15))*(r1+.12)],ry:PI/2-s/(r1+.15)}),sem:6});
  /* no lugar do cone, a coroa dos corvos: oito esteios, telhado baixo de tábua e as varas de pouso que saem para os quatro ventos */
  {const yc=y0+ALT+.22,rr=r1-.25;for(let k=0;k<8;k++){const a=k*PI/4+.2;K.poe(tora(1.9,.09,7,3),vi,m4(Math.cos(a)*rr,yc+.95,Math.sin(a)*rr));}
   const g=new THREE.ConeGeometry(r1+.9,1.9,16,1,true);K.poe(g,tbt,m4(0,yc+1.9+.9,0));for(let k=0;k<12;k++){const a=k*PI/6,l=r_(1.4,2.4);K.poe(tora(l,.05,5,2),vi,m4(Math.cos(a)*(rr+l/2-.3),yc+1.5+(k%2)*.35,Math.sin(a)*(rr+l/2-.3),-a,1,1,1,0,PI/2));}}

  /* janelas: fundo escuro, ombreiras, ninho, e o branco das aves escorrendo da soleira */
  const cag=K.gCag||(K.gCag=new THREE.PlaneGeometry(1,1,1,4).translate(0,-.5,0)),mb=new THREE.MeshStandardMaterial({color:0xe8e6de,roughness:.8,side:THREE.DoubleSide});semente(7);
  for(const[a,yv,h,w]of vaos){const r=raio(yv+h/2),em=(d,y,s=0)=>m4(Math.cos(a)*d-Math.sin(a)*s,y+y0,Math.sin(a)*d+Math.cos(a)*s,PI/2-a);K.poe(caixa(w+.1,h+.1,.05),esc,em(r,yv+h/2));
   for(const s of[-1,1])for(let k=0,y=yv;y<yv+h-.02;k++){const t=Math.min(yv+h-y,.34+R()*.14);K.inst('tc'+(k%6),bloco(70+k,.10,.03),pd,em(r+.02,y+t/2,s*(w/2+.13+(k%2)*.06)).multiply(m4(0,0,0,0,.30+(k%2)*.14,t-.015,.44)),[.9,.9,.9]);y+=t;}
   K.inst('tc1',bloco(80,.10,.03),pd,em(r+.07,yv+h+.17).multiply(m4(0,0,0,0,w+.72,.34,.56)),[1,1,1]);K.inst('tc2',bloco(81,.10,.03),pd,em(r+.09,yv-.12).multiply(m4(0,0,0,0,w+.5,.24,.62)),[1.05,1.05,1.05]);
   if(yv>5){ninho(K,gl,Math.cos(a)*(r-.15),y0+yv+.02,Math.sin(a)*(r-.15),.42);for(let i=0;i<14;i++){const s=r_(-w*.7,w*.7),l=r_(.6,2.6)*(1-Math.abs(s)/w*.6);K.inst('cag',cag,mb,em(r+.12+R()*.02,yv-.22,s).multiply(m4(0,0,0,0,r_(.04,.12),l,1)),[1,1,1]);}}}
  /* porta alta, escada de mão com gelo, e a corda partida do vigia */
  {const a=PORTA[0],r=raio(4.4),nx=Math.cos(a),nz=Math.sin(a);porta(K,vi,fe,nx*(r+.07),y0+PORTA[1],nz*(r+.07),PI/2-a,PORTA[3],PORTA[2]);
   const ex=nx*(r+1.6),ez=nz*(r+1.6);escada(K,md,[ex,K.alt(ex,ez)-.05,ez],[nx*(r+.4),y0+PORTA[1]+.5,nz*(r+.4)]);}
  /* rocha que fura a neve, e as pedras do muro velho que alguém levou */
  pedras(K,ro,260,()=>{const a=R()*6.28,d=4+R()*R()*40;return caminho(Math.cos(a)*d,Math.sin(a)*d)<.6?0:[Math.cos(a)*d,Math.sin(a)*d];},[.2,1.4],11);
  pedras(K,pd,70,()=>{const a=R()*6.28,d=3.2+R()*5;return[Math.cos(a)*d,Math.sin(a)*d];},[.12,.45],12);
  /* os corvos: no cone, nas soleiras e no ar */
  for(let i=0;i<12;i++){const a=i*PI/6,l=1.6;corvo(K,pt,Math.cos(a)*(r1+.9),y0+ALT+1.62+(i%2)*.35,Math.sin(a)*(r1+.9),-a+PI/2);}
  for(const[a,yv]of vaos.slice(1).map(v=>[v[0],v[1]]))corvo(K,pt,Math.cos(a)*(raio(yv)+.3),y0+yv,Math.sin(a)*(raio(yv)+.3),PI/2-a+PI);
  for(let i=0;i<5;i++){const a=R()*6.28,d=3+R()*9;corvo(K,pt,Math.cos(a)*d,K.alt(Math.cos(a)*d,Math.sin(a)*d),Math.sin(a)*d,R()*6);}
  for(let i=0;i<22;i++)corvo(K,pt,r_(-26,26),y0+r_(18,40),r_(-26,26),R()*6,1);
  await mataDe(K,'gelo',(x,z)=>hyp(x,z)>30&&caminho(x,z)>3,{n:40,r0:40,r1:150,h:[5,10]});
  capimDe(K,'gelo',(x,z)=>{const d=hyp(x,z);if(d<3.3)return 0;return .55*ss(-.1,1,caminho(x,z))*ss(.45,.7,fbm(x*.12,z*.12,3));},{n:30000,r:60,h:.22});},
 vistas:{chegada:{de:[-6,1.72,34],para:[0,10,0],fov:56,jog:[-3.5,27,PI+.1]},porta:{de:[-6.2,1.65,8.6],para:[-1.2,4.4,1.7],fov:56},alto:{de:[1.5,1.6,5.2],para:[0,21,0],fov:64},longe:{de:[48,8,-40],para:[0,9,0],fov:42}}};
