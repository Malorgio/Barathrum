/* Movimentos do Caçador. Metros no corpo de 1,78 m, segundos, graus. Os pés são escritos no chão.
   Canais do arco: mira (para onde aponta), cima (lâmina de cima), puxa [corda ao punho, mão na corda], pega [mão na aljava, mão na faca]. */
import {PARADO,amostra,mov,DE,passo,respira,MOV as DO_CAVALEIRO} from '../movimentos.js';
const PI=Math.PI,{sin,cos,min,max}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},K=k=>t=>amostra(k,min(max(t,0),k.at(-1)[0]));
const F=.165,junto=(A,B,k)=>{if(k<=0)return A;if(k>=1)return B;const o={};for(const c in B)o[c]=(A[c]||B[c]).map((v,i)=>mix(v,B[c][i]??v,k));return o;};
/* parado: arco baixo na esquerda, atravessado à frente da coxa */
export const P0={...PARADO,maoE:[.31,.93,.20],poloE:[.8,-.3,-.7],mira:[.10,-.72,.62],cima:[-.10,.60,.79],puxa:[F,0],pega:[0,0],maoD:[-.35,.92,.10],lam:[-.10,-.55,.80]};
/* de lado para o alvo, arco a meia altura, mão direita livre */
export const G={...P0,bacia:[0,.905,-.03],rb:[1,-48,0],lomba:[1,-3,0],peito:[2,-4,0],nuca:[-2,22,0],cabeca:[-2,30,0],peE:[.11,0,.23,6,0],peD:[-.13,0,-.25,-68,0],
  maoE:[.08,1.17,.42],poloE:[.8,-.8,-.1],mira:[-.05,-.30,.95],cima:[-.28,.90,.30],maoD:[-.27,1.03,.14],lam:[-.1,.25,.95],poloD:[-.8,-.5,-.5]};
/* corda no queixo: ombros em linha com a flecha, cotovelo alto atrás */
const CHEIA={bacia:[.01,.915,-.02],rb:[0,-66,0],lomba:[-1,-5,0],peito:[-3,-9,1],nuca:[1,33,-1],cabeca:[3,45,-5],maoE:[-.045,1.485,.605],poloE:[.7,-.75,0],mira:[0,0,1],cima:[-.16,1,0],puxa:[.700,1],poloD:[-.55,.30,-1],lam:[-.1,1,.1]};
const NOCA={rb:[1,-54,0],peito:[2,-5,0],nuca:[2,24,0],cabeca:[8,30,0],maoE:[.0,1.22,.45],mira:[0,-.22,1],cima:[-.30,1,.2],puxa:[.215,1],pega:[0,0],lam:[-.2,.9,.4],poloD:[-.9,-.2,-.5]};
const SOLTA={puxa:[F,0],maoD:[-.36,1.50,-.26],lam:[-.5,.7,-.5],poloD:[-.6,.1,-1]};
/* aviso: a mão some atrás do ombro, a flecha vem, a corda vai ao queixo; só então parte */
const tiro=({pega,noca,cheio,solta,fim,alto=[0,0,1],x={},w={}})=>{const C={...CHEIA,mira:alto,maoE:[CHEIA.maoE[0],CHEIA.maoE[1]+alto[1]*.5,CHEIA.maoE[2]],...x};return mov(G,[[0,{}],[pega*.55,{maoD:[-.34,1.50,-.02],lam:[-.2,.5,-.8],poloD:[-1,.2,-.1],rb:[0,-52,0]}],[pega-.03,{pega:[1,0],lam:[.42,-.88,-.1],poloD:[-.8,.6,.1],cabeca:[0,28,0],peito:[1,-2,2]}],[pega+.05,{}],
  [mix(pega,noca,.52),{pega:[0,0],maoD:[-.38,1.52,.06],lam:[-.3,-.3,.9],poloD:[-1,.1,-.3],maoE:[.05,1.22,.44]}],[noca,{...NOCA}],[noca+.06,{}],[mix(noca,cheio,.45),{maoE:[-.02,1.42,.53],mira:[0,mix(-.08,alto[1],.6),1],puxa:[.40,1],poloD:[-.8,.1,-.8],lam:[-.1,1,.2],rb:[0,-60,0],nuca:[2,29,0],cabeca:[4,37,-2]}],[cheio,C],[mix(cheio,solta,.6),{puxa:[C.puxa[0]+.006,1],...w}],[solta,{}],
  [solta+.035,{...SOLTA,puxa:[F,0],maoD:[-.20,1.53,-.16]}],[solta+.12,{maoD:SOLTA.maoD,maoE:[C.maoE[0]+.02,C.maoE[1]-.02,C.maoE[2]+.015],cima:[-.10,1,.22]}],[mix(solta,fim,.45),{rb:[0,-62,0],maoE:[.0,1.40,.56],mira:[0,-.10,1]}],[fim-.05,{...G}],[fim,G]]);};
