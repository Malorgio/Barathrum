/* Confere a planta sem abrir o jogo: anda por cada trilha com a colisão de verdade e mede degrau, água e caixa no caminho. */
import './entrada.js';
const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);},mix=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),H=new Int16Array(RELEVO),F={x:4600,z:2650};
const base=(X,Z)=>{const a=clamp((X-3840)/2.5,0,646.9),b=clamp((Z-1990)/2.5,0,566.9),i=a|0,j=b|0,f=a-i,g=b-j,k=j*648+i;return mix(mix(H[k],H[k+1],f),mix(H[k+648],H[k+649],f),g)/100;};
const V8={ss,mix,clamp,ukhumar:{F},fogosLonge:[],ilha:{livre:()=>true,pele:R=>R}};new Function('V8','groundH','terrainAt','collide','pisoH',PLANTA)(V8,base,()=>null,()=>{},base);
const A=V8.arredU,b=read('assets/ukhumar-arredores/obra.bin','binary'),n=b[0]|b[1]<<8|b[2]<<16;let s='';for(let i=0;i<n;i++)s+=String.fromCharCode(b[4+i]);const h=JSON.parse(s);A.poeCaixas(h.barra);let ruim=0;
A.VIAS.forEach((v,k)=>{let deg=0,emp=0,on=[],L=0;const p=v.p;for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]),m=Math.ceil(l/.4);for(let j=0;j<m;j++){const x=mix(p[i-1][0],p[i][0],j/m),z=mix(p[i-1][1],p[i][1],j/m),q={x:F.x+x,z:F.z+z};A.bate(q,.36);const e=Math.hypot(q.x-F.x-x,q.z-F.z-z);if(e>.02){emp=Math.max(emp,e);on.push([x|0,z|0]);}const g=Math.abs(A.alt(x+.2,z)-A.alt(x-.2,z))/.4,f=Math.abs(A.alt(x,z+.2)-A.alt(x,z-.2))/.4;const dx=(p[i][0]-p[i-1][0])/l,dz=(p[i][1]-p[i-1][1])/l,d=Math.abs(A.alt(x+dx*.3,z+dz*.3)-A.alt(x-dx*.3,z-dz*.3))/.6;deg=Math.max(deg,d);}L+=l;}
  if(emp>.3||deg>.75)ruim++;print('trilha',k,'m',L.toFixed(0),'rampa máx',deg.toFixed(2),'empurrão',emp.toFixed(2),JSON.stringify(on.filter((_,i)=>i%6===0).slice(0,4)));});
/* os postos de quem mora ali e o que se lê: fora de caixa? */
const src=read('src/v8/88p2-ukhumar-arredores.js');for(const m of src.matchAll(/(arr\w+):g_\(([-\d.]+),([-\d.]+),/g)){const x=+m[2],z=+m[3],q={x:F.x+x,z:F.z+z};A.bate(q,.36);const e=Math.hypot(q.x-F.x-x,q.z-F.z-z);if(e>.05){ruim++;print('posto preso',m[1],e.toFixed(2));}}
/* entra e sai a pé de cada obra aberta, e bate em todas as paredes */
const passo=(q,dx,dz)=>{q.x+=dx;q.z+=dz;A.bate(q,.36);};for(const S of A.SALAS){const w=(a,b)=>{const[x,z]=A.salaMundo(S,a,b);return{x:F.x+x,z:F.z+z};},lo=q=>{const x=q.x-F.x-S.x,z=q.z-F.z-S.z;return[x*S.c-z*S.s,x*S.s+z*S.c];};
  const porta=S.R[1],a=(porta[0]+porta[1])/2,q=w(a,porta[3]+3),fim=w(a,S.R[0][3]-1);for(let i=0;i<400&&Math.hypot(fim.x-q.x,fim.z-q.z)>.1;i++){const l=Math.hypot(fim.x-q.x,fim.z-q.z);passo(q,(fim.x-q.x)/l*.08,(fim.z-q.z)/l*.08);}
  const entra=!!A.sala(q.x-F.x,q.z-F.z)&&Math.hypot(fim.x-q.x,fim.z-q.z)<.2;let fura=0;for(let k=0;k<72;k++){const g=k/72*2*Math.PI,p={...q};if(Math.abs(Math.sin(g))<.25&&Math.cos(g)>0)continue;for(let i=0;i<150;i++){passo(p,Math.sin(g+S.r)*.08,Math.cos(g+S.r)*.08);}const[u,v]=lo(p);if(!A.sala(p.x-F.x,p.z-F.z)&&v<S.R[0][3])fura++;}
  if(!entra||fura)ruim++;print('por dentro',S.n,entra?'entra':'NÃO ENTRA','paredes furadas',fura);}
for(const[x,z]of[[232.4,-28.6+.9]]){const q={x:F.x+229.6,z:F.z-25};let k=0;for(;k<200&&Math.hypot(q.x-F.x-230.4,q.z-F.z+28.4)>.15;k++){const dx=F.x+230.4-q.x,dz=F.z-28.4-q.z,l=Math.hypot(dx,dz);passo(q,dx/l*.08,dz/l*.08);}if(k>=200)ruim++;print('mesa de baixo',k<200?'alcança':'NÃO ALCANÇA',(q.x-F.x).toFixed(1),(q.z-F.z).toFixed(1));}
print('caixas',h.barra.length,'ruins',ruim);
