/* Grava o mapa aprovado (previas/ilha-mapa, plano B) como dado do jogo e acha o traçado das quatro estradas novas.
   uso: ELECTRON_RUN_AS_NODE=1 <electron> grava.js   (da raiz do repositório) */
const fs=require('fs'),path=require('path'),M_=path.join(__dirname,'../ilha-mapa/'),window=globalThis;
window.window=window;
(0,eval)(fs.readFileSync(M_+'dados.js','utf8'));
/* o relevo gravado não desce para a praia: quem faz a orla e a falésia é o jogo (16j) */
let g=fs.readFileSync(M_+'geo.js','utf8');const a='hj*ss(0,260,s)*(1-.88*pl),c*ss(0,220,s)';if(!g.includes(a))throw 'geo.js mudou';
g=g.replace(a,'Math.max(hj,ss(60,500,s)*0)*(1-.88*pl),c');(0,eval)(g);
const M=GEO(DADOS,'B'),{hyp,ss,mix,cl,G,GX,GZ,NX,NZ,S,BI,C,costa,peso,noLago,fbm}=M;
let H=M.H;
/* amacia uma vez: o relevo veio de pontos a 60 m */
const am=A=>{const o=new Float32Array(A.length);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){let s=0,w=0;for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const u=i+c,v=j+b;if(u<0||v<0||u>=NX||v>=NZ)continue;const k=v*NX+u;if(S[k]<-40&&S[j*NX+i]>0)continue;const p=(b?1:2)*(c?1:2);s+=A[k]*p;w+=p;}o[j*NX+i]=w?s/w:A[j*NX+i];}return o;};
H=am(H);
/* a emenda reta entre as cunhas de Ferrugal e de Aurelia, ao norte da vila, vira encosta contínua (a serra miúda o jogo põe) */
{const o=H.slice();for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=GX+i*G,z=GZ+j*G,w=ss(-1000,-1250,z)*ss(-3900,-3500,z)*ss(-260,-130,x)*ss(470,340,x);if(w<=0||S[j*NX+i]<60)continue;const L=(X,q)=>{let s=0;for(let d=-3;d<=3;d++)s+=H[(j+d)*NX+Math.round((X-GX)/G)+(d&1)*q];return s/7;};const t=ss(-260,470,x);o[j*NX+i]=mix(H[j*NX+i],mix(L(-290,-1),L(500,1),t)+(M.noise(x*.004,z*.004)-.5)*60,w);}H=o;}const alt=(x,z)=>M.ler(H,x,z);
/* ---- estradas: grade de 30 m, 16 rumos, rampa cara acima de 1 em 8; perto do traçado aprovado ---- */
const V={Ferrugal:{F0:[-1885,-1595],U:[-.698,-.716]},Aurelia:{F0:[2000,-1680],U:[.848,-.53]},Derradeira:{F0:[-3350,62],U:[-1,-.012]},Ukhumar:{F0:[2560,1980],U:[.7739,.6333]}};
const R={},dist=(P,x,z)=>{let m=1e9;for(const p of P){const d=hyp(p[0]-x,p[1]-z);if(d<m)m=d;}return m;};
const V16=[];for(let y=-2;y<3;y++)for(let x=-2;x<3;x++)if((x||y)&&(Math.abs(x)+Math.abs(y)!==4)&&!(Math.abs(x)===2&&y===0)&&!(x===0&&Math.abs(y)===2))V16.push([x,y,hyp(x,y)*G]);
for(const n in V){const v=V[n],l=hyp(...v.U),U=v.U.map(a=>a/l),F=C[n],velha=M.E.find(e=>e.n==='Aldermere a '+n&&!e.nova),nova=M.E.find(e=>e.n==='Aldermere a '+n&&e.nova).p;
  const a=velha.p[velha.p.length-1],b=[F[0]-U[0]*520,F[1]-U[1]*520],id=p=>Math.round((p[1]-GZ)/G)*NX+Math.round((p[0]-GX)/G);
  const cu=new Float32Array(NX*NZ).fill(1e6);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=GX+i*G,z=GZ+j*G,k=j*NX+i;if(S[k]<130||noLago(x,z)>-130)continue;const d=dist(nova,x,z);if(d>1300)continue;const vol=hyp(x,z)<1420?40:0;
    cu[k]=1+1.2*ss(400,1300,d)+1.2*peso('brejo',x,z)+1.6*ss(.40,.64,fbm(x*.0019+2,z*.0019,3))+2*ss(420,150,S[k])+vol+6*ss(620,380,hyp(x-F[0],z-F[1]));}
  const tenta=PEN=>{const A=id(a),B=id(b),D=new Float64Array(NX*NZ).fill(1e15),P=new Int32Array(NX*NZ).fill(-1),q=[[0,A]];D[A]=0;cu[A]=1;cu[B]=1;const bx=B%NX,bz=B/NX|0;
  const poe=e=>{let i=q.push(e)-1;while(i){const p=(i-1)>>1;if(q[p][0]<=e[0])break;q[i]=q[p];i=p;}q[i]=e;},tira=()=>{const t=q[0],e=q.pop();if(q.length){let i=0;for(;;){let c=2*i+1;if(c>=q.length)break;if(c+1<q.length&&q[c+1][0]<q[c][0])c++;if(q[c][0]>=e[0])break;q[i]=q[c];i=c;}q[i]=e;}return t;};
  const feito=new Uint8Array(NX*NZ);while(q.length){const[,k]=tira();if(feito[k])continue;feito[k]=1;if(k===B)break;const i=k%NX,j=k/NX|0;for(const[x,y,L]of V16){const u=i+x,w=j+y;if(u<0||w<0||u>=NX||w>=NZ)continue;const m=w*NX+u;if(cu[m]>1e5)continue;const r=Math.abs(H[m]-H[k])/L,e=D[k]+L*cu[m]*(1+2*r+PEN*Math.max(0,r-.11)**1.5);if(e<D[m]){D[m]=e;P[m]=k;poe([e+hyp(u-bx,w-bz)*G,m]);}}}
  let o=[];for(let k=B;k>=0;k=P[k])o.push([GX+(k%NX)*G,GZ+(k/NX|0)*G]);o.reverse();
  /* tira a escadinha da grade sem perder a volta que desvia do morro */
  for(let t=0;t<4;t++)o=o.map((p,i)=>i&&i<o.length-1?[(o[i-1][0]+2*p[0]+o[i+1][0])/4,(o[i-1][1]+2*p[1]+o[i+1][1])/4]:p);
  const r=[];let ac=0;for(let i=1;i<o.length-1;i++){ac+=hyp(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]);if(ac>110){r.push(o[i].map(Math.round));ac=0;}}
  if(hyp(r[r.length-1][0]-b[0],r[r.length-1][1]-b[1])<90)r.pop();
  /* o corte que o jogo vai fazer: a mesma conta de 16a (alisa 104 m, rampa 0,19) */
  const pf=[];{let ac2=0;for(let i=1;i<o.length;i++){const l=hyp(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]);for(let t=(4-ac2%4)%4;t<l;t+=4){const u=t/l;pf.push(alt(mix(o[i-1][0],o[i][0],u),mix(o[i-1][1],o[i][1],u)));}ac2+=l;}}
  const n_=pf.length,sm_=pf.map((_,i)=>{let q=0,c=0;for(let k=-26;k<=26;k+=2){q+=pf[cl(i+k,0,n_-1)];c++;}return q/c;}),lo=sm_.slice(),hi=sm_.slice(),g_=.76;for(let i=1;i<n_;i++){lo[i]=Math.min(lo[i],lo[i-1]+g_);hi[i]=Math.max(hi[i],hi[i-1]-g_);}for(let i=n_-2;i>=0;i--){lo[i]=Math.min(lo[i],lo[i+1]+g_);hi[i]=Math.max(hi[i],hi[i+1]-g_);}
  let corte=0,aterro=0;for(let i=0;i<n_;i++){const h=(lo[i]+hi[i])/2;corte=Math.max(corte,pf[i]-h);aterro=Math.max(aterro,h-pf[i]);}
  return{o,r,corte,aterro};};
  let T=null;for(const PEN of[60,300,1200,4000]){const q=tenta(PEN);if(!T||q.corte+q.aterro*.6<T.corte+T.aterro*.6-4){T=q;T.PEN=PEN;}}const{o,r}=T;
  let rm=0,c=0,Lt=0;for(let i=1;i<o.length;i++){const l=hyp(o[i][0]-o[i-1][0],o[i][1]-o[i-1][1]),d=Math.abs(alt(...o[i])-alt(...o[i-1]))/(l||1);Lt+=l;rm=Math.max(rm,d);if(d>.18)c+=l;}
  let sm=0,sn=0,mi=1e9;for(let y=-100;y<=100;y+=25)for(let x=-100;x<=100;x+=25){const h=alt(F[0]+x,F[1]+z0(y));sm+=h;sn++;mi=Math.min(mi,costa(F[0]+x,F[1]+y));}
  R[n]={F0:v.F0,F,M:r};console.log(n,'km novo',(Lt/1000).toFixed(2),'rampa máx',rm.toFixed(2),'m acima de .18:',Math.round(c),'corte',T.corte|0,'aterro',T.aterro|0,'(PEN',T.PEN+')','| sítio: alt média',(sm/sn).toFixed(0),'mar a',mi.toFixed(0));}
