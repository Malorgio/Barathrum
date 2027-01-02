/* 37. Praça do Imposto: vila nova traçada a régua por quem cobra, ruas em grade, praça com arcada e o peso público no meio.
   A grade tem quarenta lotes e vinte casas; a cidade grande cobra pelos quarenta. Feira de oito em oito dias: vinho, mula e ferro. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{casaPedra}from'../pecas.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,arco,telhadoPlano,cerca}from'../kit2.js';
/* no jogo o chão do lugar volta ao chão da ilha antes da beira do quadrado gravado */
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
const LOTE=8,RUA=4.5,Q=LOTE*2+RUA,/* quadra de 2x2 lotes */RY=.1,C=Math.cos(RY),S=Math.sin(RY),mun=(u,w)=>[u*C+w*S,-u*S+w*C],loc=(x,z)=>[x*C-z*S,x*S+z*C];
const PRACA=11;/* meia largura da praça */
/* lotes: 40, de 8 em 8 m, em volta da praça; true = tem casa */
const LOTES=(()=>{semente(37);const L=[];for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const u=i*(LOTE+1.5)+(i>0?1:i<0?-1:0)*(PRACA-4),w=j*(LOTE+1.5)+(j>0?1:j<0?-1:0)*(PRACA-4);if(Math.abs(i)<1&&Math.abs(j)<1)continue;if(Math.abs(u)<PRACA&&Math.abs(w)<PRACA)continue;const praca=Math.max(Math.abs(i),Math.abs(j))===1;L.push([u,w,praca,0]);}
  L.sort((a,b)=>hyp(a[0],a[1])-hyp(b[0],b[1]));L.length=Math.min(L.length,40);for(let k=0;k<L.length;k++)L[k][3]=(L[k][2]||R()<.38)?1:0;let n=L.filter(q=>q[3]).length;for(const q of L){if(n<=20)break;if(q[3]&&!q[2]){q[3]=0;n--;}}for(const q of L){if(n>=20)break;if(!q[3]){q[3]=1;n++;}}return L;})();
