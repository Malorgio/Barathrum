/* Movimentos dos Assassinos de Emboscada. Metros no corpo de 1,78 m, segundos, graus. Os pés são escritos no chão.
   q: 0 chefe da adaga, 1 redeiro, 2 besteira. Canais a mais em corpo.js. */
import {PARADO,amostra,mov,DE,passo,respira,MOV as DO_CAVALEIRO} from '../movimentos.js';
const PI=Math.PI,G_=PI/180,{sin,cos,min,max,abs}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},K=k=>t=>amostra(k,min(max(t,0),k.at(-1)[0]));
export const junto=(A,B,k)=>{if(k<=0)return A;if(k>=1)return B;const o={};for(const c in B)o[c]=(A[c]||B[c]).map((v,i)=>mix(v,B[c][i]??v,k));return o;};
const FROUXA=.330,ARMADA=.165,X0={rede:[1,0,0],cima:[0,1,0],bp:[0,1,.3,0],mE:[0,.27],fio:[ARMADA],pux:[0]};
/* guardas: baixas, de lado, peso na frente do pé */
const GA={...PARADO,...X0,bacia:[0,.835,-.02],rb:[9,-30,0],lomba:[6,2,0],peito:[7,2,0],nuca:[-8,12,0],cabeca:[-9,14,0],peE:[.15,0,.25,4,0],peD:[-.16,.02,-.27,-50,12]};
export const GD=[
  {...GA,maoD:[-.27,1.10,.30],lam:[.12,.22,.95],poloD:[-.8,-.6,-.4],maoE:[.17,1.20,.44],face:[.2,.1,1],poloE:[.9,-.7,-.1]},
  {...GA,bacia:[0,.85,-.03],maoD:[-.38,1.24,.08],lam:[-.05,.90,.36],poloD:[-.8,-.6,-.4],maoE:[.44,1.04,.24],face:[1,.1,.4],poloE:[.9,-.4,-.5],rb:[8,-22,0]},
  {...GA,bacia:[0,.86,-.03],rb:[6,-40,0],nuca:[-6,16,0],cabeca:[-6,20,0],maoD:[-.13,1.13,.17],lam:[.10,-.22,1],poloD:[-.8,-.7,-.3],maoE:[.12,1.12,.45],face:[1,0,.2],poloE:[.7,-.8,0],mE:[1,.27]}];
/* em pé, sem mostrar a arma: a lâmina corre por trás do antebraço */
export const PP=[
  {...PARADO,...X0,bacia:[.01,.935,0],rb:[3,-4,1],peito:[5,1,0],nuca:[2,2,0],cabeca:[8,3,0],maoD:[-.29,.92,.10],lam:[-.10,.92,-.38],poloD:[-.8,-.3,-.7],maoE:[.30,.92,.12],face:[1,.1,.2]},
  {...PARADO,...X0,bacia:[.01,.93,0],rb:[4,-6,0],peito:[6,0,0],nuca:[0,2,0],cabeca:[4,6,0],maoD:[-.37,.93,.08],lam:[-.05,-.55,.83],maoE:[.40,.95,.12],face:[1,.1,.2]},
  {...PARADO,...X0,bacia:[.01,.94,0],rb:[2,-16,0],nuca:[0,6,0],cabeca:[2,10,0],maoD:[-.15,1.05,.14],lam:[.42,-.42,.80],poloD:[-.8,-.6,-.4],maoE:[.16,1.03,.36],poloE:[.8,-.7,0],mE:[1,.25]}];
/* 1 espreita: agachado, imóvel, só a cabeça e os dedos */
const AG={bacia:[0,.50,-.12],rb:[30,-14,0],lomba:[14,0,0],peito:[12,0,0],nuca:[-16,6,0],cabeca:[-24,8,0],peE:[.17,0,.18,14,0],peD:[-.15,.05,-.26,-26,48],joelhoE:[.25,0,0],joelhoD:[-.15,-.2,0]};
const ESP=[{...GD[0],...AG,maoD:[-.30,.62,.30],lam:[.2,-.35,.9],maoE:[.17,.10,.42],face:[0,-1,.2],poloE:[1,.2,-.2]},{...GD[1],...AG,maoD:[-.36,.70,.24],lam:[-.1,.35,.93],maoE:[.38,.70,.32],face:[1,0,.3],poloE:[1,.1,-.4]},{...GD[2],...AG,rb:[22,-34,0],maoD:[-.12,.78,.16],lam:[.18,-.05,1],maoE:[.14,.77,.42]}];
const espk=ESP.map(P=>mov(P,[[0,{}],[1.3,{}],[1.75,{cabeca:[-22,-26,4],nuca:[-14,-10,0]}],[3.0,{cabeca:[-23,-28,5]}],[3.5,{cabeca:[-26,22,-3],nuca:[-17,12,0]}],[4.6,{}],[5.1,{bacia:[.015,.485,-.11]}],[6,P]]));
/* andar rente, agachado */
const VR=1.6,CR=.94,ra0=passo(VR,CR,{y:.780,apoio:.62,alt:.085}),rente=(t,q)=>{const p=ra0(t),z=VR*t,c=cos(t/CR*2*PI-.7*PI),g=GD[q],a=DE(g,z);return{...a,...p,bacia:[p.bacia[0],.775+.010*cos(t/CR*4*PI),p.bacia[2]],rb:[20,-10-6*c,2*c],lomba:[9,3*c,0],peito:[8,4*c,0],nuca:[-14,3,0],cabeca:[-18,4,0],maoD:[g.maoD[0],g.maoD[1]-.13+.012*c,z+g.maoD[2]+.06+.05*c],maoE:[g.maoE[0],g.maoE[1]-.13-.012*c,z+g.maoE[2]+.04-(q===2?-.05:.05)*c]};};
/* corrida: baixa, tronco adiante */
const VC=5.8,CC=.62,co0=passo(VC,CC,{apoio:.33,alt:.30,y:.865,inc:14}),corre=(t,q)=>{const p=co0(t),z=VC*t,a=t/CC*2*PI,c=cos(a-.34*PI),s2=sin(a*2-.5),o={...GD[q],...p,bacia:[p.bacia[0],.855+.028*s2,z-.05],rb:[19,-12*c,3*c],lomba:[6,6*c,-1],peito:[6,15*c,-1],nuca:[-13,-5*c,0],cabeca:[-15,-5*c,0]};
  if(q===2)return{...o,rb:[16,-14-7*c,3*c],maoD:[-.15+.02*c,1.08+.03*c,z+.16],lam:[.62,.10,.75],maoE:[.17+.02*c,1.10+.03*c,z+.38],mE:[1,.22]};
  return{...o,maoD:[-.27+.05*c,(q?1.12:1.08)+.09*c,z+.14+.30*c],lam:q?[.05,.75+.3*c,.62]:[.15,.30+.4*c,.90],poloD:[-.5,-.5,-1],maoE:[.29,1.04-.09*c,z+.14-(q?.20:.30)*c],face:[1,0,.1],poloE:[.6,-.5,-1],rede:[1,.10*sin(a),-.75-.25*c]};};
