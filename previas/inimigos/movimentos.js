/* Movimentos do Cavaleiro Errante. Tempo em segundos, metros no corpo de 1,78 m, graus nos giros.
   Os pés são escritos no chão: enquanto o quadro-chave repete o pé, ele não se move. O corpo anda porque o pé andou. */
const PI=Math.PI,{sin,cos,min,max,abs}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
/* bacia, rb..cabeca [x,y,z]; pé [x,y,z,giro,ponta]; mão da espada + para onde vai a lâmina; mão do escudo + face; polos = para onde vai o cotovelo; vis = viseira aberta */
export const GUARDA={bacia:[0,.885,-.02],rb:[3,-30,0],lomba:[4,2,0],peito:[5,2,0],nuca:[-4,12,0],cabeca:[-5,14,0],vis:[0],
  peE:[.15,0,.25,2,0],peD:[-.17,0,-.27,-48,0],joelhoE:[0,0,0],joelhoD:[0,0,0],
  maoD:[-.40,1.06,.06],lam:[-.10,.62,.78],poloD:[-.7,-.6,-.5],maoE:[.13,1.20,.40],face:[.18,.05,1],poloE:[.9,-.6,-.1]};
export const PARADO={bacia:[.015,.945,0],rb:[0,-4,1],lomba:[1,1,-1],peito:[2,1,0],nuca:[-1,2,0],cabeca:[4,4,0],vis:[0],
  peE:[.13,0,.06,14,0],peD:[-.13,0,-.05,-20,0],joelhoE:[0,0,0],joelhoD:[0,0,0],
  maoD:[-.38,.93,.10],lam:[-.16,-.93,.34],poloD:[-.8,-.3,-.6],maoE:[.37,.90,.10],face:[1,.05,.25],poloE:[.8,-.3,-.7]};
const CAN=Object.keys(GUARDA);
/* chaves herdam da anterior: só se escreve o que muda */
const mov=(base,ks)=>{let a=base;return ks.map(([t,d])=>{a={...a,...d};return[t,a];});};
/* curva sem passar do ponto (cúbica monótona), canal por canal */
const inclina=(K,i,c,j)=>{const n=K.length-1;if(i===0||i===n)return 0;const h0=K[i][0]-K[i-1][0],h1=K[i+1][0]-K[i][0],d0=(K[i][1][c][j]-K[i-1][1][c][j])/h0,d1=(K[i+1][1][c][j]-K[i][1][c][j])/h1;return d0*d1<=0?0:(h0+h1)*3/((2*h1+h0)/d0+(h1+2*h0)/d1);};
export const amostra=(K,t)=>{let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const[a,A]=K[i],[b,B]=K[i+1],h=b-a,u=clamp((t-a)/h,0,1),u2=u*u,u3=u2*u,o={};for(const c of CAN)o[c]=A[c].map((v,j)=>(2*u3-3*u2+1)*v+(u3-2*u2+u)*h*inclina(K,i,c,j)+(3*u2-2*u3)*B[c][j]+(u3-u2)*h*inclina(K,i+1,c,j));return o;};
const z=(p,d)=>[p[0],p[1],p[2]+d,...p.slice(3)],soma=(p,d)=>p.map((v,i)=>v+(d[i]||0));

/* ---- golpes ---- */
const G=GUARDA,PD2=[-.17,0,.42,-24,0],PE2=[.17,0,.95,6,0];
/* armar por cima do ombro direito; o escudo abre e o peso vai para trás */
const ARMA1={bacia:[-.045,.870,-.07],rb:[1,-46,-2],lomba:[-1,-7,-2],peito:[-2,-9,-3],nuca:[0,24,2],cabeca:[-4,24,0],maoD:[-.36,1.63,-.20],lam:[-.18,.50,-.85],poloD:[-1,.25,-.3],maoE:[.32,1.18,.36],face:[.55,.05,.85]};
const cruza=(d)=>({maoD:[-.02,1.30,.56+d],lam:[-.05,.42,.90],poloD:[-.9,-.2,-.1]});
const FIM1=(d)=>({bacia:[.03,.815,.16+d],rb:[13,16,2],lomba:[8,7,2],peito:[9,8,2],nuca:[-12,-14,0],cabeca:[-12,-14,0],maoD:[.25,.92,.50+d],lam:[.42,-.38,.82],poloD:[-.8,-.3,-.2],maoE:[.46,1.10,.16+d],face:[1,.1,.35],poloE:[.9,-.4,-.5]});
const DE=(p,d)=>{const q={};for(const c of['bacia','peE','peD','maoD','maoE'])if(p[c])q[c]=z(p[c],d);return{...p,...q};};
const corte=mov(G,[[0,{}],[.17,{bacia:[-.02,.872,-.05]}],[.40,ARMA1],[.48,{...ARMA1,bacia:[-.03,.865,-.03],maoD:[-.34,1.67,-.10],lam:[-.15,.90,-.42],peD:[-.17,.05,-.18,-44,8]}],[.512,{maoD:[-.24,1.60,.20],lam:[-.12,.96,.26],peD:[-.17,.07,-.04,-40,8]}],
  [.545,{bacia:[0,.845,.07],rb:[8,-14,0],lomba:[4,0,0],peito:[4,-2,0],nuca:[-6,6,0],cabeca:[-10,8,0],peD:[-.17,.08,.14,-32,4],...cruza(.02)}],
  [.61,{...FIM1(.10),peD:PD2}],[.72,{bacia:[.03,.795,.27],maoD:[.33,.80,.42],lam:[.80,-.52,.30]}],[.88,{}],
  [1.21,{...DE(G,.35),peE:[.15,.0,.25,2,0],peD:PD2,rb:[4,-8,0],peE:[.16,.05,.40,2,4]}],[1.32,{...DE(G,.60),peD:PD2,peE:PE2,rb:[3,4,0],nuca:[-4,0,0],cabeca:[-5,0,0]}],[1.60,{...DE(G,.67),peE:[.15,0,.95,2,0],peD:[-.17,0,.42,-46,0]}]]);
