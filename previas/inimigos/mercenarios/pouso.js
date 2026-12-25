/* Peças do pouso dos Mercenários na estrada de Aurelia, cada uma centrada em si: o jogo assenta no chão do lugar (88yf). */
import {r_} from '../../ferrugal/trecho/kit.js';import {PECAS as DO_POSTO} from '../destacamento/posto.js';
export const PECAS={
  mural:o=>{for(const s of[-1,1])o.viga([s*.86,-.4,0],[s*.86,2.28,0],.13,.13,{ch:.014,tosco:.01,tom:.62});for(let i=0;i<6;i++)o.caixa('tabua',r_(-.01,.01),.88+i*.195,.03,1.66,.188,.036,{b:.005,tom:r_(.45,.70),jit:.005});o.viga([-1.02,2.25,0],[1.02,2.25,0],.10,.12,{ch:.01,tosco:.01,tom:.6});for(const s of[-1,1])for(let i=0;i<7;i++)o.caixa('tabua',-.96+i*.32,2.36,s*.17,.31,.028,.42,{b:.004,tom:r_(.42,.62),jit:.012,c:2});
    for(let i=0;i<15;i++){const x=r_(-.68,.68),y=r_(.98,1.88);if(Math.hypot(x+.28,y-1.52)<.22||Math.hypot(x-.33,y-1.36)<.2)continue;const w=r_(.09,.15),h=w*r_(1.2,1.6),g=r_(-.12,.12),q=(a,b)=>[x+a*Math.cos(g)-b*Math.sin(g),y+a*Math.sin(g)+b*Math.cos(g),.056+i*.0008+(b<0?r_(0,.018):0)];o.quad('pergam',q(-w,-h),q(w,-h),q(w,h),q(-w,h),{tom:r_(.7,1.1)});o.esfera('ferro',...q(0,h*.86),.008,{nu:6,nv:4,am:0});}},
  fogueira:DO_POSTO.fogueira[2],
  cepo:DO_POSTO.cepo[2],
  tronco:o=>{o.torno('viga',0,.0,0,[[0,-.62],[.17,-.62],[.18,-.2],[.17,.3],[.175,.62],[0,.62]].map(([r,y])=>[r,y+.62]),14,{tom:.5});},
  barril:o=>{const P=[];for(let i=0;i<=8;i++){const t=i/8;P.push([.265+.062*Math.sin(t*Math.PI),t*.86]);}o.torno('tabua',0,-.02,0,P,22,{tom:.6});o.torno('tabua',0,.81,0,[[0,0],[.262,0]],22,{tom:.5});for(const y of[.06,.24,.62,.80]){const r=.268+.062*Math.sin(y/.86*Math.PI);o.torno('ferro',0,y-.042,0,[[r+.001,0],[r+.007,.002],[r+.007,.042],[r+.001,.044]],22,{});}}};
