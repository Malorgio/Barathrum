/* 19. Campo dos Sem-Povo: pedras tumulares de um povo que não deixou casa. Referência: Radimlja e os stećci. */
import{THREE,V,PI,R,r_,m4,mix,ss,cl,fbm,noise,hyp,mat,bloco,caixa,tora,semente,mataLonge}from'../comum.js';
import{talha,fig,face,pedras,corvo,arvores,mataAbeto,tumulo,ovelha,muroSeco}from'../pecas.js';
const trilha=(x,z)=>Math.abs(x+7.5-3*Math.sin(z*.06))-1.0;
export default{p:[2130,-290],quem:2,ondas:1.2,sombra:[22,44],
 luz:{sol:[-.78,.36,.42],cor:[1,.87,.68],forca:4.1,zen:[.16,.23,.34],hor:[.62,.62,.60],nuv:[[.20,.22,.25],[.80,.77,.71]],cobre:.50,bruma:.0006},
 terra:(x,z,h)=>{const d=hyp(x,z);return h*mix(.35,1,ss(14,60,d))+(fbm(x*.12,z*.12,3)-.5)*.7;},
 async monta(K){
  const cal=await mat('pedra',{esc:2.1,cor:[.88,.87,.81],sat:.28,liquen:.85,musgo:.20,escorre:.45,rel:1.3}),nov=await mat('pedra',{esc:1.3,cor:[1.12,1.08,.98],sat:.2,escorre:0}),pd=await mat('rocha',{esc:1.3,cor:[.86,.86,.80],sat:.2,liquen:.7,musgo:.2}),la=await mat('neve',{esc:.35,cor:[.60,.54,.44],rug:1}),pele=await mat('lama',{esc:.4,cor:[.22,.18,.15]}),md=await mat('madeira',{esc:1.2,tri:0,cor:[.6,.52,.44]}),pt=await mat('ferro',{esc:.5,cor:[.09,.09,.10],rug:.7});
  await K.chao({fotos:{base:'relva',verde:'mata',caminho:'terra',pedra:'rocha'},tons:{base:[.56,.50,.33],verde:[.60,.66,.40],pedra:[.62,.62,.57]},mascara:(x,z)=>{const d=hyp(x,z);return[ss(.6,-.5,trilha(x,z)),0,ss(.60,.78,fbm(x*.09+5,z*.09,3))*.8,.58];}});
  /* cada pedra: [x,z,ry,forma,l,h,p,tomba] */
  const P=[],por=(x,z,ry,f,l,h,p,des={},rz=0,rx=0)=>{const y=K.alt(x,z)-.10,agua=f===2?h*.34:f===1?.05:0,B=m4(x,y,z,ry,1,1,1,rx+(R()-.5)*.05,rz+(R()-.5)*.06),abre=f===0?.04:.15,k=P.length+3;P.push([x,z,Math.max(l,p)]);
   K.poe(tumulo(k,l,h,p,agua,abre),cal,B,[1,1,1].map(()=>r0));if(f&&f!==0)K.poe(tumulo(k+90,l+.62,.75,p+.55,0,.02),cal,B.clone().multiply(m4(0,-.68,0)),[.92,.92,.9]);
   for(const[lado,d]of Object.entries(des)){const L=lado==='f'||lado==='t',w=(L?l:p)*(1-abre*.55)-.10,al=d.h||h-.30,prof=L?p:l,a=Math.atan(abre*prof/2/h),giro={f:0,t:PI,d:PI/2,e:-PI/2}[lado],yc=.24+al/2,rec=prof/2*(1-abre*(1-yc/h))+.012;K.poe(talha(w,al,.062,d.f,150),d.m||cal,B.clone().multiply(m4(0,yc,0,giro)).multiply(m4(0,0,rec,0,1,1,1,a)),[r0*1.03,r0*1.03,r0*1.02]);}};
  let r0=1;semente(19);
  const moldura=(g,w,h)=>{g.lineWidth=.05;g.strokeRect(.05,.05,w-.1,h-.1);};
  const mao={h:1.75,f:(g,w,h)=>{moldura(g,w,h);fig.homem(g,w*.47,h-.13,1.42,{b:[[-.36,-.34],[.40,-.80]],mao:1});fig.sol(g,w*.20,.28,.13);}},roda=n=>({h:.92,f:(g,w,h)=>{fig.cipo(g,.08,w-.08,.13,.14);g.lineWidth=.035;g.beginPath();g.moveTo(.05,.25);g.lineTo(w-.05,.25);g.stroke();for(let i=0;i<n;i++)fig.homem(g,w*(i+.5)/n,h-.05,.62,{b:[[-w/n/.62/2+.1,-.66],[w/n/.62/2-.1,-.66]]});}}),caca={h:.95,f:(g,w,h)=>{fig.cavalo(g,w*.27,h-.07,.60);fig.cervo(g,w*.73,h-.07,.60,0);fig.cipo(g,.08,w-.08,.11,.12);}},cervo={h:.95,f:(g,w,h)=>{moldura(g,w,h);fig.cervo(g,w*.5,h-.14,.58);}},astro={h:1.0,f:(g,w,h)=>{moldura(g,w,h);fig.sol(g,w*.36,h*.42,.22);fig.lua(g,w*.72,h*.42,.17);}},arcos={h:1.05,f:(g,w,h)=>{const n=Math.round(w/.38);fig.cipo(g,.06,w-.06,.12,.13);for(let i=0;i<n;i++)fig.arco(g,w*(i+.5)/n,h-.04,w/n*.78,h-.32);}};
  por(1.2,1.6,.10,1,1.55,2.15,1.25,{f:mao,d:arcos,e:arcos,t:astro});                    /* a mão erguida */
  por(4.9,-1.2,.02,2,1.55,1.45,2.7,{e:roda(6),d:caca,f:cervo});                          /* duas águas, roda e caça */
  por(-2.6,-1.8,.16,2,1.45,1.35,2.5,{f:astro,d:roda(5),e:arcos},.05);
  por(-3.6,4.8,.04,0,1.6,.42,2.5);por(4.4,4.2,.22,1,1.2,1.05,2.1,{f:cervo,e:caca},-.10);
  por(8.6,2.2,PI*.62,2,1.4,1.4,2.4,{f:mao.h>1.4?{h:1.1,f:(g,w,h)=>{moldura(g,w,h);fig.homem(g,w*.5,h-.1,.82,{vira:1,mao:1,b:[[-.36,-.34],[.40,-.80]]});}}:mao}); /* virada para o lado errado */
  /* a cruz: pilar com braços curtos */
  {const x=-1.0,z=-7.2,B=m4(x,K.alt(x,z)-.1,z,.08,1,1,1,0,.055);K.poe(tumulo(51,.92,2.65,.46,0,-.02),cal,B);K.poe(tumulo(52,1.62,.62,.44,0,-.05),cal,B.clone().multiply(m4(0,1.55,0)));K.poe(tumulo(53,1.5,.26,1.1,0,.02),cal,B.clone().multiply(m4(0,-.12,0)));K.poe(talha(.72,1.1,.05,(g,w,h)=>fig.sol(g,w/2,h*.30,.24)),cal,B.clone().multiply(m4(0,1.95,.245)));P.push([x,z,1.4]);}
  /* onde cortaram uma figura para vender: pedra nova e lasca no chão */
  por(-6.0,-5.4,.10,1,1.5,1.35,1.3,{});{const x=-6.0,z=-5.4,B=m4(x,K.alt(x,z)-.1,z,.10);K.poe(caixa(.78,.86,.05),nov,B.clone().multiply(m4(.05,.78,.615)));}
  semente(23);for(let i=-5;i<=6;i++)for(let j=-6;j<=5;j++){const x=i*4.1+r_(-.7,.7)+(j&1)*1.2,z=j*4.3+r_(-.6,.6)-3;if(P.some(q=>hyp(q[0]-x,q[1]-z)<q[2]*.5+1.75)||trilha(x,z)<1.3||hyp(x,z)>27||hyp(x-3.5,z-8.5)<3.6||R()<.36)continue;const f=[0,0,0,1,1,2,2][R()*7|0];r0=r_(.82,1.1);const D=f&&R()<.45?{[f===2?'e':'f']:[arcos,cervo,astro,roda(4)][R()*4|0]}:{},l=f===0?r_(1,1.6):r_(1.05,1.5),h=f===0?r_(.28,.5):r_(1.12,1.6);por(x,z,.08+r_(-.12,.12),f,l,h,f===1?r_(1.0,1.8):r_(1.9,2.5),D,R()<.12?r_(-.26,.26):0,R()<.12?r_(-.16,.16):0);}
  pedras(K,nov,26,()=>[-6+r_(-.9,.9),-4.4+r_(-.35,.9)],[.04,.15],2);pedras(K,pd,260,()=>{const a=R()*6.28,d=9+R()*80,x=Math.cos(a)*d,z=Math.sin(a)*d;return trilha(x,z)<.2||d<26&&R()<.8?0:[x,z];},[.08,.55],7);
  /* rebanho */
  semente(8);for(const[x,z,r,c]of[[6.8,6.6,1.2,1],[7.9,8.0,4.2,1],[2.6,-4.4,2.6,1],[1.4,5.8,.4,0],[9.8,6.2,2.2,1],[-4.6,1.4,5.2,1],[11.5,-3,3,1],[12.4,-1.2,.2,0],[0,-11,1,1],[6.6,-7,4,1]])ovelha(K,la,pele,x,z,r,c,.92+R()*.2);
  corvo(K,pt,1.2,K.alt(1.2,1.6)+2.10,1.6,.8);corvo(K,pt,-1.1,K.alt(-1,-7.2)+2.52,-7.2,2);for(let i=0;i<5;i++)corvo(K,pt,r_(-20,20),K.y1||r_(14,24),r_(-40,-14),R()*6,1);
  await arvores(K,[[-13,-9,6.4,1,.6],[17,-13,7.2,3,.55],[21,9,5.6,5,.6]]);
  await mataAbeto(K,130,()=>{const a=-PI*.95+R()*PI*.95,d=44+R()*90,x=Math.cos(a)*d,z=Math.sin(a)*d;return fbm(x*.03,z*.03,3)>.47?[x,z]:0;},[7,13],{cor:[.8,.9,.72]});mataLonge(K,3200,'abeto',130,1900,{h:[8,15]});
  const fora=(x,z)=>P.some(q=>hyp(q[0]-x,q[1]-z)<q[2]*.40)?0:1,lv=(x,z)=>ss(-.2,.9,trilha(x,z))*fora(x,z)*(1-.85*ss(.60,.72,fbm(x*.09+5,z*.09,3)));
  K.capim({n:130000,r:62,h:.27,fl:11,larg:.012,vara:.02,onde:lv,cores:[[.150,.185,.060],[.36,.32,.145]]});K.capim({n:9000,r:70,h:.50,sem:4,onde:(x,z)=>lv(x,z)*(.1+(P.some(q=>hyp(q[0]-x,q[1]-z)<q[2]*.40+.65)?.9:0)),cores:[[.17,.19,.07],[.42,.36,.17]]});},
 vistas:{chegada:{de:[-4.6,1.72,13.6],para:[1.6,1.0,-3],fov:58,jog:[-4.9,8.6,2.9]},mao:{de:[.55,1.62,6.0],para:[1.45,1.18,1.6],fov:48,jog:[3.35,3.0,-2.2]},roda:{de:[.5,1.60,-4.3],para:[4.2,.95,-1.2],fov:52,jog:[2.3,.9,2.2]},longe:{de:[-27,5.0,25],para:[3,.5,-6],fov:44,jog:[-19.5,18.5,2.3]}}};
