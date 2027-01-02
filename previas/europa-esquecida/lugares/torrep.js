/* 1b. Torre Partida: a mesma torre redonda da estrada, quebrada a um terço; o corpo caído em linha no capim, o sino debaixo dele.
   Um foragido dorme no toco. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,torreRedonda,pedras,muroSeco,hera,sino,ninho,corvo,gente}from'../kit2.js';
/* no jogo o chão do lugar volta ao chão da ilha antes da beira do quadrado gravado */
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
const QUEDA=.62,CX=Math.cos(QUEDA),CZ=Math.sin(QUEDA);/* a torre caiu para o nordeste */
const linha=(x,z)=>{const u=x*CX+z*CZ,w=-x*CZ+z*CX;return[u,w];};
const monte=(x,z)=>{const[u,w]=linha(x,z);if(u<2||u>24)return 0;const e=1.9*(1-.25*ss(14,24,u));return Math.max(0,1-(w/e)**2)*(.75-.35*ss(6,24,u))*(1-ss(21,24,u));};
const caminho=(x,z)=>Math.abs(z-6.5*Math.sin(x*.045)-14)-1.0;
export default{p:[-5800,170],quem:2,ondas:1.2,sombra:[22,44],luz:{...LUZ.capim,sol:[-.70,.38,.56],cobre:.62},
 terra:(x,z,h)=>borda(x,z,h,18,30,(x,z,h)=>{const d=hyp(x,z);return h*ss(5,40,d)+.4*(1-ss(4,22,d))+monte(x,z)*1.2+(fbm(x*.18,z*.18,3)-.5)*.45*ss(3.4,8,d);}),
 async monta(K){
  const pd=await mat('pedra',{esc:1.7,cor:[.60,.61,.59],sat:.45,liquen:.75,musgo:.35,escorre:.42,rel:1.2}),arg=await mat('alven',{esc:2,cor:[.34,.33,.30],sat:.4,musgo:.3}),
   br=await mat('ferro',{esc:.5,cor:[.50,.60,.44],metal:.25,rug:.6,sat:.7}),gl=await mat('casca',{esc:.3,cor:[.30,.25,.20]}),pano=await mat('reboco',{esc:.6,cor:[.30,.24,.18],sat:.6,lado:1}),cin=await mat('lama',{esc:.6,cor:[.12,.11,.10]}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7});
  await chaoDe(K,'capim',(x,z)=>{const d=hyp(x,z);return[Math.max(ss(.6,-.5,caminho(x,z)),ss(4.6,3.0,d)*.8),0,ss(.15,.55,monte(x,z))*.8,.58];});
  /* o toco: quebrado entre 6 e 10 m, mais baixo do lado que caiu */
  const TOPO=a=>{const da=Math.abs(Math.atan2(Math.sin(a-QUEDA),Math.cos(a-QUEDA)));return 6.2+3.6*ss(.4,2.4,da)+1.4*(noise(a*2.6,3)-.5)+.9*(noise(a*9,7)-.5);};
  const PORTA=[QUEDA+PI*.92,4.5,1.7,.78],BRECHA=[QUEDA+PI*.55,0,1.55,1.1];
  const{y0,raio}=torreRedonda(K,pd,{r0:2.8,r1:2.3,h:10.8,topo:TOPO,vaos:[PORTA,BRECHA],sem:21});
  for(const[t0,tl,yb,yt]of[[PI/2-BRECHA[0]+.30,2*PI-.60,-.4,1.7],[0,2*PI,1.7,4.5],[PI/2-PORTA[0]+.22,2*PI-.44,4.5,6.25],[0,2*PI,6.25,10.4]]){const g=new THREE.CylinderGeometry(raio(9)-.42,raio(0)-.42,yt-yb,40,4,true,t0,tl);g.translate(0,(yb+yt)/2,0);const p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i));if(p.getY(i)>TOPO(a)-.6)p.setY(i,TOPO(a)-.6);}g.computeVertexNormals();arg.side=THREE.DoubleSide;K.poe(g,arg,m4(0,y0,0));}
  K.parede('tr',pd,{y0:-.7,y1:.3,L:2*PI*3.02,hh:[.3,.5],ll:[.6,1.2],esp:.6,red:.14,tor:.07,de:(s,y)=>({p:[Math.cos(s/3.02)*3.02,y+y0,Math.sin(s/3.02)*3.02],ry:PI/2-s/3.02}),pula:(s)=>{const a=s/3.02;return Math.abs(Math.atan2(Math.sin(a-BRECHA[0]),Math.cos(a-BRECHA[0])))<.32||noise(a*3,1)>.68;},sem:4});
  /* o corpo caído: lances inteiros de parede deitados, e o resto em pedra solta */
  /* lances caídos: meio cilindro deitado na linha da queda, a metade de baixo enterrada; cada pedra no seu lugar de fiada */
  {const d=V(CX,0,CZ),pe=V(-CZ,0,CX),up=V(0,1,0),G=[0,1,2,3,4,5].map(i=>bloco(i+50,.12,.055));let k=0;semente(33);
   for(const[u0,L,tw]of[[5.6,3.4,.10],[11.0,2.6,-.16],[16.4,2.2,.22]]){const r=2.5;for(let t=0;t<L;){const hh=r_(.26,.44);for(let s=0;s<PI*r;){const ll=r_(.4,.95),a=(s+ll/2)/r+tw;if(noise(t*2.1+u0,s*1.3)>.66||(a>PI*.92&&R()<.6)){s+=ll;continue;}
     const ca=Math.cos(a),sa=Math.sin(a),X=pe.clone().multiplyScalar(-sa).add(up.clone().multiplyScalar(ca)).normalize(),Z=pe.clone().multiplyScalar(ca).add(up.clone().multiplyScalar(sa)).normalize(),Y=d.clone().negate(),c=d.clone().multiplyScalar(u0+t+hh/2).add(Z.clone().multiplyScalar(r)),M=new THREE.Matrix4().makeBasis(X,Y,Z).setPosition(c.x,0,c.z);
     M.elements[13]=K.alt(c.x,c.z)-.9+c.y;M.multiply(m4(0,0,0,0,ll-.02,hh-.015,.48));const q=.83+R()*.3;K.inst('cai'+(k%6),G[k%6],pd,M,[q,q,q*.98]);k++;s+=ll;}t+=hh;}}}
  pedras(K,pd,620,()=>{const u=r_(1,25),w=r_(-1,1)*2.6*(1-.3*u/25),x=u*CX-w*CZ,z=u*CZ+w*CX;return R()<monte(x,z)+.08?[x,z]:0;},[.15,.75],17);
  pedras(K,pd,160,()=>{const a=R()*6.28,d=3.2+R()*R()*9;return[Math.cos(a)*d,Math.sin(a)*d];},[.1,.5],18);
  /* o sino: debaixo do último lance, só a boca de fora, verde de bronze */
  {const u=21.2,x=u*CX+.6*CZ,z=u*CZ-.6*CX;sino(K,br,m4(x,K.alt(x,z)-.18,z,QUEDA+.4,1,1,1,1.45,.25),1.05);pedras(K,pd,14,()=>{const a=R()*6.28,d=1.1+R()*1.2;return[x+Math.cos(a)*d,z+Math.sin(a)*d];},[.25,.7],19);}
  /* hera do lado da sombra, ninho no alto do toco */
  hera(K,14000,()=>{const a=QUEDA+PI+r_(-1.3,1.3),y=r_(0,TOPO(a)-.2);if(y>(1-Math.abs(Math.atan2(Math.sin(a-QUEDA-PI),Math.cos(a-QUEDA-PI)))/1.3)*TOPO(a)*1.05)return 0;const r=raio(y)+.24;return[Math.cos(a)*r,y0+y,Math.sin(a)*r,PI/2-a+PI/2];});
  {const a=QUEDA+PI,r=raio(9);ninho(K,gl,Math.cos(a)*r*.55,y0+TOPO(a)+.05,Math.sin(a)*r*.55,.85);}corvo(K,pt,1.6,y0+8.6,-1.0,2);for(let i=0;i<4;i++)corvo(K,pt,r_(-12,12),y0+r_(14,22),r_(-10,10),R()*6,1);
  /* dentro do toco: cinza de fogo e a manta do foragido */
  {const y=y0+.05,g=new THREE.PlaneGeometry(1.8,.9,14,8),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,(fbm(p.getX(i)*2,p.getY(i)*2,3)-.5)*.18+.04);g.rotateX(-PI/2);g.computeVertexNormals();K.poe(g,pano,m4(-.6,y+.05,.7,.4));K.poe(new THREE.CylinderGeometry(.42,.48,.05,16),cin,m4(.7,y+.03,-.4));pedras(K,pd,9,()=>{const a=R()*6.28;return[.7+Math.cos(a)*.55,-.4+Math.sin(a)*.55];},[.14,.2],22);for(let i=0;i<5;i++)K.poe(tora(.5,.025,6,2),gl,m4(.7+r_(-.2,.2),y+.08,-.4+r_(-.2,.2),R()*6,1,1,1,PI/2,0));}
  /* muro de campo que levou pedra da torre */
  muroSeco(K,pd,[[-34,-20],[-20,-27],[-4,-30],[12,-28]],1.0,.62,{sem:9});muroSeco(K,pd,[[24,-24],[34,-8],[38,10]],1.0,.62,{sem:10});
  pedras(K,pd,120,()=>{const a=R()*6.28,d=30+R()*60;return caminho(Math.cos(a)*d,Math.sin(a)*d)<1?0:[Math.cos(a)*d,Math.sin(a)*d];},[.12,.8],15);
  await mataDe(K,'capim',(x,z)=>caminho(x,z)>3,{n:14,r0:46,r1:130});
  gente(K,[]);
  const lv=(x,z)=>{const d=hyp(x,z);if(d<3.4)return 0;return(ss(-.1,1,caminho(x,z)))*(1-.7*ss(.1,.5,monte(x,z)))*(.4+.6*ss(.25,.6,fbm(x*.11,z*.11,3)));};
  capimDe(K,'capim',lv,{n:110000,r:66,h:.40,vara:.12});K.capim({n:22000,r:130,h:.50,sem:5,cores:[[.155,.18,.06],[.37,.32,.14]],onde:(x,z)=>hyp(x,z)>60?.8*ss(.2,.5,fbm(x*.09,z*.09,3)):0});},
 vistas:{chegada:{de:[-24,1.72,22],para:[0,4.2,0],fov:56,jog:[-18.5,17.5,2.3]},queda:{de:[-2.0,1.68,9.6],para:[13,0.2,9.3],fov:60,jog:[2.6,11.8,2.0]},sino:{de:[20.4,1.25,15.4],para:[17.5,-.1,11.8],fov:50},toco:{de:[-4.6,1.62,4.7],para:[.6,.6,-.5],fov:62},longe:{de:[-52,4.0,-46],para:[4,4,4],fov:40,jog:[-45.5,-40.5,.8]}}};
