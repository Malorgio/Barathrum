/* SALINAS: diques e tanques numa medida só, para o desenho e para o pé. */
import*as P from'../concept/planta.js';import{liga}from'./ligas.js';
const hyp=Math.hypot,cl=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
export const MEIA=.62;/* meia largura do dique */
export const DIQUES=[];
P.SAL.tq.forEach((t,n)=>{const c=[0,1].map(k=>t.P.reduce((a,p)=>a+p[k],0)/4);t.c=c;for(let i=0;i<4;i++){const a=t.P[i],b=t.P[(i+1)%4],l=hyp(b[0]-a[0],b[1]-a[1]),m=[(a[0]+b[0])/2-c[0],(a[1]+b[1])/2-c[1]],q=hyp(...m);DIQUES.push({n,i,l:l+1.1,an:-Math.atan2(b[1]-a[1],b[0]-a[0]),u:c[0]+m[0]+m[0]/q*.55,v:c[1]+m[1]+m[1]/q*.55,h:t.h+.22+.03*Math.sin(n*3.7+i*2.1),a,b});}});
/* perfil: 0 no eixo, 1 no pé */
export const perfil=s=>.30-.60*s*s;
export const FORA={u0:-206,u1:-108,v0:-27,v1:20};
const G=new Map();for(const d of DIQUES)for(let i=Math.floor((d.u-7)/4);i<=Math.floor((d.u+7)/4);i++)for(let j=Math.floor((d.v-7)/4);j<=Math.floor((d.v+7)/4);j++){const k=i*4096+j;(G.get(k)||G.set(k,[]).get(k)).push(d);}
/* altura do dique em (u,v), ou null */
export function dique(u,v){let h=null;for(const d of G.get(Math.floor(u/4)*4096+Math.floor(v/4))||[]){const x=u-d.u,y=v-d.v,c=Math.cos(d.an),s=Math.sin(d.an),a=x*c-y*s,b=x*s+y*c;if(Math.abs(a)>d.l/2||Math.abs(b)>MEIA)continue;const q=d.h+perfil(b/MEIA);if(h===null||q>h)h=q;}return h;}
export const noTanque=(u,v)=>P.SAL.tq.find(t=>Math.abs(t.c[0]-u)+Math.abs(t.c[1]-v)<12&&P.noPol(t.P,u,v));
/* chão da salina: dique, fundo do tanque ou lodo seco em volta */
export function chaoSal(u,v){if(u<FORA.u0||u>FORA.u1||v<FORA.v0||v>FORA.v1)return null;const d=dique(u,v),t=noTanque(u,v);let h=t?t.h+.03:null;if(d!==null)h=h===null?d:Math.max(h,d);
 {const m=cl(Math.min(u+206,-108-u)/6,0,1)*cl(Math.min(v+27,20-v)/6,0,1);if(!t&&m>.75&&P.CANAIS.sal&&P.perto(P.CANAIS.sal.L,u,v).d>P.CANAIS.sal.w/2+1){const g=.44*m;h=h===null?g:Math.max(h,g);}}
 return h;}
/* chão que a planta não tem: as ligas de tábua e a salina */
export const extra=(u,v)=>{const a=liga(u,v),b=chaoSal(u,v);return a===null?b:b===null?a:Math.max(a,b);};