function z0(y){return y;}
/* ---- rios: perto do traço do mapa, sempre procurando o fundo do vale ---- */
const RJ=[];/* o do Maciço nasce na vertente e corre pelo vale; a serra a leste de Salmoura (160 m, relevo aprovado) não se corta:
   ali ele some numa gruta. Nenhum dos dois acompanha estrada: só cruza */
/* o do Degelo cruza a estrada de Ferrugal onde ela está baixa, e chega lá longe do vale dela */
const VIA=[-2905,-1045],pE=(x,z)=>Math.min(...Object.values(R).map(e=>dist(e.M,x,z)));
for(const[n,P,q0,fim]of[[...M.RIOS[0]],[M.RIOS[1][0],M.RIOS[1][1],[1230,600],[1640,1500]]])for(const LR of q0?[420]:[800]){const cu=new Float32Array(NX*NZ).fill(1e6);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=GX+i*G,z=GZ+j*G,k=j*NX+i,d=dist(P,x,z);if(d<LR&&S[k]>60&&!(q0&&hyp(x,z)<1180))cu[k]=(1+2*ss(150,LR,d))*(1+5*ss(110,40,pE(x,z))+(q0?0:6*ss(360,200,Math.min(hyp(x-VIA[0],z-VIA[1])<260?999:pE(x,z)))));}
  const perna=(a_,z_)=>{  const id=p=>Math.round((p[1]-GZ)/G)*NX+Math.round((p[0]-GX)/G),A=id(a_),Z=id(z_),D=new Float64Array(NX*NZ).fill(1e15),pr=new Int32Array(NX*NZ).fill(-1),ab=new Set([A]);D[A]=0;cu[Z]=1;
  const mi=new Float32Array(NX*NZ).fill(1e6);mi[A]=H[A];while(ab.size){let k=-1,m=1e15;for(const q of ab)if(D[q]<m){m=D[q];k=q;}ab.delete(k);if(k===Z)break;const i=k%NX,j=k/NX|0;for(const[x,y,L]of V16){const m2=(j+y)*NX+i+x;if(cu[m2]===undefined||cu[m2]>1e5)continue;const cav=Math.max(0,H[m2]-mi[k]),e=D[k]+L*cu[m2]*(1+.02*cav+.004*cav*cav);if(e<D[m2]){D[m2]=e;mi[m2]=Math.min(mi[k],H[m2]);pr[m2]=k;ab.add(m2);}}}
  const o=[];for(let k=Z;k>=0;k=pr[k])o.push([GX+(k%NX)*G,GZ+(k/NX|0)*G]);o.reverse();return o;};
  let o=q0?perna(q0,fim):[...perna(P[0],VIA),...perna(VIA,P[P.length-1]).slice(1)];for(let t=0;t<3;t++)o=o.map((p,i)=>i&&i<o.length-1?[(o[i-1][0]+2*p[0]+o[i+1][0])/4,(o[i-1][1]+2*p[1]+o[i+1][1])/4]:p);
  let mn=1e9,fundo=0;for(const p of o){const h=alt(...p);mn=Math.min(mn,h);fundo=Math.max(fundo,h-mn);}const jj=RJ.findIndex(q=>q[0]===n);const nota=fundo-(q0?o.length*.35:0);if(jj<0||nota<RJ[jj][3]){const R_=[n,o.map(p=>p.map(Math.round)),fundo,nota];if(jj<0)RJ.push(R_);else RJ[jj]=R_;}console.log(n,'corredor',LR,'nasce a',alt(...o[0])|0,'m, chega a',alt(...o[o.length-1])|0,'m; garganta mais funda',fundo|0,'m; pontos',o.length);}