const caminha0=passo(1.15,1.14,{y:.925,apoio:.62,alt:.06}),caminha=(t,q)=>{const p=caminha0(t),z=1.15*t,c=cos(t/1.14*2*PI-.7*PI),g=PP[q];return{...DE(g,z),...p,rb:[4,-3-4*c,c],peito:[6,5*c,0],nuca:[2,0,0],cabeca:[9,2,0],maoD:[g.maoD[0],g.maoD[1],z+g.maoD[2]+.10*c],maoE:[g.maoE[0],g.maoE[1],z+g.maoE[2]-.10*c]};};
/* cerco: anda em arco com o tronco torcido para o centro (à esquerda dele). r = raio */
export const RAIO=2.7,VA=1.15;const CA=1.0,ca0=passo(VA,CA,{y:.80,apoio:.64,alt:.07}),cerca=(t,q)=>{const p=ca0(t),z=VA*t,c=cos(t/CA*2*PI-.7*PI),g=GD[q],o={...g,...p,bacia:[p.bacia[0],.80+.008*cos(t/CA*4*PI),0],rb:[12,24+4*c,c],lomba:[7,16,0],peito:[7,18-2*c,0],nuca:[-9,8,0],cabeca:[-11,16,0]};
  /* mãos da guarda, giradas para o centro */const A=62*G_,gi=v=>[v[0]*cos(A)+v[2]*sin(A),v[1]-.06,-v[0]*sin(A)+v[2]*cos(A)],di=v=>[v[0]*cos(A)+v[2]*sin(A),v[1],-v[0]*sin(A)+v[2]*cos(A)];for(const n of['maoD','maoE'])o[n]=gi(g[n]);for(const n of['lam','poloD','poloE','face','cima'])o[n]=di(g[n]);
  for(const n of['peE','peD']){const f=p[n],x=f[0],s=f[2]-z,h=s/RAIO;o[n]=[RAIO-(RAIO-x)*cos(h),f[1],(RAIO-x)*sin(h),f[3]+h/G_+(n==='peE'?14:0),f[4]];}return o;};
/* ---- chefe ---- */
const g0=GD[0],Z=(p,d)=>DE(p,d);
/* corte rápido: o ombro recolhe, entra de passo e sai de costas */
const corte=mov(g0,[[0,{}],[.20,{bacia:[-.03,.80,-.06],rb:[8,-46,0],peito:[5,-8,0],nuca:[-7,22,0],cabeca:[-8,24,0],maoD:[-.42,1.22,-.02],lam:[-.35,.35,.80],poloD:[-1,-.1,-.4],maoE:[.12,1.24,.42]}],[.31,{maoD:[-.44,1.25,-.07]}],[.42,{bacia:[-.01,.79,.08],rb:[11,-24,0],peE:[.15,.06,.44,4,-6],maoD:[-.33,1.28,.26],lam:[-.12,.28,.95]}],
  [.50,{bacia:[.01,.77,.24],rb:[14,2,0],lomba:[8,4,0],peito:[8,8,0],nuca:[-12,-4,0],cabeca:[-14,-8,0],peE:[.15,0,.62,4,0],peD:[-.16,.03,-.24,-50,26],maoD:[-.05,1.27,.74],lam:[.38,.14,.90],poloD:[-1,-.2,.1],maoE:[.38,1.10,.30]}],[.57,{maoD:[.18,1.18,.72],lam:[.84,-.05,.50],rb:[14,18,0],peito:[8,12,0],nuca:[-12,-12,0],cabeca:[-14,-16,0],bacia:[.01,.77,.28]}],[.66,{maoD:[.24,1.10,.56],lam:[.95,-.1,.28]}],
  [.76,{bacia:[0,.80,.05],peE:[.15,.08,.30,4,6],maoD:[.05,1.10,.42],rb:[8,0,0]}],[.86,{...Z(g0,-.26),peE:[.15,0,-.02,4,0],peD:[-.16,.06,-.40,-50,16]}],[.95,{...Z(g0,-.32),peE:[.15,0,-.02,4,0],peD:[-.16,.02,-.58,-50,12]}]]);
