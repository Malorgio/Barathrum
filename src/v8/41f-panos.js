/* ---------- PANO E PELO ----------
   Capa e manto de quem joga. O pano nasce no pescoço, deita no ombro que encontrar (roupa, malha ou chapa), cai a prumo dali e
   abre pregas até a barra, que rasga e suja. O pelo é tufo por tufo, da raiz escura à ponta clara. Medidas em metros.
   O movimento usa a mesma conta da capa de 40-corpo.js: aSolto diz o quanto cada ponto é livre. */
V8.panos=(()=>{
const{clamp,mix}=V8,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);},hyp=Math.hypot,PI=Math.PI,TAU=PI*2,T=V8.vestes.T,h2=V8.hash2;
/* trama: sarja de fio grosso, clara só no alto do fio */
let M_=null;const lã=()=>{if(M_)return M_;const N=256,h=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const a=(x+y*2)%16/16,b=(x*2-y+N*2)%16/16;h[y*N+x]=.55*Math.sin(a*PI)+.30*Math.sin(b*PI)+.22*h2(x>>1,y>>1);}
  const tx=(f,cor)=>{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),I=x.createImageData(N,N);for(let i=0;i<N*N;i++){const q=f(i%N,i/N|0);I.data[i*4]=q[0];I.data[i*4+1]=q[1];I.data[i*4+2]=q[2];I.data[i*4+3]=255;}x.putImageData(I,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.repeat.set(3,3);if(cor)t.colorSpace=THREE.SRGBColorSpace;return t;},H=(x,y)=>h[((y+N)%N)*N+(x+N)%N];
  const map=tx((x,y)=>{const k=190+60*clamp(H(x,y),0,1);return[k,k,k];},1),nor=tx((x,y)=>{const a=(H(x-1,y)-H(x+1,y))*.9,b=(H(x,y-1)-H(x,y+1))*.9,l=hyp(a,b,1);return[127.5+a/l*127.5,127.5+b/l*127.5,127.5+127.5/l];});
  return M_=T.pinta(new THREE.MeshStandardMaterial({map,normalMap:nor,normalScale:new THREE.Vector2(.60,.60),roughness:.95,metalness:0,vertexColors:true,side:THREE.DoubleSide}),2);};
/* névoa: a mesma lã, rala, com fiapos que deixam ver através */
let N_=null;const nevoa=()=>{if(N_)return N_;const b=lã(),W=128,c=document.createElement('canvas');c.width=c.height=W;const x=c.getContext('2d'),I=x.createImageData(W,W);for(let j=0;j<W;j++)for(let i=0;i<W;i++){const u=i/W*TAU,v=j/W*TAU,f=Math.sin(u*3+1.3*Math.sin(v+1))+.7*Math.sin(u*7+1.1*Math.sin(v*2))+.5*Math.sin(u*13+Math.sin(v*3)+2),k=130+46*f+22*h2(i,j);I.data.set([k,k,k,255],(j*W+i)*4);}x.putImageData(I,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;
 return N_=T.pinta(new THREE.MeshStandardMaterial({map:b.map,normalMap:b.normalMap,normalScale:new THREE.Vector2(.3,.3),alphaMap:t,transparent:true,opacity:1,depthWrite:true,roughness:.95,metalness:0,vertexColors:true,side:THREE.DoubleSide}),2);};
/* couro: grão fino e vinco largo, sem luz pintada */
let gr=null;const co={};const couro=obra=>{if(co[obra])return co[obra];if(!gr){const N=256,h=new Float32Array(N*N),vr=(x,y,c)=>{const i=Math.floor(x/c),j=Math.floor(y/c),n=N/c,a=ss(0,1,x/c-i),b=ss(0,1,y/c-j),q=(u,v)=>h2((i+u)%n+c*3.1,(j+v)%n+c*7.7);return mix(mix(q(0,0),q(1,0),a),mix(q(0,1),q(1,1),a),b);};for(let y=0;y<N;y++)for(let x=0;x<N;x++)h[y*N+x]=.34*vr(x,y,32)+.30*vr(x,y,8)+.24*vr(x,y,4)+.12*vr(x,y,2);
  const tx=(q,cor)=>{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),I=x.createImageData(N,N);for(let i=0;i<N*N;i++)I.data.set(q(i%N,i/N|0),i*4);x.putImageData(I,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(cor)t.colorSpace=THREE.SRGBColorSpace;return t;},H=(x,y)=>h[((y+N)%N)*N+(x+N)%N];
  gr=[tx((x,y)=>{const k=150+95*H(x,y);return[k,k,k,255];},1),tx((x,y)=>{const a=(H(x-1,y)-H(x+1,y))*2.4,b=(H(x,y-1)-H(x,y+1))*2.4,l=hyp(a,b,1);return[127.5+a/l*127.5,127.5+b/l*127.5,127.5+127.5/l,255];})];}
 const m=new THREE.MeshStandardMaterial({map:gr[0],normalMap:gr[1],normalScale:new THREE.Vector2(.55,.55),roughness:.72,metalness:0,vertexColors:true,side:THREE.DoubleSide});/* é a roupa do corpo: não pode ganhar do bracelete e da placa que vão por cima */m.userData.rente=1;return co[obra]=T.pinta(m,0,obra);};
/* a túnica marcada sai do corpo e volta como malha própria, de couro */
const muda=(g,obra)=>{const S=g.attributes.aS,I=g.index.array,nv=new Int32Array(S.count).fill(-1),L=[],fica=[],ix=[],m=i=>Math.abs(S.getX(i)-.7031)<2e-4;for(let t=0;t<I.length;t+=3){const k=[I[t],I[t+1],I[t+2]];if(!k.every(m)){fica.push(...k);continue;}for(const i of k){if(nv[i]<0){nv[i]=L.length;L.push(i);}ix.push(nv[i]);}}if(!L.length)return null;
 const b=new THREE.BufferGeometry();for(const n of['position','normal','uv','color','skinIndex','skinWeight']){const a=g.attributes[n];if(!a)continue;const q=new a.array.constructor(L.length*a.itemSize);L.forEach((i,j)=>{for(let c=0;c<a.itemSize;c++)q[j*a.itemSize+c]=a.array[i*a.itemSize+c];});b.setAttribute(n,new THREE.BufferAttribute(q,a.itemSize,a.normalized));}
 b.setAttribute('aSolto',new THREE.BufferAttribute(new Float32Array(L.map(i=>clamp((-S.getW(i)-.0005)/.0185,0,1)*.5)),1));b.setIndex(L.length>65535?new THREE.BufferAttribute(new Uint32Array(ix),1):new THREE.BufferAttribute(new Uint16Array(ix),1));g.setIndex(fica);b.userData={mat:couro(obra)};return b;};
const novo=()=>({p:[],c:[],uv:[],w:[],s:[],i:[],n:[]});
const poe=(g,p,c,uv,w,s)=>{g.p.push(p);g.c.push(c);g.uv.push(uv);g.w.push(w);g.s.push(s);return g.p.length-1;};
/* tufos semeados por cima de uma superfície já feita */
const pelo=(g,tri,o)=>{const A=[],V=(i)=>g.p[i];let t=0;const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],un=a=>{const l=hyp(...a)||1;return a.map(v=>v/l);};
  for(let q=0;q<tri.length;q+=3){t+=hyp(...cr(sub(V(tri[q+1]),V(tri[q])),sub(V(tri[q+2]),V(tri[q]))))/2;A.push(t);}
  for(let k=0;k<o.n;k++){const r=h2(k,1.7)*t;let a=0,b=A.length-1;while(a<b){const m=(a+b)>>1;if(A[m]<r)a=m+1;else b=m;}const[i,j,l]=[tri[a*3],tri[a*3+1],tri[a*3+2]];let u=h2(k,3.1),v=h2(k,5.3);if(u+v>1){u=1-u;v=1-v;}const P=[0,1,2].map(e=>V(i)[e]+(V(j)[e]-V(i)[e])*u+(V(l)[e]-V(i)[e])*v);
    let N=un(cr(sub(V(j),V(i)),sub(V(l),V(i))));if(N[0]*(P[0]-o.cx)+N[1]*.25+N[2]*(P[2]-o.cz)<0)N=N.map(x=>-x);
    const q=h2(k,7.9),mecha=h2(Math.floor(P[0]*22),Math.floor(P[1]*16)+Math.floor(P[2]*22)*7),L=o.L*(.55+.7*q)*(.75+.5*mecha),cai=un([N[0]*.55+(h2(k,9.1)-.5)*.55+(mecha-.5)*.5,-1+N[1]*.3,N[2]*.55+(h2(k,2.3)-.5)*.55]),lado=un(cr(cai,N)),w=o.w*(.6+.8*h2(k,4.4)),tom=(.55+.8*h2(k,6.6))*(.75+.5*mecha),W=g.w[i],S=g.s[i];
    const em=(f,e,la)=>[0,1,2].map(x=>P[x]+N[x]*(.004+e)+cai[x]*L*f+lado[x]*w*la),c=(k_)=>o.cor.map((x,e)=>mix(x*.22,mix(x,o.ponta[e],k_),Math.min(1,k_*1.6+.1))*tom),n0=[em(0,0,-.5),em(0,0,.5),em(.5,.016,-.42),em(.5,.016,.42),em(1,.008,0)].map((p,x)=>{const n=poe(g,p,c([0,0,.55,.55,1][x]),[.5,.5],W,S);g.n[n]=un([N[0],N[1]+.45,N[2]]);return n;});
    g.i.push(n0[0],n0[1],n0[2],n0[1],n0[3],n0[2],n0[2],n0[3],n0[4]);}};
