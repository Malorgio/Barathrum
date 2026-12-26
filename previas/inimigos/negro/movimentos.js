/* Movimentos do Negro. Metros, segundos, graus. f(t) devolve a pose inteira.
   Ele não morde: a boca está costurada. Bate com o crânio e a focinheira, corta com a cauda e, quando não segura mais, o ácido sai por entre os dentes.
   Para soprar precisa erguer o pescoço: é aí que o papo mole aparece. */
const {sin,cos,min,max,abs,PI}=Math,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);},frac=x=>x-Math.floor(x);
const li=(a,b,k)=>{if(typeof a==='number')return mix(a,b,k);if(Array.isArray(a))return a.map((v,i)=>li(v,b[i],k));const o={};for(const n in a)o[n]=li(a[n],b[n],k);return o;};
const PA={p:[0,0,0],a:0,g:8},Z6=[0,0,0,0,0,0];
export const mk=(o={})=>{const{P={},...r}=o;return{r:[0,-.08,0],b:[0,0,0],m:[0,0,0],t:[0,0,0],n:[-7,-8,2,9],ny:0,nz:0,c:[8,0,0],q:1,cd:[.8,0],cw:Z6,cz:0,fu:.06,w:0,el:20,fx:0,tw:0,sw:0,ac:.25,...r,P:Object.fromEntries(['mE','mD','pE','pD'].map(n=>[n,{...PA,...P[n]}]))};};
const JE={s:k=>k*k*(3-2*k),a:k=>k*k*(1.6-.6*k),b:k=>1-(1-k)**3,l:k=>k},chave=K=>t=>{let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;if(i===K.length-1)return li(K[i][1],K[i][1],0);const[a,A]=K[i],[b,B,j]=K[i+1];return li(A,B,JE[j||'s'](clamp((t-a)/(b-a),0,1)));};
const onda=(o,t,am)=>{o.cw=o.cw.map((x,i)=>x+am*(.35+i*.22)*sin(t-i*.75));return o;};
/* o baque desce o corpo e volta em duas ondas */
const baq=(t,t0,A,w=9,k=3.4)=>t<t0?0:-A*Math.exp(-k*(t-t0))*sin(w*(t-t0));
const G0=mk();
const vigia=t=>{const w=2*PI*t/8,re=sin(w*2),o=mk({r:[.05*sin(w),-.08+.028*re,0],t:[-.6*re,1.5*sin(w),0],m:[.4*re,0,0],n:[-7-1.2*re,-8,2,9],ny:4.5*sin(w-.4),c:[8+1.5*re,5*sin(w-.9),2.5*sin(w)]});o.ac=.25+.12*re;return onda(o,w,4.5);};
/* passo de lagarto: a espinha serpenteia e puxa cada pata; 1,9 m por ciclo */
export const AP={T:3.4,S:2.3,DU:.70};
const passo=(f,alto)=>{f=frac(f);const d=AP.S*AP.DU;if(f<AP.DU){const e=f/AP.DU;return{p:[0,0,d/2-d*e],a:16*ss(.82,1,e),g:8};}const v=(f-AP.DU)/(1-AP.DU),e=v*v*(3-2*v);return{p:[.28*sin(PI*v),alto*sin(PI*v**.9),mix(-d/2,d/2,e)],a:mix(16,-10,v)*(1-ss(.85,1,v)),g:8};};
const anda=t=>{const u=t/AP.T,w=2*PI*u,o=mk();o.P.mE=passo(u,.42);o.P.pD=passo(u-.08,.36);o.P.mD=passo(u+.5,.42);o.P.pE=passo(u+.42,.36);const k=sin(w+.6);o.r=[.10*sin(w+.2),-.13+.03*cos(w*2),0];o.b=[0,8*k,2.2*sin(w)];o.m=[0,-7*k,0];o.t=[.5,-8*k,-2.2*sin(w)];o.n=[-6,-7,2,8];o.ny=3.2*sin(w+1.1);o.c=[7+1.5*cos(w*2),-5*sin(w+1.3),2*sin(w)];return onda(o,w+.6,9);};
/* cabeçada: recolhe o pescoço para um lado e chicoteia o crânio rente ao chão. 1,05 s de aviso */
const H1=mk({r:[.10,-.10,-.25],b:[0,-4,2],m:[0,-7,0],t:[-3,-9,0],n:[-12,-6,4,12],ny:-15,nz:-3,c:[4,-14,-10],P:{mE:{p:[.25,0,.20]}}}),H2=mk({r:[-.05,-.22,.30],b:[1,3,-1],m:[1,6,0],t:[3,8,0],n:[5,1,-3,-2],ny:3,nz:2,c:[4,6,14],q:2.5}),H3=mk({r:[-.12,-.20,.25],b:[1,6,-2],m:[1,8,0],t:[2,11,0],n:[2,-1,-1,1],ny:15,nz:4,c:[3,16,18],q:2.5});
const cabeca=t=>{const o=chave([[0,G0],[.80,H1],[1.05,H1],[1.52,H2,'a'],[1.84,H3,'l'],[2.25,H3,'b'],[3.4,G0]])(t);o.r[1]+=baq(t,1.56,.09);return onda(o,t*2,5);};
/* lâmina da cauda: 1,2 s; ergue a cauda, deita a lâmina e ceifa a meia altura */
const L1=mk({r:[.12,-.05,.1],b:[-3,16,0],m:[1,-6,0],t:[2,-8,0],ny:-5,c:[6,-8,0],cd:[4.2,11],cw:[0,0,1,2,3,4],cz:-60}),L2=mk({r:[-.05,-.14,0],b:[-1,-6,0],m:[0,3,0],t:[0,4,0],ny:4,c:[7,6,0],cd:[1.0,-3],cz:-84}),L3=mk({r:[-.14,-.12,0],b:[-1,-18,0],m:[0,7,0],t:[0,9,0],ny:6,c:[7,10,0],cd:[1.2,-14],cz:-84});
const cauda=t=>{const o=chave([[0,G0],[.92,L1],[1.20,L1],[1.62,L2,'a'],[1.98,L3,'l'],[2.4,L3,'b'],[3.7,G0]])(t),k=(t-1.20)/.75;if(k>0&&k<1.7)o.cw=o.cw.map((x,i)=>x+15*(i/5)*sin(clamp(k-.11*i,0,1)*PI));return o;};
/* sopro: 1,8 s erguendo o pescoço, com o ácido pingando antes; 2,2 s de jorro da direita dele para a esquerda; depois a cabeça cai, vazia */
const S1=mk({r:[0,-.04,-.35],b:[-3,0,0],m:[-5,0,0],t:[-10,0,0],n:[-32,-24,-2,20],c:[36,0,0],q:1,ac:.85,P:{mE:{p:[.22,0,.10]},mD:{p:[.22,0,.10]}}}),S1b=mk({...S1,n:[-33,-26,-4,18],c:[34,0,0],q:3,ac:1,P:{mE:{p:[.22,0,.10]},mD:{p:[.22,0,.10]}}}),
  S2=mk({r:[0,-.10,.10],b:[-1,0,0],m:[-3,-2,0],t:[-6,-3,0],n:[-17,-13,4,17],ny:-7,c:[25,-9,0],q:9,ac:1,P:{mE:{p:[.22,0,.10]},mD:{p:[.22,0,.10]}}}),S3=mk({...S2,m:[-3,2,0],t:[-6,3,0],ny:7,c:[25,9,0],q:8,P:{mE:{p:[.22,0,.10]},mD:{p:[.22,0,.10]}}}),S4=mk({r:[0,-.24,0],t:[3,0,0],n:[5,2,0,-2],c:[3,0,5],q:3,ac:.7});
