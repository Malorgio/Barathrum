/* ---------- V8.60a — EUROPA ESQUECIDA: O CHÃO DOS LUGARES ----------
   Dez lugares pequenos entre as cidades, aprovados por Felipe em 25/12 (previas/europa-esquecida). Os números do chão são
   gravados por ferramentas/europa.py em 16u. Aqui: altura, caminho, capim e o que segura o passo. A obra monta em 89b.
   A estrada da ilha manda: perto dela o chão do lugar cede. */
{
  const {ss,mix}=V8,I=V8.ilha,E=V8.europa={L:[],de:{}},max=Math.max,min=Math.min,abs=Math.abs;
  const abre=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer);};
  for(const c of V8.europaChao){const P={id:c.l,x:c.p[0],z:c.p[1],Q:c.Q,ST:c.ST,N:c.N,H:abre(c.H,Int16Array),Z:abre(c.Z,Uint8Array),W:null,gr:null,B:c.B,S:c.S};for(const f of c.F||[])V8.fogosLonge.push([P.x+f[0],f[1],P.z+f[2],f[3],f[4],f[5]]);E.L.push(P);E.de[c.l]=P;}
  V8.europaChao=null;
  const NOS=[V8.sul,V8.noroeste,V8.nordeste,V8.oeste,V8.sudeste].filter(Boolean),via=E.via=(x,z)=>{let d=I.trilha(x,z)[0];for(const n of NOS)d=min(d,n.em(x,z)[0]);return d;};
  /* peso do lugar em cada ponto da grade: 1 dentro, 0 na beira e na estrada */
  const peso=P=>{if(P.W)return P.W;const N=P.N,W=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=-P.Q+i*P.ST,z=-P.Q+j*P.ST;W[j*N+i]=(P.id==='anel'?ss(P.Q-2,P.Q-13,Math.hypot(x,z)):ss(P.Q-.5,P.Q-9,max(abs(x),abs(z))))*ss(4.5,10,via(P.x+x,P.z+z));}return P.W=W;};
  const le=(D,P,x,z)=>{const a=(x+P.Q)/P.ST,b=(z+P.Q)/P.ST,N=P.N,i=min(N-2,max(0,a|0)),j=min(N-2,max(0,b|0)),f=a-i,g=b-j,k=j*N+i;return mix(mix(D[k],D[k+1],f),mix(D[k+N],D[k+N+1],f),g);};
  const em=E.em=(X,Z)=>{for(const P of E.L)if(abs(X-P.x)<P.Q&&abs(Z-P.z)<P.Q)return P;return null;};
  E.alt=(P,x,z)=>le(P.H,P,x,z)/50;E.peso=(P,x,z)=>le(peso(P),P,x,z);
  /* entra depois do último relevo da ilha (89x): 89xb chama */
  /* o Anel fica numa encosta: o quadrado gravado cortava o morro como caixa, com barranco reto de 30 m (Felipe, 27/12, foto 04). Uma saia redonda leva o morro até o fosso, e a estrada não se mexe */
  const saia=(h,X,Z)=>{const P=E.de.anel;if(!P)return h;const x=X-P.x,z=Z-P.z,r=Math.hypot(x,z);if(r>=172)return h;const k=(1-ss(P.Q-14,150+20*Math.sin(Math.atan2(z,x)*3+1.3)+2*Math.sin(X*.11+Z*.07),r))*ss(5,42,via(X,Z));return k>0?mix(h,P.y0??=le(P.H,P,0,P.Q-3)/50,k):h;};
  E.liga=()=>{const g0=E.g0=groundH;groundH=(X,Z)=>{const h=saia(g0(X,Z),X,Z),P=em(X,Z);if(!P)return h;const x=X-P.x,z=Z-P.z,w=le(peso(P),P,x,z);return w>0?mix(h,le(P.H,P,x,z)/50,w):h;};};
  const zc=(P,x,z)=>{const i=min(P.N-1,max(0,Math.round((x+P.Q)/P.ST))),j=min(P.N-1,max(0,Math.round((z+P.Q)/P.ST)));return P.Z[j*P.N+i];},cam=(P,x,z)=>(zc(P,x,z)>>4)/15,cap=(P,x,z)=>(zc(P,x,z)&15)/15;
  {const l=I.livre,b=I.bosque,p=I.pele,sc=V8.semCapim,perto=(P,X,Z,r)=>Math.hypot(X-P.x,Z-P.z)<r;
   I.livre=(X,Z)=>{const P=em(X,Z);return!(P&&perto(P,X,Z,P.Q-6))&&l(X,Z);};
   I.bosque=(X,Z)=>{const P=em(X,Z);return P&&perto(P,X,Z,P.Q-4)?0:b(X,Z);};
   const ci=I.cidade;I.cidade=(X,Z)=>{const P=em(X,Z);return!!(P&&perto(P,X,Z,P.Q-6))||!!(ci&&ci(X,Z));};/* a mata da ilha não planta dentro do lugar */
   I.pele=(R,X,Z)=>{const r=p(R,X,Z)||R,P=em(X,Z);if(P){const x=X-P.x,z=Z-P.z,w=le(peso(P),P,x,z);if(w>0){r.t=max(r.t,cam(P,x,z)*.95*w);r.g=mix(r.g,Math.sqrt(cap(P,x,z))*(1-cam(P,x,z)),w);}}return r;};
   V8.semCapim=(X,Z)=>{const P=em(X,Z);if(P){const x=X-P.x,z=Z-P.z;if(E.peso(P,x,z)>.5&&cap(P,x,z)<.1)return true;}return!!(sc&&sc(X,Z));};}
  /* brejo da Estrada de Tábua: nível da poça sobre o chão do centro; fora da tábua, afunda-se */
  E.POCA={turfa:-.34,banidos:0,janelas:-14,rocha:0};E.POCAR={banidos:46,janelas:55,rocha:66};/* o poço da Ilha dos Banidos: água no zero do lugar, até a margem */
  {const T=E.de.turfa;if(T){const y0=le(T.H,T,0,0)/50,_t=terrainAt;T.nv=()=>(T.y0??y0)-.34;terrainAt=function(zn,X,Z){if(zn==='vila'&&Math.hypot(X-T.x,Z-T.z)<33&&T.gr){const h=groundH(X,Z);if(T.nv()-h>.05&&pisoH(X,Z)-h<.06)return{name:'brejo',speed:.60,stam:1.3,noise:1.35,wet:1,vadeia:true};}return _t(zn,X,Z);};}}
  /* ---- pisar e esbarrar: a grade de 25 cm chega com a obra. 255 = não se passa; o resto é a altura do piso, em 2 cm ---- */
  const casa=(P,x,z)=>{const G=P.G,i=Math.floor((x+G)/P.CEL),j=Math.floor((z+G)/P.CEL);return i<0||j<0||i>=P.GW||j>=P.GW?0:P.gr[j*P.GW+i];};
  const _ph=pisoH;pisoH=function(X,Z){const h=_ph(X,Z),P=em(X,Z);if(!P||!P.gr)return h;const v=casa(P,X-P.x,Z-P.z);return v&&v<255?max(h,groundH(X,Z)+v/50):h;};
  const _c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone!=='vila')return;const P=em(pos.x,pos.z);if(!P||!P.gr)return;
    const C=P.CEL,G=P.G,W=P.GW,pes=pisoH(pos.x,pos.z);for(let v=0;v<3;v++){let x=pos.x-P.x,z=pos.z-P.z,mx=0,mz=0,m=0;const i0=Math.floor((x-r+G)/C),i1=Math.floor((x+r+G)/C),j0=Math.floor((z-r+G)/C),j1=Math.floor((z+r+G)/C);
      for(let j=max(0,j0);j<=min(W-1,j1);j++)for(let i=max(0,i0);i<=min(W-1,i1);i++){const q=P.gr[j*W+i];if(!q)continue;if(q<255&&!(q>30&&groundH(P.x-G+(i+.5)*C,P.z-G+(j+.5)*C)+q/50-pes>.7))continue;
        const a=x-min(max(x,i*C-G),(i+1)*C-G),b=z-min(max(z,j*C-G),(j+1)*C-G),d=Math.hypot(a,b);let nx,nz,k;if(d>1e-4){if(d>=r)continue;k=r-d;nx=a/d;nz=b/d;}else{nx=x-((i+.5)*C-G);nz=z-((j+.5)*C-G);const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;k=r;}if(k>m){m=k;mx=nx*k;mz=nz*k;}}
      if(!m)break;pos.x+=mx;pos.z+=mz;}};
}
