/* roda sem navegador: jsc -m ferramentas/lagoa/assa.mjs > assets/lagoa/lagoa.json (a partir da raiz) */
globalThis.window=globalThis;globalThis.fetch=async u=>({json:async()=>JSON.parse(readFile(String(u).replace('file://','').replace(/%20/g,' ')))});
globalThis.URL=globalThis.URL||class{constructor(f,b){const p=decodeURI(String(b).replace('file://','')).split('/');p.pop();for(const q of f.split('/')){if(q==='..')p.pop();else if(q!=='.')p.push(q);}this.h=p.join('/');}toString(){return this.h;}};
globalThis.btoa=globalThis.btoa||(s=>{const A='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';const o=[];for(let i=0;i<s.length;i+=3){const a=s.charCodeAt(i),b=s.charCodeAt(i+1),c=s.charCodeAt(i+2);o.push(A[a>>2],A[(a&3)<<4|b>>4],i+1<s.length?A[(b&15)<<2|c>>6]:'=',i+2<s.length?A[c&63]:'=');}return o.join('');});

window.onerror=m=>window.ERRO=String(m);
const B=await import('../../previas/lagoa-no-vale/mundo.js');
const X0=-320,Z0=-800,ST=2,NX=331,NZ=571,n=NX*NZ,H=new Float32Array(n),D=new Float32Array(n);
for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=X0+i*ST,z=Z0+j*ST,k=j*NX+i;H[k]=B.alt(x,z);D[k]=Math.abs(H[k]-B.jogo(x,z));}
/* onde a lagoa mudou o chão; alarga 8 m e amacia, para a emenda não ter degrau */
let W=Float32Array.from(D,d=>B.ss(.05,.5,d));const passa=(f,r)=>{for(const[a,b]of[[1,NX],[NX,1]]){const V=new Float32Array(n);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const p=a===1?i:j,m=a===1?NX:NZ,k=j*NX+i;const L=[];for(let q=-r;q<=r;q++)if(p+q>=0&&p+q<m)L.push(W[k+q*a]);V[k]=f(L);}W=V;}};
passa(L=>Math.max(...L),6);passa(L=>L.reduce((a,b)=>a+b)/L.length,4);
/* a conta da praia corre reta para os dois lados: fora da praia vale o chão do jogo */
for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=X0+i*ST,z=Z0+j*ST;W[j*NX+i]*=B.mix(1,B.ss(120,65,Math.abs(x)),B.ss(-34,-4,z))*B.ss(66,44,z);}
const bo=new Uint8Array(n*3);for(let k=0,ant=0;k<n;k++){const h=Math.max(-32000,Math.min(32000,Math.round(H[k]*100))),d=(h-ant)&65535;ant=h;bo[k]=d&255;bo[n+k]=d>>8;bo[2*n+k]=Math.round(W[k]*255);}
let borda=0;for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)if(!i||!j||i===NX-1||j===NZ-1)borda=Math.max(borda,W[j*NX+i]);
let s='';for(let k=0;k<bo.length;k+=8192)s+=String.fromCharCode(...bo.subarray(k,k+8192));const M=await import('../../previas/vale-da-lagoa/mundo.js'),r2=v=>Math.round(v*100)/100,ln=(L,p=1)=>L.filter((_,i)=>i%p===0||i===L.length-1).map(q=>q.map(r2));
const linhas={riacho:ln(M.RIACHO),nivel:M.NIVEL.map(r2),pocas:ln(M.POCAS),charco:ln(M.T_CHARCO,2),ruina:ln(B.T_RUINA,2),vila:ln(B.T_VILA,2),laje:M.LAJE.map(r2),prom:B.PROM,ilhota:B.ILHOTA};
window.SAIDA={linhas,x0:X0,z0:Z0,st:ST,nx:NX,nz:NZ,borda,b:btoa(s)};window.PRONTO=1;

if(window.ERRO)print(ERRO);else print(JSON.stringify(SAIDA));