/* corpo vestido visto de fora: altura do ombro em cada ponto do chão e raio em cada direção */
const mede=(L,M,fora)=>{const D=.014,N=56,H=new Float32Array(N*N).fill(-9),NA=72,DY=.02,Y0=M.yA,NY=Math.ceil((M.yS+.12-Y0)/DY),R=new Float32Array(NA*NY),cz=M.T(M.yS).z;
  for(const g of L){const P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i)-cz;if(y>M.yS+.09||hyp(x,z)<.06&&y>M.yS||fora&&z<-fora)continue;/* aljava vai por fora da capa */if(y>M.yS-.24){const a=Math.round(x/D+N/2),b=Math.round(z/D+N/2);for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){const k=(a+u)+(b+v)*N;if(a+u>=0&&a+u<N&&b+v>=0&&b+v<N)H[k]=Math.max(H[k],y);}}
    if(Math.abs(x)>M.ax-.015&&y<M.yS-.17||y>M.yS-.02&&hyp(x,z)<.16&&z>.05)continue;/* barba e queixo não empurram o pano */const j=Math.floor((y-Y0)/DY);if(j<0||j>=NY)continue;const a=Math.floor((Math.atan2(x,-z)/TAU+1)%1*NA)%NA,r=hyp(x,z);for(let u=-1;u<=1;u++){const k=(a+u+NA)%NA+j*NA;R[k]=Math.max(R[k],r);}}}
  const alt=(x,z)=>{let s=0,w=0,mx=-9;const a=x/D+N/2,b=z/D+N/2;for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++){const i=Math.round(a)+u,j=Math.round(b)+v;if(i<0||j<0||i>=N||j>=N)continue;const h=H[i+j*N];if(h<0)continue;const k=Math.exp(-(u*u+v*v)/3);s+=h*k;w+=k;if(u*u+v*v<3)mx=Math.max(mx,h);}return w?mix(s/w,mx,.6):-9;};
  /* dali para baixo o pano não volta para dentro: guarda o mais saliente, com folga que cede devagar */
  const Q=new Float32Array(NA*NY);for(let a=0;a<NA;a++){let m=0;for(let j=NY-1;j>=0;j--){m=Math.max(m*.997,R[a+j*NA]);Q[a+j*NA]=m;}}
  const raio=(a,y)=>{const f=((a/TAU+1)%1)*NA-.5,i=Math.floor(f),q=f-i,j=clamp(Math.floor((y-Y0)/DY),0,NY-1),g=(u,v)=>Q[(i+u+NA)%NA+clamp(j+v,0,NY-1)*NA];return mix((g(0,0)+g(0,1)+g(-1,0))/3,(g(1,0)+g(1,1)+g(2,0))/3,q);};/* rente: só o que está naquela altura, para saia que nasce na cintura */const rente=(a,y)=>{const i=Math.floor(((a/TAU+1)%1)*NA),j=clamp(Math.floor((y-Y0)/DY),0,NY-1);let m=0;for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++)m=Math.max(m,R[(i+u+NA)%NA+clamp(j+v,0,NY-1)*NA]);return m;};return{alt,raio,rente,cz};};
