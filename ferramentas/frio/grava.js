/* Esculpe a serra e grava assets/frio/relevo.bin + trilhas.json. Roda no jsc do macOS:
   jsc ferramentas/frio/desenho.js ferramentas/frio/grava.js -- base.bin saida/
   base.bin = quatro grades float32 tiradas do jogo sem este módulo: chão, distância à estrada, relevo do mapa, distância ao mar. */
const [ARQ,SAI]=(typeof scriptArgs!=='undefined'?scriptArgs:globalThis.arguments||[]);
const {X0,Z0,NX,NZ,ST}=G,N=NX*NZ,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);};
const h2=(i,j)=>{let n=Math.imul(i,374761393)+Math.imul(j,668265263)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296;};
const noise=(x,z)=>{const i=Math.floor(x),j=Math.floor(z);let a=x-i,b=z-j;a=a*a*a*(a*(a*6-15)+10);b=b*b*b*(b*(b*6-15)+10);return mix(mix(h2(i,j),h2(i+1,j),a),mix(h2(i,j+1),h2(i+1,j+1),a),b);};
const fbm=(x,z,o)=>{let s=0,a=.5,t=0;for(let i=0;i<o;i++){s+=a*noise(x+i*17.3,z-i*9.1);t+=a;a*=.5;x*=2.03;z*=2.03;}return s/t;};
let sem=7;const rnd=()=>{sem=sem+0x6D2B79F5|0;let t=Math.imul(sem^sem>>>15,1|sem);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const by=readFile(ARQ,'binary'),G0=typeof BASE!=='undefined'?BASE:G,N0=G0.NX*G0.NZ,fl=new Float32Array(by.buffer,by.byteOffset||0,N0*4),tira=q=>{const o=new Float32Array(N),a=Math.round((X0-G0.X0)/ST),b=Math.round((Z0-G0.Z0)/ST);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)o[j*NX+i]=fl[q*N0+(j+b)*G0.NX+i+a];return o;},B=tira(0),DE=tira(1),CO=tira(3);/* a base pode ser maior que o quadro */
/* distância ao que é da cidade */
const DC=new Float32Array(N).fill(1e4);if(OP.cid){for(let k=0;k<N;k++)if(CO[k]<-400)DC[k]=0;for(let r=0;r<2;r++){for(let j=1;j<NZ;j++)for(let i=1;i<NX-1;i++){const k=j*NX+i;DC[k]=Math.min(DC[k],DC[k-1]+ST,DC[k-NX]+ST,DC[k-NX-1]+ST*1.4,DC[k-NX+1]+ST*1.4);}for(let j=NZ-2;j>=0;j--)for(let i=NX-2;i>0;i--){const k=j*NX+i;DC[k]=Math.min(DC[k],DC[k+1]+ST,DC[k+NX]+ST,DC[k+NX+1]+ST*1.4,DC[k+NX-1]+ST*1.4);}}}
const t0=Date.now(),diz=s=>print(((Date.now()-t0)/1000).toFixed(1)+' s  '+s);
/* ---- vales: distância e cota do ponto mais perto, com o eixo entortado por ruído ---- */
const cr=(p,n)=>{const o=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push(b.map((_,q)=>q<2?.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t2+(3*b[q]-a[q]-3*c[q]+d[q])*t3):mix(b[q],c[q],t)));}}o.push(p[p.length-1].slice());return o;};
const EIXO=VALES.map((v,q)=>{const p=cr(v,14);p.forEach((a,i)=>{const e=Math.min(1,i/8,(p.length-1-i)/8),o=(noise(i*.11+q*7,q*3)-.5)*46*e;const b=p[Math.min(p.length-1,i+1)],c=p[Math.max(0,i-1)],l=hyp(b[0]-c[0],b[1]-c[1])||1;a[4]=-(b[1]-c[1])/l*o;a[5]=(b[0]-c[0])/l*o;});return p.map(a=>[a[0]+a[4],a[1]+a[5],a[2],a[3]]);});
const vale=(p,x,z,o)=>{let m=1e9;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],ux=b[0]-a[0],uz=b[1]-a[1],t=clamp(((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz||1),0,1),d=hyp(a[0]+ux*t-x,a[1]+uz*t-z);if(d<m){m=d;o[0]=d;o[1]=mix(a[2],b[2],t);o[2]=mix(a[3],b[3],t);o[3]=i+t;}}return o;};
/* ---- onde a serra é nova ---- */
const PL=typeof MACICOS!=='undefined'?MACICOS:[POL],TE=typeof TERRA!=='undefined'?TERRA:null;
const pol1=(POL,x,z)=>{let d=1e9,s=-1;for(let i=0,j=POL.length-1;i<POL.length;j=i++){const a=POL[j],b=POL[i],ux=b[0]-a[0],uz=b[1]-a[1],t=clamp(((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz),0,1);d=Math.min(d,hyp(a[0]+ux*t-x,a[1]+uz*t-z));if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])s=-s;}return d*s;},pol=(x,z)=>{let m=-1e9;for(const p of PL)m=Math.max(m,pol1(p,x,z));return m;};
const TURFA=OP.turfa||[1e6,1e6];
const H=new Float32Array(N),W=new Float32Array(N),SC=new Float32Array(N),VD=new Float32Array(N),PX=(i)=>X0+i*ST,o=[0,0,0,0];
for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=PX(i),z=Z0+j*ST,k=j*NX+i,wx=x+(fbm(x*.006,z*.006+3,3)-.5)*90,wz=z+(fbm(x*.006+9,z*.006,3)-.5)*90;
  let w=ss(-10,130,pol(x,z)+(noise(x*.012,z*.012)-.5)*50);const c=CO[k];let pr=ss(OP.mar[0],OP.mar[1],c)*ss(14,60,DE[k]);if(OP.cid)pr*=ss(OP.cid[0],OP.cid[1],DC[k]);for(const l of OP.limpa)pr*=ss(l[2],l[2]+46,hyp(x-l[0],z-l[1]));w*=pr;SC[k]=w;W[k]=TE?Math.max(w,pr*ss(-10,70,pol1(TE,x,z))):w;
  /* quanto o fundo do vale manda: a parede cresce em U */
  let v=1e9,cap=1e9,md=1e9,s=0,sw=0;for(const p of EIXO){vale(p,wx,wz,o);const e=Math.max(0,o[0]-o[2]);md=Math.min(md,o[0]-o[2]);if(o[0]>900)continue;const r=o[1]+e*.30+e*e*.0022,q=Math.exp(-r/14);s+=q*r;sw+=q;v=Math.min(v,r);cap=Math.min(cap,o[1]+e*(OP.cap+1.2*noise(x*.009+5,z*.009)));}
  if(sw>1e-30)v=s/sw-0;
  const alto=OP.alto+(fbm(x*.0032+4,z*.0032,3)-.5)*OP.var;let h=v<alto?v-(ss(alto-60,alto,v))*12:alto+(v-alto)*.02-12;
  /* picos: encosta mansa de um lado, paredão do outro, e aresta */
  for(const p of PICOS){const dx=wx-p.x,dz=wz-p.z,d=hyp(x-p.x,z-p.z)*.45+hyp(dx,dz)*.55;if(d>560)continue;const a=Math.atan2(dz,dx)-p.a*Math.PI/180,c1=.5-.5*Math.cos(a),q=mix(p.m,p.b,Math.pow(c1,1.6)),ar=1+.24*Math.sin(a*3+p.x)*(1-c1*.4),l=p.h-Math.max(0,d-13)*q*ar*(1-.42*ss(60,330,d))*mix(.74,1,ss(15,110,d*(1-.0*c1)+c1*200));if(l>h-20){const t=ss(-20,20,l-h);h=mix(h,l,t)+4*t*(1-t);}}
  h=Math.min(h,cap+6);
  const e=Math.max(0,md),nr=ss(10,90,e);/* crista e canaleta */
  const cx=x+(noise(x*.02,z*.02+5)-.5)*30,cz=z+(noise(x*.02+7,z*.02)-.5)*30,ri=1-Math.abs(fbm(cx*.0095+2,cz*.0095+8,4)*2-1);h+=nr*((ri-.72)*46+(fbm(x*.02,z*.02,3)-.5)*9)+(fbm(x*.03+3,z*.03,2)-.5)*2.4;
  /* prateleira: a rocha é de camadas inclinadas; umas se partem em degrau, outras não */
  const m=ss(.44,.62,fbm(x*.0055+21,z*.0055+2,3))*ss(14,60,e);if(m>0){const T=mix(15,27,noise(x*.002,z*.002+3)),t=(h+x*.05-z*.035+(fbm(x*.012,z*.012+7,2)-.5)*14)/T,f=t-Math.floor(t);h+=m*T*(ss(.30,.62,f)-f)*.92;}
  /* a casa de turfa fica onde está, e a serra se ajeita em volta */
  {const d=hyp(x-TURFA[0],z-TURFA[1]);h=mix(316.2+(noise(x*.03,z*.03)-.5)*2*ss(50,90,d),h,ss(66,170,d));W[k]*=ss(44,58,d);}
  /* costa: em cada trecho, paredão ou rampa */
  if(c<560){const kk=mix(...(OP.kk||[.32,2.2]),ss(.42,.6,noise(x*.008+3,z*.008)));h=Math.min(h,-4+Math.max(0,c-OP.mar[1]+(OP.rio?30:14))*kk);}
  H[k]=mix(B[k],h,w);VD[k]=md;}
