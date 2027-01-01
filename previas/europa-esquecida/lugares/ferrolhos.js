/* 17. Aldeia dos Treze Ferrolhos: muro em anel de pedra com reboco gasto, quatro torres de telhado alto, a igreja no meio e, encostados
   por dentro do muro, os quartos de guardar grão e toucinho, cada um com o número da família na porta. O portão é de carvalho com treze
   línguas de ferro: precisa de treze pessoas para abrir, e a décima terceira chave foi embora. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,caixaFaixas,telhadoPlano,torreQuadrada}from'../kit2.js';
import{casaPedra,talha}from'../pecas.js';
const A=25,B=19,HM=5.6,anel=a=>[Math.cos(a)*A*(1+.04*Math.sin(a*3)),Math.sin(a)*B],dentro=(x,z)=>(x/A)**2+(z/B)**2,
 TORRES=[PI/2,PI*1.1,-PI*.35,PI*.15],PORTAO=PI/2,rua=(x,z)=>Math.abs(x-3*Math.sin(z*.05))-2.4;
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
export default{p:[-4940,60],quem:13,ondas:1.0,sombra:[32,64],luz:{...LUZ.capim,sol:[-.60,.44,.64]},
 terra:(x,z,h)=>borda(x,z,h,40,54,(x,z,h)=>{const q=dentro(x,z);return h*ss(1.6,8,q)*.7+1.6*(1-ss(.6,1.6,q))+(fbm(x*.1,z*.1,3)-.5)*.6*ss(1.2,1.6,q)+(fbm(x*.3,z*.3,3)-.5)*.15;}),
 async monta(K){
  const pd=await mat('pedra',{esc:1.3,cor:[.74,.69,.61],sat:.35,liquen:.5,musgo:.1,escorre:.25,rel:1.0}),rb=await mat('reboco',{esc:1.0,cor:[1.16,1.10,.98],sat:.4,escorre:.2,musgo:.05,lado:1}),
   tl=await mat('alven',{esc:.6,cor:[.70,.42,.30],sat:.7,musgo:.08}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.40,.34,.28],sat:.5}),tb=await mat('tabua',{esc:1.1,tri:0,cor:[.44,.38,.32],musgo:.1}),
   ca=await mat('madeira',{esc:1.0,tri:0,cor:[.40,.32,.24],sat:.6}),fe=await mat('ferro',{esc:.6,cor:[.18,.16,.15],metal:.5,rug:.6}),esc=await mat('lama',{esc:1,cor:[.04,.04,.04]}),arg=await mat('alven',{esc:2,cor:[.40,.36,.30]}),pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7});
  await chaoDe(K,'capim',(x,z)=>{const q=dentro(x,z);return[Math.max(z>B-2?ss(.8,-.6,rua(x,z)):0,ss(.85,.6,q)*.5),0,0,.5];});
  /* o muro: pedra por baixo, reboco por cima que caiu em placas; adarve de madeira com telhado de telha corrido */
  const N=160,pts=[...Array(N+1)].map((_,i)=>anel(i/N*2*PI)),y0m=a=>{const[x,z]=anel(a);return K.alt(x,z)-.4;},S=[];let L=0;for(let i=0;i<N;i++){const[a,b]=pts[i],[c,d]=pts[i+1];S.push([L,hyp(c-a,d-b),a,b,Math.atan2(d-b,c-a)]);L+=S[i][1];}
  const em=(s)=>{const g=S.find(q=>s<=q[0]+q[1])||S[N-1],t=s-g[0];return[g[2]+Math.cos(g[4])*t,g[3]+Math.sin(g[4])*t,g[4]];},abre=s=>{const a=PORTAO,[gx,gz]=anel(a),[x,z]=em(s);return hyp(x-gx,z-gz)<1.6;};
  K.parede('mu',pd,{y0:-.6,y1:HM,L,hh:[.2,.38],ll:[.35,.95],esp:1.0,red:.13,tor:.06,tom:.18,sem:3,de:(s,y)=>{const[x,z,g]=em(s);return{p:[x,y0m(Math.atan2(z/B,x/A))+y,z],ry:-g+PI};},pula:(s,y)=>abre(s)&&y<3.6});
  {const P=[],U=[],I=[],NV=8;for(let i=0;i<=N;i++){const[x,z]=pts[i],a=i/N*2*PI,nx=Math.cos(a)/A,nz=Math.sin(a)/B,nl=hyp(nx,nz),o=.56,sl=i<N?S[i][0]:L;for(let j=0;j<=NV;j++){const y=1.2+j/NV*(HM-1.3);P.push(x+nx/nl*o,y0m(a)+y,z+nz/nl*o);U.push(sl/2.2,y/2.2);}}
   for(let i=0;i<N;i++)for(let j=0;j<NV;j++){const k=i*(NV+1)+j,cx=pts[i][0],cz=pts[i][1];if(fbm(cx*.25,(1.2+j/NV*4.3)*.6+cz*.25,3)>.56||(abre(S[i][0])&&j<5))continue;I.push(k,k+1,k+NV+1,k+1,k+NV+2,k+NV+1);}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();K.poe(g,rb,m4(0,0,0));}
  for(let i=0;i<N;i+=2){const[x,z,g]=em(S[i][0]+S[i][1]),a=i/N*2*PI;K.poe(caixa(S[i][1]*2+.06,.06,1.5),tl,m4(x,y0m(a)+HM+.55,z,-g,1,1,1,.42,0));if(i%6===0)K.poe(tora(.9,.07,6,2),vi,m4(x,y0m(a)+HM+.2,z,-g));}
  /* as torres: pedra e reboco, telhado alto de telha, a do portão com o carvalho de treze ferrolhos */
  TORRES.forEach((a,i)=>{const[x,z]=anel(a),ry=PI/2-a,por=i===0;const{y0,em:et}=torreQuadrada(K,pd,{x,z,ry,l0:6.2,l1:5.8,h:por?12:10,sem:i+5,nome:'tt',jan:[[0,0,HM+2.4,.25,.9],[2,0,HM+2.4,.25,.9],[1,0,HM+1.4,.25,.9],[3,0,HM+1.4,.25,.9],...(por?[[0,0,0,1.9,3.3],[2,0,0,1.9,3.3]]:[])]});
   telhadoPlano(K,tl,et(0,(por?12:10)-.05,0),5.8,5.8,4.6,{beiral:.5,quatro:1});
   if(por){K.poe(caixa(1.85,3.2,.18),ca,et(0,1.6,3.0));K.poe(caixa(1.9,3.3,.05),esc,et(0,1.6,-2.9));for(let k=0;k<13;k++){const y=.35+k*.22;K.poe(caixa(1.5-((k*5)%3)*.18,.06,.04),fe,et(((k%2)?.15:-.15),y,3.11));K.poe(new THREE.CylinderGeometry(.04,.04,.03,10).rotateX(PI/2),fe,et((k%2?.15:-.15)+.62,y,3.13));}
    const g=talha(.7,.4,.015,(q,w,h)=>{q.font='bold .2px serif';q.fillText('XIII',.12,.28);},100);K.poe(g,tb,et(0,3.55,3.12));}});
  /* a igreja: nave rebocada de telhado íngreme, torre do sino no oeste */
  {const{y0,em:ei}=caixaFaixas(K,rb,rb,{x:0,z:-2,ry:-.08,L:15,W:7.4,h:6.5,ft:0,empena:4.8,sem:8,nome:'ig',vaos:[[4,1.5,.9,3],[7.5,1.5,.9,3],[11,1.5,.9,3]]});K.poe(caixa(14,6.5,6.6),arg,ei(0,3.2,0));
   for(let k=0;k<3;k++)K.poe(caixa(.9,3,.05),esc,ei(-3.5+k*3.5,3,3.68));
   const M=4.2,hh=4.8;for(const f of[1,-1]){const g=new THREE.PlaneGeometry(15.8,hyp(M,hh)+.1,1,1);K.poe(g,tl,ei(0,6.5+hh/2,f*M/2).multiply(m4(0,0,0,f<0?PI:0,1,1,1,-(PI/2-Math.atan2(hh,M)),0)));}
   const{em:eb}=torreQuadrada(K,pd,{x:-8.6*Math.cos(-.08),z:-2+8.6*Math.sin(-.08),ry:-.08,l0:4.6,l1:4.2,h:17,sem:9,nome:'sn',jan:[[0,0,13.5,.5,1.4],[1,0,13.5,.5,1.4],[2,0,13.5,.5,1.4],[3,0,13.5,.5,1.4]]});telhadoPlano(K,tl,eb(0,16.95,0),4.2,4.2,5.2,{beiral:.3,quatro:1});}
  /* os quartos de guardar: alpendre de madeira encostado por dentro do muro, portas numeradas */
  semente(17);for(let n=0;n<22;n++){const a=PORTAO+.35+n/22*(2*PI-.7);const[x,z]=anel(a),nx=-Math.cos(a)/A,nz=-Math.sin(a)/B,nl=hyp(nx,nz),ux=nx/nl,uz=nz/nl,y=y0m(a)+.4,ry=Math.atan2(ux,uz);
   K.poe(caixa(3.4,.08,2.4),tl,m4(x+ux*1.7,y+3.1,z+uz*1.7,ry,1,1,1,.32,0));for(const f of[-1,1])K.poe(tora(2.6,.08,6,3),vi,m4(x+ux*2.7+Math.cos(ry)*f*1.5,y+1.3,z+uz*2.7-Math.sin(ry)*f*1.5));
   K.poe(caixa(.85,1.8,.06),tb,m4(x+ux*.62,y+.9,z+uz*.62,ry));K.poe(talha(.3,.2,.01,(q)=>{q.font='bold .16px sans-serif';q.fillText(String(n+1),.03,.17);},120),tb,m4(x+ux*.66,y+2.0,z+uz*.66,ry));}
  /* a rua da aldeia, fora do muro: casas de empena para a rua, rebocadas */
  [[-7,30,PI/2],[-7,40,PI/2],[8,33,-PI/2],[8,44,-PI/2],[-7,51,PI/2]].forEach(([x,z,ry],i)=>casaPedra(K,{pd,vi,tb,br:rb,te:tl,arg,id:'c'},{x,z,ry,L:7,W:5.4,h:3,cai:2.6,sem:i+20,vaos:[[2,0,1,2],[5,1.1,.7,.8]]}));
  pedras(K,pd,120,()=>{const a=R()*6.28,d=34+R()*40,x=Math.cos(a)*d,z=Math.sin(a)*d;return rua(x,z)<1?0:[x,z];},[.12,.7],7);
  await mataDe(K,'capim',(x,z)=>dentro(x,z)>2.4&&rua(x,z)>4,{n:22,r0:44,r1:150});
  for(let i=0;i<8;i++)corvo(K,pt,r_(-30,30),r_(18,30),r_(-30,30),R()*6,1);
  capimDe(K,'capim',(x,z)=>{const q=dentro(x,z);if(q>.8&&q<1.25)return 0;if(Math.abs(x)<9&&z>-7&&z<4)return 0;return(q<1?.5:1)*ss(-.1,1,rua(x,z))*(.4+.6*ss(.3,.6,fbm(x*.1,z*.1,3)));},{n:100000,r:66,h:.40});},
 vistas:{chegada:{de:[4,1.72,40],para:[0,5,B],fov:56,jog:[2.4,33,PI]},portao:{de:[1.8,1.6,27],para:[0,2.6,B+.6],fov:52},dentro:{de:[-6,1.65,12.5],para:[-2,5,-6],fov:62},alto:{de:[52,26,48],para:[0,4,0],fov:44}}};
