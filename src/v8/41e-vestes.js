/* ---------- AS VESTES ----------
   Armadura com peso de coisa de verdade. Duas origens:
   · modelo: peça reduzida dos modelos de Felipe por ferramentas/vestes (recorte, 16 mil triângulos, cor, relevo e brilho assados).
     Vem na pose dela, de braço aberto; aqui o braço desce junta por junta, a altura casa com a da pessoa e a largura acompanha o
     tronco sem perder a dobra nem o amassado. O corpo de baixo recolhe, a peça não incha.
   · malha: a camisa de argolas sai da roupa já vestida, ganha o dobro de pontos, cai do peito, dobra na barra e recebe anel por anel.
   Só o jogador veste por aqui; quem ainda não carregou, ou não tem peça nova, segue com a da 41b. */
V8.vestes=(()=>{
const{clamp,mix}=V8,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);},hyp=Math.hypot,PI=Math.PI,TAU=PI*2;
/* folga: quanto a peça fica fora da roupa de baixo, em metros; duro: chapa não acompanha o músculo, só a largura; mole: a parte de pano da 41b que continua por baixo */
const FICHA={
 quinto:{modelo:1,duro:1,folga:.010,chapa:(P,A)=>[P.avambraco(A.couroE)]},
 acolchoada:{modelo:1,duro:0,folga:.006,traje:{longa:.6},chapa:()=>[]},
 camisaMalha:{modelo:1,malha:1,folga:.010,decote:.17,traje:{longa:.6,S:0,zs:null,cor:[.20,.175,.13],manga:[.20,.175,.13]},chapa:()=>[]},
};
const prontos={},pedidos={};
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
/* ---- material: as fotos da peça, com chuva e gasto por cima ---- */
const U={uGasto:{value:0}};
const pinta=(m,pano)=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uWet:V8.bodyU.uWet},U);
  s.fragmentShader=s.fragmentShader.replace('#include <lights_pars_begin>',V8.luzMansa||'#include <lights_pars_begin>').replace('#include <common>','#include <common>\nuniform float uWet,uGasto;')
   .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    roughnessFactor*=mix(1.,${pano?'.58':'.70'},uWet);`)
   .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
    diffuseColor.rgb*=mix(1.,${pano?'.58':'.80'},uWet);{float l=dot(diffuseColor.rgb,vec3(.3,.6,.1)),f=uGasto*metalnessFactor*(1.-smoothstep(.05,.30,l));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.046,.018),f*.8);metalnessFactor*=1.-f*.7;roughnessFactor=mix(roughnessFactor,.95,f*.7);}`);};
  m.customProgramCacheKey=()=>'veste'+(pano?1:0);return m;};
const foto=(src,cor)=>new Promise((ok,ruim)=>{const i=new Image();i.onload=()=>{const t=new THREE.Texture(i);t.flipY=false;t.anisotropy=8;if(cor)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;ok(t);};i.onerror=()=>ruim(new Error('foto da veste'));i.src=src;});
/* pontos iguais separados só pela emenda da foto: a luz tem de passar por cima dela */
const solda=(p,n)=>{const M=new Map(),o=new Uint32Array(n);for(let i=0;i<n;i++){const k=Math.round(p[i*3]*2e4)+','+Math.round(p[i*3+1]*2e4)+','+Math.round(p[i*3+2]*2e4);let j=M.get(k);if(j===undefined){j=i;M.set(k,i);}o[i]=j;}return o;};
const normais=(p,ix,sol)=>{const n=new Float32Array(p.length),a=V(),b=V(),c=V(),e=V(),f=V(),N=V();
  for(let t=0;t<ix.length;t+=3){const q=[ix[t],ix[t+1],ix[t+2]];a.fromArray(p,q[0]*3);b.fromArray(p,q[1]*3);c.fromArray(p,q[2]*3);N.crossVectors(e.subVectors(b,a),f.subVectors(c,a));if(N.lengthSq()<1e-18)continue;N.normalize();
    const L=[a,b,c];for(let k=0;k<3;k++){e.subVectors(L[(k+1)%3],L[k]).normalize();f.subVectors(L[(k+2)%3],L[k]).normalize();const w=Math.acos(clamp(e.dot(f),-1,1)),j=sol[q[k]]*3;n[j]+=N.x*w;n[j+1]+=N.y*w;n[j+2]+=N.z*w;}}
  for(let i=0;i<sol.length;i++){const j=sol[i]*3,l=hyp(n[j],n[j+1],n[j+2])||1;if(sol[i]===i){n[j]/=l;n[j+1]/=l;n[j+2]/=l;}}
  for(let i=0;i<sol.length;i++)if(sol[i]!==i){const j=sol[i]*3;n[i*3]=n[j];n[i*3+1]=n[j+1];n[i*3+2]=n[j+2];}return n;};
