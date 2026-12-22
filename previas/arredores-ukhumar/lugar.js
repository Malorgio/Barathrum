/* Ukhumar, os arredores: alturas, dunas, canais, estradas e lotes. Fonte única: desenho e passo leem daqui.
   x leste, z sul, metros a partir do centro da cidade [4600, 2650]. Zonas, canais e lugares vêm de ../arredores-mapa/arredores.json; estradas, do mapa da ilha. */
const IL=window.ILHA_M,hy=Math.hypot,PI=Math.PI;export const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);},mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const A=(await(await fetch(new URL('../arredores-mapa/arredores.json',import.meta.url).href)).json()).find(c=>c.n==='Ukhumar'),[CX,CZ]=A.c;export const TA=await(await fetch(new URL('../ukhumar-babilonia/planta-atual.json',import.meta.url).href)).json();
export const dentro=(x,z,L)=>{let o=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const a=L[i],b=L[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])o=!o;}return o;};
export const ruido=(x,z)=>IL.noise(x,z),fbm=(x,z,n=3)=>IL.fbm(x,z,n);const crua=(x,z)=>IL.alt(CX+x,CZ+z);
const GX=-960,GZ=-860,N=152,G=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){let s=0,n=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const k=(2-Math.abs(a))*(2-Math.abs(b));s+=crua(GX+i*12+a*24,GZ+j*12+b*24)*k;n+=k;}G[j*N+i]=s/n;}
const g12=(i,j)=>G[clamp(j,0,N-1)*N+clamp(i,0,N-1)],cub=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
export const base=(x,z)=>{if(x<GX+20||x>GX+1780||z<GZ+20||z>GZ+1780)return crua(x,z);const a=(x-GX)/12,b=(z-GZ)/12,i=a|0,j=b|0,f=a-i,g=b-j,q=k=>cub(g12(i-1,j+k),g12(i,j+k),g12(i+1,j+k),g12(i+2,j+k),f);return cub(q(-1),q(0),q(1),q(2),g);};
/* ---- campos, 1 m por ponto ---- */
export const X0=-700,Z0=-600,W=1480,H=1280;const campo=v=>new Float32Array(W*H).fill(v),DT=campo(99),DC=campo(99),YC=campo(0),DS=campo(99),YS=campo(0);
const risca=(a,b,R,f)=>{const ux=b[0]-a[0],uz=b[1]-a[1],l=ux*ux+uz*uz||1;for(let j=Math.max(0,Math.floor(Math.min(a[1],b[1])-R-Z0));j<=Math.min(H-1,Math.max(a[1],b[1])+R-Z0);j++)for(let i=Math.max(0,Math.floor(Math.min(a[0],b[0])-R-X0));i<=Math.min(W-1,Math.max(a[0],b[0])+R-X0);i++){const x=X0+i,z=Z0+j,t=clamp(((x-a[0])*ux+(z-a[1])*uz)/l,0,1);f(j*W+i,hy(x-a[0]-ux*t,z-a[1]-uz*t),t);}};
const ler=(F,x,z)=>{const a=clamp(x-X0,0,W-1.01),b=clamp(z-Z0,0,H-1.01),i=a|0,j=b|0,f=a-i,g=b-j,k=j*W+i;return mix(mix(F[k],F[k+1],f),mix(F[k+W],F[k+W+1],f),g);};
const suave=(L,n=8)=>{const o=[];for(let i=0;i<L.length-1;i++){const a=L[Math.max(0,i-1)],b=L[i],c=L[i+1],d=L[Math.min(L.length-1,i+2)];for(let k=0;k<n;k++)o.push([0,1].map(e=>cub(a[e],b[e],c[e],d[e],k/n)));}o.push(L[L.length-1]);return o;};
/* canal vivo: desce de 60 m até o muro. canal seco: segue o chão, sempre descendo para a ruína */
export const CANAL=suave(A.canal[0],14).map(([x,z],i,L)=>({x,z,y:mix(60.4,56.2,i/(L.length-1))}));export const SECO=suave([[158,-62],...A.canal[1].slice(1)],14).map(([x,z])=>({x,z,y:0}));{let m=1e9;for(const p of SECO)p.y=m=Math.min(m,base(p.x,p.z)-2.4);}
for(const[C,D,Y]of[[CANAL,DC,YC],[SECO,DS,YS]])for(let i=1;i<C.length;i++){const a=C[i-1],b=C[i];risca([a.x,a.z],[b.x,b.z],46,(k,d,t)=>{if(d<D[k]){D[k]=d;Y[k]=mix(a.y,b.y,t);}});}
export const doCanal=(x,z)=>[ler(DC,x,z),ler(YC,x,z)],doSeco=(x,z)=>[ler(DS,x,z),ler(YS,x,z)];
/* a muralha: a mesma volta ovalada do mapa */
export const MUR={cx:0,cz:2,a:141,b:117,h:8.4},muro=(x,z)=>hy((x-MUR.cx)/MUR.a,(z-MUR.cz)/MUR.b);
export const VIAS=[];for(const r of[...IL.E,...IL.T]){let t=[];const fim=()=>{if(t.length>1)VIAS.push({l:2.6,p:suave(t,4)});t=[];};for(const q of r.p.map(a=>[a[0]-CX,a[1]-CZ]))q[0]>X0-60&&q[0]<X0+W+60&&q[1]>Z0-60&&q[1]<Z0+H+60&&muro(...q)>1.02?t.push(q):fim();fim();}
for(const[l,...p]of[[1.6,[-146,22],[-190,120],[-236,210],[-236,268]],[1.4,[-236,210],[-300,200],[-352,184]],[1.5,[213,162],[250,140],[296,122],[340,60],[372,-10],[380,-30]],[1.3,[408,-52],[470,-110],[512,-136]],[1.3,[420,-30],[500,20],[552,58]],[1.2,[30,120],[50,220],[60,306]],[1.1,[60,350],[10,450],[-44,520]]])VIAS.push({l,p:suave(p,6)});
for(const v of VIAS)for(let i=1;i<v.p.length;i++)risca(v.p[i-1],v.p[i],9,(k,d)=>{DT[k]=Math.min(DT[k],d-v.l);});export const trilha=(x,z)=>ler(DT,x,z);
const zona=t=>A.zonas.find(z=>z[0]===t)[1],raio=(x,z,Z,m)=>{let d=1e9;for(let i=0;i<Z.length;i++){const a=Z[i],b=Z[(i+1)%Z.length],ux=b[0]-a[0],uz=b[1]-a[1],t=clamp(((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz),0,1);d=Math.min(d,hy(x-a[0]-ux*t,z-a[1]-uz*t));}return ss(-m,m,dentro(x,z,Z)?d:-d);};
export const Z_={ruina:zona('ruina'),duna:zona('duna'),horta:zona('horta'),tam:zona('tamareira')};export const na=(t,x,z,m=8)=>raio(x,z,Z_[t],m);
/* ---- lugares, com o chão que cada um pede: [x, z, meia largura, meio fundo, beira, altura] ---- */
export const LU={oasis:[-240,292],cova:[-396,180],fosso:[392,-40],templo:[520,-150],tumba:[560,70],relogio:[300,130],nomes:[60,330],jaula:[-545,84],caca:[-60,545],saque:[668,-180],osso:[190,-470],duna:[500,330]};
const EDI=[[...LU.templo,15,21,12],[...LU.tumba,9,9,10],[...LU.relogio,13,13,10],[...LU.nomes,28,20,22],[...LU.jaula,18,9,14],[...LU.caca,10,8,14],[...LU.saque,13,11,14],[...LU.osso,24,18,20],[-187,-293,13,28,20],[-392,133,15,8,12],[469,288.5,5,5,11]];
/* duna: sobe devagar de quem vem do vento, cai de repente do outro lado */
const onda=(x,z,C,v)=>{const s=x*.95+z*.31+C*1.1*fbm(x/C*.34+v,z/C*.34,3)+C*.22*Math.sin(z/C*1.3),p=((s/C)%1+1)%1;return p<.76?Math.pow(p/.76,1.6):Math.pow(1-(p-.76)/.24,1.15);};
const areia=(x,z)=>{const c=ss(1.06,1.75,muro(x,z)),d=na('duna',x,z,55),r=na('ruina',x,z,30),l=.25+.75*ss(2,26,trilha(x,z)),v=ss(.25,.7,fbm(x*.0045+7,z*.0045,3));let h=onda(x,z,78,2)*(1.6+8.4*v)*c*l*(1-.62*r)*(1-d);h+=d*(onda(x,z,96,5)*(8+5*fbm(x*.01,z*.01,2))+onda(x,z,31,1)*.8)*(.3+.7*l);return h+.5*(fbm(x*.03,z*.03,3)-.5)*c;};
const suja=(x,z)=>base(x,z)+areia(x,z);for(const e of EDI)e[5]=base(e[0],e[1])+.6;const YM=base(0,2),YO=base(...LU.oasis)-.4,YF=base(...LU.fosso),YP=base(...LU.cova);export const NIVEL={oasis:YO-1.1,fosso:YF-4.4,cidade:YM};
export const FO={x:LU.fosso[0],z:LU.fosso[1],w:25,d:7.5};
export const alt=(x,z)=>{let h=suja(x,z);const m=muro(x,z);if(m<1.5)h=mix(YM,h,ss(1.03,1.5,m));for(const[a,b,w,d,q,y]of EDI)if(Math.abs(x-a)<w+q&&Math.abs(z-b)<d+q)h=mix(y,h,ss(0,q,hy(Math.max(Math.abs(x-a)-w,0),Math.max(Math.abs(z-b)-d,0))));
 if(x<X0+2||x>X0+W-3||z<Z0+2||z>Z0+H-3)return h;{const o=hy(x-LU.oasis[0],(z-LU.oasis[1])*1.12);if(o<78)h=mix(YO+.9*ss(10,34,o)*(.6+.4*fbm(x*.06,z*.06,2)),h,ss(34,78,o));if(o<17)h=mix(YO-2.1,h,ss(4.5,14.5,o+2*ruido(x*.2,z*.2)));}
 {/* horta: patamar regado */const g=na('horta',x,z,5);if(g>0)h=mix(h,YM-.6,g);}
 {/* cova: degraus de quem cava */const o=hy(x-LU.cova[0],(z-LU.cova[1])*1.25)+5*(ruido(x*.07,z*.07)-.5);if(o<58){h=mix(YP+1.6*ss(58,46,o),h,ss(44,58,o));const k=(44-o)/7.2;if(k>0){const i=Math.floor(k),f=k-i;h=YP+1.6-Math.min(5,i+ss(0,.26,f))*2.15;}}}
 {const[d,y]=doCanal(x,z);if(d<44){h=mix(y+1.25,h,ss(6,44,d));h=mix(y-1.3,h,ss(2.3,3.3,d));}}
 {const[d,y]=doSeco(x,z);if(d<9){const a=.7*fbm(x*.09,z*.09,2);h=mix(y+a,Math.max(h,y+2.1),ss(1.55,2.0,d));}}
 {const q=Math.max(Math.abs(x-FO.x)-FO.w,0),r=Math.max(Math.abs(z-FO.z)-FO.d,0);const ra=ss(FO.x-FO.w-19,FO.x-FO.w,x);if(Math.abs(z-FO.z)<3.2&&x<FO.x-FO.w&&x>FO.x-FO.w-20)h=mix(h,NIVEL.fosso,ra);else if(q<9&&r<9)h=mix(NIVEL.fosso+.35*fbm(x*.2,z*.2,2)*ss(3,7,Math.abs(z-FO.z)),h,ss(.2,1.2+4.5*fbm(x*.08,z*.08,2),hy(q,r)));}
 const t=trilha(x,z);if(t<1)h-=.10*ss(1,-.5,t);return h;};
/* máscara: trilha, terra regada, viço, pigmento */
export const mascara=()=>{const D=new Uint8Array(W*H*4);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i,x=X0+i,z=Z0+j,o=hy(x-LU.oasis[0],z-LU.oasis[1]);D[k*4]=255*Math.max(ss(1.8,-1.6,DT[k]),ss(1.08,1.0,muro(x,z)),ss(12,2,Math.max(Math.abs(x-FO.x)-FO.w,Math.abs(z-FO.z)-FO.d))*.8);D[k*4+1]=255*(x>-215&&x<-120&&z>-85&&z<65?na('horta',x,z,2.5):0);D[k*4+2]=255*Math.max(ss(40,14,o),ss(8,3.2,DC[k])*.9);D[k*4+3]=255*ss(60,44,hy(x-LU.cova[0],(z-LU.cova[1])*1.25));}return D;};
export const YCOVA=YP+1.6;
