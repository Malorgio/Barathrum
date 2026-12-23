/* Ferrugal, os arredores: alturas, rio, estradas e lotes. Fonte única: desenho e passo leem daqui.
   Eixos da cidade nova: x = v (direita de quem sobe), z = −u (encosta abaixo), metros; 0 de altura é a praça de baixo.
   A ficha (../arredores-mapa/arredores.json) está em leste/sul: gira() traz para cá. A encosta é a medida no jogo (../ferrugal/longe-ilha.json). */
import * as Q from '../ferrugal/relevo.js';export {Q};
const hy=Math.hypot;export const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);},mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const pega=async n=>(await fetch(new URL(n,import.meta.url).href)).json();const[AR,A1,A2]=await Promise.all([pega('../arredores-mapa/arredores.json'),pega('../ferrugal/atual-ilha.json'),pega('../ferrugal/longe-ilha.json')]);Q.carrega(A1,A2);
export const A=AR.find(c=>c.n==='Ferrugal');const co=-A1.UZ,se=-A1.UX;export const gira=([x,z])=>[x*co-z*se,x*se+z*co];
export const dentro=(x,z,L)=>{let o=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const a=L[i],b=L[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])o=!o;}return o;};
export const fbm=(x,z,n=3,s=0)=>Q.fb(x,z,n,s);
/* encosta alisada em malha de 12 m: a medida do jogo tem passo de 25 m e faria facetas */
const GX=-1000,GZ=-820,N=170,G=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){let s=0,n=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const k=(2-Math.abs(a))*(2-Math.abs(b));s+=Q.encosta(-(GZ+j*12+b*9),GX+i*12+a*9)*k;n+=k;}G[j*N+i]=s/n;}
const g12=(i,j)=>G[clamp(j,0,N-1)*N+clamp(i,0,N-1)],cub=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
export const base=(x,z)=>{const a=clamp((x-GX)/12,1,N-3),b=clamp((z-GZ)/12,1,N-3),i=a|0,j=b|0,f=a-i,g=b-j,q=k=>cub(g12(i-1,j+k),g12(i,j+k),g12(i+1,j+k),g12(i+2,j+k),f);return cub(q(-1),q(0),q(1),q(2),g);};
export const inc=(x,z)=>hy(base(x+5,z)-base(x-5,z),base(x,z+5)-base(x,z-5))/10;
/* paredão em bancadas onde a encosta aperta */
const bruta=(x,z)=>{const h=base(x,z),i=ss(.45,1.0,inc(x,z)),e=13+9*fbm(x*.006,z*.006,2,21),g=h/e+fbm(x*.009,z*.009,4,6)*4.4+(x*.4-z)*.004,k=Math.floor(g),f=g-k,r=(k+ss(.30,.72,f)*.85+f*.15-g)*e,cr=1-Math.abs(fbm(x*.021+5,z*.021,4,14)*2-1);return h+r*.55*i*ss(.36,.62,fbm(x*.017,z*.017,2,25))+(Math.pow(cr,1.6)-.5)*15*i+(fbm(x*.045,z*.045,4,2)-.5)*(1.0+7*i)+(fbm(x*.21,z*.21,3,9)-.5)*(.22+1.5*i);};
/* ---- campos, 1 m por ponto ---- */
export const X0=-440,Z0=-400,W=820,H=1080;const campo=v=>new Float32Array(W*H).fill(v),DT=campo(99),DP=campo(99),YP=campo(0),DR=campo(99),YR=campo(0);
const risca=(a,b,R,f)=>{const ux=b[0]-a[0],uz=b[1]-a[1],l=ux*ux+uz*uz||1;for(let j=Math.max(0,Math.floor(Math.min(a[1],b[1])-R-Z0));j<=Math.min(H-1,Math.max(a[1],b[1])+R-Z0);j++)for(let i=Math.max(0,Math.floor(Math.min(a[0],b[0])-R-X0));i<=Math.min(W-1,Math.max(a[0],b[0])+R-X0);i++){const x=X0+i,z=Z0+j,t=clamp(((x-a[0])*ux+(z-a[1])*uz)/l,0,1);f(j*W+i,hy(x-a[0]-ux*t,z-a[1]-uz*t),t);}};
const ler=(F,x,z)=>{const a=clamp(x-X0,0,W-1.01),b=clamp(z-Z0,0,H-1.01),i=a|0,j=b|0,f=a-i,g=b-j,k=j*W+i;return mix(mix(F[k],F[k+1],f),mix(F[k+W],F[k+W+1],f),g);};
const suave=(L,n=8)=>{const o=[];for(let i=0;i<L.length-1;i++){const a=L[Math.max(0,i-1)],b=L[i],c=L[i+1],d=L[Math.min(L.length-1,i+2)];for(let k=0;k<n;k++)o.push([0,1].map(e=>cub(a[e],b[e],c[e],d[e],k/n)));}o.push(L[L.length-1]);return o;};
/* rio do degelo: desce da Bigorna em saltos e corta o fundo do vale. Nunca sobe. */
export const RIO=suave(A.agua[0].map(gira),16).map(([x,z])=>{const k=ss(60,-40,z);return{x:x+k*((fbm(z*.011,3,3,31)-.5)*95+13*Math.sin(z*.075)),z,y:0};});{let m=1e9;for(const p of RIO)p.y=m=Math.min(m-.02,base(p.x,p.z)-1.9);/* salto: patamar e queda */for(const p of RIO)if(p.z<20){const e=6.5,g=p.y/e,k=Math.floor(g),f=g-k;p.y=(k+ss(.62,.98,f)*.94+f*.06)*e;}}
for(let i=1;i<RIO.length;i++){const a=RIO[i-1],b=RIO[i];risca([a.x,a.z],[b.x,b.z],40,(k,d,t)=>{if(d<DR[k]){DR[k]=d;YR[k]=mix(a.y,b.y,t);}});}
export const doRio=(x,z)=>[ler(DR,x,z),ler(YR,x,z)];
/* a ponte atravessa o rio de frente: centro, rumo da travessia, meia extensão, altura do tabuleiro */
export const PON=(()=>{let i=1,m=1e9;RIO.forEach((p,k)=>{const d=hy(p.x+98,p.z-233);if(k>1&&d<m){m=d;i=k;}});const a=RIO[i-1],b=RIO[i+1],l=hy(b.x-a.x,b.z-a.z);return{x:RIO[i].x,z:RIO[i].z,y:RIO[i].y,dx:(b.z-a.z)/l,dz:-(b.x-a.x)/l,l:12.5,w:2.3};})();const pe=s=>[PON.x+PON.dx*s,PON.z+PON.dz*s];
export const naPonte=(x,z)=>{const a=(x-PON.x)*PON.dx+(z-PON.z)*PON.dz,b=-(x-PON.x)*PON.dz+(z-PON.z)*PON.dx;return Math.abs(a)<PON.l&&Math.abs(b)<PON.w?PON.y+2.1+1.35*(1-(a/PON.l)**2):null;};
/* ---- estradas e trilhas: a principal é a do jogo até 217 m e segue para o passo ---- */
const EST=A1.estrada.map(([u,v])=>[v,-u]).filter(p=>p[1]>30).sort((a,b)=>a[1]-b[1]).filter((_,i)=>i%4===0);
export const VIAS=[{l:2.6,p:[...EST,...suave([[43,221],[47,262],[54,320],[66,368],[74,410],[82,462],[98,520],[112,590],[118,660],[114,740],[112,800]],6)]}];
for(const[l,...p]of[[1.7,[74,410],[118,402],[190,418],[262,452],[330,500],[375,540]],
 [1.6,[46,252],[20,262],[-30,256],[-66,238],pe(20),pe(12)],[1.6,pe(-12),pe(-20),[-132,226],[-150,240],[-166,268],[-176,284]],
 [1.2,[-130,222],[-158,196],[-206,180],[-256,140],[-296,86],[-340,40]],[1.2,[-158,196],[-190,150],[-196,96],[-190,40],[-186,8]],[1.1,[-34,28],[-70,40],[-118,26],[-152,14],[-184,6]],
 [1.8,[38,206],[54,203],[70,201]],[1.5,[70,198],[104,206],[134,196],[164,206],[190,192],[208,190]],[1.1,[82,470],[100,488],[116,512],[124,532]],[1.0,[26,150],[30,134],[29,124]],
 [1.0,[104,206],[96,150],[104,96],[112,44],[150,6],[108,-26],[158,-58],[104,-88],[150,-118],[118,-150]],[.9,[118,-150],[160,-176],[118,-204],[172,-232],[126,-262],[176,-290],[166,-318]],
 [.9,[-186,-6],[-206,-34],[-240,-60],[-196,-92],[-246,-124],[-200,-156],[-240,-184],[-208,-206]]])VIAS.push({l,p:suave(p,8)});