const dois=mov(g0,[...corte.slice(0,6).map(([t,p])=>[t,p]),[.64,{maoD:[.27,1.22,.52],lam:[.86,.30,.40],bacia:[.02,.76,.34],peD:[-.16,.05,.0,-40,14]}],
  [.71,{bacia:[.0,.77,.46],rb:[14,4,0],lomba:[8,0,0],peito:[8,2,0],nuca:[-12,-1,0],cabeca:[-14,-2,0],maoD:[.10,1.20,.98],lam:[.20,.12,.97],poloD:[-.9,-.4,.2],peD:[-.16,0,.36,-38,0]}],[.79,{bacia:[-.01,.77,.52],maoD:[-.28,1.12,1.02],lam:[-.72,-.05,.70],rb:[13,-22,0],peito:[8,-8,0],nuca:[-11,14,0],cabeca:[-13,16,0]}],[.90,{maoD:[-.42,1.08,.84],lam:[-.88,-.1,.45]}],
  [1.04,{bacia:[0,.80,.36],maoD:[-.32,1.08,.72],lam:[-.2,.1,.95]}],[1.14,{peD:[-.16,.06,.16,-46,8],peE:[.15,0,.62,4,0]}],[1.30,{...Z(g0,.37),peE:[.15,0,.62,4,0],peD:[-.16,.02,.10,-50,12]}]]);
/* salto: agacha fundo, sobe com a adaga virada para baixo, pousa com um joelho */
const salto=mov(g0,[[0,{}],[.30,{bacia:[0,.60,-.10],rb:[26,-20,0],lomba:[12,0,0],peito:[10,0,0],nuca:[-14,8,0],cabeca:[-20,10,0],maoD:[-.36,.82,-.16],lam:[-.1,-.5,.85],maoE:[.34,.80,-.06],peD:[-.16,.03,-.27,-40,26]}],[.47,{bacia:[0,.575,-.08],maoD:[-.38,.80,-.24]}],[.55,{bacia:[0,.90,.16],rb:[14,-14,0],maoD:[-.34,1.40,.14],lam:[-.1,.7,.5],poloD:[-1,.1,-.3],maoE:[.26,1.42,.40],peE:[.15,.02,.27,4,40],peD:[-.16,.05,-.22,-30,50]}],
  [.72,{bacia:[0,1.30,.80],rb:[-4,-18,0],lomba:[-4,-4,0],peito:[-8,-8,0],nuca:[8,10,0],cabeca:[6,12,0],maoD:[-.20,1.98,.72],lam:[.05,.72,-.68],poloD:[-1,.2,.2],maoE:[.24,1.70,1.16],peE:[.16,.72,.98,4,30],peD:[-.16,.56,.40,-14,62],joelhoE:[0,.3,.4]}],[.80,{bacia:[0,1.29,1.10],maoD:[-.17,1.99,1.08],lam:[.05,.96,.10]}],
  [.93,{bacia:[0,1.03,1.54],rb:[22,-4,0],lomba:[10,0,0],peito:[10,0,0],nuca:[-14,4,0],cabeca:[-16,4,0],maoD:[-.11,1.48,1.98],lam:[.05,-.02,1],poloD:[-1,0,0],maoE:[.30,1.20,1.80],peE:[.16,.26,1.92,4,-6],peD:[-.16,.30,1.30,-14,50]}],[1.05,{bacia:[0,.57,1.78],rb:[34,0,0],lomba:[14,0,0],peito:[12,0,0],nuca:[-14,0,0],cabeca:[-16,0,0],maoD:[-.08,.72,2.22],lam:[.05,-.92,.38],maoE:[.32,.62,1.98],peE:[.17,0,2.00,6,0],peD:[-.17,.055,1.34,-10,62],joelhoD:[0,-.5,0]}],[1.14,{bacia:[0,.49,1.80],maoD:[-.08,.62,2.22]}],
  [1.36,{bacia:[0,.51,1.80],cabeca:[-26,4,0]}],[1.60,{bacia:[0,.74,1.72],rb:[16,-20,0],lomba:[8,0,0],peito:[8,0,0],peD:[-.16,.03,1.42,-40,30],joelhoD:[0,0,0],maoD:[-.27,1.0,2.04],lam:[.1,.1,.95],maoE:[.20,1.06,2.12]}],[1.80,{...Z(g0,1.74),peE:[.17,0,2.00,6,0],peD:[-.16,.02,1.44,-50,12]}]]);