const capa=(L,M,o)=>{const g=novo(),{alt,raio,cz}=mede(L,M,o.fora),B=M.B,NC=o.nc||92,KO=9,NR=30,yb=Math.max(M.yA+.05,M.yS-(o.L||1.05)),sd=o.semente||3,tri=[],id=[];
  const rs=a=>ruidoA(a,sd),peso=(x,y,a,f)=>{const q=Math.abs(a),br=f*ss(1.0,1.45,q)*ss(M.yE-.02,M.yS-.06,y),k=ss(M.yL+.10,M.yK+.05,y),s=ss(-.14,.14,x),t=br*.62,A=x<0?B.armL:B.armR,c=ss(M.yS+.03,M.yS+.10,y)*.3;const C=y>M.yL+.10?M.wTor(clamp(y,M.yH,M.yS)).map(e=>[e[0],e[1]*(1-t)*(1-c)]):[[B.hips,(1-k*.42)],[B.legR,k*.42*s],[B.legL,k*.42*(1-s)]];return[...C,[A,t],[B.neck,c*(1-t)]];};
  const tH=o.tH||2.86,tB=o.tB||1.38,cor=(a,y,f)=>{const n=T.ruido(a*3+20,y*7,sd)*.6+T.ruido(a*11+40,y*19,sd+3)*.4,d=ss(M.yK+.10,yb,y),ve=T.ruido(a*26+7,y*2.2,sd+5),ma=ss(.52,.72,T.ruido(a*2.1+60,y*4.5,sd+8)),k=(.60+.62*n)*(.80+.40*f)*mix(.74,1.18,ve)*(1-.30*ma)*(1+.28*ss(M.yS-.10,M.yS+.03,y));return o.cor.map((c,e)=>mix(c*k,(o.lama||[.062,.046,.032])[e]*(.6+.6*n),d*.62*ss(.25,.6,n+d*.3)));};
  for(let c=0;c<=NC;c++){const u=c/NC*2-1,col=[];id.push(col);let rg=0;{const q=(u+1)*NC/2;rg=(o.rasga??.10)*(.30*rs(u*9)+.55*Math.pow(rs(u*31+7),3)*1.6+.35*h2(c,sd));}
    /* ombro: do pescoço para fora, deitado na altura que achar */
    const aT=u*tH,ro0=.083,a0=aT;let yA=M.yS,rA=.1;const rb=Math.max(raio(a0,M.yS-.09),.11)+.012;let ya=9;
    for(let k=0;k<=KO;k++){const f=k/KO,r=mix(ro0,rb,f),x=Math.sin(a0)*r,z=-Math.cos(a0)*r,hh=alt(x,z);let y=k===0?M.yS+.088:Math.min(ya-.0015,Math.max(hh>0?hh+.014:-9,ya-.030));if(k<3)y=Math.max(y,mix(M.yS+.088,M.yS+.045,k/3));ya=y;const pr=.006*Math.sin(u*46+k*.25)*ss(0,.3,f);
      col.push(poe(g,[x,y+pr,cz+z],cor(a0,y,.5+pr*60),[a0*.9,y*4+f],peso(x,y,a0,1),0));yA=y;rA=r;}
    /* o ombro arredonda: sem quina entre o que deita e o que cai */
    /* queda: a prumo, fecha para trás do braço e abre prega */
    for(let k=1;k<=NR;k++){const f=k/NR,y=yA-(yA-yb-rg)*Math.pow(f,1.08),d=ss(yA,M.yS-.34,y),a=u*mix(tH,tB,d*(1-.10*Math.sin(f*PI))),q=ss(yA-.02,M.yL,y),on=Math.sin(u*(o.pregas||17)+sd*1.9+.5*Math.sin(f*2.2+u*3))+.55*Math.sin(u*(o.pregas||17)*1.73+sd*.7)+.35*Math.sin(u*9+f*1.4),am=mix(.004,o.onda||.026,Math.pow(q,.8)),r=Math.max(raio(a,y),rA*mix(1,.80,ss(0,.3,f)))+.016+am*(1.15+on)+(o.abre??.06)*f*f+.125*Math.exp(-(((a+.90)/.46)**2))*ss(M.yW,M.yL-.12,y)/* a ponta da bainha levanta o pano */,x=Math.sin(a)*r,z=-Math.cos(a)*r;
      col.push(poe(g,[x,y,cz+z],cor(a,y,clamp(.5+on*.32,0,1)),[u*tB*1.5,y*4],peso(x,y,a,1),ss(M.yS-.08,yb,y)));}
    for(let v=0;v<5;v++){const q=col.map(i=>g.p[i]);for(let k=4;k<KO+9;k++){const f=.5*ss(3,KO-1,k)*(1-ss(KO+3,KO+9,k));g.p[col[k]]=q[k].map((c,e)=>mix(c,(q[k-1][e]+q[k+1][e])/2,f));if(k<=KO){const o=g.p[col[k]],h=alt(o[0],o[2]-cz);if(h>0)o[1]=Math.max(o[1],h+mix(.009,-.022,ss(KO-4,KO,k)));}}}
    /* barra dobrada para dentro: o pano tem grossura */
    const e=g.p[col[col.length-1]],r=hyp(e[0],e[2]-cz);for(const[dr,dy]of[[.007,.002],[.011,.030]])col.push(poe(g,[e[0]*(1-dr/r),e[1]+dy,cz+(e[2]-cz)*(1-dr/r)],g.c[col[col.length-1]].map(v=>v*.55),[u*2,dy*4],g.w[col[col.length-1]],g.s[col[col.length-1]]));}
  const n=id[0].length;for(let c=0;c<NC;c++)for(let r=0;r<n-1;r++){const a=id[c][r],b=id[c+1][r],d=id[c][r+1],e=id[c+1][r+1];tri.push(a,b,d,b,e,d);}g.i.push(...tri);
  /* beirada da frente, dobrada */
  for(const c of[0,NC]){const k=c?-1:1;let ant=null;for(let r=0;r<n-2;r++){const i=id[c][r],q=id[c+k][r],P=g.p[i],V=g.p[q],l=hyp(V[0]-P[0],V[2]-P[2])||1,ri=hyp(P[0],P[2]-cz)||1,j=poe(g,[P[0]+(V[0]-P[0])/l*.022-P[0]/ri*.009,P[1],P[2]+(V[2]-P[2])/l*.022-(P[2]-cz)/ri*.009],g.c[i].map(v=>v*.6),[0,P[1]*4],g.w[i],g.s[i]);if(ant)g.i.push(ant[0],ant[1],i,ant[1],j,i);ant=[i,j];}}
  const anel=(r0,y0,R,k,am)=>{const S=54,V=9,L=[];for(let a=0;a<S;a++){const t=(a/(S-1)*2-1)*2.98,l=[];L.push(l);for(let b=0;b<V;b++){const f=b/V*TAU,q=R*(1+.22*Math.sin(t*9+f*2)+.16*Math.sin(t*5+1)),rr=r0+Math.cos(f)*q*1.15,y=y0+Math.sin(f)*q-.030*ss(1.6,3,Math.abs(t))+.004*Math.sin(t*14),x=Math.sin(t)*rr*1.0,z=-Math.cos(t)*rr*1.05;l.push(poe(g,[x,y,cz+z],o.cor.map(v=>v*k*(.75+.5*Math.sin(f)*.5+.25)),[t*2,f*.3],[[B.torso,.6],[B.neck,.4]],0));}}
    const q=[];for(let a=0;a<S-1;a++)for(let b=0;b<V;b++){const c=(b+1)%V;q.push(L[a][b],L[a+1][b],L[a][c],L[a+1][b],L[a+1][c],L[a][c]);}g.i.push(...q);return q;};
  const gl=o.gola===0?null:anel(.098,M.yS+.070,o.golaR||.021,1.05);
  /* fecho no peito: disco de bronze e a tira que segura as duas beiradas */
  {const y=M.yS-.012,z0=cz+raio(PI,y-.01)+.020,S=14,c0=poe(g,[0,y,z0+.006],[.20,.145,.07],[.5,.5],[[B.torso,1]],0),l=[],m=[];for(let a=0;a<S;a++){const t=a/S*TAU;l.push(poe(g,[Math.sin(t)*.019,y+Math.cos(t)*.019,z0+.003],[.13,.09,.04],[.5,.5],[[B.torso,1]],0));m.push(poe(g,[Math.sin(t)*.021,y+Math.cos(t)*.021,z0-.006],[.03,.022,.012],[.5,.5],[[B.torso,1]],0));}for(let a=0;a<S;a++){const b=(a+1)%S;g.i.push(c0,l[b],l[a],l[a],l[b],m[a],l[b],m[b],m[a]);}}
  if(o.pelo){const lim=o.pelo.ate?M.yS-o.pelo.ate:-9,F=[];for(let q=0;q<tri.length;q+=3)if(g.p[tri[q]][1]>lim)F.push(tri[q],tri[q+1],tri[q+2]);pelo(g,F,{n:o.pelo.n||3200,L:o.pelo.L||.06,w:o.pelo.w||.011,cor:o.pelo.cor||o.cor,ponta:o.pelo.ponta,cx:0,cz});if(gl)pelo(g,gl,{n:o.pelo.gola||900,L:.055,w:.010,cor:o.pelo.cor||o.cor,ponta:o.pelo.ponta,cx:0,cz});}
  return junta(g,M);};
