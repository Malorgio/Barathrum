/* COLISÃO DO TRECHO, em protótipo fora do jogo. Duas camadas, como na fase 1:
     tábua: anda em rua, ponte, varanda, degrau e terra firme; para em parede, guarda-corpo, estaca e carga; a beira do tabuado segura
     água : casco comprido; para na margem, em casco amarrado e em ponte baixa demais para quem vai a bordo
   As peças que barram vêm da própria obra (obra.js declara cada uma onde a desenha). */
import*as P from'../concept/planta.js';import*as C from'../concept/camadas.js';import{guarda,ESCADAS}from'./guarda.js';
const hyp=Math.hypot,cl=(x,a,b)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
export const R=.30,DEGRAU=.34,ESP=.34;
let RE=null,PO={},GS=new Map(),VG=[];const ch=(u,v)=>Math.floor(u/2)*4096+Math.floor(v/2);
export function carrega(hoje,s){RE=hoje.relevo;PO=s.portas;GS.clear();VG=s.vagas.filter(b=>!b.anda);for(const q of s.solidos){const m=q[3]+.4;for(let i=Math.floor((q[0]-m)/2);i<=Math.floor((q[0]+m)/2);i++)for(let j=Math.floor((q[2]-m)/2);j<=Math.floor((q[2]+m)/2);j++){const k=i*4096+j;(GS.get(k)||GS.set(k,[]).get(k)).push(q);}}}
const relevo=(u,v)=>{const a=cl((u-300-RE.x0)/RE.st,0,RE.nx-1.001),b=cl((v+2200-RE.z0)/RE.st,0,RE.nz-1.001),i=a|0,j=b|0,p=a-i,q=b-j,h=(x,y)=>RE.H[y*RE.nx+x];return(h(i,j)*(1-p)+h(i+1,j)*p)*(1-q)+(h(i,j+1)*(1-p)+h(i+1,j+1)*p)*q+6;};
const local=(c,u,v)=>{const x=u-c.u,y=v-c.v,s=Math.sin(c.ry),k=Math.cos(c.ry);return[x*k-y*s,x*s+y*k];};
export const CASAS=P.CASAS;
/* casa aberta: parede oca com o vão da porta. Só vale na cidade, depois de abre() */let AB=new Map();const afunda=z=>{const t=cl((.9-z)/3.0,0,1);return-.93*t*t*(3-2*t);};
export function abre(ids){AB=new Map(ids.map(id=>{const c=CASAS.find(c=>c.id===id),[px]=PO[id],w=c.w/2,d=c.d/2,e=.12;return[id,[[-w-.03,-w+e,-d,d],[w-e,w+.03,-d,d],[-w,w,-d-.03,-d+e],[-w,px-.59,d-e,d+.03],[px+.59,w,d-e,d+.03]]];}));
 const a=P.ARMAZENS[1],o=OBRAS.find(o=>o.n==='armazém B'),w=a.w/2,d=a.d/2;o.q=[[-w-.15,-w+.35,-d,d],[w-.35,w+.15,-d,d],[-w,w,-d-.15,-d+.35],[-w,-1.8,d-.35,d+.12],[1.8,w,d-.35,d+.12]];o.oco=1;}
/* obras grandes: retângulos no eixo de cada uma [x0,x1,z0,z1]. A capela é oca e se entra pela porta */
export const OBRAS=[...P.ARMAZENS.map(a=>({...a,n:'armazém '+a.id,q:[[-a.w/2-.15,a.w/2+.15,-a.d/2-.15,a.d/2+.12]]})),{...P.FAROL,n:'farol',q:[[-P.FAROL.base/2,P.FAROL.base/2,-P.FAROL.base/2,P.FAROL.base/2]]},{...P.AFOGADA,n:'capela dos afogados',q:[[-P.AFOGADA.w/2-.2,P.AFOGADA.w/2+.2,-P.AFOGADA.d/2-.2,P.AFOGADA.d/2+.2]]},
 {...P.CAPELA,n:'capela',q:(({w,d})=>[[-w/2-.25,-w/2+.2,-d/2,d/2],[w/2-.2,w/2+.25,-d/2,d/2],[-w/2,w/2,-d/2-.2,-d/2+.66],[-w/2,-.78,d/2-.25,d/2+.2],[.78,w/2,d/2-.25,d/2+.2],[-.8,.8,-d/2+1.3,-d/2+1.9],...[0,1,2,3].flatMap(i=>[-1,1].map(s=>[Math.min(s*.8,s*2.8),Math.max(s*.8,s*2.8),-2.16+i*1.3,-1.84+i*1.3]))])(P.CAPELA)}];
