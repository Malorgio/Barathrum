window.dumpR=(X0,Z0,NX,NZ,st)=>{const n=NX*NZ,H=new Float32Array(n),D=new Float32Array(n),A=new Float32Array(n),G=new Float32Array(n);const I=V8.ilha,E=[V8.noroeste,V8.nordeste];
for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=X0+i*st,z=Z0+j*st,k=j*NX+i;H[k]=groundH(x,z);let m=I.trilha(x,z)[0];for(const R of E){const b=R.box;if(b&&(x<b[0]||z<b[1]||x>b[2]||z>b[3]))continue;m=Math.min(m,R.em(x,z)[0]);}D[k]=Math.min(m,2000);A[k]=V8.relevo.alt(x,z)-6;G[k]=Math.min(I.costa(x,z),I.cidade&&I.cidade(x,z)?-500:9999);}
const u=new Uint8Array(n*16);[H,D,A,G].forEach((a,q)=>u.set(new Uint8Array(a.buffer),q*n*4));let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return'data:application/octet-stream;base64,'+btoa(s);};

