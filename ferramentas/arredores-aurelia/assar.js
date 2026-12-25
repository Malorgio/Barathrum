/* Assa a vinha sem tela, no mesmo formato do pacote da cidade (previas/sete-selos-roma/assar), com os materiais dela.
   Chamado por ferramentas/arredores-aurelia.py. */
import * as G from './lugar.js';import * as K from '../../previas/sete-selos-roma/concept/kit.js';import * as Fu from '../../previas/sete-selos-roma/trecho/leve.js';import * as O from './obra.js';import * as C from './pecas.js';
const{T,V,poe,tr}=K,{AR,ss,mix}=G,t0=Date.now();K.MODO.leve=K.MODO.raso=true;O.obra();
/* muro de pedra seca seguindo uma linha; topo e pé vêm de fora */
const muro=(P,topo,pe,esp,corta)=>{const p=[],I=[],uv=[];let s=0,ant=null;const ponto=(u,v,nx,nz)=>{const b=pe(u,v,nx,nz),t=topo(u,v,nx,nz)+.06*Math.sin(s*2.3)+.04*Math.sin(s*5.1+1);if(t-b<.2||corta(u,v)){ant=null;return;}const k=p.length/3,h=esp/2;for(const[o,y]of[[1.15,b],[.86,t-.06],[.5,t],[-.5,t],[-.86,t-.06],[-1.15,b]]){p.push(u+nx*h*o,y,v+nz*h*o);uv.push(s,y);}if(ant!==null)for(let i=0;i<5;i++){const a=ant+i,d=k+i;I.push(a,d,a+1,a+1,d,d+1);}ant=k;};
  for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l,nz=-(b[0]-a[0])/l,n=Math.max(1,Math.ceil(l/1.6));for(let k=i>1?1:0;k<=n;k++){const q=k/n;ponto(a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,nx,nz);s+=l/n;}}
  if(!I.length)return;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(I);g.computeVertexNormals();poe(g,K.mat('rustico',{dupla:1}),tr(0,0,0));};