/* cinza: a mão vai ao saco no cinto e abre no rosto do outro */
const cinza=mov(g0,[[0,{}],[.20,{maoE:[.115,.985,.235],face:[.3,-.2,1],poloE:[1,.1,-.2],rb:[10,-22,0],bacia:[0,.82,-.03]}],[.30,{maoE:[.11,.97,.22]}],[.44,{maoE:[.30,1.28,-.02],face:[1,.3,-.2],poloE:[1,-.1,-.5],rb:[4,8,0],peito:[4,10,0],nuca:[-6,-10,0],cabeca:[-6,-10,0]}],[.50,{maoE:[.31,1.36,.02]}],[.56,{maoE:[.16,1.46,.50],face:[0,.4,1],poloE:[1,-.3,0],rb:[12,-20,0],lomba:[8,-2,0],peito:[9,-4,0],nuca:[-10,10,0],cabeca:[-12,12,0],bacia:[0,.80,.08]}],[.66,{maoE:[.03,1.36,.60],face:[-.2,-.2,1]}],[.80,{maoE:[.0,1.22,.52]}],[1.10,{bacia:g0.bacia}],[1.40,g0]]);
/* pelas costas: a esquerda tapa a boca e puxa, a adaga entra pelo lado */
const costas=mov({...g0,bacia:[0,.78,-.20],rb:[16,-14,0],peE:[.15,0,.02,4,0],peD:[-.16,.02,-.48,-40,14]},[[0,{}],[.30,{bacia:[0,.88,.02],peE:[.15,0,.28,4,0],maoE:[.24,1.50,.34],face:[-.4,0,-1],poloE:[1,.1,0],maoD:[-.36,1.02,.02],lam:[-.1,.05,.99],rb:[8,-16,0]}],[.46,{maoE:[.06,1.56,.60],face:[.1,.1,-1],poloE:[1,-.1,.3],bacia:[0,.90,.08],nuca:[-2,8,6],cabeca:[-2,8,8]}],[.60,{maoD:[-.42,1.06,-.12],maoE:[.05,1.55,.52],rb:[2,-24,0]}],[.66,{maoD:[-.17,1.10,.40],lam:[.18,.12,.97],rb:[8,6,0],peito:[8,6,0],nuca:[-4,-4,6],cabeca:[-4,-6,8],bacia:[0,.90,.14]}],[.70,{maoD:[-.16,1.11,.43]}],[.88,{}],[1.0,{maoD:[-.30,1.06,.14],rb:[4,-14,0],maoE:[.16,1.46,.50]}],[1.3,{...g0,peE:[.15,0,.28,4,0],peD:[-.16,.02,-.48,-40,14],bacia:[0,.835,-.06]}]]);
/* ---- redeiro ---- */
const g1=GD[1];/* rede: gira uma volta por cima da cabeça e abre */
const rede=mov(g1,[[0,{}],[.22,{maoE:[.52,1.22,-.10],poloE:[.8,-.3,-.7],rb:[2,14,0],peito:[2,12,0],nuca:[-4,-12,0],cabeca:[-4,-14,0],maoD:[-.34,1.10,.22],rede:[1,.5,-.5]}],[.38,{maoE:[.34,1.86,-.22],face:[1,.2,-.3],poloE:[1,.1,-.2],rede:[1,1.0,-.9],bacia:[0,.88,-.06],rb:[-4,16,0]}],[.50,{maoE:[-.04,1.96,.02],rede:[1,.4,.9],peito:[-2,4,0]}],[.57,{maoE:[.34,1.90,-.14],rede:[1,1.2,-.4],rb:[-6,24,0],peito:[-6,14,0],nuca:[2,-16,0],cabeca:[2,-20,0],bacia:[0,.88,-.10]}],[.655,{maoE:[.30,1.84,.16],rede:[1,1.0,-1.1],bacia:[0,.84,.05],peE:[.15,.05,.36,4,-4]}],
  [.70,{maoE:[.16,1.62,.56],face:[0,0,1],rede:[1,.2,-1.2],rb:[12,-12,0],lomba:[8,-3,0],peito:[8,-6,0],nuca:[-10,8,0],cabeca:[-12,8,0],bacia:[0,.80,.16],peE:[.15,0,.52,4,0],peD:[-.16,.03,-.25,-50,26]}],[.701,{rede:[0,0,0]}],[.80,{maoE:[.06,1.28,.74],rb:[16,-22,0]}],[1.10,{maoE:[.10,1.18,.66]}],[1.60,{...Z(g1,.20),peE:[.15,0,.52,4,0],peD:[-.16,.03,-.25,-50,26],maoE:[.24,1.16,.54]}],[1.75,{peD:[-.16,.06,-.10,-50,12]}],[1.95,{...Z(g1,.26),peE:[.15,0,.52,4,0],peD:[-.16,.02,.0,-50,12],maoE:[.24,1.16,.60]}],[2.3,{}]]);
