/* 24. Encosta das Janelas: casas brancas de cal, empilhadas na encosta acima do lago, cada uma com uma fileira de janelas escuras de
   madeira e telhado de laje. A rua é uma escada. Os pescadores subiram quando a água levou a rua de baixo; no lago ainda se vêem as
   pontas das casas afogadas. Cada casa tem uma janela fechada com cal, a dos que a água levou. Uma janela acende numa casa vazia.
   Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,muroSeco,telhadoPlano}from'../kit2.js';
const AG=-14,inc=.30,/* subida por metro para o norte */chao=(x,z)=>-z*(z>0?.5:inc)+3*Math.sin(x*.035)+(fbm(x*.06,z*.06,3)-.5)*1.6,escada=(x,z)=>Math.abs(x-6*Math.sin(z*.05)-2)-1.2;
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
export default{p:[-1100,1950],quem:15,ondas:.8,sombra:[34,70],luz:{...LUZ.capim,sol:[-.55,.42,.72],forca:3.9},
 terra:(x,z,h)=>borda(x,z,h,50,64,(x,z,h)=>{/* a encosta desce para o sul até o lago; a margem de lá sobe de novo, devagar, e fecha a bacia */
  const y=chao(x,z),b=hyp(x/42,(z-28)/18),m=AG-3.5+Math.max(0,b-.75)*14+(fbm(x*.05,z*.05,3)-.5)*.8;
  return Math.max(AG-3+(fbm(x*.05,z*.05,3)-.5),y-ss(16,44,z)*Math.max(0,y-AG+2)*.6,m);}),
 async monta(K){
  K.escPedra=1.7;K.ag=AG;K.costa=(x,z)=>K.alt(x,z)-AG+5;const pd=await mat('pedra',{esc:1.2,cor:[.70,.66,.60],sat:.3,liquen:.5,musgo:.1,escorre:.4}),cal=await mat('reboco',{esc:1.0,cor:[1.26,1.23,1.16],sat:.4,escorre:.3,musgo:.04}),
   lz=await mat('rocha',{esc:.8,cor:[.50,.48,.46],sat:.2,liquen:.6,lado:1}),md=await mat('madeira',{esc:1.0,tri:0,cor:[.30,.24,.19],sat:.6}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.32,.26,.20]}),
   esc=await mat('lama',{esc:1,cor:[.04,.04,.04]}),luz=new THREE.MeshStandardMaterial({color:0x000000,emissive:0xffb060,emissiveIntensity:2.2}),pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7});
  await chaoDe(K,'capim',(x,z)=>{const y=K.alt(x,z);return[ss(.6,-.5,escada(x,z))*.8,ss(AG+1.2,AG+.2,y),0,.55];});
  K.agua(AG,{cor:[.030,.040,.036],op:.93,ond:.4});
    /* as casas: cada família fez a sua. Quatro feitios (cal com fileira de janelas, pedra nua com andar de madeira em balanço, alta de três andares,
     baixa com alpendre), cal de três tons, portadas de cor gasta, chaminés. Em toda casa, uma janela virada para o lago foi fechada com cal:
     é a dos que a água levou, e ninguém a abre. */
  const cal2=await mat('reboco',{esc:1.1,cor:[1.22,1.06,.82],sat:.6,escorre:.35,musgo:.05}),cal3=await mat('reboco',{esc:.9,cor:[.92,.94,.96],sat:.3,escorre:.45,musgo:.08}),
   lz2=await mat('rocha',{esc:.7,cor:[.40,.38,.37],sat:.2,liquen:.8,lado:1}),pv=await mat('madeira',{esc:1.0,tri:0,cor:[.22,.28,.26],sat:.5}),pr=await mat('madeira',{esc:1.0,tri:0,cor:[.36,.20,.16],sat:.5}),
   mc=await mat('tabua',{esc:1.1,tri:0,cor:[.34,.27,.21],sat:.5});const CAL=[cal,cal2,cal3],PORT=[md,pv,pr];
  semente(24);const casas=[];const casa=(x,z,ry,L,W,h,tipo,k,acesa)=>{const c=Math.cos(ry),s=Math.sin(ry),y0=Math.min(...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>K.alt(x+a*L/2*c+b*W/2*s,z-a*L/2*s+b*W/2*c)))-.2,E=(u,y,w,a=0,sx=1,sy=1,sz=1)=>m4(x+u*c+w*s,y0+y,z-u*s+w*c,ry+a,sx,sy,sz),hb=K.alt(x,z)-y0+1.2;
   const cm=CAL[k%3],po=PORT[(k>>1)%3],pedraSo=tipo===1,topo=tipo===1?h-2.2:h;
   K.parede('cb',pd,{y0:-.4,y1:pedraSo?topo:hb,L:2*(L+W),hh:[.2,.32],ll:[.3,.75],esp:.5,salto:0,gira:.01,sem:casas.length+3,de:(q,y)=>{let u,w,a;if(q<L){u=q-L/2;w=W/2;a=0;}else if(q<L+W){u=L/2;w=W/2-(q-L);a=PI/2;}else if(q<2*L+W){u=L/2-(q-L-W);w=-W/2;a=PI;}else{u=-L/2;w=-W/2+(q-2*L-W);a=-PI/2;}const p=E(u,y,w);const e=new THREE.Vector3().setFromMatrixPosition(p);return{p:[e.x,e.y,e.z],ry:ry+a};}});
   if(!pedraSo)K.poe(caixa(L,topo-hb,W),cm,E(0,hb+(topo-hb)/2,0));
   /* janela com verga, peitoril e portadas abertas */
   const jan=(u,yw,w,lw,lh,acende)=>{K.poe(caixa(lw,lh,.06),acende?luz:esc,E(u,yw,w+.01));K.poe(caixa(lw+.12,.08,.12),md,E(u,yw+lh/2+.05,w+.03));K.poe(caixa(lw+.16,.07,.16),pd,E(u,yw-lh/2-.05,w+.05));
    if(k%4!==3)for(const f of[-1,1])K.poe(caixa(lw*.52,lh,.04),po,E(u+f*(lw*.78),yw,w+.05,f*.5));else K.poe(caixa(.04,lh,.04),md,E(u,yw,w+.04));};
   const n=Math.max(2,Math.floor(L/(tipo===2?1.5:1.25)));
   if(tipo===0||tipo===2){for(let i=0;i<n;i++){const u=-L/2+(i+.5)*L/n;jan(u,topo-1.15,W/2,.62,.95,i===1&&acesa);if(tipo===2)jan(u,topo-2.75,W/2,.56,.86,0);}}
   if(tipo===3){jan(-L/4,topo-1.2,W/2,.7,.9,acesa);K.poe(caixa(L*.42,1.9,.3),esc,E(L/4,hb+.95,W/2-.12));for(const f of[0,1])K.poe(tora(2.0,.09,6,3),vi,E(L/4+(f?L*.21:-L*.21),hb+1.0,W/2+.2));K.poe(caixa(L*.5,.1,1.0),mc,E(L/4,hb+2.0,W/2+.4,0,1,1,1,.12,0));}
   if(tipo===1){/* andar de madeira em balanço, sobre mãos-francesas */const hm=2.2;K.poe(caixa(L+.7,hm,W+.5),mc,E(0,topo+hm/2,.1));for(let i=0;i<Math.floor(L/1.1);i++)K.poe(caixa(.08,hm,.04),vi,E(-L/2+.3+i*1.1,topo+hm/2,W/2+.37));
    for(const f of[-1,1])K.poe(caixa(.1,.9,.1),vi,E(f*L*.35,topo-.35,W/2+.18,0,1,1,1,-.6,0));for(let i=0;i<n;i++){const u=-L/2+(i+.5)*L/n;K.poe(caixa(.5,.7,.06),i===0&&acesa?luz:esc,E(u,topo+1.2,W/2+.37));}
    jan(L/4,1.6+hb,W/2,.34,.5,0);}
   if((tipo===0||tipo===2)&&topo-hb>3.5)for(let i=0;i<n-1;i++){const u=-L/2+(i+1)*L/n;K.poe(caixa(.5,.7,.05),esc,E(u,hb+1.1,W/2+.01));}
   const hR=tipo===1?topo+2.2:topo;if(tipo!==3)K.poe(caixa(.9,1.9,.07),(k%5===2)?pr:md,E(-L/2+1.2,hb-1.0+.95,W/2+.04));
   /* a janela fechada com cal, virada para o lago */{const u=L/2-.8,yb=tipo===1?topo+1.2:topo-1.15;K.poe(caixa(.66,.98,.05),pedraSo?cal3:cm,E(u,yb,W/2+.02));K.poe(caixa(.78,.08,.1),pd,E(u,yb-.53,W/2+.04));}
   const rm=k%3===1?lz2:lz;telhadoPlano(K,rm,E(0,hR-.02,tipo===1?.1:0),tipo===1?L+.7:L,tipo===1?W+.5:W,tipo===3?1.2:tipo===2?2.1:r_(1.4,1.9),{beiral:tipo===3?.5:.75,quatro:1});
   if(k%3!==2)K.poe(caixa(.55,1.3,.55),pedraSo?pd:cm,E(-L/2+.7+((k*7)%3)*.9,hR+.7,-W/4));
   casas.push([x,z,Math.max(L,W)/2+.6]);};
  let kk=0;for(let row=0;row<7;row++){const z0=-8-row*5.4-(row%3)*.8;let x=-36+(row%2)*3.2+r_(-1,2);while(x<38){const tipo=[0,1,0,2,3,0,1,2][(kk*5+row*3)%8],L=tipo===3?r_(5.0,6.2):tipo===2?r_(5.2,6.4):r_(5.6,7.6),W=tipo===2?r_(5.0,6.0):r_(4.4,5.6);
    if(escada(x,z0)<3.2+L/2||R()<.12){x+=r_(3,5);continue;}const h=(tipo===2?r_(7.6,8.6):tipo===3?r_(4.4,5.2):r_(5.6,7.0))+row*.15;casa(x,z0+r_(-.9,.9),r_(-.08,.08)+.05*Math.sin(x*.1),L,W,h,tipo,kk,row===3&&kk%7===2);x+=L+r_(1.2,3.0);kk++;}}
  /* a escada de pedra entre as casas, com muro de arrimo */
  for(let z=4;z>-48;z-=.34){const x=6*Math.sin(z*.05)+2;K.inst('dg',bloco(580+(z*7|0)%5,.06,.03),pd,m4(x,K.alt(x,z)-.06,z,0,2.2,.18,.42),[.92,.92,.88]);}
  muroSeco(K,pd,[[-40,-3],[-20,-2],[0,-2.5],[20,-2],[40,-3]],1.4,.7,{sem:6,esc:1.8});
  /* as casas afogadas: as pontas dos telhados no lago */
  for(const[x,z]of[[-12,34],[3,38],[16,35]]){const y=AG-.35;telhadoPlano(K,lz,m4(x,y-.3,z,.05),6,5,1.1,{beiral:.4,quatro:1});K.poe(caixa(6,1.2,5),cal,m4(x,y-.9,z,.05));}
  /* a burra da água, varal, gente */
  pedras(K,pd,160,()=>{const a=R()*6.28,d=10+R()*60,x=Math.cos(a)*d,z=Math.sin(a)*d;return casas.some(([cx,cz,r])=>hyp(x-cx,z-cz)<r)||K.alt(x,z)<AG+.3?0:[x,z];},[.12,.7],7);
  await mataDe(K,'capim',(x,z)=>z<-50||(z>-4&&K.alt(x,z)>AG+1),{n:24,r0:40,r1:150});
  for(let i=0;i<6;i++)corvo(K,pt,r_(-40,40),r_(10,40),r_(-50,10),R()*6,1);
  capimDe(K,'capim',(x,z)=>{if(casas.some(([cx,cz,r])=>hyp(x-cx,z-cz)<r))return 0;return K.alt(x,z)<AG+.4?0:ss(-.1,1,escada(x,z))*(.4+.5*ss(.3,.6,fbm(x*.1,z*.1,3)));},{n:90000,r:70,h:.36});},
 vistas:{chegada:{de:[-6,AG+2.5,40,1],para:[0,6,-20,1],fov:52},escada:{de:[4.8,1.65,2],para:[1,5,-22],fov:62},janelas:{de:[-8,1.7,-3],para:[-8,5,-30],fov:56},margem:{de:[6,2.2,60],para:[0,AG+2,20,1],fov:55},lago:{de:[30,AG+12,38,1],para:[-4,2,-16,1],fov:46}}};
