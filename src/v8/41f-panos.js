/* ---------- PANO E PELO ----------
   Capa e manto de quem joga. O pano nasce no pescoço, deita no ombro que encontrar (roupa, malha ou chapa), cai a prumo dali e
   abre pregas até a barra, que rasga e suja. O pelo é tufo por tufo, da raiz escura à ponta clara. Medidas em metros.
   O movimento usa a mesma conta da capa de 40-corpo.js: aSolto diz o quanto cada ponto é livre. */
V8.panos=(()=>{
const{clamp,mix}=V8,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);},hyp=Math.hypot,PI=Math.PI,TAU=PI*2,T=V8.vestes.T,h2=V8.hash2;
/* trama: sarja de fio grosso, clara só no alto do fio */
let M_=null;const lã=()=>{if(M_)return M_;const N=256,h=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const a=(x+y*2)%16/16,b=(x*2-y+N*2)%16/16;h[y*N+x]=.55*Math.sin(a*PI)+.30*Math.sin(b*PI)+.22*h2(x>>1,y>>1);}
  const tx=(f,cor)=>{const c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),I=x.createImageData(N,N);for(let i=0;i<N*N;i++){const q=f(i%N,i/N|0);I.data[i*4]=q[0];I.data[i*4+1]=q[1];I.data[i*4+2]=q[2];I.data[i*4+3]=255;}x.putImageData(I,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(cor)t.colorSpace=THREE.SRGBColorSpace;return t;},H=(x,y)=>h[((y+N)%N)*N+(x+N)%N];
  const map=tx((x,y)=>{const k=190+60*clamp(H(x,y),0,1);return[k,k,k];},1),nor=tx((x,y)=>{const a=(H(x-1,y)-H(x+1,y))*.9,b=(H(x,y-1)-H(x,y+1))*.9,l=hyp(a,b,1);return[127.5+a/l*127.5,127.5+b/l*127.5,127.5+127.5/l];});
  return M_=T.pinta(new THREE.MeshStandardMaterial({map,normalMap:nor,normalScale:new THREE.Vector2(.55,.55),roughness:.95,metalness:0,vertexColors:true,side:THREE.DoubleSide}),2);};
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
const mede=(L,M)=>{const D=.014,N=56,H=new Float32Array(N*N).fill(-9),NA=72,DY=.02,Y0=M.yA,NY=Math.ceil((M.yS+.12-Y0)/DY),R=new Float32Array(NA*NY),cz=M.T(M.yS).z;
  for(const g of L){const P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i)-cz;if(y>M.yS+.09||hyp(x,z)<.06&&y>M.yS)continue;if(y>M.yS-.24){const a=Math.round(x/D+N/2),b=Math.round(z/D+N/2);for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){const k=(a+u)+(b+v)*N;if(a+u>=0&&a+u<N&&b+v>=0&&b+v<N)H[k]=Math.max(H[k],y);}}
    if(Math.abs(x)>M.ax-.015&&y<M.yS-.17)continue;const j=Math.floor((y-Y0)/DY);if(j<0||j>=NY)continue;const a=Math.floor((Math.atan2(x,-z)/TAU+1)%1*NA)%NA,r=hyp(x,z);for(let u=-1;u<=1;u++){const k=(a+u+NA)%NA+j*NA;R[k]=Math.max(R[k],r);}}}
  const alt=(x,z)=>{let s=0,w=0;const a=x/D+N/2,b=z/D+N/2;for(let u=-2;u<=2;u++)for(let v=-2;v<=2;v++){const i=Math.round(a)+u,j=Math.round(b)+v;if(i<0||j<0||i>=N||j>=N)continue;const h=H[i+j*N];if(h<0)continue;const k=Math.exp(-(u*u+v*v)/3);s+=h*k;w+=k;}return w?s/w:-9;};
  /* dali para baixo o pano não volta para dentro: guarda o mais saliente, com folga que cede devagar */
  const Q=new Float32Array(NA*NY);for(let a=0;a<NA;a++){let m=0;for(let j=NY-1;j>=0;j--){m=Math.max(m*.997,R[a+j*NA]);Q[a+j*NA]=m;}}
  const raio=(a,y)=>{const f=((a/TAU+1)%1)*NA-.5,i=Math.floor(f),q=f-i,j=clamp(Math.floor((y-Y0)/DY),0,NY-1),g=(u,v)=>Q[(i+u+NA)%NA+clamp(j+v,0,NY-1)*NA];return mix((g(0,0)+g(0,1)+g(-1,0))/3,(g(1,0)+g(1,1)+g(2,0))/3,q);};return{alt,raio,cz};};