for(const k of rede)if(k[0]>.7)k[1]={...k[1],rede:[0,0,0]};
/* machadinha: de cima, com o peso todo, e fica presa um instante */
const machado=mov(g1,[[0,{}],[.34,{maoD:[-.36,1.62,-.14],lam:[-.12,.72,-.68],poloD:[-1,.1,-.1],rb:[0,-40,0],peito:[-2,-10,0],nuca:[-2,24,0],cabeca:[-4,24,0],bacia:[-.02,.87,-.08],maoE:[.30,1.20,.36]}],[.44,{maoD:[-.35,1.67,-.18],lam:[-.1,.60,-.80]}],[.55,{peE:[.15,.07,.42,4,-6],bacia:[-.01,.84,.08],rb:[6,-22,0],maoD:[-.26,1.66,.26],lam:[-.03,.97,.22]}],[.64,{bacia:[.01,.80,.24],rb:[14,-4,0],lomba:[9,0,0],peito:[10,2,0],nuca:[-13,4,0],cabeca:[-16,2,0],maoD:[-.12,1.40,.78],lam:[.05,.55,.84],poloD:[-1,-.1,0],peE:[.15,0,.60,4,0],peD:[-.16,.04,-.24,-46,30],maoE:[.46,1.0,.10]}],[.72,{maoD:[.02,1.02,.80],lam:[.15,-.35,.92],bacia:[.01,.75,.30],rb:[24,10,0],lomba:[12,3,0],nuca:[-16,-4,0],cabeca:[-18,-6,0]}],[.82,{maoD:[.06,.88,.70],lam:[.22,-.62,.75]}],[1.0,{}],
  [1.22,{maoD:[-.16,1.04,.60],lam:[0,.4,.9],bacia:[0,.81,.22],rb:[12,-10,0],lomba:[8,0,0],peito:[8,0,0],nuca:[-10,6,0],cabeca:[-12,8,0]}],[1.34,{peD:[-.16,.07,-.06,-48,8]}],[1.5,{...Z(g1,.34),peE:[.15,0,.60,4,0],peD:[-.16,.02,.08,-50,12]}]]);
/* ---- besteira ---- */
const g2=GD[2],MI={bacia:[0,.90,-.04],rb:[2,-54,0],lomba:[1,-4,0],peito:[2,-6,0],nuca:[6,24,0],cabeca:[14,34,-12],maoD:[-.13,1.40,.20],lam:[0,0,1],cima:[-.06,1,0],poloD:[-1,-.35,-.1],maoE:[.0,1.38,.48],poloE:[.5,-1,.1],mE:[1,.30],peE:[.12,0,.24,4,0],peD:[-.14,0,-.28,-62,0]};
/* recarrega: estribo no pé, as duas mãos na corda, sobe com as costas; depois o virote */
const ESTR={bacia:[0,.70,-.16],rb:[46,-8,0],lomba:[22,0,0],peito:[18,0,0],nuca:[-10,2,0],cabeca:[4,2,0],peE:[.05,0,.26,4,0],peD:[-.17,0,-.20,-34,0],joelhoE:[.25,0,0]};
const besta=mov(g2,[[0,{}],[.42,MI],[.72,{maoD:[-.13,1.405,.195]}],[.80,{fio:[ARMADA]}],[.812,{fio:[FROUXA]}],[.85,{maoD:[-.13,1.425,.155],lam:[0,.07,1],rb:[-1,-56,0]}],[1.02,{maoD:[-.13,1.38,.20],lam:[0,-.03,1]}],[1.12,{}],
  [1.50,{...ESTR,bacia:[0,.80,-.10],rb:[26,-14,0],maoD:[-.07,.76,.30],lam:[.05,-.96,.16],cima:[0,.16,-.96],poloD:[-1,0,-.3],maoE:[.10,.70,.34],mE:[1,.10],bp:[.05,.50,.285,0]}],[1.72,{...ESTR,bp:[.05,.500,.285,1],maoD:[-.02,.48,.30],mE:[1,.05]}],[1.86,{maoE:[.12,.22,.36],maoD:[-.03,.22,.34],mE:[0,.05]}],[1.98,{pux:[1],bacia:[0,.665,-.18]}],[2.06,{fio:[FROUXA]}],[2.40,{fio:[ARMADA-.012],bacia:[0,.80,-.14],rb:[34,-8,0],lomba:[14,0,0],peito:[10,0,0],cabeca:[8,2,0]}],[2.48,{fio:[ARMADA]}],
  [2.60,{pux:[0],maoE:[.12,.62,.32],maoD:[-.30,.92,.10],mE:[1,.05]}],[2.74,{maoD:[-.25,1.00,.02],poloD:[-1,.1,-.6]}],[2.86,{bp:[.02,.90,.30,1],lam:[.30,.10,.95],cima:[0,1,0],maoE:[.15,.88,.50],mE:[1,.24],bacia:[0,.86,-.06],rb:[16,-24,0],lomba:[8,0,0],peito:[8,0,0],cabeca:[14,14,0],nuca:[2,6,0]}],[3.02,{maoD:[-.02,1.0,.46],poloD:[-1,-.2,0]}],[3.14,{maoD:[-.02,1.01,.44]}],[3.26,{maoD:[-.08,.98,.24],bp:[-.06,1.0,.24,1]}],[3.34,{bp:[-.06,1.06,.24,0]}],[3.45,g2]]);
/* ---- comuns ---- */
/* gira uma pose inteira em torno de um eixo x que passa por c: é o rolamento */
const gira=(p,a,c)=>{const s=sin(a*G_),k=cos(a*G_),P=v=>[v[0],c[0]+(v[1]-c[0])*k-(v[2]-c[1])*s,c[1]+(v[1]-c[0])*s+(v[2]-c[1])*k,...v.slice(3)],D=v=>[v[0],v[1]*k-v[2]*s,v[1]*s+v[2]*k],o={...p};for(const n of['bacia','maoD','maoE','peE','peD','bp'])o[n]=P(p[n]);for(const n of['lam','poloD','poloE','face','cima'])o[n]=D(p[n]);o.rb=[p.rb[0]+a,p.rb[1],p.rb[2]];
  for(const n of'ED'){const f=p['pe'+n],j=p['joelho'+n],y=f[3]*G_,d=D([sin(y)+j[0],.1+j[1],cos(y)+j[2]]);o['pe'+n]=[...P(f).slice(0,3),f[3],f[4]+a];o['joelho'+n]=[d[0]-sin(y),d[1]-.1,d[2]-cos(y)];}return o;};