diz('esculpida');
/* ---- água de degelo: 130 mil gotas abrem canaleta e deixam o fundo macio ---- */
{const dr=new Float32Array(N);for(let n=0;n<130000;n++){let x=2+rnd()*(NX-5),z=2+rnd()*(NZ-5),vx=0,vz=0,sp=1,wa=1,se=0;for(let it=0;it<60;it++){const i=x|0,j=z|0,a=x-i,b=z-j,k=j*NX+i;if(SC[k]<.2)break;const h00=H[k],h10=H[k+1],h01=H[k+NX],h11=H[k+NX+1],gx=(h10-h00)*(1-b)+(h11-h01)*b,gz=(h01-h00)*(1-a)+(h11-h10)*a,h=(h00*(1-a)+h10*a)*(1-b)+(h01*(1-a)+h11*a)*b;vx=vx*.12-gx*.88;vz=vz*.12-gz*.88;const l=hyp(vx,vz);if(l<1e-4)break;vx/=l;vz/=l;x+=vx;z+=vz;if(x<2||z<2||x>NX-4||z>NZ-4)break;const i2=x|0,j2=z|0,a2=x-i2,b2=z-j2,k2=j2*NX+i2,hn=(H[k2]*(1-a2)+H[k2+1]*a2)*(1-b2)+(H[k2+NX]*(1-a2)+H[k2+NX+1]*a2)*b2,dh=hn-h,cp=Math.max(-dh,.05)*sp*wa*1.1;
   let q;if(dh>0||se>cp){q=dh>0?Math.min(dh,se):(se-cp)*.28;se-=q;}else{q=-Math.min((cp-se)*.15,-dh*.5);se-=q;}q*=SC[k];for(const[u,g]of[[0,(1-a)*(1-b)],[1,a*(1-b)],[NX,(1-a)*b],[NX+1,a*b]])H[k+u]+=q*g;sp=Math.sqrt(Math.max(.04,sp*sp-dh*.35));wa*=.975;}}}
