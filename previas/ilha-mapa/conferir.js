/* BARATHRUM, MAPA DA FASE 1: a conferência em números. Devolve um objeto; não desenha nada. */
window.CONFERE=(M,D)=>{const{hyp,G,GX,GZ,NX,NZ,S,H,W,BI,C,ss,cl}=M,o={plano:M.plano};
  /* tamanho e costa */
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,n=0;const dom=new Int8Array(NX*NZ).fill(-1);
  for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=j*NX+i;if(S[k]<=0)continue;n++;const x=GX+i*G,z=GZ+j*G;x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z);let b=0;BI.forEach((q,t)=>{if(W[q][k]>W[BI[b]][k])b=t;});dom[k]=b;}
  o.km=[(x1-x0)/1000,(z1-z0)/1000];o.terra_km2=+(n*G*G/1e6).toFixed(1);
  const seg=new Map(),pt=(i,j,h)=>i+','+j+(h?'h':'v'),pos=new Map();const add=(a,b)=>{(seg.get(a)||seg.set(a,[]).get(a)).push(b);(seg.get(b)||seg.set(b,[]).get(b)).push(a);};
  for(let j=0;j<NZ-1;j++)for(let i=0;i<NX-1;i++){const k=j*NX+i,a=S[k],b=S[k+1],d=S[k+NX],f=S[k+NX+1],P=[],x=GX+i*G,z=GZ+j*G,p=(q,u,v)=>{pos.set(q,[u,v]);P.push(q);};if(a>0!==b>0)p(pt(i,j,1),x+G*a/(a-b),z);if(b>0!==f>0)p(pt(i+1,j,0),x+G,z+G*b/(b-f));if(d>0!==f>0)p(pt(i,j+1,1),x+G*d/(d-f),z+G);if(a>0!==d>0)p(pt(i,j,0),x,z+G*a/(a-d));for(let q=0;q+1<P.length;q+=2)add(P[q],P[q+1]);}
  const vis=new Set(),cad=[];for(const s of seg.keys()){if(vis.has(s))continue;const l=[];let a=s;while(a&&!vis.has(a)){vis.add(a);l.push(pos.get(a));a=seg.get(a).find(b=>!vis.has(b));}cad.push(l);}
  cad.sort((a,b)=>b.length-a.length);const L=l=>M.comp(l.concat([l[0]]));o.costa_principal_km=+(L(cad[0])/1000).toFixed(1);o.costa_total_km=+(cad.reduce((s,l)=>s+L(l),0)/1000).toFixed(1);
  o.ilhas_maiores=cad.filter(l=>L(l)>1500).length-1;o.ilhotas=cad.filter(l=>L(l)>150&&L(l)<=1500).length;
  /* trecho liso: janelas de 1 km de costa que se afastam menos de 60 m da corda */
  {const l=cad[0],m=[];let ac=0,last=l[0];m.push(l[0]);for(const p of l){ac+=hyp(p[0]-last[0],p[1]-last[1]);last=p;if(ac>=50){m.push(p);ac=0;}}let lis=0,pior=1e9,on;for(let i=0;i<m.length;i++){const a=m[i],b=m[(i+20)%m.length],ux=b[0]-a[0],uz=b[1]-a[1],l2=ux*ux+uz*uz||1;let d=0;for(let q=1;q<20;q++){const p=m[(i+q)%m.length];d=Math.max(d,Math.abs((p[0]-a[0])*uz-(p[1]-a[1])*ux)/Math.sqrt(l2));}if(d<60)lis++;if(d<pior){pior=d;on=a.map(Math.round);}}o.costa_lisa={janelas:m.length,lisas:lis,pior_m:Math.round(pior),onde:on};}
  /* biomas: parte da terra, vizinhos proibidos e largura da mistura */
  const cont=BI.map(()=>0),viz={},prox=(n,p)=>{const k=Math.round((p[1]-GZ)/G)*NX+Math.round((p[0]-GX)/G);return W[n][k];};let bord=0,dura=0;
  for(let j=1;j<NZ-1;j++)for(let i=1;i<NX-1;i++){const k=j*NX+i,a=dom[k];if(a<0)continue;cont[a]++;for(const d of[1,NX]){const b=dom[k+d];if(b<0||b===a)continue;const v=[BI[a],BI[b]].sort().join('-');viz[v]=(viz[v]||0)+1;bord++;if(Math.abs(W[BI[a]][k]-W[BI[a]][k+d])>.2)dura++;}}
  o.parte={};BI.forEach((q,t)=>o.parte[q]=+(cont[t]/n*100).toFixed(1));o.vizinhos=viz;o.troca_dura=bord?+(dura/bord*100).toFixed(1):0;
  /* clima: frio do norte e da altura; chuva que vem do mar com o vento de noroeste e se gasta na serra; o calor seca o chão */
  const chuva=new Float32Array(NX*NZ);for(let j=0;j<NZ;j++)chuva[j*NX]=1;for(let i=1;i<NX;i++)for(let j=0;j<NZ;j++){const k=j*NX+i,v=Math.max(0,j-.5),a=v|0,f=v-a,le=A=>A[a*NX+i-1]*(1-f)+A[Math.min(NZ-1,a+1)*NX+i-1]*f;let u=le(chuva);if(S[k]<0)u=Math.min(1,u+.004);else u=Math.max(.05,u-.0018*u-u*Math.max(0,H[k]-le(H))*.0011);chuva[k]=u;}
  const cl_={};for(const q of BI)cl_[q]=[0,0,0,0];for(let k=0;k<NX*NZ;k++){if(dom[k]<0)continue;const z=GZ+(k/NX|0)*G,q=cl_[BI[dom[k]]];q[0]++;q[1]+=9+z*.0017-H[k]*.02;q[2]+=chuva[k];q[3]+=H[k];}
  o.clima={};for(const q of BI)if(cl_[q][0])o.clima[q]={graus:+(cl_[q][1]/cl_[q][0]).toFixed(1),umidade:+(cl_[q][2]/cl_[q][0]).toFixed(2),altura:Math.round(cl_[q][3]/cl_[q][0])};for(const q in o.clima)o.clima[q].agua_no_chao=Math.round(o.clima[q].umidade/(o.clima[q].graus+10)*1000);
  /* cidades: o que há num raio de 1 km e a distância do mar */
  o.cidades={};for(const c in C){const[x,z]=C[c],q={};let t=0;for(let a=-990;a<=990;a+=90)for(let b=-990;b<=990;b+=90){if(hyp(a,b)>1000)continue;t++;if(M.costa(x+a,z+b)<=0){q.mar=(q.mar||0)+1;continue;}for(const n of BI){const v=M.peso(n,x+a,z+b);if(v>.02)q[n]=(q[n]||0)+v;}}for(const n in q){q[n]=Math.round(q[n]/t*100);if(q[n]<4)delete q[n];}o.cidades[c]={mar_m:Math.round(M.costa(x,z)),arredor:q};}
  /* estradas */
  const est=(q)=>{let mar=0,inc=0,reto=0,cur=0;const P=[];let ac=0,l=q.p[0];for(const p of q.p){ac+=hyp(p[0]-l[0],p[1]-l[1]);l=p;if(!P.length||ac>=30){P.push(p);ac=0;}}for(let i=1;i<P.length;i++){if(M.costa(...P[i])<20)mar++;const d=hyp(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1])||1;inc=Math.max(inc,Math.abs(M.alt(...P[i])-M.alt(...P[i-1]))/d);if(i>1){const a=Math.atan2(P[i][1]-P[i-1][1],P[i][0]-P[i-1][0]),b=Math.atan2(P[i-1][1]-P[i-2][1],P[i-1][0]-P[i-2][0]);let e=Math.abs(a-b);if(e>Math.PI)e=6.2832-e;if(e<.035){cur+=d;reto=Math.max(reto,cur);}else cur=0;}}const bs=[];for(const p of P){const b=M.bioma(...p);if(bs[bs.length-1]!==b)bs.push(b);}return{km:+(M.comp(q.p)/1000).toFixed(1),min:Math.round(M.comp(q.p)/4.3/60),no_mar:mar,rampa:+inc.toFixed(2),reto_m:Math.round(reto),passa:bs.join('>')};};
  o.estradas={};for(const q of M.E)o.estradas[q.n+(q.nova?' (nova)':'')]=est(q);o.trilhas={};for(const q of M.T)o.trilhas[q.n]=est(q);
  o.ruinas_no_mar=M.RU.filter(q=>q[0]!=='naufrágio'&&M.costa(q[1],q[2])<25).map(q=>q[0]+' '+Math.round(M.costa(q[1],q[2])));
  /* o que funciona hoje e seria tocado: chão a até 500 m das cidades e 250 m das estradas do jogo */
  {let t=0,m=0,mx=0;const P=[];for(const r of Object.values(D.R))for(let i=0;i<r.length;i+=6)P.push([r[i],250]);const F=[[0,0],[-1885,-1595],[2000,-1680],[-3350,62],[-300,2196],[2560,1980]];for(const f of F)P.push([f,500]);for(const[p,r]of P)for(let a=-r;a<=r;a+=100)for(let b=-r;b<=r;b+=100){if(hyp(a,b)>r)continue;t++;const e=Math.abs(M.alt(p[0]+a,p[1]+b)-Math.max(M.hoje(p[0]+a,p[1]+b),0));if(e>6){m++;mx=Math.max(mx,e);}}o.chao_de_hoje={pontos:t,mudam:m,maior_m:Math.round(mx)};}
  return o;};
