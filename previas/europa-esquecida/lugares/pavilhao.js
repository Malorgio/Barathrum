/* 32. Pavilhão do Rei Nenhum: salão de arenito dourado em dois andares, entre pinheiros. Escada de fora até a sala
   de cima, que se abre nas duas pontas em arcos largos, com varanda, para as duas estradas. Dentro, um trono de pedra e nenhuma porta de palácio.
   Embaixo, o feno de um pastor. Forma própria do Barathrum: um arco só em cada ponta e varanda de madeira. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,caixaFaixas,telhadoPlano,arco,meda}from'../kit2.js';
let Y0=0;const GI=.5,L=16,W=6.2,H1=3.4,H2=4.6,HC=2.2,trilha=(x,z)=>Math.abs(z-9-3*Math.sin(x*.06))-1.0;
export default{p:[948,-948],quem:17,ondas:1.0,sombra:[28,56],luz:{...LUZ.pinho,sol:[-.72,.40,.56],forca:3.9,cor:[1,.84,.60]},
 terra:(x,z,h)=>{const d=hyp(x*.8,z);return h*ss(12,60,d)*.7+(-x*.06-z*.10)*ss(10,24,d)+.2*(1-ss(6,14,d))+(fbm(x*.12,z*.12,3)-.5)*.6*ss(9,14,d);},
 async monta(K){
  const ar=await mat('pedra',{esc:1.1,cor:[.90,.72,.48],sat:.65,liquen:.4,musgo:.08,escorre:.45,rel:1.15}),te=await mat('alven',{esc:.6,cor:[.66,.40,.30],sat:.6,musgo:.15,lado:1}),
   arg=await mat('alven',{esc:2,cor:[.55,.44,.32]}),esc=await mat('lama',{esc:1,cor:[.05,.045,.04]}),tb=await mat('tabua',{esc:1.0,tri:0,cor:[.46,.38,.30],sat:.5}),fn=await mat('palha',{esc:.5,cor:[.72,.64,.44],sat:.6}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.42,.36,.30],sat:.5}),pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7});
  await chaoDe(K,'pinho',(x,z)=>[Math.max(ss(.6,-.5,trilha(x,z)),ss(1.2,-1,hyp((x)*.6,z)-6.5)*.7),0,0,.55],{tons:{base:[.56,.48,.34]}});
  /* o corpo: térreo fechado, de arenito; em cima, paredes compridas com a porta da escada, e as pontas abertas em três arcos */
  const{y0,em}=caixaFaixas(K,ar,ar,{x:0,z:0,ry:GI,L,W,h:H1,ft:0,sem:5,nome:'pv',vaos:[[L/2-3.6,0,1.1,2.0],[L/2+3.6,0,1.1,2.0],[3,1.0,.25,.9],[L-3,1.0,.25,.9]]});
  Y0=y0;K.poe(caixa(L-1.1,H1,W-1.1),arg,em(0,H1/2,0));for(const u of[-3.6,3.6])K.poe(caixa(1.1,2.0,.05),esc,em(u,1.0,W/2-.08));
  const P=(u,y,w)=>new THREE.Vector3().setFromMatrixPosition(em(u,y,w));
  for(const w of[-1,1])K.parede('cm',ar,{y0:H1,y1:H1+H2,L:L,hh:[.22,.36],ll:[.35,.9],esp:.6,red:.12,tor:.05,tom:.15,sem:w>0?11:12,de:(q,y)=>{const p=P(-L/2+q,y,w*W/2);return{p:[p.x,p.y,p.z],ry:GI+(w>0?0:PI)};},pula:(q,y,d,t)=>w>0&&Math.abs(q-L/2)<.6+d*.42&&y-t*.4<H1+2.6});
  K.poe(caixa(1.15,2.6,.05),esc,em(0,H1+1.3,W/2-.05));
  /* as pontas: um arco largo só, e uma varanda de madeira para fora, de onde se vêem as duas estradas */
  for(const f of[-1,1]){const u=f*(L/2-.3);arco(K,ar,em(u,H1,0,PI/2),3.4,2.0,.55,7+f*3);
   K.parede('pt',ar,{y0:H1,y1:H1+H2+HC,L:W,hh:[.22,.34],ll:[.35,.8],esp:.55,sem:f>0?21:22,pula:(q,y)=>{const s=Math.abs(q-W/2);return y>H1+H2+HC*(1-s/(W/2))-.1||(s<2.15&&(y<H1+2.0||Math.hypot(s,y-H1-2.0)<2.15));},de:(q,y)=>{const p=P(u,y,-W/2+q);return{p:[p.x,p.y,p.z],ry:GI+PI/2*f};}});
   K.poe(caixa(1.5,.14,4.2),tb,em(f*(L/2+.5),H1+.1,0));for(const s of[-1,1])K.poe(tora(1.6,.1,6,2),tb,em(f*(L/2+1.1),H1-.75,s*1.9,0));for(let k=0;k<7;k++)K.poe(tora(1.0,.04,5,2),tb,em(f*(L/2+1.18),H1+.65,-1.95+k*.65));K.poe(caixa(.08,.08,4.2),tb,em(f*(L/2+1.18),H1+1.15,0));}
  telhadoPlano(K,te,em(0,H1+H2-.03,0),L,W,HC,{beiral:.5});
  /* escada de fora até a porta de cima, de lajes sobre um muro */
  for(let k=0;k<17;k++){const t=k/16;K.inst('es',bloco(600+k%5,.06,.03),ar,em(0,H1*t+.08,W/2+.55+(1-t)*3.4).multiply(m4(0,0,0,0,1.6,.2,.46)),[.96,.96,.92]);}
  K.parede('em',ar,{y0:-.5,y1:H1,L:3.4,hh:[.24,.34],ll:[.3,.6],esp:.9,sem:30,de:(q,y)=>{const p=new THREE.Vector3().setFromMatrixPosition(em(0,y,W/2+.55+3.4-q));return{p:[p.x,p.y,p.z],ry:GI+PI/2};},pula:(q,y)=>y>H1*(1-q/3.4)+.15});
  /* lá dentro, em cima: o trono de pedra encostado na parede do meio */
  {const M=em(0,H1+.15,-W/2+.6);K.poe(caixa(1.2,.5,.7),ar,M.clone().multiply(m4(0,.25,0)));K.poe(caixa(1.2,1.6,.18),ar,M.clone().multiply(m4(0,.8,-.32)));for(const f of[-1,1])K.poe(caixa(.16,.8,.7),ar,M.clone().multiply(m4(f*.62,.55,0)));}
  K.poe(caixa(L-.8,.2,W-.8),arg,em(0,H1+.05,0));
  /* o feno embaixo e na porta, a meda do pastor fora */
  for(let i=0;i<6;i++)K.poe(caixa(r_(.8,1.3),r_(.4,.7),r_(.6,.9)),fn,em(L/2-3.6+r_(-1,1),.3,W/2-1.2+r_(-.4,.4),R()));
  meda(K,fn,vi,10,9,1.5,2.8);
  pedras(K,ar,90,()=>{const a=R()*6.28,d=11+R()*40,x=Math.cos(a)*d,z=Math.sin(a)*d;return trilha(x,z)<1?0:[x,z];},[.12,.7],7);
  await mataDe(K,'pinho',(x,z)=>trilha(x,z)>3&&hyp(x,z)>22,{n:110,r0:22,r1:150,h:[8,16]});
  for(let i=0;i<4;i++)corvo(K,pt,r_(-20,20),y0+r_(14,24),r_(-20,20),R()*6,1);
  capimDe(K,'pinho',(x,z)=>{if(hyp(x*.6,z)<6)return 0;return .7*ss(-.1,1,trilha(x,z))*ss(.3,.6,fbm(x*.1,z*.1,3)+.1);},{n:70000,r:60,h:.32});},
 vistas:K=>{const c=Math.cos(GI),s=Math.sin(GI),w=(u,y,v)=>[u*c+v*s,Y0+y,-u*s+v*c,1];return{chegada:{de:[-6,1.72,20],para:[0,4,0],fov:56,jog:[-3.6,14.6,PI+.2]},loggia:{de:[13.5,1.6,4.5],para:[6.6,5.4,3.4],fov:56},trono:{de:w(5.2,H1+1.75,1.4),para:w(0,H1+1.1,-W/2+.6),fov:66},longe:{de:[40,9,30],para:[0,4,0],fov:42}};}};