/* três tempos: direita-esquerda, volta, e o terceiro que espera */
const d1=.35,ARMA2={bacia:[.05,.835,.27],rb:[8,38,2],lomba:[4,8,2],peito:[3,12,2],nuca:[-6,-24,0],cabeca:[-8,-26,0],maoD:[.30,1.22,.42],lam:[.72,.28,-.52],poloD:[-.5,-.6,.3],maoE:[.50,1.08,.10],face:[1,.1,.3]};
const FIM2={bacia:[-.03,.830,.62],rb:[8,-30,-2],lomba:[4,-6,-2],peito:[4,-8,-2],nuca:[-6,18,0],cabeca:[-8,20,0],maoD:[-.50,1.10,.78],lam:[-.66,-.08,.74],poloD:[-.8,-.5,-.4],maoE:[.30,1.10,.86],face:[.7,.05,.7],poloE:[.9,-.6,-.1]};
const ALTO={bacia:[-.01,.915,.62],rb:[-5,-16,0],lomba:[-5,-4,0],peito:[-7,-4,0],nuca:[6,10,0],cabeca:[4,10,0],maoD:[-.13,1.86,.58],lam:[.04,.42,-.90],poloD:[-1,.1,.4],maoE:[.30,1.34,.98],face:[.35,.25,1]};
const QUEDA=(d)=>({bacia:[.0,.745,.20+d],rb:[24,2,0],lomba:[14,0,0],peito:[13,0,0],nuca:[-16,0,0],cabeca:[-20,0,0],maoD:[-.02,.74,.78+d],lam:[.03,-.42,.90],poloD:[-1,.0,-.2],maoE:[.38,.92,.34+d],face:[.8,.3,.6],poloE:[.9,-.2,-.5]});
const tres=mov(G,[...corte.slice(0,7).map(([t,p])=>[t,p]),[.72,{bacia:[.03,.795,.27],maoD:[.33,.80,.42],lam:[.80,-.52,.30]}],[.88,{bacia:[.04,.81,.27]}],
  [1.20,ARMA2],[1.33,{...ARMA2,maoD:[.32,1.25,.44],lam:[.92,.24,-.22],peE:[.16,.04,.42,4,6]}],[1.33+.03,{maoD:[.24,1.24,.68],lam:[.86,.16,.20],peE:[.16,.06,.54,5,6]}],[1.40,{bacia:[.01,.83,.46],rb:[9,8,0],lomba:[4,0,0],peito:[4,0,0],nuca:[-6,-4,0],cabeca:[-8,-4,0],maoD:[-.03,1.18,.98],lam:[-.08,.02,1],peE:[.16,.07,.70,6,2]}],[1.47,{...FIM2,peE:PE2}],[1.58,{maoD:[-.55,1.08,.62],lam:[-.92,-.16,.25]}],[1.72,{bacia:[-.03,.825,.63]}],
  /* espera: arma no alto e parado; é aqui que quem rola cedo apanha */[2.12,ALTO],[2.30,{...ALTO,maoD:[-.12,1.89,.55]}],[2.68,{...ALTO,bacia:[-.015,.922,.60],maoD:[-.12,1.90,.53],lam:[.04,.30,-.95]}],[2.82,{...ALTO,bacia:[0,.90,.70],peD:[-.17,.10,.72,-30,10],maoD:[-.10,1.86,.66],lam:[.04,.86,-.50]}],
  [2.89,{bacia:[0,.83,.86],rb:[10,-4,0],lomba:[6,0,0],peito:[6,0,0],nuca:[-6,2,0],cabeca:[-10,2,0],maoD:[-.06,1.48,1.38],lam:[0,.45,.89],peD:[-.17,.07,1.05,-18,4]}],[2.96,{...QUEDA(.86),peD:[-.17,0,1.22,-16,0],peE:[.17,.02,.95,6,14]}],[3.14,{...QUEDA(.90),bacia:[0,.725,1.10],maoD:[-.02,.70,1.66]}],[3.42,{...QUEDA(.88)}],
  [3.72,{...DE(G,1.20),rb:[8,-8,0],bacia:[0,.84,1.14],peD:[-.17,0,1.22,-20,0],peE:[.16,.05,1.30,4,4]}],[3.84,{...DE(G,1.42),peD:[-.17,0,1.22,-30,0],peE:[.15,0,1.70,2,0]}],[4.15,{...DE(G,1.45),peE:[.15,0,1.70,2,0],peD:[-.17,0,1.22,-46,0]}]]);