for(let r=0;r<2;r++){const T=H.slice();for(let j=1;j<NZ-1;j++)for(let i=1;i<NX-1;i++){const k=j*NX+i;if(SC[k]<.02)continue;const m=(T[k-1]+T[k+1]+T[k-NX]+T[k+NX])/4;H[k]=mix(T[k],m,.45*SC[k]);}}
diz('erodida');
/* ---- o rio e os lagos: gelo é chão plano ---- */
const RIO=[];if(OP.rio){const p=EIXO[0];/* passo de 5 m */let s=0;for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1],l=hyp(b[0]-a[0],b[1]-a[1]);for(let q=s;q<l;q+=5){const t=q/l;RIO.push([mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t),0]);s=q+5-l;}if(s<0)s=0;}
  const n=RIO.length;for(let r=0;r<n;r++){const q=RIO[r],e=(noise(r*.07,4)-.5)*15*Math.min(1,r/14,(n-r)/10),b=RIO[Math.min(n-1,r+1)],a=RIO[Math.max(0,r-1)],l=hyp(b[0]-a[0],b[1]-a[1])||1;q[4]=-(b[1]-a[1])/l*e;q[5]=(b[0]-a[0])/l*e;}for(const q of RIO){q[0]+=q[4];q[1]+=q[5];q.length=4;}
  /* cota só desce; no desfiladeiro desce em degraus de gelo */
  for(let r=0;r<n;r++){let y=RIO[r][2];const[x,z]=RIO[r];if(hyp((x-LAGOS[0].x)/LAGOS[0].a,(z-LAGOS[0].z)/LAGOS[0].b)<1.04)y=185;else if(y<183){const T=15,t=(183-y)/T,f=t-Math.floor(t);y=183-T*(Math.floor(t)+ss(.42,.72,f)*.90+f*.10);}RIO[r][2]=y;RIO[r][3]=mix(6.2,8.5,noise(r*.06,9))+3.5*ss(n-24,n-4,r)-(y<183&&y>20?1.3:0);}
  for(let r=1;r<n;r++)RIO[r][2]=Math.min(RIO[r][2],RIO[r-1][2]);}
