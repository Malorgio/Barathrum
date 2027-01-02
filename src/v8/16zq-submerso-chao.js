/* ---------- V8.16zq — FUNDO DO SEIXO: O LEITO ----------
   O fundo da Baía de Seixo, na ponta da trilha do sul (docs/SUBMERSO.md). Aqui só a conta: o quadro local, o relevo do leito,
   a rota de areia que liga um lugar ao outro e a distância até a pedra, que serve à colisão, à câmera, à sombra de fresta e às plantas.
   Local: a = ao longo da praia, b = metros mar adentro, y = altura sobre a água parada. ?mergulho=velho abre sem nada disto. */
if(V8.submerso&&V8.ilha){
  const S=V8.submerso,{ss,mix,clamp,noise}=V8,hyp=Math.hypot,I=V8.ilha,MAR=I.MAR;
  const F=S.F=S.F||{x:-1180,z:3308,g:.19};/* origem na linha d'água; g = giro do eixo b em relação ao sul do mapa */
  const co=Math.cos(F.g),se=Math.sin(F.g);
  S.local=(x,z)=>{const p=x-F.x,q=z-F.z;return[p*co+q*se,-p*se+q*co];};S.mapa=(a,b)=>[F.x+a*co-b*se,F.z+a*se+b*co];S.MAR=MAR;
  /* os lugares, na ordem de quem entra pela praia */
  S.L={fita:{a:8,b:66},rochedo:{a:-26,b:112},gruta:{a:14,b:146},claustro:{a:50,b:190,g:-.32},nau:{a:-24,b:216,g:.42},escuro:{a:6,b:296}};
  const PF=[[0,0],[20,-1.7],[45,-3.7],[80,-6.8],[120,-10.2],[160,-12.5],[200,-14.8],[240,-16.6],[256,-18.0],[270,-24],[284,-29.2],[300,-30.8],[330,-30],[362,-25]];
  const perfil=b=>{if(b<=0)return -b*.09;for(let i=1;i<PF.length;i++)if(b<PF[i][0]){const p=PF[i-1],q=PF[i];return mix(p[1],q[1],(b-p[0])/(q[0]-p[0]));}return -25;};
  /* a rota: língua de areia limpa, sem planta, que se enxerga de um lugar para o outro */
  const RO=S.ROTA=[[0,16],[4,44],[-6,74],[-13,98],[-4,122],[12,133],[16,148],[24,164],[42,176],[34,200],[8,212],[-8,226],[2,250],[6,268],[7,290]];
  S.rota=(a,b)=>{let m=99;for(let i=0;i<RO.length-1;i++){const p=RO[i],q=RO[i+1],X=q[0]-p[0],Y=q[1]-p[1],t=clamp(((a-p[0])*X+(b-p[1])*Y)/(X*X+Y*Y),0,1),d=hyp(a-p[0]-X*t,b-p[1]-Y*t);if(d<m)m=d;}return m;};
  /* quanto o leito é meu: 1 no miolo, 0 onde o mar da ilha continua */
  const peso=S.peso=(a,b)=>ss(12,34,b)*ss(384,340,b)*ss(-128,-90,a)*ss(128,90,a);
  /* sob a laje do claustro a terra desce, para caber a cripta */
  const C=S.L.claustro,cc=Math.cos(C.g),cs=Math.sin(C.g);S.noClaustro=(a,b)=>{const p=a-C.a,q=b-C.b;return[p*cc+q*cs,-p*cs+q*cc];};S.doClaustro=(u,v)=>[C.a+u*cc-v*cs,C.b+u*cs+v*cc];S.LAJE=-13.7;
  const N=S.L.nau,nc=Math.cos(N.g),ns=Math.sin(N.g);S.naNau=(a,b)=>{const p=a-N.a,q=b-N.b;return[p*nc+q*ns,-p*ns+q*nc];};S.daNau=(u,v)=>[N.a+u*nc-v*ns,N.b+u*ns+v*nc];
  const leito=S.leito=(a,b)=>{const e=ss(225,262,b)*ss(330,290,b),bb=b+(noise(a*.034+3,b*.02)-.5)*26*e+(noise(a*.11+9,b*.09)-.5)*7*e;let y=perfil(bb),k=ss(16,46,b);
    y+=((noise(a*.043+2,b*.043)-.5)*2.2+(noise(a*.13+7,b*.13)-.5)*.62)*k;
    const r=S.rota(a,b);y-=.42*ss(7,1.5,r)*k;y+=.55*ss(6,11,r)*ss(20,12,r)*k*noise(a*.07,b*.07);
    /* a nau assentou: a areia abriu cova em volta do casco e subiu no costado de onde vem a corrente */
    {const[u,v]=S.naNau(a,b),q=hyp(u/17,v/8.5);if(q<1.7){const alvo=-15.8+v*.045+.7*ss(1.0,1.5,q)*ss(-2,6,v)-.5*Math.exp(-((q-1)*(q-1))*14);y=mix(alvo,y,ss(.95,1.7,q));}}
    {const[u,v]=S.noClaustro(a,b),q=Math.max(Math.abs(u)-15,Math.abs(v)-12);if(q<12)y=mix(S.LAJE+.05+(noise(a*.4,b*.4)-.5)*.16,y,ss(.5,12,q));if(u>-12.4&&u<-2.6&&v>-9&&v<.6)y=-18.4;}
    return y;};
  const g0=groundH;groundH=function(X,Z){const p=X-F.x,q=Z-F.z;if(p*p+q*q>176400)return g0(X,Z);const a=p*co+q*se,b=-p*se+q*co;if(b<12||b>384||a<-128||a>128)return g0(X,Z);const w=peso(a,b);if(w<=0)return g0(X,Z);const y=MAR+leito(a,b);return w>=1?y:mix(g0(X,Z),y,w);};
  /* ilhota sorteada não nasce em cima dos lugares */
  for(let i=I.ILH.length-1;i>=0;i--){const o=I.ILH[i],[a,b]=S.local(o.x,o.z);if(b>-20&&b<420&&Math.abs(a)<170+o.r)I.ILH.splice(i,1);}

  /* ================= DISTÂNCIA ATÉ A PEDRA ================= */
  /* cada obra entrega uma grade de distâncias (positiva na água, negativa dentro) ou uma conta própria; a resposta é a menor de todas */
  S.grades=[];S.contas=[];
  S.nova=(nome,x0,x1,y0,y1,z0,z1,st,quadro)=>{const nx=Math.ceil((x1-x0)/st)+1,ny=Math.ceil((y1-y0)/st)+1,nz=Math.ceil((z1-z0)/st)+1;
    const G={nome,x0,y0,z0,st,nx,ny,nz,quadro,F:new Float32Array(nx*ny*nz).fill(3)};
    /* soma um sólido, ou cava um vazio, só na caixa que ele ocupa */
    G.poe=(bx,f,cava,folga=2.4)=>{const c=(v,a,n)=>clamp(Math.floor((v-a)/st),0,n-1),i0=c(bx[0]-folga,x0,nx),i1=c(bx[1]+folga+st,x0,nx),j0=c(bx[2]-folga,y0,ny),j1=c(bx[3]+folga+st,y0,ny),k0=c(bx[4]-folga,z0,nz),k1=c(bx[5]+folga+st,z0,nz),A=G.F;
      for(let k=k0;k<=k1;k++)for(let j=j0;j<=j1;j++){let o=(k*ny+j)*nx+i0;for(let i=i0;i<=i1;i++,o++){const d=f(x0+i*st,y0+j*st,z0+k*st);if(cava){if(-d>A[o])A[o]=-d;}else if(d<A[o])A[o]=d;}}};
    G.caixa=(x,y,z,mx,my,mz,cava,g=0,r=0)=>{const c=Math.cos(g),s=Math.sin(g),e=hyp(mx,mz);G.poe([x-e,x+e,y-my,y+my,z-e,z+e],(X,Y,Z)=>{const p=X-x,q=Z-z,a=Math.abs(p*c+q*s)-mx+r,b=Math.abs(Y-y)-my+r,d=Math.abs(-p*s+q*c)-mz+r;return Math.min(Math.max(a,b,d),0)+hyp(Math.max(a,0),Math.max(b,0),Math.max(d,0))-r;},cava);};
    G.haste=(p,q,r0,r1,cava)=>{const X=q[0]-p[0],Y=q[1]-p[1],Z=q[2]-p[2],l=X*X+Y*Y+Z*Z||1e-6,m=Math.max(r0,r1);G.poe([Math.min(p[0],q[0])-m,Math.max(p[0],q[0])+m,Math.min(p[1],q[1])-m,Math.max(p[1],q[1])+m,Math.min(p[2],q[2])-m,Math.max(p[2],q[2])+m],(x,y,z)=>{const t=clamp(((x-p[0])*X+(y-p[1])*Y+(z-p[2])*Z)/l,0,1);return hyp(x-p[0]-X*t,y-p[1]-Y*t,z-p[2]-Z*t)-mix(r0,r1,t);},cava);};
    G.le=(x,y,z)=>{const u=(x-x0)/st,v=(y-y0)/st,w=(z-z0)/st;if(u<0||v<0||w<0||u>=nx-1||v>=ny-1||w>=nz-1)return 3;const i=u|0,j=v|0,k=w|0,a=u-i,b=v-j,c=w-k,A=G.F,o=(k*ny+j)*nx+i,p=o+nx*ny;
      return((A[o]*(1-a)+A[o+1]*a)*(1-b)+(A[o+nx]*(1-a)+A[o+nx+1]*a)*b)*(1-c)+((A[p]*(1-a)+A[p+1]*a)*(1-b)+(A[p+nx]*(1-a)+A[p+nx+1]*a)*b)*c;};
    return G;};
  /* só a pedra e a obra; o leito vai à parte */
  S.obra=(a,y,b)=>{let m=3;for(const G of S.grades){const q=G.quadro?G.quadro(a,b):null,d=q?G.le(q[0],y,q[1]):G.le(a,y,b);if(d<m)m=d;}for(const f of S.contas){const d=f(a,y,b);if(d<m)m=d;}return m;};
  S.dist=(a,y,b)=>Math.min(S.obra(a,y,b),(y-leito(a,b))*.92);
  /* empurra uma bola para fora do que ela toca; devolve se mexeu. p = [a, y, b] */
  S.empurra=(p,r,voltas=4)=>{let m=false;for(let n=0;n<voltas;n++){const d=S.obra(p[0],p[1],p[2]);if(d>=r)break;const e=.14;let X=S.obra(p[0]+e,p[1],p[2])-S.obra(p[0]-e,p[1],p[2]),Y=S.obra(p[0],p[1]+e,p[2])-S.obra(p[0],p[1]-e,p[2]),Z=S.obra(p[0],p[1],p[2]+e)-S.obra(p[0],p[1],p[2]-e);const l=hyp(X,Y,Z);if(l<1e-4)break;const k=Math.min(.6,r-d+.002)/l;p[0]+=X*k;p[1]+=Y*k;p[2]+=Z*k;m=true;}return m;};
  /* bolsas de ar: [a, b, raio, nível da água dentro, teto] */
  S.bolsas=[];S.bolsa=(a,y,b)=>{for(const q of S.bolsas){const d=q.dentro?q.dentro(a,b):hyp(a-q.a,b-q.b)<q.r;if(d&&y>q.y-.75&&y<q.t)return q;}return null;};
}
