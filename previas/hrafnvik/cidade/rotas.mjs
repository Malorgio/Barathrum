/* Caminhos da gente, calculados uma vez pela mesma colisão do jogador. Uso: node rotas.mjs pasta-dados saida.json [confere] */
import fs from'fs';import*as P from'../concept/planta.js';import*as M from'./medidas.js';import*as Q from'./colisao.js';import*as R from'./rotina.js';
const D=process.argv[2],f32=n=>{const b=fs.readFileSync(D+n);return new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength));};
P.usa(f32('perto.bin'),f32('longe.bin'));Q.usaChao(f32('chao.bin'));Q.monta();for(const c of M.CASAS)Q.porta(c,1);R.monta();
const pares=R.pares(),RA=.36;
if(process.argv[4]){const J=JSON.parse(fs.readFileSync(process.argv[3]));let ruim=0,m=0,falta=0;for(const k of pares){const r=J.r[k];if(!r){falta++;continue;}let e=0;for(let i=2;i<r.length;i+=2){const l=Math.hypot(r[i]-r[i-2],r[i+1]-r[i-1]),n=Math.ceil(l/.2);let a=[r[i-2],r[i-1]];for(let j=1;j<=n;j++){const b=[r[i-2]+(r[i]-r[i-2])*j/n,r[i-1]+(r[i+1]-r[i-1])*j/n],y=Q.piso(...b);if(Math.abs(y-Q.piso(...a))>.75||!Q.livre(b[0],b[1],y,.24))e++;a=b;}m+=l;}if(e){ruim++;if(ruim<6)console.log('ruim',k,e);}}
 console.log(ruim||falta?'FALHOU':'TUDO PASSOU','rotas',pares.length,'com batida',ruim,'sem caminho',falta,'gente',R.PES.length,'lugares',R.LUGAR.length,'metros',m|0);process.exit(ruim||falta?1:0);}
const X0=-130,Z0=-134,C=.4,W=960,H=480,N=W*H,liv=new Int8Array(N).fill(-1),Y=new Float32Array(N),px=i=>X0+(i%W+.5)*C,pz=i=>Z0+((i/W|0)+.5)*C,cel=(x,z)=>Math.floor((z-Z0)/C)*W+Math.floor((x-X0)/C);
const ok=i=>{if(liv[i]<0){const x=px(i),z=pz(i);Y[i]=Q.piso(x,z);liv[i]=Y[i]>-1&&!Q.vedado(x,z)&&Q.livre(x,z,Y[i],RA)?1:0;}return liv[i];};
const V=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],viz=new Int16Array(N).fill(-1);
const lig=i=>{if(viz[i]<0){let b=0;const a=i%W,z=i/W|0;V.forEach(([u,v],k)=>{const A=a+u,B=z+v;if(A<0||B<0||A>=W||B>=H)return;const j=B*W+A;if(ok(j)&&Math.abs(Y[j]-Y[i])<.6&&Q.pode(px(i),pz(i),px(j),pz(j),RA))b|=1<<k;});viz[i]=b;}return viz[i];};
/* célula ligada mais perto do lugar */
const porta=l=>{let b=-1,d=9;const c=cel(l.x,l.z);for(let u=-5;u<=5;u++)for(let v=-5;v<=5;v++){const j=c+v*W+u;if(!ok(j))continue;const e=Math.hypot(px(j)-l.x,pz(j)-l.z);if(e<d&&Q.livre((px(j)+l.x)/2,(pz(j)+l.z)/2,Y[j],.26)){d=e;b=j;}}return b;};
const por={};for(const k of pares){const[a,b]=k.split('-').map(Number);(por[a]??=[]).push(b);}
const custo=new Float32Array(N),de=new Int32Array(N),OUT={r:{}};let sem=0;
const reta=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(l/.2);if(l>7)return false;let p=a;for(let j=1;j<=n;j++){const q=[a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n],y=Q.piso(...q);if(!Q.livre(q[0],q[1],y,.32)||!Q.pode(p[0],p[1],q[0],q[1],.32))return false;p=q;}return true;};
const PT=+(process.env.PARTE||0),DE=+(process.env.DE||1);let ia=0;for(const a in por){if(ia++%DE!==PT)continue;const la=R.LUGAR[a],s=porta(la);if(s<0){console.log('lugar preso',a,JSON.stringify(la));sem+=por[a].length;continue;}
 custo.fill(1e9);custo[s]=0;de[s]=-1;const B=[[s]];/* baldes de .1 m */for(let k=0;k<B.length;k++){const L=B[k];if(!L)continue;for(let q=0;q<L.length;q++){const i=L[q];if((custo[i]*10|0)<k)continue;const b=lig(i);for(let v=0;v<8;v++)if(b>>v&1){const j=i+V[v][1]*W+V[v][0],e=custo[i]+C*(v>3?1.414:1)*(lig(j)===255?1:1.7)+Math.abs(Y[j]-Y[i])*.6;if(e<custo[j]-1e-4){custo[j]=e;de[j]=i;(B[Math.max(k,e*10|0)]??=[]).push(j);}}}B[k]=null;}
 for(const b of por[a]){const lb=R.LUGAR[b],f=porta(lb);if(f<0||custo[f]>1e8){sem++;console.log('sem caminho',a,b,JSON.stringify(lb));continue;}let p=[[lb.x,lb.z]];for(let i=f;i>=0;i=de[i])p.push([px(i),pz(i)]);p.push([la.x,la.z]);p.reverse();
  const o=[p[0]];let i=0;while(i<p.length-1){let j=Math.min(p.length-1,i+24);while(j>i+1&&!reta(p[i],p[j]))j--;o.push(p[j]);i=j;}OUT.r[a+'-'+b]=o.flat().map(v=>+v.toFixed(2));}}
fs.writeFileSync(process.argv[3],JSON.stringify(OUT));console.log('rotas',Object.keys(OUT.r).length,'sem',sem,'bytes',fs.statSync(process.argv[3]).size);
