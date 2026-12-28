/* ---------- V8.16r — LAGOA DA REVELAÇÃO: O CHÃO E A ÁGUA ----------
   O lago recriado para a abertura, aos pés da Vila do Nevoeiro, e o vale por onde o Charco dos Vazios escorre até ele.
   Relevo e linhas vêm de assets/lagoa (assados por ferramentas/lagoa a partir das prévias aprovadas em 24/12/2026). O charco é de 16p e não muda.
   No jogo desde 25/12/2026 (sim de Felipe); ?lagoa=nao abre sem ela, para comparar. Local (x,z) = mapa (-3690 - z, 660 + x); altura sobre a água do lago, em 21. */
if(!/[?&]lagoa=nao/.test(location.search)){
  const {ss,mix,clamp,noise}=V8,hyp=Math.hypot,I=V8.ilha,D=ILHA_LAGOA,LX=-3690,LZ=660,LY=21,{x0,z0,st,nx,nz}=D,n=nx*nz;
  const H=new Int16Array(n),W=new Uint8Array(n);{const s=atob(D.b);let a=0;for(let k=0;k<n;k++){a=(a+(s.charCodeAt(k)|s.charCodeAt(n+k)<<8))<<16>>16;H[k]=a;W[k]=s.charCodeAt(2*n+k);}}
  const le=(A,x,z)=>{const u=clamp((x-x0)/st,0,nx-1.001),v=clamp((z-z0)/st,0,nz-1.001),i=u|0,j=v|0,f=u-i,g=v-j,k=j*nx+i;return(A[k]*(1-f)+A[k+1]*f)*(1-g)+(A[k+nx]*(1-f)+A[k+nx+1]*f)*g;};
  const den=(x,z)=>x>x0&&z>z0&&x<x0+(nx-1)*st&&z<z0+(nz-1)*st;
  /* linha com altura: grade de busca; devolve [distância, altura, posição] ou null */
  const linha=(L,C,mais)=>{const G=new Map(),m=Math.ceil(mais/C);for(let i=0;i<L.length-1;i++){const a0=Math.floor(L[i][0]/C),b0=Math.floor(L[i][1]/C);for(let a=-m;a<=m;a++)for(let b=-m;b<=m;b++){const k=(a0+a+500)*2000+b0+b+500;G.has(k)?G.get(k).push(i):G.set(k,[i]);}}
    return(x,z)=>{const l=G.get((Math.floor(x/C)+500)*2000+Math.floor(z/C)+500);if(!l)return null;let d=1e9,h=0,u=0;for(const i of l){const p=L[i],q=L[i+1],dx=q[0]-p[0],dz=q[1]-p[1],t=clamp(((x-p[0])*dx+(z-p[1])*dz)/(dx*dx+dz*dz||1),0,1),e=hyp(x-p[0]-dx*t,z-p[1]-dz*t);if(e<d){d=e;h=mix(p[2],q[2],t);u=i+t;}}return[d,h,u];};};
  const {riacho:RI,nivel:NV,laje:LAJE}=D.linhas,PO=D.linhas.pocas.slice(1),rio=linha(RI,8,24),TR=[[D.linhas.charco,1.1],[D.linhas.ruina,1.15],[D.linhas.vila,1.6]].map(([L,w])=>[linha(L,6,8),w]);
  const beira=(P,x,z)=>{const dx=x-P[0],dz=z-P[1],d=hyp(dx,dz);if(d>P[2]*2.6)return 9;const c=d>.01?dx/d:1,s=d>.01?dz/d:0;return d/(P[2]*(.74+.52*noise(c*1.6+P[2]*3.1+9,s*1.6+P[0]*.37+90)));};
  const molhado=(x,z)=>{let m=9;for(const P of PO)m=Math.min(m,beira(P,x,z));return m;};
  const poca=(P,x,z,h)=>{const q=beira(P,x,z);if(q>2.4)return h;const f=.20*ss(1.02,.70,q)+.05*(noise(x*.9,z*.9)-.5)-.36*ss(.60,.80,noise(x*.23+3,z*.23+7))*ss(.38,.66,q);return mix(P[3]-(q<1?f:f*ss(1.3,1,q))+Math.max(0,q-1)*.55,h,ss(1.02,2.4,q));};
  /* a estrada do sal não se corta: a laje passa por cima do riacho */
  const cava=(x,z,h,X,Z)=>{let q=9;for(const P of PO){h=poca(P,x,z,h);q=Math.min(q,beira(P,x,z));}const g=rio(x,z);
    if(g&&g[0]<14)h=Math.max(h,mix(g[1]+.58,h,ss(4,14,g[0])));/* margem sempre acima da água, onde o chão do jogo é mais baixo */
    if(g&&g[0]<22&&q>.96){const k=ss(.96,1.1,q),fundo=Math.max(0,h-g[1]),l=1.25+.55*noise(x*.13,z*.13),w=l+1.6+fundo*1.6;let c=h-.75*ss(l+1.4,l*.5,g[0]);if(g[0]<w)c=Math.min(c,mix(g[1]+(noise(x*1.3,z*1.3)-.5)*.10,h,Math.pow(ss(l*.6,w,g[0]),1.15)));h=mix(h,c,k);}return h;};
  const trilha=(x,z)=>{let m=null;for(const[f,w]of TR){const t=f(x,z);if(t&&(!m||t[0]-w<m[0]-m[2]))m=[t[0],t[1],w];}return m;},naVila=(X,Z)=>{const N=V8.nevoeiro;return!!N&&N.lado(X-N.O[0],Z-N.O[2])<-1;};/* dentro da vila o leito já vem no chão dela */
  const g0=groundH;
  groundH=(X,Z)=>{const x=Z-LZ,z=LX-X;if(!den(x,z))return g0(X,Z);const b=g0(X,Z),w=le(W,x,z)/255;let h=w>0?mix(b,le(H,x,z)/100+LY,w):b;
    if(z>-2||w>0){const a=h-LY;let c=a;const g=rio(x,z);if(g&&g[0]<24||molhado(x,z)<2.4){const e=I.trilha(X,Z)[0];c=mix(a,cava(x,z,a),ss(.15,2.4,e));}
      const t=trilha(x,z);if(t&&t[0]<5&&!naVila(X,Z))c=mix(t[1]+(noise(x*1.7,z*1.7)-.5)*.07-.05*ss(.9,.2,t[0]),c,Math.pow(ss(t[2]*.8,5,t[0]),1.25));h=c+LY;}
    return h;};
  /* que água há aqui: [fundura, nível, tipo] */
  const agua=(X,Z)=>{const x=Z-LZ,z=LX-X;if(!den(x,z))return null;const h=groundH(X,Z)-LY;if(h<-.05&&le(W,x,z)>127&&z<16)return[-h,0,'lago'];for(const P of PO)if(beira(P,x,z)<1.12&&P[3]-h>.05)return[P[3]-h,P[3],'charco'];
    const g=rio(x,z);if(g&&g[0]<2){const i=Math.min(NV.length-2,g[2]|0),y=mix(NV[i],NV[i+1],g[2]-i)-.03;if(y-h>.03)return[y-h,y,'riacho'];}return null;};
  const _t=terrainAt;terrainAt=function(zn,X,Z){if(zn==='vila'){const x=Z-LZ,z=LX-X;if(den(x,z)){const a=agua(X,Z);if(a){
        if(a[2]==='lago')return a[0]>1.35?{name:'a lagoa',speed:1,stam:1,noise:.6,water:true,deep:false,lagoa:true,wet:1}:a[0]>.12?{name:'beira da lagoa',speed:.7,stam:1.25,noise:1.1,wet:1,vadeia:true}:_t(zn,X,Z);
        if(a[0]>.05)return a[2]==='charco'?{name:'charco',speed:.60,stam:1.3,noise:1.35,wet:1,vadeia:true}:{name:'água rasa',speed:.8,stam:1.1,noise:1.1,wet:1,vadeia:true};}
      const t=trilha(x,z);if(t&&t[0]<t[2])return{name:'caminho batido',speed:1.03,stam:.95,noise:1};}}return _t(zn,X,Z);};
  /* quem nada boia: o chão que segura o corpo é o da superfície */
  const _ph=pisoH;pisoH=function(X,Z){const x=Z-LZ,z=LX-X;if(den(x,z)&&z<16&&le(W,x,z)>127&&groundH(X,Z)<LY-1.62)return LY-1.62;return _ph(X,Z);};
  /* nada nasce na água, na trilha, na praia nem na ruína; em volta das poças a mata é rala */
  const limpo=(X,Z,m)=>{const x=Z-LZ,z=LX-X;if(!den(x,z))return false;if(le(W,x,z)>90&&groundH(X,Z)<LY+1.3)return true;if(molhado(x,z)<1.25+m*.06)return true;const g=rio(x,z);if(g&&g[0]<2.5+m)return true;const t=trilha(x,z);if(t&&t[0]<t[2]+m)return true;return z>-14&&z<14&&Math.abs(x)<24||hyp(x-D.linhas.prom.x,z-D.linhas.prom.z)<17;};
  {const c=I.cidade,s=V8.semCapim;I.cidade=(X,Z)=>limpo(X,Z,2.5)||!!(c&&c(X,Z));V8.semCapim=(X,Z)=>{if(hyp(Z-LZ-26.24,LX-X+79.64)<1.7)return true;/* a fogueira da ruína */const x=Z-LZ,z=LX-X;if(den(x,z)){if(le(W,x,z)>90&&groundH(X,Z)<LY+1.3||molhado(x,z)<1.05)return true;const g=rio(x,z);if(g&&g[0]<3.4)return true;const t=trilha(x,z);if(t&&t[0]<t[2])return true;}return!!(s&&s(X,Z));};}
  {const l=I.livre,b=I.bosque,p=I.pele;I.livre=(X,Z)=>!limpo(X,Z,1.2)&&l(X,Z);I.bosque=(X,Z)=>{if(limpo(X,Z,3))return 0;const x=Z-LZ,z=LX-X,v=b(X,Z);if(!den(x,z))return v;const g=rio(x,z);return g&&g[0]<22&&noise(x*.11,z*.11)<.62?0:v;};
   I.pele=(Q,X,Z)=>{const r=p(Q,X,Z)||Q,x=Z-LZ,z=LX-X;if(den(x,z)){const t=trilha(x,z);let k=t?ss(t[2]+1,t[2]-.4,t[0]+(noise(X*.6,Z*.6)-.5)*.9):0;if(k>0){r.t=Math.max(r.t,k*.95);r.g*=1-k;}k=Math.max(ss(1.22,1,molhado(x,z)),le(W,x,z)/255*ss(1.5,.7,groundH(X,Z)-LY));if(k>0)r.g*=1-k;}return r;};
   const c=I.cinza;if(c)I.cinza=(X,Z)=>{const x=Z-LZ,z=LX-X;return den(x,z)?Math.max(c(X,Z),1.9*le(W,x,z)/255*ss(2.0,1.0,groundH(X,Z)-LY)):c(X,Z);};}
  /* a malha grossa afunda onde há água: quem aparece é a fina */
  {const c=I.chaoDe;I.chaoDe=(X,Z,s,longe)=>{const h=c(X,Z,s,longe),x=Z-LZ,z=LX-X;if(s<5||!den(x,z))return h;const g=rio(x,z);return g&&g[0]<s*1.2||molhado(x,z)<1.6?h-1.2:h;};}
  V8.lagoa2={H,W,le:(x,z)=>le(H,x,z)/100,peso:(x,z)=>le(W,x,z)/255,grade:{x0,z0,st,nx,nz},LAJE,X:LX,Z:LZ,Y:LY,agua,rio,trilha,PO,RI,NV,beira,molhado,den,mapa:(x,z)=>[LX-z,LZ+x]};window.ILHA_LAGOA_T=()=>D.linhas;
}
