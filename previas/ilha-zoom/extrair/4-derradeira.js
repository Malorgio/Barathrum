for(let i=0;i<900&&!(window.__v8&&__v8.ready);i++)await new Promise(r=>setTimeout(r,100));
const D=__v8.derradeira,R=240,s=1.5,N=321,M=new Uint8Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const q=D.local(-6950-R+i*s,420-R+j*s);if(q[0]>-190&&q[0]<108&&q[1]>-120&&q[1]<54&&D.sd(q[0],q[1])<.3)M[j*N+i]=1;}
let t='';for(let i=0;i<M.length;i+=32768)t+=String.fromCharCode(...M.subarray(i,i+32768));return{arquivos:[{n:'pl-derradeira.b',b64:btoa(t)}],n:M.reduce((a,b)=>a+b),lot:JSON.stringify(D.K.LOTES&&D.K.LOTES.slice(0,2))};
