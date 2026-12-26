/* Esculpe as serras em volta de Aldermere, fora do jogo. Lê o relevo tirado do próprio jogo (1024 x 1024, 2.200 m de lado) e devolve:
   relevo.bin  altura da serra em anel (NA+1 x NR+1, 16 bits)     pele.bmp  R,G normal; B neve      veio.bmp  R água que escorre; G sombra de fenda; B mata
   uso: jsc esculpe.js -- pasta-com-anel.u16,chao.u16,estr.u8,neve.u8 saida */
const [ENT,SAI,SX,SZ]=arguments,CX=+SX||0,CZ=+SZ||0,SUL=CZ>0,N=1024,M=1100,C=2*M/N,le=(f)=>readFile(ENT+'/'+f,'binary'),u16=f=>{const b=le(f);return new Uint16Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length));};
const cl=(x,a,b)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t);},mix=(a,b,t)=>a+(b-a)*t;
let sem=71231;const rnd=()=>(sem=(sem*16807)%2147483647)/2147483647;
const T=new Float32Array(65536);for(let i=0;i<65536;i++)T[i]=rnd();
const ru=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v),g=(p,q)=>T[((q&255)<<8)|(p&255)];return mix(mix(g(i,j),g(i+1,j),a),mix(g(i,j+1),g(i+1,j+1),a),b);};
const fb=(x,y,o)=>{let s=0,a=.5,w=0;for(let k=0;k<o;k++){s+=a*ru(x,y);w+=a;a*=.5;x=x*2.03+17.1;y=y*2.03+9.7;}return s/w;};
const A=SUL?new Uint16Array(N*N):u16('anel.u16'),G=u16('chao.u16'),ES=le('estr.u8'),NV=SUL?new Uint8Array(N*N).fill(255):le('neve.u8'),H=new Float32Array(N*N),K=new Float32Array(N*N),X=i=>CX+(i+.5)*C-M,Z=j=>CZ+(j+.5)*C-M;
/* ao norte valem os picos aprovados (anel); de z 20 em diante, o chão de verdade */
for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,g=G[k]/80-60,a=A[k]?A[k]/80-60:g;H[k]=mix(a,g,ss(10,60,Z(j)));}
const H0=H.slice();
const es=(i,j)=>{const x=cl(i/4-.5,0,254.99),y=cl(j/4-.5,0,254.99),a=x|0,b=y|0,u=x-a,v=y-b;return mix(mix(ES[b*256+a],ES[b*256+a+1],u),mix(ES[b*256+256+a],ES[b*256+257+a],u),v);};
const inc=(F,i,j)=>{const a=cl(i-1,0,N-1),b=cl(i+1,0,N-1),c=cl(j-1,0,N-1),d=cl(j+1,0,N-1);return[(F[j*N+b]-F[j*N+a])/((b-a)*C),(F[d*N+i]-F[c*N+i])/((d-c)*C)];};
const borra=(F,r)=>{const O=new Float32Array(N*N),P=new Float32Array(N*N);for(let q=0;q<2;q++){const s=q?P:F;for(let j=0;j<N;j++){let a=0;for(let i=-r;i<=r;i++)a+=s[j*N+cl(i,0,N-1)];for(let i=0;i<N;i++){O[j*N+i]=a/(2*r+1);a+=s[j*N+cl(i+r+1,0,N-1)]-s[j*N+cl(i-r,0,N-1)];}}
  for(let i=0;i<N;i++){let a=0;for(let j=-r;j<=r;j++)a+=O[cl(j,0,N-1)*N+i];for(let j=0;j<N;j++){P[j*N+i]=a/(2*r+1);a+=O[cl(j+r+1,0,N-1)*N+i]-O[cl(j-r,0,N-1)*N+i];}}}return P;};
