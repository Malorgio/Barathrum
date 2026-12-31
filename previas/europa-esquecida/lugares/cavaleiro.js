/* 22. O Cavaleiro: no alto do paredão, um homem a cavalo com um galho de três pontas erguido, o cão correndo na frente e um corvo em cima,
   talhados na rocha e gastos de chuva. O rosto do homem não gastou: foi tirado a talhadeira. Embaixo, pedra caída e ninguém acampado;
   em cima, a trilha do bando. Forma própria do Barathrum: o galho é a árvore do povo, e ninguém sabe quem o ergueu. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente}from'../comum.js';
import{talha}from'../pecas.js';
import{LUZ,chaoDe,capimDe,mataDe,pedras,corvo,gente,rochaVertical}from'../kit2.js';
/* no jogo o chão do lugar volta ao chão da ilha antes da beira do quadrado gravado */
const borda=(x,z,h,a,b,f)=>mix(f(x,z,h),h,ss(a,b,Math.max(Math.abs(x),Math.abs(z))));
const P=[[-200,0],[-30,-9],[0,-12],[28,-10],[200,-2]],HC=s=>26+4*Math.sin(s*.05)+3*noise(s*.08,2),S0=hyp(170,9)+hyp(30,3);/* s do relevo */
const cz=x=>{for(let i=1;i<P.length;i++)if(x<=P[i][0]){const t=(x-P[i-1][0])/(P[i][0]-P[i-1][0]);return mix(P[i-1][1],P[i][1],t);}return P[P.length-1][1];};
const trilha=(x,z)=>Math.abs(z-14-4*Math.sin(x*.04))-1.1;
/* o relevo: cavaleiro para a direita com o galho de três pontas erguido, o cão na frente, o corvo em cima; o rosto é um buraco irregular */
const RELEVO=(g,w,h)=>{const poly=(P)=>{g.beginPath();g.moveTo(...P[0]);for(const q of P.slice(1))g.lineTo(...q);g.closePath();g.fill();},perna=(x0,y0,x1,y1,x2,y2,l=.10)=>{g.lineWidth=l;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(x1,y1,x2,y2);g.stroke();};
  g.save();g.translate(w*.36,h*.92);g.scale(h*.58,h*.58);
  /* cavalo a passo para a direita */g.beginPath();g.ellipse(0,-.56,.46,.20,0,0,7);g.fill();g.beginPath();g.ellipse(.30,-.60,.20,.19,0,0,7);g.fill();g.beginPath();g.ellipse(-.30,-.58,.21,.20,0,0,7);g.fill();
  poly([[.30,-.70],[.42,-.98],[.52,-1.06],[.60,-1.02],[.52,-.80],[.46,-.56]]);g.beginPath();g.ellipse(.66,-1.0,.17,.075,.55,0,7);g.fill();poly([[.55,-1.1],[.58,-1.18],[.62,-1.08]]);
  perna(.36,-.48,.42,-.25,.50,-.02);perna(.24,-.46,.22,-.24,.30,-.40,.10);perna(.30,-.40,.36,-.22,.30,0,.09);perna(-.30,-.45,-.40,-.25,-.36,0);perna(-.18,-.45,-.08,-.25,-.16,-.02,.09);
  g.lineWidth=.08;g.beginPath();g.moveTo(-.46,-.62);g.quadraticCurveTo(-.72,-.55,-.66,-.20);g.stroke();
  /* o homem: tronco, perna no flanco, braço com a lança; a cabeça sem rosto */poly([[-.10,-.74],[.10,-.74],[.12,-1.10],[.04,-1.18],[-.06,-1.18],[-.12,-1.08]]);perna(.02,-.76,.12,-.60,.06,-.38,.10);
  g.beginPath();g.arc(.0,-1.30,.11,0,7);g.fill();
  /* o braço erguido com o galho de três pontas, a árvore do povo */perna(.06,-1.06,.20,-1.20,.22,-1.42,.07);g.lineWidth=.08;g.beginPath();g.moveTo(.22,-1.36);g.lineTo(.24,-1.86);g.stroke();g.lineWidth=.06;
  for(const[dx,dy,y0]of[[-.30,-1.88,-1.56],[.32,-1.92,-1.60],[-.20,-2.10,-1.74],[.22,-2.12,-1.78]]){g.beginPath();g.moveTo(.24,y0);g.quadraticCurveTo(.24+dx*.3,y0-.16,.24+dx,dy);g.stroke();}
  /* o cão correndo na frente do cavalo */g.beginPath();g.ellipse(.98,-.30,.24,.09,-.10,0,7);g.fill();g.beginPath();g.arc(1.22,-.40,.09,0,7);g.fill();poly([[1.24,-.47],[1.30,-.58],[1.33,-.44]]);
  perna(.84,-.28,.78,-.18,.72,-.06,.07);perna(.94,-.26,1.0,-.14,.94,-.02,.07);perna(1.08,-.30,1.16,-.16,1.22,-.04,.07);g.lineWidth=.06;g.beginPath();g.moveTo(.76,-.32);g.quadraticCurveTo(.66,-.42,.62,-.30);g.stroke();
  /* o corvo em cima, asas abertas */poly([[-.62,-1.52],[-.36,-1.62],[-.20,-1.80],[-.30,-1.58],[-.12,-1.56],[-.34,-1.50],[-.30,-1.36],[-.44,-1.50]]);
  /* o rosto tirado: buraco irregular onde era a cara */g.fillStyle='#000';g.beginPath();for(let i=0;i<14;i++){const a=i/14*6.28,r=.10+.03*Math.sin(i*2.7);g.lineTo(.02+Math.cos(a)*r,-1.30+Math.sin(a)*r);}g.fill();g.restore();
  g.fillStyle='#fff';g.globalAlpha=.35;for(let i=0;i<3;i++)for(let k=0;k<5+i*2;k++)g.fillRect(w*(.04+k*.022),h*(.10+i*.08),w*.006,h*.05);g.globalAlpha=1;};