const lago=(L,x,z)=>{const c=Math.cos(L.g),s=Math.sin(L.g),u=((x-L.x)*c+(z-L.z)*s)/L.a,v=(-(x-L.x)*s+(z-L.z)*c)/L.b,a=Math.atan2(v,u);return(hyp(u,v)*(1+.10*Math.sin(a*3+1)+.06*Math.sin(a*5+L.x))-1+(noise(x*.03,z*.03)-.5)*.10)*Math.min(L.a,L.b);};/* metros até a margem, negativo dentro */
const AG=new Float32Array(N).fill(999),rioD=(x,z,o)=>{let m=1e9;for(let r=0;r<RIO.length-1;r++){const a=RIO[r];if(Math.abs(a[0]-x)>110||Math.abs(a[1]-z)>110)continue;const b=RIO[r+1],ux=b[0]-a[0],uz=b[1]-a[1],t=clamp(((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz||1),0,1),d=hyp(a[0]+ux*t-x,a[1]+uz*t-z)-mix(a[3],b[3],t);if(d<m){m=d;o[0]=mix(a[2],b[2],t);}}return m;};
for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=j*NX+i,x=PX(i),z=Z0+j*ST;let y=0,d=1e9;if(OP.rio&&CO[k]>20){d=rioD(x,z,o);y=o[0];}for(const L of LAGOS){if(Math.abs(x-L.x)>L.a*1.5+90||Math.abs(z-L.z)>L.b*1.5+90+L.a*.4)continue;const e=lago(L,x,z);if(e<d){d=e;y=L.y;}}AG[k]=d;if(d>100)continue;if(d<=0){H[k]=y;W[k]=Math.max(W[k],1);continue;}
  const n=noise(x*.03+4,z*.03),up=y+.12*Math.min(d,5)+Math.max(0,d-4-n*6)*(.35+1.5*n*n),dn=y+.25+Math.min(d,14)*.03;const kk=ss(100,60,d);H[k]=H[k]>up?mix(H[k],up,kk):H[k]<dn?mix(H[k],dn,kk):H[k];W[k]=Math.max(W[k],ss(60,20,d)*ss(20,40,CO[k]));}