/* vertical pesado: ergue, segura 0,9 s, desce */
const pesado=mov(G,[[0,{}],[.38,{...DE(ALTO,-.62),peD:G.peD}],[.55,{maoD:[-.13,1.90,-.06]}],[1.10,{maoD:[-.12,1.93,-.10],bacia:[-.01,.925,-.03],rb:[-7,-18,0],lam:[.04,.18,-.98]}],[1.24,{bacia:[0,.90,.10],peD:[-.17,.13,.02,-34,16],maoD:[-.10,1.88,-.02],lam:[.04,.55,-.84]}],
  [1.36,{bacia:[0,.84,.28],rb:[10,-6,0],lomba:[6,0,0],peito:[6,0,0],nuca:[-6,2,0],cabeca:[-10,2,0],maoD:[-.05,1.50,.80],lam:[0,.45,.89],peD:[-.17,.07,.38,-22,4]}],[1.44,{...QUEDA(.30),bacia:[0,.70,.50],peD:[-.17,0,.60,-16,0],peE:[.17,.03,.25,4,22]}],[1.62,{bacia:[0,.665,.54],rb:[30,2,0],maoD:[-.02,.60,1.10],lam:[.03,-.52,.85]}],[2.00,{}],
  [2.38,{bacia:[0,.80,.48],rb:[14,-10,0],lomba:[8,0,0],peito:[8,0,0],maoD:[-.30,.92,.62],lam:[-.05,.2,.97],maoE:[.22,1.08,.80],face:[.3,.1,1],peE:[.16,.05,.50,4,6]}],[2.54,{...DE(G,.72),peD:[-.17,0,.60,-34,0],peE:[.15,0,1.00,2,0]}],[2.90,{...DE(G,.75),peE:[.15,0,1.00,2,0],peD:[-.17,0,.60,-46,0]}]]);
/* avanço com escudo: ombro atrás da tábua, três passos */
const OMB={rb:[16,-44,0],lomba:[8,-4,0],peito:[8,-4,0],nuca:[-12,22,0],cabeca:[-14,24,0],face:[.06,-.02,1],poloE:[.8,-.7,.1],poloD:[-.7,-.4,-.7]};
const avanco=mov(G,[[0,{}],[.42,{...OMB,bacia:[-.03,.78,-.10],maoE:[.10,1.16,.24],maoD:[-.46,.98,-.18],lam:[-.2,.35,.9]}],[.60,{bacia:[-.02,.775,-.04],peD:[-.17,.03,-.22,-44,10]}],
  [.72,{bacia:[0,.80,.30],peD:[-.16,.11,.20,-26,6],maoE:[.09,1.20,.76],maoD:[-.48,.96,.10]}],[.80,{bacia:[0,.80,.62],peD:[-.16,0,.78,-20,0],peE:[.15,.04,.42,2,26],maoE:[.09,1.20,1.10],maoD:[-.48,.96,.40]}],[.93,{bacia:[0,.81,1.10],peE:[.15,.12,1.15,2,4],maoE:[.09,1.22,1.62],maoD:[-.48,.97,.86]}],[1.02,{bacia:[0,.79,1.46],peE:[.15,0,1.72,2,0],peD:[-.16,.05,1.02,-24,28],maoE:[.06,1.24,2.08],maoD:[-.48,.98,1.18]}],
  [1.12,{bacia:[0,.80,1.60],peD:[-.17,.08,1.30,-34,10],maoE:[.06,1.26,2.20]}],[1.26,{bacia:[0,.80,1.68],peD:[-.17,0,1.42,-44,0],maoE:[.08,1.24,2.16],rb:[13,-38,0]}],[1.50,{bacia:[0,.82,1.64]}],[1.85,{...DE(G,1.47),peD:[-.17,0,1.42,-46,0],peE:[.15,0,1.72,2,0],bacia:[0,.865,1.50]}],[2.1,{...DE(G,1.47),bacia:[0,.885,1.48],peD:[-.17,0,1.42,-46,0]}]]);