const TA={pega:.26,noca:.58,cheio:.96,solta:1.20,fim:2.0,alto:[0,-.135,1]},TM={pega:.28,noca:.62,cheio:1.02,solta:1.30,fim:2.4},TP={pega:.36,noca:.80,cheio:1.38,solta:1.80,fim:3.4,x:{puxa:[.735,1],bacia:[-.02,.895,-.05],rb:[-3,-68,0],peito:[-5,-10,2],peE:[.12,0,.23,6,0]}};
const fl=(n,o,alvo,q)=>({n,pega:o.pega,noca:o.noca,solta:o.solta,alvo,q});
const AV=tiro(TA),MI=tiro(TM),PES=tiro({...TP,w:{peito:[-6,-11,2]}});
/* escuta: a cabeça procura, o corpo não */
const escuta=mov(P0,[[0,{}],[1.2,{}],[1.8,{cabeca:[-2,-34,4],nuca:[0,-14,0]}],[3.6,{cabeca:[-3,-36,5]}],[4.1,{cabeca:[8,10,0],nuca:[4,2,0]}],[5.2,{}],[5.7,{cabeca:[-4,42,-5],nuca:[0,16,0],peito:[2,8,0],bacia:[-.012,.944,0]}],[7.6,{cabeca:[-4,46,-6]}],[8.3,{cabeca:[4,4,0],nuca:[-1,2,0],peito:[2,1,0],bacia:P0.bacia}],[9.6,P0]]);
/* espreita: agachado, flecha já na corda, sola inteira no chão */
const VE=.75,CE=1.35,esp0=passo(VE,CE,{y:.790,apoio:.70,alt:.075}),espreita=t=>{const p=esp0(t),z=VE*t,c=cos(t/CE*2*PI-.7*PI);return{...P0,...p,rb:[17,-26-4*c,1.5*c],lomba:[9,-2,0],peito:[8,-3+3*c,0],nuca:[-13,13,0],cabeca:[-15,18-2*c,0],maoE:[.10,1.00+.008*c,z+.50],poloE:[.9,-.5,-.1],mira:[-.22,-.42,.88],cima:[-.55,.78,.25],puxa:[.20,1],pega:[0,0],lam:[-.2,.9,.4],poloD:[-1,-.1,-.4],maoD:[-.2,1,z+.2]};};
/* corrida: fase no ar, tronco adiante, arco na mão como peso de balança */
const VC=5.6,CC=.64,cor0=passo(VC,CC,{apoio:.34,alt:.30,y:.885,inc:13}),corre=t=>{const p=cor0(t),z=VC*t,a=t/CC*2*PI,c=cos(a-.34*PI),s2=sin(a*2-.5);const j=[...p.bacia];j[1]=.885+.028*s2;j[2]=z-.04;return{...P0,...p,bacia:j,rb:[14,-11*c,3*c],lomba:[4,6*c,-1],peito:[4,15*c,-1],nuca:[-9,-5*c,0],cabeca:[-10,-5*c,0],maoD:[-.27+.05*c,1.13+.09*c,z+.14+.30*c],lam:[.15,.45+.4*c,.85],poloD:[-.5,-.5,-1],maoE:[.31,1.04-.06*c,z+.13-.25*c],poloE:[.6,-.5,-1],mira:[.25,-.80,.30],cima:[-.05,.30,.95],puxa:[F,0],pega:[0,0]};};
/* troca de árvore: agacha atrás de um tronco, corre de lado 4,6 m com o corpo virado, para atrás do outro e já mira */
const LADO=4.6,TT=[.42,1.72],zero=(p,z)=>{const q=DE(p,-z);return q;};
const AG={...G,bacia:[0,.74,-.04],rb:[16,-40,0],lomba:[9,-2,0],peito:[8,-3,0],nuca:[-12,20,0],cabeca:[-14,24,0],maoE:[.14,.98,.44],mira:[-.2,-.45,.87],cima:[-.5,.8,.25],maoD:[-.28,.90,.20],peE:[.14,0,.28,6,0],peD:[-.17,.02,-.26,-50,14]};
const anda=t=>{const u=clamp((t-TT[0])/(TT[1]-TT[0]),0,1);/* acelera e freia */return LADO*(u*u*(3-2*u)*.55+u*.45);};
const troca=t=>{const d=anda(t),te=d/VC+CC*.17,a=ss(TT[0]-.10,TT[0]+.16,t),b=ss(TT[1]-.20,TT[1]+.10,t),c=zero(corre(te),VC*te),q=t<1?junto(respira(AG,t),c,a):junto(c,junto(AG,respira(G,t),ss(TT[1]+.15,TT[1]+.60,t)),b);return q;};
const trocaLugar=t=>[-anda(t),-90*(ss(TT[0]-.22,TT[0]+.10,t)-ss(TT[1]-.12,TT[1]+.16,t))];
/* fuga: vira e some; olha uma vez por cima do ombro */
const VF=5.6,fuga=t=>{const v=ss(0,.45,t),te=max(0,t-.18),d=VF*te*ss(0,.5,te),tp=d/VF+.11,c=zero(corre(tp),VF*tp),o=junto(G,c,v),k=ss(1.0,1.2,t)*(1-ss(1.6,1.8,t));return{...o,nuca:[o.nuca[0]+4*k,o.nuca[1]-34*k,0],cabeca:[o.cabeca[0]+4*k,o.cabeca[1]-52*k,8*k]};};
const fugaLugar=t=>{const te=max(0,t-.18),d=VF*te*ss(0,.5,te),g=-180*ss(.05,.42,t)+(-14)*ss(.6,1.6,t);return[-.55*ss(.3,2,t)*d*.18,g,-d];};
/* faca: só encurralado. Mão ao cabo, corte de cima para dentro, arco afastado */
const faca=mov(G,[[0,{}],[.22,{pega:[0,1],lam:[-.15,-.96,-.10],poloD:[-1,.1,-.6],cabeca:[4,26,0],maoE:[.34,1.20,.30],mira:[.5,-.3,.8],cima:[-.3,.9,.3]}],[.32,{}],[.46,{pega:[0,0],maoD:[-.36,1.14,.16],lam:[-.1,-.25,.95],bacia:[0,.86,-.02],rb:[7,-32,0]}],
  [.80,{maoD:[-.42,1.44,-.10],lam:[-.25,.75,.55],poloD:[-1,-.1,-.4],rb:[3,-46,0],peito:[2,-10,0],nuca:[-3,26,0],cabeca:[-4,30,0],bacia:[-.02,.85,-.07]}],[.95,{maoD:[-.42,1.47,-.13]}],[.98,{peE:[.13,.05,.36,4,-4]}],
  [1.08,{bacia:[.02,.80,.20],rb:[12,6,0],lomba:[7,6,0],peito:[8,10,0],nuca:[-11,-9,0],cabeca:[-12,-11,0],peE:[.14,0,.52,4,0],peD:[-.15,.01,-.24,-52,22],maoD:[.02,1.20,.68],lam:[.55,.10,.80],poloD:[-1,-.3,0],maoE:[.46,1.12,.10],mira:[.9,-.3,.3],cima:[-.2,.8,.5]}],[1.13,{maoD:[.14,1.10,.62],lam:[.85,-.15,.45]}],[1.35,{maoD:[.02,1.06,.50],rb:[8,-8,0],peito:[5,4,0],bacia:[.01,.83,.16]}],[1.48,{peE:[.13,.05,.38,5,3]}],[1.63,{...G,maoD:[-.30,1.10,.30],lam:[0,.15,1],maoE:[.30,1.12,.28],mira:[.4,-.4,.8],bacia:[0,.86,-.03],rb:[6,-34,0]}],[1.9,{}]]);