const BOLA=q=>({...GD[q],bacia:[0,.27,-.17],rb:[32,0,0],lomba:[30,0,0],peito:[28,0,0],nuca:[26,0,0],cabeca:[20,0,0],peE:[.13,.02,.12,6,0],peD:[-.13,.02,.06,-6,0],joelhoE:[.15,.3,0],joelhoD:[-.15,.3,0],maoD:[-.26,.42,.24],lam:[-.5,-.2,.8],poloD:[-1,.2,0],maoE:[.24,.40,.26],face:[1,0,.2],poloE:[1,.2,0],...(q===2?{maoD:[-.13,.52,.16],lam:[.9,.1,.3],maoE:[.20,.50,.22],mE:[1,.20]}:{})});
const DR=2.15,rola=(t,q)=>{const g=GD[q],b=BOLA(q),u=clamp((t-.10)/.40,0,1),a=ss(0,.13,t),f=ss(.44,.60,t),z=DR*(ss(0,.60,t)*.55+clamp(t/.60,0,1)*.45),an=360*(u*u*(3-2*u)*.4+u*.6);let p=a<1?junto(g,b,a):b;p=gira(p,u>0&&u<1?an:0,[.335,0]);p=junto(p,g,f);const o=Z(p,z);if(t>.44)for(const n of'ED'){const h=o['pe'+n];o['pe'+n]=[h[0],max(0,h[1]),mix(h[2],DR+g['pe'+n][2],f),h[3],h[4]];}return o;};
const ating=GD.map(g=>mov(g,[[0,{}],[.10,{}],[.17,{rb:[-10,-14,8],lomba:[-9,8,5],peito:[-11,18,8],nuca:[10,-6,-6],cabeca:[14,-10,-10],bacia:[.05,.83,-.15],maoD:[-.46,1.20,.02],maoE:[.40,1.26,.22]}],[.26,{peD:[-.16,.07,-.44,-60,8]}],[.36,{peD:[-.17,0,-.66,-60,0],bacia:[.03,.77,-.36],rb:[14,-30,2],lomba:[9,0,2],peito:[10,2,3],nuca:[-2,8,-2],cabeca:[2,12,-3]}],[.54,{peE:[.13,.05,-.04,6,0]}],[.70,{...Z(g,-.40),peE:[.13,0,-.16,6,0],peD:[-.17,.02,-.66,-54,12]}],[1.0,{}]]));
/* derrubado: cai de costas e levanta de lado, rápido */
const QK=DO_CAVALEIRO.queda.k,QF=1.32,queda=(t,q)=>{const g=GD[q],T=min(t*QF,5.5),p=amostra(QK,T),a=ss(0,.12,t),b=ss(4.95,5.45,T),gz=Z(g,-.72),o={...g};for(const c in p){if(!g[c])continue;o[c]=p[c].map((v,i)=>a<1?mix(g[c][i]??v,v,a):v);if(b>0&&c!=='peE'&&c!=='peD')o[c]=o[c].map((v,i)=>mix(v,gz[c][i]??v,b));}if(q===2){o.mE=[max(1-ss(.05,.2,t),b),.27];o.cima=[.2,1,0];}o.maoE=[o.maoE[0],max(o.maoE[1],.10),o.maoE[2]];if(q===1)o.rede=[1,ss(.1,.4,t)*(1-b)*.6,0];return o;};
/* morte sem grito: a mão acha a ferida, senta nos calcanhares, dobra de lado */
const MF=[[.07,1.12,.02],[.05,1.20,.0],[.08,1.06,.03]];
const morre=GD.map((g,q)=>{const[mx,my]=MF[q];return mov({...g,mE:[0,.27]},[[0,q===2?{mE:[1,.27]}:{}],[.08,{}],[.16,{rb:[-6,-18,3],lomba:[-5,2,0],peito:[-8,6,2],nuca:[10,2,0],cabeca:[12,2,0],bacia:[0,.84,-.12],maoE:[.30,1.24,.30],maoD:[-.38,1.16,.06]}],[.34,{peD:[-.16,.05,-.40,-52,8]}],[.48,{peD:[-.17,0,-.52,-52,0],bacia:[.01,.80,-.26],rb:[14,-16,1],lomba:[11,0,1],peito:[12,2,1],nuca:[4,0,0],cabeca:[16,2,0],maoE:[mx+.06,my-.02,-.02],face:[.3,0,1],poloE:[1,-.3,-.1],maoD:[-.34,.94,-.06],lam:[-.1,-.4,.9],mE:[0,.27]}],[1.10,{bacia:[.02,.77,-.27],cabeca:[20,4,0],maoE:[mx+.05,my-.06,-.03]}],
  [1.65,{bacia:[.01,.47,-.36],rb:[16,-10,0],peE:[.16,.055,-.72,8,64],peD:[-.17,.055,-.78,-10,64],joelhoE:[0,-.6,0],joelhoD:[0,-.6,0],maoE:[mx+.06,my-.36,-.10],maoD:[-.40,.52,-.14],lam:[-.1,-.55,.8]}],[1.80,{bacia:[.01,.36,-.44],rb:[18,-10,0]}],[2.5,{cabeca:[-6,-4,3],nuca:[-4,0,0],maoE:[mx+.06,my-.45,-.18]}],[3.0,{cabeca:[24,-2,6],nuca:[8,0,0]}],
  [3.45,{bacia:[-.08,.30,-.42],rb:[30,-10,-42],lomba:[14,0,-6],peito:[12,0,-8],nuca:[6,0,-4],cabeca:[14,-2,-8],maoE:[-.02,.50,-.08],maoD:[-.50,.20,-.08]}],[3.72,{bacia:[-.18,.175,-.40],rb:[38,-8,-80],lomba:[16,0,-2],peito:[12,0,2],nuca:[6,0,8],cabeca:[12,-2,14],maoE:[-.30,.27,-.04],poloE:[.5,.8,.4],maoD:[-.72,.075,.16],lam:[-.4,.05,.9],peE:[.02,.10,-.80,20,72],peD:[-.14,.07,-.86,-30,76],joelhoE:[.2,-.2,.8],joelhoD:[-.3,-.2,.8]}],[3.86,{cabeca:[12,-4,18]}],[4.8,{maoE:[-.32,.17,.02],peito:[15,0,2]}],[5.2,{}]]);});
