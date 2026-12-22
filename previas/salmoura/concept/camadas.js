/* A solução para barco sob ponte, em protótipo que roda fora do jogo.
   O jogo guarda uma altura por ponto. Aqui quem pergunta diz em que CAMADA está:
     'tabua' : ruas, plataformas, escadas e pontes, com a mesma regra de hoje (a mais alta vence)
     'agua'  : barco e nado; ignora toda tábua e lê canal, fundo e o TETO da ponte
   A camada só troca no pé das escadas de água e nos embarques. */
import*as P from'./planta.js';
const mix=(a,b,t)=>a+(b-a)*t,hyp=Math.hypot;
export const ESP=.34;
/* grade grossa: que peças podem tocar cada quadro de 8 m */
const G=new Map(),Q=8,ch=(u,v)=>Math.floor(u/Q)*1000+Math.floor(v/Q);
const cadastra=(o,pts,m)=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const p of pts){a=Math.min(a,p[0]);b=Math.max(b,p[0]);c=Math.min(c,p[1]);d=Math.max(d,p[1]);}for(let i=Math.floor((a-m)/Q);i<=Math.floor((b+m)/Q);i++)for(let j=Math.floor((c-m)/Q);j<=Math.floor((d+m)/Q);j++){const k=i*1000+j;(G.get(k)||G.set(k,[]).get(k)).push(o);}};
const seg=(L,w,tipo,extra)=>{for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i];cadastra({t:tipo,a,b,l2:(b[0]-a[0])**2+(b[1]-a[1])**2||1e-9,w:w/2,...extra},[a,b],w/2+.5);}};
for(const r of P.RUAS)seg(r.L,r.w,'rua',{id:r.id});
for(const p of P.PLATS)cadastra({t:'plat',p,h:p.h},p.P,.5);
for(const e of P.ESC)cadastra({t:'esc',...e},[e.a,e.b],e.w/2+.5);
for(const p of P.PONTES)cadastra({t:'ponte',p},[[p.u-p.d[0]*p.l/2,p.v-p.d[1]*p.l/2],[p.u+p.d[0]*p.l/2,p.v+p.d[1]*p.l/2]],p.w/2+.5);
for(const k in P.CANAIS)seg(P.CANAIS[k].L,P.CANAIS[k].w,'canal',{c:k});
const esc=(e,u,v)=>{const x=e.b[0]-e.a[0],y=e.b[1]-e.a[1],l=hyp(x,y),t=((u-e.a[0])*x+(v-e.a[1])*y)/(l*l),w=Math.abs((u-e.a[0])*y-(v-e.a[1])*x)/l;return t>=-.02&&t<=1.02&&w<=e.w/2?mix(e.a[2],e.b[2],Math.min(1,Math.max(0,t))):null;};
/* piso da camada de cima, como S.piso de hoje; a escada manda sobre a plataforma que ela corta */
export function piso(u,v){const L=G.get(ch(u,v));if(!L)return null;let h=null,e=null;for(const o of L){let y=null;
  if(o.t==='rua'){const x=o.b[0]-o.a[0],z=o.b[1]-o.a[1],t=Math.min(1,Math.max(0,((u-o.a[0])*x+(v-o.a[1])*z)/o.l2));if(hyp(o.a[0]+x*t-u,o.a[1]+z*t-v)<=o.w)y=mix(o.a[2],o.b[2],t);}
  else if(o.t==='plat'){if(P.noPol(o.p.P,u,v))y=o.h;}
  else if(o.t==='esc'){const q=esc(o,u,v);if(q!==null)e=e===null?q:Math.max(e,q);}
  else if(o.t==='ponte'){const s=P.naPonte(o.p,u,v);if(s!==null)y=P.hPonte(o.p,s);}
  if(y!==null&&(h===null||y>h))h=y;}return e!==null?e:h;}
/* camada da água: distância à beira do canal, e o teto (lado de baixo da ponte) */
export function agua(u,v){let folga=-1e9,teto=Infinity,canal=null;
  const L=G.get(ch(u,v));if(L)for(const o of L){if(o.t==='canal'){const x=o.b[0]-o.a[0],z=o.b[1]-o.a[1],t=Math.min(1,Math.max(0,((u-o.a[0])*x+(v-o.a[1])*z)/o.l2)),f=o.w-hyp(o.a[0]+x*t-u,o.a[1]+z*t-v);if(f>folga){folga=f;canal=o.c;}}
   else if(o.t==='ponte'){const s=P.naPonte(o.p,u,v,.02);if(s!==null)teto=Math.min(teto,P.hPonte(o.p,s)-ESP);}}
  /* lago aberto ao sul e a leste da cidade */const mar=Math.max(v-140,u-86);if(mar>folga){folga=mar;canal='lago';}
  return{folga,teto,canal};}
/* a pergunta única que o jogo faria: ent.camada decide */
export function altura(ent,u,v){return ent.camada==='agua'?0:piso(u,v);}
/* o casco cabe aqui? boca = meia largura, topo = ponto mais alto sobre a água */
export const passa=(u,v,meia,topo)=>{const a=agua(u,v);return a.folga>=meia&&a.teto>=topo;};