diz('água');
/* ---- trilhas: o traçado sai de uma busca no relevo pronto; subida forte custa caro, então ele faz o zigue-zague sozinho ---- */
const alt=(x,z)=>{const u=clamp((x-X0)/ST,0,NX-1.01),v=clamp((z-Z0)/ST,0,NZ-1.01),i=u|0,j=v|0,a=u-i,b=v-j,k=j*NX+i;return(H[k]*(1-a)+H[k+1]*a)*(1-b)+(H[k+NX]*(1-a)+H[k+NX+1]*a)*b;};
const P2=OP.p2,CX=(NX-1)/P2|0,CZ=(NZ-1)/P2|0,VIZ=[];for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const g=(a,b)=>b?g(b,a%b):Math.abs(a);if((a||b)&&g(a,b)===1)VIZ.push([a,b,hyp(a,b)*ST*P2]);}
const HC=new Float32Array(CX*CZ),LT=new Float32Array(CX*CZ);for(let b=0;b<CZ;b++)for(let a=0;a<CX;a++){const k=b*P2*NX+a*P2;HC[b*CX+a]=H[k];}for(let b=1;b<CZ-1;b++)for(let a=1;a<CX-1;a++)LT[b*CX+a]=hyp(HC[b*CX+a+1]-HC[b*CX+a-1],HC[b*CX+a+CX]-HC[b*CX+a-CX])/(4*ST);
const usado=new Uint8Array(CX*CZ);
const busca=(A,Z,pico)=>{const cel=p=>[clamp(Math.round((p[0]-X0)/ST/P2),1,CX-2),clamp(Math.round((p[1]-Z0)/ST/P2),1,CZ-2)],[ax,az]=cel(A),[bx,bz]=cel(Z),C=new Float64Array(CX*CZ).fill(1e9),F=new Uint8Array(CX*CZ),D=new Int32Array(CX*CZ).fill(-1),hp=[],L=pico?.44:.27;
  const push=(f,k)=>{let i=hp.length;hp.push([f,k]);while(i){const p=i-1>>1;if(hp[p][0]<=hp[i][0])break;[hp[p],hp[i]]=[hp[i],hp[p]];i=p;}},pop=()=>{const r=hp[0],l=hp.pop();if(hp.length){hp[0]=l;let i=0;for(;;){let c=2*i+1;if(c>=hp.length)break;if(c+1<hp.length&&hp[c+1][0]<hp[c][0])c++;if(hp[i][0]<=hp[c][0])break;[hp[c],hp[i]]=[hp[i],hp[c]];i=c;}}return r;};
  const s=az*CX+ax,g=bz*CX+bx;C[s]=0;push(0,s);while(hp.length){const[f,k]=pop();if(k===g)break;const a=k%CX,b=k/CX|0;if(F[k])continue;F[k]=1;for(const[u,v,l]of VIZ){const c=a+u,d=b+v;if(c<1||d<1||c>CX-2||d>CZ-2)continue;const n=d*CX+c,gr=Math.abs(HC[n]-HC[k])/l,ag=AG[d*P2*NX+c*P2],co=l*(1+Math.pow(gr/L,3)*2.2+Math.pow(LT[n]/.62,2)*.8+(ag<3?4:0)+(CO[d*P2*NX+c*P2]<OP.mar[1]-4?6:0)+(DC[d*P2*NX+c*P2]<30?30:0))*(usado[n]?.55:1),t=C[k]+co;if(t<C[n]){C[n]=t;D[n]=k;push(t+hyp(c-bx,d-bz)*ST*P2*.55,n);}}}
  const o=[];for(let k=g;k>=0;k=D[k]){o.push([X0+(k%CX)*ST*P2,Z0+(k/CX|0)*ST*P2]);if(k===s)break;}return o.reverse();};
const TR=TRILHAS.map(t=>{let q=[];for(let i=0;i<t.p.length-1;i++){const r=busca(t.p[i],t.p[i+1],t.pico);q=q.concat(i?r.slice(1):r);}
  q[0]=t.p[0].slice();q[q.length-1]=t.p[t.p.length-1].slice();
  for(const a of q){const c=Math.round((a[0]-X0)/ST/P2),d=Math.round((a[1]-Z0)/ST/P2);if(c>0&&d>0&&c<CX&&d<CZ)usado[d*CX+c]=1;}
  /* suaviza e reparte de 4 em 4 metros */
  for(let r=0;r<3;r++)q=q.map((a,i)=>i&&i<q.length-1?[(q[i-1][0]+2*a[0]+q[i+1][0])/4,(q[i-1][1]+2*a[1]+q[i+1][1])/4]:a);
  const f=cr(q.map(a=>[a[0],a[1],0,0]),6),P=[f[0]];let ac=0;for(let i=1;i<f.length;i++){const a=f[i-1],b=f[i],l=hyp(b[0]-a[0],b[1]-a[1]);let s=4-ac;while(s<=l){const u=s/l;P.push([mix(a[0],b[0],u),mix(a[1],b[1],u)]);s+=4;}ac=(ac+l)%4;}
  P.push(f[f.length-1]);
  /* cota: a do chão, alisada e com rampa limitada */
  const n=P.length;let Y=P.map(a=>alt(a[0],a[1]));const y0=Y[0],y1=Y[n-1];for(let r=0;r<10;r++)Y=Y.map((y,i)=>i&&i<n-1?(Y[i-1]+2*y+Y[i+1])/4:y);
  const g=(t.pico?.74:.42)*4,lo=Y.slice(),hi=Y.slice();for(let i=1;i<n;i++){lo[i]=Math.min(lo[i],lo[i-1]+g);hi[i]=Math.max(hi[i],hi[i-1]-g);}for(let i=n-2;i>=0;i--){lo[i]=Math.min(lo[i],lo[i+1]+g);hi[i]=Math.max(hi[i],hi[i+1]-g);}Y=Y.map((y,i)=>t.pico?mix(lo[i],hi[i],ss(.35,.8,i/n)*.45+.5):(lo[i]+hi[i])/2);
  return{n:t.n,pico:!!t.pico,P:P.map((a,i)=>[a[0],a[1],Y[i]])};});