const chute=mov(G,[[0,{}],[.20,{bacia:[.06,.90,.04],peD:[-.15,.05,-.18,-30,20]}],[.45,{bacia:[.09,.895,.10],rb:[-8,-6,-3],lomba:[2,0,2],peito:[4,-4,2],nuca:[2,4,0],cabeca:[0,4,0],peD:[-.08,.62,.22,-10,-14],joelhoD:[0,1,.6],maoD:[-.46,1.10,-.02],maoE:[.22,1.24,.42]}],[.52,{bacia:[.08,.89,.17],rb:[-16,2,-3],peD:[-.03,.74,.82,-6,-28]}],[.57,{peD:[-.03,.75,.85,-6,-30]}],[.78,{bacia:[.06,.88,.14],rb:[-4,-6,0],peD:[-.10,.42,.34,-14,-4]}],[.98,{bacia:[0,.85,.20],rb:[6,-12,0],lomba:[4,2,0],peito:[5,2,0],nuca:[-4,4,0],cabeca:[-5,4,0],peD:[-.17,0,.40,-26,0],joelhoD:[0,0,0],...Object.fromEntries(['maoD','maoE'].map(c=>[c,z(G[c],.24)]))}],[1.25,{...DE(G,.36),peE:[.15,.04,.52,2,4],peD:[-.17,0,.40,-34,0]}],[1.45,{...DE(G,.62),peD:[-.17,0,.40,-46,0],peE:[.15,0,.87,2,0]}]]);
const bloqueio=mov(G,[[0,{}],[.30,{bacia:[0,.85,0],rb:[8,-34,0],maoE:[.10,1.27,.42],face:[.08,.10,1],nuca:[-6,14,0],cabeca:[-8,16,0]}],[.50,{}],[.56,{bacia:[-.01,.815,-.12],rb:[-2,-42,-3],lomba:[-3,-4,-2],peito:[2,-6,-3],nuca:[4,16,0],cabeca:[2,18,3],maoE:[.13,1.20,.16],face:[.24,.30,1],maoD:[-.46,1.00,-.10]}],
  [.62,{peD:[-.175,.035,-.40,-49,4]}],[.68,{bacia:[-.01,.80,-.24],peD:[-.18,0,-.52,-50,0],maoE:[.13,1.19,.06],peE:[.15,0,.25,2,-2]}],[.74,{peE:[.15,.04,.12,2,2]}],[.80,{peE:[.15,0,-.02,2,0],bacia:[-.01,.815,-.28]}],[1.10,{...DE(G,-.26),bacia:[0,.86,-.29],peE:[.15,0,-.02,2,0],peD:[-.18,0,-.52,-50,0]}],[1.35,{...DE(G,-.26)}]]);
const dano=mov(G,[[0,{}],[.20,{}],[.26,{rb:[-8,-12,6],lomba:[-9,8,6],peito:[-10,14,8],nuca:[8,-10,-8],cabeca:[10,-16,-10],bacia:[.05,.86,-.10],maoD:[-.50,.98,-.12],lam:[-.45,.35,.80],maoE:[.34,1.06,.22],face:[.7,.0,.7]}],[.40,{bacia:[.05,.845,-.20],peD:[-.19,.05,-.42,-50,6]}],[.52,{bacia:[.03,.82,-.27],peD:[-.19,0,-.62,-52,0],rb:[4,-20,2],lomba:[4,4,2],peito:[6,6,3],nuca:[-2,2,-2],cabeca:[2,0,-3]}],[.72,{peE:[.15,.03,.02,2,0]}],[.86,{...DE(G,-.32),peE:[.15,0,-.10,2,0],peD:[-.19,0,-.62,-50,0]}],[1.15,{...DE(G,-.35)}]]);
const JOE={bacia:[-.02,.47,-.06],rb:[16,-14,0],lomba:[14,0,0],peito:[14,0,0],nuca:[6,2,0],cabeca:[14,2,0],peE:[.16,0,.24,4,0],peD:[-.17,.055,-.46,-14,62],joelhoD:[0,-.4,0]};
const postura=mov(G,[[0,{}],[.10,{}],[.16,{rb:[-10,-20,0],peito:[-10,0,0],cabeca:[-12,10,0],bacia:[0,.85,-.10],maoE:[.46,1.24,.20],face:[1,.5,.2],maoD:[-.52,1.16,-.05]}],[.42,{bacia:[-.01,.68,-.12],rb:[8,-18,2],lomba:[6,0,0],peito:[8,0,2],peD:[-.17,.03,-.42,-24,38],joelhoD:[0,-.2,0]}],
  [.60,{...JOE,maoD:[-.36,.66,.26],lam:[.10,-.92,.36],maoE:[.40,.60,.22],face:[.9,.3,.3]}],[.72,{bacia:[-.02,.45,-.05],rb:[20,-14,0]}],[1.5,{bacia:[-.02,.465,-.05],rb:[17,-14,0]}],[2.3,{bacia:[-.02,.45,-.05],rb:[20,-14,0]}],[2.62,{bacia:[0,.56,.02],rb:[26,-12,0],nuca:[-8,6,0],cabeca:[-10,6,0]}],[3.05,{bacia:[0,.80,.04],rb:[14,-20,0],lomba:[6,0,0],peito:[6,0,0],peD:[-.17,.02,-.36,-30,26],joelhoD:[0,0,0],maoD:[-.38,.88,.22],lam:[-.05,.1,.99],maoE:[.24,1.00,.36],face:[.4,.05,.9]}],[3.45,{...G}]]);