/* arma o laço: joelho no chão, duas mãos no trabalho, para e escuta. O arco fica encostado ao lado */
const L0={...P0,bacia:[0,.47,-.10],rb:[30,-4,0],lomba:[15,0,0],peito:[14,0,0],nuca:[2,0,0],cabeca:[8,0,0],peE:[.17,0,.24,8,0],peD:[-.16,.055,-.52,-10,62],joelhoD:[0,-.4,0],maoE:[.09,.30,.42],poloE:[1,.2,-.1],maoD:[-.10,.28,.40],lam:[.6,-.3,.7],poloD:[-1,.2,-.1]};
const laco=mov(L0,[[0,{}],[.5,{maoD:[-.05,.22,.46],lam:[.5,-.6,.6]}],[.9,{maoE:[.13,.27,.45],maoD:[-.13,.30,.38]}],[1.3,{maoD:[-.03,.20,.47],cabeca:[11,3,0]}],[1.7,{maoE:[.07,.24,.47]}],[2.1,{maoD:[-.14,.36,.36],maoE:[.12,.36,.38]}],[2.45,{cabeca:[-20,-38,4],nuca:[-14,-20,0],rb:[22,-8,0],peito:[8,-6,0]}],[3.7,{cabeca:[-22,-42,5]}],[4.1,{cabeca:[8,4,0],nuca:[2,2,0],rb:[30,-4,0],peito:[14,0,0]}],[4.6,{maoD:[-.05,.20,.46],maoE:[.10,.25,.45]}],[5.4,L0]]);
const Z=(p,d)=>DE(p,d);
const ating=mov(G,[[0,{}],[.20,{}],[.26,{rb:[-9,-34,7],lomba:[-8,8,5],peito:[-10,16,8],nuca:[9,-6,-6],cabeca:[13,-10,-10],bacia:[.04,.87,-.11],maoD:[-.50,1.16,.02],maoE:[.32,1.26,.28],mira:[.4,.1,.9],cima:[-.5,.8,-.2]}],[.36,{peD:[-.16,.06,-.40,-66,8]}],[.48,{peD:[-.17,0,-.60,-66,0],bacia:[.02,.82,-.28],rb:[10,-40,2],lomba:[8,0,2],peito:[10,2,3],nuca:[-2,10,-2],cabeca:[2,14,-3],maoD:[-.20,1.10,.02],lam:[.5,.6,.5]}],[.70,{peE:[.13,.04,.0,6,0]}],[.86,{...Z(G,-.33),peE:[.12,0,-.10,6,0],peD:[-.17,0,-.60,-66,0]}],[1.3,{...Z(G,-.33),peE:[.12,0,-.10,6,0],peD:[-.17,0,-.60,-66,0]}]]);
/* postura quebrada: leve como é, cai sobre um joelho e a mão; o arco fica fora do chão */
const quebra=mov(G,[[0,{}],[.10,{}],[.17,{rb:[-10,-24,3],peito:[-11,4,4],cabeca:[-6,14,0],bacia:[0,.85,-.12],maoE:[.46,1.30,.16],mira:[.8,.1,.6],cima:[-.2,.9,-.3],maoD:[-.52,1.20,-.06]}],[.42,{bacia:[-.01,.66,-.14],rb:[14,-20,2],peito:[12,0,2],peD:[-.17,.03,-.44,-24,38],joelhoD:[0,-.2,0],maoD:[-.42,.60,.06],lam:[.1,.2,1]}],[.62,{bacia:[-.02,.44,-.08],rb:[36,-12,-4],lomba:[14,0,-2],peito:[12,0,-3],nuca:[-2,2,0],cabeca:[4,4,2],peE:[.16,0,.25,6,0],peD:[-.17,.055,-.48,-14,62],joelhoD:[0,-.4,0],maoD:[-.34,.105,.30],poloD:[-1,.3,-.4],maoE:[.42,.66,.30],mira:[.6,-.5,.6],cima:[-.05,.45,.90]}],[.76,{bacia:[-.02,.42,-.07],rb:[39,-12,-4]}],[1.5,{bacia:[-.02,.44,-.07],cabeca:[-16,10,0],nuca:[-10,4,0]}],[2.0,{}],[2.45,{bacia:[0,.56,.0],rb:[28,-16,0],maoD:[-.30,.52,.32],poloD:[-.9,-.1,-.5]}],[2.9,{bacia:[0,.80,.0],rb:[14,-32,0],lomba:[6,0,0],peito:[7,0,0],peD:[-.15,.02,-.36,-40,24],joelhoD:[0,0,0],maoE:[.20,1.04,.42],mira:[.1,-.4,.9],cima:[-.3,.85,.4]}],[3.3,{...G}]]);
/* derrubado: rola nas costas, vira, sobe pela mão no joelho; o arco fica estendido ao lado para não quebrar */
const QUEDA=DO_CAVALEIRO.queda.k,DEI={mira:[.95,.30,0],cima:[.12,.10,.99]},arcoQ=mov({mira:G.mira,cima:G.cima},[[0,{}],[.10,{}],[.30,{mira:[.8,.0,.6],cima:[-.3,.9,-.2]}],[.80,{mira:[.9,.3,.2],cima:[.1,.35,.93]}],[1.0,DEI],[2.9,DEI],[3.8,{mira:[.9,-.3,.1],cima:[.05,.12,.99]}],[4.5,{mira:[.6,-.6,.4],cima:[0,.45,.9]}],[5.4,{mira:G.mira,cima:G.cima}],[5.5,{}]]);
const queda=t=>{const T=min(t,5.5),p={...amostra(QUEDA,T)},a=ss(0,.12,t),b=ss(4.95,5.45,t),q=amostra(arcoQ,T),o={...G};for(const c in p){if(!G[c])continue;const g=Z(G,c==='peE'||c==='peD'?0:-.72)[c];o[c]=p[c].map((v,i)=>t<.12?mix(G[c][i]??v,v,a):v);if(b>0&&c!=='peE'&&c!=='peD')o[c]=o[c].map((v,i)=>mix(v,g[i]??v,b));}
  const j=ss(3.75,4.1,t)*(1-ss(4.75,5.1,t)),y=o.bacia[1];o.maoD=o.maoD.map((v,i)=>mix(v,[.0,y+.06,-.60][i],j));o.maoE=[o.maoE[0]+.05,max(o.maoE[1],.10),o.maoE[2]];return{...o,...q};};