const ruidoA=(a,s)=>{const i=Math.floor(a),f=ss(0,1,a-i);return mix(h2(i,s),h2(i+1,s),f);};
const junta=(g,M)=>{const n=g.p.length,P=new Float32Array(g.p.flat()),ix=n>65535?new Uint32Array(g.i):new Uint16Array(g.i),b=new THREE.BufferGeometry(),[si,sw]=T.pesos(g.w,n),N=T.normais(P,ix,T.solda(P,n));for(let i=0;i<n;i++)if(g.n[i])N.set(g.n[i],i*3);const at=(k,a,s)=>b.setAttribute(k,new THREE.BufferAttribute(a,s));
  at('position',P,3);at('normal',N,3);at('uv',new Float32Array(g.uv.flat()),2);at('color',new Float32Array(g.c.flat()),3);at('skinIndex',si,4);at('skinWeight',sw,4);b.setIndex(new THREE.BufferAttribute(ix,1));T.reparte(b,M);at('aSolto',new Float32Array(g.s),1);b.userData={mat:lã()};return b;};
/* ---- uma ficha por capa: cor linear, comprimento a partir do ombro, rasgo, prega e pelo ---- */
const PELO_={cor:[.085,.055,.032],ponta:[.24,.17,.105]};
const CAPAS={
 /* o casaco comprido e aberto de quem anda de trapos */trapos:{cor:[.062,.060,.046],L:1.20,rasga:.34,pregas:13,onda:.026,golaR:.020,abre:.05,semente:31,lama:[.075,.058,.038]},
 capaLa:{cor:[.120,.106,.086],L:1.12,rasga:.10,pregas:15,onda:.030,golaR:.026,semente:3},
 capaPele:{cor:[.055,.037,.023],L:.92,rasga:.14,pregas:9,onda:.020,pelo:{...PELO_,n:6400,L:.070,w:.0085},tB:1.55,semente:5},
 capaChuva:{cor:[.100,.098,.090],L:1.26,rasga:.05,pregas:11,onda:.022,golaR:.030,abre:.08,semente:8,manga:1},
 capaNevoa:{veu:1,cor:[.30,.305,.31],L:1.18,rasga:.30,pregas:21,onda:.034,golaR:.018,semente:11,lama:[.14,.14,.14]},
 mantoPele:{cor:[.045,.032,.021],L:1.08,rasga:.18,pregas:9,onda:.022,pelo:{cor:[.070,.046,.027],ponta:[.21,.15,.095],n:7000,L:.085,w:.0095},tB:1.62,semente:6},
 mantoNeve:{cor:[.33,.315,.28],L:1.20,rasga:.26,pregas:13,onda:.034,pelo:{cor:[.34,.32,.28],ponta:[.66,.64,.59],n:2600,gola:1400,L:.050,w:.010,ate:.16},tB:1.52,semente:9,lama:[.12,.10,.075]},
 cacador:{cor:[.040,.058,.026],L:1.16,rasga:.34,pregas:15,onda:.032,golaR:.034,semente:12,fora:.190},
 armaduraBispo:{cor:[.115,.018,.022],L:1.26,rasga:.07,pregas:11,onda:.032,golaR:.022,semente:14},
 placa:{cor:[.088,.036,.022],L:1.16,rasga:.36,pregas:15,onda:.030,semente:15},
 completa:{cor:[.25,.245,.235],L:1.20,rasga:.30,pregas:15,onda:.030,semente:16,lama:[.10,.085,.065]},
 escamas:{cor:[.043,.041,.043],L:1.16,rasga:.28,pregas:15,onda:.030,semente:20},
 bandas:{cor:[.030,.038,.062],L:1.14,rasga:.24,pregas:15,onda:.030,semente:17},
 vigilia:{cor:[.079,.073,.069],L:1.28,rasga:.20,pregas:13,onda:.030,golaR:.032,semente:18},
 lamelar:{cor:[.046,.045,.053],L:1.10,rasga:.30,pregas:13,onda:.028,pelo:{cor:[.022,.022,.030],ponta:[.050,.052,.074],n:2600,L:.125,w:.024,ate:.26},semente:19},
};
/* ---- saia, hábito e farrapo: nasce no cinto por fora de tudo o que já está vestido, só alarga ao cair e acaba em dentes desiguais ----
   de/ate: altura de referência e distância; ab: abertura da frente; estola: a faixa lavrada do bispo, tecida no próprio pano */
