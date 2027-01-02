/* Movimentos das montarias voadoras. Unidades da oficina, segundos, graus. f(t) devolve a pose inteira.
   As de quatro patas têm clipes próprios; o drake usa os do Carmesim; o cavalo de chama usa os do cavalo, com as asas daqui. */
const {sin,cos,min,max,abs,PI}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},frac=x=>x-Math.floor(x);
const Z7=[0,0,0,0,0,0,0],PA={p:[0,0,0],a:0,so:0,g1:0,g2:0,g3:0},WD={el:0,fx:0,sw:0,tw:0,ab:0};
export const mq=(o={})=>{const{P={},M={},W={},...r}=o;return{r:[0,-.12,0],b:[0,0,0],t:[0,0,0],n:[0,0,0],c:[4,0,0],q:0,cd:[0,0],cw:Z7,ca:[0,0,0],...r,P:{E:{...PA,...P.t,...P.E},D:{...PA,...P.t,...P.D}},M:{E:{...PA,...M.t,...M.E},D:{...PA,...M.t,...M.D}},W:{E:{...WD,...W.t,...W.E},D:{...WD,...W.t,...W.D}}};};
const onda=(o,t,am,v=1)=>{o.cw=o.cw.map((x,i)=>x+am*(.4+i*.16)*sin(t*v-i*.62));return o;};
const parado=t=>{const w=t*2*PI/8,re=sin(w*2);return onda(mq({r:[.04*sin(w),-.12+.03*re,0],t:[-.8*re,0,0],n:[1+.6*re,5*sin(w),0],c:[3,10*sin(w+.5),0],q:1+1.5*max(0,re),ca:[0,9*sin(w*2+1),0],W:{t:{el:1.5*re}}}),w,5);};
/* andadura: fase de cada pata [traseira E, dianteira E, traseira D, dianteira D], T, passada S, tempo no chão DU, altura */
const anda=(T,S,DU,al,F,ba,ga)=>t=>{const u=frac(t/T),w=2*PI*u,d=S*DU,pe=f=>{f=frac(f);if(f<DU){const e=f/DU;return{p:[0,0,d/2-d*e],a:22*ss(.72,1,e)};}const v=(f-DU)/(1-DU),e=v*v*(3-2*v);return{p:[0,al*sin(PI*v)**1.1,mix(-d/2,d/2,e)],a:mix(34,-10,v)*(1-ss(.85,1,v))+8*sin(PI*v)};};
  const o=mq({r:[.05*sin(w)*(ga?0:1),-.16-ba+ba*sin(w*(ga?1:2)+.6),0],b:[ga?-ga*cos(w+.4):.8*sin(w*2),ga?0:2.5*sin(w),0],t:[ga?ga*1.4*cos(w-.3):0,ga?0:-3*sin(w),0],n:[ga?-ga*.7*cos(w-.4):1.2*cos(w*2),0,0],c:[ga?2:3,0,0],ca:[ga?-ga*.6*cos(w-1):1.5*cos(w*2),0,0],q:ga?6:2,P:{E:pe(u-F[0]),D:pe(u-F[2])},M:{E:pe(u-F[1]),D:pe(u-F[3])},W:{t:{el:ga?2*sin(w):sin(w*2)}}});return onda(o,w,ga?7:4);};
const passo=anda(1.5,2.9,.66,.42,[0,.25,.5,.75],.05,0),trote=anda(.86,4.0,.50,.62,[0,.5,.5,0],.10,0),galope=anda(.62,6.6,.32,.95,[0,.52,.10,.64],.16,6);
/* no ar: pernas recolhidas. A batida desce aberta, com a ponta atrás; sobe dobrada no punho */
const arP=(k=0)=>({t:{so:1,g1:62+3*k,g2:-52,g3:42}}),arM=(k=0)=>({t:{so:1,g1:34+3*k,g2:-74,g3:46}});
const VD=.45,asa=(u,am=1)=>{const d=u<VD,x=d?u/VD:(u-VD)/(1-VD),f=d?cos(PI*x):-cos(PI*x),v=sin(PI*x);return{el:6+36*f*am,fx:(d?3+17*v:3-21*v)*am,sw:d?-7+4*v:-7+15*v,tw:d?9*v:-13*v,ab:d?1:1-.40*v*am};};
const bate=t=>{const u=frac(t/1.35),h=-cos(2*PI*(u-.10)),a=asa(u);return onda(mq({r:[0,.32*h,0],b:[2-2.4*h,0,0],t:[1,0,0],n:[-3+1.6*h,0,0],c:[4-1.5*h,0,0],q:4,cd:[-2.5,0],ca:[6-3*h,0,0],P:arP(h),M:arM(-h),W:{t:a}}),2*PI*u-.8,5);};
const plana=t=>{const w=t*2*PI/6;return onda(mq({r:[0,.06*sin(w),0],b:[2+sin(w),0,0],n:[-3,3*sin(w),0],c:[4,3*sin(w+.4),0],q:2,cd:[-2.5,0],ca:[8,5*sin(w*2),0],P:arP(),M:arM(),W:{t:{el:9+2*sin(w*2),fx:4+1.5*sin(w*2-.8),tw:-3,ab:1,sw:-4}}}),w*2,4);};
export const MOVQ={parado:{dur:8,laco:1,f:parado},passo:{dur:1.5,laco:1,v:2.9/1.5,f:passo},trote:{dur:.86,laco:1,v:4.0/.86,f:trote},galope:{dur:.62,laco:1,v:6.6/.62,f:galope},bate:{dur:1.35,laco:1,f:bate},plana:{dur:6,laco:1,f:plana},
  agacha:{dur:1,f:()=>mq({r:[0,-1.05,-.25],b:[-3,0,0],t:[5,0,0],n:[-4,0,0],c:[2,0,0],q:5,W:{t:{el:46,fx:8,ab:.75}}})},pisa:{dur:1,f:()=>mq({r:[0,-.85,.1],b:[3,0,0],t:[3,0,0],n:[3,0,0],c:[-2,0,0],q:6,W:{t:{el:30,fx:4,ab:.9}}})}};
/* só as asas, para o cavalo */const di=w=>({W:{E:{...w},D:{...w}}});
export const MOVA={dobrada:t=>di({...WD,el:-4+1.2*sin(t*1.6)}),bate:t=>di(asa(frac(t/1.35))),plana:t=>di({el:10+2*sin(t*2.1),fx:4,sw:-3,tw:-3,ab:1})};

/* o drake anda bem mais alto que o Carmesim: peito erguido sobre os punhos, ombros altos, pescoço estendido para a frente, dedos da asa de pé em leque */
export const emPe=p=>{if(p.y||p.W.E.m<.5)return p;const w=o=>({...o,ex:.42});return{...p,r:[p.r[0],p.r[1]+.62,p.r[2]],b:[p.b[0]-9,p.b[1],p.b[2]],n:[p.n[0]-6,p.n[1],p.n[2]],c:[p.c[0]+29,p.c[1],p.c[2]],q:p.q+6,W:{E:w(p.W.E),D:w(p.W.D)}};};