/* fuga: larga a guarda, vira e corre; olha uma vez para trás */
const fuga=(t,q)=>{const v=ss(0,.40,t),te=max(0,t-.16),d=VC*(te-.28*(1-Math.exp(-te/.28))),tp=d/VC+.10,c=Z(corre(tp,q),-VC*tp),o=junto(GD[q],c,v),k=ss(1.0,1.2,t)*(1-ss(1.6,1.8,t));return{...o,nuca:[o.nuca[0]+4*k,o.nuca[1]-34*k,0],cabeca:[o.cabeca[0]+4*k,o.cabeca[1]-52*k,8*k]};};
const fugaL=t=>{const te=max(0,t-.16),d=VC*(te-.28*(1-Math.exp(-te/.28)));return[-.10*d*ss(.3,2,t),-180*ss(.04,.40,t)-6*ss(.6,1.6,t),-d];};
/* puxa o companheiro caído: agarra pela gola e anda de costas */
export const VP=.62,CP=1.1,pu0=passo(VP,CP,{y:.70,apoio:.66,alt:.07}),puxa=(t,q)=>{const n=pu0(-t+40*CP),z0=VP*(40*CP-t),o={...GD[q],...n},c=cos(t/CP*4*PI);const m=v=>[v[0]*1.25,v[1],v[2]-z0,...v.slice(3)];o.peE=m(n.peE);o.peD=m(n.peD);o.bacia=[n.bacia[0],.70+.012*c,-.16];o.rb=[38+2*c,0,0];o.lomba=[14,0,0];o.peito=[12,0,0];o.nuca=[-14,0,0];o.cabeca=[-16+18*ss(.2,.5,sin(t*1.3)),30*ss(.3,.8,sin(t*1.3)),0];o.maoE=[.10,.50,.36];o.face=[1,0,0];o.poloE=[1,.2,-.3];o.maoD=[-.11,.50,.36];o.lam=[-.75,.3,.6];o.poloD=[-1,.2,-.3];o.rede=[0,0,0];return o;};

/* ---- ficha de cada movimento ---- fases: [aviso até, ativo até, volta até]; so = de quem é; alvo = onde está o jogador; larga = quando a arma cai */
const todos=(n,dur,f,o={})=>({n,dur,f,...o}),de=(so,n,dur,k,o={})=>({n,dur,so,f:K(k),...o});
export const TROCA=.70;/* a rede sai da mão */
export const MOV={
  emboscada:{n:'Emboscada na estrada',dur:9.2,bando:1},
  cerco:{n:'Cerco',dur:2*PI*RAIO/VA,laco:1,bando:1},
  resgate:{n:'Puxam o chefe caído',dur:CP*6,laco:1,bando:1},
  espreita:todos('Espreita',6,(t,q)=>respira(amostra(espk[q],t),t),{laco:1}),
  rente:todos('Anda rente ao chão',CR*4,rente,{laco:1,desloca:VR*CR*4}),
  corrida:todos('Corrida',CC*6,corre,{laco:1,desloca:VC*CC*6}),
  guarda:todos('Guarda',7.2,(t,q)=>respira(GD[q],t,1.4),{laco:1,alvo:2.2}),
  corte:de(0,'Corte rápido e recuo',.95,corte,{fases:[.45,.57,.95],alvo:1.42}),
  dois:de(0,'Dois cortes',1.30,dois,{fases:[.45,.57,.66,.66,.79,1.30],alvo:1.62}),
  salto:de(0,'Salto com adaga',1.80,salto,{fases:[.55,1.05,1.80],alvo:2.72}),
  cinza:de(0,'Cinza no rosto',1.40,cinza,{fases:[.50,.70,1.40],alvo:1.75,po:.53}),
  costas:de(0,'Golpe pelas costas',1.30,costas,{fases:[.60,.70,1.30],alvo:.62,deCostas:1}),
  rede:de(1,'Lança a rede',2.30,rede,{fases:[.70,1.10,2.30],alvo:3.3,rede:TROCA}),
  machadinha:de(1,'Machadinha',1.50,machado,{fases:[.55,.70,1.50],alvo:1.55}),
  besta:de(2,'Besta de perto e recarga',3.45,besta,{fases:[.80,.85,3.45],alvo:5.0,tiro:.805,pega:2.74,poe:3.14}),
  rola:todos('Rolamento',.95,(t,q)=>rola(min(t,.95),q)),
  dano:{n:'Atingido',dur:1.0,golpe:.10,f:(t,q)=>K(ating[q])(t)},
  queda:{n:'Queda e levantar',dur:5.5/QF,golpe:.08,f:queda},
  fuga:todos('Fuga',2.6,fuga,{lugar:fugaL}),
  morte:{n:'Morte em silêncio',dur:5.2,golpe:.08,f:(t,q)=>K(morre[q])(t),larga:[3.0,1.72,1.72]}};

