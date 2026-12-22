/* Derradeira, fase 1: o relevo proposto e a planta, em números (fora do jogo).
   u segue a estrada de quem chega (a cidade olha para −u); v vai à esquerda. Metros. Alturas absolutas do jogo.
   Um só lugar para as medidas: a cena, a planta, os cortes e o teste leem daqui. */
export const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
export const mix=(a,b,t)=>a+(b-a)*t;
let A=null;export const carrega=j=>{A=j;return j;};
/* chão de hoje (at) e chão natural, sem a cidade (nat): grade de 5 m tirada do código */
const grade=(q,u,v)=>{const x=Math.max(0,Math.min(A.NU-1.001,(u-A.U0)/A.P)),y=Math.max(0,Math.min(A.NV-1.001,(v-A.V0)/A.P)),i=x|0,j=y|0,f=x-i,g=y-j,k=j*A.NU+i,G=A[q];return(G[k]*(1-f)+G[k+1]*f)*(1-g)+(G[k+A.NU]*(1-f)+G[k+A.NU+1]*f)*g;};
export const hoje=(u,v)=>grade('at',u,v),natural=(u,v)=>grade('nat',u,v);
/* ---- a rua: níveis e eixo ---- */
export const PORTAO=-176,LARGO=[-38,-16];
export const NIV=[[-262,50.05],[-232,50.35],[-205,50.6],[-176,51.0],[-140,53.4],[-112,56.6],[-92,57.9],[-62,61.6],[-38,63.7],[-16,64.7],[0,65.2],[60,65.2]];
/* cúbica monótona: sem lombada entre os pontos */
const M_=(()=>{const n=NIV.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((NIV[i+1][1]-NIV[i][1])/(NIV[i+1][0]-NIV[i][0]));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);return m;})();
export const S=u=>{if(u<=NIV[0][0])return NIV[0][1];const n=NIV.length;if(u>=NIV[n-1][0])return NIV[n-1][1];let i=0;while(u>NIV[i+1][0])i++;const h=NIV[i+1][0]-NIV[i][0],t=(u-NIV[i][0])/h,a=t*t,b=a*t;return(2*b-3*a+1)*NIV[i][1]+(b-2*a+t)*h*M_[i]+(3*a-2*b)*NIV[i+1][1]+(b-a)*h*M_[i+1];};
export const eixo=u=>{const t=(u-PORTAO)/(-16-PORTAO);if(t<=0||t>=1)return 4.5;return 4.5+7.2*Math.sin(t*Math.PI*2)*Math.sin(t*Math.PI);};
export const MEIA=4.7;/* meia largura da rua, de fachada ao eixo */
export const meia=u=>MEIA+3.6*ss(-109,-103,u)*ss(-85,-91,u)+5.5*ss(-41,-34,u);/* abre no poço e no largo do cruzeiro */
/* ---- a fortaleza da igreja: dois anéis ---- */
export const C={u:42,v:4},FORA={a:56,b:41},DENTRO={a:42,b:28.5},NAVE={u:44,v:4,hu:28,hv:12,h:21,rh:13},TORRE={u:11.5,v:-4,l:7.6,fuste:33,h:61};
export const PATIO=66.5,ZW=65.2,RONDA=7.0;/* piso da ronda acima do caminho entre muros */
export const el=(q,u,v)=>{const dx=u-C.u,dy=v-C.v,r=Math.hypot(dx/q.a,dy/q.b);return r<1e-6?-q.b:Math.hypot(dx,dy)*(1-1/r);};/* distância ao anel no rumo do centro, + para fora */
export const noAnel=(q,g)=>{const a=Math.PI-g*Math.PI/180;return[C.u+q.a*Math.cos(a),C.v+q.b*Math.sin(a)];};/* graus a partir da porta, + à esquerda (norte) */
export const PDENTRO=38;/* a porta de dentro fica 38° fora do eixo: ninguém corre reto até a igreja */
/* ---- o cemitério e a paliçada ---- */
export const CEM={u0:-70,u1:80,v0:-114,v1:-46,porta:-30};
export const PAL=[[[-176,10],[-174,24],[-166,36],[-140,40],[-104,41],[-70,40],[-40,40],[-12,33]],[[-176,-1],[-175,-14],[-168,-25],[-140,-30],[-108,-32],[-84,-34],[-72,-46]]];
const ret=(u,v,a,b,c,d)=>Math.hypot(Math.max(a-u,0,u-b),Math.max(c-v,0,v-d));
/* quanto se está fora do chão da cidade, em metros */
export const longe=(u,v)=>Math.min(ret(u,v,-178,100,-36,44),ret(u,v,CEM.u0-4,CEM.u1+4,CEM.v0-4,CEM.v1));
export const VAL={l:.62,f:.55};/* valeta: meia largura e fundo */
/* o chão proposto, sem o miúdo (sulco, valeta) */
export const base=(u,v)=>{
  let h=S(u);
  h-=2.4*ss(CEM.v1+6,CEM.v0,v)*ss(-90,-50,u);/* o cemitério desce para o sul, um degrau de geração por vez */
  const n=natural(u,v),d=longe(u,v);let g=mix(h,n,ss(0,64,d));
  if(u<-170){const e=Math.abs(v-mix(eixo(u),eixoEstrada(u),ss(-178,-215,u)));g=mix(S(u),g,ss(5,34,e)*1);g=mix(g,mix(S(u),n,ss(4,30,e)),ss(-178,-190,u));g=mix(g,n,ss(-235,-262,u));}
  const eo=el(FORA,u,v),ei=el(DENTRO,u,v);
  g=mix(g,ZW,ss(5,0,eo));if(ei<4)g=mix(g,PATIO,ss(1.2,-.4,ei));return g;};
