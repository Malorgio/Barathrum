/* Piso e colisão do lago, sem gráficos: piso(x,z) devolve a altura; mover() decide o passo. */
import*as M from'./mundo.js';
const{ss,mix,clamp}=M;
export const SOL=[],VAU=-.95,OLHO=1.75;
export const circ=(x,z,r,y0=-9,y1=99)=>SOL.push({x,z,r,y0,y1}),caixa=(x,z,mx,mz,a,y0=-9,y1=99)=>SOL.push({x,z,mx,mz,c:Math.cos(a),s:Math.sin(a),y0,y1,R:Math.hypot(mx,mz)});
/* píer: mesma conta que o desenha */
export const PIER={x:6.6,z:-4.2,a:-.30,c:21,y:.92,m:.98,rampa:1.7};
const S=Math.sin(PIER.a),C=Math.cos(PIER.a);
export const pierY=t=>PIER.y-ss(9,21,t)*.34+Math.sin(t*.55)*.05;
export const noPier=(x,z)=>{const dx=x-PIER.x,dz=z-PIER.z;return[dx*C-dz*S,-dx*S-dz*C];};
export function piso(x,z){const h=M.alt(x,z),[l,t]=noPier(x,z);if(Math.abs(l)<PIER.m&&t>-PIER.rampa&&t<PIER.c){const y=t>0?pierY(t)+.025:mix(M.alt(PIER.x+PIER.rampa*S,PIER.z+PIER.rampa*C)+.04,PIER.y+.025,1+t/PIER.rampa);return Math.max(h,y);}return h;}
const DIR=[...Array(8)].map((_,i)=>[Math.cos(i*.7854),Math.sin(i*.7854)]);
export function pode(x0,z0,x1,z1){const a=piso(x0,z0),b=piso(x1,z1);if(b<VAU&&b<a)return false;const d=Math.hypot(x1-x0,z1-z0)||1e-6;if(b-a>.42)return false;if(b-a>0){const e=.45/d,f=piso(x0+(x1-x0)*e,z0+(z1-z0)*e);if((f-a)/.45>1.15&&f-a>.34)return false;}return a-b<1.0;}
const empurra=(p,r)=>{for(let k=0;k<4;k++){let n=0;for(const o of SOL){if(p.y>o.y1||p.y+1.7<o.y0)continue;const dx=p.x-o.x,dz=p.z-o.z;if(o.r!==undefined){const d=Math.hypot(dx,dz),m=o.r+r;if(d<m){p.x=o.x+(d>1e-4?dx/d:1)*m;p.z=o.z+(d>1e-4?dz/d:0)*m;n++;}continue;}
  if(Math.abs(dx)+Math.abs(dz)>(o.R+r)*1.5)continue;const x=dx*o.c-dz*o.s,z=dx*o.s+dz*o.c,cx=clamp(x,-o.mx,o.mx),cz=clamp(z,-o.mz,o.mz),ex=x-cx,ez=z-cz,d=Math.hypot(ex,ez);if(d>=r)continue;let X,Z;if(d>1e-4){X=cx+ex/d*r;Z=cz+ez/d*r;}else if(o.mx-Math.abs(x)<o.mz-Math.abs(z)){X=Math.sign(x||1)*(o.mx+r);Z=z;}else{X=x;Z=Math.sign(z||1)*(o.mz+r);}
  p.x=o.x+X*o.c+Z*o.s;p.z=o.z-X*o.s+Z*o.c;n++;}if(!n)return true;}return false;};
/* anda em pedaços de 10 cm, escorrega na parede, nunca atravessa */
export function mover(p,dx,dz,r=.32){const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.10));for(let i=0;i<n;i++)for(const[a,b]of[[dx/n,dz/n],[dx/n,0],[0,dz/n]]){if(!a&&!b)continue;const q={x:p.x+a,z:p.z+b,y:piso(p.x,p.z)};if(!empurra(q,r)||!pode(p.x,p.z,q.x,q.z))continue;p.x=q.x;p.z=q.z;p.y=piso(q.x,q.z);break;}return p;}
/* prova: segue uma lista de pontos só com mover(); devolve onde parou */
export function percorre(P,v=.08){const p={x:P[0][0],z:P[0][1]};p.y=piso(p.x,p.z);let passos=0;for(let k=1;k<P.length;k++){let melhor=1e9,parado=0;while(true){const dx=P[k][0]-p.x,dz=P[k][1]-p.z,d=Math.hypot(dx,dz);if(d<.7)break;if(d<melhor-.01){melhor=d;parado=0;}else if(++parado>160)return{ok:false,ponto:k,falta:+d.toFixed(2),x:+p.x.toFixed(1),z:+p.z.toFixed(1),y:+p.y.toFixed(2)};const lado=parado>25?(parado%80<40?1:-1):0,ux=dx/d,uz=dz/d;mover(p,(ux-uz*lado)*v,(uz+ux*lado)*v);passos++;}}return{ok:true,metros:+(passos*v).toFixed(0),x:+p.x.toFixed(1),z:+p.z.toFixed(1),y:+p.y.toFixed(2)};}
