/* 4b. Ilha dos Banidos: ilha feita de pedra, turfa e estaca no meio de um poço do brejo; uma casa redonda, paliçada baixa, sacos
   de contrabando debaixo de couro. A passarela tem um vão de propósito e uma tábua solta. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,casaRedonda,pali,pedras,corvo,gente,meda}from'../kit2.js';
/* no jogo o chão do lugar volta ao chão da ilha antes da beira do quadrado gravado */
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
const RI=7.5,RP=38,AG=0,/* água no zero do lugar */PX=-44,/* a passarela sai da margem oeste */VAO=[-12.2,-10.9];
const ilha=(x,z)=>hyp(x*1.0,z*1.12)-RI-1.2*(noise(Math.atan2(z,x)*2,4)-.5);
const poco=(x,z)=>hyp(x*.92,z*1.18)-RP-6*(fbm(x*.04,z*.04,3)-.5);
export default{p:[-3056,2180],quem:4,ondas:.6,sombra:[24,46],luz:{...LUZ.brejo,sol:[-.62,.36,-.55]},
 terra:(x,z,h)=>borda(x,z,h,30,42,(x,z,h)=>{const pc=poco(x,z),il=ilha(x,z);let y=mix(.55,h*.35+.55,ss(6,90,pc));y=mix(-1.7+(fbm(x*.2,z*.2,3)-.5)*.5,y,ss(-6,2,pc));y=mix(.65+(fbm(x*.5,z*.5,3)-.5)*.18,y,ss(-.4,1.6,il));return y+(fbm(x*.13,z*.13,3)-.5)*.3*ss(0,8,pc);}),
 async monta(K){
  K.ag=AG;const pd=await mat('rocha',{esc:1.0,cor:[.50,.50,.47],sat:.25,liquen:.5,musgo:.6,molha:.4}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.42,.37,.32],sat:.5,musgo:.4,molha:.3}),tb=await mat('tabua',{esc:1.1,tri:0,cor:[.62,.56,.48],sat:.4,musgo:.3}),
   br=await mat('reboco',{esc:.6,cor:[.42,.36,.28],sat:.7,escorre:.6,musgo:.3}),co=await mat('junco',{esc:.8,cor:[.44,.40,.33],musgo:.75,sat:.6}),cf=await mat('junco',{esc:.2,cor:[.55,.47,.34]}),tu=await mat('lama',{esc:.7,cor:[.30,.22,.15]}),
   cou=await mat('reboco',{esc:.5,cor:[.36,.25,.16],sat:.8,lado:1}),sac=await mat('palha',{esc:.3,cor:[.66,.58,.44],sat:.5}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7});
  await chaoDe(K,'brejo',(x,z)=>{const y=K.alt(x,z);return[ss(1.4,.4,Math.abs(z+.3))*ss(-2,0,ilha(x,z))*.5,ss(AG+.5,AG+.05,y)*.9,0,.4+.3*ss(AG+.3,AG+1.4,y)];});
  K.agua(AG,{cor:[.030,.026,.018],op:.95,ond:.25});
  /* a borda da ilha: estacas cravadas na lama, pedra e turfa empilhadas por dentro */
  const borda=[...Array(97)].map((_,i)=>{const a=i/96*2*PI;let r=RI;for(let k=0;k<30;k++){if(ilha(Math.cos(a)*r,Math.sin(a)*r)>0)break;r+=.1;}return[Math.cos(a)*(r-.2),Math.sin(a)*(r-.2)];});
  pali(K,vi,borda,1.4,.20,{sem:3,y:(x,z)=>AG-.8,falha:.03});
  pali(K,vi,borda.filter((p,i)=>Math.abs(Math.atan2(p[1],p[0])-PI)>.35&&i%1===0).map(([x,z])=>[x*.86,z*.86]),2.1,.3,{sem:4,falha:.25,ponta:1});
  pedras(K,pd,260,()=>{const a=R()*6.28,q=borda[Math.round(a/(2*PI)*96)];return[q[0]*r_(.88,1.02),q[1]*r_(.88,1.02)];},[.2,.6],5);
  for(let i=0;i<40;i++){const a=R()*6.28,q=borda[Math.round(a/(2*PI)*96)],x=q[0]*.9,z=q[1]*.9,s=r_(.5,.8);K.poe(caixa(.5*s,.22,.34*s,1,.05),tu,m4(x,K.alt(x,z)+.08+(i%3)*.2,z,a+r_(-.3,.3)));}
  /* a casa e o fogo */
  await casaRedonda(K,{br,vi,co,cf},{x:.8,z:1.2,r:3.3,h:1.7,cone:3.3,porta:-PI/2-.2,sem:7});
  /* sacos de contrabando debaixo de couro, junto da paliçada do lado da água funda */
  for(let i=0;i<7;i++){const x=3.8+r_(-.6,.6),z=-3.6+r_(-.6,.6),g=new THREE.SphereGeometry(.34,10,8);g.scale(1,.75,1.25);K.poe(g,sac,m4(x,K.alt(x,z)+.22+(i>4?.35:0),z,R()*3));}
  {const g=new THREE.PlaneGeometry(2.6,2.0,14,12),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i);p.setZ(i,.75*Math.exp(-(X*X+Y*Y)/1.1)+(noise(X*3,Y*3)-.5)*.06-.1);}g.rotateX(-PI/2);g.computeVertexNormals();K.poe(g,cou,m4(3.8,K.alt(3.8,-3.6)+.05,-3.6,.5));}
  /* a passarela: estacas aos pares e tábua atravessada, com o vão perto da ilha e uma tábua que gira */
  {const x0=PX,x1=-RI+.4;for(let x=x0;x<x1;x+=1.2){const zc=.3*Math.sin(x*.12),y=AG+.42;for(const s of[-1,1])K.poe(tora(2.4,.07,7,3,.02),vi,m4(x,AG-.6,zc+s*.55,0,1,1,1,r_(-.06,.06),r_(-.06,.06)));if(x>VAO[0]&&x<VAO[1])continue;for(const s of[-1,1])K.poe(tora(1.26,.06,7,3,.02),vi,m4(x+.6,y-.08,zc+s*.55,0,1,1,1,0,PI/2));
    for(let k=0;k<4;k++){const xx=x+.15+k*.3;if(xx>VAO[0]-.2&&xx<VAO[1]+.2)continue;const solta=Math.abs(xx-(VAO[0]-1.35))<.16,t=r_(.75,1.15);K.poe(caixa(.27,.05,1.4,1,.02),tb,m4(xx,y+(solta?.05:0),zc+(solta?.18:0),solta?.35:r_(-.04,.04),1,1,1,solta?.12:0,0),[t,t,t]);}}}
  /* barco de tronco amarrado à ilha */
  {const g=new THREE.CylinderGeometry(.42,.42,4.6,14,6,true,0,PI);g.rotateZ(PI/2);g.rotateX(PI);g.scale(1,.8,1.2);K.poe(g,vi,m4(-6.2,AG+.12,4.8,.9));}
  meda(K,co,vi,-2.4,-3.6,1.0,1.6);
  corvo(K,pt,-3.5,K.alt(-3.5,3)+2.3,3,1);for(let i=0;i<3;i++)corvo(K,pt,r_(-20,20),r_(10,16),r_(-14,14),R()*6,1);
  pedras(K,pd,60,()=>{const a=R()*6.28,d=RP+5+R()*30;return[Math.cos(a)*d,Math.sin(a)*d];},[.15,.6],7);
  await mataDe(K,'brejo',(x,z)=>poco(x,z)>4,{n:30,r0:46,r1:150});
  gente(K,[]);
  const naIlha=(x,z)=>ilha(x,z)<-.6&&hyp(x-.8,z-1.2)>3.6&&hyp(x-3.8,z+3.6)>1.5&&hyp(x+2.4,z+3.6)>1.1;
  capimDe(K,'brejo',(x,z)=>{const y=K.alt(x,z);return naIlha(x,z)?.6:y>AG+.25&&ilha(x,z)>.5?.8*(.4+.6*ss(.3,.6,fbm(x*.12,z*.12,3))):0;},{n:90000,r:70,h:.32});
  /* junco alto na beira da água */
  K.capim({n:30000,r:80,h:1.35,sem:9,fl:8,larg:.010,onde:(x,z)=>{const y=K.alt(x,z);if(Math.abs(z)<1.6&&x<-RI&&x>PX-2)return 0;return ss(AG-.6,AG-.1,y)*ss(AG+.6,AG+.1,y)*(.5+.5*ss(.35,.6,fbm(x*.08,z*.08,3)));},cores:[[.20,.20,.08],[.46,.40,.20]]});},
 vistas:K=>({chegada:{de:[PX-6,AG+1.9,-3.5,1],para:[0,AG+1.6,1,1],fov:54,jog:[PX+3,.25,PI/2,AG+.42]},vao:{de:[-16.5,AG+2.0,2.2,1],para:[-6,AG+.5,-.3,1],fov:56},ilha:{de:[-5.2,1.66,1.2],para:[4,.9,-3.0],fov:62},alto:{de:[-30,16,-36],para:[0,0,0],fov:44}})};
