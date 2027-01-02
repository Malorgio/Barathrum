/* Fauna comum: esculpe, põe o pelo, simplifica em três distâncias e grava assets/fauna/<bicho>.bin.
   node ferramentas/fauna.mjs [bicho ...]   sem nome, faz todos, quatro por vez. Depois: python3 build.py
   Arquivo: [tamanho do cabeçalho][json][gzip dos planos]. Um vértice serve às três distâncias; só o índice muda. */
import fs from 'node:fs';import zlib from 'node:zlib';import {spawnSync,spawn} from 'node:child_process';import {fileURLToPath} from 'node:url';
import {esculpe,pelo,Pecas,ss} from '../previas/fauna/escultura.js';import {simplifica} from '../previas/chefes/simples.js';import {B} from '../previas/fauna/bichos.js';import {A} from '../previas/fauna/aves.js';Object.assign(B,A);
const AQUI=fileURLToPath(new URL('.',import.meta.url)),SAI=AQUI+'../assets/fauna/';fs.mkdirSync(SAI,{recursive:true});
const planos=(A,c)=>{const b=new Uint8Array(A.buffer),w=A.BYTES_PER_ELEMENT,n=A.length/c,o=new Uint8Array(b.length);let q=0;for(let k=0;k<c;k++)for(let y=0;y<w;y++)for(let i=0;i<n;i++)o[q++]=b[(i*c+k)*w+y];return o;};
const faz=k=>{const t0=Date.now(),T=B[k],E=T.monta?T.monta():esculpe(T),{b,O,nomes,id}=E,alvo=T.alvo||[8600,2400,620],N=T.fios||[4200,900],t1=Date.now();
  /* a cara, as mãos e os pés guardam forma */const cz=T.cab?T.cab[1]-.04:9,peso=T.peso||((x,y,z)=>1+3.2*ss(cz,cz+.10,z)*(y>T.H*.6?1:0)+1.0*ss(T.H*.14,T.H*.05,y));
  /* o simplificador não mexe em S: ele carrega o número do vértice de volta */
  const ida=I=>({P:b.P,N:b.N,S:Array.from({length:b.n*4},(_,i)=>i%4?0:i/4),W:b.W,C:Array.from({length:b.n*4},(_,i)=>i%4<3?Math.sqrt(b.K[(i>>2)*3+i%4])*(i%4===2?.5:1.6):0),I});
  const volta=r=>r.I.map(i=>r.S[i*4]);let I=b.I;const L=[];for(let l=0;l<3;l++){const r=simplifica(ida(I),alvo[l],{peso,ang:l?.02:.10,borda:0});I=volta(r);L.push(I);}
  const t2=Date.now(),mapa=new Map(),S={P:[],N:[],S:[],W:[],K:[],A:[],n:0},poe=(b,i)=>{for(let c=0;c<3;c++){S.P.push(b.P[i*3+c]);S.N.push(b.N[i*3+c]);S.K.push(b.K[i*3+c]);}for(let c=0;c<4;c++){S.S.push(b.S[i*4+c]);S.W.push(b.W[i*4+c]);S.A.push(b.A[i*4+c]);}return S.n++;};
  const idx=L.map(I=>I.map(i=>{let j=mapa.get(i);if(j===undefined)mapa.set(i,j=poe(b,i));return j;}));
  const X=new Pecas();if(T.extras)T.extras(X,id,E);const jx=[];for(let i=0;i<X.n;i++)jx.push(poe(X,i));idx[0].push(...X.I.map(i=>jx[i]));
  /* de longe ficam o olho e a galhada, em menos faces */if(X.n){const c={P:X.P,N:X.N,S:Array.from({length:X.n*4},(_,i)=>i%4?0:i/4),W:X.W,C:Array.from({length:X.n*4},()=>0),I:X.I};for(const[l,q]of[[1,.30],[2,.10]]){const r=simplifica(c,Math.max(20,X.I.length/3*q*(T.durasLonge||1)),{ang:-.2,borda:0});idx[l].push(...r.I.map(i=>jx[r.S[i*4]]));}}
  const pl=[0,0];if(T.pelo)N.forEach((n,l)=>{if(!n)return;const p=pelo(T,b,n,{larg:l?2.3:1}),j=[];for(let i=0;i<p.n;i++)j.push(poe(p,i));idx[l].push(...p.I.map(i=>j[i]));pl[l]=p.I.length/3;});
  const V=S.n,o=[1e9,1e9,1e9],x=[-1e9,-1e9,-1e9];S.P.forEach((v,i)=>{o[i%3]=Math.min(o[i%3],v);x[i%3]=Math.max(x[i%3],v);});const s=Math.max(...x.map((v,i)=>v-o[i]))/65535,pP=new Uint16Array(V*3),pN=new Int8Array(V*3),pS=new Uint8Array(V*4),pW=new Uint8Array(V*4),pK=new Uint8Array(V*3),pA=new Uint8Array(V*4),TI=idx.flat(),pI=new Int32Array(TI.length);
  for(let i=0;i<V*3;i++){pP[i]=Math.round((S.P[i]-o[i%3])/s);pN[i]=Math.round(S.N[i]*127);pK[i]=Math.max(0,Math.min(255,Math.round(Math.sqrt(Math.max(0,S.K[i]))*255)));}
  for(let i=0;i<V;i++){let r=255;for(let c=3;c>=0;c--){const w=c?Math.round(S.W[i*4+c]*255):r;pS[i*4+c]=S.S[i*4+c];pW[i*4+c]=w;r-=w;pA[i*4+c]=Math.max(0,Math.min(255,Math.round(S.A[i*4+c])));}}
  let a=0;TI.forEach((v,i)=>{const d=v-a;pI[i]=(d<<1)^(d>>31);a=v;});
  const g=Buffer.concat([planos(pP,3),planos(pN,3),planos(pS,4),planos(pW,4),planos(pK,3),planos(pA,4),planos(pI,1)].map(p=>Buffer.from(p.buffer))),h=Buffer.from(JSON.stringify({k,V,I:idx.map(i=>i.length),o:o.map(v=>+v.toFixed(5)),s,O,H:T.H,cab:T.cab,x:T.x||0})),n=Buffer.alloc(4);n.writeUInt32LE(h.length);
  const z=zlib.gzipSync(g,{level:9});fs.writeFileSync(SAI+k+'.bin',Buffer.concat([n,h,z]));console.log(k,'fina',b.I.length/3|0,'| perto',idx[0].length/3,'(pelo',pl[0]+')','meio',idx[1].length/3,'longe',idx[2].length/3,'| vértices',V,'|',(z.length>>10)+' KB','|',t1-t0,t2-t1,Date.now()-t2,'ms');};
const Q=process.argv.slice(2);if(Q.length===1)faz(Q[0]);else{const L=Q.length?Q:Object.keys(B),roda=()=>{const k=L.shift();if(!k)return;const p=spawn(process.execPath,[fileURLToPath(import.meta.url),k],{stdio:'inherit'});p.on('exit',c=>{if(c)console.error('FALHOU',k);roda();});};for(let i=0;i<3;i++)roda();}