/* a oeste, entre z 130 e 235, o relevo do jogo tem um degrau reto: a serra passa por cima dele em encosta */
if(!SUL){const J=z=>Math.round((z+M)/C-.5),j0=J(128),j1=J(238);for(let i=0;i<N;i++){const p=ss(-235,-330,X(i));if(!p)continue;let u0=0,u1=0,un=0;for(let q=-26;q<=26;q++){const e=cl(i+q,0,N-1);u0+=H0[(j0-3)*N+e];u1+=H0[(j1+3)*N+e];un++;}u0/=un;u1/=un;for(let j=j0;j<=j1;j++){const t=(j-j0)/(j1-j0);H[j*N+i]=mix(H[j*N+i],mix(mix(H0[j0*N+i],u0,ss(0,.3,t)),mix(H0[j1*N+i],u1,ss(1,.7,t)),t*t*(3-2*t)),p);}}}
H0.set(H);
/* onde se pode mexer: longe da estrada, fora da vila, em encosta alta */
const HB=borra(H,6),VX=Math.sin(8*Math.PI/180),VZ=Math.cos(8*Math.PI/180);
for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,x=X(i),z=Z(j),r=Math.hypot(x,z),g=inc(HB,i,j),s=Math.hypot(g[0],g[1]);K[k]=ss(230,340,r)*ss(45,150,es(i,j))*ss(20,80,H[k])*ss(.10,.42,s)*(SUL?ss(1000,1060,r)*ss(1090,1030,Math.max(Math.abs(x-CX),Math.abs(z-CZ))):1-ss(1000,1060,r));
  const t=x*VX-z*VZ,l=x*VZ+z*VX;if(t>150&&t<880){const q=Math.abs(l-(24*Math.sin(t*.0105+.6)+9*Math.sin(t*.029+2.1))*.8),lg=t<650?58+(t-196)*.11:16;K[k]*=ss(lg+4,lg+60,q);}}
const F=new Float32Array(N*N);
const desliza=(h,kk,n,c,tal,t)=>{for(;t--;)for(let j=1;j<n-1;j++)for(let i=1;i<n-1;i++){const k=j*n+i;if(kk[k]<.05)continue;let b=0,q=0;for(const m of[1,-1,n,-n]){const d=h[k]-h[k+m];if(d>b){b=d;q=m;}}const e=b-c*tal;if(e>0){const m=e*.22*kk[k];h[k]-=m;h[k+q]+=m;}}};
/* rio: acha para onde cada ponto escorre (enchendo as poças), soma a bacia de cima e cava conforme a água que passa (lei da potência do rio, conta implícita, estável) */
const rio=(h,kk,n,c,voltas,forca,f)=>{const NN=n*n,rec=new Int32Array(NN),ord=new Int32Array(NN),ar=new Float32Array(NN),W=new Float32Array(NN),hp=new Int32Array(NN+1),vi=new Uint8Array(NN),V=[1,-1,n,-n,n+1,n-1,-n+1,-n-1],D=[1,1,1,1,1.414,1.414,1.414,1.414];
  for(let t=0;t<voltas;t++){let m=0,o=0;vi.fill(0);
    const poe=k=>{let i=++m;while(i>1){const q=i>>1;if(W[hp[q]]<=W[k])break;hp[i]=hp[q];i=q;}hp[i]=k;},tira=()=>{const r=hp[1],k=hp[m--];let i=1;for(;;){let q=i*2;if(q>m)break;if(q<m&&W[hp[q+1]]<W[hp[q]])q++;if(W[hp[q]]>=W[k])break;hp[i]=hp[q];i=q;}hp[i]=k;return r;};
    /* sai pela borda e pelo chão que não se mexe */
    for(let k=0;k<NN;k++){const i=k%n,j=k/n|0;if(i<1||j<1||i>n-2||j>n-2||kk[k]<.03){W[k]=h[k];rec[k]=k;vi[k]=1;let b=0;if(i<1||j<1||i>n-2||j>n-2)b=1;else for(let q=0;q<4;q++)if(kk[k+V[q]]>=.03)b=1;if(b)poe(k);else ord[o++]=k;}}
    while(m){const k=tira();ord[o++]=k;const i=k%n,j=k/n|0;if(i<1||j<1||i>n-2||j>n-2)continue;for(let q=0;q<8;q++){const e=k+V[q];if(vi[e])continue;vi[e]=1;rec[e]=k;W[e]=Math.max(h[e],W[k]+1e-3);poe(e);}}
    /* quem escorre: o vizinho mais íngreme, quando há */
    for(let u=0;u<o;u++){const k=ord[u];if(rec[k]===k)continue;let b=0;for(let q=0;q<8;q++){const e=k+V[q],d=(W[k]-W[e])/D[q];if(d>b){b=d;rec[k]=e;}}}
    ar.fill(c*c);for(let u=o-1;u>=0;u--){const k=ord[u];if(rec[k]!==k)ar[rec[k]]+=ar[k];}
    if(t===voltas-1&&f)f.set(ar);
    for(let u=0;u<o;u++){const k=ord[u],r=rec[k];if(r===k||h[r]>=h[k])continue;const g=forca*kk[k]*Math.pow(ar[k],.45)/c;h[k]=(h[k]+g*h[r])/(1+g);}
    desliza(h,kk,n,c,SUL?2.7:1.55,2);}};