const carrega=id=>pedidos[id]||(pedidos[id]=(async()=>{const k=await __pacote('veste-'+id),D=k.dados,t=atob(k.bin),B=new Uint8Array(t.length);for(let i=0;i<t.length;i++)B[i]=t.charCodeAt(i);
  const n=D.v,Q=new Uint16Array(B.buffer,0,n*3),uv=new Uint16Array(B.buffer,n*6,n*2).slice(),ix=new Uint16Array(B.buffer,n*10,D.i).slice(),p=new Float32Array(n*3);for(let i=0;i<n;i++)for(let j=0;j<3;j++)p[i*3+j]=D.min[j]+(D.max[j]-D.min[j])*Q[i*3+j]/65535;
  if(FICHA[id].malha)return prontos[id]={D,p,uv,ix,sol:solda(p,n),mat:argola()};
  const[map,nor,orm]=await Promise.all([foto(k.cor,1),foto(k.nor),foto(k.orm)]),pano=!FICHA[id].duro;
  const mat=pinta(new THREE.MeshStandardMaterial({map,normalMap:nor,normalScale:new THREE.Vector2(1,-1),roughnessMap:orm,metalnessMap:orm,roughness:1,metalness:1,side:THREE.DoubleSide}),pano);
  return prontos[id]={D,p,uv,ix,sol:solda(p,n),mat};})().catch(e=>{console.warn('veste '+id+' não abriu',e);pedidos[id]=null;}));
const pesos=(W,n)=>{const si=new Uint16Array(n*4),sw=new Float32Array(n*4);for(let i=0;i<n;i++){const o={};for(const[b,w]of W[i])if(w>.001)o[b]=(o[b]||0)+w;const L=Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,4),t=L.reduce((a,e)=>a+e[1],0)||1;L.forEach((e,j)=>{si[i*4+j]=+e[0];sw[i*4+j]=e[1]/t;});}return[si,sw];};
const saia=(M,x,y)=>{if(y>M.yL+.07)return M.wTor(y);const t=ss(M.yL+.07,M.yL-.16,y)*.92,s=ss(-.07,.07,x);return[[M.B.hips,1-t],[M.B.legR,t*s],[M.B.legL,t*(1-s)]];};
/* pano e chapa por fora da coxa: o que ficou dentro da perna sai, para a frente ou para o lado */
const coxa=(M,x,y,z,f)=>{const q=ss(M.yL+.10,M.yL-.02,y);if(!q)return[x,z];for(const k of[0,1]){const c=M.pn[k](Math.min(y,M.yL-.13)),a=c.rx*.84+f,b=c.rz*.84+f,dx=x-c.x,dz=z-c.z,h=hyp(dx/a,dz/b);if(h>=1)continue;
  if(Math.abs(x)<=Math.abs(c.x)){z=mix(z,c.z+(dz<0?-1:1)*b*Math.sqrt(1-(dx/a)**2),q);}else{x=mix(x,c.x+dx/Math.max(h,.05),q);z=mix(z,c.z+dz/Math.max(h,.05),q);}}return[x,z];};
/* média corrida, para a largura mudar devagar ao longo do corpo */
const alisa=(a,s)=>a.map((_,i)=>{let t=0,w=0;for(let j=0;j<a.length;j++){const k=Math.exp(-((i-j)**2)/(2*s*s));t+=a[j]*k;w+=k;}return t/w;});

