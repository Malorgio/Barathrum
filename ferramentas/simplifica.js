/* Reduz uma malha (quádricas, colapso de aresta para um dos vértices), guardando UV e normal por canto.
   Uso: jsc simplifica.js -- entrada.json alvo > saida.json */
const M=JSON.parse(readFile(arguments[0])),alvo=+arguments[1],P0=M.p,N0=M.n,U0=M.u,I=M.i;
const key=new Map(),P=[],id=[];for(let i=0;i<P0.length;i+=3){const k=P0[i].toFixed(5)+','+P0[i+1].toFixed(5)+','+P0[i+2].toFixed(5);let j=key.get(k);if(j===undefined){j=P.length/3;key.set(k,j);P.push(P0[i],P0[i+1],P0[i+2]);}id.push(j);}
const nv=P.length/3,T=[],W=[];for(let i=0;i<I.length;i+=3){const a=id[I[i]],b=id[I[i+1]],c=id[I[i+2]];if(a!==b&&b!==c&&a!==c){T.push([a,b,c]);W.push([I[i],I[i+1],I[i+2]]);}}
const Q=new Float64Array(nv*10),adj=Array.from({length:nv},()=>new Set()),viva=new Uint8Array(T.length).fill(1);
const nor=(a,b,c)=>{const ux=P[b*3]-P[a*3],uy=P[b*3+1]-P[a*3+1],uz=P[b*3+2]-P[a*3+2],vx=P[c*3]-P[a*3],vy=P[c*3+1]-P[a*3+1],vz=P[c*3+2]-P[a*3+2];return[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];};
const add=(v,a,b,c,d,w)=>{const q=v*10,L=[a*a,a*b,a*c,a*d,b*b,b*c,b*d,c*c,c*d,d*d];for(let k=0;k<10;k++)Q[q+k]+=L[k]*w;};
const ed=new Map();T.forEach((t,i)=>{const n=nor(...t),l=Math.hypot(...n)||1e-12,a=n[0]/l,b=n[1]/l,c=n[2]/l,d=-(a*P[t[0]*3]+b*P[t[0]*3+1]+c*P[t[0]*3+2]);for(const v of t){adj[v].add(i);add(v,a,b,c,d,l);}for(let k=0;k<3;k++){const x=t[k],y=t[(k+1)%3],e=x<y?x*nv+y:y*nv+x;ed.set(e,(ed.get(e)||0)+1);}});
/* borda aberta pesa muito: a silhueta não encolhe */
T.forEach(t=>{const n=nor(...t),l=Math.hypot(...n)||1e-12;for(let k=0;k<3;k++){const x=t[k],y=t[(k+1)%3],e=x<y?x*nv+y:y*nv+x;if(ed.get(e)!==1)continue;const ex=P[y*3]-P[x*3],ey=P[y*3+1]-P[x*3+1],ez=P[y*3+2]-P[x*3+2];let a=ey*n[2]-ez*n[1],b=ez*n[0]-ex*n[2],c=ex*n[1]-ey*n[0];const m=Math.hypot(a,b,c)||1e-12;a/=m;b/=m;c/=m;const d=-(a*P[x*3]+b*P[x*3+1]+c*P[x*3+2]),w=(ex*ex+ey*ey+ez*ez)*20;add(x,a,b,c,d,w);add(y,a,b,c,d,w);}});
const custo=(u,v)=>{const x=P[v*3],y=P[v*3+1],z=P[v*3+2];let s=0;const q=k=>Q[u*10+k]+Q[v*10+k];s=q(0)*x*x+2*q(1)*x*y+2*q(2)*x*z+2*q(3)*x+q(4)*y*y+2*q(5)*y*z+2*q(6)*y+q(7)*z*z+2*q(8)*z+q(9);const dx=x-P[u*3],dy=y-P[u*3+1],dz=z-P[u*3+2];return Math.max(0,s)+1e-9*(dx*dx+dy*dy+dz*dz);};
const H=[];const push=e=>{let i=H.length;H.push(e);while(i){const p=(i-1)>>1;if(H[p][0]<=e[0])break;H[i]=H[p];i=p;}H[i]=e;},pop=()=>{const r=H[0],e=H.pop();if(H.length){let i=0;for(;;){let c=2*i+1;if(c>=H.length)break;if(c+1<H.length&&H[c+1][0]<H[c][0])c++;if(H[c][0]>=e[0])break;H[i]=H[c];i=c;}H[i]=e;}return r;};
const ver=new Uint32Array(nv),viz=u=>{const s=new Set();for(const t of adj[u])for(const v of T[t])if(v!==u)s.add(v);return s;},poe=(u,v)=>push([custo(u,v),u,v,ver[u],ver[v]]);
for(const e of ed.keys()){const x=Math.floor(e/nv),y=e%nv;poe(x,y);poe(y,x);}
let n=T.length;const uvq=w=>U0[w*2].toFixed(4)+','+U0[w*2+1].toFixed(4);
while(n>alvo&&H.length){const[,u,v,a,b]=pop();if(ver[u]!==a||ver[v]!==b||!adj[u].size||!adj[v].size)continue;
  const mapa=new Map(),cai=[];for(const t of adj[u]){const i=T[t].indexOf(v);if(i>=0){cai.push(t);mapa.set(uvq(W[t][T[t].indexOf(u)]),W[t][i]);}}
  let ok=cai.length>0&&cai.length<3;if(ok)for(const t of adj[u]){if(cai.includes(t))continue;const k=T[t].indexOf(u);if(!mapa.has(uvq(W[t][k]))){ok=false;break;}const o=nor(...T[t]),q=T[t].slice();q[k]=v;const m=nor(...q),lo=Math.hypot(...o),lm=Math.hypot(...m);if((o[0]*m[0]+o[1]*m[1]+o[2]*m[2])<.25*lo*lm||lm<1e-14){ok=false;break;}}
  if(!ok)continue;for(const t of cai){viva[t]=0;n--;for(const q of T[t])adj[q].delete(t);}
  for(const t of adj[u]){const k=T[t].indexOf(u);W[t][k]=mapa.get(uvq(W[t][k]));T[t][k]=v;adj[v].add(t);}adj[u].clear();for(let k=0;k<10;k++)Q[v*10+k]+=Q[u*10+k];ver[u]++;ver[v]++;for(const x of viz(v)){poe(v,x);poe(x,v);}}
const R=new Map(),o={p:[],n:[],u:[],i:[]};T.forEach((t,i)=>{if(!viva[i])return;for(const w of W[i]){let j=R.get(w);if(j===undefined){j=R.size;R.set(w,j);o.p.push(P0[w*3],P0[w*3+1],P0[w*3+2]);o.n.push(N0[w*3],N0[w*3+1],N0[w*3+2]);o.u.push(U0[w*2],U0[w*2+1]);}o.i.push(j);}});
print(JSON.stringify(o));