/* cai para trás: senta, rola nas costas, fica, vira de lado, apoia o joelho e a mão, sobe com o peso */
const CHAO={bacia:[0,.165,-.62],rb:[-84,-8,4],lomba:[-3,0,0],peito:[4,0,0],nuca:[10,0,0],cabeca:[12,10,0],peE:[.20,.02,.12,20,-24],peD:[-.18,.02,.26,-24,-52],joelhoE:[.3,1.2,0],joelhoD:[-.2,.6,0],maoD:[-.58,.11,-.86],lam:[-.75,.03,.66],poloD:[-.6,.3,-.6],maoE:[.44,.30,-.80],face:[.35,1,.1],poloE:[.9,.0,-.5]};
const queda=mov(G,[[0,{}],[.08,{}],[.16,{rb:[-16,-10,3],lomba:[-8,0,0],peito:[-10,4,0],nuca:[10,0,0],cabeca:[12,0,0],bacia:[0,.86,-.16],maoE:[.42,1.32,.16],face:[.7,.5,.5],maoD:[-.56,1.24,-.10],lam:[-.5,.6,.6]}],[.34,{bacia:[0,.62,-.42],rb:[-34,-8,3],peE:[.17,.10,.24,6,-22],peD:[-.18,0,-.22,-34,0],maoD:[-.60,.88,-.50]}],[.50,{bacia:[0,.24,-.58],rb:[-56,-8,4],lomba:[10,0,0],peito:[12,0,0],nuca:[14,0,0],cabeca:[16,0,0],peE:[.18,.16,.20,10,-34],peD:[-.18,.03,.18,-24,-30],joelhoE:[.1,1,0],joelhoD:[-.1,1,0],maoD:[-.60,.26,-.80],maoE:[.46,.62,-.62],face:[.5,1,.1],lam:[-.7,.2,.7]}],[.62,CHAO],[.72,{rb:[-80,-8,4],peE:[.20,.05,.12,20,-28]}],[.86,CHAO],[1.60,{...CHAO,cabeca:[22,14,0]}],
  [2.00,{bacia:[.04,.22,-.56],rb:[-52,26,18],lomba:[10,8,6],peito:[16,12,6],nuca:[10,4,0],cabeca:[10,0,0],maoE:[.42,.22,-.62],face:[.7,.6,.3],maoD:[-.44,.30,-.52],lam:[-.6,.1,.8],peD:[-.16,.02,.06,-22,-8],joelhoD:[0,1,0]}],
  [2.42,{bacia:[.02,.45,-.30],rb:[22,12,8],lomba:[14,4,4],peito:[12,0,0],nuca:[-10,0,0],cabeca:[-14,0,0],peE:[.17,0,.14,8,0],peD:[-.17,.055,-.56,-14,62],joelhoE:[0,.3,0],joelhoD:[0,-.4,0],maoD:[-.38,.62,.10],lam:[.05,-.94,.32],poloD:[-.8,.2,-.4],maoE:[.32,.60,.16],face:[.7,.1,.7]}],[2.62,{bacia:[.02,.47,-.26],rb:[30,6,2]}],
  [3.05,{bacia:[.02,.76,-.16],rb:[26,-12,0],lomba:[10,0,0],peito:[8,0,0],joelhoE:[0,0,0],joelhoD:[0,0,0],peD:[-.17,.02,-.44,-30,24],maoD:[-.36,.80,.16],lam:[-.05,-.40,.90]}],[3.50,{...DE(G,-.14),peE:[.17,0,.14,4,0],peD:[-.17,0,-.41,-46,0]}],[3.7,{...DE(G,-.14),peE:[.17,0,.14,4,0]}]]);
