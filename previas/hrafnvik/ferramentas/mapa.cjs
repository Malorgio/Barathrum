/* desenha relevo sombreado de uma grade: mapa.cjs grade w h x0 z0 passo recorte(x0,z0,x1,z1) escala saida [pontos json] */
const fs=require('fs'),z=require('zlib');const[f,w,h,x0,z0,p,rec,esc,out,pts]=process.argv.slice(2);const W=+w,P=+p,A=new Float32Array(new Uint8Array(fs.readFileSync(f)).buffer);
const[a,b,c,d]=rec.split(',').map(Number),E=+esc,w2=Math.round((c-a)/E),h2=Math.round((d-b)/E),B=Buffer.alloc((w2*3+1)*h2);
const g=(x,y)=>{const u=Math.min(W-1.001,Math.max(0,(x-x0)/P)),v=Math.min(h-1.001,Math.max(0,(y-z0)/P)),i=u|0,j=v|0,s=u-i,t=v-j,k=j*W+i;return(A[k]*(1-s)+A[k+1]*s)*(1-t)+(A[k+W]*(1-s)+A[k+W+1]*s)*t;};
const set=(i,j,r)=>{if(i>=0&&j>=0&&i<w2&&j<h2)for(let q=0;q<3;q++)B[j*(w2*3+1)+1+i*3+q]=r[q];};
for(let j=0;j<h2;j++)for(let i=0;i<w2;i++){const x=a+i*E,y=b+j*E,H=g(x,y),e=Math.max(E,P*.7),gx=(g(x+e,y)-g(x-e,y))/(2*e),gz=(g(x,y+e)-g(x,y-e))/(2*e),l=Math.hypot(gx,gz),s=Math.max(.15,Math.min(1.25,.75+(gx+gz)*.45));
 let k=H<-6?[20,40+Math.max(-30,H)*.8+20,90+Math.max(-40,H)]:l>1.2?[190,90,70]:l>.7?[150,130,110]:H>150?[215,218,222]:H>60?[150,150,115]:[95,125,70];if(H>=-6){k=k.map(v=>Math.min(255,v*s));const cu=Math.floor(H/50)!==Math.floor(g(x+E,y)/50)||Math.floor(H/50)!==Math.floor(g(x,y+E)/50);if(cu)k=k.map(v=>v*.5);}
 set(i,j,k.map(Math.round));}
const passo=E>8?1000:E>3?500:100;for(let x=Math.ceil(a/passo)*passo;x<c;x+=passo)for(let j=0;j<h2;j+=4)set(Math.round((x-a)/E),j,[255,255,0]);for(let y=Math.ceil(b/passo)*passo;y<d;y+=passo)for(let i=0;i<w2;i+=4)set(i,Math.round((y-b)/E),[255,255,0]);
for(const[x,y]of JSON.parse(pts||'[]'))for(let i=-3;i<4;i++)for(let j=-3;j<4;j++)set(Math.round((x-a)/E)+i,Math.round((y-b)/E)+j,[255,0,255]);
const crcT=[...Array(256)].map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;}),crc=q=>{let r=~0;for(const v of q)r=crcT[(r^v)&255]^(r>>>8);return~r>>>0;},ch=(t,q)=>{const l=Buffer.alloc(4);l.writeUInt32BE(q.length);const m=Buffer.concat([Buffer.from(t),q]),r=Buffer.alloc(4);r.writeUInt32BE(crc(m));return Buffer.concat([l,m,r]);};
const I=Buffer.alloc(13);I.writeUInt32BE(w2,0);I.writeUInt32BE(h2,4);I[8]=8;I[9]=2;fs.writeFileSync(out,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',I),ch('IDAT',z.deflateSync(B)),ch('IEND',Buffer.alloc(0))]));