diz('cumes '+TR.filter(t=>t.pico).map(t=>{const a=t.P[t.P.length-1];return t.n+' trilha '+a[2].toFixed(0)+' chao '+alt(a[0],a[1]).toFixed(0);}).join(' | '));
diz('trilhas '+TR.map(t=>t.n+' '+t.P.length*4+' m, rampa '+Math.max(...t.P.slice(1).map((a,i)=>Math.abs(a[2]-t.P[i][2])/4)).toFixed(2)).join(' | '));
/* junções: a cota de quem chega é a de quem já estava */
TR.forEach((t,q)=>{for(const e of[0,t.P.length-1]){let m=12,y=null;for(let r=0;r<q;r++)for(const a of TR[r].P){const d=hyp(a[0]-t.P[e][0],a[1]-t.P[e][1]);if(d<m){m=d;y=a[2];}}if(y!==null){const dy=y-t.P[e][2],K=Math.min(30,t.P.length-1);for(let i=0;i<=K;i++){const a=t.P[e?e-i:i];a[2]+=dy*(1-i/K);}}}});
/* fim da subida: o último passo não pode ser degrau. O terreiro é plano (o jogo o alisa até r+4), e a ladeira se acerta dali para baixo */
for(const t of TR)if(t.pico){const P=t.P;let n=P.length;if(hyp(P[n-1][0]-P[n-2][0],P[n-1][1]-P[n-2][1])<2.6){P.splice(n-2,1);n--;}const e=P[n-1],L=LUGARES.find(l=>l.ponta&&hyp(l.x-e[0],l.z-e[1])<3),F=(L?L.r:5)+3.6;for(let i=n-2;i>=0;i--){const a=P[i],b=P[i+1],l=hyp(a[0]-b[0],a[1]-b[1])*.78;a[2]=hyp(a[0]-e[0],a[1]-e[1])<F?e[2]:clamp(a[2],b[2]-l,b[2]+l);}}
/* o alto é o alto: nada em volta passa da cota aonde a trilha chega, senão o fim da subida vira pé de outro paredão */
for(const t of TR)if(t.pico){const[x0,z0,y0]=t.P[t.P.length-1],R=130;for(let j=Math.round((z0-R-Z0)/ST);j<=(z0+R-Z0)/ST;j++)for(let i=Math.round((x0-R-X0)/ST);i<=(x0+R-X0)/ST;i++){if(i<1||j<1||i>NX-2||j>NZ-2)continue;const k=j*NX+i,d=hyp(PX(i)-x0,Z0+j*ST-z0);if(d<R){const c=y0+.4-ss(12,45,d)*3+Math.max(0,d-70)*1.1;if(H[k]>c)H[k]=c-(H[k]-c)*.06;}}}
/* o corte grosso da trilha já entra na grade; o leito fino é do jogo */
{const m=new Float32Array(N).fill(99),y=new Float32Array(N);for(const t of TR)for(const a of t.P){const i0=Math.round((a[0]-X0)/ST),j0=Math.round((a[1]-Z0)/ST);for(let j=j0-6;j<=j0+6;j++)for(let i=i0-6;i<=i0+6;i++){if(i<0||j<0||i>=NX||j>=NZ)continue;const k=j*NX+i,d=hyp(PX(i)-a[0],Z0+j*ST-a[1]);if(d<m[k]){m[k]=d;y[k]=a[2];}}}
 for(let k=0;k<N;k++){const d=m[k];if(d>28||AG[k]<=0)continue;const e=Math.max(0,d-4),up=y[k]+e*.85,dn=y[k]-e*.70,h=H[k]>up?up:H[k]<dn?dn:H[k];H[k]=mix(h,H[k],ss(18,28,d));if(DE[k]>8&&CO[k]>OP.mar[1]-10&&DC[k]>30)W[k]=Math.max(W[k],ss(24,12,d)*ss(8,22,DE[k]));}}