/* morre: o joelho cede, a espada segura um instante, tomba de lado. Escudo e espada se soltam */
const LADO={bacia:[.30,.175,.02],rb:[-8,-24,-82],lomba:[8,-4,-4],peito:[10,-6,0],nuca:[14,-8,-10],cabeca:[16,-10,-12],peE:[.30,.03,.72,-60,30],peD:[.16,.08,-.66,-70,64],joelhoE:[.5,.3,1],joelhoD:[.4,.5,1],maoD:[.42,.16,.52],lam:[-.2,-.15,.95],poloD:[.3,.6,.6],maoE:[.92,.09,.42],face:[.2,1,.2],poloE:[.8,.2,.5]};
const morte=mov(G,[[0,{}],[.08,{}],[.16,{rb:[-6,-20,-4],peito:[-8,0,-4],cabeca:[-10,8,-4],bacia:[0,.86,-.08],maoE:[.40,1.10,.20],face:[.8,.1,.4]}],[.50,{bacia:[-.01,.70,-.10],rb:[10,-16,0],lomba:[8,0,0],peito:[10,0,0],nuca:[8,0,0],cabeca:[12,0,0],peD:[-.17,.03,-.42,-24,38],joelhoD:[0,-.2,0],maoD:[-.32,.84,.32],lam:[.08,-.90,.42],maoE:[.44,.72,.16]}],[.70,{...JOE,maoD:[-.22,.72,.34],lam:[.05,-.97,.24],maoE:[.42,.50,.10],face:[1,.2,.1],cabeca:[20,0,0]}],[.80,{bacia:[-.02,.44,-.05]}],[1.40,{rb:[22,-14,-3],nuca:[14,0,0],cabeca:[24,0,-4]}],
  [1.62,{bacia:[.08,.42,-.04],rb:[20,-16,-18],lomba:[12,0,-6],peito:[14,0,-8],maoD:[-.10,.58,.42],lam:[-.1,-.6,.8],maoE:[.56,.36,.16]}],[1.92,{...LADO,bacia:[.24,.27,0],rb:[4,-22,-58],peE:[.20,0,.44,-20,0],peD:[-.02,.12,-.50,-40,62]}],[2.04,LADO],[2.12,{rb:[-6,-24,-79],bacia:[.30,.185,.02]}],[2.24,LADO],[2.5,LADO]]);

/* ---- andar ---- os pés pousam em lugares fixos do chão; a bacia passa por cima */
const passo=(v,cic,o={})=>t=>{const L=v*cic,ap=o.apoio||.62,al=o.alt||.085,f=t/cic,p={...PARADO,...(o.base||{})},pe=(fa,x,g)=>{const u=f+fa,n=Math.floor(u),r=u-n;/* apoio de r=0 a ap */const zn=(n-fa)*L+L*(ap*.5)-0;if(r<ap){const a=r/ap;return[x,0,L*(n-fa+ap/2),g,o.re?20*ss(.25,0,a):-14*ss(.10,0,a)+34*ss(.68,1,a)];}const q=(r-ap)/(1-ap),e=ss(0,1,q);return[x,al*sin(PI*q)**.8*(1-.35*q),mix(zn,zn+L,e),g,o.re?20*ss(.2,.9,q):mix(34,-14,ss(0,.75,q))];};
  const a=f*2*PI,zb=v*t+L*.0,pE=pe(0,.095,6),pD=pe(.5,-.095,-6),c=cos(a-ap*PI),s=sin(a-ap*PI*.5);
  p.peE=pE;p.peD=pD;p.bacia=[.028*cos(a-ap*PI*1.0),(o.y||.925)-.016*cos(2*a-.6),zb+.02];p.rb=[o.inc||2,-7*c,2.4*cos(a-ap*PI)];p.lomba=[1,3*c,-1.4*cos(a-ap*PI)];p.peito=[2,8*c,-1];p.nuca=[-1,-2*c,0];p.cabeca=[1,-2*c,0];
  p.maoD=[-.37,.93+.01*c,zb+.07+(o.bal||.15)*c];p.lam=[-.14,-.90,.42-.10*c];p.maoE=[.35,.94,zb+.10-(o.bal||.15)*.6*c];p.face=[1,.05,.20];
  if(o.guarda){const g=DE(GUARDA,zb);p.maoD=soma(g.maoD,[0,.01*c,.03*c]);p.lam=g.lam;p.maoE=soma(g.maoE,[0,.012*c,-.02*c]);p.face=g.face;p.poloE=g.poloE;p.poloD=g.poloD;p.rb=[4,-20-5*c,1.5*c];p.lomba=[4,3+2*c,0];p.peito=[5,3+3*c,0];p.nuca=[-4,8,0];p.cabeca=[-5,8,0];}return p;};
const respira=(p,t,k=1)=>{const a=sin(t*2*PI/3.6),b=sin(t*2*PI/7.2+1);return{...p,bacia:soma(p.bacia,[.004*b*k,-.003*a*k]),lomba:soma(p.lomba,[-.6*a*k]),peito:soma(p.peito,[-1.3*a*k,0,.3*b]),cabeca:soma(p.cabeca,[.8*a*k,1.5*b]),maoD:soma(p.maoD,[-.003*a,.006*a*k]),maoE:soma(p.maoE,[.003*a,.006*a*k])};};
/* vira 90 graus com três passos; o quadril chega antes do escudo */
const girar=t=>{const D=PI/180,rot=(p,g)=>{const c=cos(g*D),s=sin(g*D);return[p[0]*c+p[2]*s,p[1],-p[0]*s+p[2]*c,...p.slice(3)];},st=[[.10,.42,'E'],[.42,.82,'D'],[.82,1.15,'E']],aF={E:[0,50,90],D:[0,90]};
  const gE=t<.42?50*ss(.10,.42,t):50+40*ss(.82,1.15,t),gD=90*ss(.42,.82,t),y=90*ss(.12,1.15,t),up=(a,b)=>.055*sin(PI*clamp((t-a)/(b-a),0,1)),yv=90*ss(.0,1.0,t),p={...GUARDA};
  const f=(q,g,u)=>{const r=rot(q,g);r[1]=u;r[3]+=g;return r;};p.peE=f(GUARDA.peE,gE,max(up(.10,.42),up(.82,1.15)));p.peD=f(GUARDA.peD,gD,up(.42,.82));p.bacia=rot(GUARDA.bacia,y);p.bacia[1]=.875-.012*sin(PI*clamp(t/1.15,0,1));p.rb=soma(GUARDA.rb,[0,y,0]);p.cabeca=soma(GUARDA.cabeca,[0,(yv-y)*.8,0]);for(const c of['maoD','lam','poloD','maoE','face','poloE'])p[c]=rot(GUARDA[c],y);return p;};