const abre=(u,v)=>G.dTrilha(u,v)<.7||Math.abs(v-G.via(u))<5.5||!G.livreDe(u,v);
for(const k in G.DEG){const L=G.LOTE[k],u0=Math.min(...L.map(p=>p[0])),u1=Math.max(...L.map(p=>p[0])),s=k==='baixo'?-1:1;for(const d of G.DEG[k]){const P=[];for(let u=u0;u<=u1;u+=4)P.push([u,d]);muro(P,(u,v)=>Math.max(G.solo(u,v+1.2),G.solo(u,v-1.2))+.12,(u,v)=>Math.min(G.solo(u,v+1.2),G.solo(u,v-1.2))-.35,.5,(u,v)=>!G.em(k,u,v)||G.dPoli(G.FEC[k],u,v)<1||abre(u,v));}
  /* cerca de pedra em volta do lote: segura o passo, com vão nos caminhos */
  muro(G.FEC[k],(u,v)=>G.solo(u,v)+.85,(u,v)=>G.solo(u,v)-.4,.6,abre);
  const F=G.FEC[k];for(let i=1;i<F.length;i++){const a=F[i-1],b=F[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(l/.6);for(let q=0;q<n;q++){const u=a[0]+(b[0]-a[0])*q/n,v=a[1]+(b[1]-a[1])*q/n;if(!abre(u,v))C.PES.push([+u.toFixed(2),+v.toFixed(2),.36]);}}}
const lista=K.pega(),fogo=q=>q.mt.name==='fogo';
Fu.cel[0]=36;Fu.cel[1]=36;Fu.CORTE.mundo=6;Fu.CORTE.peca=7;
const Bs=Fu.funde(lista,null,new Map(),(c,n)=>AR.naAdega(c.x,c.z)?'i':undefined);
/* luz do céu por conta: escuro na adega e no pé das coisas */
const ceu=(x,y,z)=>{if(AR.naAdega(x,z)&&y<G.PATIO.y+4.4)return mix(.62,.16,ss(0,7,x-G.ADEGA.u0));if(x>-258&&x<-238&&z>92&&z<103&&y<G.PATIO.y+4.6)return .55;return mix(.62,1,ss(0,1.1,y-G.solo(x,z)));};
const mats=[],mi=new Map(),mat=b=>{const k=typeof b.mat==='string'?b.mat:b.mat.uuid;if(mi.has(k))return mi.get(k);mi.set(k,mats.length);mats.push(typeof b.mat==='string'?{k}:{n:b.mat.name,b:b.mat.isMeshBasicMaterial?1:0,c:b.mat.color.toArray().map(x=>+x.toFixed(3)),r:+(b.mat.roughness??1).toFixed(2),d:b.mat.side});return mats.length-1;};
let VT=0,IT=0;for(const b of Bs){VT+=b.P.length/3;IT+=b.X.length;}
const pP=new Uint16Array(VT*3),pN=new Int8Array(VT*3),pU=new Uint16Array(VT*2),pC=new Uint8Array(VT*4),pI=new Int32Array(IT),B=[];let vo=0,io=0;
for(const o of Bs){const n=o.P.length/3,p=o.P,u=o.U,c=o.C,no=o.N,mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9],um=[1e9,1e9],ux=[-1e9,-1e9];for(let i=0;i<n;i++){for(let k=0;k<3;k++){mn[k]=Math.min(mn[k],p[i*3+k]);mx[k]=Math.max(mx[k],p[i*3+k]);}for(let k=0;k<2;k++){um[k]=Math.min(um[k],u[i*2+k]);ux[k]=Math.max(ux[k],u[i*2+k]);}}
  const s=Math.max(...mx.map((x,k)=>x-mn[k]),1e-4)/65535,us=Math.max(ux[0]-um[0],ux[1]-um[1],1e-6)/65535,lp=[0,0,0],lu=[0,0],ln=[0,0,0],lc=[0,0,0,0];
  for(let i=0;i<n;i++){const a=ceu(p[i*3],p[i*3+1],p[i*3+2]);for(let k=0;k<3;k++){const q=Math.round((p[i*3+k]-mn[k])/s);pP[(vo+i)*3+k]=q-lp[k];lp[k]=q;const w=Math.round(no[i*3+k]*127);pN[(vo+i)*3+k]=w-ln[k];ln[k]=w;}for(let k=0;k<2;k++){const q=Math.round((u[i*2+k]-um[k])/us);pU[(vo+i)*2+k]=q-lu[k];lu[k]=q;}for(let k=0;k<4;k++){const q=Math.round(Math.min(1,k<3?c[i*3+k]/2:a)*255);pC[(vo+i)*4+k]=q-lc[k];lc[k]=q;}}
  const X=o.X;let l=0;for(let i=0;i<X.length;i++){pI[io+i]=X[i]-l;l=X[i];}B.push({n:typeof o.mat==='string'?o.mat:o.mat.name,nv:o.nv||'',cu:o.cu,cw:o.cw,m:mat(o),V:n,I:X.length,o:mn.map(x=>+x.toFixed(4)),s,uo:um.map(x=>+(x-2*Math.floor(x/2)).toFixed(5)),us});vo+=n;io+=X.length;}
const planos=(A,c)=>{const b=new Uint8Array(A.buffer),w=A.BYTES_PER_ELEMENT,n=A.length/c,o=new Uint8Array(b.length);let q=0;for(let k=0;k<c;k++)for(let y=0;y<w;y++)for(let i=0;i<n;i++)o[q++]=b[(i*c+k)*w+y];return o;};
for(const A of[pP,pU])for(let i=0;i<A.length;i++){const d=(A[i]<<16)>>16;A[i]=(d<<1)^(d>>31);}for(let i=0;i<pI.length;i++)pI[i]=(pI[i]<<1)^(pI[i]>>31);
const S='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',b64=b=>{const o=[];for(let i=0;i<b.length;i+=3){const x=b[i]<<16|(b[i+1]||0)<<8|(b[i+2]||0);o.push(S[x>>18]+S[x>>12&63]+(i+1<b.length?S[x>>6&63]:'=')+(i+2<b.length?S[x&63]:'='));}return o.join('');};
const partes=[planos(pP,3),planos(pN,3),planos(pU,2),planos(pC,4),planos(pI,1)],tot=partes.reduce((s,p)=>s+p.length,0),geo=new Uint8Array(tot);{let q=0;for(const p of partes){geo.set(p,q);q+=p.length;}}
const por={};for(const b of B){const k=b.nv||'-';(por[k]=por[k]||[0,0]);por[k][0]+=b.I/3;por[k][1]++;}
print('# tri '+IT/3+' vert '+VT+' malhas '+B.length+' '+JSON.stringify(por)+' em '+(Date.now()-t0)+' ms');print('# materiais '+mats.map(m=>m.k||m.n).join(' '));
const f=v=>+v.toFixed(2);print('@'+JSON.stringify({H:{V:VT,I:IT,B,mats,barra:O.BARRA.map(b=>b.map(f)),pes:C.PES.map(b=>b.map(f)),luz:O.LUZ.map(b=>b.map(f))},geo:b64(geo)}));
