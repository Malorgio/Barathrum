/* Movimento de Gundar. Um arquivo só para a prévia e para o jogo: poses-chave, golpes com os tempos da ficha, pés que ficam onde pisam,
   peso que passa de uma perna à outra, correntes com inércia. Unidades do corpo; TAM leva para metros. Tempo em segundos. */
import {THREE,V,ss,mix,clamp} from './corpo.js';import {pose,YB,FORNO} from './gundar.js';
export const TAM=1.2;const G=Math.PI/180,H=Math.hypot,PI=Math.PI;
/* ================= POSES ================= [pelve, giros em graus, pés x z giro, martelo, mãos] */
const junta=(a,b)=>{const o={...a};for(const k in b)o[k]=b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])&&a[k]&&k!=='maoE'&&k!=='maoD'?junta(a[k],b[k]):b[k];return o;};
const LE={p:[1.66,2.30,.62],dedos:[.10,-1,.22],polegar:[-.1,.2,1],polo:[1,-.1,-.6],fecha:[30,38,10]};
const D=(cabo,polo=[-1,.1,-.5])=>({cabo,polo}),E_=(cabo,polo=[.8,-.6,-.1])=>({cabo,polo});
/* fase 1: arrasta o martelo, curvado sob a canga */
const G1={bacia:[0,2.16,0],rb:[4,-6,0],lomba:[11,-2,0],dorso:[11,-3,0],peito:[10,-3,0],nuca:[-8,6,0],cabeca:[-20,8,0],peE:[.70,0,.40,16],peD:[-.74,0,-.30,-26],malho:{p:[-1.50,1.95,-.10],d:[-.28,-.55,-.80],f:[-.3,-.8,.5],h:.78,chao:1},maoD:D(.78,[-1,.3,-.7]),maoE:LE};
/* fase 2: endireitou, duas mãos no cabo */
const G2={bacia:[0,2.34,0],rb:[2,-14,0],lomba:[4,-3,0],dorso:[4,-4,0],peito:[4,-4,0],nuca:[-2,12,0],cabeca:[-7,14,0],peE:[.72,0,.46,14],peD:[-.76,0,-.40,-34],malho:{p:[-.80,3.02,1.02],d:[-.66,.70,.10],f:[.1,.2,1],h:2.05,chao:0},maoD:D(2.05,[-1,-.5,-.4]),maoE:E_(1.10,[.8,-.8,-.1])};
/* fase 3: aberto, instável, martelo caído de lado */
const G3={bacia:[-.04,2.26,.04],rb:[8,-10,3],lomba:[7,-3,2],dorso:[6,-3,1],peito:[5,-3,0],nuca:[-7,8,-2],cabeca:[-14,12,-3],peE:[.82,0,.50,20],peD:[-.70,0,-.34,-30],malho:{p:[-1.62,2.10,.10],d:[-.30,-.60,-.66],f:[-.3,-.8,.5],h:.90,chao:1},maoD:D(.90,[-1,.2,-.7]),maoE:{p:[1.86,2.62,.86],dedos:[.35,-.6,.75],polegar:[-.5,.7,.1],polo:[1,-.2,-.5],fecha:[24,30,8]}};
const de=(b,o)=>junta(b,o),COLA=G1;
const Pz={G1,G2,G3,
 /* Martelo de turno */
 t_puxa:de(G1,{bacia:[-.10,2.12,-.10],rb:[2,-22,0],lomba:[2,-8,-2],dorso:[3,-8,-3],peito:[4,-8,-3],nuca:[2,20,0],cabeca:[-10,22,0],malho:{p:[-1.55,2.55,-.35],d:[-.36,.30,-.88],f:[-.2,.9,.3],h:1.55,chao:0},maoD:D(1.55,[-1,.1,-.4]),maoE:{p:[.35,3.10,1.15],dedos:[-.7,.3,.6],polegar:[.2,1,0],polo:[.8,-.7,.1],fecha:[20,26,8]},peE:[.78,0,.62,16],peD:[-.80,0,-.58,-38]}),
 t_alto:de(G1,{bacia:[-.12,2.24,-.22],rb:[-2,-16,0],lomba:[-3,-6,-2],dorso:[-2,-6,-3],peito:[-1,-8,-3],nuca:[4,14,0],cabeca:[-2,16,0],peE:[.78,0,.72,16],peD:[-.80,0,-.62,-38],malho:{p:[-1.55,5.65,.20],d:[-.20,.80,-.58],f:[0,.5,.86],h:2.25,chao:0},maoD:D(2.25,[-1,-.1,-.3]),maoE:E_(1.45,[.6,-.9,.5])}),
 t_meio:de(G1,{bacia:[-.08,2.08,.02],rb:[8,-4,0],lomba:[5,-2,-1],dorso:[6,-2,-1],peito:[5,-2,-1],nuca:[-4,4,0],cabeca:[-10,4,0],peE:[.84,0,.96,14],peD:[-.78,0,-.78,-30],malho:{p:[-.70,4.35,1.75],d:[-.08,.62,.78],f:[0,-.78,.62],h:2.15,chao:0},maoD:D(2.15,[-1,.1,-.3]),maoE:E_(1.15,[.9,-.3,-.2])}),
 t_bate:de(G1,{bacia:[-.05,1.80,.10],rb:[22,10,0],lomba:[13,4,0],dorso:[14,3,0],peito:[12,2,0],nuca:[-14,0,0],cabeca:[-22,0,0],peE:[.86,0,.98,14],peD:[-.74,0,-.86,-24,16,0,-14],malho:{p:[-.10,1.12,2.32],d:[.04,-.22,.97],f:[0,-1,-.1],h:2.05,chao:1},maoD:D(2.05,[-1,.3,-.3]),maoE:E_(.95,[1,.3,-.3])}),
 t_solta:de(G1,{bacia:[.02,1.98,-.02],rb:[16,-2,0],lomba:[12,0,0],dorso:[12,0,0],peito:[10,0,0],nuca:[-10,2,0],cabeca:[-20,2,0],malho:{p:[-1.05,1.45,1.35],d:[-.25,-.30,.92],f:[-.1,-1,-.1],h:1.35,chao:1},maoD:D(1.35,[-1,.3,-.5]),maoE:{...LE,p:[1.5,2.2,1.0]},peE:[.80,0,.70,16],peD:[-.76,0,-.60,-28]}),
 /* Rasteira */
 r_arma:de(G1,{bacia:[-.16,1.86,-.16],rb:[8,-40,0],lomba:[8,-14,0],dorso:[8,-14,0],peito:[7,-12,0],nuca:[-6,34,0],cabeca:[-16,34,0],peE:[.86,0,.66,-4],peD:[-.86,0,-.66,-52],malho:{p:[-1.35,1.80,-.75],d:[-.72,-.20,-.66],f:[.55,0,-.8],h:1.35,chao:.6},maoD:D(1.35,[-.7,.3,-.8]),maoE:E_(.55,[.6,-.5,.7])}),
 r_meio:de(G1,{bacia:[.02,1.74,.14],rb:[14,4,0],lomba:[12,2,0],dorso:[12,2,0],peito:[10,2,0],nuca:[-10,0,0],cabeca:[-22,0,0],peE:[.90,0,.70,18],peD:[-.84,0,-.60,-30],malho:{p:[-.35,1.50,1.72],d:[-.42,-.20,.90],f:[.92,0,.40],h:1.25,chao:.8},maoD:D(1.25,[-1,.2,-.2]),maoE:E_(.50,[.9,-.4,.2])}),
 r_fim:de(G1,{bacia:[.20,1.80,.10],rb:[10,38,0],lomba:[9,12,0],dorso:[9,12,0],peito:[8,10,0],nuca:[-8,-26,0],cabeca:[-16,-28,0],peE:[.90,0,.62,34],peD:[-.86,0,-.62,-6,18,0,-16],malho:{p:[.72,1.62,1.50],d:[.86,-.18,.40],f:[.2,.0,-1],h:1.25,chao:.6},maoD:D(1.25,[-.6,.2,.5]),maoE:E_(.52,[1,-.1,-.6])}),
 /* Cunha: estocada curta com a cabeça do martelo */
 c_arma:de(G1,{bacia:[-.06,2.06,-.16],rb:[6,-26,0],lomba:[8,-6,0],dorso:[8,-6,0],peito:[8,-6,0],nuca:[-8,20,0],cabeca:[-18,20,0],malho:{p:[-1.05,2.30,.35],d:[.10,.10,1],f:[0,-1,.1],h:2.45,chao:0},maoD:D(2.45,[-1,0,-.6]),maoE:E_(1.75,[.8,-.9,.2])}),
 c_bate:de(G1,{bacia:[.08,1.98,.32],rb:[12,14,0],lomba:[10,6,0],dorso:[10,6,0],peito:[9,6,0],nuca:[-10,-12,0],cabeca:[-20,-14,0],peE:[.80,0,1.05,10],peD:[-.76,0,-.60,-30,14,0,-12],malho:{p:[-.30,2.35,1.75],d:[.10,-.04,1],f:[0,-1,.0],h:2.35,chao:0},maoD:D(2.35,[-1,0,-.4]),maoE:E_(1.55,[.9,-.8,0])}),
 /* Três, pausa, três: marteladas curtas de turno */
 b_alto:de(G1,{bacia:[-.04,2.02,.0],rb:[8,-10,0],lomba:[7,-3,0],dorso:[6,-3,0],peito:[4,-4,0],nuca:[-6,8,0],cabeca:[-14,8,0],peE:[.82,0,.72,16],peD:[-.80,0,-.54,-32],malho:{p:[-.72,3.95,1.10],d:[-.18,.95,.16],f:[0,-.1,1],h:2.15,chao:0},maoD:D(2.15,[-1,-.1,-.3]),maoE:E_(1.35,[.8,-.7,.2])}),
 b_bate:de(G1,{bacia:[0,1.80,.12],rb:[20,4,0],lomba:[13,2,0],dorso:[13,1,0],peito:[12,1,0],nuca:[-12,0,0],cabeca:[-24,0,0],peE:[.84,0,.80,16],peD:[-.80,0,-.62,-30,8,0,-8],malho:{p:[-.32,1.55,1.75],d:[.02,-.52,.86],f:[0,-.86,-.5],h:2.25,chao:1},maoD:D(2.25,[-1,.2,-.3]),maoE:E_(1.25,[.95,.0,-.2])}),
 b_pausa:de(G1,{bacia:[-.06,2.08,-.10],rb:[6,-16,0],lomba:[4,-5,0],dorso:[4,-5,0],peito:[2,-6,0],nuca:[-2,12,0],cabeca:[-10,14,0],peE:[.82,0,.72,16],peD:[-.80,0,-.54,-32],malho:{p:[-1.10,4.60,.70],d:[-.22,.93,-.18],f:[0,.2,1],h:2.20,chao:0},maoD:D(2.20,[-1,-.1,-.3]),maoE:E_(1.35,[.7,-.9,.3])}),
 /* Assentar a trave: dobra os joelhos e joga a canga no chão */
 a_sobe:de(G1,{bacia:[0,2.34,-.14],rb:[-10,0,0],lomba:[-8,0,0],dorso:[-8,0,0],peito:[-6,0,0],nuca:[-2,0,0],cabeca:[-6,0,0],peE:[.86,0,.36,20],peD:[-.86,0,.0,-24],maoD:{p:[-1.62,3.90,.70],dedos:[-.3,.9,-.2],polegar:[.9,.2,.3],polo:[-1,-.8,-.2],fecha:[44,60,18]},maoE:{p:[1.62,3.95,.70],dedos:[.3,.9,-.2],polegar:[-.9,.2,.3],polo:[1,-.8,-.2],fecha:[44,60,18]},malho:{p:[-2.0,1.20,.50],d:[-.10,-.50,-.86],f:[-.3,-.8,.5],h:.60,chao:1}}),
 a_dobra:de(G1,{bacia:[0,1.46,-.26],rb:[16,0,0],lomba:[12,0,0],dorso:[10,0,0],peito:[8,0,0],nuca:[-14,0,0],cabeca:[-28,0,0],peE:[.92,0,.40,24],peD:[-.92,0,.04,-28],maoD:{p:[-1.40,2.40,1.0],dedos:[-.3,.9,-.2],polegar:[.9,.2,.3],polo:[-1,-.8,-.2],fecha:[44,60,18]},maoE:{p:[1.40,2.45,1.0],dedos:[.3,.9,-.2],polegar:[-.9,.2,.3],polo:[1,-.8,-.2],fecha:[44,60,18]},malho:{p:[-2.0,1.0,.40],d:[-.10,-.40,-.90],f:[-.3,-.8,.5],h:.55,chao:1}}),
 a_bate:de(G1,{bacia:[0,1.40,.16],rb:[46,0,0],lomba:[22,0,0],dorso:[20,0,0],peito:[18,0,0],nuca:[-26,0,0],cabeca:[-40,0,0],peE:[.96,0,.46,26],peD:[-.96,0,-.20,-30,14,0,-12],maoD:{p:[-1.35,.52,2.20],dedos:[-.3,-.3,.9],polegar:[.9,0,.3],polo:[-1,.6,-.2],fecha:[20,24,10]},maoE:{p:[1.35,.52,2.20],dedos:[.3,-.3,.9],polegar:[-.9,0,.3],polo:[1,.6,-.2],fecha:[20,24,10]},malho:{p:[-2.05,.80,.10],d:[-.10,-.3,-.95],f:[-.3,-.8,.5],h:.50,chao:1}}),
 /* Carga da escora: ombro esquerdo à frente */
 g_arma:de(G1,{bacia:[-.08,1.78,-.34],rb:[18,-24,0],lomba:[12,-6,0],dorso:[12,-6,0],peito:[10,-6,0],nuca:[-14,20,0],cabeca:[-26,22,0],peE:[.74,0,.76,6],peD:[-.80,0,-.80,-34,18,0,-16],malho:{p:[-1.55,1.72,-.62],d:[-.30,-.2,-.90],f:[-.3,-.8,.4],h:.95,chao:1},maoE:{p:[1.10,2.05,1.55],dedos:[-.7,.5,.5],polegar:[.3,.8,.2],polo:[1,-.3,.1],fecha:[60,80,24]}}),
 g_corre:de(G1,{bacia:[0,1.88,.30],rb:[30,-28,0],lomba:[12,-6,0],dorso:[10,-6,0],peito:[8,-6,0],nuca:[-18,22,0],cabeca:[-30,26,0],peE:[.52,0,.50,4],peD:[-.52,0,-.40,-10],malho:{p:[-1.50,1.80,-.70],d:[-.22,-.2,-.94],f:[-.3,-.8,.4],h:.95,chao:.9},maoE:{p:[.95,2.35,1.80],dedos:[-.8,.4,.4],polegar:[.3,.8,.2],polo:[1,-.1,.4],fecha:[60,80,24]}}),
 g_freia:de(G1,{bacia:[.06,1.66,-.10],rb:[26,6,0],lomba:[15,2,0],dorso:[14,2,0],peito:[12,2,0],nuca:[-12,-2,0],cabeca:[-22,-2,0],peE:[.92,0,.96,22],peD:[-.84,0,-.66,-32,10,0,-10],maoE:{p:[1.42,.42,1.90],dedos:[.25,-.2,1],polegar:[-1,0,.2],polo:[1,.2,-.5],fecha:[14,14,18]}}),
 g_tomba:de(G1,{bacia:[.10,1.10,-.10],rb:[34,14,8],lomba:[18,4,4],dorso:[18,4,4],peito:[16,4,3],nuca:[10,0,4],cabeca:[12,-6,4],peE:[.90,0,.98,20],peD:[-.66,.12,-1.05,-14,50,0,-44],maoE:{p:[1.30,.13,1.85],dedos:[.25,-.12,1],polegar:[-1,0,.2],polo:[1,.2,-.5],fecha:[10,8,20]},malho:{p:[-1.45,1.35,.60],d:[-.35,-.4,-.80],f:[-.3,-.8,.4],h:1.0,chao:1}}),
 /* Corrente: a mão esquerda agarra, puxa da parede e chicoteia */
 k_pega:de(G2,{bacia:[.12,2.16,-.10],rb:[6,34,0],lomba:[5,10,0],dorso:[5,10,0],peito:[4,8,0],nuca:[-4,-26,0],cabeca:[-10,-28,0],maoE:{p:[2.55,3.35,-.35],dedos:[.8,.1,-.5],polegar:[0,1,0],polo:[.5,-.8,-.4],fecha:[60,88,26]},malho:{p:[-1.52,2.0,.55],d:[-.20,-.5,-.80],f:[-.3,-.8,.5],h:.85,chao:1},maoD:D(.85,[-1,.2,-.6])}),
 k_arma:de(G2,{bacia:[.16,2.10,-.20],rb:[0,44,0],lomba:[0,14,2],dorso:[0,14,3],peito:[-2,12,3],nuca:[0,-36,0],cabeca:[-4,-38,0],peE:[.86,0,.20,46],peD:[-.76,0,-.10,-10],maoE:{p:[2.60,4.55,-1.10],dedos:[.6,.5,-.6],polegar:[0,.7,.7],polo:[.7,-.7,-.2],fecha:[60,88,26]},malho:{p:[-1.52,2.0,.75],d:[-.20,-.5,-.80],f:[-.3,-.8,.5],h:.85,chao:1},maoD:D(.85,[-1,.2,-.6])}),
 k_bate:de(G2,{bacia:[-.06,1.98,.24],rb:[14,-26,0],lomba:[9,-12,0],dorso:[9,-12,0],peito:[8,-10,0],nuca:[-8,26,0],cabeca:[-16,28,0],peE:[.80,0,.92,4],peD:[-.84,0,-.56,-44,14,0,-12],maoE:{p:[-.10,2.45,2.35],dedos:[-.5,-.2,.85],polegar:[.1,1,.1],polo:[.8,-.5,.3],fecha:[60,88,26]},malho:{p:[-1.62,2.0,-.35],d:[-.20,-.5,-.80],f:[-.3,-.8,.5],h:.85,chao:1},maoD:D(.85,[-1,.2,-.6])}),
 /* Pá de brasa: mão na fornalha, e atira */
 p_mete:de(G2,{bacia:[-.04,2.14,-.06],rb:[8,-10,0],lomba:[8,-3,0],dorso:[8,-3,0],peito:[8,-3,0],nuca:[6,8,0],cabeca:[14,8,0],maoE:{p:[.46,3.28,1.52],dedos:[-.55,.25,-.80],polegar:[-.2,1,0],polo:[1,-.4,.3],fecha:[34,44,14]},malho:{p:[-1.50,2.0,-.05],d:[-.28,-.55,-.80],f:[-.3,-.8,.5],h:.80,chao:1},maoD:D(.80,[-1,.2,-.7])}),
 p_arma:de(G2,{bacia:[.10,2.12,-.18],rb:[2,34,0],lomba:[2,10,0],dorso:[2,10,0],peito:[0,10,0],nuca:[-2,-30,0],cabeca:[-8,-32,0],maoE:{p:[2.30,3.15,-.50],dedos:[.7,-.2,-.6],polegar:[.2,1,0],polo:[.6,-.8,-.4],fecha:[46,52,20]},malho:{p:[-1.45,2.0,.35],d:[-.28,-.55,-.80],f:[-.3,-.8,.5],h:.80,chao:1},maoD:D(.80,[-1,.2,-.7])}),
 p_joga:de(G2,{bacia:[-.04,2.08,.20],rb:[12,-22,0],lomba:[8,-8,0],dorso:[8,-8,0],peito:[7,-8,0],nuca:[-8,20,0],cabeca:[-16,22,0],peE:[.80,0,.86,8],peD:[-.80,0,-.52,-38,12,0,-10],maoE:{p:[.62,3.05,2.45],dedos:[-.35,.15,.95],polegar:[.0,1,-.1],polo:[1,-.4,.2],fecha:[4,6,0]},malho:{p:[-1.55,2.0,-.40],d:[-.28,-.55,-.80],f:[-.3,-.8,.5],h:.80,chao:1},maoD:D(.80,[-1,.2,-.7])}),
 /* Cotovelo: olha por cima do ombro e gira */
 o_arma:de(G1,{bacia:[.06,1.98,.04],rb:[8,26,0],lomba:[9,8,0],dorso:[9,8,0],peito:[8,8,0],nuca:[-6,10,0],cabeca:[-14,34,0],maoE:{p:[.70,2.95,1.65],dedos:[-.8,.2,.4],polegar:[.2,1,0],polo:[1,-.2,.4],fecha:[60,84,26]}}),
 o_bate:de(G1,{bacia:[-.06,1.94,-.10],rb:[4,-46,0],lomba:[7,-16,0],dorso:[7,-16,0],peito:[6,-16,0],nuca:[-6,-14,0],cabeca:[-12,-36,0],peE:[.80,0,.52,-18],peD:[-.80,0,-.44,-64],maoE:{p:[.90,3.00,1.25],dedos:[-.9,.1,.2],polegar:[.1,1,0],polo:[1,.5,.3],fecha:[60,84,26]},malho:{p:[-1.42,1.95,-.50],d:[-.50,-.55,-.60],f:[-.3,-.8,.5],h:.78,chao:1}}),
 /* Contra a grelha */
 m_arma:de(G2,{bacia:[.08,1.86,-.14],rb:[16,24,0],lomba:[10,8,0],dorso:[10,8,0],peito:[8,8,0],nuca:[-14,-20,0],cabeca:[-24,-22,0],maoE:{p:[2.05,1.40,.70],dedos:[.4,-.5,.8],polegar:[-.8,.4,.3],polo:[1,.3,-.6],fecha:[-6,8,-10]},malho:{p:[-1.50,1.80,.20],d:[-.28,-.55,-.80],f:[-.3,-.8,.5],h:.80,chao:1},maoD:D(.80,[-1,.2,-.7])}),
 m_pega:de(G2,{bacia:[-.02,1.70,.30],rb:[26,-12,0],lomba:[14,-6,0],dorso:[14,-6,0],peito:[12,-6,0],nuca:[-16,12,0],cabeca:[-30,14,0],peE:[.84,0,1.0,8],peD:[-.82,0,-.56,-38,14,0,-12],maoE:{p:[.52,1.20,2.62],dedos:[-.45,-.2,.88],polegar:[-.4,.9,0],polo:[1,.2,.2],fecha:[34,50,20]},malho:{p:[-1.55,1.70,-.30],d:[-.28,-.55,-.80],f:[-.3,-.8,.5],h:.80,chao:1},maoD:D(.80,[-1,.2,-.7])}),
 m_prende:de(G2,{bacia:[0,2.26,-.10],rb:[0,-4,0],lomba:[4,-1,0],dorso:[5,-1,0],peito:[6,-1,0],nuca:[10,3,0],cabeca:[22,3,0],maoE:{p:[.42,3.30,2.02],dedos:[-.90,.10,-.35],polegar:[0,1,.1],polo:[1,-.5,.4],fecha:[44,62,20]},malho:{p:[-1.50,2.0,-.05],d:[-.28,-.55,-.80],f:[-.3,-.8,.5],h:.80,chao:1},maoD:D(.80,[-1,.2,-.7])}),
 m_larga:de(G2,{bacia:[.02,2.08,.18],rb:[12,-16,0],lomba:[8,-6,0],dorso:[8,-6,0],peito:[7,-6,0],nuca:[-8,16,0],cabeca:[-16,18,0],maoE:{p:[.85,2.55,2.70],dedos:[-.2,-.1,1],polegar:[-.3,1,0],polo:[1,-.3,.2],fecha:[-6,0,-10]},malho:{p:[-1.55,2.0,-.40],d:[-.28,-.55,-.80],f:[-.3,-.8,.5],h:.80,chao:1},maoD:D(.80,[-1,.2,-.7])}),
 /* reações */
 q_cai:de(G1,{bacia:[.04,1.06,-.12],rb:[30,6,4],lomba:[20,2,2],dorso:[20,2,2],peito:[18,2,2],nuca:[14,0,2],cabeca:[16,-4,3],peE:[.88,0,.92,18],peD:[-.64,.12,-1.05,-12,50,0,-44],malho:{p:[-1.05,1.75,1.25],d:[-.14,-.98,.10],f:[-.1,.1,1],h:2.0,chao:1},maoD:D(2.0,[-1,.2,-.5]),maoE:{p:[1.30,.13,1.80],dedos:[.25,-.12,1],polegar:[-1,0,.2],polo:[1,.2,-.5],fecha:[10,8,20]}}),
 /* golpe crítico: um joelho em terra, pendurado no martelo; o cabo vira rampa até a grelha */
 q_apoia:de(G1,{bacia:[.04,1.34,-.10],rb:[7,2,3],lomba:[4,0,1],dorso:[3,0,1],peito:[0,0,1],nuca:[16,-6,3],cabeca:[20,-10,4],peE:[.92,0,.92,20],peD:[-.70,.12,-1.05,-12,50,0,-44],malho:{p:[-.92,2.34,.92],d:[.26,-.72,.92],f:[-.1,-1,.4],h:1.0,chao:1},maoD:D(1.0,[-1,.1,-.5]),maoE:{p:[1.42,1.30,1.10],dedos:[.05,-.55,.8],polegar:[-1,0,.2],polo:[1,.1,-.6],fecha:[16,20,14]}}),
 q_crava:de(G1,{bacia:[.04,1.22,-.34],rb:[-6,2,3],lomba:[-5,0,1],dorso:[-6,0,1],peito:[-8,0,1],nuca:[-14,4,0],cabeca:[-30,8,0],peE:[.92,0,.92,20],peD:[-.70,.12,-1.05,-12,50,0,-44],malho:{p:[-.92,2.24,.78],d:[.26,-.72,.92],f:[-.1,-1,.4],h:1.0,chao:1},maoD:D(1.0,[-1,.1,-.5]),maoE:{p:[2.05,2.55,.60],dedos:[.5,.3,.7],polegar:[-.3,.9,-.3],polo:[.8,-.6,-.4],fecha:[-4,4,-8]}}),
 q_empurra:de(G1,{bacia:[0,1.78,.10],rb:[14,-8,0],lomba:[8,-3,0],dorso:[6,-3,0],peito:[4,-3,0],nuca:[-8,6,0],cabeca:[-18,8,0],peE:[.84,0,.90,16],peD:[-.76,0,-.62,-28],maoE:{p:[1.05,2.85,2.35],dedos:[.1,.8,.6],polegar:[-.95,.1,.2],polo:[1,-.5,0],fecha:[6,10,-6]},malho:{p:[-1.35,1.95,.70],d:[-.18,-.95,.05],f:[-.1,.1,1],h:1.85,chao:1},maoD:D(1.85,[-1,.1,-.5])}),
 /* fase 2: parte a canga e se estica */
 v_forca:de(G1,{bacia:[0,1.66,-.10],rb:[20,0,0],lomba:[16,0,0],dorso:[15,0,0],peito:[14,0,0],nuca:[4,0,0],cabeca:[2,0,0],peE:[.90,0,.44,24],peD:[-.90,0,.0,-28],maoD:{p:[-1.62,3.10,.55],dedos:[-.2,.95,-.25],polegar:[.9,.2,.3],polo:[-1,-.6,.2],fecha:[50,76,20]},maoE:{p:[1.62,3.10,.55],dedos:[.2,.95,-.25],polegar:[-.9,.2,.3],polo:[1,-.6,.2],fecha:[50,76,20]},malho:{p:[-2.25,1.0,.60],d:[-.05,-.4,-.90],f:[-.3,-.8,.5],h:.55,chao:1}}),
 v_estica:de(G1,{bacia:[0,2.42,.0],rb:[-8,0,0],lomba:[-7,0,0],dorso:[-7,0,0],peito:[-6,0,0],nuca:[-6,0,0],cabeca:[-22,0,0],peE:[.88,0,.36,24],peD:[-.88,0,-.10,-28],maoD:{p:[-2.55,4.20,.55],dedos:[-.7,.5,.4],polegar:[.4,.7,.5],polo:[-.4,-1,-.3],fecha:[30,40,10]},maoE:{p:[2.55,4.20,.55],dedos:[.7,.5,.4],polegar:[-.4,.7,.5],polo:[.4,-1,-.3],fecha:[30,40,10]},malho:{p:[-2.25,1.0,.60],d:[-.05,-.4,-.90],f:[-.3,-.8,.5],h:.55,chao:1}}),
 v_apanha:de(G1,{bacia:[-.10,1.72,.02],rb:[24,-14,-3],lomba:[14,-4,0],dorso:[13,-4,0],peito:[10,-4,0],nuca:[-6,8,0],cabeca:[-10,10,0],peE:[.88,0,.60,20],peD:[-.86,0,-.40,-30],malho:{p:[-1.62,1.20,.50],d:[-.10,-.4,-.90],f:[-.3,-.8,.5],h:.80,chao:1},maoD:D(.80,[-1,.3,-.4])}),
 v_forno:de(G2,{bacia:[0,2.18,-.06],rb:[4,4,0],lomba:[8,0,0],dorso:[8,0,0],peito:[8,0,0],nuca:[8,0,0],cabeca:[14,-4,0],malho:{p:[-1.22,3.12,1.62],d:[.90,.36,.12],f:[.1,.1,-1],h:2.25,chao:0},maoD:D(2.25,[-1,-.4,-.2]),maoE:{p:[1.35,2.55,1.05],dedos:[.05,-.8,.6],polegar:[-.6,.3,.7],polo:[1,-.2,-.5],fecha:[40,52,14]}}),
 /* fase 3: escancara a grelha */
 w_agarra:de(G2,{bacia:[0,2.10,-.06],rb:[12,0,0],lomba:[10,0,0],dorso:[10,0,0],peito:[9,0,0],nuca:[10,0,0],cabeca:[16,0,0],maoE:{p:[.42,3.50,1.62],dedos:[-.8,.3,-.5],polegar:[0,1,.2],polo:[1,-.5,.4],fecha:[56,84,24]},malho:{p:[-1.50,2.0,-.05],d:[-.28,-.55,-.80],f:[-.3,-.8,.5],h:.80,chao:1},maoD:D(.80,[-1,.2,-.7])}),
 w_abre:de(G2,{bacia:[0,2.40,.0],rb:[-7,8,0],lomba:[-6,2,0],dorso:[-6,2,0],peito:[-6,2,0],nuca:[-6,-2,0],cabeca:[-22,-4,0],peE:[.90,0,.50,22],peD:[-.88,0,-.36,-28],maoE:{p:[2.45,4.05,.95],dedos:[.6,.45,.65],polegar:[-.3,.9,-.2],polo:[.6,-.8,-.4],fecha:[26,34,10]},malho:{p:[-1.90,2.18,.10],d:[-.40,-.55,-.62],f:[-.2,-.9,.3],h:.85,chao:1},maoD:D(.85,[-1,.1,-.6])}),
 /* preso, à espera */
 x_preso:{bacia:[0,1.04,-.34],rb:[30,0,2],lomba:[18,0,1],dorso:[17,0,1],peito:[15,0,1],nuca:[12,0,0],cabeca:[18,0,0],peE:[.66,.12,-1.02,10,50,0,-44],peD:[-.66,.12,-1.02,-10,50,0,-44],malho:{p:[-1.30,1.60,1.45],d:[-.08,-1,.04],f:[-.1,0,1],h:2.0,chao:1},maoD:{p:[-2.02,1.75,.10],dedos:[-.2,-.9,.2],polegar:[.2,.3,1],polo:[-1,.1,-.3],fecha:[34,44,10]},maoE:{p:[2.02,1.80,.10],dedos:[.2,-.9,.2],polegar:[-.2,.3,1],polo:[1,.1,-.3],fecha:[34,44,10]}},
};
Pz.x_olha=de(Pz.x_preso,{rb:[24,0,2],lomba:[14,0,1],dorso:[13,0,1],peito:[11,0,1],nuca:[-14,0,0],cabeca:[-26,0,0]});
Pz.x_puxaD=de(Pz.x_olha,{bacia:[.10,1.12,-.24],rb:[26,26,2],lomba:[14,8,0],dorso:[12,8,0],peito:[8,8,0],nuca:[-10,-18,0],cabeca:[-22,-20,0],maoD:{p:[-1.30,2.35,1.55],dedos:[-.2,.4,.8],polegar:[.8,.6,0],polo:[-1,-.3,-.3],fecha:[60,88,24]}});
Pz.x_puxaE=de(Pz.x_olha,{bacia:[-.10,1.16,-.20],rb:[26,-26,-2],lomba:[13,-8,0],dorso:[11,-8,0],peito:[7,-8,0],nuca:[-10,18,0],cabeca:[-22,20,0],maoE:{p:[1.30,2.35,1.55],dedos:[.2,.4,.8],polegar:[-.8,.6,0],polo:[1,-.3,-.3],fecha:[60,88,24]},maoD:{p:[-1.75,1.70,.70],dedos:[-.1,-.8,.5],polegar:[.6,.2,.6],polo:[-1,.1,-.4],fecha:[56,80,20]}});
Pz.x_joelho=de(Pz.q_cai,{nuca:[-14,4,0],cabeca:[-30,6,0],rb:[26,2,2],lomba:[15,2,1],dorso:[14,2,1],peito:[10,2,1]});
Pz.x_ergue=de(G1,{bacia:[0,1.76,-.10],rb:[20,-4,0],lomba:[14,-2,0],dorso:[13,-2,0],peito:[10,-2,0],nuca:[-12,4,0],cabeca:[-26,6,0],peE:[.80,0,.70,16],peD:[-.74,0,-.50,-24],malho:{p:[-1.40,2.02,.90],d:[-.10,-.98,.0],f:[-.1,0,1],h:1.80,chao:1},maoD:D(1.80,[-1,.1,-.5])});
Pz.x_urra=de(G1,{bacia:[0,2.10,.08],rb:[2,0,0],lomba:[2,0,0],dorso:[0,0,0],peito:[-2,0,0],nuca:[-14,0,0],cabeca:[-26,0,0],peE:[.86,0,.54,22],peD:[-.84,0,-.36,-28],maoE:{p:[2.20,3.05,.70],dedos:[.5,-.1,.8],polegar:[-.3,.9,.1],polo:[.8,-.7,-.4],fecha:[34,44,12]},malho:{p:[-1.62,2.15,.10],d:[-.30,-.55,-.76],f:[-.3,-.8,.5],h:.80,chao:1},maoD:D(.80,[-1,.1,-.6])});
/* fim: testa na porta, e senta de costas para ela */
Pz.z_testa=de(G3,{bacia:[0,1.98,-.10],rb:[16,0,0],lomba:[10,0,0],dorso:[9,0,0],peito:[8,0,0],nuca:[10,0,0],cabeca:[16,0,0],peE:[.62,0,.20,12],peD:[-.64,0,-.14,-16],maoE:{p:[1.10,3.55,1.70],dedos:[.05,.95,.2],polegar:[-1,.1,0],polo:[1,-.5,-.2],fecha:[2,4,4]},malho:{p:[-1.55,1.95,.10],d:[-.40,-.55,-.62],f:[-.3,-.8,.5],h:.80,chao:1},maoD:D(.80,[-1,.2,-.6])});
Pz.z_vira=de(G3,{bacia:[0,1.90,-.06],rb:[18,0,4],lomba:[14,0,2],dorso:[13,0,2],peito:[12,0,1],nuca:[14,0,0],cabeca:[20,0,0]});
Pz.z_senta=de(G3,{bacia:[0,.50,-.30],rb:[-4,0,2],lomba:[8,0,1],dorso:[9,0,1],peito:[9,0,1],nuca:[16,0,3],cabeca:[24,4,4],peE:[.92,0,1.55,26],peD:[-.86,0,1.62,-22],maoE:{p:[1.62,.20,.62],dedos:[.4,-.3,.85],polegar:[-.8,.3,.3],polo:[1,.3,-.7],fecha:[26,34,14]},malho:{p:[-1.62,.52,.62],d:[-.62,-.1,.70],f:[-.3,-.8,.3],h:.80,chao:1},maoD:D(.80,[-1,.4,-.7])});
export {Pz};
/* ================= VETOR DE POSE ================= */
const CAMPOS=[['bacia',3],['rb',3],['lomba',3],['dorso',3],['peito',3],['nuca',3],['cabeca',3],['peE',7],['peD',7]],MAO=[['p',3],['dedos',3],['polegar',3],['polo',3],['fecha',3]],NV=60+2*17;
export const chapa=(p,o=new Float32Array(NV))=>{let i=0;for(const[k,n]of CAMPOS)for(let j=0;j<n;j++)o[i++]=p[k]&&p[k][j]||0;const m=p.malho;for(const k of['p','d','f'])for(let j=0;j<3;j++)o[i++]=m[k][j];const l=H(m.d[0],m.d[1],m.d[2]);for(let j=0;j<3;j++)o[i-6+j]/=l;o[i++]=m.h;o[i++]=m.chao||0;o[i++]=0;
  for(const n of'ED'){const a=p['mao'+n],s=n==='E'?1:-1,c=a.cabo!==undefined,z={p:[s*1.5,2.6,1.1],dedos:[s*.1,-.8,.5],polegar:[-s*.5,.3,.8],polo:[s,-.2,-.5],fecha:c?[62,92,28]:[18,22,6],...a};o[i++]=c?1:0;o[i++]=c?a.cabo:1.2;for(const[k,q]of MAO)for(let j=0;j<q;j++)o[i++]=z[k][j];}return o;};
