/* 35. Ermida dos Dois Lados: ermida quadrada de arenito na areia, porta em arco meio de ferradura, meio em ogiva, com duas fechaduras e a madeira queimada
   embaixo, de quando puseram fogo. Dentro, uma coluna só que se abre em oito nervuras como palmeira. Fora, o cocho e o poço onde o casal
   dá água a quem passa, de um povo ou de outro. Forma própria do Barathrum: a porta é metade ferradura, metade ogiva, e as nervuras alternam a pedra clara e a escura. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,caixaFaixas,telhadoPlano,muroSeco}from'../kit2.js';
const GI=-.3,L=8.4,W=8.0,H=5.2,estrada=(x,z)=>Math.abs(z-24-5*Math.sin(x*.025))-2.0;
export default{p:[2974,2938],quem:19,ondas:1.0,sombra:[24,48],luz:{...LUZ.areia,sol:[-.66,.56,.50]},
 terra:(x,z,h)=>{const d=hyp(x,z);return h*ss(12,60,d)*.8+(fbm(x*.07,z*.07,3)-.5)*1.1*ss(7,13,d)+.6*Math.sin(x*.05+z*.03)*ss(14,40,d);},
 async monta(K){
  const ar=await mat('pedra',{esc:1.1,cor:[.90,.74,.54],sat:.6,liquen:.25,escorre:.5,rel:1.1}),a2=await mat('pedra',{esc:1.1,cor:[.62,.50,.40],sat:.5,liquen:.25,escorre:.4,rel:1.1}),tl=await mat('alven',{esc:.6,cor:[.74,.46,.32],sat:.6}),arg=await mat('alven',{esc:2,cor:[.62,.50,.38]}),
   rb=await mat('reboco',{esc:.8,cor:[.94,.88,.78],sat:.4,escorre:.4}),pm=await mat('reboco',{esc:.5,cor:[.72,.34,.22],sat:.7}),ca=await mat('madeira',{esc:1.0,tri:0,cor:[.40,.30,.22],sat:.6}),qm=await mat('madeira',{esc:1.0,tri:0,cor:[.08,.07,.06]}),
   fe=await mat('ferro',{esc:.6,cor:[.20,.18,.16],metal:.5,rug:.6}),esc=await mat('lama',{esc:1,cor:[.05,.045,.04]}),ag2=await mat('lama',{esc:.6,cor:[.06,.07,.07]}),vi=await mat('viga',{esc:1.2,tri:0,cor:[.46,.38,.30]}),pt=await mat('ferro',{esc:.5,cor:[.08,.08,.09],rug:.7});
  await chaoDe(K,'areia',(x,z)=>[Math.max(ss(.8,-.6,estrada(x,z)),ss(1.2,-1,hyp(x-1,z-7)-4)*.7,ss(1,.2,Math.abs(x-1-1.5*Math.sin(z*.3)))*ss(8,11,z)*ss(25,21,z)*.7),0,0,.6]);
  /* as paredes: arenito em fiadas, sem tijolo; a porta em ferradura fica na face sul */
  const{y0,em}=caixaFaixas(K,ar,ar,{x:0,z:0,ry:GI,L,W,h:H,ft:0,sem:6,nome:'er',vaos:[[L/2,0,1.6,2.9],[1.4,3.0,.24,.9]]});
  /* a ferradura: aduelas que passam do meio círculo, ombreiras, e a porta de duas folhas com a parte de baixo queimada */
  {const r=.8,yc=2.15,n=17;semente(2);/* metade de cada povo: à esquerda a ferradura, à direita a ogiva; as duas se encontram no alto */const R1=r+.18,K1=1.34,pc=-.4*R1,RP=1.4*R1,fm=Math.acos(-pc/RP);
   const pon=[];for(let i=0;i<=9;i++){const a=PI/2+i/9*.78*PI;pon.push([Math.cos(a)*R1,yc+Math.sin(a)*R1*(a<PI?K1:1)]);}const pon2=[];for(let i=0;i<=8;i++){const f=fm-i/8*(fm+.14);pon2.push([pc+Math.cos(f)*RP,yc+Math.sin(f)*RP]);}
   for(const P of[pon,pon2])for(let i=0;i<P.length-1;i++){const[x0,y0b]=P[i],[x1,y1]=P[i+1],a=Math.atan2(y1-y0b,x1-x0);K.inst('ad',bloco(620+i%6,.05,.03),P===pon?ar:a2,em((x0+x1)/2,(y0b+y1)/2,W/2+.03,0).multiply(m4(0,0,0,0,1,1,1,0,a)).multiply(m4(0,0,0,0,Math.hypot(x1-x0,y1-y0b)-.02,.36,.62)),[1,.98,.95]);}
   const g=new THREE.CircleGeometry(r,32,-.28*PI,1.56*PI+.02);K.poe(g,esc,em(0,yc,W/2-.2));K.poe(caixa(1.25,yc-.4,.04),esc,em(0,(yc-.4)/2,W/2-.2));
   for(const f of[-1,1]){K.poe(caixa(.6,2.0,.08),ca,em(f*.31,1.0+.15,W/2+.02));K.poe(caixa(.6,.55,.085),qm,em(f*.31,.3,W/2+.025));K.poe(caixa(.12,.18,.04),fe,em(f*.12,1.15,W/2+.08));K.poe(new THREE.TorusGeometry(.06,.012,6,14),fe,em(f*.12,1.0,W/2+.1));}}
  /* reboco de cal por dentro, e a palmeira: coluna e oito nervuras que vão ao alto das paredes */
  {const g=new THREE.PlaneGeometry(L-.8,W-.8).rotateX(PI/2);rb.side=THREE.DoubleSide;K.poe(g,rb,em(0,H-.05,0));K.poe(new THREE.PlaneGeometry(L-.8,W-.8).rotateX(-PI/2),arg,em(0,.06,0));}
  {const yb=0,hc=4.3,c=em(0,yb,0);K.poe(new THREE.CylinderGeometry(.38,.44,hc,20),ar,c.clone().multiply(m4(0,hc/2,0)));
   for(let k=0;k<8;k++){const a=k*PI/4,ex=Math.cos(a)*(L/2-.6)*(k%2?1.2:1),ez=Math.sin(a)*(W/2-.6)*(k%2?1.2:1),q=new THREE.QuadraticBezierCurve3(V(0,hc,0),V(ex*.35,hc+1.1,ez*.35),V(Math.max(-L/2+.6,Math.min(L/2-.6,ex)),H-.3,Math.max(-W/2+.6,Math.min(W/2-.6,ez))));K.poe(new THREE.TubeGeometry(q,14,.13,8,false),k%2?a2:ar,c);}
   /* pintura apagada nas paredes de dentro: caça, palmeira, camelo */
   const cv=document.createElement('canvas');cv.width=512;cv.height=256;const g=cv.getContext('2d');g.fillStyle='#efe4d0';g.fillRect(0,0,512,256);g.globalAlpha=.32;g.fillStyle='#8a3a22';for(let i=0;i<4;i++){const x=70+i*120;g.beginPath();g.ellipse(x,160,34,12,0,0,7);g.fill();for(const d of[-24,-14,16,26])g.fillRect(x+d,165,4,30);g.beginPath();g.moveTo(x+28,154);g.lineTo(x+44,128);g.lineTo(x+52,132);g.lineTo(x+36,160);g.fill();}g.fillStyle='#3a4a2a';g.fillRect(250,60,8,70);for(let k=0;k<6;k++){g.save();g.translate(254,60);g.rotate(k*1.05);g.fillRect(0,-3,40,6);g.restore();}
   const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;K.poe(new THREE.PlaneGeometry(L-1.3,2.4),new THREE.MeshStandardMaterial({map:tx,roughness:.9}),em(0,2.6,-W/2+.61));}
  /* telhado de telha em quatro águas, beiral curto */
  telhadoPlano(K,tl,em(0,H-.03,0),L,W,1.6,{beiral:.3,quatro:1});
  /* a cabeceira: capelinha quadrada no leste, mais baixa */
  {const{em:ec}=caixaFaixas(K,ar,ar,{x:-(L/2+1.6)*Math.cos(GI),z:(L/2+1.6)*Math.sin(GI),ry:GI,L:3.2,W:3.6,h:3.8,ft:0,sem:7,nome:'cb'});telhadoPlano(K,tl,ec(0,3.77,0),3.2,3.6,1.0,{beiral:.25,quatro:1});}
  /* o poço e o cocho de pedra, o balde, a corda */
  {const cx=4.5,cz=9.5,y=K.alt(cx,cz)-.08;K.parede('po',ar,{y0:-.2,y1:.8,L:2*PI*.9,hh:[.2,.28],ll:[.4,.7],esp:.3,sem:9,de:(s,yy)=>({p:[cx+Math.cos(s/.9)*.9,y+yy,cz+Math.sin(s/.9)*.9],ry:PI/2-s/.9})});K.poe(new THREE.CircleGeometry(.72,20).rotateX(-PI/2),ag2,m4(cx,y+.4,cz));
   for(const f of[-1,1])K.poe(tora(1.8,.06,6,2),vi,m4(cx+f*1.0,y+.9,cz));K.poe(tora(2.2,.05,6,2),vi,m4(cx,y+1.75,cz,0,1,1,1,0,PI/2));
   K.poe(caixa(2.4,.5,.7),ar,m4(cx-3.2,K.alt(cx-3.2,cz+.4)+.15,cz+.4,.2));K.poe(caixa(2.1,.06,.45),ag2,m4(cx-3.2,K.alt(cx-3.2,cz+.4)+.38,cz+.4,.2));}
  /* fora: palmeiras baixas não; tamargueiras, muro de pedra seca, as marcas de fogo na soleira */
  muroSeco(K,ar,[[-20,-16],[-8,-20],[8,-19],[18,-12]],1.0,.6,{sem:3});
  pedras(K,ar,140,()=>{const a=R()*6.28,d=12+R()*50,x=Math.cos(a)*d,z=Math.sin(a)*d;return estrada(x,z)<1?0:[x,z];},[.12,.7],7);
  await mataDe(K,'areia',(x,z)=>estrada(x,z)>3&&hyp(x,z)>16,{n:10,r0:18,r1:120});
  for(let i=0;i<3;i++)corvo(K,pt,r_(-20,20),y0+r_(14,22),r_(-20,20),R()*6,1);
  capimDe(K,'areia',(x,z)=>{if(Math.abs(x)<7&&Math.abs(z)<7)return 0;return .6*ss(-.1,1,estrada(x,z))*ss(.35,.65,fbm(x*.1,z*.1,3)+.05);},{n:50000,r:56,h:.26});},
 vistas:{chegada:{de:[5,1.72,22],para:[0,3,0],fov:54,jog:[3.4,16.6,PI+.2]},porta:{de:[-.4,1.6,8.0],para:[-1.1,1.9,3.8],fov:52},palmeira:{de:[1.6,1.55,1.8],para:[-.2,4.3,-.8],fov:76},longe:{de:[-34,6,30],para:[0,3,0],fov:42}}};
