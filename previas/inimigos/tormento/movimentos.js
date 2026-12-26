/* Movimentos do Tormento. O corpo é o do Cavalo e anda como cavalo; muda o que ele quer: ser seguido. fo = força do fogo, ap = quanto já virou cinza. */
import {MOV as C} from '../cavalo/movimentos.js';
const {sin,min,max,abs}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const com=(o,fo,ap=0)=>{o.fo=fo;o.ap=ap;return o;};
/* parado na estrada, de costas, olha por cima da espádua para ver se vem alguém */
const novo=o=>{const F={};for(const n in o.F)F[n]={...o.F[n],p:[...o.F[n].p]};const r={...o,F};for(const n of['r','b','l','t','n1','n2','n3','c'])r[n]=[...o[n]];return r;};
const espera=t=>{const o=novo(C.parado.f(t%10)),k=ss(1.2,2.6,t)*(1-ss(7.4,8.8,t)),pa=max(0,sin((t-4)*7))*ss(4,4.3,t)*(1-ss(5.4,5.8,t));o.n1=[mix(o.n1[0],-4,k),mix(o.n1[1],30,k),0];o.n2=[mix(o.n2[0],-2,k),mix(o.n2[1],30,k),0];o.n3=[mix(o.n3[0],4,k),mix(o.n3[1],22,k),0];o.c=[mix(o.c[0],16,k),mix(o.c[1],20,k),-7*k];o.b[1]+=3*k;o.t[1]+=9*k;o.oE=[-6*k,-30*k,0];o.F.FE.p[1]+=.20*pa;o.F.FE.k=48*pa;o.F.FE.a=34*pa;return com(o,.62+.10*sin(t*2.1)+.35*pa);};
/* ergue-se do chão: a cinza junta, a brasa abre, e ele empina */
const acende=t=>{const e=novo(t>2.6?C.empinar.f(min(2.6,t-2.6)):C.parado.f(0));if(t<=2.6){const k=1-ss(1.6,2.6,t);e.n1[0]+=24*k;e.n2[0]+=14*k;e.n3[0]+=8*k;e.c[0]-=10*k;}return com(e,.05+.55*ss(1.2,2.6,t)+.75*ss(2.7,3.4,t)*(1-ss(4.2,5.2,t)),1-ss(.1,2.3,t));};
/* perdeu quem o seguia: a cabeça desce, o fogo baixa, e sobra cinza no vento */
const apaga=t=>{const o=novo(C.parado.f(0)),k=ss(.2,2.2,t);o.n1[0]+=34*k;o.n2[0]+=16*k;o.n3[0]+=10*k;o.c[0]-=14*k;o.r[1]-=.035*k;o.oE=[0,0,22*k];o.oD=[0,0,-22*k];return com(o,.62*(1-ss(.8,3.6,t)),ss(2.2,5.6,t));};
const rel=(n,fo,ex={})=>({...C[n],...ex,f:t=>com(C[n].f(t),typeof fo==='function'?fo(t):fo)});
export const MOV={espera:{n:'Espera e olha para trás',dur:10,laco:1,f:espera,bate:[[4.95,'FE',.5]]},acende:{n:'Levanta da cinza',dur:5.2,f:acende,bate:[[4.55,'FE',1],[4.55,'FD',1]]},
  passo:rel('passo',.60),trote:rel('trote',.80),galope:rel('galope',1.0,{n:'Galope: o rastro'}),parar:rel('parar',t=>mix(1,.62,ss(.6,2.2,t))),virar:rel('virar',.70),
  empinar:rel('empinar',t=>.7+.5*ss(.3,.9,t)*(1-ss(1.7,2.4,t)),{n:'Empina: não chegue'}),coice:rel('coice',.85,{n:'Coice em quem encosta'}),apaga:{n:'Apaga: perdeu o rastro',dur:6.2,f:apaga}};
