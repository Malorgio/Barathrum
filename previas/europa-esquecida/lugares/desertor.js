/* 18. Degraus do Desertor: uma crista com muralha quebrada de pedra e tijolo em faixas, a escadaria longa que sobe da estrada,
   a cancela de pedágio embaixo e o posto em cima, onde um ainda monta guarda. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,cerca,telhadoPlano}from'../kit2.js';
/* no jogo o chão do lugar volta ao chão da ilha antes da beira do quadrado gravado */
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
const CR=(x)=>-28+6*Math.sin(x*.035)+3*Math.sin(x*.09+1),/* z da crista */ALTO=19;
const crista=(x,z)=>z-CR(x);/* <0 atrás, >0 do lado da estrada */
const escada=z=>2.2*Math.sin(z*.07)-1;/* x da escadaria em função de z */
export default{p:[-2622,-1120],quem:9,ondas:1.0,sombra:[30,60],luz:{...LUZ.pinho,sol:[-.66,.40,.62]},
 terra:(x,z,h)=>borda(x,z,h,30,54,(x,z,h)=>{const c=crista(x,z);let y=ALTO*ss(26,-2,c)*(1-.35*ss(-2,-24,c))+(fbm(x*.08,z*.08,3)-.5)*2.2*ss(28,8,c);y+=h*.25*ss(30,70,Math.abs(c));
   const ex=Math.abs(x-escada(z));if(z>CR(x)-1&&z<20)y=mix(y,ALTO*ss(26,-2,c)*(1-.35*ss(-2,-24,c)),ss(3,1.4,ex));return y;}),
 async monta(K){
  const pd=await mat('pedra',{esc:1.5,cor:[.58,.55,.50],sat:.4,liquen:.6,musgo:.3,escorre:.4}),tj=await mat('alven',{esc:.9,cor:[.70,.40,.30],sat:.8,musgo:.15}),rc=await mat('rocha',{esc:1.0,cor:[.55,.54,.52],sat:.25,liquen:.6,musgo:.3}),
   vi=await mat('viga',{esc:1.2,tri:0,cor:[.45,.40,.36],sat:.5,musgo:.2}),tb=await mat('tabua',{esc:1.1,tri:0,cor:[.55,.50,.44],sat:.4}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7}),pn=await mat('reboco',{esc:.5,cor:[.48,.18,.14],sat:.8,lado:1});
  await chaoDe(K,'pinho',(x,z)=>[ss(1.3,.4,Math.abs(x-escada(z)))*(z>CR(x)-2&&z<22?1:0)+ss(.6,-.5,Math.abs(z-24-2*Math.sin(x*.06))-1.6),0,ss(.4,.75,1-ss(4,18,Math.abs(crista(x,z)+1)))*.4,.5]);
  /* a muralha na crista: base de pedra, faixas de tijolo, coroa quebrada; dois lances, com uma brecha onde passa a escada */
  for(const[x0,x1,sem]of[[-44,-3.2,1],[3.4,46,2]]){const L=x1-x0,ym=x=>K.alt(x,CR(x));K.parede('mu'+sem,pd,{y0:-1.2,y1:6.5,L,hh:[.24,.42],ll:[.4,1.1],esp:1.6,red:.12,tor:.06,tom:.16,sem,
    pula:(s,y,l,t)=>{const k=Math.floor((y+1.2)/.95)%4;return y>2.6+3.2*fbm(s*.07+sem,2,3)+1.2*(noise(s*.6,sem)-.5)||k===3;},de:(s,y)=>{const x=x0+s,z=CR(x),d=Math.atan2(-(CR(x+.5)-CR(x-.5)),1);return{p:[x,ym(x)+y,z],ry:d};}});
   K.parede('tj'+sem,tj,{y0:-1.2,y1:6.5,L,hh:[.065,.075],ll:[.25,.30],esp:1.5,red:.05,tor:.02,tom:.14,junta:.012,sem:sem+10,
    pula:(s,y,l,t)=>{const k=Math.floor((y+1.2)/.95)%4;return k!==3||y>2.6+3.2*fbm(s*.07+sem,2,3)+1.2*(noise(s*.6,sem)-.5);},de:(s,y)=>{const x=x0+s,z=CR(x),d=Math.atan2(-(CR(x+.5)-CR(x-.5)),1);return{p:[x,ym(x)+y,z],ry:d};}});}
  /* torre de canto, quebrada */
  {const x=-30,z=CR(-30)-1,y=K.alt(x,z)-.8;K.parede('to',pd,{y0:0,y1:9,L:4*5.2,hh:[.24,.42],ll:[.4,1.1],esp:.9,sem:7,pula:(s,yy)=>yy>4+5*fbm(s*.3,7,3),de:(s,yy)=>{const f=Math.floor(s/5.2),t=s-f*5.2-2.6,Q=[[t,-2.6,0],[2.6,t,PI/2],[-t,2.6,PI],[-2.6,-t,-PI/2]][f%4];return{p:[x+Q[0],y+yy,z+Q[1]],ry:Q[2]};}});}
  /* a escadaria: degrau de pedra, um a um, da estrada até a brecha */
  {semente(5);let z=20;while(z>CR(escada(z))+.5){const x=escada(z),y0=K.alt(x,z),z2=z-.42,y1=K.alt(escada(z2),z2);const h=Math.max(.12,y1-y0);const t=r_(.86,1.08);K.poe(bloco(400+(z*7|0)%6,.06,.04),rc,m4(x,y0+h/2-.12,z-.21,Math.atan2(escada(z2)-x,-.42)+PI,2.1+r_(-.2,.2),h+.24,.5),[t,t,t*.98]);z=z2;}}
  for(const s of[-1,1]){const P=[];for(let z=20;z>CR(0)+1;z-=1.5)P.push([escada(z)+s*1.6,z]);for(let i=0;i<P.length;i++){const[x,z]=P[i];if(noise(i*.7,s*3)>.6)continue;const y=K.alt(x,z);K.poe(bloco(410+i%6,.10,.06),pd,m4(x,y+.2,z,0,.6,.7,1.4),[.95,.95,.92]);}}
  /* o pedágio: cancela de tora na estrada, o abrigo, o pano vermelho que restou da bandeira */
  {const x=escada(23)+3.5,z=24.5;for(const s of[0,4.8])K.poe(tora(1.5,.13,8,4),vi,m4(x+s-2.4,K.alt(x+s-2.4,z)+.6,z));K.poe(tora(6.4,.08,8,4),vi,m4(x+1,K.alt(x,z)+1.1,z,0,1,1,1,0,PI/2+.08));
   const hx=x+5.4,hz=21;for(const[a,b]of[[-1.3,-1],[1.3,-1],[-1.3,1],[1.3,1]])K.poe(tora(2.3,.09,7,3),vi,m4(hx+a,K.alt(hx+a,hz+b)+1.05,hz+b));telhadoPlano(K,tb,m4(hx,K.alt(hx,hz)+2.2,hz,.3),3.0,2.4,.7,{beiral:.25});
   K.poe(tora(4.2,.05,6,3),vi,m4(hx-2,K.alt(hx-2,hz+2)+2.1,hz+2));const g=new THREE.PlaneGeometry(.9,.6,6,4),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*4)*.06);K.poe(g,pn,m4(hx-1.55,K.alt(hx-2,hz+2)+3.9,hz+2,.4));}
  /* o posto de cima: braseiro, tábua de dormir, a lança encostada */
  {const x=escada(CR(0)),z=CR(x)-4,y=K.alt(x,z);K.poe(new THREE.CylinderGeometry(.35,.28,.4,12),pt,m4(x-2,y+.2,z));K.poe(caixa(1.9,.08,.7),tb,m4(x+2.5,y+.35,z-1,.4));K.poe(tora(2.6,.025,6,2),vi,m4(x+3.6,y+1.2,z+.2,0,1,1,1,.3,0));}
  pedras(K,pd,420,()=>{const x=r_(-46,46),z=CR(x)+r_(.5,9);return R()<ss(10,0,z-CR(x))?[x,z]:0;},[.15,.65],8);
  for(let i=0;i<6;i++)corvo(K,pt,r_(-30,30),K.alt(0,CR(0))+r_(10,20),CR(0)+r_(-8,8),R()*6,1);corvo(K,pt,-30,K.alt(-30,CR(-30))+4.3,CR(-30)-1,2);
  await mataDe(K,'pinho',(x,z)=>Math.abs(crista(x,z))>9&&Math.abs(x-escada(z))>5&&Math.abs(z-24)>5,{n:140,r0:22,r1:140,h:[10,18]});
  gente(K,[[1,escada(CR(0))+.8,CR(escada(CR(0)))-3,0]]);
  capimDe(K,'pinho',(x,z)=>{if(Math.abs(x-escada(z))<1.8&&z>CR(x)-1&&z<21)return 0;const c=Math.abs(crista(x,z));return(c<1.6?0:1)*(.35+.65*ss(.25,.6,fbm(x*.11,z*.11,3)));},{n:110000,r:70,h:.36});},
 vistas:K=>{const A=(x,z,h)=>[x,K.alt(x,z)+h,z,1];return{baixo:{de:[escada(40)+6,1.72,40],para:A(0,CR(0),3.5),fov:54,jog:[escada(33),31,PI+.15]},degraus:{de:[escada(8)+1.6,1.6,8],para:A(escada(-12),-12,1.2),fov:60},muralha:{de:[16,1.7,CR(16)-9],para:A(-4,CR(-4),3.2),fov:58,jog:[11,CR(11)-6.5,-1.4]},longe:{de:[-70,10,60],para:A(0,CR(0),2),fov:44}};}};
