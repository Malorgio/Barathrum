/* Peças da baixada onde ele anda, cada uma centrada em si: o jogo assenta no chão do lugar (88yi). Mesmo desenho da prévia. */
import {r_,mt} from '../../ferrugal/trecho/kit.js';
const PI=Math.PI;
export const PECAS={
  esteio:o=>{for(const s of[-1,1]){const x=s*.95;o.viga([x,-.7,0],[x-s*.10,3.5,0],.20,.19,{tom:.75,tosco:.012});o.viga([x+s*.75,-.5,.02],[x-s*.02,1.7,0],.12,.11,{tom:.65,tosco:.01});o.pedra('rocha',x+.2,.05,.2,.22,{tom:.6,sy:.6});o.pedra('rocha',x-.22,.03,-.1,.17,{tom:.5,sy:.6});}
    o.viga([-1.35,3.42,0],[1.35,3.46,0],.19,.21,{tom:.72,tosco:.012});o.viga([-.75,3.0,0],[-.36,3.38,0],.09,.09,{tom:.6});o.viga([.75,3.0,0],[.36,3.38,0],.09,.09,{tom:.6});},
  /* pendurado pelo y = 0; a corda chega à mão */
  sino:o=>{const h=.62;o.torno('ferro',0,-h,0,[[0,.03],[.30,.03],[.335,0],[.345,.03],[.31,.10],[.255,.22],[.225,.36],[.205,.48],[.16,.56],[.06,.60],[0,.60]],32,{tom:1});o.viga([0,-.02,0],[0,.12,0],.07,.09,{tom:.5});o.esfera('ferro',0,-h,0,.06,{nu:10,nv:8,am:0,tom:.6});o.viga([0,-h+.02,0],[.02,-1.75,.03],.018,.018,{tom:1.1});},
  carroca:o=>o.com(mt(0,.05,0,0,0,.42),()=>{for(const s of[-1,1])o.viga([s*.55,.55,-1.4],[s*.42,.55,1.9],.10,.12,{tom:.6,tosco:.01});for(let i=0;i<8;i++)if(i!==3&&i!==6)o.caixa('tabua',0,.64,-1.25+i*.27,1.25,.035,.24,{jit:.02,tom:r_(.5,.8)});for(const s of[-1,1])o.com(mt(s*.78,.45,-.4,0,PI/2,0),()=>{o.anel('viga',.60,.08,.08,28,{tom:.65});for(let i=0;i<8;i++){const a=i/8*2*PI;o.viga([Math.cos(a)*.08,Math.sin(a)*.08,0],[Math.cos(a)*.54,Math.sin(a)*.54,0],.05,.04,{tom:.6});}});}),
  marco:o=>o.com(mt(0,-.2,0,.06,0,.12),()=>{o.caixa('pedra',0,.75,0,.46,1.7,.26,{b:.04,jit:.04,tom:.62});}),
  /* um lanço de cerca: moirão e régua caída */
  moirao:o=>{const h=r_(.8,1.2);o.viga([0,-.5,0],[r_(-.15,.15),h,r_(-.12,.12)],.11,.10,{tom:r_(.5,.8),tosco:.007});o.viga([0,h*.65,0],[.05,r_(.1,.6),1.55],.085,.035,{tom:r_(.5,.8),tosco:.005});},
  toco:o=>{o.viga([0,-.5,0],[r_(-.1,.1),r_(.4,.7),r_(-.1,.1)],.12,.11,{tom:r_(.5,.8),tosco:.008});}};