const SAIOTES={
 armaduraBispo:{de:['yW',-.055],ate:['yA',.035],cor:[.085,.014,.018],rasga:.03,dentes:25,pregas:15,abre:.085,estola:1,semente:41},
 vigilia:{de:['yW',-.050],ate:['yA',-.015],cor:[.044,.040,.038],rasga:.07,dentes:23,pregas:19,abre:.105,semente:42},
 cacador:{de:['yW',-.070],ate:['yL',-.27],cor:[.038,.054,.024],rasga:.16,dentes:17,pregas:13,abre:.035,semente:43},
 malhaSineiro:{de:['yW',-.070],ate:['yK',-.03],cor:[.075,.056,.038],rasga:.24,dentes:15,pregas:13,abre:.045,ab:.36,semente:44},
};
/* hábito comprido: abaixo do joelho o pano acompanha em parte a canela, senão ela sai por trás na passada */
const pesoS=(M,x,y)=>{const w=T.saia(M,x,y),k=ss(M.yK+.04,M.yK-.20,y)*.62;if(!k)return w;return w.flatMap(([b,q])=>b===M.B.legR?[[b,q*(1-k)],[M.B.kneeR,q*k]]:b===M.B.legL?[[b,q*(1-k)],[M.B.kneeL,q*k]]:[[b,q]]);};
const saiote=(L,M,o)=>{const g=novo(),{rente,cz}=mede(L,M,.25),NT=120,N=28,sd=o.semente,y1=M[o.de[0]]+o.de[1],y0=M[o.ate[0]]+o.ate[1],ab=o.ab||0,tab=[],id=[],tri=[];
  for(let c=0;c<=NT;c++){const a=(c/NT*2-1)*PI,l=[];let m=0;for(let k=0;k<=N;k++){const y=mix(y1,y0,k/N);m=Math.max(m-.0012,y>M.yK+.04?rente(a,y):0);l.push(m);}tab.push(l);}
  for(let p=0;p<5;p++){const q=tab.map(l=>l.slice());for(let c=0;c<=NT;c++)for(let k=0;k<=N;k++){const e=q[(c+NT-1)%NT][k],d=q[(c+1)%NT][k],s=q[c][Math.max(0,k-1)];tab[c][k]=Math.max(q[c][k],(e+d+q[c][k])/3,s-.003);}}
  for(let c=0;c<=NT;c++){const u=c/NT*2-1,a=u*(PI-ab),col=[];id.push(col);const ci=clamp((a/PI+1)/2,0,1)*NT,i0=Math.min(NT-1,Math.floor(ci)),d=o.dentes||21,x=(a/TAU+.5)*d,f=x-Math.floor(x),h=h2(Math.floor(x),sd),rg=(o.rasga||0)*(h*.55+(.25+.75*h2(Math.floor(x),sd+3))*.45*Math.pow(Math.abs(f*2-1),1.4));
    for(let k=0;k<=N;k++){const v=k/N,y=mix(y1,y0+rg,v),b=clamp((y1-y)/(y1-y0),0,1)*N,j=Math.min(N-1,Math.floor(b)),t=q=>mix(tab[q][j],tab[q][j+1],b-j),on=Math.sin(a*(o.pregas||15)+sd+.6*Math.sin(v*3+a*2))+.5*Math.sin(a*((o.pregas||15)*1.7|0)+2);
      const fr=PI-Math.abs(a),arco=fr*t(i0),es=o.estola?ss(.066,.058,arco):0;let r=mix(t(i0),t(i0+1),ci-i0)+.009+(o.abre||.04)*v*v+(.002+.013*v)*(on+1.2)*(1-.75*es)+.005*es+(ab?0:.034*Math.pow(Math.max(0,-Math.cos(a)),2)*ss(M.yL+.02,M.yK+.12,y)*(1-.5*ss(M.yK,y0,y)))/* o joelho que sobe na passada não encosta */-(k?k<2?.014:0:.046)/* a boca entra e encosta na armadura */;
      const n=T.ruido(a*3+20,y*9,sd)*.6+T.ruido(a*11+40,y*23,sd+3)*.4,kk=(.66+.6*n)*(.78+.30*clamp(.5+on*.33,0,1)),su=ss(M.yK+.12,y0,y)*ss(.3,.6,n+v*.25)*.6;let cor=o.cor;
      if(o.estola){const B_=[.20,.135,.052],e2=Math.abs(Math.abs(arco)-.135);if(arco<.066){const lo=Math.abs(Math.sin(y*62))*Math.abs(Math.sin(arco*95+.6));cor=arco>.052?B_:[.125+.10*lo,.078+.07*lo,.030+.022*lo];}else if(e2<.006||v>.955||v<.075)cor=B_;}
      col.push(poe(g,[Math.sin(a)*r,y,cz-Math.cos(a)*r],cor.map((q,e)=>mix(q*kk,[.060,.046,.032][e]*(.6+.6*n),su)),[a*1.1,y*4],pesoS(M,Math.sin(a)*r,y),.5*ss(M.yL,y0,y)));}
    const e=g.p[col[N]],l=hyp(e[0],e[2]-cz);col.push(poe(g,[e[0]*(1-.007/l),e[1]+.012,cz+(e[2]-cz)*(1-.007/l)],g.c[col[N]].map(q=>q*.5),[u,0],g.w[col[N]],g.s[col[N]]));}
  for(let c=0;c<NT;c++)for(let r=0;r<=N;r++){const a=id[c][r],b=id[c+1][r],d=id[c][r+1],e=id[c+1][r+1];tri.push(a,b,d,b,e,d);}g.i.push(...tri);return junta(g,M);};
/* manga larga do casaco de chuva: sai de baixo da capa, franze no cotovelo e acaba em farrapo antes do punho */
const mangas=(M,o)=>{const g=novo();for(const s of[0,1]){const A=s?M.B.armR:M.B.armL,E=s?M.B.elbowR:M.B.elbowL,NT=40,N=26,y1=M.yS-.045,y0=M.yE-.205,id=[];for(let c=0;c<=NT;c++){const t=c/NT*TAU,col=[];id.push(col);const rg=.055*Math.pow(ruidoA(c%NT*.62+s*9,o.semente),1.6);
   for(let k=0;k<=N;k++){const v=k/N,y=mix(y1,y0+rg,v),b=(B=>({x:B[2].x,z:B[2].z,rx:(B[0].rx+B[1].rx+B[2].rx+B[3].rx+B[4].rx)/5,rz:(B[0].rz+B[1].rz+B[2].rz+B[3].rz+B[4].rz)/5}))([-.08,-.04,0,.04,.08].map(d=>M.br[s](clamp(y+d,M.yE-.22,M.yS-.05)))),on=Math.sin(t*5+v*3+s)+.5*Math.sin(t*9+v*7),fr=.0028*Math.sin(v*41+t*2.3+2*Math.sin(t*2))*ss(.40,.6,v)*(1-ss(.72,.9,v)),e=.006+.016*v*v+(.002+.006*v)*(on+1)+fr,n=T.ruido(t*2+9,y*13,o.semente+s),q=ss(M.yE+.05,M.yE-.05,y);
    col.push(poe(g,[b.x+Math.sin(t)*(b.rx+e),y,b.z+Math.cos(t)*(b.rz+e)-.010*v*v],o.cor.map(h=>h*(.50+.75*n)*(.82+.2*on*.5)*mix(1,.62,ss(.8,1,v))),[t*.5,y*4],[[A,1-q],[E,q]],0));}
   const P=g.p[col[N]],b=M.br[s](P[1]),l=hyp(P[0]-b.x,P[2]-b.z)||1;col.push(poe(g,[P[0]-(P[0]-b.x)/l*.008,P[1]+.022,P[2]-(P[2]-b.z)/l*.008],g.c[col[N]].map(h=>h*.5),[0,0],g.w[col[N]],0));}
  for(let c=0;c<NT;c++)for(let r=0;r<=N;r++){const a=id[c][r],b=id[c+1][r],d=id[c][r+1],e=id[c+1][r+1];g.i.push(a,d,b,b,d,e);}}return junta(g,M);};