const sopro=t=>{const o=chave([[0,G0],[1.35,S1],[1.80,S1b],[2.10,S2,'a'],[4.25,S3,'l'],[5.0,S4],[6.2,S4],[7.2,G0]])(t),h=ss(.9,1.7,t)*(1-ss(1.8,1.95,t)),k=ss(2.0,2.15,t)*(1-ss(4.2,4.35,t)),c=ss(4.9,5.2,t)*(1-ss(6.0,6.4,t));/* a boca força contra os pontos */o.q+=1.6*h*abs(sin(t*21));o.c[2]+=2.5*h*sin(t*27);o.t[0]-=1.2*k;o.r[2]-=.10*k;o.c[0]+=1.1*k*sin(t*29);o.q+=1.5*k*sin(t*33);o.t[0]+=2*c*sin(t*4.6);o.c[2]+=4*c*sin(t*4.6);return onda(o,t*1.5,4);};
/* abre a asa e se levanta nas mãos: ameaça, para parecer maior do que é */
const W1=mk({r:[0,.02,-.15],b:[-4,0,0],m:[-5,0,0],t:[-7,0,0],n:[-20,-12,6,18],c:[24,0,0],q:4,w:1,el:26,fx:-4,tw:-14,ac:.6,cd:[2.4,0],P:{mE:{p:[.15,0,.15]},mD:{p:[.15,0,.15]}}}),W0=mk({r:[0,-.20,-.05],t:[2,0,0],n:[0,-4,2,6],c:[6,0,0],w:.10,el:36,fx:26});
const ameaca=t=>{const o=chave([[0,G0],[.55,W0],[1.5,W1],[3.3,W1],[4.1,W0],[4.9,G0]])(t),k=ss(1.4,1.7,t)*(1-ss(3.2,3.5,t));o.el+=4*k*sin(t*5);o.c[1]+=9*k*sin(t*2.2);o.q+=1.5*k*sin(t*23);return onda(o,t*2.4,6);};
/* some no lodo: só fica o alto do crânio e a fileira de placas */
const M1=mk({r:[0,-1.98,0],b:[0,0,0],n:[-2,-1,1,1],c:[1,0,0],ac:0,fu:-.55,cd:[.3,0],P:{mE:{p:[.55,-.05,.35],g:30},mD:{p:[.55,-.05,.35],g:30},pE:{p:[.45,-.05,-.35],g:20},pD:{p:[.45,-.05,-.35],g:20}}});
const afunda=t=>{const o=chave([[0,G0],[1.8,M1],[4.2,M1],[5.0,mk({r:[0,.0,.25],b:[-3,0,0],t:[-6,0,0],n:[-18,-10,4,14],c:[18,0,0],q:4,ac:.5}),'a'],[6.4,G0]])(t);o.c[1]+=5*ss(1.8,2.4,t)*(1-ss(3.8,4.2,t))*sin(t*1.6);return onda(o,t*1.4,5);};
const D1=mk({r:[-.10,-.12,-.25],b:[-2,-4,3],m:[-2,-5,0],t:[-5,-8,4],n:[-16,-8,6,10],ny:-7,c:[10,-12,14],q:7,ac:.7});
const dano=t=>onda(chave([[0,G0],[.44,D1],[.70,mk({r:[-.06,-.12,-.18],t:[-3,-5,2],n:[-11,-8,3,9],ny:-4,c:[8,-7,8],q:4,ac:.5})],[1.4,G0]])(t),t*6*ss(0,.3,t),6*(1-ss(.4,1.4,t)));
/* papo aberto: o ácido volta para dentro; ele sacode a cabeça e perde o jorro */
const F1=mk({r:[0,-.02,-.30],b:[-3,0,0],m:[-4,5,0],t:[-9,8,4],n:[-34,-20,8,22],ny:6,c:[10,14,16],q:8,ac:1}),F2=mk({r:[.05,-.36,.05],b:[1,-3,0],t:[4,-5,-3],n:[8,3,-2,-3],ny:-5,c:[4,-8,-14],q:5,ac:1});
const engasga=t=>{const o=chave([[0,S1],[.35,F1,'b'],[1.6,F1],[2.3,F2],[4.0,F2],[5.0,G0]])(t),k=ss(.15,.35,t)*(1-ss(1.6,2.1,t)),c=ss(2.3,2.5,t)*(1-ss(3.7,4.1,t));o.ny+=5*k*sin(t*8);o.c[2]+=14*k*sin(t*8-.8);o.q+=2*k*sin(t*17);o.t[0]+=2.4*c*sin(t*6);o.c[0]+=4*c*sin(t*6-.6);return onda(o,t*5,9*k+3);};
/* morte: a costura arrebenta. A boca se abre pela primeira vez, sem força nenhuma */
const pf={mE:{p:[.60,-.03,.45],g:36},mD:{p:[.50,-.03,-.10],g:24},pE:{p:[.40,-.03,-.55],g:24},pD:{p:[.50,-.03,.20],g:34}},X1=mk({r:[0,-.02,-.35],b:[-4,0,2],m:[-4,0,0],t:[-10,3,2],n:[-34,-22,6,22],ny:3,c:[20,4,8],q:5,ac:1}),X2=mk({r:[.06,-.70,0],b:[0,2,-3],m:[1,3,0],t:[3,4,-3],n:[-10,-2,8,10],ny:4,c:[8,6,-12],q:7,ac:1,w:.12,el:4,P:pf}),X3=mk({r:[.10,-1.00,.05],b:[1,3,-5],m:[0,4,0],t:[1,5,-3],n:[2,1,-1,0],ny:5,nz:-3,c:[1,6,-16],q:12,ac:.9,cd:[.3,3],w:.34,el:-3,P:pf}),X4=mk({...X3,r:[.11,-1.04,.05],q:24,c:[-1,7,-19],ac:.5,w:.40,el:-5,P:pf});
const morte=t=>{const o=chave([[0,G0],[.9,X1],[1.7,X1],[2.7,X2,'a'],[3.6,X3,'a'],[4.4,X3],[5.6,X4],[7,X4]])(t),k=ss(.8,1.1,t)*(1-ss(1.7,2.1,t));o.ny+=3*k*sin(t*7);o.c[2]+=9*k*sin(t*7-.8);o.q+=2*k*sin(t*19);o.r[1]+=baq(t,2.7,.10)+baq(t,3.6,.07);return onda(o,min(t,4)*2,7*(1-ss(3,4.6,t)));};
/* imp: [quando, força, x, z] do peso que bate na água. jato: [começo, fim, força] */
export const MOV={vigia:{n:'Vigia',dur:8,laco:1,f:vigia},anda:{n:'Rasteja',dur:AP.T,laco:1,v:AP.S/AP.T,f:anda,imp:[[.02,.5,1.9,2.9],[.08*AP.T,.45,-1.8,-1.9],[.5*AP.T,.5,-1.9,2.9],[.58*AP.T,.45,1.8,-1.9]]},cabeca:{n:'Cabeçada',dur:3.4,f:cabeca,fases:[1.05,1.86,3.4],golpe:1.52,alvo:8.9},cauda:{n:'Lâmina da cauda',dur:3.7,f:cauda,fases:[1.20,2.02,3.7],golpe:1.68,alvo:-10.4},
  sopro:{n:'Ergue e jorra',dur:7.2,f:sopro,fases:[2.0,4.25,7.2],alvo:14.5,jato:[2.02,4.28,1]},ameaca:{n:'Abre a asa',dur:4.9,f:ameaca},afunda:{n:'Some no lodo',dur:6.4,f:afunda,imp:[[1.1,.7,1,1],[1.3,.7,-1,-1],[4.5,1.3,.8,3],[4.6,1.3,-.8,3]]},engasga:{n:'Papo furado',dur:5,f:engasga,jato:[.2,2.0,.25],alvo:9.5},dano:{n:'Leva golpe',dur:1.4,f:dano},morte:{n:'Morte',dur:7,f:morte,jato:[3.9,5.2,.035],imp:[[2.7,1.0,1.2,1],[2.72,1.0,-1.2,1],[3.6,1.2,0,6.5]]}};
