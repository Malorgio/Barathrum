/* Até onde vai o guarda-corpo de cada ponte: ele para onde a rua ou a plataforma encosta, senão fecha a passagem. O desenho e a colisão leem daqui. */
import*as P from'../concept/planta.js';
const M=new Map();const emRua=(u,v)=>P.RUAS.some(r=>P.perto(r.L,u,v).d<r.w/2+.12)||P.PLATS.some(q=>P.noPol(q.P,u,v));
/* lado: +1 ou −1. Devolve [s0, s1] em −1..1 */
export function guarda(p,lado){const k=p.id+lado;if(M.has(k))return M.get(k);const w=lado*(p.w/2-.06),em=s=>{const a=s*p.l/2;return emRua(p.u+p.d[0]*a-p.d[1]*w,p.v+p.d[1]*a+p.d[0]*w);};let a=0,b=0;while(b<1&&!em(b+.02))b+=.02;while(a>-1&&!em(a-.02))a-=.02;const o=[Math.max(-1,a),Math.min(1,b)];M.set(k,o);return o;}
/* Escadas do trecho: a planta leva a escada até o meio da rua; aqui ela termina onde a tábua da rua começa, senão os últimos degraus ficam enterrados e sobra um degrau alto demais. */
export const ESCADAS=P.ESC.map(e=>{const at=t=>[e.a[0]+(e.b[0]-e.a[0])*t,e.a[1]+(e.b[1]-e.a[1])*t],coberto=t=>{const q=at(t),r=P.RUAS.find(r=>{const o=P.perto(r.L,...q);return o.d<r.w/2-.06&&o.h>e.a[2]+(e.b[2]-e.a[2])*.5;});return!!r;};let t=1;while(t>.45&&coberto(t-.02))t-=.02;const f={...e,b:[...at(t),e.b[2]]};f.n=Math.max(2,Math.round((e.b[2]-e.a[2])/.19));return f;});