/* três escalas: o vale, a ravina, o sulco. Cada uma parte do que a anterior deixou */
for(const[n,on,am,o,vt,fo]of[[256,.0058,70,3,26,.030],[512,.0150,20,3,9,.022],[1024,.045,5,3,4,.016]]){
  const q=N/n,c=C*q,h=new Float32Array(n*n),kk=new Float32Array(n*n);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){let a=0,b=0;for(let y=0;y<q;y++)for(let x=0;x<q;x++){a+=H[(j*q+y)*N+i*q+x];b+=K[(j*q+y)*N+i*q+x];}h[j*n+i]=a/q/q;kk[j*n+i]=b/q/q;}
  const h0=h.slice();
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=j*n+i;if(!kk[k])continue;const x=CX+(i+.5)*c-M,z=CZ+(j+.5)*c-M,w=(fb(x*on*.7+31,z*on*.7,2)-.5)*.9;h[k]+=kk[k]*(SUL&&n===256?am*(1+1.5*ss(150,380,h0[k])):am)*ss(15,190,h0[k])*(1-Math.abs(fb(x*on+3+w,z*on+8-w,o)*2-1)-.68)*1.5;}
  rio(h,kk,n,c,vt,fo,n===N?F:null);desliza(h,kk,n,c,SUL?2.8:n===N?1.9:1.6,8);
  for(let k=0;k<n*n;k++)h[k]-=h0[k];
  if(q===1)for(let k=0;k<N*N;k++)H[k]+=h[k];
  else{const D=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=cl((i+.5)/q-.5,0,n-1.01),b=cl((j+.5)/q-.5,0,n-1.01),e=a|0,f=b|0,u=ss(0,1,a-e)*.5+(a-e)*.5,v=ss(0,1,b-f)*.5+(b-f)*.5,k=f*n+e;D[j*N+i]=mix(mix(h[k],h[k+1],u),mix(h[k+n],h[k+n+1],u),v);}const Z=borra(D,q>2?2:1);for(let k=0;k<N*N;k++)H[k]+=Z[k];}}
/* estrato: degraus baixos e inclinados, só onde a parede é a pique */
for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i;if(!K[k])continue;const x=X(i),z=Z(j),g=inc(H,i,j),e=(H[k]+x*.16-z*.09)/15+fb(x*.006,z*.006,3)*3.4,f=e-Math.floor(e);H[k]+=K[k]*(ss(.5,.8,f)-f)*2.4*ss(.95,1.45,Math.hypot(g[0],g[1]));}
for(let k=0;k<N*N;k++)H[k]=H0[k]+cl(H[k]-H0[k],SUL?-130:-60,SUL?130:60);
/* o que a serra mostra */
const B1=borra(H,3),B2=borra(H,12),FF=borra(F,1),pele=new Uint8Array(N*N*3),veio=new Uint8Array(N*N*3);
for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,o=((N-1-j)*N+i)*3,x=X(i),z=Z(j),[gx,gz]=inc(H,i,j),s=Math.hypot(gx,gz),l=Math.hypot(gx,1,gz);
  const sul=gz/Math.max(s,.05),n1=fb(x*.014,z*.014,4)-.5,n2=fb(x*.06+5,z*.06,3)-.5,con=B2[k]-H[k],fen=B1[k]-H[k],nv=mix(NV[k]/255||1,1,ss(20,60,z));
  /* neve: sobe para o sol, desce para a sombra e para as fendas; em parede não para. gz>0: a encosta olha para o norte (z-) */
  let ne=ss(128,215,H[k]+n1*85+38*cl(sul,-1,1)*ss(.2,.7,s)+cl(con*3.2,-40,55))*ss(1.35,.72,s+n2*.5-cl(fen*.10,-.2,.3));
  const ag=cl((Math.log(1+FF[k])-3)/7.5,0,1);ne=Math.max(ne,ss(150,205,H[k])*ss(.45,.75,ag)*ss(1.9,1.2,s))*nv;
  /* mata: do pé até a linha das árvores, rareando; não segura em parede nem em leito de pedra */
  const ma=ss(172,98,H[k]+n1*95-22*sul)*ss(1.12,.72,s+n2*.35)*ss(9,26,H[k])*ss(.10,.24,s)*ss(210,300,Math.hypot(x,z))*ss(14,40,es(i,j))*(1-ne)*ss(.8,.6,ag);
  pele[o+2]=cl((-gx/l*.5+.5)*255,0,255);pele[o+1]=cl((-gz/l*.5+.5)*255,0,255);pele[o]=ne*255;
  veio[o+2]=ag*255;veio[o+1]=cl(128+con*3.4+fen*9,0,255);veio[o]=ma*255;}