const RAMPA=3.4,rampas=(u,v)=>{for(const a of P.ARMAZENS){if(Math.abs(u-a.u)+Math.abs(v-a.v)>22)continue;const[x,z]=local(a,u,v),t=(z-a.d/2)/RAMPA;if(AB.size&&a===P.ARMAZENS[1]&&Math.abs(x)<a.w/2&&Math.abs(z)<=a.d/2)return a.piso;if(Math.abs(x)<=1.75&&t>=-.1&&t<=1.12)return mix(a.piso,1.05,cl(t,0,1));}return null;};
/* diques das salinas: anda-se na crista, não dentro do tanque */const dSeg=(a,b,u,v)=>{const x=b[0]-a[0],z=b[1]-a[1],t=cl(((u-a[0])*x+(v-a[1])*z)/(x*x+z*z),0,1);return hyp(a[0]+x*t-u,a[1]+z*t-v);};
export const dique=(u,v)=>{if(u>-105||u<-206||v<-30||v>24)return null;let d=9;for(const t of P.SAL.tq){if(P.noPol(t.P,u,v))return null;for(let i=0;i<4;i++)d=Math.min(d,dSeg(t.P[i],t.P[(i+1)%4],u,v));}return d<1.0?.76:null;};
/* varanda inteira, e degrau só diante da porta, onde ele está desenhado */
const varanda=(u,v)=>{let h=null;for(const c of CASAS){if(Math.abs(u-c.u)+Math.abs(v-c.v)>16)continue;const[x,z]=local(c,u,v),y=z-c.d/2-1.05;if(AB.has(c.id)&&Math.abs(x)<c.w/2&&Math.abs(z)<=c.d/2){h=Math.max(h??-9,c.piso+(c.id==='alagada'?afunda(z):0));continue;}if(z<c.d/2||Math.abs(x)>c.w/2)continue;if(y<=.02){h=Math.max(h??-9,c.piso);continue;}const[px,n]=PO[c.id]||[0,0];if(n&&Math.abs(x-px)<=.85&&y<=(n-1)*.17+.13){const i=cl(Math.round(y/.17),1,n-1);h=Math.max(h??-9,c.piso+(c.pr-c.piso)*i/n);}}return h;};
/* chão de tábua como está desenhado: ponta de rua reta (sem meia-lua de piso invisível), trecho mais próximo na dobra da rampa, e degrau por degrau na escada */
const TQ=new Map(),PT=.14;{const bota=(o,p,m)=>{const us=p.map(q=>q[0]),vs=p.map(q=>q[1]);for(let i=Math.floor((Math.min(...us)-m)/4);i<=Math.floor((Math.max(...us)+m)/4);i++)for(let j=Math.floor((Math.min(...vs)-m)/4);j<=Math.floor((Math.max(...vs)+m)/4);j++){const k=i*4096+j;(TQ.get(k)||TQ.set(k,new Set()).get(k)).add(o);}};
 for(const r of P.RUAS){const o={t:0,r};for(let i=1;i<r.L.length;i++)bota(o,[r.L[i-1],r.L[i]],r.w/2+.2);}for(const p of P.PLATS)bota({t:1,p},p.P,.2);for(const p of P.PONTES)bota({t:2,p},[-1,1].map(s=>[p.u+s*p.d[0]*p.l/2,p.v+s*p.d[1]*p.l/2]),p.w/2+.3);for(const e of ESCADAS)bota({t:3,e,n:e.n},[e.a,e.b],e.w/2+.3);}