const olha=mov(PARADO,[[0,{}],[1.0,{}],[1.7,{cabeca:[2,34,0],nuca:[0,10,0]}],[3.0,{}],[3.6,{cabeca:[4,4,0],nuca:[-1,2,0]}],[4.4,{maoD:PARADO.maoD}],[5.4,{cabeca:[2,-30,0],nuca:[0,-8,0]}],[7.0,{}],[7.8,{cabeca:[4,4,0],nuca:[-1,2,0]}],[10.8,{}]]);

const recuo=t=>{const p=passo(-.85,.92,{guarda:1,y:.875,apoio:.68,alt:.05,re:1})(t);p.maoE=soma(p.maoE,[-.02,.05,.02]);p.nuca=[-6,10,0];return p;};
const CORRE={y:.885,apoio:.30,alt:.24,inc:11,bal:.20},correr=passo(4,.72,CORRE);
/* corre dois ciclos e trava: pé à frente, tronco para trás, joelho cede, a guarda sobe */
const T0=1.44,Z0=4*T0,freio=mov(correr(T0-.06),[[-.06,{}],[0,correr(T0)],[.17,{bacia:[-.02,.835,Z0+.60],rb:[-3,-10,0],lomba:[2,0,0],peito:[3,0,0],peD:[-.17,0,Z0+1.02,-40,0],peE:[.12,.04,Z0+.47,4,38],maoD:[-.44,1.0,Z0+.60],lam:[-.2,-.3,.9],maoE:[.30,1.08,Z0+.88],face:[.6,.05,.8],poloE:[.9,-.6,-.1]}],[.34,{bacia:[-.01,.785,Z0+.94],rb:[-6,-18,0],peE:[.15,.10,Z0+1.0,3,8],lam:[-.15,.3,.9]}],[.48,{bacia:[0,.80,Z0+1.14],rb:[2,-24,0],peE:[.15,0,Z0+1.54,2,0]}],[.62,{...DE(GUARDA,Z0+1.29),bacia:[0,.835,Z0+1.30],rb:[7,-28,0]}],[.95,{...DE(GUARDA,Z0+1.29)}]]);
const parar=t=>t<T0?correr(t):amostra(freio,min(t-T0,.95));
const POMO={maoD:[-.36,1.40,-.06],lam:[-.10,.72,-.68],poloD:[-1,-.1,-.4]};
const pomo=mov(GUARDA,[[0,{}],[.22,{bacia:[-.02,.87,-.05],maoD:[-.40,1.26,.02],lam:[-.10,.95,.1]}],[.40,{...POMO,bacia:[-.02,.87,-.05],rb:[2,-46,0],peito:[4,-6,0],nuca:[0,24,0],cabeca:[-4,26,0],maoE:[.34,1.10,.34],face:[.7,0,.7],peE:[.15,.04,.34,2,0]}],[.45,{bacia:[-.01,.87,.03],peE:[.15,.03,.46,2,2]}],[.53,{bacia:[.02,.85,.24],rb:[10,10,0],lomba:[5,4,0],peito:[6,6,0],nuca:[-8,-8,0],cabeca:[-10,-8,0],maoD:[-.05,1.50,.72],lam:[-.18,.66,-.72],peE:[.15,0,.56,2,0]}],[.60,{maoD:[-.02,1.47,.74]}],[.80,{bacia:[0,.86,.24],rb:[6,-14,0],maoD:[-.30,1.22,.42],lam:[-.1,.95,.3],peD:[-.17,.04,-.02,-46,6]}],[1.03,{...DE(GUARDA,.31),peE:[.15,0,.56,2,0],peD:[-.17,0,.04,-48,0]}],[1.2,{...DE(GUARDA,.31),peE:[.15,0,.56,2,0]}]]);
/* o escudo bate para fora, a guarda do outro abre, a ponta entra por baixo */
const responde=mov(GUARDA,[[0,{}],[.24,{bacia:[0,.86,-.03],maoE:[.02,1.22,.36],face:[-.25,.05,1],rb:[5,-40,0]}],[.36,{maoE:[.36,1.30,.52],face:[.75,.1,.7],rb:[4,-12,0],bacia:[.02,.87,.02],nuca:[-4,2,0],cabeca:[-5,4,0]}],[.62,{maoD:[-.40,1.18,-.12],lam:[.10,.08,.99],poloD:[-.8,-.2,-.8],rb:[2,-40,0],bacia:[-.01,.86,-.04],nuca:[-2,20,0],cabeca:[-4,22,0],maoE:[.42,1.18,.34],face:[.95,.1,.4]}],[.70,{peE:[.15,.05,.36,2,-4]}],[.84,{maoD:[-.10,1.26,.92],lam:[.03,.05,1],poloD:[-.9,-.5,0],rb:[14,14,0],lomba:[6,4,0],peito:[6,8,0],nuca:[-10,-12,0],cabeca:[-10,-12,0],bacia:[.02,.77,.36],peE:[.16,0,.84,2,0],peD:[-.17,.01,-.27,-44,18],maoE:[.50,1.05,.24],face:[1,.1,.2]}],[1.0,{maoD:[-.09,1.24,.95]}],[1.30,{bacia:[0,.83,.44],rb:[6,-18,0],lomba:[4,2,0],peito:[5,2,0],nuca:[-4,8,0],cabeca:[-5,8,0],maoD:[-.36,1.08,.50],peD:[-.17,.05,.04,-46,8]}],[1.60,{...DE(GUARDA,.59),peE:[.16,0,.84,2,0],peD:[-.17,0,.32,-48,0]}],[1.75,{...DE(GUARDA,.59),peE:[.16,0,.84,2,0]}]]);

