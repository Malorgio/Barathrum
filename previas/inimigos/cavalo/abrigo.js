/* Peças do abrigo dos cavalos, cada uma centrada em si: o jogo assenta no chão do lugar (88yl). Mesmo desenho da prévia. */
import {r_,mt,vn} from '../../ferrugal/trecho/kit.js';
const PI=Math.PI,mix=(a,b,t)=>a+(b-a)*t;
/* talo de palha: uma fita só */
const talo=(o,x,y,z,dx,dy,dz,l,t)=>{const n=Math.hypot(dx,dy,dz)||1,h=Math.hypot(dx,dz)||1,w=.008;dx*=l/n;dy*=l/n;dz*=l/n;const sx=-dz/h/l*w*1.4,sz=dx/h/l*w*1.4;o.quad('palha',[x-sx,y,z-sz],[x+sx,y,z+sz],[x+dx+sx,y+dy,z+dz+sz],[x+dx-sx,y+dy,z+dz-sz],{tom:t});};
export const PECAS={
  abrigo:o=>{for(const x of[-3.9,0,3.9])for(const[z,h]of[[-1.7,3.05],[1.7,2.45]]){o.viga([x,-.7,z],[x+r_(-.03,.03),h,z],.19,.18,{tom:.72,tosco:.012});o.pedra('rocha',x+.1,.02,z+.12,.2,{tom:.6,sy:.6});}
    for(const[z,h]of[[-1.7,3.05],[1.7,2.45]])o.viga([-4.3,h+.06,z],[4.3,h+.08,z],.17,.19,{tom:.68,tosco:.012});for(let i=0;i<14;i++){const x=-4.15+i*.638;o.viga([x,3.25,-2.05],[x+r_(-.03,.03),2.44,2.25],.09,.10,{tom:r_(.55,.75),tosco:.008});}
    o.com(mt(0,2.86,.12,.193,0,0),()=>o.caixa('palha',0,.02,0,8.7,.17,4.55,{b:.05,jit:.04,tom:.75,c:0}));for(let i=0;i<1500;i++){const x=r_(-4.4,4.4),u=i%3?r_(0,1):r_(.86,1),l=r_(.35,.8),z=mix(-2.2,2.40-l*.72,u);talo(o,x,2.98-z*.195+r_(-.01,.04),.12+z,r_(-.10,.10),-.195+r_(-.05,.08),1,l,r_(.5,1));}
    for(let i=0;i<30;i++){const x=-3.8+i*.262;if(i===9||i===21)continue;o.caixa('tabua',x,1.12+r_(-.05,.05),-1.78,.245,2.2+r_(-.12,.12),.032,{jit:.015,tom:r_(.5,.85)});}
    for(const s of[-1,1])o.viga([-3.7,.85+s*.17,-1.25],[3.7,.85+s*.17,-1.25],.07,.05,{tom:.7});for(let i=0;i<36;i++){const x=-3.65+i*.207;o.viga([x,.55,-1.45],[x+r_(-.02,.02),1.22,-1.10],.030,.030,{tom:.75,tosco:.003});}o.caixa('palha',0,.86,-1.45,7.1,.34,.26,{b:.08,jit:.10,tom:.7,c:0});
    for(let i=0;i<420;i++)talo(o,r_(-3.6,3.6),r_(.80,1.14),-1.45+r_(-.14,.24),r_(-1,1),r_(-.9,.3),r_(-.4,.9),r_(.2,.42),r_(.6,1));},
  cocho:o=>{for(const[x,z,w,d]of[[0,-.26,1.7,.10],[0,.26,1.7,.10],[-.80,0,.10,.62],[.80,0,.10,.62]])o.caixa('pedra',x,.20,z,w,.82,d,{b:.025,jit:.012,tom:.62});o.caixa('pedra',0,.02,0,1.6,.2,.5,{tom:.5});o.quad('agua',[-.76,.50,.22],[.76,.50,.22],[.76,.50,-.22],[-.76,.50,-.22],{tom:.5});},
  feno:o=>{o.grade('palha',22,9,(s,t)=>{const a=-s*2*PI,q=t*PI/2,r=.86*Math.cos(q)*(1+.18*(vn(Math.cos(a)*2+4,Math.sin(a)*2+4,3)-.5));return[Math.cos(a)*r,Math.sin(q)*.74*(1+.2*(vn(Math.cos(a)*3+4,Math.sin(a)*3+9,3)-.5))-.1,Math.sin(a)*r];},(s,t)=>[s*5,t],{tom:.6});for(let i=0;i<620;i++){const a=r_(0,6.3),q=Math.asin(r_(0,1)),r=.88*Math.cos(q),y=Math.sin(q)*.74-.1;talo(o,Math.cos(a)*r,y,Math.sin(a)*r,r_(-1,1)+Math.cos(a)*.3,r_(-.55,.25),r_(-1,1)+Math.sin(a)*.3,r_(.18,.42),r_(.6,1));}},
  /* mourão de amarrar */
  mourao:o=>{for(const x of[-1.6,0,1.6])o.viga([x,-.6,0],[x,1.12,0],.13,.13,{tom:.7,tosco:.01});o.viga([-1.95,1.02,0],[1.95,1.05,0],.095,.10,{tom:.65,tosco:.008});},
  /* tábua de preços e arca de ferro, presa por corrente: o tropeiro confia em quem paga */
  caixa:o=>{for(const s of[-1,1])o.viga([s*.62,-.6,0],[s*.60,1.95,0],.12,.12,{tom:.7,tosco:.01});for(let i=0;i<4;i++)o.caixa('tabua',0,1.05+i*.235,.05,1.42,.225,.035,{jit:.012,tom:r_(.6,.9)});o.viga([-.85,1.98,.02],[.85,2.02,.02],.24,.05,{tom:.55,tosco:.006});o.caixa('viga',0,.42,.12,.62,.36,.40,{b:.02,jit:.008,tom:.55});for(const x of[-.22,.22])o.caixa('ferro',x,.42,.12,.05,.385,.425,{tom:.7});o.caixa('ferro',0,.50,.335,.10,.13,.03,{tom:.9});o.viga([-.40,.22,.12],[.40,.22,.12],.14,.30,{tom:.6});},
  moirao:o=>{const h=r_(1.05,1.25);o.viga([0,-.5,0],[r_(-.07,.07),h,r_(-.06,.06)],.11,.10,{tom:r_(.5,.8),tosco:.007});for(const q of[.42,.86])o.viga([0,q,0],[r_(-.03,.03),q+r_(-.05,.05),2.1],.075,.035,{tom:r_(.5,.8),tosco:.005});}};