const VZ={malho:{p:[],d:[],f:[]},maoE:{},maoD:{},pend:null};for(const[k]of CAMPOS)VZ[k]=[];for(const n of'ED')for(const[k]of MAO)VZ['mao'+n][k]=[];
const abre=v=>{let i=0;for(const[k,n]of CAMPOS)for(let j=0;j<n;j++)VZ[k][j]=v[i++];const m=VZ.malho;for(const k of['p','d','f'])for(let j=0;j<3;j++)m[k][j]=v[i++];m.h=v[i++];m.chao=v[i++];i++;for(const n of'ED'){const a=VZ['mao'+n];a.k=clamp(v[i++],0,1);a.cabo=v[i++];for(const[k,q]of MAO)for(let j=0;j<q;j++)a[k][j]=v[i++];}return VZ;};
/* ================= GOLPES ================= K: [tempo, pose, jeito]: 0 passa, 1 segura, 2 bate. anda: [de, até, metros]. gira: [de, até, graus/s] acompanha o alvo.
   golpe: [de, até, forma, dano %, fôlego %]. ev: [tempo, o quê]. pre: tempo que o corpo inteiro se cala antes. */
export const CLIPES={
 turno:{K:[[.50,'t_puxa'],[1.08,'t_alto'],[1.30,'t_alto',1],[1.39,'t_meio'],[1.47,'t_bate',2],[1.95,'t_bate',1],[2.45,'t_solta'],[3.07,0,1]],anda:[[.1,.6,-.3],[1.26,1.48,1.5]],gira:[[0,1.12,70]],golpe:[[1.36,1.52,'cabeca',52,60]],ev:[[1.47,'bate',1],[2.10,'arranca']],alc:5.5},
 rasteira:{K:[[.55,'r_arma'],[.90,'r_arma',1],[1.03,'r_meio'],[1.17,'r_fim',2],[1.45,'r_fim',1],[2.27,0,1]],anda:[[.86,1.17,.9]],gira:[[0,.72,80]],golpe:[[.93,1.17,'cabo',36,45]],ev:[[.90,'raspa'],[1.10,'agua']],alc:5.6},
 cunha:{K:[[.30,'c_arma'],[.50,'c_arma',1],[.60,'c_bate',2],[.78,'c_bate',1],[1.20,0,1]],anda:[[.46,.60,.9]],gira:[[0,.42,110]],golpe:[[.50,.62,'cabeca',22,25]],ev:[[.56,'vento']],alc:4.2},
 tres:{K:[[.55,'b_alto'],[.80,'b_alto',1],[.90,'b_bate',2],[1.10,'b_alto'],[1.24,'b_bate',2],[1.44,'b_alto'],[1.58,'b_bate',2],[1.95,'b_pausa'],[2.20,'b_pausa',1],[2.30,'b_bate',2],[2.48,'b_alto'],[2.60,'b_bate',2],[2.78,'b_alto'],[2.90,'b_bate',2],[3.5,'b_bate',1],[4.0,'t_solta'],[4.60,0,1]],anda:[[.8,.9,.4],[1.12,1.24,.45],[1.46,1.58,.45],[2.2,2.3,.55],[2.5,2.6,.4],[2.8,2.9,.4]],gira:[[0,.75,90],[.92,2.85,48]],golpe:[[.84,.94,'cabeca',24,28],[1.18,1.28,'cabeca',24,28],[1.52,1.62,'cabeca',24,28],[2.24,2.34,'cabeca',24,28],[2.54,2.64,'cabeca',24,28],[2.84,2.94,'cabeca',24,28]],ev:[[.90,'bate',.5],[1.24,'bate',.5],[1.58,'bate',.6],[2.30,'bate',.5],[2.60,'bate',.5],[2.90,'bate',.8]],alc:4.6},
 trave:{K:[[.45,'a_sobe'],[.80,'a_dobra'],[1.10,'a_dobra',1],[1.17,'a_sobe'],[1.28,'a_bate',2],[1.75,'a_bate',1],[2.70,0,1]],gira:[[0,.6,60]],anda:[[1.1,1.28,.5]],golpe:[[1.18,1.32,'volta',40,50]],ev:[[1.28,'tomba',1]],alc:3.6,so:1},
 carga:{K:[[.45,'g_arma'],[1.0,'g_arma',1],[1.14,'g_corre'],[1.72,'g_corre'],[2.0,'g_freia',2],[2.6,'g_freia',1],[3.70,0,1]],anda:[[1.0,1.90,9.0]],gira:[[0,.82,120],[1.0,1.5,22]],golpe:[[1.06,1.86,'corpo',48,70]],ev:[[.12,'cala'],[1.0,'ronco'],[1.9,'freia']],alc:11},
 carga_curta:{K:[[.45,'g_arma'],[1.0,'g_arma',1],[1.14,'g_corre'],[1.52,'g_corre'],[1.8,'g_freia',2],[2.4,'g_freia',1],[3.50,0,1]],anda:[[1.0,1.70,5.6]],gira:[[0,.82,120],[1.0,1.4,22]],golpe:[[1.06,1.68,'corpo',48,70]],ev:[[.12,'cala'],[1.0,'ronco'],[1.7,'freia']],alc:7},
 tombo:{K:[[.16,'g_freia'],[.55,'g_tomba',2],[3.2,'g_tomba',1],[4.3,'x_ergue'],[5.2,0,1]],ev:[[.02,'coluna'],[.55,'tomba',.8]]},
 corrente:{K:[[.45,'k_pega'],[.80,'k_pega',1],[1.20,'k_arma'],[1.40,'k_arma',1],[1.62,'k_bate',0],[2.0,'k_bate',1],[3.20,0,1]],gira:[[0,.3,60],[.8,1.32,90]],anda:[[1.4,1.65,.7]],golpe:[[1.46,2.0,'corrente',42,60]],ev:[[.42,'puxa'],[1.45,'chicote'],[2.15,'larga']],alc:10},
 pa:{K:[[.42,'p_mete'],[.66,'p_mete',1],[.92,'p_arma'],[1.0,'p_arma',1],[1.16,'p_joga'],[1.4,'p_joga',1],[2.45,0,1]],gira:[[0,.95,80]],ev:[[.45,'mete'],[1.10,'joga']],alc:7},
 cotovelo:{K:[[.38,'o_arma'],[.60,'o_arma',1],[.77,'o_bate',2],[1.0,'o_bate',1],[1.67,0,1]],volta:[[.52,.80]],golpe:[[.62,.80,'volta',30,40]],ev:[[.62,'vento']],alc:3.4},
 grelha:{K:[[.55,'m_arma'],[1.10,'m_arma',1],[1.24,'m_pega',2],[1.55,'m_pega',1],[3.50,0,1]],anda:[[1.05,1.27,1.3]],gira:[[0,.98,85]],golpe:[[1.12,1.32,'mao',68,0]],ev:[[.5,'puxa']],alc:3.6},
 prende:{K:[[.35,'m_prende'],[1.70,'m_prende',1],[1.95,'p_arma'],[2.12,'m_larga',2],[2.5,'m_larga',1],[3.6,0,1]],ev:[[.40,'queima'],[.85,'queima'],[1.30,'queima'],[2.08,'atira']]},
 solta_cedo:{K:[[.20,'x_urra'],[.6,'x_urra',1],[1.5,0,1]]},
 quebra:{K:[[.5,'g_freia'],[1.05,'q_cai',2],[1.5,'q_cai',1],[6.0,'q_cai',1],[6.9,'x_ergue'],[7.35,'q_empurra',2],[7.6,'q_empurra',1],[8.2,0,1]],golpe:[[7.2,7.42,'volta',14,30]],ev:[[1.0,'tomba',.7]]},
 critico:{K:[[.55,'q_apoia'],[2.00,'q_apoia',1],[2.12,'q_crava',2],[2.50,'q_crava',1],[2.95,'q_apoia'],[3.25,'q_crava'],[3.9,'q_cai'],[4.5,'q_cai',1],[5.3,'x_ergue'],[5.75,'q_empurra',2],[6.0,'q_empurra',1],[6.6,0,1]],golpe:[[5.6,5.82,'volta',14,30]],ev:[[.52,'apoia'],[2.55,'urro'],[3.85,'tomba',.5]]},
 fase2:{K:[[.7,'v_forca'],[1.5,'v_forca',1],[1.80,'v_estica',2],[2.6,'v_estica',1],[3.2,'v_apanha'],[3.45,'v_apanha',1],[3.95,'v_forno'],[4.5,'v_forno',1],[5.0,0,1]],golpe:[[1.70,1.95,'volta',22,40]],ev:[[.5,'range'],[1.74,'parte'],[1.9,'urro'],[4.0,'esquenta']]},
 fase3:{K:[[.5,'w_agarra'],[1.1,'w_agarra',1],[1.42,'w_abre',2],[3.0,'w_abre',1],[3.8,0,1]],golpe:[[1.3,1.5,'volta',18,30]],ev:[[1.2,'grelha'],[1.5,'urro']]},
 preso:{K:[[1.0,'x_preso',1]],fica:1},
 entrada:{K:[[.4,'x_preso',1],[1.35,'x_olha'],[1.9,'x_olha',1],[2.35,'x_puxaD'],[2.7,'x_puxaD',1],[3.15,'x_puxaE'],[3.55,'x_puxaE',1],[4.2,'x_joelho'],[4.6,'x_joelho',1],[5.3,'x_ergue'],[5.75,'x_urra'],[6.5,'x_urra',1],[7.0,0,1]],ev:[[2.40,'forca'],[2.62,'argola',1],[3.20,'forca'],[3.46,'argola',0],[4.9,'argola',3],[5.15,'argola',2],[5.6,'urro']]},
 cede:{K:[[.5,'g_freia'],[1.3,'q_cai',2],[2.8,'q_cai',1],[3.9,'x_ergue'],[4.6,0,1]],ev:[[1.2,'tomba',.8]]},
 testa:{K:[[1.1,'z_testa'],[3.0,'z_testa',1]],fica:1,ev:[[1.05,'encosta']]},
 vira:{K:[[1.2,'z_vira',1]],fica:1},
 senta:{K:[[1.6,'z_senta',2],[1.8,'z_senta',1]],fica:1,pes:1,ev:[[1.55,'tomba',.9]]}};
