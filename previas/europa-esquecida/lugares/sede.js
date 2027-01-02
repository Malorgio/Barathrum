/* 21. Celas do Vale da Sede: paredão de arenito com celas cavadas em três alturas, escadas de mão que se recolhem ao anoitecer,
   potes onde pinga a água; numa sala que desabou para fora, o teto pintado continua no ar. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,rochaVertical,escada,pintura,painel}from'../kit2.js';
/* no jogo o chão do lugar volta ao chão da ilha antes da beira do quadrado gravado */
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
const P=[[-200,0],[-40,-6],[-18,-11],[2,-10],[22,-13],[44,-9],[200,0]],HC=s=>15+3*Math.sin(s*.06)+2*noise(s*.1,3);
const cz=x=>{for(let i=1;i<P.length;i++)if(x<=P[i][0]){const t=(x-P[i-1][0])/(P[i][0]-P[i-1][0]);return mix(P[i-1][1],P[i][1],t);}return P[P.length-1][1];};
const leito=(x,z)=>Math.abs(z-12-3*Math.sin(x*.05))-2.4;
const S0=hyp(160,6),CELAS=[[S0+10,1.4,1.3,2.0],[S0+16,1.2,1.5,2.2],[S0+24,5.6,1.3,2.0],[S0+33,5.2,4.6,3.0,4.2],[S0+41,9.4,1.3,1.9],[S0+50,1.5,1.1,1.9],[S0+58,5.8,1.3,2.0],[S0+66,1.3,1.6,2.3]];
export default{p:[2074,2918],quem:10,ondas:.6,sombra:[28,54],luz:{...LUZ.areia,sol:[-.55,.55,.62]},
 terra:(x,z,h)=>borda(x,z,h,30,54,(x,z,h)=>{const c=cz(x),d=z-c;let y=mix(.4+(fbm(x*.07,z*.07,3)-.5)*1.2+.25*ss(20,2,d),HC(x+200)-.2+(fbm(x*.05,z*.05,3)-.5)*1.2,ss(-2.6,-4.6,d));y-=.9*ss(.4,-1.6,leito(x,z));return y+h*.15*ss(30,80,Math.abs(d));}),
 async monta(K){
  const ar=await mat('rocha',{esc:1.6,cor:[.98,.80,.60],sat:.55,escorre:.25,liquen:.2}),ard=await mat('rocha',{esc:1.0,cor:[.62,.48,.36],sat:.5,escorre:0,lado:1}),
   md=await mat('madeira',{esc:1.3,tri:0,cor:[.58,.50,.42]}),bar=await mat('reboco',{esc:.4,cor:[.70,.46,.32],sat:.8}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7});
  await chaoDe(K,'areia',(x,z)=>[ss(.8,-.4,Math.abs(z-cz(x)-4.2)-1.0),ss(.5,-.8,leito(x,z))*.6,ss(4,.5,z-cz(x))*.7,.30]);
  const vaos=CELAS.map(([s,y,w,h,f])=>[s,y,w,h,f||3.2]);
  const S0x=0;const{pt:em,base,S,off}=rochaVertical(K,ar,ard,{P,h:HC,vaos,sem:7,inclina:.10,camada:1.1,rugo:1.0,yb:Math.min(...P.map(([x,z])=>K.alt(x,z+1.5)))-.8});
  /* o teto pintado da sala caída: santos e estrelas num azul gasto, de cabeça para baixo para quem olha de baixo */
  {const[s,y,w,h]=CELAS[3],[x,z,ux,uz]=em(s),n=off(s,y+h/2)-2.0,ry=Math.atan2(-uz,ux),t=pintura(w,4.0,(g,W,H)=>{g.fillStyle='#41658c';g.fillRect(0,0,W,H);g.fillStyle='#c9a24a';for(let i=0;i<60;i++){g.beginPath();g.arc(Math.random()*W,Math.random()*H,.03,0,7);g.fill();}
     for(let i=0;i<5;i++){const cx=.5+i*.9,cy=H*.55;g.fillStyle='#c9a24a';g.beginPath();g.arc(cx,cy-.62,.2,0,7);g.fill();g.fillStyle='#d8b896';g.beginPath();g.arc(cx,cy-.6,.12,0,7);g.fill();g.fillStyle=['#7a2a20','#3f6a3a','#a87a2e','#5a3a5e','#7a2a20'][i];g.fillRect(cx-.22,cy-.45,.44,1.0);}
     g.strokeStyle='#b8873e';g.lineWidth=.08;g.strokeRect(.1,.1,W-.2,H-.2);},{chuva:.25});
   painel(K,t,m4(x-uz*n,base+y+h-.02,z+ux*n,ry,1,1,1,PI/2),w-.1,4.0);
   pedras(K,ar,40,()=>{const a=r_(-1,1),b=r_(1,6);return[x+ux*a*w-uz*b,z+uz*a*w+ux*b];},[.3,.9],9);}
  /* escadas de mão; uma já recolhida, deitada na boca da cela */
  for(const[k,i]of[[0,0],[1,2],[2,3],[3,5],[4,6]]){const[s,y]=CELAS[i],[x,z,ux,uz]=em(s+.4),n=off(s,y),yb=K.alt(x+(-uz)*2.4,z+ux*2.4);if(k===4){K.poe(tora(4,.04,6,4),md,m4(x-uz*(n+.6),base+y+.06,z+ux*(n+.6),Math.atan2(-uz,ux)+PI/2,1,1,1,PI/2,0));continue;}escada(K,md,[x-uz*2.2,yb-.05,z+ux*2.2],[x-uz*(n+.5),base+y+.35,z+ux*(n+.5)]);}
  
  /* onde pinga: potes de barro ao pé do paredão, mancha escura escorrendo */
  {const[x,z,ux,uz]=em(S0+28);for(let i=0;i<5;i++){const a=x-uz*(1.4+R()*.8)+ux*(i-2)*.6,b=z+ux*(1.4+R()*.8)+uz*(i-2)*.6,y=K.alt(a,b),P2=[[0,0],[.18,.02],[.26,.14],[.27,.34],[.20,.50],[.11,.56],[.12,.62]].map(([r,h])=>new THREE.Vector2(r,h)),g=new THREE.LatheGeometry(P2,16);K.poe(g,bar,m4(a,y-.03,b,0,1+(i%2)*.3,1+(i%2)*.3,1+(i%2)*.3));}}
  pedras(K,ar,260,()=>{const x=r_(-60,60),z=cz(x)+r_(1.5,8);return[x,z];},[.2,1.3],11);
  pedras(K,ar,120,()=>{const a=R()*6.28,d=20+R()*50;return[Math.cos(a)*d,Math.sin(a)*d+10];},[.15,.7],12);
  for(let i=0;i<4;i++)corvo(K,pt,r_(-20,30),base+r_(18,26),r_(-14,4),R()*6,1);
  await mataDe(K,'areia',(x,z)=>z-cz(x)>12&&leito(x,z)>2,{n:10,r0:24,r1:120});
  gente(K,[]);
  capimDe(K,'areia',(x,z)=>{const d=z-cz(x);if(d<2.5)return d<-6?.35:0;return(.25+.6*ss(.3,.65,fbm(x*.09,z*.09,3)))*ss(-.6,.4,leito(x,z));},{n:70000,r:70,h:.30});},
 vistas:K=>{const A=(x,z,h)=>[x,K.alt(x,z)+h,z,1];return{chegada:{de:[-6,1.72,28],para:A(4,-9,7),fov:58,jog:[-3.5,22,PI+.2]},escada:{de:[-9,1.6,0],para:A(-16,-8,4.5),fov:58,jog:[-11.5,-3.6,PI+.6]},teto:{de:[-5.4,1.55,-4.6],para:A(-6.8,-12,7.6),fov:64},longe:{de:[50,8,40],para:A(0,-10,6),fov:44}};}};