/* ================= O MODELO DESCE OS BRAÇOS E VESTE ================= */
const veste=(id,M)=>{const F=FICHA[id],{D,p,uv,ix,sol,mat}=prontos[id],n=D.v,O=V(...D.ombro),C=V(...D.cotovelo),H=V(...D.pulso),d1=C.clone().sub(O),l1=d1.length(),d2=H.clone().sub(C),l2=d2.length();d1.divideScalar(l1);d2.divideScalar(l2);
  const baixo=V(.035,-1,0).normalize(),giro=(a,b)=>{const e=V().crossVectors(a,b),s=e.length();return[e.divideScalar(s||1),Math.atan2(s,a.dot(b))];},[e1,t1]=giro(d1,baixo),[e2,t2]=giro(d2,d1);
  /* cintura de verdade da pessoa: onde o tronco é mais fino */
  let yC=M.yW,fin=9;for(let y=M.yH+.02;y<M.yS-.20;y+=.01){const r=M.T(y).rx;if(r<fin){fin=r;yC=y;}}
  const de=[D.quadril,D.cintura,D.ombro[1],D.pescoco],pa=[M.yL,yC,M.yS,M.yS+(D.pescoco-D.ombro[1])*(M.yS-M.yL)/(D.ombro[1]-D.quadril)],alt=y=>{let i=0;while(i<2&&y>de[i+1])i++;const k=(pa[i+1]-pa[i])/(de[i+1]-de[i]);return y<de[0]?pa[0]+(y-de[0])*(pa[2]-pa[0])/(de[2]-de[0]):pa[i]+(y-de[i])*k;};
  const A=new Float32Array(n),S=new Float32Array(n),v=V(),q=V(),w=V();
  for(let i=0;i<n;i++){v.set(Math.abs(p[i*3]),p[i*3+1],p[i*3+2]);q.subVectors(v,O);let s=q.dot(d1),d=q.addScaledVector(d1,-s).length();w.subVectors(v,C);const u=w.dot(d2),du=w.addScaledVector(d2,-Math.max(0,u)).length();if(s>l1&&du<d){s=l1+Math.max(0,u);d=du;}S[i]=s;
    A[i]=ss(-.05,.075,s)*(1-ss(.105,.165,d-Math.max(0,q.y)*.5)*(1-ss(.10,.18,s)*ss(O.y-.24,O.y-.18,v.y)));}
  /* largura: a peça e a pessoa medidas altura por altura */
  const N=40,y0=M.yL-.45,y1=M.yS-.06,hy=(y1-y0)/(N-1),m=Array.from({length:N},()=>[0,-9,9]);
  for(let i=0;i<n;i++){if(A[i]>.08)continue;const j=Math.round((alt(p[i*3+1])-y0)/hy);if(j<0||j>=N)continue;const t=m[j],z=p[i*3+2];t[0]=Math.max(t[0],Math.abs(p[i*3]));t[1]=Math.max(t[1],z);t[2]=Math.min(t[2],z);}
  for(let j=N-2;j>=0;j--)if(m[j][1]<-5)m[j]=m[j+1];for(let j=1;j<N;j++)if(m[j][1]<-5)m[j]=m[j-1];
  const T=m.map((t,j)=>M.T(y0+j*hy)),sg=F.duro?5:3.4,kx=alisa(m.map((t,j)=>(T[j].rx+F.folga)/t[0]),sg),kz=alisa(m.map((t,j)=>(T[j].rz+F.folga)*2/(t[1]-t[2])),sg),cm=alisa(m.map(t=>(t[1]+t[2])/2),3),ct=alisa(T.map(t=>t.z),3);
  const pega=(a,y)=>{const f=clamp((y-y0)/hy,0,N-1.001),i=Math.floor(f);return mix(a[i],a[i+1],f-i);};
  /* braço: grossura da manga da peça contra a da pessoa */
  let gm=0,c=0;for(let i=0;i<n;i++)if(A[i]>.95&&S[i]>.10&&S[i]<l1){v.set(Math.abs(p[i*3]),p[i*3+1],p[i*3+2]).sub(O);v.addScaledVector(d1,-v.dot(d1));gm+=v.length();c++;}gm=c?gm/c:.07;
  const bm=M.br[1]((M.yS+M.yE)/2),kb=F.duro?1:clamp((Math.max(bm.rx,bm.rz)+.006)/gm,.72,1.25),ky=(M.yS-M.yWr)/(l1+l2),axk=M.ax/O.x;
  const P=new Float32Array(n*3),W=new Array(n);
  for(let i=0;i<n;i++){const g=p[i*3]<0?-1:1,x=Math.abs(p[i*3]),y=p[i*3+1],z=p[i*3+2],a=A[i],Y=alt(y),top=ss(y1-.10,y1+.06,Y),fx=mix(pega(kx,Y),axk,top);
    const tx=x*fx,tz=pega(ct,Y)+(z-pega(cm,Y))*pega(kz,Y);let X=tx,Yf=Y,Z=tz;
    if(a>.001){v.set(x,y,z);const e=ss(l1-.07,l1+.07,S[i]);if(e>0)v.sub(C).applyAxisAngle(e2,t2*e).add(C);v.sub(O).applyAxisAngle(e1,t1*a);const h=ss(0,.55,a),kr=mix(1,kb,a);
      const bx=M.ax+v.x*kr,by=M.yS+v.y*mix(1,ky,a),bz=mix(pega(ct,M.yS-.06),bm.z,ss(.1,.3,S[i]))*1+v.z*kr;X=mix(tx,bx,h);Yf=mix(Y,by,h);Z=mix(tz,bz,h);}
    if(a<.1)[X,Z]=coxa(M,X,Yf,Z,F.folga);P[i*3]=X*g;P[i*3+1]=Yf;P[i*3+2]=Z;
    const tr=Yf>M.yS+.02&&a<.5&&X<.11?(()=>{const k=ss(M.yS+.02,M.yS+.14,Yf)*.45;return[[M.B.torso,1-k],[M.B.neck,k]];})():saia(M,X*g,Yf);
    W[i]=a>.001?[...tr.map(e=>[e[0],e[1]*(1-a)]),...M.armW(g,Yf).map(e=>[e[0],e[1]*a])]:tr;}
  for(let i=0;i<n;i++)if(sol[i]!==i)W[i]=W[sol[i]];
  const g=new THREE.BufferGeometry(),[si,sw]=pesos(W,n);g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(normais(P,ix,sol),3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2,true));g.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));g.setIndex(new THREE.BufferAttribute(ix,1));
  g.userData={mat,bra:A};return g;};