const capa=(L,M,o)=>{const g=novo(),{alt,raio,cz}=mede(L,M),B=M.B,NC=o.nc||92,KO=9,NR=30,yb=Math.max(M.yA+.05,M.yS-(o.L||1.05)),sd=o.semente||3,tri=[],id=[];
  const rs=a=>ruidoA(a,sd),peso=(x,y,a,f)=>{const q=Math.abs(a),br=f*ss(1.0,1.45,q)*ss(M.yE-.02,M.yS-.06,y),k=ss(M.yL+.10,M.yK+.05,y),s=ss(-.14,.14,x),t=br*.62,A=x<0?B.armL:B.armR,c=ss(M.yS+.03,M.yS+.10,y)*.3;const C=y>M.yL+.10?M.wTor(clamp(y,M.yH,M.yS)).map(e=>[e[0],e[1]*(1-t)*(1-c)]):[[B.hips,(1-k*.42)],[B.legR,k*.42*s],[B.legL,k*.42*(1-s)]];return[...C,[A,t],[B.neck,c*(1-t)]];};
  const tH=o.tH||2.86,tB=o.tB||1.38,cor=(a,y,f)=>{const n=T.ruido(a*3+20,y*7,sd)*.6+T.ruido(a*11+40,y*19,sd+3)*.4,d=ss(M.yK+.10,yb,y),k=(.72+.5*n)*(.82+.36*f);return o.cor.map((c,e)=>mix(c*k,(o.lama||[.062,.046,.032])[e]*(.6+.6*n),d*.62*ss(.25,.6,n+d*.3)));};
  for(let c=0;c<=NC;c++){const u=c/NC*2-1,col=[];id.push(col);let rg=0;{const q=(u+1)*NC/2;rg=(o.rasga??.10)*(.30*rs(u*9)+.55*Math.pow(rs(u*31+7),3)*1.6+.35*h2(c,sd));}
    /* ombro: do pescoço para fora, deitado na altura que achar */
    const aT=u*tH,ro0=.083,a0=aT;let yA=M.yS,rA=.1;const rb=Math.max(raio(a0,M.yS-.09),.11)+.012;let ya=9;
    for(let k=0;k<=KO;k++){const f=k/KO,r=mix(ro0,rb,f),x=Math.sin(a0)*r,z=-Math.cos(a0)*r,hh=alt(x,z);let y=k===0?M.yS+.088:Math.min(ya-.0015,Math.max(hh>0?hh+.014:-9,ya-.030));if(k<3)y=Math.max(y,mix(M.yS+.088,M.yS+.045,k/3));ya=y;const pr=.006*Math.sin(u*46+k*.25)*ss(0,.3,f);
      col.push(poe(g,[x,y+pr,cz+z],cor(a0,y,.5+pr*60),[a0*.9,y*4+f],peso(x,y,a0,1),0));yA=y;rA=r;}
    /* queda: a prumo, fecha para trás do braço e abre prega */
    for(let k=1;k<=NR;k++){const f=k/NR,y=yA-(yA-yb-rg)*Math.pow(f,1.08),d=ss(yA,M.yS-.34,y),a=u*mix(tH,tB,d*(1-.10*Math.sin(f*PI))),q=ss(yA-.02,M.yL,y),on=Math.sin(u*(o.pregas||17)+.9+.5*Math.sin(f*2.2+u*3))+.55*Math.sin(u*(o.pregas||17)*1.73+2.2)+.35*Math.sin(u*9+f*1.4),am=mix(.004,o.onda||.026,Math.pow(q,.8)),r=Math.max(raio(a,y),rA*mix(1,.80,ss(0,.3,f)))+.016+am*(1.15+on)+(o.abre??.06)*f*f,x=Math.sin(a)*r,z=-Math.cos(a)*r;
      col.push(poe(g,[x,y,cz+z],cor(a,y,clamp(.5+on*.32,0,1)),[u*tB*1.5,y*4],peso(x,y,a,1),ss(M.yS-.08,yb,y)));}
    /* barra dobrada para dentro: o pano tem grossura */
    const e=g.p[col[col.length-1]],r=hyp(e[0],e[2]-cz);for(const[dr,dy]of[[.007,.002],[.011,.030]])col.push(poe(g,[e[0]*(1-dr/r),e[1]+dy,cz+(e[2]-cz)*(1-dr/r)],g.c[col[col.length-1]].map(v=>v*.55),[u*2,dy*4],g.w[col[col.length-1]],g.s[col[col.length-1]]));}
  const n=id[0].length;for(let c=0;c<NC;c++)for(let r=0;r<n-1;r++){const a=id[c][r],b=id[c+1][r],d=id[c][r+1],e=id[c+1][r+1];tri.push(a,d,b,b,d,e);}g.i.push(...tri);
  /* beirada da frente, dobrada */
  for(const c of[0,NC]){const k=c?-1:1;let ant=null;for(let r=0;r<n-2;r++){const i=id[c][r],q=id[c+k][r],P=g.p[i],V=g.p[q],l=hyp(V[0]-P[0],V[2]-P[2])||1,ri=hyp(P[0],P[2]-cz)||1,j=poe(g,[P[0]+(V[0]-P[0])/l*.022-P[0]/ri*.009,P[1],P[2]+(V[2]-P[2])/l*.022-(P[2]-cz)/ri*.009],g.c[i].map(v=>v*.6),[0,P[1]*4],g.w[i],g.s[i]);if(ant)g.i.push(ant[0],ant[1],i,ant[1],j,i);ant=[i,j];}}
  const anel=(r0,y0,R,k,am)=>{const S=54,V=9,L=[];for(let a=0;a<S;a++){const t=(a/(S-1)*2-1)*2.98,l=[];L.push(l);for(let b=0;b<V;b++){const f=b/V*TAU,q=R*(1+.22*Math.sin(t*9+f*2)+.16*Math.sin(t*5+1)),rr=r0+Math.cos(f)*q*1.15,y=y0+Math.sin(f)*q-.030*ss(1.6,3,Math.abs(t))+.004*Math.sin(t*14),x=Math.sin(t)*rr*1.0,z=-Math.cos(t)*rr*1.05;l.push(poe(g,[x,y,cz+z],o.cor.map(v=>v*k*(.75+.5*Math.sin(f)*.5+.25)),[t*2,f*.3],[[B.torso,.6],[B.neck,.4]],0));}}
    const q=[];for(let a=0;a<S-1;a++)for(let b=0;b<V;b++){const c=(b+1)%V;q.push(L[a][b],L[a+1][b],L[a][c],L[a+1][b],L[a+1][c],L[a][c]);}g.i.push(...q);return q;};
  const gl=o.gola===0?null:anel(.098,M.yS+.070,o.golaR||.021,1.05);
  /* fecho no peito: disco de bronze e a tira que segura as duas beiradas */
  {const z0=cz+hyp(.02,raio(PI,M.yS-.05))+.030,y=M.yS+.018,S=14,c0=poe(g,[0,y,z0+.006],[.20,.145,.07],[.5,.5],[[B.torso,1]],0),l=[],m=[];for(let a=0;a<S;a++){const t=a/S*TAU;l.push(poe(g,[Math.sin(t)*.019,y+Math.cos(t)*.019,z0+.003],[.13,.09,.04],[.5,.5],[[B.torso,1]],0));m.push(poe(g,[Math.sin(t)*.021,y+Math.cos(t)*.021,z0-.006],[.03,.022,.012],[.5,.5],[[B.torso,1]],0));}for(let a=0;a<S;a++){const b=(a+1)%S;g.i.push(c0,l[b],l[a],l[a],l[b],m[a],l[b],m[b],m[a]);}}
  if(o.pelo){const lim=o.pelo.ate?M.yS-o.pelo.ate:-9,F=[];for(let q=0;q<tri.length;q+=3)if(g.p[tri[q]][1]>lim)F.push(tri[q],tri[q+1],tri[q+2]);pelo(g,F,{n:o.pelo.n||3200,L:o.pelo.L||.06,w:o.pelo.w||.011,cor:o.pelo.cor||o.cor,ponta:o.pelo.ponta,cx:0,cz});if(gl)pelo(g,gl,{n:o.pelo.gola||900,L:.055,w:.010,cor:o.pelo.cor||o.cor,ponta:o.pelo.ponta,cx:0,cz});}
  return junta(g,M);};