/* fases: [aviso até, ativo até, recuperação até]; ref: vídeo e segundo de comparação */
export const MOV={
  parado:{n:'Parado, vigiando a estrada',dur:10.8,laco:1,f:t=>respira(amostra(olha,t),t),ref:null},
  andar:{n:'Andar',dur:1.12*4,laco:1,f:passo(1.25,1.12),desloca:1.25*1.12*4,ref:null},
  rondar:{n:'Avançar em guarda',dur:.96*4,laco:1,f:passo(1.15,.96,{guarda:1,y:.885,apoio:.66,alt:.06}),desloca:1.15*.96*4,ref:['zzeIpjQ8FBw',180]},
  recuar:{n:'Recuar atrás do escudo',dur:.92*3,laco:1,f:recuo,desloca:-.85*.92*3,ref:null},
  parar:{n:'Correr e travar',dur:2.7,f:parar,desloca:Z0+1.29,ref:null},
  girar:{n:'Virar com três passos',dur:1.6,f:girar,ref:null},
  corte:{n:'Corte de cima',dur:1.60,k:corte,fases:[.48,.61,1.21],desloca:.67,alvo:1.62,ref:['piR0od0u3r8',148]},
  tres:{n:'Três tempos, o terceiro atrasado',dur:4.15,k:tres,fases:[.48,.61,.88,1.33,1.47,1.72,2.82,2.96,3.84],desloca:1.45,alvo:2.30,ref:['piR0od0u3r8',148]},
  pesado:{n:'Vertical pesado',dur:2.90,k:pesado,fases:[1.30,1.44,2.54],desloca:.75,alvo:1.62,ref:['piR0od0u3r8',150]},
  avanco:{n:'Avanço com escudo',dur:2.1,k:avanco,fases:[.60,1.05,1.85],desloca:1.47,alvo:2.55,ref:null},
  chute:{n:'Chute',dur:1.45,k:chute,fases:[.45,.55,1.15],desloca:.62,alvo:1.15,ref:null},
  pomo:{n:'Pomo no rosto',dur:1.2,k:pomo,fases:[.45,.53,1.03],desloca:.31,alvo:.86,ref:null},
  responde:{n:'Aparar e responder',dur:1.75,k:responde,fases:[.70,1.0,1.6],desloca:.59,alvo:1.85,ref:null},
  bloqueio:{n:'Bloqueio com impacto',dur:1.35,k:bloqueio,golpe:.50,desloca:-.26,ref:['zzeIpjQ8FBw',199]},
  dano:{n:'Atingido no ombro',dur:1.15,k:dano,golpe:.20,desloca:-.35,ref:null},
  postura:{n:'Postura quebrada',dur:3.45,k:postura,golpe:.10,ref:null},
  queda:{n:'Derrubado e levantar',dur:3.7,k:queda,golpe:.08,desloca:-.14,ref:['sVWERhTaOmY',22]},
  morte:{n:'Morte',dur:4.2,k:morte,golpe:.08,solta:{escudo:1.66,espada:1.80},ref:null}};
export const pose=(m,t)=>{const o=MOV[m];return o.f?o.f(t):amostra(o.k,min(t,o.k.at(-1)[0]));};