export default{p:[1456,726],quem:11,ondas:.8,sombra:[30,60],luz:{...LUZ.mata,sol:[-.62,.42,.66],cobre:.62},
 terra:(x,z,h)=>borda(x,z,h,30,54,(x,z,h)=>{const c=cz(x),d=z-c;let y=mix(.3+(fbm(x*.06,z*.06,3)-.5)*1.4+.6*ss(24,2,d),HC(x+200)-.2+(fbm(x*.05,z*.05,3)-.5)*1.2,ss(-3.4,-5.8,d));return y+h*.15*ss(30,80,Math.abs(d));}),
 async monta(K){
  const rc=await mat('rocha',{esc:1.8,cor:[.86,.82,.74],sat:.3,escorre:.4,liquen:.6,musgo:.15}),rd=await mat('rocha',{esc:1.2,cor:[.84,.80,.72],sat:.3,liquen:.5,musgo:.1}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7});
  await chaoDe(K,'mata',(x,z)=>[ss(.6,-.5,trilha(x,z)),0,ss(5,.5,z-cz(x))*.8,.5]);
  const{pt:em,base,off}=rochaVertical(K,rc,rd,{P,h:HC,sem:5,inclina:.06,camada:1.6,rugo:.8,yb:Math.min(...P.slice(1,4).map(([x,z])=>K.alt(x,z+2)))-.8,
   vaos:[],lisos:[[S0,13.0,9.2,6.6]]});
  /* o painel do relevo: a face alisada um pouco à frente da rocha, a 14 m do chão */
  {const s=S0,y=13.5,[x,z,ux,uz]=em(s),n=off(s,y+2)-.12,ry=Math.atan2(-uz,ux),g=talha(8.0,5.6,.55,RELEVO,80);K.poe(g,rd,m4(x-uz*n,base+y+2.2,z+ux*n,ry,1,1,1,-.06,0));
   for(let i=0;i<5;i++){K.poe(bloco(500+i,.1,.06),rd,m4(x-uz*(n-.2)+ux*(i-2)*1.4,base+y-.25,z+ux*(n-.2)+uz*(i-2)*1.4,ry,1.45,.36,.7));}}
  /* a trilha do bando em cima: marco de pedras empilhadas na borda */
  {const s=S0+9,[x,z,ux,uz]=em(s),y=K.alt(x+uz*3,z-ux*3);for(let i=0;i<6;i++)K.poe(bloco(520+i,.14,.08),rd,m4(x+uz*3,y+.2+i*.32,z-ux*3,R()*3,.8-i*.1,.34,.7-i*.08));}
  /* o que caiu: pedras grandes no pé, umas com marca de talhadeira */
  pedras(K,rd,220,()=>{const x=r_(-40,40),z=cz(x)+r_(1,10);return R()<ss(12,1,z-cz(x))?[x,z]:0;},[.3,1.8],7);
  pedras(K,rd,140,()=>{const a=R()*6.28,d=24+R()*60;return[Math.cos(a)*d,Math.sin(a)*d+14];},[.15,.8],8);
  for(let i=0;i<5;i++)corvo(K,pt,r_(-20,20),base+r_(24,36),r_(-14,0),R()*6,1);
  await mataDe(K,'mata',(x,z)=>z-cz(x)>9&&trilha(x,z)>3,{n:40,r0:22,r1:140});
  gente(K,[]);
  capimDe(K,'mata',(x,z)=>{const d=z-cz(x);if(d<1.4)return d<-7?.5:0;return ss(-.1,1,trilha(x,z))*(.35+.65*ss(.25,.6,fbm(x*.11,z*.11,3)));},{n:100000,r:70,h:.38});},
 vistas:K=>{const A=(x,z,h)=>[x,K.alt(x,z)+h,z,1];return{trilha:{de:[-26,1.72,18],para:A(0,-10,14),fov:52,jog:[-21,15.5,2.6]},embaixo:{de:[3,1.6,2],para:A(.4,-12,16.5),fov:54,jog:[1.2,-.4,PI]},relevo:{de:A(2.5,9,1.6),para:A(0,-12,16.0),fov:24},longe:{de:[60,6,60],para:A(0,-12,10),fov:40}};}};
