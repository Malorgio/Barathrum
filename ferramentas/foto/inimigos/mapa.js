/* censo e mapa de calor: muitos sorteios inteiros da ilha, pelo mesmo código que põe os inimigos no jogo */
const T=V8.territorio,I=V8.ilha,Q=T.Q,N=SORTEIOS,PX=30,X0=-8460,Z0=-6240,NX=564,NZ=384,G={},tot=new Float32Array(NX*NZ),conta={},porB={},area={},s0=T.semente,c0=T.c;
let bandos=0,corpos=0,ruim=0,perto=1e9,dentro=0,pt50=0;const exemplos=[],t0=performance.now(),P=V8.lugaresDeGente.PT;
const terraEm=(x,z)=>groundH(x,z)>I.MAR;const MASC=new Uint8Array(NX*NZ);for(let j=0;j<NZ;j++){for(let i=0;i<NX;i++){const x=X0+(i+.5)*PX,z=Z0+(j+.5)*PX;if(terraEm(x,z)){MASC[j*NX+i]=1;if(i%4===0&&j%4===0){const b=T.terra(x,z);area[b]=(area[b]||0)+(PX*4)**2/1e6;}}}if(j%16===0)await w2(0);}
const LIM=ORC*1000;let feitos=0;
for(let n=0;n<N&&performance.now()-t0<LIM;n++){T.outraSorte(1009+n*7919);for(let i=-36;i<37;i++){/* a última volta é dos lugares marcados */for(let j=i<36?-26:0;j<(i<36?26:T.MARCA.length);j++){const d=i<36?T.dono(i,j):T.dono(5000+j,0);if(!d)continue;const k=T.conta(d);bandos++;corpos+=k;conta[d.e]=conta[d.e]||[0,0];conta[d.e][0]++;conta[d.e][1]+=k;const pb=porB[d.b]=porB[d.b]||{};pb[d.e]=(pb[d.e]||0)+k;
  const g=G[d.e]||(G[d.e]=new Float32Array(NX*NZ)),a=(d.x-X0)/PX|0,b=(d.z-Z0)/PX|0;if(a>=0&&b>=0&&a<NX&&b<NZ){g[b*NX+a]+=k;tot[b*NX+a]+=k;}
  /* prova: o centro e a beira do bando, contra o contorno e contra cada portão */
  for(let m=0;m<9;m++){const r=m?T.ESP[d.e].raio:0,x=d.x+Math.sin(m*.7854)*r,z=d.z+Math.cos(m*.7854)*r;if(V8.cidadeEm(x,z)){dentro++;if(exemplos.length<5)exemplos.push([d.e,x|0,z|0]);}for(const p of P){const q=Math.hypot(p.x-x,p.z-z);if(q<perto)perto=q;if(q<50)pt50++;}}}
  if(i%6===0)await w2(0);}feitos++;}
T.outraSorte(s0);T.c=c0;
/* espalha a contagem num raio de uns 200 m: vira inimigos por km² */
const borra=g=>{let a=g;const R=5;for(let v=0;v<2;v++){const b=new Float32Array(NX*NZ),c=new Float32Array(NX*NZ);for(let j=0;j<NZ;j++){let s=0;for(let i=-R;i<NX;i++){if(i+R<NX)s+=a[j*NX+i+R];if(i-R-1>=0)s-=a[j*NX+i-R-1];if(i>=0)b[j*NX+i]=s/(2*R+1);}}for(let i=0;i<NX;i++){let s=0;for(let j=-R;j<NZ;j++){if(j+R<NZ)s+=b[(j+R)*NX+i];if(j-R-1>=0)s-=b[(j-R-1)*NX+i];if(j>=0)c[j*NX+i]=s/(2*R+1);}}a=c;}const f=1/(feitos*PX*PX/1e6);return a.map(v=>v*f);};
window.__mapa={NX,NZ,PX,X0,Z0,MASC,G:{},feitos,conta,bandos,corpos};for(const e in G)__mapa.G[e]=borra(G[e]);__mapa.G.total=borra(tot);
/* contorno das cidades, uma vez */const ci=[];for(const c of V8.lugaresDeGente.CID){const st=8,n=Math.ceil(c.R/st),m=new Uint8Array((2*n+1)**2);for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++)if(c.dentro(c.cx+a*st,c.cz+b*st))m[(b+n)*(2*n+1)+a+n]=1;ci.push({c,n,m,st});}__mapa.ci=ci;
const km={};for(const b in area){let s=0;for(const e in porB[b]||{})s+=porB[b][e];km[b]={km2:+area[b].toFixed(1),porKm2:+(s/feitos/area[b]).toFixed(1),quem:Object.fromEntries(Object.entries(porB[b]||{}).sort((x,y)=>y[1]-x[1]).map(([e,v])=>[e,+(v/feitos/area[b]).toFixed(2)]))};}
/* os nascimentos que não são do território */let velhos=0,velhosRuins=0;for(const h of HOSTILE_ZONES_)for(const s of h.specs){velhos++;if(V8.proibido(s[1],s[2]))velhosRuins++;}for(const g of V8.gruposBicho)if(/lobo|urso|javali/.test(g[1])){velhos++;if(V8.proibido(g[2],g[3]))velhosRuins++;}
const fixos=T.FIXOS.map(p=>V8.proibido(p[0],p[1])).filter(Boolean);
return JSON.stringify({sorteios:feitos,seg:(performance.now()-t0)/1000|0,bandos,corpos,porSorteio:corpos/feitos|0,DENTRO_DE_CIDADE:dentro,A_MENOS_DE_50M:pt50,maisPertoDePortao:+perto.toFixed(1),exemplos,velhos,velhosRuins,fixos,especies:Object.fromEntries(Object.entries(conta).map(([e,v])=>[e,[v[0]/feitos|0,v[1]/feitos|0]])),km,er:__er});