/* morte: sente a flecha, dá dois passos curtos, vai aos joelhos, larga o arco, tomba de lado */
const morre=mov(G,[[0,{}],[.08,{}],[.16,{rb:[-11,-34,4],lomba:[-8,2,0],peito:[-12,8,2],nuca:[10,4,0],cabeca:[14,4,0],bacia:[0,.88,-.14],maoE:[.32,1.30,.30],mira:[.3,.1,.9],cima:[-.4,.9,-.2],maoD:[-.42,1.36,-.06]}],[.32,{peD:[-.16,.07,-.42,-60,8]}],[.46,{peD:[-.17,0,-.58,-58,0],bacia:[.01,.83,-.30],rb:[6,-28,2],lomba:[8,0,2],peito:[10,2,2],nuca:[2,2,0],cabeca:[12,0,0],maoD:[-.04,1.20,-.10],lam:[.6,.7,.2],poloD:[-.9,-.4,.3],maoE:[.34,1.04,.10],mira:[.2,-.5,.8],cima:[-.3,.8,.5]}],[.72,{cabeca:[20,-2,0]}],[.95,{peE:[.14,.05,-.04,8,6],bacia:[.02,.76,-.34]}],[1.10,{peE:[.15,0,-.18,8,0]}],
  [1.45,{bacia:[.01,.52,-.30],rb:[14,-14,0],lomba:[12,0,0],peito:[13,0,0],peE:[.16,.055,-.72,8,64],peD:[-.17,.055,-.76,-10,64],joelhoE:[0,-.6,0],joelhoD:[0,-.6,0],maoD:[-.03,.86,-.06],maoE:[.38,.60,-.12],mira:[.6,-.5,.5],cima:[-.05,.35,.93]}],[1.60,{bacia:[.01,.475,-.32]}],[1.72,{bacia:[.01,.49,-.32]}],[2.3,{cabeca:[-8,-6,4],nuca:[-6,0,0],maoE:[.38,.42,-.14],maoD:[-.03,.88,-.08]}],[2.75,{cabeca:[18,-4,8],rb:[10,-12,-6]}],
  [3.15,{bacia:[-.10,.36,-.30],rb:[24,-10,-42],lomba:[8,0,-6],peito:[8,0,-8],nuca:[4,0,-4],cabeca:[10,-4,-10],maoD:[-.42,.40,-.02],poloD:[-.8,.4,.2],maoE:[.16,.52,.06]}],[3.40,{bacia:[-.18,.185,-.30],rb:[38,-8,-80],lomba:[8,0,-2],peito:[6,0,2],nuca:[4,0,10],cabeca:[8,-4,16],maoD:[-.70,.075,.30],lam:[-.4,.1,.9],maoE:[-.38,.12,.42],poloE:[.3,.8,.5],peE:[.02,.10,-.74,20,72],peD:[-.14,.07,-.80,-30,76],joelhoE:[.2,-.2,.8],joelhoD:[-.3,-.2,.8]}],[3.50,{cabeca:[8,-4,10],bacia:[-.18,.20,-.30]}],[3.64,{cabeca:[8,-6,17],bacia:[-.18,.185,-.30]}],[4.6,{maoE:[-.38,.10,.46],peito:[9,0,2]}],[5.2,{}]]);