const bmp=(f,d,n=N)=>{const h=new DataView(new ArrayBuffer(54)),t=54+n*n*3;h.setUint16(0,0x424d);h.setUint32(2,t,true);h.setUint32(10,54,true);h.setUint32(14,40,true);h.setInt32(18,n,true);h.setInt32(22,n,true);h.setUint16(26,1,true);h.setUint16(28,24,true);h.setUint32(34,n*n*3,true);const o=new Uint8Array(t);o.set(new Uint8Array(h.buffer));o.set(d,54);writeFile(SAI+'/'+f,o);};
bmp('pele.bmp',pele);bmp('veio.bmp',veio);
/* a altura no anel que o jogo desenha: o chão de verdade e, à parte, o quanto a escultura muda (o jogo só soma de longe) */
const NA=1080,NR=88,NV_=(NA+1)*(NR+1),R=new Uint16Array(NV_),DR=new Int16Array(NV_),am=(F,x,z)=>{const a=cl((x+M)/C-.5,0,N-1.01),b=cl((z+M)/C-.5,0,N-1.01),i=a|0,j=b|0,u=a-i,v=b-j,k=j*N+i;return mix(mix(F[k],F[k+1],u),mix(F[k+N],F[k+N+1],u),v);};
if(!SUL)for(let j=0;j<=NR;j++){const r=mix(196,1050,Math.pow(j/NR,1.35));for(let i=0;i<=NA;i++){const a=i/NA*Math.PI*2,x=Math.cos(a)*r,z=Math.sin(a)*r,h=am(H0,x,z);R[j*(NA+1)+i]=Math.round((h+60)*80);DR[j*(NA+1)+i]=Math.round((am(H,x,z)-h)*80);}}
/* o mesmo, em grade de 8,6 m, para as outras malhas de longe */
const D2=new Int16Array(65536);for(let j=0;j<256;j++)for(let i=0;i<256;i++){let a=0;for(let y=0;y<4;y++)for(let x=0;x<4;x++){const k=(j*4+y)*N+i*4+x;a+=H[k]-H0[k];}D2[j*256+i]=Math.round(a/16*80);}
if(SUL)writeFile(SAI+'/relevo.bin',new Uint8Array(D2.buffer));else{const o=new Uint8Array(NV_*4+131072);o.set(new Uint8Array(R.buffer));o.set(new Uint8Array(DR.buffer),NV_*2);o.set(new Uint8Array(D2.buffer),NV_*4);writeFile(SAI+'/relevo.bin',o);}
/* prova: relevo com luz de lado, e as cores por cima */
const pv=new Uint8Array(N*N*3);for(let k=0;k<N*N;k++){const nx=(pele[k*3+2]/255-.5)*2,nz=(pele[k*3+1]/255-.5)*2,ny=Math.sqrt(Math.max(0,1-nx*nx-nz*nz)),lu=cl(nx*-.62+nz*-.35+ny*.62,.06,1),ne=pele[k*3]/255,ma=veio[k*3]/255;for(let c=0;c<3;c++){let b=[118,122,124][c];b=mix(b,[44,66,50][c],ma);b=mix(b,[238,230,226][c],ne);pv[k*3+c]=cl(b*lu*1.15,0,255);}}bmp('prova.bmp',pv);
let mx=0,md=0;for(let k=0;k<N*N;k++){const d=Math.abs(H[k]-H0[k]);md+=d;mx=Math.max(mx,d);}print('mudou no máximo',mx.toFixed(1),'m; média',(md/N/N).toFixed(2));