/* boca de pele da bota: dois anéis de tufo em volta da canela */
const cano=(M,y)=>{const g=novo(),tri=[];for(const s of[0,1]){const k=s?M.B.kneeR:M.B.kneeL,L=[],V=6,S=26;for(let r=0;r<V;r++){const Y=y+.015-r*.016,c=M.pn[s](clamp(Y,M.yA+.07,M.yL-.14)),q=.010+.012*Math.sin(r/(V-1)*PI),l=[];L.push(l);for(let a=0;a<S;a++){const t=a/S*TAU;l.push(poe(g,[c.x+Math.sin(t)*(c.rx+q),Y,c.z+Math.cos(t)*(c.rz+q)],[.045,.030,.018],[.5,.5],[[k,1]],0));}}const n=g.p.length,c=M.pn[s](clamp(y,M.yA+.07,M.yL-.14)),q=[];for(let r=0;r<V-1;r++)for(let a=0;a<S;a++){const b=(a+1)%S;q.push(L[r][a],L[r+1][a],L[r][b],L[r][b],L[r+1][a],L[r+1][b]);}g.i.push(...q);pelo(g,q,{n:700,L:.045,w:.009,cor:[.075,.050,.030],ponta:[.24,.17,.11],cx:c.x,cz:c.z});}return junta(g,M);};
/* ---- capuz, véu, coifa e gorro: o pano cobre o crânio, abre no rosto, franze no pescoço e deita no ombro ----
   op: meia abertura do rosto; bico: quanto a beirada avança sobre a testa; fecha: o pano cruza embaixo do queixo; cai: queda do ombro à barra */