/* ================= O CORPO RECOLHE DEBAIXO DA PEÇA ================= */
const recolhe=(geo,g,M)=>{const P=g.attributes.position,A=g.userData.bra,NA=40,DY=.018,Y0=M.yK-.1,NY=Math.ceil((M.yN+.12-Y0)/DY),G=[0,1,2].map(()=>new Float32Array(NA*NY)),cz=y=>M.T(clamp(y,M.yK,M.yS)).z,ang=(x,z)=>Math.floor((Math.atan2(x,z)/TAU+1)%1*NA)%NA;
  const por=(k,x,y,z)=>{const j=Math.floor((y-Y0)/DY);if(j<0||j>=NY)return;const i=ang(x,z)+j*NA;G[k][i]=Math.max(G[k][i],hyp(x,z));};
  for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);if(A[i]<.6)por(0,x,y,z-cz(y));if(A[i]>.35){const k=x<0?1:2,c=M.br[k-1](y);por(k,x-c.x,y,z-c.z);}}
  /* buraco de um ponto entre vizinhos cheios não é vão */
  const lim=G.map(q=>{const o=q.slice();for(let j=1;j<NY-1;j++)for(let a=0;a<NA;a++){const i=a+j*NA;if(!q[i]){const u=q[i-NA],d=q[i+NA],l=q[(a+1)%NA+j*NA],r=q[(a+NA-1)%NA+j*NA];if(u&&d||l&&r)o[i]=Math.max(u,d,l,r);}}
    const s=o.slice();for(let j=1;j<NY-1;j++)for(let a=0;a<NA;a++){const i=a+j*NA;if(!o[i])continue;let m=o[i];for(let u=-1;u<=1;u++)for(let w=-1;w<=1;w++){const k=o[(a+u+NA)%NA+(j+w)*NA];if(!k){m=u||w?m:0;continue;}m=Math.min(m,k);}s[i]=m;}return s;});
  const B=geo.attributes.position,SI=geo.attributes.skinIndex,SW=geo.attributes.skinWeight,dentro=new Uint8Array(B.count),b=M.B;
  for(let i=0;i<B.count;i++){const o={};for(let k=0;k<4;k++){const s=SI.getComponent(i,k);o[s]=(o[s]||0)+SW.getComponent(i,k);}const f=(...L)=>L.reduce((t,k)=>t+(o[k]||0),0);if(f(b.head,b.neck,b.wristL,b.wristR)>.45)continue;
    const x=B.getX(i),y=B.getY(i),z=B.getZ(i),br=f(b.armL,b.elbowL,b.armR,b.elbowR)>.5,k=br?(x<0?1:2):0,c=br?M.br[k-1](y):{x:0,z:cz(y)},j=Math.floor((y-Y0)/DY);if(j<0||j>=NY)continue;
    if(!br&&f(b.legL,b.kneeL,b.legR,b.kneeR)>.3&&y<M.yL+.02){const a=ang(x,z-c.z);let h=j;if(!lim[0][a+j*NA])continue;while(h>0&&lim[0][a+(h-1)*NA])h--;const q=1-.20*ss(.02,.12,y-(Y0+h*DY))*ss(M.yL+.02,M.yL-.10,y),L=M.pn[x<0?0:1](Math.min(y,M.yL-.13));B.setX(i,L.x+(x-L.x)*q);B.setZ(i,L.z+(z-L.z)*q);dentro[i]=1;if(y<M.yL-.06)continue;}
    const r=hyp(B.getX(i)-c.x,B.getZ(i)-c.z),l=lim[k][ang(x-c.x,z-c.z)+j*NA];if(!l)continue;dentro[i]=1;const m=Math.max(.02,l-.012);if(r>m){const q=m/r;B.setX(i,c.x+(B.getX(i)-c.x)*q);B.setZ(i,c.z+(B.getZ(i)-c.z)*q);}}
  B.needsUpdate=true;geo.userData.dentro=dentro;};

