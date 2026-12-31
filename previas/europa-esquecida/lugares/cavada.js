/* 26. Cidade Cavada: paredão de arenito aberto em cinco andares de janelas, portas e túneis; a fachada da igreja talhada no fundo;
   metade da frente caiu num tremor e deixou os quartos à vista, com o leque de pedra embaixo. Fugidos, monges e um bando, cada um num andar. Forma própria do Barathrum. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,rochaVertical,escada,telhadoPlano}from'../kit2.js';
/* no jogo o chão do lugar volta ao chão da ilha antes da beira do quadrado gravado */
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
const P=[[-200,6],[-40,-4],[-14,-10],[12,-8],[40,-12],[200,0]],HC=s=>30+3*Math.sin(s*.05)+2*noise(s*.1,3),S0=hyp(160,10);
const cz=x=>{for(let i=1;i<P.length;i++)if(x<=P[i][0]){const t=(x-P[i-1][0])/(P[i][0]-P[i-1][0]);return mix(P[i-1][1],P[i][1],t);}return P[P.length-1][1];};
/* andares: janelas pequenas e portas; a parte caída (s entre 28 e 44) abre quartos inteiros */
const VAOS=(()=>{semente(26);const L=[];for(let a=0;a<5;a++){const y=1.2+a*4.6;for(let s=4;s<74;s+=r_(3.2,6.5)){if(s>27&&s<45&&a>=1&&a<=3)continue;const porta=R()<.35;L.push([S0+s,y+(porta?0:1.1),porta?1.2:.8,porta?2.1:.9,porta?4.2:2.4]);}}
  for(const[s,a]of[[30,1],[36,1],[42,1],[31,2],[38,2],[34,3]])L.push([S0+s,1.2+a*4.6,5.2,3.4,4.6]);L.push([S0+56,0,3.2,4.2,8]);return L;})();