const TOCAS={
 capuz:{cor:[.040,.038,.037],op:.86,bico:.034,folga:.026,fecha:1,cai:.24,rasga:.07,pregas:13,rolo:3,semente:21},
 veu:{cor:[.020,.019,.021],op:.98,bico:.012,folga:.018,fecha:0,cai:.58,rasga:.18,pregas:23,semente:22,joia:1},
 coifa:{op:.74,bico:.004,folga:.013,fecha:1,cai:.10,rasga:.03,pregas:7,semente:23,malha:1,cor:[.92,.90,.88]},
 coifaA:{cor:[.235,.205,.150],op:.76,bico:.004,folga:.012,so:1,fecha:1,gomo:1,semente:24},
 cacador:{cor:[.036,.052,.024],op:.86,bico:.036,folga:.026,fecha:1,cai:.22,rasga:.20,pregas:13,rolo:3,semente:26,fora:.190},
 lamelar:{cor:[.022,.022,.028],op:.90,bico:.030,folga:.024,fecha:1,cai:.20,rasga:.12,pregas:11,semente:28,pelo:{cor:[.018,.018,.025],ponta:[.050,.052,.074],n:1500,L:.085,w:.020}},
 vigilia:{cone:.055,cor:[.046,.042,.040],op:.84,bico:.030,folga:.028,fecha:1,cai:.20,rasga:.08,pregas:11,rolo:1,semente:27},
 mantoNeve:{cor:[.30,.285,.25],op:.86,bico:.030,folga:.028,fecha:1,cai:.10,rasga:.08,pregas:11,rolo:2,semente:29},
 gorro:{cor:[.074,.044,.034],op:3.1,bico:0,folga:.014,so:2,tric:1,semente:25},
};
const toca=(L,M,o)=>{const g=novo(),{alt,raio,cz}=mede(L,M,o.fora),B=M.B,sd=o.semente,[hx,hy,hz]=M.hc,NC=72,id=[],gr=o.folga,RX=M.RX+gr,RY=M.RY+gr,RZ=M.RZ+gr,
  yt=M.olhoY+(o.so===2?.030:.052),yq=M.yN+.030,yp=M.yN+.012,cor=(a,y,f)=>{const n=T.ruido(a*3+20,y*9,sd)*.6+T.ruido(a*11+40,y*23,sd+3)*.4,k=(.70+.55*n)*(.74+.5*f);return o.cor.map(c=>c*k);};
  /* alturas: do alto do crânio à barra do pescoço */
  const NR=o.so===2?13:26,fim=o.so===2?yt:o.so?yq-.026:yp;
  for(let c=0;c<=NC;c++){const u=c/NC*2-1,col=[];id.push(col);let ult=null;
    for(let k=0;k<=NR;k++){const f=k/NR,y=k<9&&!o.so||k<6&&o.so?hy+RY*Math.cos((k/(o.so?6:9))*Math.acos(clamp((yt-hy)/RY,-1,1))):mix(yt,fim,(k-(o.so?6:9))/(NR-(o.so?6:9))),q=clamp((y-hy)/RY,-1,1);
      /* arco do rosto: fecha na testa, abre depressa, e o capuz cruza embaixo do queixo */
      const ab=o.so===2?0:o.op*Math.pow(ss(yt+.004,yt-(o.bico>.02?.055:.040),y),o.bico>.02?.5:.36)*(o.fecha?ss(yq-.030,yq+.020,y):1),a=u*(PI-ab),fr=ss(PI*.45,PI,Math.abs(a)),
        s=Math.sqrt(Math.max(.0001,1-q*q)),cr=y<hy?Math.max(s,mix(.98,.80,ss(hy,yq,y))):s,pes=ss(hy-.02,yp,y);
      let rx=RX*cr,rz=RZ*cr;rx=mix(rx,.088+gr*.9,pes);rz=mix(rz,.090+gr*.9,pes);
      const on=Math.sin(a*(o.pregas||9)+sd+f*3)+.5*Math.sin(a*(o.pregas||9)*1.7+sd*2),am=o.gomo?.0035*Math.abs(Math.sin(a*9)):o.tric?.0022*Math.sin(a*46):mix(.0015,.0065,ss(hy+.02,yp,y))*on;
      const cz2=mix(hz,M.T(M.yN).z,pes),x=Math.sin(a)*(rx+am),z=cz2-Math.cos(a)*(rz+am)+(o.bico||0)*fr*ss(hy+RY*.96,hy+RY*.3,y)*(1-pes)-(o.fecha&&!o.malha?.012*(1-fr)*ss(hy+RY,hy,y):0),yy=y+(o.bico>.02?.010*fr*ss(hy+RY*.4,hy+RY*.9,y):0);
      const al=o.cone?ss(hy+RY*.15,hy+RY,y):0;/* capelo: sobe em bico e cai um pouco para trás */
      const w=ss(M.yN+.055,M.yN-.01,y),W=[[B.head,1-w],[B.neck,w*.7],[B.torso,w*.3]];
      col.push(poe(g,[hx+x*(1-.18*al),yy+(o.cone||0)*Math.pow(al,1.5),z-(o.cone||0)*.80*al*al*al],cor(a,y,clamp(.5+on*.3,0,1)),[a*1.0,y*4],W,0));ult=[a,rx,rz];}
    if(!o.so){/* ombro e queda */const rb=(a,y)=>raio(a,y)+.026,KO=7,KQ=Math.max(4,Math.round(o.cai*40)),rg=o.rasga*(.3*ruidoA(u*9+9,sd)+.7*Math.pow(ruidoA(u*29+40,sd),3)),tF=o.fecha?PI:PI-o.op,lar=o.fecha?1:.985;let ya=g.p[col[col.length-1]][1],rA=.11;const a0=u*tF*lar,P0=g.p[col[col.length-1]],r0=hyp(P0[0],P0[2]-cz),re=Math.max(rb(a0,M.yS-.06),r0+.02);
      const pes=(x,y)=>{const t=.55*ss(M.ax*.55,M.ax*1.05,Math.abs(x)),n=ss(M.yS,M.yS+.07,y)*.5;return[...M.wTor(clamp(y,M.yH,M.yS)).map(e=>[e[0],e[1]*(1-t)*(1-n)]),[x<0?B.armL:B.armR,t*(1-n)],[B.neck,n]];};
      for(let k=1;k<=KO;k++){const f=k/KO,r=mix(r0,re,f),x=Math.sin(a0)*r,z=-Math.cos(a0)*r,h=alt(x,z),on=Math.sin(a0*(o.pregas||9)+sd+3);let y=Math.min(ya-.002,Math.max(h>0?h+.022:-9,ya-.034));ya=y;rA=r;col.push(poe(g,[x,y+.004*on*f,cz+z],cor(a0,y,.5+.3*on),[a0,y*4+f],pes(x,y),0));}
      for(let k=1;k<=KQ;k++){const f=k/KQ,y=ya-(o.cai*(.72+.28*Math.abs(Math.cos(a0)))-rg)*f,on=Math.sin(a0*(o.pregas||9)+sd+f*1.5)+.5*Math.sin(a0*(o.pregas||9)*1.7+sd*2),r=Math.max(rb(a0,y),rA*.97)+.005+mix(.003,.013,f)*(1+on),x=Math.sin(a0)*r,z=-Math.cos(a0)*r;col.push(poe(g,[x,y,cz+z],cor(a0,y,clamp(.5+on*.3,0,1)),[a0,y*4],pes(x,y),o.cai>.3?ss(.3,1,f)*.35:0));}}
    /* barra virada: grossura */
    const e=g.p[col[col.length-1]],l=hyp(e[0],e[2]-cz)||1;col.push(poe(g,[e[0]*(1-.007/l),e[1]+.006,cz+(e[2]-cz)*(1-.007/l)],g.c[col[col.length-1]].map(v=>v*.5),[u,0],g.w[col[col.length-1]],g.s[col[col.length-1]]));}
  const n=id[0].length,tri=[];for(let c=0;c<NC;c++)for(let r=0;r<n-1;r++){const a=id[c][r],b=id[c+1][r],d=id[c][r+1],e=id[c+1][r+1];tri.push(a,b,d,b,e,d);}g.i.push(...tri);if(o.pelo)pelo(g,tri,{...o.pelo,cx:hx,cz:hz});
  /* beirada do rosto: bainha roliça que acompanha o arco */
  if(o.so!==2){const R=o.malha?.0035:o.bico>.02?.0075:.0045,ate=o.so?NR:o.fecha?NR-2:n-3,ant=[];for(const[c,d]of[[0,1],[NC,-1]]){let A=null;for(let r=o.so?5:8;r<=ate;r++){const i=id[c][r],P=g.p[i],q=[];for(let b=0;b<6;b++){const t=b/6*TAU,ri=hyp(P[0]-hx,P[2]-hz)||1,ex=(P[0]-hx)/ri,ez=(P[2]-hz)/ri;q.push(poe(g,[P[0]+ex*Math.cos(t)*R+ez*d*Math.sin(t)*R,P[1],P[2]+ez*Math.cos(t)*R-ex*d*Math.sin(t)*R],g.c[i].map(v=>v*1.25),[b/6,P[1]*4],g.w[i],g.s[i]));}if(A)for(let b=0;b<6;b++){const e=(b+1)%6;g.i.push(A[b],q[b],A[e],A[e],q[b],q[e]);}A=q;}}}
  /* gorro: a aba dobrada, com o canelado */
  if(o.so===2){const S=90,V=8,Lg=[];for(let a=0;a<S;a++){const t=a/S*TAU,l=[];Lg.push(l);for(let b=0;b<V;b++){const f=b/V*TAU,k=Math.sqrt(Math.max(0,1-Math.pow((yt-hy)/RY,2))),d=.006+Math.cos(f)*.0065+.0022*Math.sin(t*46);l.push(poe(g,[hx+Math.sin(t)*(RX*k+d),yt+.010+Math.sin(f)*.020,hz-Math.cos(t)*(RZ*k+d)],cor(t,f,.5+.5*Math.sin(t*46)),[t,f*.2],[[B.head,1]],0));}}for(let a=0;a<S;a++)for(let b=0;b<V;b++){const c=(a+1)%S,d=(b+1)%V;g.i.push(Lg[a][b],Lg[c][b],Lg[a][d],Lg[c][b],Lg[c][d],Lg[a][d]);}}
  /* voltas de pano franzido em redor do pescoço */
  for(let v=0;v<(o.rolo||0);v++)rolo(g,M,cz,{r:.108+v*.016,y:M.yN-.012-v*.020,R:.017,cor:o.cor,sd:sd+v*7,frente:.016+.010*v});
  if(o.joia){const y=yt+.012,z=hz+RZ*Math.sqrt(Math.max(0,1-Math.pow((y-hy)/RY,2)))+.016,S=14,c0=poe(g,[0,y,z+.004],[.16,.11,.05],[.5,.5],[[B.head,1]],0),l=[];for(let a=0;a<S;a++){const t=a/S*TAU,r=.015*(1+.14*Math.cos(t*6));l.push(poe(g,[Math.sin(t)*r,y+Math.cos(t)*r,z-.004],[.11,.075,.035],[.5,.5],[[B.head,1]],0));}for(let a=0;a<S;a++)g.i.push(c0,l[a],l[(a+1)%S]);}
  const G=junta(g,M);if(o.malha){const U=G.attributes.uv;for(let i=0;i<U.count;i++)U.setXY(i,-G.attributes.position.getY(i)/.068,11*(U.getX(i)/TAU+.5));G.userData={mat:T.argola()};}return G;};