/* ================= A MALHA DE ARGOLAS ================= */
const argola=(()=>{let m=null;return()=>{if(m)return m;
  /* quatro em uma: cada argola deita para um lado, a fileira de baixo para o outro */
  const N=512,rep=8,R=.60,f=.125,h=new Float32Array(N*N),cob=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*rep,v=y/N*rep;let a=-1;for(let j=Math.floor(v*2)-2;j<=Math.floor(v*2)+3;j++){const cy=j*.5,im=((j%2)+2)%2,o=im*.5;for(let i=Math.floor(u-o)-1;i<=Math.floor(u-o)+2;i++){const dx=u-i-o,dy=(v-cy)*1.15,d=Math.abs(hyp(dx,dy)-R*.92);if(d<f){const z=Math.sqrt(f*f-d*d)+(im?-1:1)*dy*.34+.02;if(z>a)a=z;}}}
    h[y*N+x]=a<-.5?-.30:a;cob[y*N+x]=a<-.5?0:1;}
  const cv=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c;},tx=(f,cor)=>{const c=cv(),x=c.getContext('2d'),I=x.createImageData(N,N);for(let i=0;i<N*N;i++){const q=f(i%N,i/N|0,i);I.data[i*4]=q[0];I.data[i*4+1]=q[1];I.data[i*4+2]=q[2];I.data[i*4+3]=255;}x.putImageData(I,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.flipY=false;if(cor)t.colorSpace=THREE.SRGBColorSpace;return t;};
  const H=(x,y)=>h[((y+N)%N)*N+(x+N)%N],map=tx((x,y,i)=>{const k=cob[i]?clamp(.62+h[i]*1.25,.25,1):.10,s=V8.hash2(x*rep/N|0,y*rep*2/N|0)*.16+.9;return[158*k*s,150*k*s,138*k*s];},1),
    nor=tx((x,y)=>{const a=(H(x-1,y)-H(x+1,y))*N/rep/2*.55,b=(H(x,y-1)-H(x,y+1))*N/rep/2*.55,l=hyp(a,b,1);return[127.5+a/l*127.5,127.5+b/l*127.5,127.5+1/l*127.5];}),orm=tx((x,y,i)=>[255,cob[i]?125+40*(1-h[i]):235,cob[i]?205:60]);
  m=pinta(new THREE.MeshStandardMaterial({map,normalMap:nor,normalScale:new THREE.Vector2(.7,.7),roughnessMap:orm,metalnessMap:orm,roughness:1,metalness:1,side:THREE.DoubleSide}),0);return m;};})();