/* ---- roteiros do bando ---- pedaços: [começo, movimento, x, z, giro, tempo dentro dele, ritmo]; a pose passa de um pedaço ao outro sem salto */
export const LUG={emboscada:{alvo:[0,0,0]},cerco:{alvo:[0,0,0]},resgate:{alvo:null}};
const EXTRA={caminha,parado:(t,q)=>respira(PP[q],t),puxa};
const f_=(m,t,q)=>(EXTRA[m]||MOV[m].f)(m==='guarda'||m==='parado'||m==='espreita'?t%7:t,q);
const muda=(p,dx,dz,dg)=>{const s=sin(dg*G_),c=cos(dg*G_),R=v=>[v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c],o={...p};for(const n of['bacia','maoD','maoE','peE','peD','bp']){const r=R(p[n]);o[n]=[r[0]+dx,r[1],r[2]+dz,...p[n].slice(3)];}for(const n of['lam','poloD','poloE','face','cima'])o[n]=R(p[n]);o.rb=[p.rb[0],p.rb[1]+dg,p.rb[2]];for(const n of['peE','peD'])o[n][3]+=dg;for(const n of['joelhoE','joelhoD'])o[n]=R(p[n]);return o;};
/* onde e quando cada um age. Quadro da estrada: jogador na origem, olhando para +z */
const g3=(x,z,ax=0,az=0)=>Math.atan2(ax-x,az-z)/G_;
const RT=[
  /* chefe: vem pela estrada como quem não quer nada, para, corta quando a rede cai, rola para fora */
  [[0,'caminha',.10,5.35,180],[2.90,'guarda',.07,2.02,180],[3.42,'corte',.07,1.75,180],[4.37,'guarda',.07,2.07,180],[5.35,'dois',.05,1.90,180],[6.65,'guarda',.03,1.53,180],[6.80,'rola',.03,1.53,62],[7.55,'guarda',1.95,2.52,g3(1.95,2.52)]],
  /* redeiro: atrás do tronco; sai correndo, lança, vem de machadinha */
  [[0,'espreita',-4.55,-1.75,67.6],[1.60,'corrida',-4.55,-1.75,67.6],[2.03,'rede',-2.25,-.80,g3(-2.25,-.80)],[4.20,'guarda',-2.0,-.71,g3(-2.25,-.80)],[4.42,'rente',-2.0,-.71,g3(-2.25,-.80)],[4.74,'machadinha',-1.51,-.54,g3(-2.25,-.80)],[6.24,'guarda',-1.19,-.42,g3(-2.25,-.80)]],
  /* besteira: no barranco; espera a luta prender o olho dele */
  [[0,'espreita',4.55,1.55,g3(4.55,1.55)],[3.55,'guarda',4.55,1.55,g3(4.55,1.55)],[4.02,'besta',4.55,1.55,g3(4.55,1.55)],[7.50,'guarda',4.55,1.55,g3(4.55,1.55)]]];
const TX_=.24;
export const bando=(m,q,t)=>{
  if(m==='cerco'){const a=q*2*PI/3+VA*t/RAIO;return{p:cerca(t+q*.31,q),x:RAIO*sin(a)*1,z:RAIO*cos(a),g:a/G_+90+0,clip:'cerco',u:t};}
  if(m==='resgate'){if(q===0){const p={...GD[0],...amostra(QK,1.9),nuca:[10,0,0],cabeca:[14,16,10]};return{p,x:0,z:0,g:0,clip:'resgate',u:t,arrasta:1};}return q===1?{p:puxa(t,1),x:0,z:0,g:0,clip:'puxa',u:t}:{p:rente(t*.62/VR%(CR*4),2),x:0,z:0,g:0,clip:'cobre',u:t};}
  const L=RT[q];let i=L.length-1;while(i>0&&t<L[i][0])i--;const[t0,c,x,z,g]=L[i],u=t-t0;let p=f_(c,u,q);if(i&&u<TX_){const[ta,ca,xa,za,ga]=L[i-1],pa=f_(ca,Math.min(t-ta,(EXTRA[ca]||MOV[ca].laco)?1e9:MOV[ca].dur),q),dx=xa-x,dz=za-z,s=sin(-g*G_),k=cos(-g*G_);p=junto(muda(pa,dx*k+dz*s,-dx*s+dz*k,((ga-g+540)%360)-180),p,ss(0,TX_,u));}
  return{p,x,z,g,clip:c,u,i};};
/* quando a rede e o virote partem, no tempo do bando */
export const TB={rede:2.03+TROCA,tiro:4.02+.805,pega:4.02+2.74,poe:4.02+3.14};