export default{p:[4182,2152],quem:13,ondas:.6,sombra:[30,60],luz:{...LUZ.areia,sol:[-.50,.50,.70]},
 terra:(x,z,h)=>borda(x,z,h,30,54,(x,z,h)=>{const c=cz(x),d=z-c;let y=mix(.4+(fbm(x*.06,z*.06,3)-.5)*1.4+.5*ss(24,2,d),HC(x+200)-.2+(fbm(x*.05,z*.05,3)-.5)*1.2,ss(-3.6,-6,d));
   /* o leque de pedra caída na frente da parte que ruiu */const q=hyp((x-(-6))/1.6,(d-3)/1.0);y+=2.6*Math.max(0,1-q/10)**1.4;return y+h*.12*ss(30,80,Math.abs(d));}),
 async monta(K){
  const ar=await mat('rocha',{esc:1.6,cor:[1.0,.84,.64],sat:.5,escorre:.25,liquen:.15}),ard=await mat('rocha',{esc:1.0,cor:[.66,.52,.40],sat:.5,escorre:0,lado:1}),
   md=await mat('madeira',{esc:1.3,tri:0,cor:[.58,.50,.42]}),tb=await mat('tabua',{esc:1.1,tri:0,cor:[.60,.54,.46]}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7}),pano=await mat('reboco',{esc:.5,cor:[.56,.40,.28],sat:.8,lado:1});
  await chaoDe(K,'areia',(x,z)=>[ss(.8,-.4,Math.abs(z-cz(x)-6-2*Math.sin(x*.08))-1.1),0,ss(5,.5,z-cz(x))*.7,.30]);
  const{pt:em,base,off}=rochaVertical(K,ar,ard,{P,h:HC,vaos:VAOS,sem:11,inclina:.05,camada:1.3,rugo:.9,yb:Math.min(...P.slice(1,5).map(([x,z])=>K.alt(x,z+2)))-.8,
   lisos:[[S0+56,0,7,7.5],[S0+36,2,20,18]]});
  /* a fachada da igreja: arco de entrada, duas colunas e frontão talhados na rocha alisada */
  {const s=S0+56,[x,z,ux,uz]=em(s),ry=Math.atan2(-uz,ux),n=off(s,2)+.02,o=(a,y,b=0)=>[x-uz*(n+b)+ux*a,base+y,z+ux*(n+b)+uz*a];
   for(const f of[-1,1]){K.poe(new THREE.CylinderGeometry(.28,.32,4.6,14),ar,m4(...o(f*2.3,2.3,.25),ry));K.poe(caixa(.8,.3,.8),ar,m4(...o(f*2.3,4.75,.25),ry));}
   K.poe(caixa(6.0,.45,.6),ar,m4(...o(0,5.1,.2),ry));{const g=new THREE.CylinderGeometry(.01,.01,.5,3);const s2=new THREE.Shape();s2.moveTo(-3,0);s2.lineTo(3,0);s2.lineTo(0,1.4);s2.closePath();const q=new THREE.ExtrudeGeometry(s2,{depth:.4,bevelEnabled:false});q.translate(0,0,-.2);K.poe(q,ar,m4(...o(0,5.33,.2),ry));}
   K.poe(new THREE.TorusGeometry(1.75,.12,8,24,PI),ar,m4(...o(0,4.2-1.75+.0,.05),ry));}
  /* varandas de tábua nos quartos expostos, escadas de mão entre andares, pano estendido */
  for(const[s,a]of[[30,1],[38,2]]){const[x,z,ux,uz]=em(S0+s),ry=Math.atan2(-uz,ux),y=base+1.2+a*4.6,n=off(S0+s,y-base)+.6;K.poe(caixa(4.4,.08,1.3),tb,m4(x-uz*n,y-.05,z+ux*n,ry));for(const f of[-2,0,2])K.poe(tora(1.6,.06,6,3),md,m4(x-uz*(n+.5)+ux*f,y-.8,z+ux*(n+.5)+uz*f,ry,1,1,1,.5,0));}
  for(const[s,a]of[[9,0],[17,1],[52,0],[61,1],[66,2]]){const[x,z,ux,uz]=em(S0+s),y0=a?base+1.2+(a)*4.6:K.alt(x-uz*2,z+ux*2),y1=base+1.2+(a+1)*4.6+.3,n0=off(S0+s,a*4.6+1)+(a?.4:2.2),n1=off(S0+s,(a+1)*4.6+1.2)+.35;escada(K,md,[x-uz*n0,y0-.05,z+ux*n0],[x-uz*n1,y1,z+ux*n1]);}
  {const[x,z,ux,uz]=em(S0+33),y=base+1.2+4.6;const g=new THREE.PlaneGeometry(1.4,1.0,6,4),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*3)*.05);K.poe(g,pano,m4(x-uz*1.4,y+1.6,z+ux*1.4,Math.atan2(-uz,ux)));}
  /* adega: porta de tábua no pé do paredão; pedra do tremor espalhada */
  {const v=VAOS.find(q=>q[1]===0||q[1]===1.2);}
  pedras(K,ar,420,()=>{const x=r_(-26,14),z=cz(x)+r_(1,12),q=hyp((x+6)/1.6,(z-cz(x)-3));return R()<ss(11,2,q)?[x,z]:0;},[.3,1.6],13);
  pedras(K,ar,160,()=>{const x=r_(-60,60),z=cz(x)+r_(1,8);return[x,z];},[.2,.9],14);
  for(let i=0;i<6;i++)corvo(K,pt,r_(-30,30),base+r_(28,40),r_(-16,0),R()*6,1);
  await mataDe(K,'areia',(x,z)=>z-cz(x)>14,{n:10,r0:24,r1:120});
  gente(K,[]);
  capimDe(K,'areia',(x,z)=>{const d=z-cz(x);if(d<2)return d<-8?.3:0;return .25+.55*ss(.3,.65,fbm(x*.09,z*.09,3));},{n:60000,r:70,h:.28});},
 vistas:K=>{const A=(x,z,h)=>[x,K.alt(x,z)+h,z,1];return{chegada:{de:[2,1.72,34],para:A(0,-9,12),fov:60,jog:[4.5,27,PI+.15]},quartos:{de:[-8,1.6,10],para:A(-5,-9,9),fov:60,jog:[-6.2,7.4,PI+.2]},igreja:{de:[17,1.6,4],para:A(18,-9,3.2),fov:58,jog:[16,0.4,PI]},longe:{de:[-60,10,50],para:A(0,-9,12),fov:44}};}};
