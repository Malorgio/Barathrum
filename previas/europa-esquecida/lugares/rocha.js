/* 40. A Rocha do Império: um rochedo pardo no mar, ligado à costa por uma passagem só, estreita, de pedra sobre as ondas. Em cima, o
   muro que segue a borda, a porta no fim da rampa e, lá dentro, as torres altas e estreitas das famílias, que atiram umas nas outras.
   O comandante ainda guarda o selo de um império que acabou sem ninguém avisar. Referência: Monemvasia e as torres de Mani. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,muroSeco,torreQuadrada,telhadoPlano,rochaVertical}from'../kit2.js';
import{casaPedra}from'../pecas.js';
const AG=0,HR=22,rocha=(x,z)=>hyp(x/44,z/28)-1+.12*(noise(Math.atan2(z,x)*2.4,5)-.5),passo=(x,z)=>x<-40&&x>-96?Math.abs(z+2+1.5*Math.sin(x*.05))-1.6:9,
 TOR=[[-10,-6,.1,15],[2,-10,-.2,17],[12,-2,.3,14],[-2,6,.05,16],[20,8,-.1,13]],rampa=(x,z)=>{const t=cl((x+44)/22);return Math.abs(z-(-2+t*8))-1.4+(x<-44||x>-22?9:0);};
/* paredão: superfície contínua ao longo de P, em camadas, com uv pelo comprimento (para não esticar a textura na volta do rochedo) */
const paredao=(K,m,P,h,base,o={})=>{const{inclina=.06,camada=.9,rugo=1.9,sem=9,passo=.32,esc=3.2}=o,seg=[];let S=0;for(let q=1;q<P.length;q++){const[a,b]=P[q-1],[c,d]=P[q],L=hyp(c-a,d-b);seg.push([S,L,a,b,(c-a)/L,(d-b)/L]);S+=L;}
 const pt=s=>{for(const g of seg)if(s<=g[0]+g[1]+1e-6){const t=s-g[0];return[g[2]+g[4]*t,g[3]+g[5]*t,g[4],g[5]];}const g=seg[seg.length-1];return[g[2]+g[4]*g[1],g[3]+g[5]*g[1],g[4],g[5]];};
 const off=(s,y)=>-y*inclina+(noise(y/camada+sem,s*.02)-.5)*.55*rugo+(fbm(s*.09+sem,y*.35,4)-.5)*1.6*rugo+(noise(s*.6,y*2.3+sem)-.5)*.10;
 const ns=Math.ceil(S/passo),ny=Math.ceil((h(0)+2)/passo),Pt=[],U=[],I=[];
 for(let j=0;j<=ny;j++)for(let i=0;i<=ns;i++){const s=i*S/ns,y=j*passo-.8,[x,z,ux,uz]=pt(s),top=h(s),yy=Math.min(y,top+.6),n=off(s,yy)-Math.max(0,y-top-.6)*1.6;Pt.push(x-uz*n,base+yy,z+ux*n);U.push(s/esc,yy/esc);}
 for(let j=0;j<ny;j++)for(let i=0;i<ns;i++){const a=j*(ns+1)+i,b=a+1,c=a+ns+1,d=c+1;I.push(a,b,c,b,d,c);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(Pt,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();K.poe(g,m);};
export default{p:[6870,3400],quem:20,ondas:.8,sombra:[40,80],luz:{...LUZ.areia,sol:[-.60,.50,.62]},
 terra:(x,z,h)=>{const r=rocha(x,z);let y=-6+(fbm(x*.03,z*.03,3)-.5)*3;if(x<-96)y=mix(y,4+(fbm(x*.05,z*.05,3)-.5)*3+(-x-96)*.05,ss(-96,-120,x));
  const top=HR+(fbm(x*.06,z*.06,3)-.5)*1.6*ss(-.05,-.3,r)-.8*ss(-.3,0,r);y=mix(top,y,ss(-.045,-.005,r));
  if(passo(x,z)<1.8)y=mix(1.6,y,ss(1.0,1.8,passo(x,z)));const rp=rampa(x,z);if(rp<1.6){const t=cl((x+44)/22);y=mix(mix(1.6,HR-.5,t),y,ss(.8,1.6,rp));}return y;},
 async monta(K){
  K.ag=AG;const rv=await mat('rocha',{tri:0,cor:[.80,.68,.54],sat:.45,liquen:.3,escorre:.2,lado:1});K.costa=(x,z)=>x<-110?60:-1;const pd=await mat('pedra',{esc:1.3,cor:[.62,.50,.38],sat:.55,liquen:.4,musgo:.03,escorre:.5,rel:1.2}),ro=await mat('pedra',{esc:1.8,cor:[.66,.56,.44],sat:.45,liquen:.35,escorre:.3}),
   tl=await mat('alven',{esc:.6,cor:[.66,.40,.28],sat:.6}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.42,.34,.26],sat:.5}),tb=await mat('tabua',{esc:1.1,tri:0,cor:[.48,.40,.32]}),br=await mat('reboco',{esc:.8,cor:[.80,.70,.56],sat:.5}),
   arg=await mat('alven',{esc:2,cor:[.45,.38,.30]}),te=await mat('rocha',{esc:.9,cor:[.54,.46,.38],sat:.3,lado:1}),esc=await mat('lama',{esc:1,cor:[.04,.04,.04]}),pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7});
  await chaoDe(K,'areia',(x,z)=>{const r=rocha(x,z),y=K.alt(x,z);return[Math.max(ss(.8,-.4,rampa(x,z)),ss(1.2,.4,passo(x,z))),ss(1.2,.2,y),Math.min(1,ss(-.3,-.08,r)*(1-ss(.25,.4,r))*1.2),.25];});
  K.agua(AG,{cor:[.025,.050,.060],op:.93,ond:.7});
  /* o paredão do rochedo: rocha em camadas, contínua, aberta só onde a rampa sobe */
  {const P=[];for(let a=PI-.16;a>-PI+.16;a-=.02){const r=1.05-.12*(noise(Math.atan2(Math.sin(a)*28,Math.cos(a)*44)*2.4,5)-.5);P.push([Math.cos(a)*44*r,Math.sin(a)*28*r]);}paredao(K,rv,P,s=>HR+3.0+.9*(noise(s*.05,3)-.5),-3.4);}
  /* a passagem: muro de pedra dos dois lados, arcos por onde o mar passa */
  muroSeco(K,pd,[[-96,-4.2],[-80,-3.6],[-64,-4.4],[-44,-3.7]],1.0,.6,{sem:3});muroSeco(K,pd,[[-96,.8],[-80,1.4],[-64,.6],[-44,1.2]],1.0,.6,{sem:4});
  /* o muro da borda, com a porta no alto da rampa */
  {const P=[];for(let i=0;i<=80;i++){const a=i/80*2*PI;let r=1;for(let k=0;k<12;k++){const x=Math.cos(a)*44*r,z=Math.sin(a)*28*r;if(rocha(x,z)<-.08)break;r-=.01;}P.push([Math.cos(a)*44*(r-.04),Math.sin(a)*28*(r-.04)]);}
   const g=P.findIndex(([x,z])=>x<-20&&z>3&&z<9);muroSeco(K,pd,P.slice(0,Math.max(1,g-1)),3.6,1.0,{sem:5});muroSeco(K,pd,P.slice(g+2),3.6,1.0,{sem:6});}
  /* as torres das famílias: altas, estreitas, frestas de tiro viradas umas para as outras, alto com ameia */
  TOR.forEach(([x,z,ry,h],i)=>{const{em}=torreQuadrada(K,pd,{x,z,ry,l0:4.4,l1:4.0,h,sem:i+11,nome:'mt',jan:[[0,0,.0,.9,1.9],[0,0,h-3,.25,.9],[1,0,h-5,.25,.9],[2,0,h-3,.25,.9],[3,0,h-4,.25,.9],[1,0,h*.5,.2,.6],[3,0,h*.5,.2,.6]]});
   for(let k=0;k<4;k++)for(let j=-1;j<=1;j+=2){const a=k*PI/2;K.inst('am',bloco(640+k,.08,.04),pd,em(Math.sin(a)*1.95+Math.cos(a)*j*1.05,h+.35,Math.cos(a)*1.95-Math.sin(a)*j*1.05,a).multiply(m4(0,0,0,0,.7,.7,.4)),[.95,.95,.92]);}
   K.poe(caixa(3.8,.2,3.8),pd,em(0,h,0));});
  /* casas baixas entre as torres */
  [[-18,0,.2],[6,0,-.1],[-6,-14,.4],[14,-12,.1],[26,0,-.4],[8,14,.0]].forEach(([x,z,ry],i)=>casaPedra(K,{pd,vi,tb,br,te:tl,arg,id:'c'},{x,z,ry,L:6,W:4.8,h:2.8,cai:1.0,sem:i+30,vaos:[[1.6,0,1,2],[4.4,1,.6,.7]]}));
  pedras(K,pd,160,()=>{const x=r_(-130,-100),z=r_(-30,30);return[x,z];},[.2,1.2],9);
  for(let i=0;i<8;i++)corvo(K,pt,r_(-40,40),HR+r_(12,26),r_(-30,30),R()*6,1);
  capimDe(K,'areia',(x,z)=>{const r=rocha(x,z);if(r>-.08&&x>-96)return 0;if(TOR.some(([tx,tz])=>hyp(x-tx,z-tz)<3.4))return 0;return .5*ss(.35,.65,fbm(x*.1,z*.1,3)+.05);},{n:50000,r:90,h:.26});},
 vistas:{chegada:{de:[-112,6.5,-8,1],para:[0,16,0,1],fov:50},passagem:{de:[-74,3.2,-1.4,1],para:[-36,8,1,1],fov:56},dentro:{de:[-16,1.65,4],para:[6,9,-4],fov:62},mar:{de:[-34,5,72,1],para:[0,14,0,1],fov:44}}};
