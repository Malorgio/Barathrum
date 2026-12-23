/* Contorno da lagoa (com a ilhota e o promontório), trilha e ruína em coordenadas do mapa.
   Rodar em previas/lagoa-no-vale/caminho.html; o resultado entra em dados.json como "lagoa". */
for(let i=0;i<200&&!window.PRONTO;i++)await new Promise(r=>setTimeout(r,100));
const M=await import('/previas/lagoa-no-vale/mundo.js'),r=p=>p.map(v=>Math.round(v*10)/10),e=4,x0=-140,z0=-660,nx=70,nz=168,ag=(i,j)=>i>=0&&j>=0&&i<nx&&j<nz&&M.alt(x0+(i+.5)*e,z0+(j+.5)*e)<0;
const S=new Map(),A=[];for(let j=0;j<nz;j++)A.push([...Array(nx)].map((_,i)=>ag(i,j)));const a=(i,j)=>!!(A[j]&&A[j][i]),liga=(p,q)=>{const k=p.join();if(!S.has(k))S.set(k,[]);S.get(k).push(q);};
for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)if(a(i,j)){if(!a(i,j-1))liga([i,j],[i+1,j]);if(!a(i+1,j))liga([i+1,j],[i+1,j+1]);if(!a(i,j+1))liga([i+1,j+1],[i,j+1]);if(!a(i-1,j))liga([i,j+1],[i,j]);}
const L=[];for(const k of S.keys())while(S.get(k).length){let P=[],q=k.split(',').map(Number);for(;;){P.push(q);const n=S.get(q.join());if(!n||!n.length)break;q=n.pop();}for(let v=0;v<4;v++)P=P.map((p,i)=>{const b=P[(i+1)%P.length];return[(p[0]+b[0])/2,(p[1]+b[1])/2];});if(P.length>12)L.push(P.filter((_,i)=>i%2===0).map(p=>r(M.noMapa(x0+p[0]*e,z0+p[1]*e))));}
return{lagoa:{c:L,trilha:M.T_VILA.filter((_,i)=>i%6===0||i===M.T_VILA.length-1).map(p=>r(M.noMapa(p[0],p[1]))),ruina:r(M.noMapa(M.PROM.x,M.PROM.z))}};