/* um rolo de pano ou de pele em volta do pescoço */
const rolo=(g,M,cz,o)=>{const S=52,V=9,L=[],B=M.B,q=[];for(let a=0;a<S;a++){const t=a/S*TAU,l=[],fr=Math.max(0,Math.cos(t));L.push(l);for(let b=0;b<V;b++){const f=b/V*TAU,R=o.R*(1+.20*Math.sin(t*5+f*2+o.sd)+.14*Math.sin(t*11+o.sd*2)),r=o.r+Math.cos(f)*R*.9+(o.frente||0)*.5*fr,y=o.y+Math.sin(f)*R-(o.frente||0)*fr+.005*Math.sin(t*3+o.sd),k=(.55+.45*Math.sin(f))*(.8+.4*T.ruido(t*5+9,f*3,o.sd));l.push(poe(g,[Math.sin(t)*r,y,cz+Math.cos(t)*r*1.02],o.cor.map(v=>v*(.45+k)),[t*1.2,f*.25],[[B.torso,.55],[B.neck,.45]],0));}}
  for(let a=0;a<S;a++)for(let b=0;b<V;b++){const c=(a+1)%S,d=(b+1)%V;q.push(L[a][b],L[c][b],L[a][d],L[c][b],L[c][d],L[a][d]);}g.i.push(...q);return q;};
/* cachecol: duas voltas e a ponta que cai no peito; gola de pele: o rolo coberto de tufo */
const gola=(L,M,k)=>{const g=novo(),{raio,cz}=mede(L,M),B=M.B;if(k==='pelo'){const q=[];for(let v=0;v<2;v++)q.push(...rolo(g,M,cz,{r:.112+.028*v,y:M.yS+.072-.034*v,R:.024,cor:[.050,.034,.021],sd:31+v,frente:.030+.02*v}));pelo(g,q,{n:2600,L:.052,w:.010,cor:[.075,.050,.030],ponta:[.25,.18,.115],cx:0,cz});return junta(g,M);}
  const cor=[.084,.050,.036];for(let v=0;v<2;v++)rolo(g,M,cz,{r:.100+.014*v,y:M.yN+.020-.030*v,R:.020,cor,sd:33+v*5,frente:.018+.012*v});
  const id=[];for(let c=0;c<=10;c++){const u=c/10-.5,l=[];id.push(l);for(let r=0;r<=18;r++){const f=r/18,a=PI-.42-u*(.44+.10*f),y=M.yS+.020-.36*f-(f>.96?.012*(c%2):0),R=raio(a,y)+.016+.006*Math.sin(u*17+f*2)*f;l.push(poe(g,[Math.sin(a)*R,y,cz-Math.cos(a)*R],cor.map(v=>v*(.8+.35*Math.sin(u*17+f*2))*(f>.74&&f<.80||f>.84&&f<.87?.45:1)),[u*.6,f*1.5],M.wTor(clamp(y,M.yH,M.yS)),.12*f));}}
  for(let c=0;c<10;c++)for(let r=0;r<18;r++)g.i.push(id[c][r],id[c][r+1],id[c+1][r],id[c+1][r],id[c][r+1],id[c+1][r+1]);return junta(g,M);};
/* colete de pele: assenta no ombro, fecha debaixo do braço e desce até o quadril; o couro aparece na barra */
const colete=(L,M)=>{const g=novo(),{alt,raio,cz}=mede(L,M),NC=60,id=[],tri=[],yb=M.yL+.02,peso=(x,y)=>{const t=.5*ss(M.ax*.6,M.ax*1.02,Math.abs(x))*ss(M.yS-.10,M.yS,y);return[...M.wTor(clamp(y,M.yH,M.yS)).map(e=>[e[0],e[1]*(1-t)]),[x<0?M.B.armL:M.B.armR,t]];},cor=(a,y)=>{const n=T.ruido(a*4+9,y*11,41);return[.052,.036,.024].map(v=>v*(.6+.8*n));};
  for(let c=0;c<=NC;c++){const a=(c/NC*2-1)*PI,l=[];id.push(l);const tr=y=>{const e=M.T(clamp(y,M.yH,M.yS-.06));return Math.min(raio(a,y),1/hyp(Math.sin(a)/(e.rx*1.06),Math.cos(a)/(e.rz*1.22)))+.014;},rb=tr(M.yS-.10);let ya=9;for(let k=0;k<=6;k++){const r=mix(.088,rb,k/6),x=Math.sin(a)*r,z=-Math.cos(a)*r,h=alt(x,z),y=k?Math.min(ya-.002,Math.max(h>0?h+.012:-9,ya-.034)):M.yS+.062-.03*ss(PI*.6,PI,Math.abs(a));ya=y;l.push(poe(g,[x,y,cz+z],cor(a,y),[a,y*4],peso(x,y),0));}
    const rg=.05*Math.pow(ruidoA(a*7+30,41),2);for(let k=1;k<=18;k++){const f=k/18,y=ya-(ya-yb-rg)*f,r=tr(y)+.006*Math.sin(a*9+f*2)*f;l.push(poe(g,[Math.sin(a)*r,y,cz-Math.cos(a)*r],cor(a,y),[a,y*4],peso(Math.sin(a)*r,y),ss(M.yH,yb,y)*.25));}}
  for(let c=0;c<NC;c++)for(let r=0;r<id[0].length-1;r++){const a=id[c][r],b=id[c+1][r],d=id[c][r+1],e=id[c+1][r+1];tri.push(a,b,d,b,e,d);}g.i.push(...tri);
  pelo(g,tri,{n:4200,L:.055,w:.011,cor:[.070,.047,.030],ponta:[.22,.16,.105],cx:0,cz});return junta(g,M);};
return{muda,mangas,nevoa,saiote,SAIOTES,capa,cano,colete,toca,TOCAS,gola,CAPAS,pelo,junta,mede};
})();