const malha=(geo,M,F_)=>{const g0=veste('camisaMalha',M),sol=prontos.camisaMalha.sol,A=g0.userData.bra,p=[],w=[],F=[],cl=[],cz=y=>M.T(clamp(y,M.yK,M.yS)).z,ler=(g,i)=>{const o=[];for(let k=0;k<4;k++)o.push([g.attributes.skinIndex.getComponent(i,k),g.attributes.skinWeight.getComponent(i,k)]);return o;};
  {const P=g0.attributes.position,I=g0.index.array,nv=new Int32Array(P.count).fill(-1);for(let t=0;t<I.length;t++){const i=sol[I[t]];if(nv[i]<0){nv[i]=p.length;p.push([P.getX(i),P.getY(i),P.getZ(i)]);w.push(ler(g0,i));cl.push(A[i]);}F.push(nv[i]);}}
  /* ponta de cinto e calombo do modelo somem: cada ponto do tronco volta para perto da vizinhança dele */
  {const NA=30,DY=.045,G=new Map(),q=i=>{const[x,y,z]=p[i],c=cz(y);return[Math.floor((Math.atan2(x,z-c)/TAU+1)%1*NA),Math.round(y/DY),hyp(x,z-c),c];};for(let i=0;i<p.length;i++)if(cl[i]<.15&&p[i][1]<M.yS-.06){const[a,j,r]=q(i);for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){const k=(a+u+NA)%NA+'|'+(j+v);(G.get(k)||G.set(k,[]).get(k)).push(r);}}
    for(const v of G.values())v.sort((a,b)=>a-b);for(let i=0;i<p.length;i++)if(cl[i]<.15&&p[i][1]<M.yS-.06){const[a,j,r,c]=q(i),g=G.get(a+'|'+j),m=g[g.length>>1],f=clamp(r,m*.965,m*1.035)/r;p[i]=[p[i][0]*f,p[i][1],c+(p[i][2]-c)*f];}}
  /* duas mangas: a de cima acaba no cotovelo, com a barra solta; a de baixo vai ao pulso */
  for(let i=0;i<p.length;i++)if(cl[i]>.9){const[x,y,z]=p[i],c=M.br[x<0?0:1](y),d=y-(M.yE+.045),f=d>0?1+.11*Math.exp(-d/.10)+.03*Math.sin(y*70+Math.atan2(x-c.x,z-c.z)):1;p[i]=[c.x+(x-c.x)*f,y,c.z+(z-c.z)*f];}
  /* barra: o peso abre dobras largas */
  for(let i=0;i<p.length;i++)if(cl[i]<.1){const[x,y,z]=p[i],d=ss(M.yL+.16,M.yL-.14,y),c=cz(y),t=Math.atan2(x,z-c),f=1+d*(.022*Math.sin(t*7+.6)+.018*Math.sin(t*11+2.1));p[i]=[x*f,y,c+(z-c)*f];}
  {let b=9;for(let i=0;i<p.length;i++)if(cl[i]<.1)b=Math.min(b,p[i][1]);for(let i=0;i<p.length;i++)if(cl[i]<.1&&p[i][1]<b+.026)p[i][1]=b+.010;}
  /* decote em V */
  const yv=M.yS-F_.decote+.05,lin=(x,y)=>y-(yv+Math.abs(x)*1.5),fr=i=>p[i][2]>cz(p[i][1])&&cl[i]<.3;for(let i=0;i<p.length;i++){if(!fr(i)||Math.abs(p[i][0])>.11)continue;const d=lin(p[i][0],p[i][1]);if(Math.abs(d)<.012)p[i][1]-=d;}
  let Q=[];for(let t=0;t<F.length;t+=3){const k=[F[t],F[t+1],F[t+2]];if(k.every(i=>fr(i)&&lin(p[i][0],p[i][1])>-.0015))continue;Q.push(...k);}
  /* a coifa vem da roupa, com a mesma argola */
  {const P=geo.attributes.position,aS=geo.attributes.aS,I=geo.index.array,fica=[],nv=new Map();for(let t=0;t<I.length;t+=3){const k=[I[t],I[t+1],I[t+2]];if(!k.every(i=>Math.abs(aS.getZ(i)-3)<.1)){fica.push(...k);continue;}for(const i of k){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),c=Math.round(x*1e4)+','+Math.round(y*1e4)+','+Math.round(z*1e4);let j=nv.get(c);if(j===undefined){j=p.length;nv.set(c,j);p.push([x,y,z]);w.push(ler(geo,i));cl.push(-1);}Q.push(j);}}geo.setIndex(fica);}
  /* argola em volta do tronco, do braço ou da cabeça; a emenda fica nas costas */
  const pos=[],uv=[],nx=[],W=[],bra=[],ja=new Map(),PA=.0085,nV=[.19,.065,.12].map(r=>Math.round(TAU*r/PA/8));
  for(let t=0;t<Q.length;t+=3){const k=[Q[t],Q[t+1],Q[t+2]],m=cl[k[0]]<0?2:(cl[k[0]]+cl[k[1]]+cl[k[2]])/3>.5?1:0,lado=p[k[0]][0]<0?0:1;let U_=k.map(i=>{const[x,y,z]=p[i],c=m===1?M.br[lado](y):{x:0,z:m?M.hc[2]:cz(y)};return[(Math.atan2(-(x-c.x),-(z-c.z))/TAU+1)%1,y];});const mx=Math.max(...U_.map(u=>u[0]));U_=U_.map(u=>[mx-u[0]>.5?u[0]+1:u[0],u[1]]);
    k.forEach((i,q)=>{const u=U_[q][0]*nV[m],v=-U_[q][1]/PA/8,c=i+'|'+Math.round(u*200)+'|'+m;let j=ja.get(c);if(j===undefined){j=pos.length/3;ja.set(c,j);pos.push(...p[i]);uv.push(u,v);W.push(w[i]);bra.push(Math.max(0,cl[i]));}nx.push(j);});}
  const g=new THREE.BufferGeometry(),N=pos.length/3,pf=new Float32Array(pos),ix=N>65535?new Uint32Array(nx):new Uint16Array(nx),[si,sw]=pesos(W,N);g.setAttribute('position',new THREE.BufferAttribute(pf,3));g.setAttribute('normal',new THREE.BufferAttribute(normais(pf,ix,solda(pf,N)),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(uv),2));g.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));g.setIndex(new THREE.BufferAttribute(ix,1));
  g0.dispose();g.userData={mat:argola(),bra};return g;};