/* ---- lugares: chão manso achado perto do ponto, e aplainado ---- */
const trD=(x,z)=>{let m=1e9,q=null;for(const t of TR)for(const a of t.P){const d=hyp(a[0]-x,a[1]-z);if(d<m){m=d;q=a;}}return[m,q];};
const LU=LUGARES.map(L=>{let b=null;if(L.ponta)b={x:L.x,z:L.z};else for(let u=-60;u<=60;u+=4)for(let v=-60;v<=60;v+=4){const x=L.x+u,z=L.z+v,[d]=trD(x,z);if(d<(L.g||9.5)||d>(L.g||9.5)+7)continue;const k=Math.round((z-Z0)/ST)*NX+Math.round((x-X0)/ST);if(AG[k]<12)continue;const h=alt(x,z);let s=0;for(let a=0;a<8;a++)s=Math.max(s,Math.abs(alt(x+Math.cos(a*.785)*(L.g||9),z+Math.sin(a*.785)*(L.g||9))-h));const c=s+hyp(u,v)*.02+(L.cota?Math.max(0,L.cota[0]-h,h-L.cota[1]):0);if(!b||c<b.c)b={x,z,c};}
  const[d,q]=trD(b.x,b.z),y=L.ponta?q[2]:mix(alt(b.x,b.z),q[2],.5);let ax=q[0],az=q[1];if(L.ponta){const t=TR.find(t=>t.P.includes(q)),i=t.P.indexOf(q),w=t.P[i>5?i-5:i+5];ax=w[0];az=w[1];}
  for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const e=hyp(PX(i)-b.x,Z0+j*ST-b.z);if(e>L.r+16)continue;const k=j*NX+i;if(AG[k]<2)continue;H[k]=mix(y,H[k],ss(L.r+2,L.r+15,e));}
  return{id:L.id,t:L.t,n:L.n,x:+b.x.toFixed(1),z:+b.z.toFixed(1),y:+y.toFixed(2),r:L.r,yaw:+Math.atan2(ax-b.x,az-b.z).toFixed(3)};});