const alem=(L,u,v)=>{const f=(a,b)=>((u-a[0])*(a[0]-b[0])+(v-a[1])*(a[1]-b[1]))/hyp(a[0]-b[0],a[1]-b[1]);const n=L.length;return[f(L[0],L[1]),f(L[n-1],L[n-2])];};
export function chao(u,v){const S=TQ.get(Math.floor(u/4)*4096+Math.floor(v/4));if(!S)return null;let h=null,e=null;for(const o of S){let y=null;
  if(o.t===0){const L=o.r.L,q=P.perto(L,u,v);if(q&&q.d<=o.r.w/2){const[a,b]=alem(L,u,v);if(!(q.i<=1e-6&&a>PT||q.i>=L.length-1-1e-6&&b>PT))y=q.h;}}
  else if(o.t===1){if(P.noPol(o.p.P,u,v))y=o.p.h;}else if(o.t===2){const s=P.naPonte(o.p,u,v);if(s!==null)y=P.hPonte(o.p,s);}
  else{const{a,b,w}=o.e,x=b[0]-a[0],z=b[1]-a[1],l=hyp(x,z),t=((u-a[0])*x+(v-a[1])*z)/(l*l);if(t>=-.02&&t<=1.02&&Math.abs((u-a[0])*z-(v-a[1])*x)/l<=w/2)y=a[2]+(cl(Math.floor(t*o.n),0,o.n-1)+1)*(b[2]-a[2])/o.n,e=e===null?y:Math.max(e,y),y=null;}
  if(y!==null&&(h===null||y>h))h=y;}/* a escada tem recorte próprio na rua e na plataforma */return e!==null?e:h;}
/* piso da camada tábua, ou null onde não se pisa */
export function piso(u,v){const a=chao(u,v),b=varanda(u,v);let h=a===null?b:b===null?a:Math.max(a,b);const rp=rampas(u,v);if(rp!==null)h=h===null?rp:Math.max(h,rp);if(h===null)h=dique(u,v);if(h===null&&v<-3){const t=relevo(u,v);if(t>.12)h=t;}return h;}
/* o que barra um corpo de raio r em pé na altura h */
export function barra(u,v,h,r=R){for(const c of CASAS){if(Math.abs(u-c.u)+Math.abs(v-c.v)>16)continue;const[x,z]=local(c,u,v),q_=AB.get(c.id);if(q_){for(const q of q_)if(hyp(Math.max(q[0]-x,0,x-q[1]),Math.max(q[2]-z,0,z-q[3]))<r)return'parede '+c.id;continue;}const dx=Math.max(0,Math.abs(x)-c.w/2-.03),dz=Math.max(0,Math.abs(z)-c.d/2-.03);if(hyp(dx,dz)<r)return'parede '+c.id;}
 for(const o of OBRAS){if(Math.abs(u-o.u)+Math.abs(v-o.v)>16)continue;const[x,z]=local(o,u,v);for(const q of o.q)if(hyp(Math.max(q[0]-x,0,x-q[1]),Math.max(q[2]-z,0,z-q[3]))<r)return o.n;}
 for(const p of P.PONTES){const a=u-p.u,b=v-p.v,s=(a*p.d[0]+b*p.d[1])/(p.l/2),w=-a*p.d[1]+b*p.d[0];if(Math.abs(s)>1+r/(p.l/2)||Math.abs(w)>p.w/2+r)continue;const G=guarda(p,Math.sign(w)||1),fo=Math.max(G[0]-s,s-G[1],0)*p.l/2;if(hyp(fo,Math.abs(w)-(p.w/2-.06))<r+.06&&Math.abs(h-P.hPonte(p,cl(s,-1,1)))<1.3)return'guarda-corpo '+p.id;}
 const L=GS.get(ch(u,v));if(L)for(const q of L)if(q[1]+q[4]>h+DEGRAU&&q[1]<h+1.7&&hyp(q[0]-u,q[2]-v)<q[3]+r)return'peça';return null;}