/* fases: [aviso até, ativo até, volta até]; fl = vida da flecha; lugar = [x, giro, z] do corpo; larga = arco solto; faca = saiu da bainha */
const CH=12;export const ALVO=CH;
export const MOV={
  escuta:{n:'Escuta',dur:9.6,laco:1,f:t=>respira(amostra(escuta,t),t)},
  espreita:{n:'Espreita agachado',dur:CE*4,laco:1,f:espreita,desloca:VE*CE*4,fl:{n:'flecha',pega:-9,noca:-9,solta:1e9}},
  corrida:{n:'Corrida',dur:CC*6,laco:1,f:corre,desloca:VC*CC*6},
  aviso:{n:'Tiro de aviso, no chão',dur:2.0,fases:[1.20,1.24,2.0],f:K(AV),fl:fl('flecha',TA,[.15,0,CH-1.5]),alvo:1},
  mirado:{n:'Tiro mirado',dur:2.4,fases:[1.30,1.34,2.4],f:K(MI),fl:fl('flecha',TM,[.10,1.12,CH-.52]),alvo:1},
  pesada:{n:'Flecha pesada',dur:3.4,fases:[1.80,1.84,3.4],f:K(PES),fl:fl('flecha2',TP,[.02,1.20,CH-.52],1),alvo:1},
  troca:{n:'Troca de árvore',dur:2.9,f:troca,lugar:trocaLugar},
  faca:{n:'Faca, encurralado',dur:1.9,fases:[.95,1.13,1.68],f:K(faca),faca:.27,perto:1},
  laco:{n:'Arma o laço',dur:5.4,laco:1,f:t=>amostra(laco,t),encosta:1},
  dano:{n:'Atingido',dur:1.3,golpe:.20,f:K(ating)},
  postura:{n:'Postura quebrada',dur:3.3,golpe:.10,f:K(quebra)},
  queda:{n:'Queda e levantar',dur:5.5,golpe:.08,f:queda},
  fuga:{n:'Foge para o mato',dur:2.6,f:fuga,lugar:fugaLugar},
  morte:{n:'Morte',dur:5.2,golpe:.08,f:K(morre),larga:2.45}};