diz('lugares '+LU.map(l=>l.id+' '+l.x+','+l.z+' y'+l.y).join(' | '));
/* tira o lixo de um quadradinho só, fora da água */
{const T=H.slice();for(let j=1;j<NZ-1;j++)for(let i=1;i<NX-1;i++){const k=j*NX+i;if(AG[k]<8)continue;const m=(T[k-1]+T[k+1]+T[k-NX]+T[k+NX])/4,d=T[k]-m;if(Math.abs(d)>3)H[k]=m+Math.sign(d)*3;}}
/* ---- prova: quanto se anda, e quanto disso está ligado às trilhas ---- */
const LI=new Uint8Array(N);{const sl=new Float32Array(N);let a=0,b=0,c=0;for(let j=1;j<NZ-1;j++)for(let i=1;i<NX-1;i++){const k=j*NX+i;sl[k]=hyp(H[k+1]-H[k-1],H[k+NX]-H[k-NX])/(2*ST);}
 const q=[];for(const t of TR){const p=t.P[t.P.length>>1],k=Math.round((p[1]-Z0)/ST)*NX+Math.round((p[0]-X0)/ST);LI[k]=1;q.push(k);}while(q.length){const k=q.pop();for(const u of[1,-1,NX,-NX])if(!LI[k+u]&&W[k+u]>.5&&sl[k+u]<.93){LI[k+u]=1;q.push(k+u);}}
 for(let k=0;k<N;k++)if(W[k]>.5){a++;if(sl[k]<.93)b++;if(LI[k])c++;}diz('na serra nova: '+a*25/1e6+' km2, anda-se em '+(b/a*100).toFixed(1)+'%, ligado '+(c/a*100).toFixed(1)+'%');
 let mx=0;for(let k=0;k<N;k++)if(W[k]>.5)mx=Math.max(mx,H[k]);diz('ponto alto '+mx.toFixed(0));
 /* mapa */
 const D=new Uint8Array(54+NX*NZ*3+(4-NX*3%4)%4*NZ),pad=(4-NX*3%4)%4,dv=new DataView(D.buffer);D[0]=66;D[1]=77;dv.setUint32(2,D.length,true);dv.setUint32(10,54,true);dv.setUint32(14,40,true);dv.setInt32(18,NX,true);dv.setInt32(22,NZ,true);dv.setUint16(26,1,true);dv.setUint16(28,24,true);
 const tr=new Uint8Array(N);for(const t of TR)for(const p of t.P)tr[Math.round((p[1]-Z0)/ST)*NX+Math.round((p[0]-X0)/ST)]=t.pico?2:1;
 for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=j*NX+i,h=H[k],gx=i<NX-1?(H[k+1]-h)/ST:0,gz=j<NZ-1?(H[k+NX]-h)/ST:0,l=clamp(.78-gx*.4-gz*.4,.15,1.3);let c=[110+h*.26,115+h*.26,120+h*.26].map(v=>v*l);if(sl[k]>.93)c=[190*l+30,70*l,50*l];if(h<-5)c=[60,90,150];if(AG[k]<0)c=[90,170,220];if(W[k]<.5)c=c.map(v=>v*.55);if(i<NX-1&&j<NZ-1&&(Math.floor(h/20)!==Math.floor(H[k+1]/20)||Math.floor(h/20)!==Math.floor(H[k+NX]/20)))c=c.map(v=>v*.75);if(tr[k])c=tr[k]===2?[255,140,0]:[255,230,60];const p=54+(NZ-1-j)*(NX*3+pad)+i*3;D[p]=clamp(c[2],0,255);D[p+1]=clamp(c[1],0,255);D[p+2]=clamp(c[0],0,255);}
 writeFile(SAI+'/mapa.bmp',D);}
/* ---- grava: altura em passos de 5 cm, só a diferença do que os três vizinhos fazem prever (zigue-zague, um byte quase sempre); máscara e água em corridas ---- */
{const q=new Int32Array(N),o=[];for(let k=0;k<N;k++)q[k]=W[k]<.004?0:Math.round(H[k]*20);const z=v=>v<0?-2*v-1:2*v;
 for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=j*NX+i,l=i?q[k-1]:0,c=j?q[k-NX]:0,d=i&&j?q[k-NX-1]:0;let v=z(q[k]-(l+c-d));if(!q[k]){/* fora da serra: zera sem gastar */q[k]=0;}while(v>127){o.push(v&127|128);v>>=7;}o.push(v);}
 const cor=f=>{const p=[];for(let k=0;k<N;){const v=f(k);let n=1;while(k+n<N&&n<255&&f(k+n)===v)n++;p.push(v,n);k+=n;}return p;},w=cor(k=>Math.round(W[k]*31)*8),a=cor(k=>clamp(Math.round(AG[k]*3+128),0,255)),cab=[o.length,w.length,a.length],u=new Uint8Array(12+o.length+w.length+a.length);new DataView(u.buffer).setUint32(0,cab[0],true);new DataView(u.buffer).setUint32(4,cab[1],true);new DataView(u.buffer).setUint32(8,cab[2],true);u.set(o,12);u.set(w,12+o.length);u.set(a,12+o.length+w.length);writeFile(SAI+'/relevo.bin',u);diz('bytes '+u.length+' '+cab);
 writeFile(SAI+'/trilhas.json',JSON.stringify({g:G,nome:NOME,lugares:LU,...(OP.rio?{rio:RIO.map(r=>r.map((v,i)=>+v.toFixed(i<2?1:2)))}:{rios:[],lagos:LAGOS.map(L=>({x:L.x,z:L.z,y:L.y,r:Math.max(L.a,L.b)*1.35}))}),trilhas:TR.map(t=>({n:t.n,pico:t.pico?1:0,p:t.P.map(a=>a.map((v,i)=>+v.toFixed(i<2?1:2)))}))}));}
diz('gravado');
