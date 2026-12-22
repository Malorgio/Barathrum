/* ARREDORES, MAPA DA FASE 1: o papel, o relevo e as estradas de cada prancha.
   Lê o mapa aprovado da ilha (previas/ilha-mapa/geo.js, plano B). Metros da ilha: x leste, z sul. */
window.BASE=(M,cid,R,T)=>{/* R = meia largura em metros; T = lado em px */
  const{ss,mix,cl,noise,fbm,BI}=M,[cx,cz]=cid,E=T/(2*R),c=document.createElement('canvas');c.width=c.height=T;const g=c.getContext('2d'),X=x=>(x-cx+R)*E,Y=z=>(z-cz+R)*E;
  const COR={gelo:[228,229,224],pinho:[122,130,96],mata:[150,152,94],capim:[190,180,114],seco:[204,182,124],cinza:[160,152,144],brejo:[132,140,118],areia:[220,186,126]};
  const w=T>>1,I=new ImageData(w,w),p=I.data;
  /* altura suavizada: a grade do mapa é de 30 m */
  const alt=(x,z)=>{let s=0,n=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const k=(2-Math.abs(a))*(2-Math.abs(b));s+=M.alt(x+a*22,z+b*22)*k;n+=k;}return s/n;};
  const N=Math.ceil(R*2/12)+3,H=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++)H[j*N+i]=alt(cx-R+(i-1)*12,cz-R+(j-1)*12);
  const h=(x,z)=>{const u=cl((x-cx+R)/12+1,0,N-1.001),v=cl((z-cz+R)/12+1,0,N-1.001),i=u|0,j=v|0,a=u-i,b=v-j,k=j*N+i;return mix(mix(H[k],H[k+1],a),mix(H[k+N],H[k+N+1],a),b);};
  for(let j=0;j<w;j++)for(let i=0;i<w;i++){const x=cx-R+i*2/E,z=cz-R+j*2/E,k=(j*w+i)*4,s=M.costa(x,z),lg=M.noLago(x,z),f=fbm(i*.012+cx,j*.012+cz,5),gr=noise(i*.9,j*.9)-.5;
    let q=[226,204,160].map((v,e)=>v+(f-.5)*[50,54,58][e]+gr*9);const agua=s<0||lg>0;
    if(!agua){let t=[0,0,0],sm=0;for(const n of BI){const v=M.peso(n,x,z);sm+=v;for(let e=0;e<3;e++)t[e]+=COR[n][e]*v;}const e=14,lz=cl(1+((h(x+e,z)-h(x-e,z))*.9+(h(x,z+e)-h(x,z-e))*.55)*.017,.66,1.2);q=q.map((v,e)=>mix(v,(t[e]/(sm||1)+(f-.5)*40+gr*12)*lz,.80));}
    else{const d=Math.max(-s,lg);q=q.map((v,e)=>mix(v,[136,156,154][e]+(f-.5)*26,.36+.34*ss(0,260,d)));}
    p[k]=q[0];p[k+1]=q[1];p[k+2]=q[2];p[k+3]=255;}
  const t=document.createElement('canvas');t.width=t.height=w;t.getContext('2d').putImageData(I,0,0);g.imageSmoothingQuality='high';g.drawImage(t,0,0,T,T);
  /* curvas de nível a cada 10 m, mestra a cada 50; costa e lago no mesmo passo */
  const linha=(F,n,e,col,o,P=12)=>{const K=Math.ceil(R*2/P);g.beginPath();for(let j=0;j<K;j++)for(let i=0;i<K;i++){const x=cx-R+i*P,z=cz-R+j*P,a=F(x,z)-n,b=F(x+P,z)-n,d=F(x,z+P)-n,f=F(x+P,z+P)-n,m=(a>0)+(b>0)+(d>0)+(f>0);if(!m||m===4)continue;const Q=[];if(a>0!==b>0)Q.push([x+P*a/(a-b),z]);if(b>0!==f>0)Q.push([x+P,z+P*b/(b-f)]);if(d>0!==f>0)Q.push([x+P*d/(d-f),z+P]);if(a>0!==d>0)Q.push([x,z+P*a/(a-d)]);for(let q=0;q+1<Q.length;q+=2){g.moveTo(X(Q[q][0]),Y(Q[q][1]));g.lineTo(X(Q[q+1][0]),Y(Q[q+1][1]));}}g.globalAlpha=o;g.strokeStyle=col;g.lineWidth=e;g.stroke();g.globalAlpha=1;};
  let lo=1e9,hi=-1e9;for(const v of H){lo=Math.min(lo,v);hi=Math.max(hi,v);}const seco=(x,z)=>M.costa(x,z)<4||M.noLago(x,z)>0?-1e3:h(x,z);
  for(let n=Math.ceil(Math.max(lo,1)/10)*10;n<hi;n+=10)linha(seco,n,n%50?1:1.7,'#5b4229',n%50?.20:.36);
  linha(M.costa,0,4,'#3a281b',.9);linha(M.costa,-30,1.4,'#4d5a55',.4);linha(M.costa,-70,1.2,'#4d5a55',.25);linha(M.noLago,0,4,'#3a281b',.9);linha(M.noLago,28,1.4,'#4d5a55',.4);linha(M.noLago,64,1.2,'#4d5a55',.25);
  g.lineCap=g.lineJoin='round';const cam=(P,e,col,d=[])=>{g.setLineDash(d);g.beginPath();P.forEach(([a,b],i)=>i?g.lineTo(X(a),Y(b)):g.moveTo(X(a),Y(b)));g.lineWidth=e;g.strokeStyle=col;g.stroke();g.setLineDash([]);};
  for(const[,P]of M.RIOS.concat([['c',M.CANAL]])){cam(P,13,'#3a281b');cam(P,9,'#86a5a8');}
  return{c,g,X,Y,E,h,cam,lo,hi};};
