/* Aldermere, os arredores: alturas, rio, estradas e lotes. Fonte única: desenho e passo leem daqui.
   x leste, z sul, metros da ilha; a praça da vila é [0,0]. Lotes, rio e lugares vêm de ../arredores-mapa/arredores.json; estradas, do mapa da ilha. */
import {faz} from '../vila-nevoeiro/planta.js';
const aqui=u=>new URL(u,import.meta.url).href,le=async u=>(await fetch(aqui(u))).json(),IL=window.ILHA_M,hy=Math.hypot;
export const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);},mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const A=(await le('../arredores-mapa/arredores.json')).find(c=>c.n==='Aldermere'),P=faz(await le('../vila-nevoeiro/vila-atual.json'));
export const dentro=(x,z,L)=>{let o=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const a=L[i],b=L[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])o=!o;}return o;};
export const ruido=(x,z)=>IL.noise(x,z),fbm=(x,z,n=3)=>IL.fbm(x,z,n);
/* chão da ilha alisado, em malha de 12 m */
const GX=-780,GZ=-560,N=132,G=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){let s=0,n=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const k=(2-Math.abs(a))*(2-Math.abs(b));s+=IL.alt(GX+i*12+a*22,GZ+j*12+b*22)*k;n+=k;}G[j*N+i]=s/n;}
const g12=(i,j)=>G[clamp(j,0,N-1)*N+clamp(i,0,N-1)],cub=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
export const base=(x,z)=>{if(x<GX+20||x>GX+1540||z<GZ+20||z>GZ+1540)return IL.alt(x,z);const a=(x-GX)/12,b=(z-GZ)/12,i=a|0,j=b|0,f=a-i,g=b-j,q=k=>cub(g12(i-1,j+k),g12(i,j+k),g12(i+1,j+k),g12(i+2,j+k),f);return cub(q(-1),q(0),q(1),q(2),g);};
/* ---- campos de distância, 1 m por ponto ---- */
export const X0=-520,Z0=-240,W=1040,H=860;
const campo=v=>new Float32Array(W*H).fill(v),DR=campo(99),YR=campo(0),DT=campo(99),DL=campo(-99),TL=new Uint8Array(W*H);
const risca=(a,b,R,f)=>{const ux=b[0]-a[0],uz=b[1]-a[1],l=ux*ux+uz*uz||1;for(let j=Math.max(0,Math.floor(Math.min(a[1],b[1])-R-Z0));j<=Math.min(H-1,Math.max(a[1],b[1])+R-Z0);j++)for(let i=Math.max(0,Math.floor(Math.min(a[0],b[0])-R-X0));i<=Math.min(W-1,Math.max(a[0],b[0])+R-X0);i++){const x=X0+i,z=Z0+j,t=clamp(((x-a[0])*ux+(z-a[1])*uz)/l,0,1);f(j*W+i,hy(x-a[0]-ux*t,z-a[1]-uz*t),t);}};
const ler=(F,x,z)=>{const a=clamp(x-X0,0,W-1.01),b=clamp(z-Z0,0,H-1.01),i=a|0,j=b|0,f=a-i,g=b-j,k=j*W+i;return mix(mix(F[k],F[k+1],f),mix(F[k+W],F[k+W+1],f),g);};
const suave=(L,n=8)=>{const o=[];for(let i=0;i<L.length-1;i++){const a=L[Math.max(0,i-1)],b=L[i],c=L[i+1],d=L[Math.min(L.length-1,i+2)];for(let k=0;k<n;k++)o.push([0,1].map(e=>cub(a[e],b[e],c[e],d[e],k/n)));}o.push(L[L.length-1]);return o;};
export const RIO=suave(A.agua[0],16).map(([x,z],i)=>({x,z:z+Math.sin(i*.33)*1.1,y:0}));{let m=1e9;for(const p of RIO){m=Math.min(base(p.x,p.z)-.9,m+.004);p.y=m;}for(let i=RIO.length-2;i>=0;i--)RIO[i].y=Math.max(RIO[i].y,RIO[i+1].y);}
for(let i=1;i<RIO.length;i++){const a=RIO[i-1],b=RIO[i];risca([a.x,a.z],[b.x,b.z],60,(k,d,t)=>{if(d<DR[k]){DR[k]=d;YR[k]=mix(a.y,b.y,t);}});}
export const MOINHO={x:92,z:109.6,w:9.6,d:7.6,rz:115.6,r:2.9};
export const doRio=(x,z)=>[ler(DR,x,z)-3.2*ss(13,5,Math.abs(x-MOINHO.x))*ss(125,119,z),ler(YR,x,z)];
/* ---- estradas e caminhos ---- */
export const VIAS=[];const cabe=q=>q[0]>-560&&q[0]<560&&q[1]>-280&&q[1]<660,longeVila=q=>hy(q[0],q[1]+6)>50;
for(const r of[...IL.E,...IL.T]){let t=[];const fim=()=>{if(t.length>1)VIAS.push({l:2.1,p:suave(t,4)});t=[];};for(const q of r.p)cabe(q)&&longeVila(q)?t.push(q):fim();fim();}
const sul=VIAS.map(v=>v.p).flat().filter(q=>q[1]>140&&q[0]<10).sort((a,b)=>hy(a[0]+14,a[1]-140)-hy(b[0]+14,b[1]-140))[0]||[-20,200];
for(const[l,...p]of[[1.9,[6,56],[-6,82],[-14,102],[-14,140],[-15,152],sul],[1.3,[24,58],[56,84],[82,99],[92,101]],[1.2,[-15,146],[-36,153],[-58,155],[-84,156]],[.8,[-84,156],[-124,158],[-158,150]],[1.1,[-70,8],[-130,-4],[-200,-22],[-262,-40]],[.8,[-262,-40],[-238,-92],[-214,-122]],[1,[30,-26],[36,-46],[41,-60]],[.9,[110,44],[190,24],[270,-14],[346,-42]],[1,[150,72],[196,78],[240,106]],[.9,[-52,48],[-76,44],[-86,48]],[.9,[-36,372],[-90,378],[-160,372]]])VIAS.push({l,p:suave(p,6)});
for(const v of VIAS)for(let i=1;i<v.p.length;i++)risca(v.p[i-1],v.p[i],9,(k,d)=>{DT[k]=Math.min(DT[k],d-v.l);});
for(const r of P.RUAS)for(let i=2;i<r.p.length;i+=2)risca([r.p[i-2].x,r.p[i-2].z],[r.p[i].x,r.p[i].z],6,(k,d)=>{DT[k]=Math.min(DT[k],d-r.p[i].w/2);});
export const trilha=(x,z)=>ler(DT,x,z);
/* ---- lotes: distância para dentro (positiva) e tipo ---- */
export const TIPO={trigo:1,cevada:2,pasto:3,pomar:4,horta:5};
for(const[t,L]of A.zonas){const M=new Float32Array(W*H).fill(12);L.forEach((a,i)=>risca(a,L[(i+1)%L.length],12,(k,d)=>{if(d<M[k])M[k]=d;}));for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i;if(dentro(X0+i,Z0+j,L)){DL[k]=M[k];TL[k]=TIPO[t];}else if(-M[k]>DL[k])DL[k]=-M[k];}}
export const lote=(x,z)=>{const i=Math.round(x-X0),j=Math.round(z-Z0);return i<0||j<0||i>=W||j>=H?0:TL[j*W+i];},borda=(x,z)=>ler(DL,x,z);
/* a parte já ceifada do trigal: restolho, medas e gente */
export const ceifa=(x,z)=>{const a=x-(z-200)*.10;return ss(20,21.5,a)*ss(70,68.5,a)*ss(192,195,z)*ss(330,326,z);};
/* espiga em pé: 0 a 1, com leira de capim entre famílias */
export const seara=(x,z,liso)=>{const t=lote(x,z);if(t!==1&&t!==2)return 0;const u=t===2?z*.96+x*.06:x*.98-z*.16,l=Math.abs(((u%27)+27)%27-13.5);return ss(.2,1.6,borda(x,z))*(liso?1:ss(.7,1.4,l))*(1-(t===1?ceifa(x,z):0))*ss(.4,1.5,trilha(x,z))*ss(12.5,14.5,doRio(x,z)[0]);};
/* ---- a altura do chão ---- */
const EDI=[[MOINHO.x,MOINHO.z-3.4,6.5,5.2,6,0],[-66,146,11,6,6,0],[-47,153,4,4,5,0],[42,-72,9,9,6,0]];for(const e of EDI)e[5]=base(e[0],e[1]);EDI[0][5]=doRio(92,122)[1]+1.55;
const chao0=(x,z)=>{const v=1-ss(.70,1,Math.max(Math.abs(x)/88,Math.abs(z+10)/86));let h=base(x,z)+.16*Math.sin(x*.13)*Math.cos(z*.11)+.35*(fbm(x*.03+4,z*.03,3)-.5);if(v>0)h=mix(h,P.chao(x,z),v);return h;};
for(const e of EDI.slice(1))e[5]=chao0(e[0],e[1]);
export const alt=(x,z)=>{let h=chao0(x,z);if(x<X0+2||x>X0+W-3||z<Z0+2||z>Z0+H-3)return h;for(const[a,b,w,d,m,y]of EDI)h=mix(y,h,ss(0,m,hy(Math.max(Math.abs(x-a)-w,0),Math.max(Math.abs(z-b)-d,0))));
  const[d,y]=doRio(x,z);if(d<26){const l=d+1.6*(ruido(x*.16,z*.16)-.5);h=mix(y-1.35,Math.max(h,y+.35),ss(4.2,15.5,l));}
  const t=trilha(x,z);if(t<1.2)h-=.09*ss(1.2,-.4,t);return h;};
