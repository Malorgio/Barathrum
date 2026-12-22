/* O lugar: chão, plataformas, lotes e caminhos. Fonte única das alturas; desenho e passo leem daqui.
   u para dentro da cidade, v à direita de quem chega; y sobre o chão de hoje da porta. */
import * as K from '../sete-selos-roma/concept/kit.js';import{dentro,dMuro,lado}from'../sete-selos-roma/concept/planta.js';
const{mix,ss,clamp}=K;
export const RG={u0:-500,u1:-56,v0:-262,v1:212};
export const via=u=>u<-78?(-7.4+(u+75)*.088)*ss(-78,-100,u):0;
/* lotes, os mesmos da prancha 1 */
export const LOTE={casa:[[-400,-14],[-268,-2],[-268,112],[-196,114],[-200,190],[-392,176]],baixo:[[-395,-60],[-256,-42],[-124,-32],[-118,-96],[-150,-206],[-385,-222]],oliva:[[-186,14],[-96,14],[-88,60],[-70,100],[-100,160],[-186,160]]};
export const PATIO={u0:-262,u1:-202,v0:14,v1:106,y:2.7};
export const ADEGA={u0:-206,u1:-184,v:84,b:3.1,rampa:8,f:2.3};/* piso a f metros abaixo do pátio */
export const TANQUE={u:-216,v:-56,a:15,b:9};
export const FORCA={u:-428,v:-22},MARCO={u:-306},ANCIA={u:-190,v:12},MAUS={u:-150,v:120},ESTAB={u:-116,v:-34},MERC={u:-112,v:27},GUARITA={u:-330,v:4};
export const AQ=[[31,-82],[8,-112],[-46,-142],[-120,-160],[-210,-168],[-300,-196],[-420,-262]];
/* caminhos de terra: carroça da vinícola, serviço da vinha e das oliveiras, cruzamento */
export const TRILHAS=[{l:4.2,p:[[-246,-21],[-240,-8],[-234,14],[-232,40]]},{l:3,p:[[-262,40],[-300,42],[-396,40]]},{l:2.6,p:[[-232,-21],[-222,-46],[-222,-120],[-226,-215]]},{l:2.4,p:[[-202,60],[-186,64],[-150,66],[-96,60]]},{l:4,p:[[-420,-36],[-424,-6],[-440,60],[-470,140]]},{l:3.4,p:[[-420,-38],[-432,-80],[-470,-150]]},{l:2.2,p:[[-150,66],[-150,112]]}];
export const dPoli=(p,u,v)=>{let m=1e9;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],x=b[0]-a[0],y=b[1]-a[1],t=clamp(((u-a[0])*x+(v-a[1])*y)/(x*x+y*y),0,1);m=Math.min(m,Math.hypot(u-a[0]-x*t,v-a[1]-y*t));}return m;};
export const dTrilha=(u,v)=>{let m=1e9;for(const t of TRILHAS)m=Math.min(m,dPoli(t.p,u,v)-t.l/2);return m;};
export const em=(k,u,v)=>dentro(u,v,LOTE[k]);
const fecho=p=>[...p,p[0]];export const FEC={casa:fecho(LOTE.casa),baixo:fecho(LOTE.baixo),oliva:fecho(LOTE.oliva)};
/* quanto para dentro do lote: 0 na borda, 1 a m metros */
export const dentroDe=(k,u,v,m=7)=>em(k,u,v)?ss(0,m,dPoli(FEC[k],u,v)):0;
/* muros de arrimo: cada degrau da vinha */
export const DEG={casa:[24,42,60,78,96,114,132,150,168,186],baixo:[-44,-62,-80,-98,-116,-134,-152,-170,-188,-206],oliva:[36,58,80,102,124,146]};
let H=null,HL=null;const n=121,st=15,le=(A,u,v)=>{const a=clamp(u/st+60,0,n-1.001),b=clamp(v/st+60,0,n-1.001),i=a|0,j=b|0,f=a-i,g=b-j,s=f*f*(3-2*f),t=g*g*(3-2*g);return mix(mix(A[j*n+i],A[j*n+i+1],s),mix(A[(j+1)*n+i],A[(j+1)*n+i+1],s),t);};
export async function carrega(url){H=new Float32Array(await(await fetch(url)).arrayBuffer());HL=H;for(let k=0;k<3;k++){const B=new Float32Array(n*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){let s=0,w=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const x=i+a,y=j+b;if(x<0||y<0||x>=n||y>=n)continue;const q=a||b?1:2;s+=HL[y*n+x]*q;w+=q;}B[j*n+i]=s/w;}HL=B;}}
export const longe=(u,v)=>le(HL,u,v);
/* a estrada assenta no terreno alisado; perto da porta, no nível 0 */
export const viaY=u=>le(HL,u,via(u))*ss(-92,-150,u);
const banda=(k,u,v)=>{const D=DEG[k],s=k==='baixo'?-1:1;let a=null,b=null;for(let i=0;i<D.length;i++)if(s*v>=s*D[i]){a=D[i];b=D[i+1]??D[i]+s*18;}if(a===null){a=D[0]-s*18;b=D[0];}const m=(a+b)/2;return le(HL,u,m)+(v-m)*.012*s;};
export const solo=(u,v,cova=true)=>{let h=mix(le(H,u,v),le(HL,u,v),.72);if(!dentro(u,v))h=mix(lado(u)-.1,h,ss(2,40,dMuro(u,v)));
  h+=(Math.sin(u*.31+v*.17)+Math.sin(v*.23-u*.11))*.07;
  for(const k of['casa','baixo','oliva']){const q=dentroDe(k,u,v,6);if(q>0)h=mix(h,banda(k,u,v),q);}
  /* pátio plano, com talude curto */const P=PATIO,dx=Math.max(P.u0-u,0,u-P.u1),dv=Math.max(P.v0-v,0,v-P.v1);h=mix(P.y,h,ss(0,7,Math.hypot(dx,dv)));
  /* monte da adega por cima da abóbada */{const A=ADEGA,d=Math.hypot(Math.max(A.u0+2.2-u,0,u-A.u1)*1.0,Math.max(Math.abs(v-A.v)-A.b,0)*.62);h=Math.max(h,mix(P.y+2.55,P.y-3,ss(.6,10,d)));}
  {const T=TANQUE,d=Math.hypot(Math.max(Math.abs(u-T.u)-T.a/2,0),Math.max(Math.abs(v-T.v)-T.b/2,0));h=mix(1.5,h,ss(1,6,d));}
  /* estrada: aterro baixo com valeta */const d=Math.abs(v-via(u));if(u<-60){const y=viaY(u)-.05;h=mix(y,h,ss(4.4,11,d));h-=.28*Math.exp(-(((d-5.4)/.8)**2))*ss(-84,-100,u);}
  return h;};
const TR=TRILHAS;
export const buraco=(u,v,m=0)=>{const A=ADEGA;return u>A.u0-A.rampa+m&&u<A.u1-m&&Math.abs(v-A.v)<(u<A.u0?1.5:A.b)-m;};
/* onde o pé pisa */
export const piso=(u,v)=>{const A=ADEGA;if(buraco(u,v)){const y=PATIO.y;return u<A.u0?y-A.f*clamp(Math.ceil((u-A.u0+A.rampa)/.5)*.5/A.rampa,0,1):y-A.f;}if(Math.abs(v-via(u))<3.75&&u<-58)return viaY(u)+.06;return solo(u,v);};
export const rampaY=u=>PATIO.y-ADEGA.f*clamp((u-ADEGA.u0+ADEGA.rampa)/ADEGA.rampa,0,1);