export const eixoEstrada=u=>{const E=A.est;for(let i=0;i<E.length-1;i++)if(u<=E[i][0]&&u>=E[i+1][0])return mix(E[i][1],E[i+1][1],(u-E[i][0])/(E[i+1][0]-E[i][0]));return 5;};
/* ---- as casas: frente estreita para a rua, portão de carroça ao lado, corpo comprido para o fundo ---- */
let sem=913;const R=()=>{sem=(sem*16807)%2147483647;return(sem-1)/2147483646;},r_=(a,b)=>a+(b-a)*R();
export const LOTES=[];
for(const s of[1,-1]){let u=-169;const fim=-41;while(u<fim-8){let tipo='casa',w=r_(7.4,8.8),g=r_(3.5,3.9),d=r_(13,16.5),h=r_(3.5,4.3);
   if(s<0&&LOTES.filter(l=>l.s<0).length===0){tipo='receber';w=9.2;d=15;h=3.9;}
   if(s>0&&u>-112&&!LOTES.some(l=>l.tipo==='estalagem')){tipo='estalagem';w=13.6;d=15.5;h=6.4;g=4.4;}
   else if(tipo==='casa'&&R()<.26)h=r_(5.8,6.4);
   if(u+w+g>fim)break;const uc=u+w/2,porta=u+w*.5;
   LOTES.push({s,tipo,u0:u,u1:u+w,g0:u+w,g1:u+w+g,d,h,uc,rh:w*(tipo==='estalagem'?.42:.58),piso:S(u+w*.62)+.12,morada:0});u+=w+g+(R()<.12?1.6:0);}}
{const c=LOTES.filter(l=>l.tipo==='casa');[1,4,7,9,12,15,17].forEach(i=>{if(c[i])c[i].morada=1;});}
/* a frente segue a rua torta: v da fachada no meio do lote */
for(const l of LOTES){const m=meia(l.uc);let f=l.s>0?-1e9:1e9;for(const u of[l.u0,l.uc,l.g1])f=l.s>0?Math.max(f,eixo(u)+m):Math.min(f,eixo(u)-m);l.vf=f;l.vb=f+l.s*l.d;}
export const POCO={u:-97,v:eixo(-97)-5.1,r:1.1},CRUZ={u:-27,v:eixo(-27)+4.6},VIGIA={u:-170.5,v:14.5,l:4.4,h:7.2},QUADRO={u:-88.5,v:eixo(-88.5)-meia(-88.5)+.5};