export function pode(e,u,v){const h=piso(u,v);if(h===null)return'beira';if(h>e.h+DEGRAU)return'alto';if(h<e.h-DEGRAU*1.6)return'queda';for(const[a,b]of[[.14,0],[-.14,0],[0,.14],[0,-.14]])if(piso(u+a,v+b)===null)return'beira';return barra(u,v,h);}
/* anda em passos curtos e escorrega pela parede em vez de travar */
export function anda(e,dx,dz){const n=Math.max(1,Math.ceil(hyp(dx,dz)/.10));let t=null;for(let i=0;i<n;i++){let ok=false;for(const[a,b]of[[dx/n,dz/n],[dx/n,0],[0,dz/n]]){if(!a&&!b)continue;const m=pode(e,e.u+a,e.v+b);if(!m){e.u+=a;e.v+=b;e.h=piso(e.u,e.v);ok=true;break;}t=t||m;}if(!ok)break;}return t;}
let MAR=0;export const mare=v=>{MAR=v;};
/* ================= ÁGUA ================= casco = cinco discos ao longo da quilha */
export const discos=(b,u=b.u,v=b.v,ry=b.ry)=>[-.40,-.2,0,.2,.40].map(k=>[u+Math.cos(ry)*k*b.L,v-Math.sin(ry)*k*b.L,b.B/2*(Math.abs(k)>.3?.62:1)]);
export function barraCasco(b,u,v,ry,topo=b.topo){for(const[x,y,r]of discos(b,u,v,ry)){const a=C.agua(x,y);if(a.folga<r)return'margem';if(a.teto-MAR<topo)return'ponte baixa';for(const o of VG){if(o===b||hyp(o.u-x,o.v-y)>7)continue;for(const[p,q,s]of discos(o))if(hyp(p-x,q-y)<r+s)return'casco';}}return null;}
export function rema(b,av,gi){let t=null;const n=Math.max(1,Math.ceil(Math.max(Math.abs(av)/.12,Math.abs(gi)/.03)));for(let i=0;i<n;i++){const ry=b.ry+gi/n;const m=barraCasco(b,b.u,b.v,ry);if(!m)b.ry=ry;else t=m;const u=b.u+Math.cos(b.ry)*av/n,v=b.v-Math.sin(b.ry)*av/n,k=barraCasco(b,u,v,b.ry);if(!k){b.u=u;b.v=v;}else{t=k;break;}}return t;}
/* ================= CÂMERA ================= a do jogo fica a 8,2 m; sob a ponte ela encurta o braço e desce, sem furar o tabuado */
const tapada=(u,h,v,m=.22)=>{for(const p of P.PONTES){const s=P.naPonte(p,u,v,.04);if(s!==null){const y=P.hPonte(p,cl(s,-1,1));if(h>y-ESP-m&&h<y+1.15+m)return true;}}const f=C.piso(u,v);if(f!==null&&h>f-.4-m&&h<f+m)return true;for(const c of CASAS){const[x,z]=local(c,u,v);if(Math.abs(x)<c.w/2+m&&Math.abs(z)<c.d/2+m&&h>c.piso-.3&&h<c.piso+c.h+3)return true;}return h<.12;};
export function camera(u,h,v,rumo,inc=.34,braco=8.2){const dx=-Math.cos(rumo)*Math.cos(inc),dz=Math.sin(rumo)*Math.cos(inc),dy=Math.sin(inc);let best=null;
 /* tenta a inclinação pedida e vai baixando até achar braço comprido */for(const k of[1,.6,.3,.08]){const y=Math.sin(inc*k),q=Math.cos(inc*k),X=-Math.cos(rumo)*q,Z=Math.sin(rumo)*q;let d=0;while(d<braco&&!tapada(u+X*(d+.1),h+y*(d+.1),v+Z*(d+.1)))d+=.1;if(!best||d>best.d+1.2)best={d,k,u:u+X*d,h:h+y*d,v:v+Z*d};if(d>=braco-.1)break;}return{...best,olho:best.d<1.1};}
export{tapada,relevo};
