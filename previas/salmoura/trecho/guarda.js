/* Até onde vai o guarda-corpo de cada ponte: ele para onde a rua ou a plataforma encosta, senão fecha a passagem. O desenho e a colisão leem daqui. */
import*as P from'../concept/planta.js';
const M=new Map();const emRua=(u,v)=>P.RUAS.some(r=>P.perto(r.L,u,v).d<r.w/2+.12)||P.PLATS.some(q=>P.noPol(q.P,u,v));
/* lado: +1 ou −1. Devolve [s0, s1] em −1..1 */
export function guarda(p,lado){const k=p.id+lado;if(M.has(k))return M.get(k);const w=lado*(p.w/2-.06),em=s=>{const a=s*p.l/2;return emRua(p.u+p.d[0]*a-p.d[1]*w,p.v+p.d[1]*a+p.d[0]*w);};let a=0,b=0;while(b<1&&!em(b+.02))b+=.02;while(a>-1&&!em(a-.02))a-=.02;const o=[Math.max(-1,a),Math.min(1,b)];M.set(k,o);return o;}
/* Escadas do trecho: a planta leva a escada até o meio da rua; aqui ela entra só 55 cm, num recorte da tábua, e os degraus cabem no comprimento que sobra. */
const RC=.55;
export const ESCADAS=P.ESC.map(e=>{const at=t=>[e.a[0]+(e.b[0]-e.a[0])*t,e.a[1]+(e.b[1]-e.a[1])*t],l=Math.hypot(e.b[0]-e.a[0],e.b[1]-e.a[1]),coberto=t=>{const q=at(t);return P.RUAS.some(r=>{const o=P.perto(r.L,...q);return o.d<r.w/2-.02&&o.h>e.a[2]+(e.b[2]-e.a[2])*.5;});};let t=1;while(t>.3&&coberto(t-.02))t-=.02;t=t<1?Math.min(1,t+RC/l):1;return{...e,b:[...at(t),e.b[2]],n:Math.max(2,Math.round((e.b[2]-e.a[2])/.19)),l:l*t,corte:t<1};});
/* o recorte: ponto dentro do vão da escada, com folga m */
export const naEscada=(u,v,m=0)=>ESCADAS.some(e=>{const x=(e.b[0]-e.a[0])/e.l,z=(e.b[1]-e.a[1])/e.l,a=(u-e.a[0])*x+(v-e.a[1])*z;return a>-m&&a<e.l+m&&Math.abs((u-e.a[0])*z-(v-e.a[1])*x)<e.w/2+m;});
