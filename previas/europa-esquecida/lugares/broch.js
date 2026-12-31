/* 8. Torre Sem Porta: torre de pedra seca em parede dupla, larga embaixo, cintura fina e boca alargada, perto do mar entre pinheiros.
   A única entrada tem meio metro de altura. O alto caiu e mostra as duas paredes e a escada entre elas. Fora, varal de peixe e fogo de
   defumar: quem está no inverno é a família de Hrafnvik; no resto do ano, a loba. Referência: broch de Mousa (Shetland). */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente}from'../kit2.js';
import{fumaca}from'../pecas.js';
const AG=-5.2,H=13.4,raio=y=>7.4-2.6*(y/H)+1.5*(y/H)**2.6,TOPO=a=>H-4.6*ss(.3,1.4,Math.abs(Math.atan2(Math.sin(a-.6),Math.cos(a-.6))))+.7*(noise(a*3,2)-.5)-1.0*(noise(a*7,5)>.62?1:0),ENT=-1.9;/* a entrada olha para o sul-oeste */
const mar=(x,z)=>z+40+9*(fbm(x*.03,3,3)-.5)+6*Math.sin(x*.025);
export default{p:[2370,-4000],quem:9,ondas:.9,sombra:[28,56],luz:{...LUZ.pinho,sol:[-.58,.36,.72],forca:3.4,bruma:.0022},
 terra:(x,z,h)=>{const m=mar(x,z),d=hyp(x,z);let y=.4*(1-ss(8,24,d))+(fbm(x*.12,z*.12,3)-.5)*.6*ss(7.6,12,d)+h*.25*ss(30,90,d);return mix(AG-2.2+(fbm(x*.08,z*.08,3)-.5)*1.4,y,ss(-4,8,m))+(noise(x*.2,z*.2)-.5)*.5*ss(10,0,Math.abs(m-2));},
 async monta(K){
  K.ag=AG;K.costa=(x,z)=>mar(x,z)*2;const pd=await mat('pedra',{esc:1.3,cor:[.52,.50,.46],sat:.3,liquen:.85,musgo:.35,escorre:.35,rel:1.25}),ro=await mat('rocha',{esc:1.0,cor:[.42,.41,.39],sat:.2,liquen:.5,musgo:.3,molha:.3}),
   esc=await mat('lama',{esc:1,cor:[.035,.03,.03]}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.40,.36,.32],sat:.5}),cs=await mat('casca',{esc:.5,cor:[.42,.36,.30]}),pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7}),
   pe=await mat('reboco',{esc:.3,cor:[.55,.48,.36],sat:.6,lado:1}),cin=await mat('lama',{esc:.6,cor:[.10,.09,.08]});
  await chaoDe(K,'pinho',(x,z)=>{const d=hyp(x,z),y=K.alt(x,z),pa=hyp(x+11,z+9.5)-3;return[Math.max(ss(9.2,7.6,d)*.8,ss(.8,-.6,pa)*.7,ss(1.2,.4,Math.abs(x-6+z*.25)-.0)*ss(-6,-14,z)*.6),ss(AG+1.2,AG+.2,y),0,.62+.3*ss(AG+2,AG+.4,y)];});
  K.agua(AG,{cor:[.022,.032,.036],op:.94,ond:.75});
  const y0=K.alt(0,0)-.3,ab=(s,y,l,t)=>{let d=s/raio(y)-ENT;d=Math.atan2(Math.sin(d),Math.cos(d))*raio(y);return Math.abs(d)<.48+l*.42&&y<.62;};
  /* parede de fora: pedra lisa de mar, sem argamassa; topo quebrado */
  K.parede('br',pd,{y0:-.5,y1:H,L:y=>2*PI*raio(y),hh:[.12,.26],ll:[.3,.85],esp:.55,junta:.02,red:.16,tor:.07,tom:.2,salto:.035,gira:.03,sem:11,de:(s,y)=>{const r=raio(y),a=s/r,k=(raio(y+.2)-r)/.2;return{p:[Math.cos(a)*r,y0+y,Math.sin(a)*r],ry:PI/2-a,rx:Math.atan(k)};},pula:(s,y,l,t)=>ab(s,y,l,t)||y+t*.3>TOPO(s/raio(y))});
  /* parede de dentro, 2,6 m para dentro, e o vão escuro entre as duas, com as lajes das galerias */
  const ri=y=>raio(y)-2.6,TI=a=>TOPO(a)-.6+.5*(noise(a*4,9)-.5);
  K.parede('bi',pd,{y0:-.5,y1:H,L:y=>2*PI*ri(y),hh:[.12,.26],ll:[.3,.8],esp:.5,red:.16,tor:.07,tom:.2,sem:12,de:(s,y)=>{const r=ri(y),a=s/r;return{p:[Math.cos(a)*r,y0+y,Math.sin(a)*r],ry:PI/2-a+PI};},pula:(s,y,l,t)=>y+t*.3>TI(s/ri(y))});
  {const g=new THREE.CylinderGeometry(raio(H)-.5,raio(0)-.55,H,48,8,true),p=g.attributes.position;g.translate(0,H/2,0);for(let i=0;i<p.count;i++){const yy=p.getY(i),a=Math.atan2(p.getZ(i),p.getX(i)),r=raio(yy)-.55;p.setX(i,Math.cos(a)*r);p.setZ(i,Math.sin(a)*r);if(yy>TOPO(a)-.4)p.setY(i,TOPO(a)-.4);}g.computeVertexNormals();esc.side=THREE.DoubleSide;K.poe(g,esc,m4(0,y0,0));}
  {const g=new THREE.CylinderGeometry(ri(H)+.45,ri(0)+.45,H,48,8,true),p=g.attributes.position;g.translate(0,H/2,0);for(let i=0;i<p.count;i++){const yy=p.getY(i),a=Math.atan2(p.getZ(i),p.getX(i)),r=ri(yy)+.45;p.setX(i,Math.cos(a)*r);p.setZ(i,Math.sin(a)*r);if(yy>TI(a)-.3)p.setY(i,TI(a)-.3);}g.computeVertexNormals();K.poe(g,esc,m4(0,y0,0));}
  semente(5);for(const yg of[3.4,6.2,8.9])for(let i=0;i<44;i++){const a=i/44*2*PI,rm=(raio(yg)+ri(yg))/2;if(yg>TOPO(a)-.3||yg>TI(a)-.2)continue;K.inst('gl',bloco(450+i%6,.06,.03),pd,m4(Math.cos(a)*rm,y0+yg,Math.sin(a)*rm,PI/2-a,.62,.14,2.5),[.85,.85,.82]);}
  /* a escada entre as paredes, à vista onde o alto caiu */
  for(let i=0;i<20;i++){const a=.6-.9+i*.09,yy=6.4+i*.24,rm=(raio(yy)+ri(yy))/2;if(yy>TOPO(a)-.2)break;K.inst('eg',bloco(470+i%4,.06,.03),pd,m4(Math.cos(a)*rm,y0+yy,Math.sin(a)*rm,PI/2-a,.32,.16,1.6),[.9,.9,.88]);}
  /* chão de dentro: lajes e a lareira de pedra no meio */
  {const g=new THREE.CircleGeometry(ri(0)+.1,40).rotateX(-PI/2);K.poe(g,cin,m4(0,y0+.32,0));K.parede('lr',pd,{y0:0,y1:.3,L:2*PI*.8,hh:[.12,.16],ll:[.25,.4],esp:.25,sem:13,de:(s,y)=>({p:[Math.cos(s/.8)*.8,y0+.3+y,Math.sin(s/.8)*.8],ry:PI/2-s/.8})});}
  /* a entrada de meio metro: lintel grande, ombreiras, escuro */
  {const r=raio(.3)+.02,ex=Math.cos(ENT)*r,ez=Math.sin(ENT)*r;K.poe(caixa(.95,.62,.05),esc,m4(ex,y0+.31,ez,PI/2-ENT));K.inst('lt',bloco(480,.06,.03),pd,m4(ex+Math.cos(ENT)*.05,y0+.78,ez+Math.sin(ENT)*.05,PI/2-ENT,1.7,.32,.7),[1.05,1.05,1.0]);}
  /* fora: varal de peixe, fogo de defumar, lenha */
  {const cx=-11,cz=-9.5,ry=.5,y=K.alt(cx,cz)-.1,c=Math.cos(ry),s=Math.sin(ry);for(const f of[-1,1]){const px=cx+f*2.2*c,pz=cz-f*2.2*s;K.poe(tora(2.4,.06,6,3),vi,m4(px+.5*s,y+1.1,pz+.5*c,0,1,1,1,.42,0));K.poe(tora(2.4,.06,6,3),vi,m4(px-.5*s,y+1.1,pz-.5*c,0,1,1,1,-.42,0));}
   K.poe(tora(4.8,.05,6,3),vi,m4(cx,y+2.12,cz,ry,1,1,1,0,PI/2));for(let i=0;i<16;i++){const u=-2+i*.27,g=new THREE.SphereGeometry(1,8,6);g.scale(.07,.28,.025);K.poe(g,pe,m4(cx+u*c,y+1.78,cz-u*s,ry+r_(-.2,.2)));}
   const fx=cx+1.2*s+.5,fz=cz+1.2*c;K.parede('fg',ro,{y0:0,y1:.28,L:2*PI*.55,hh:[.14,.2],ll:[.2,.35],esp:.25,sem:14,de:(q,yy)=>({p:[fx+Math.cos(q/.55)*.55,K.alt(fx,fz)-.05+yy,fz+Math.sin(q/.55)*.55],ry:PI/2-q/.55})});fumaca(K,[fx,K.alt(fx,fz)+.3,fz],7,1.1,.6,22);
   for(let i=0;i<30;i++){const a=(i%10)*.3,b=Math.floor(i/10)*.28;K.poe(tora(1.0,.12,7,2),cs,m4(4.6+a*.2,K.alt(4.6,-6.4)+.12+b,-6.4+a,1.2,1,1,1,PI/2,0));}}
  pedras(K,ro,380,()=>{const a=R()*6.28,d=10+R()*50,x=Math.cos(a)*d,z=Math.sin(a)*d,m=mar(x,z);return m>10&&R()>.3?0:[x,z];},[.3,1.6],15);
  pedras(K,pd,140,()=>{const a=.6+r_(-1.2,1.2),d=raio(0)+.6+R()*R()*5;return[Math.cos(a)*d,Math.sin(a)*d];},[.12,.5],16);
  await mataDe(K,'pinho',(x,z)=>mar(x,z)>14&&hyp(x,z)>26,{n:90,r0:28,r1:150});
  for(let i=0;i<6;i++)corvo(K,pt,r_(-24,24),y0+r_(16,28),r_(-24,24),R()*6,1);
  capimDe(K,'pinho',(x,z)=>{const d=hyp(x,z);if(d<8.4)return 0;return mar(x,z)<1.5?0:.6*ss(.3,.6,fbm(x*.11,z*.11,3));},{n:60000,r:58,h:.30});},
 vistas:{chegada:{de:[-20,1.72,-14],para:[0,5,0],fov:56,jog:[-15.5,-12.2,.8]},entrada:{de:[-5.2,1.1,-8.5],para:[-2.4,.6,-6.9],fov:52},alto:{de:[9.5,19,7,1],para:[0,8,0,1],fov:56},mar:{de:[-8,1.65,-31],para:[0,6,0],fov:50}}};
