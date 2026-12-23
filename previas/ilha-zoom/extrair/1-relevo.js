for(let i=0;i<900&&!(window.__v8&&__v8.ready);i++)await new Promise(r=>setTimeout(r,100));
const V=__v8,R=V.relevo,I=V.ilha,bi=R.BI,st=15,x0=-8400,z0=-6000,nx=1121,nz=761,t0=performance.now();
const H=new Int16Array(nx*nz),C=new Int16Array(nx*nz),B=new Uint8Array(nx*nz);
for(let j=0,k=0;j<nz;j++)for(let i=0;i<nx;i++,k++){const x=x0+i*st,z=z0+j*st;H[k]=Math.round(groundH(x,z)*10);C[k]=Math.round(R.costa(x,z));let m=0;bi.forEach((w,u)=>{const p=R.peso(w,x,z);if(p>m){m=p;B[k]=u;}});}
const b64=a=>{const u=new Uint8Array(a.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s);};
const rui=(V.ambiente.LUG||[]).map(l=>[l.n,Math.round(l.x),Math.round(l.z),Math.round(groundH(l.x,l.z))]);
return{arquivos:[{n:'H.b',b64:b64(H)},{n:'C.b',b64:b64(C)},{n:'B.b',b64:b64(B)}],bi,rui,MAR:I.MAR,ms:Math.round(performance.now()-t0),circ:V.circulo?Object.keys(V.circulo).join():0,ab:V.abrigos.map(a=>[a.n,a.x,a.z])};