const PV={};for(const k in Pz)PV[k]=chapa(Pz[k]);
for(const k in CLIPES){const c=CLIPES[k];c.nome=k;c.dur=c.K[c.K.length-1][0];}
/* ================= MISTURADOR ================= */
const ondula=(x,k)=>Math.sin(x)*k;
class Mola{constructor(k,c){this.k=k;this.c=c;this.x=0;this.v=0;}vai(dt,alvo=0){const n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;for(let i=0;i<n;i++){this.v+=((alvo-this.x)*this.k-this.v*this.c)*h;this.x+=this.v*h;}return this.x;}}
export class Anima{
  constructor(C){this.C=C;this.x=0;this.z=0;this.yaw=0;this.y=0;this.fase=1;this.clip=null;this.t=0;this.vel=1;this.v=PV.G1.slice();this.de=this.v.slice();this.dv=new Float32Array(NV);this.ev=[];this.vx=0;this.vz=0;this.tt=0;this.furia=0;this.manca=0;this.grade=0;this.semTrave=0;this.olho=1;this.lx=0;this.ly=0;
    this.pe={E:{x:0,z:0,g:0,u:1},D:{x:0,z:0,g:0,u:1}};this.m={y:new Mola(60,11),x:new Mola(40,10),r:new Mola(40,9),px:new Mola(120,11),py:new Mola(120,11),t:new Mola(90,7)};this.pend=Array.from({length:10},()=>[0,0,0,0]);this.ant=null;this.mundo=new THREE.Vector3();this.poe(0,0,0);}
  /* guarda da fase */base(){return PV['G'+this.fase];}
  poe(x,z,yaw){this.x=x;this.z=z;this.yaw=yaw;for(const n of'ED'){const f=this.v,i=n==='E'?21:28,q=this.pe[n],[a,b]=this.fora(f[i],f[i+2]);q.x=a;q.z=b;q.g=yaw+f[i+3]*G;q.u=1;}this.ant=null;}
  fora(x,z){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);return[this.x+(x*c+z*s)*TAM,this.z+(-x*s+z*c)*TAM];}
  dentro(x,z){const s=Math.sin(this.yaw),c=Math.cos(this.yaw),a=(x-this.x)/TAM,b=(z-this.z)/TAM;return[a*c-b*s,a*s+b*c];}
  toca(nome,vel=1){const c=CLIPES[nome];this.clip=c;this.t=0;this.vel=vel;this.de.set(this.v);this.k=null;return c;}
  corta(){this.clip=null;}
  ocupado(){return!!this.clip&&!(this.clip.fica&&this.t>=this.clip.dur);}
  /* amostra o golpe: cúbica com chegada seca no impacto e parada nas poses seguras */
  amostra(c,t,o){const K=c.K,b=this.base(),P=i=>i<0?this.de:K[i][1]===0?b:PV[K[i][1]],T=i=>i<0?0:K[i][0],J=i=>i<0?1:K[i][2]||0;let i=0;while(i<K.length-1&&t>K[i][0])i++;if(t>=K[K.length-1][0]){o.set(P(K.length-1));return;}
    const a=P(i-1),q=P(i),t0=T(i-1),t1=T(i),h=t1-t0,u=clamp((t-t0)/h,0,1),u2=u*u,u3=u2*u,h00=2*u3-3*u2+1,h10=u3-2*u2+u,h01=3*u2-2*u3,h11=u3-u2,ja=J(i-1),jq=J(i),pa=i>0?P(i-2):a,pp=i<K.length-1?P(i+1):q,ha=i>0?t0-T(i-2):1,hp=i<K.length-1?T(i+1)-t1:1;
    for(let n=0;n<NV;n++){const d=(q[n]-a[n])/h;let m0=0,m1=0;if(!ja&&i>0){const e=(a[n]-pa[n])/ha;m0=e*d>0?Math.sign(d)*Math.min((Math.abs(e)*h+Math.abs(d)*ha)/(h+ha),3*Math.min(Math.abs(e),Math.abs(d))):0;}if(jq===2)m1=d*2.1;else if(!jq&&i<K.length-1){const e=(pp[n]-q[n])/hp;m1=e*d>0?Math.sign(d)*Math.min((Math.abs(e)*h+Math.abs(d)*hp)/(h+hp),3*Math.min(Math.abs(e),Math.abs(d))):0;}o[n]=h00*a[n]+h10*h*m0+h01*q[n]+h11*h*m1;}}
  /* golpe levado: empurra a região, sem parar o que ele faz */
  leva(forca,lado=0){this.m.px.v+=forca*3.2;this.m.py.v+=lado*forca*4;this.m.t.v+=forca*1.5;}
  /* dt; anda: velocidade desejada no mundo; alvo: ponto no mundo para onde olha; vira: graus/s máximos fora de golpe */
  passo(dt,{anda=[0,0],alvo=null,vira=60}={}){this.ev.length=0;this.tt+=dt;const c=this.clip,v=this.v,querYaw=alvo?Math.atan2(alvo[0]-this.x,alvo[2]-this.z):this.yaw,dif=((querYaw-this.yaw+PI)%(2*PI)+2*PI)%(2*PI)-PI;let vx=0,vz=0,lo=1;
    const gira=r=>{const g=r*G*dt;this.yaw+=clamp(dif,-g,g);};
    if(c){const t0=this.t,t1=this.t=Math.min(this.t+dt*this.vel,c.fica?1e9:c.dur);this.amostra(c,Math.min(t1,c.dur),v);for(const[t,n,q]of c.ev||[])if(t0<t&&t1>=t)this.ev.push([n,q]);
      for(const[a,b,r]of c.gira||[])if(t1>=a&&t1<=b)gira(r);for(const[a,b,d]of c.anda||[]){const q=t=>{const u=clamp((t-a)/(b-a),0,1);return d*(d>4?ss(0,.12,u)*.03+u*.97-.0*u:u*u*(3-2*u));},dd=q(t1)-q(t0);if(dd){vx+=Math.sin(this.yaw)*dd/dt;vz+=Math.cos(this.yaw)*dd/dt;}}
      for(const[a,b]of c.volta||[])if(t1>=a&&t0<b){this.yaw+=clamp(dif,-1,1)*Math.min(Math.abs(dif),(b-a>0?260*G*dt:0));}
      lo=c.nome==='turno'||c.nome==='tres'?.5:.75;if(!c.fica&&t1>=c.dur){this.clip=null;this.ev.push(['fim',c.nome]);}}
    else{const b=this.base(),k=1-Math.exp(-dt*5);for(let i=0;i<NV;i++)v[i]+=(b[i]-v[i])*k;gira(vira);vx=anda[0];vz=anda[1];}
    const ac=c?1:1-Math.exp(-dt*3.2);this.vx+=(vx-this.vx)*ac;this.vz+=(vz-this.vz)*ac;this.x+=this.vx*dt;this.z+=this.vz*dt;
    this.pes(dt,c);this.compoe(dt,alvo,lo);return this.ev;}
  /* ---- pés: cada um fica cravado até o corpo passar; só um sai do chão por vez ---- */
  pes(dt,c){const v=this.v,vel=H(this.vx,this.vz),Ts=mix(.60,.20,clamp((vel-1)/8,0,1))*(c?.62:1),A=this.pe,quer={};for(const n of'ED'){const i=n==='E'?21:28,[a,b]=this.fora(v[i],v[i+2]);quer[n]=[a,b,this.yaw+v[i+3]*G];}
    for(const n of'ED'){const q=A[n],o=A[n==='E'?'D':'E'],[a,b,g]=quer[n],lead=q.u<1?Ts*(1-q.u)+Ts*.62:0,X=a+this.vx*lead,Z=b+this.vz*lead;
      if(q.u<1){q.u=Math.min(1,q.u+dt/q.T);if(q.u<.72){q.bx=X;q.bz=Z;q.bg=g;}const e=ss(0,1,q.u);q.x=mix(q.ax,q.bx,e);q.z=mix(q.az,q.bz,e);q.g=q.ag+(((q.bg-q.ag+PI)%(2*PI)+2*PI)%(2*PI)-PI)*e;if(q.u>=1)this.ev.push(['passo',{n,x:q.x,z:q.z,f:clamp(.4+H(q.bx-q.ax,q.bz-q.az)*.35+vel*.05,.3,1.4)}]);continue;}
      const d=H(a-q.x,b-q.z),dg=Math.abs(((g-q.g+PI)%(2*PI)+2*PI)%(2*PI)-PI),od=H(quer[n==='E'?'D':'E'][0]-o.x,quer[n==='E'?'D':'E'][1]-o.z),lim=vel>.3?.42:.22;
      if((o.u>=1||(vel>5&&o.u>.62))&&(d>lim||dg>.38)&&(d+dg*.6>=od-.02||o.u<1)){q.u=0;q.T=Ts*clamp(.75+d*.18,.8,1.25);q.ax=q.x;q.az=q.z;q.ag=q.g;q.bx=X;q.bz=Z;q.bg=g;q.d=d;}}}
  compoe(dt,alvo,lo){const v=this.v,p=abre(v),A=this.pe,M=this.m,clip=this.clip,pesDaPose=clip&&(clip.pes||/^x_|^q_|^z_senta|^g_tomba/.test(this.poseAlvo()));
    /* joelho em terra, sentado: o pé segue a pose; o resto do tempo a pose segue o pé */
    this.kp=(this.kp??(pesDaPose?1:0))+((pesDaPose?1:0)-(this.kp??0))*Math.min(1,dt*5);let baixo=9,apoio=0,rol=0;const f={};
    for(const n of'ED'){const i=n==='E'?21:28,q=A[n],[lx,lz]=this.dentro(q.x,q.z),k=this.kp,s=n==='E'?1:-1,u=q.u<1?q.u:0,ar=u?Math.sin(PI*Math.min(1,u*1.05)):0,alt=ar*(.13+.10*Math.min(1.6,q.d||0)),pt=u?(u<.45?28*Math.sin(u/.45*PI):-14*Math.sin((u-.45)/.55*PI)):0,o=p['pe'+n];
      if(k>.98){const[a,b]=this.fora(v[i],v[i+2]);q.x=a;q.z=b;q.u=1;}
      o[0]=mix(lx,v[i],k);o[2]=mix(lz,v[i+2],k);o[1]=v[i+1]+alt;o[3]=mix((q.g-this.yaw)/G,v[i+3],k);o[4]=v[i+4]*(u?1-ar*.5:1)+pt;o[6]=v[i+6]-(u&&u<.45?pt*.8:0);/* calcanhar sobe quando o corpo já passou */if(!u&&k<.5){const c=clamp((v[2]-o[2]-.45)*52,0,40)*(1-clamp(v[i+4]/20,0,1));o[4]+=c;o[6]-=c*.9;}f[n]=o;
      if(k<.5){const h=H(o[0]-s*.46,o[2]-v[2]),e=u?.10:0;baixo=Math.min(baixo,.36+e+Math.sqrt(Math.max(.3,4.12-h*h))+o[4]*.0085);}
      if(u){apoio-=s*ar*.13;rol+=s*ar*2.4;}}
    if(this.manca){const l=A.E.u<1?Math.sin(PI*A.E.u):0;apoio-=.05*l;M.y.v-=l*1.1*dt*this.manca*4;rol-=l*4*this.manca;}
    const by=Math.min(0,baixo-p.bacia[1]);M.y.vai(dt,by);M.x.vai(dt,apoio);M.r.vai(dt,rol);p.bacia[1]+=Math.max(-.42,M.y.x);p.bacia[0]+=M.x.x;p.rb[2]+=M.r.x;p.peito[2]-=M.r.x*.8;
    /* braço e tronco contrariam a passada */const tw=clamp((f.E[2]-f.D[2])-.74,-1.2,1.2)*(clip?0:7);p.rb[1]-=tw*.5;p.peito[1]+=tw;p.cabeca[1]-=tw*.5;
    /* respiração de fole */const r=this.furia,w=this.tt*(1.35+r*1.5),re=Math.sin(w)*.6+Math.sin(w*2+.6)*.15,am=(1.5+r*1.7);p.peito[0]-=re*am;p.dorso[0]-=re*am*.4;p.nuca[0]+=re*am*.8;p.bacia[1]+=re*.012;if(p.maoE.k<.5)p.maoE.p[1]+=re*.02;
    /* golpe levado */const px=M.px.vai(dt),py=M.py.vai(dt),tr=M.t.vai(dt);p.dorso[0]-=px*5;p.peito[0]-=px*7;p.peito[1]+=py*7;p.lomba[1]+=py*3;p.cabeca[0]-=px*9;p.cabeca[1]+=py*10;p.bacia[1]-=Math.abs(tr)*.02;
    /* olha para o alvo, até onde o pescoço dá */const vivo=!clip||!/^(preso|cede|testa|vira|senta|quebra|critico|tombo|cotovelo|prende)$/.test(clip.nome)?1:0;this.olho+=(vivo-this.olho)*Math.min(1,dt*3);{let lx=0,ly=0;if(alvo){const[a,b]=this.dentro(alvo[0],alvo[2]);lx=clamp(Math.atan2(a,Math.max(.2,b))/G-(p.rb[1]+p.lomba[1]+p.dorso[1]+p.peito[1]+p.nuca[1]+p.cabeca[1]),-46,46);ly=clamp(Math.atan2(4.6-alvo[1]/TAM,H(a,b))/G-(p.rb[0]+p.lomba[0]+p.dorso[0]+p.peito[0]+p.nuca[0]+p.cabeca[0]),-28,30);}const k=Math.min(1,dt*4);this.lx+=(lx-this.lx)*k;this.ly+=(ly-this.ly)*k;p.nuca[1]+=this.lx*.4*this.olho;p.cabeca[1]+=this.lx*.6*this.olho;p.nuca[0]+=this.ly*.3*this.olho;p.cabeca[0]+=this.ly*.7*this.olho;}
    p.grade=this.grade;p.semTrave=this.semTrave;p.pend=this.pend;const C=this.C;pose(C,p);C.g.position.set(this.x,this.y,this.z);C.g.rotation.y=this.yaw;C.g.updateMatrixWorld(true);this.balanca(dt);}
  poseAlvo(){const c=this.clip;if(!c)return'';let i=0;while(i<c.K.length-1&&this.t>c.K[i][0])i++;return c.K[i][1]||'';}
  /* correntes e couro: pêndulo puxado pela aceleração do ponto em que pendem */
  balanca(dt){const N=['lamp0','lamp1','lamp2','lamp3','lamp4','bacia','elo0','elo1','elo2','elo3'],L=[1.1,.7,.5,.9,1.0,1.0,.5,.8,.5,.5],C=this.C,q=new THREE.Vector3(),n=N.map(b=>C.osso[b].getWorldPosition(q).toArray()),a=this.ant;if(a&&dt>1e-4){const s=Math.sin(this.yaw),c=Math.cos(this.yaw);n.forEach((p,i)=>{const o=a[i],vx=(p[0]-o[0])/dt,vz=(p[2]-o[2])/dt,ax=clamp((vx-(o[3]||0))/dt,-60,60),az=clamp((vz-(o[4]||0))/dt,-60,60);p[3]=vx;p[4]=vz;const lx=(ax*c-az*s)/TAM,lz=(ax*s+az*c)/TAM,e=this.pend[i],g=9.8/L[i],d=i===5?6:1.5,h=Math.min(dt,.033);
        /* giro em x leva a ponta para -z quando positivo */e[2]+=(-Math.sin(e[0])*g+lz/L[i]*.55-e[2]*d)*h;e[3]+=(-Math.sin(e[1])*g-lx/L[i]*.55-e[3]*d)*h;e[0]=clamp(e[0]+e[2]*h,-1.35,1.35);e[1]=clamp(e[1]+e[3]*h,-1.35,1.35);if(i===5)e[0]=clamp(e[0],-.35,.35);});}this.ant=n;}
  /* pontos do mundo que o combate usa */
  ponto(b,p){const q=this.C.ponto(b,p);return q.applyMatrix4(this.C.g.matrixWorld);}
  cabeca(){return this.ponto('malho',[-6,YB,.3]);}
  punho(){return this.ponto('malho',[-6,1.4,0]);}
  mao(){return this.ponto('maoE',[...this.C.def.dedosE[1]]);}
  forno(){return this.ponto('peito',[FORNO[0],FORNO[1],1.1]);}
}