const ruidoA=(a,s)=>{const i=Math.floor(a),f=ss(0,1,a-i);return mix(h2(i,s),h2(i+1,s),f);};
const junta=(g,M)=>{const n=g.p.length,P=new Float32Array(g.p.flat()),ix=n>65535?new Uint32Array(g.i):new Uint16Array(g.i),b=new THREE.BufferGeometry(),[si,sw]=T.pesos(g.w,n),N=T.normais(P,ix,T.solda(P,n));for(let i=0;i<n;i++)if(g.n[i])N.set(g.n[i],i*3);const at=(k,a,s)=>b.setAttribute(k,new THREE.BufferAttribute(a,s));
  at('position',P,3);at('normal',N,3);at('uv',new Float32Array(g.uv.flat()),2);at('color',new Float32Array(g.c.flat()),3);at('skinIndex',si,4);at('skinWeight',sw,4);b.setIndex(new THREE.BufferAttribute(ix,1));T.reparte(b,M);at('aSolto',new Float32Array(g.s),1);b.userData={mat:lã()};return b;};
/* ---- uma ficha por capa: cor linear, comprimento a partir do ombro, rasgo, prega e pelo ---- */
const PELO_={cor:[.085,.055,.032],ponta:[.24,.17,.105]};
const CAPAS={
 capaLa:{cor:[.060,.056,.050],L:1.12,rasga:.10,pregas:15,onda:.030,golaR:.026,semente:3},
 capaPele:{cor:[.055,.037,.023],L:.92,rasga:.14,pregas:9,onda:.020,pelo:{...PELO_,n:5200,L:.070,w:.013},tB:1.55,semente:5},
 capaChuva:{cor:[.034,.035,.036],L:1.26,rasga:.05,pregas:11,onda:.022,golaR:.030,abre:.08,semente:8},
 capaNevoa:{cor:[.20,.205,.21],L:1.18,rasga:.30,pregas:21,onda:.034,golaR:.018,semente:11,lama:[.14,.14,.14]},
 mantoPele:{cor:[.045,.032,.021],L:1.08,rasga:.18,pregas:9,onda:.022,pelo:{cor:[.070,.046,.027],ponta:[.21,.15,.095],n:6200,L:.085,w:.014},tB:1.62,semente:6},
 mantoNeve:{cor:[.33,.315,.28],L:1.20,rasga:.26,pregas:13,onda:.034,pelo:{cor:[.34,.32,.28],ponta:[.66,.64,.59],n:2600,gola:1400,L:.050,w:.010,ate:.16},tB:1.52,semente:9,lama:[.12,.10,.075]},
 cacador:{cor:[.040,.058,.026],L:1.16,rasga:.34,pregas:15,onda:.032,golaR:.034,semente:12},
 armaduraBispo:{cor:[.115,.018,.022],L:1.26,rasga:.07,pregas:11,onda:.032,golaR:.022,semente:14},
 placa:{cor:[.088,.036,.022],L:1.16,rasga:.36,pregas:15,onda:.030,semente:15},
 completa:{cor:[.25,.245,.235],L:1.20,rasga:.30,pregas:15,onda:.030,semente:16,lama:[.10,.085,.065]},
 bandas:{cor:[.026,.038,.082],L:1.14,rasga:.24,pregas:15,onda:.030,semente:17},
 vigilia:{cor:[.032,.030,.030],L:1.28,rasga:.20,pregas:13,onda:.030,golaR:.032,semente:18},
 lamelar:{cor:[.028,.027,.032],L:1.10,rasga:.30,pregas:13,onda:.028,pelo:{cor:[.022,.022,.030],ponta:[.060,.060,.085],n:2600,L:.10,w:.020,ate:.20},semente:19},
};
return{capa,CAPAS,pelo,junta,mede};
})();