const naRua=(x,z)=>{const[u,w]=loc(x,z);if(Math.abs(u)<PRACA&&Math.abs(w)<PRACA)return true;const fu=((Math.abs(u)-PRACA+4)%(LOTE+1.5)),fw=((Math.abs(w)-PRACA+4)%(LOTE+1.5));return Math.abs(u)<PRACA+3*9.5&&Math.abs(w)<PRACA+3*9.5&&(fu<1.6||fw<1.6||Math.abs(u)<1.6||Math.abs(w)<1.6);};
export default{p:[3392,-2094],quem:17,ondas:.5,sombra:[30,60],luz:{...LUZ.cinza,sol:[-.58,.48,.64],cobre:.55},
 terra:(x,z,h)=>borda(x,z,h,34,46,(x,z,h)=>{const[u,w]=loc(x,z),d=Math.max(Math.abs(u),Math.abs(w));return mix(.2+(fbm(x*.06,z*.06,3)-.5)*.6+.012*u,h*.4,ss(45,90,d));}),
 async monta(K){
  K.escPedra=1.8;/* pedras maiores: menos peças no jogo */
  const pd=await mat('pedra',{esc:1.4,cor:[.84,.80,.72],sat:.35,liquen:.4,musgo:.05,escorre:.4}),br=await mat('alven',{esc:2,cor:[.46,.44,.40]}),te=await mat('alven',{esc:.5,cor:[.70,.40,.28],sat:.9}),
   vi=await mat('viga',{esc:1.2,tri:0,cor:[.50,.44,.38],sat:.5}),tb=await mat('tabua',{esc:1.1,tri:0,cor:[.56,.50,.44],sat:.4}),md=await mat('madeira',{esc:1.2,tri:0,cor:[.5,.45,.40]}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7}),
   fe=await mat('ferro',{esc:.5,cor:[.36,.32,.28],metal:.5,rug:.6}),ms={pd,vi,tb,br,te,arg:br,id:'bas'};
  await chaoDe(K,'cinza',(x,z)=>{const[u,w]=loc(x,z),pr=Math.abs(u)<PRACA&&Math.abs(w)<PRACA;return[naRua(x,z)?.8:0,pr?.0:0,pr?.65:0,.4];},{fotos:{base:'seco',verde:'relva',caminho:'terra',lama:'lama',pedra:'liso'},tons:{pedra:[.66,.62,.56]}});
  /* as casas: as da praça com arcada no térreo; as de fora mais baixas; os lotes vazios só com estaca e pedra de alicerce */
  semente(4);for(const[u,w,praca,ok]of LOTES){const[x,z]=mun(u,w),face=Math.abs(u)>Math.abs(w)?(u>0?-PI/2:PI/2):(w>0?PI:0),ry=RY+face;
    if(!ok){for(const[a,b]of[[-3.6,-3.6],[3.6,-3.6],[3.6,3.6],[-3.6,3.6]]){const[px,pz]=mun(u+a,w+b);K.poe(tora(1.3,.05,6,2),vi,m4(px,K.alt(px,pz)+.4,pz));}if(R()<.5){const[px,pz]=mun(u,w);for(let i=0;i<8;i++){K.poe(bloco(600+i%6,.12,.06),pd,m4(px+(i-3.5)*.9*Math.cos(ry),K.alt(px,pz)+.12,pz-(i-3.5)*.9*Math.sin(ry),ry,.85,.3,.5));}}continue;}
    const h=praca?5.4:3.2+R()*.8,y=casaPedra(K,ms,{x,z,ry,L:7.4,W:7.0,h,cai:2.2,sem:(u*3+w)|0,vaos:praca?[[2,2.9,.7,1.1],[5.4,2.9,.7,1.1]]:[[3.7,0,1.1,2.1],[1.6,1.2,.6,.9]]});
    if(praca){const B=m4(x,K.alt(x,z)-.1,z,ry);for(let k=0;k<2;k++)arco(K,pd,B.clone().multiply(m4(-1.85+k*3.7,0,3.5+2.3)),2.6,1.6,.7,k+u|0);
      K.parede('fa'+((u*7+w)|0),pd,{y0:3.25,y1:h,L:7.4,hh:[.2,.36],ll:[.35,.9],esp:.5,sem:(u*3+w+9)|0,pula:(q,yy,d,t)=>Math.abs(q-3.7)<.4+d*.4&&yy>3.8&&yy<4.9,de:(q,yy)=>{const p=V(q-3.7,yy,3.5+2.3).applyMatrix4(B);return{p:[p.x,p.y,p.z],ry};}});
      K.poe(caixa(7.4,.4,2.6),pd,B.clone().multiply(m4(0,3.15,3.5+1.15)));K.poe(caixa(7.0,.04,2.3),tb,B.clone().multiply(m4(0,2.94,3.5+1.15)));}}
  /* o peso público: telheiro de quatro esteios, balança de braço e pesos de ferro */
  {const[x,z]=mun(0,0),y=K.alt(x,z);for(const[a,b]of[[-2.2,-2.2],[2.2,-2.2],[-2.2,2.2],[2.2,2.2]])K.poe(caixa(.4,3.4,.4),pd,m4(x+a,y+1.7,z+b,RY));telhadoPlano(K,te,m4(x,y+3.4,z,RY),5,5,1.6,{beiral:.3,quatro:1});
   K.poe(tora(2.4,.06,6,3),vi,m4(x,y+2.7,z,RY,1,1,1,0,PI/2));K.poe(tora(1.4,.02,4,2),fe,m4(x-1.1,y+2.0,z));K.poe(tora(1.4,.02,4,2),fe,m4(x+1.1,y+2.0,z));for(const s of[-1,1])K.poe(new THREE.CylinderGeometry(.4,.36,.06,16),fe,m4(x+s*1.1,y+1.3,z));for(let i=0;i<4;i++)K.poe(new THREE.CylinderGeometry(.08+i*.03,.1+i*.03,.12+i*.04,10),fe,m4(x+.6+i*.32,y+.08,z+1.4));}
  /* feira: bancas de tábua, barris de vinho, a cerca das mulas */
  for(const[u,w,a]of[[-6,6,0],[-6,-6,0],[6,6,PI/2],[6,-6,PI/2]]){const[x,z]=mun(u,w),y=K.alt(x,z);for(const[p,q]of[[-1.4,-.6],[1.4,-.6],[-1.4,.6],[1.4,.6]])K.poe(tora(1.0,.05,6,2),vi,m4(x+p*Math.cos(a+RY),y+.5,z-p*Math.sin(a+RY)+q));K.poe(caixa(3.2,.06,1.5),tb,m4(x,y+1.0,z,a+RY));}
  for(let i=0;i<7;i++){const[x,z]=mun(-8+i*.75,-8.8),y=K.alt(x,z),P2=[[.25,0],[.30,.25],[.32,.5],[.30,.75],[.25,1.0]].map(([r,h])=>new THREE.Vector2(r,h));K.poe(new THREE.LatheGeometry(P2,14),md,m4(x,y,z));K.poe(new THREE.TorusGeometry(.31,.015,4,16),fe,m4(x,y+.5,z,0,1,1,1,PI/2,0));}
  cerca(K,vi,[mun(PRACA+10,PRACA+6),mun(PRACA+18,PRACA+6),mun(PRACA+18,PRACA+14),mun(PRACA+10,PRACA+14)],1.3,{sem:6});
  pedras(K,pd,60,()=>{const a=R()*6.28,d=50+R()*30;return[Math.cos(a)*d,Math.sin(a)*d];},[.15,.6],7);
  for(let i=0;i<5;i++)corvo(K,pt,r_(-20,20),K.alt(0,0)+r_(16,24),r_(-16,16),R()*6,1);
  await mataDe(K,'cinza',(x,z)=>{const[u,w]=loc(x,z);return Math.max(Math.abs(u),Math.abs(w))>48;},{n:12,r0:50,r1:140});
  gente(K,[[1,-3.4,4.2,.4],[5,3.0,-5,2.6],[3,7.4,7.6,-1.2]]);
  capimDe(K,'cinza',(x,z)=>{if(naRua(x,z))return 0;const[u,w]=loc(x,z);for(const[lu,lw,,ok]of LOTES)if(ok&&Math.abs(u-lu)<4.1&&Math.abs(w-lw)<4.1)return 0;return .35+.6*ss(.25,.6,fbm(x*.1,z*.1,3));},{n:110000,r:80,h:.32});},
 vistas:K=>{const v=(u,y,w)=>{const[x,z]=mun(u,w);return[x,y,z];},j=(u,w,a)=>{const[x,z]=mun(u,w);return[x,z,a+RY];};return{praca:{de:v(-8.5,1.7,9),para:v(5,3,-6),fov:62,jog:j(-6,6.4,PI*.8)},arcada:{de:v(8,1.65,-1),para:v(-1,2.2,-10.6),fov:58},vazios:{de:v(-34,1.7,-30),para:v(-14,1.5,-12),fov:58,jog:j(-28,-24.6,.8)},alto:{de:v(-52,30,56),para:v(0,0,0),fov:46}};}};