fs.writeFileSync(path.join(__dirname,'rios.json'),JSON.stringify(RJ));
/* ---- os dados: S (dm), H (dm), depois 8 biomas a 60 m (0-255) ---- */
const N=NX*NZ,I=new Int16Array(2*N);for(let k=0;k<N;k++){I[k]=Math.round(cl(S[k],-3000,1300)*10);I[N+k]=Math.round(cl(H[k],-300,3000)*10);}
const bx=(NX+1)/2,bz=(NZ+1)/2,B8=new Uint8Array(8*bx*bz);BI.forEach((n,q)=>{for(let j=0;j<bz;j++)for(let i=0;i<bx;i++)B8[q*bx*bz+j*bx+i]=Math.round(M.W[n][2*j*NX+2*i]*255);});
fs.writeFileSync(path.join(__dirname,'ilha-mapa.bin'),Buffer.concat([Buffer.from(I.buffer),Buffer.from(B8.buffer)]));
let mn=1e9;for(let k=0;k<N;k++)mn=Math.min(mn,S[k]);
fs.writeFileSync(path.join(__dirname,'estradas.json'),JSON.stringify(R));console.log('S mínimo na grade',mn|0,'H máx',Math.max(...H.filter((h,i)=>S[i]>0))|0,'bytes',fs.statSync(path.join(__dirname,'ilha-mapa.bin')).size);