/* ================= LIGAÇÃO COM O CORPO ================= */
let med=null,meu=false;
const _bc=V8.batechapa;V8.batechapa=function(def,M,sp){if(meu)med=M;return _bc(def,M,sp);};
const _bb=V8.buildBody;V8.buildBody=function(m,sp){const F=meu&&sp.armor&&FICHA[sp.armor],ok=F&&prontos[sp.armor];if(!ok)return _bb(m,sp);
  const D=V8.ARMADURAS,a=D[sp.armor];med=null;let g;try{D[sp.armor]={...a,aperta:F.modelo?0:a.aperta,chapa:F.chapa||a.chapa,traje:k=>Object.assign(a.traje(k),F.traje||{})};g=_bb(m,sp);}finally{D[sp.armor]=a;}
  if(!med)return g;const v=F.malha?malha(g,med,F):veste(sp.armor,med);if(v){if(F.modelo)recolhe(g,v,med);if(V8.esq72&&V8.esq72.reparteGeo)V8.esq72.reparteGeo(v,med);v.boundingSphere=g.boundingSphere.clone();g.userData.vestes=v;}return g;};
const _dr=V8.dress;V8.dress=function(k,sp,keep){const antes=meu;meu=k===P&&!V8.semVestes;try{_dr(k,sp,keep);}finally{meu=antes;}
  if(k.vestes){k.g.remove(k.vestes);k.vestes.geometry.dispose();k.vestes=null;}
  const v=k.body.geometry.userData.vestes;if(v){const o=k.vestes=new THREE.SkinnedMesh(v,v.userData.mat);o.name='vestes';o.castShadow=o.receiveShadow=true;o.userData.keep=o.userData.corpo=true;o.boundingSphere=v.boundingSphere;k.g.add(o);o.bind(k.body.skeleton,new THREE.Matrix4());}
  const F=FICHA[sp.armor];if(k===P&&F&&F.modelo&&!prontos[sp.armor]&&!V8.semVestes)carrega(sp.armor).then(r=>{if(r&&player.armor===sp.armor){P._v8key=null;equipArmor(player.armor);}});
  return k;};
{const o=V8.poseAll;let t=0;V8.poseAll=d=>{o(d);if((t-=d)<0){t=1;U.uGasto.value=V8.chapaDele.userData.u.uGasto.value;}};}
return{FICHA,prontos,carrega};
})();
