/* Por onde a gente de Hrafnvik passa: assado pela colisão da cidade, 2 bits por casa de meio metro (liga para +X, liga para +Z).
   Uso, dentro de previas/hrafnvik/cidade: node ../../../ferramentas/hrafnvik-passa.mjs ../concept/dados/ saida.bin */
import fs from'fs';import{pathToFileURL}from'url';const D=process.argv[2],m=n=>import(pathToFileURL(process.cwd()+'/'+n));
const P=await m('../concept/planta.js'),M=await m('medidas.js'),Q=await m('colisao.js'),f=n=>{const b=fs.readFileSync(D+n);return new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength));};
P.usa(f('perto.bin'),f('longe.bin'));Q.usaChao(f('chao.bin'));Q.monta();for(const c of M.CASAS)Q.porta(c,1);
const X0=-122,Z0=-134,C=.5,W=720,H=384,R=.43,L=new Uint8Array(W*H),Y=new Float32Array(W*H);
for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=X0+i*C,z=Z0+j*C,k=j*W+i,y=Y[k]=Q.piso(x,z);L[k]=y>-1&&!Q.vedado(x,z)&&Q.livre(x,z,y,R)?1:0;}
const B=new Uint8Array(W*H/4);let n=0;const liga=(a,b)=>{if(!L[a]||!L[b]||Math.abs(Y[a]-Y[b])>.7)return 0;const p=k=>[X0+(k%W)*C,Z0+(k/W|0)*C],[x,z]=p(a),[u,v]=p(b);/* anda de verdade, nos dois sentidos, no passo miúdo do jogo */const anda=(x,z,u,v)=>{const E={x,z,y:Q.piso(x,z)};for(let q=0;q<12;q++){const dx=u-E.x,dz=v-E.z,l=Math.hypot(dx,dz);if(l<.03)return true;const m=Math.min(l,.05);Q.mover(E,dx/l*m,dz/l*m,.4);}return Math.hypot(u-E.x,v-E.z)<.06;};return anda(x,z,u,v)&&anda(u,v,x,z)?1:0;};
for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=j*W+i,b=(i<W-1?liga(k,k+1):0)|(j<H-1?liga(k,k+W):0)<<1;if(b)n++;B[k>>2]|=b<<(k&3)*2;}
fs.writeFileSync(process.argv[3],B);console.log('casas ligadas',n,'livres',L.reduce((a,b)=>a+b,0),'bytes',B.length);