/* o pé: a ponte velha passa por cima da água */
export const PONTE={x:-14,z0:101,z1:141,l:2.1,vaos:[112.6,121,129.4],w:6.4,y:doRio(-14,121)[1]};
export const tabuleiro=z=>{const p=PONTE,m=121,k=clamp((z-p.z0)/(p.z1-p.z0),0,1),a=alt(p.x,p.z0),b=alt(p.x,p.z1);return Math.max(mix(a,b,k),p.y+4.35-Math.pow(Math.abs(z-m)/20,2)*3.4);};
export const piso=(x,z)=>Math.abs(x-PONTE.x)<PONTE.l&&z>PONTE.z0&&z<PONTE.z1?tabuleiro(z)+.05:alt(x,z);
/* máscara do chão para a placa: trilha, lavoura, margem, viço */
export const mascara=()=>{const D=new Uint8Array(W*H*4);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i,x=X0+i,z=Z0+j,t=TL[k],d=DR[k];D[k*4]=255*ss(1.6,-1.6,DT[k]);D[k*4+1]=255*(t===1||t===2?ss(-.6,1.4,DL[k]):t===5?ss(-.5,.8,DL[k])*.8:0);D[k*4+2]=255*ss(13.5,7.5,d);D[k*4+3]=255*clamp(.35+.5*ss(40,12,d)+(t===3||t===4?.25:0)-(t===1||t===2?.35:0),0,1);}return D;};