for(const v of VIAS){const n=v.p.length;let y=v.p.map(p=>{let h=base(p[0],p[1]);return h;});for(let r=0;r<(v.l>2?3:9);r++)y=y.map((a,i)=>i&&i<n-1?(y[i-1]+a*2+y[i+1])/4:a);v.y=y;for(let i=1;i<n;i++)risca(v.p[i-1],v.p[i],19,(k,d,t)=>{const q=d-v.l;if(q<DT[k])DT[k]=q;if(q<DP[k]){DP[k]=q;YP[k]=mix(y[i-1],y[i],t);}});}
export const trilha=(x,z)=>ler(DT,x,z);
const Z_=Object.fromEntries(A.zonas.map(([n,p])=>[n,p.map(gira)]));const raio=(x,z,Z,m)=>{let d=1e9;for(let i=0;i<Z.length;i++){const a=Z[i],b=Z[(i+1)%Z.length],ux=b[0]-a[0],uz=b[1]-a[1],t=clamp(((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz),0,1);d=Math.min(d,hy(x-a[0]-ux*t,z-a[1]-uz*t));}return ss(-m,m,dentro(x,z,Z)?d:-d);};
export const na=(t,x,z,m=10)=>raio(x,z,Z_[t],m);
/* ---- lugares da ficha, assentados na encosta de verdade ---- */
export const LU={taverna:[14,223],ferraria:[30,293],jaula:[29,116],ponte:[PON.x,PON.z],torre:[127,543],caca:[-346,28],carvao:[70,201],forno:[-184,292],lenha:[214,186],escoria:[-190,0],forca:[60,411],tumulos:[112,-156],urso:[-206,-216],turno:[166,-324]};
/* [x, z, meia largura, meio fundo, beira] */
const EDI=[[17,223,23,27,12],[27,293,17,16,10],[...LU.jaula,6,6,7],[...LU.torre,10,10,12],[-344,30,15,12,16],[76,200,19,15,12],[-186,292,25,17,18],[214,186,18,18,18],[-199,1,20,22,13],[60,411,6,6,8],[110,-157,15,10,14],[-206,-214,9,9,12],[165,-322,9,9,12]].map(e=>[...e,base(e[0],e[1])+.1]);
/* bocas de caverna: de costas para o ponto mais alto a vinte metros, com um outeiro por trás da rocha */
export const costas=(x,z)=>{let g=0,m=-1e9;for(let k=0;k<48;k++){const a=k/48*2*Math.PI,h=base(x-Math.sin(a)*22,z-Math.cos(a)*22)+.5*base(x-Math.sin(a)*14,z-Math.cos(a)*14);if(h>m){m=h;g=a;}}return g;};
const BOCAS=[LU.urso,LU.turno].map(([x,z])=>{const g=costas(x,z);return[x,z,Math.sin(g),Math.cos(g)];});
export const pad=(x,z)=>EDI.find(e=>Math.abs(x-e[0])<e[2]&&Math.abs(z-e[1])<e[3]);
/* a cidade tem a própria rocha entre u −38…134 e v ±84: aqui o chão mergulha por baixo dela */
const CID=(x,z)=>Math.max(Math.abs(x)-84,z-38,-134-z);
export const alt=(x,z)=>{const c=CID(x,z);let h;if(c<46){const r=Q.rocha(-z,x)-.7;h=c<=0?r-6*ss(0,7,-c):mix(r,bruta(x,z),ss(0,46,c));}else h=bruta(x,z);
 if(x<X0+2||x>X0+W-3||z<Z0+2||z>Z0+H-3)return h;
 for(const[a,b,w,d,q,y]of EDI)if(Math.abs(x-a)<w+q&&Math.abs(z-b)<d+q)h=mix(y+.12*(fbm(x*.13,z*.13,2,4)-.5),h,ss(0,q,hy(Math.max(Math.abs(x-a)-w,0),Math.max(Math.abs(z-b)-d,0))));
 if(c>0){const d=ler(DP,x,z);if(d<17&&!pad(x,z)){const y=ler(YP,x,z),e=clamp(3+Math.abs(h-y)*1.05,4,16);h=mix(y,h,ss(0,e,d));}}
 {const[d,y]=doRio(x,z);if(d<34){const m=1.2*fbm(x*.1,z*.1,2,3),al=Math.max(0,h-y);h=mix(y+Math.min(al,.7+m),h,ss(4.4,9+Math.min(15,al*1.1),d));h=mix(y-1.1+.5*m,h,ss(2.5,5.8,d+m-.6));}}
 for(const[a,b,s,c]of BOCAS){const dx=x-a,dz=z-b;if(Math.abs(dx)>36||Math.abs(dz)>36)continue;const p=Math.abs(dx*c-dz*s),f=-(dx*s+dz*c);if(f>4)h+=(8.5*ss(mix(9,12.5,ss(4,2.4,p)),19,f)*ss(18,7,p)+3.6*ss(3.2,8,p)*ss(20,10,p)*ss(5,10,f)*ss(20,13,f))*ss(35,22,f)*(.75+.5*fbm(x*.16,z*.16,3,21));}
 /* cabeceiras: a margem desce até a altura do tabuleiro */{const u=Math.abs((x-PON.x)*PON.dx+(z-PON.z)*PON.dz),q=Math.abs(-(x-PON.x)*PON.dz+(z-PON.z)*PON.dx);if(u>9&&u<30&&q<16)h=mix(h,PON.y+2.06,ss(30,14,u)*ss(9.5,12.6,u)*ss(16,3.4,q));}
 const t=trilha(x,z);if(t<1)h-=.10*ss(1,-.5,t);return h;};
/* máscara: lama batida, carvão, escória, agulha de pinheiro */
const mx=(...a)=>Math.max(...a);export const mascara=()=>{const D=new Uint8Array(W*H*4),pt=(x,z,[a,b],r,s=.5)=>ss(r,r*s,hy(x-a,z-b));for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i,x=X0+i,z=Z0+j;
 D[k*4]=255*mx(ss(3.4,-2.2,DT[k]),pt(x,z,[29,223],17),pt(x,z,[46,294],15),pt(x,z,[62,200],18),pt(x,z,LU.lenha,20)*.75,pt(x,z,LU.jaula,8)*.7,pt(x,z,LU.forca,9)*.7,pt(x,z,LU.torre,14)*.6,pt(x,z,LU.caca,17)*.7);
 D[k*4+1]=255*mx(pt(x,z,LU.forno,34,.45),pt(x,z,LU.carvao,21,.4),pt(x,z,[24,287],12)*.7);D[k*4+2]=255*mx(na('escoria',x,z,14)*.55,pt(x,z,LU.escoria,40,.4),pt(x,z,[88,193],9));D[k*4+3]=255*clamp(mata(x,z)*1.2,0,1);}return D;};
/* mata: 0 a 1. Sobe a encosta até a linha da neve e rareia no fundo do vale */
export const mata=(x,z)=>{const h=base(x,z),f=fbm(x*.011+3,z*.011+8,3,12),v=ss(11,30,h)*ss(215,165,h);let m=ss(.40,.55,f+.16*v-.08*(1-v)-.12*ss(110,50,CID(x,z)))*mix(.5,1,v);m=mx(m,na('pinho',x,z,25)*.95);m*=1-na('toco',x,z,12);m*=1-na('escoria',x,z,12);return m*ss(1.45,.95,inc(x,z));};
