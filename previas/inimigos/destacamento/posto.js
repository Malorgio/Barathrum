/* Peças do posto de estrada, cada uma centrada em si: a prévia e o jogo assentam no chão de cada lugar. */
import {r_,mt} from '../../ferrugal/trecho/kit.js';
export const FOGO=[-2.75,.0,-.95];
/* nome: [lugar (y nulo = altura do chão), giro, desenho] */
export const PECAS={
  cancela:[[-2.55,0,-2.9],[0,0,0],o=>{o.viga([0,-.4,0],[.02,1.35,0],.20,.20,{tom:.62,tosco:.006});o.viga([-.62,.86,.14],[1.95,3.05,.14],.12,.11,{tom:.60,tosco:.005,afina:.35});o.caixa('pedra',-.62,.74,.14,.34,.36,.30,{b:.03,jit:.03,tom:.6});o.viga([-.25,-.2,-.1],[.0,.95,-.06],.11,.10,{tom:.5,tosco:.005});}],
  poste:[[2.75,0,-3.0],[0,0,0],o=>{o.viga([0,-.4,0],[-.02,1.05,0],.18,.18,{tom:.58,tosco:.006});o.viga([-.10,1.0,.09],[.10,1.0,.09],.05,.10,{tom:.6});}],
  guarita:[[-4.15,null,-3.7],[0,.42,0],o=>{for(const[x,z]of[[-.72,-.62],[.72,-.62],[-.72,.62],[.72,.62]])o.viga([x,-.3,z],[x,2.25+(z<0?.0:.28),z],.12,.12,{tom:.55,tosco:.005});for(let i=0;i<9;i++){const x=-.72+i*.18;o.viga([x,.0,-.66],[x+r_(-.01,.01),2.15+r_(-.06,.05),-.66],.17,.028,{tom:r_(.42,.72),tosco:.003});}for(let i=0;i<7;i++)for(const s of[-1,1]){if(s>0&&i>3)continue;o.viga([s*.78,.0,-.56+i*.19],[s*.78,2.10+i*.03,-.56+i*.19],.028,.18,{tom:r_(.42,.72),tosco:.003});}
    for(let l=0;l<5;l++)for(let i=0;i<8;i++){const z=-.88+l*.40,x=-.98+i*.27+(l%2)*.1;o.viga([x,2.28+l*.085,z],[x,2.40+l*.085,z+.52],.25,.022,{tom:r_(.40,.66),tosco:.003});}o.viga([-.72,.55,-.42],[.72,.55,-.42],.36,.05,{tom:.6});}],
  marco:[[3.15,null,-1.5],[0,-.35,.05],o=>{o.caixa('pedra',0,.42,0,.36,1.0,.20,{b:.05,jit:.02,tom:.72});o.caixa('pedra',0,.97,0,.30,.16,.18,{b:.07,jit:.02,tom:.72});for(let i=0;i<3;i++)o.caixa('pedra',.0,.42+i*.16,.103,.17,.03,.02,{b:.004,tom:.35});}],
  fogueira:[FOGO,[0,0,0],o=>{for(let i=0;i<11;i++){const a=i/11*6.283;o.pedra('rocha',Math.cos(a)*.40,.05,Math.sin(a)*.40,r_(.09,.13),{tom:r_(.35,.6),sy:.75});}for(let i=0;i<7;i++){const a=i*.9+.2;o.viga([Math.cos(a)*.30,.04,Math.sin(a)*.30],[Math.cos(a)*-.04,.30,Math.sin(a)*-.04],.055,.05,{tom:.16,tosco:.006});}for(let i=0;i<3;i++){const a=i*2.094+.4;o.viga([Math.cos(a)*.62,0,Math.sin(a)*.62],[Math.cos(a)*-.03,1.28,Math.sin(a)*-.03],.035,.035,{tom:.5,tosco:.003});}
    o.tubo('ferro',[0,.72,0],[0,1.22,0],.006,6);o.torno('ferro',0,.50,0,[[0,0],[.10,.01],[.145,.07],[.150,.15],[.125,.22],[.135,.235],[.12,.235]],20,{tom:.6});}],
  cepo:[[FOGO[0]-.95,null,FOGO[2]+.3],[0,0,0],o=>o.torno('viga',0,.05,0,[[0,.0],[.19,0],[.175,.20],[.18,.38],[0,.38]],14,{tom:.6})],
  lenha:[[-4.74,null,-1.6],[0,0,0],o=>{for(let i=0;i<12;i++)o.viga([-.21+(i%4)*.14,.12+(i/4|0)*.12,-.35],[-.21+(i%4)*.14+r_(-.03,.03),.12+(i/4|0)*.12,.35],.12,.11,{tom:r_(.4,.7),tosco:.008});}]};
