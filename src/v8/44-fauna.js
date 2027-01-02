/* ---------- V8.44 — FAUNA: CORPO ESCULPIDO, TRÊS DISTÂNCIAS, PASSADA E POSTURA ----------
   Os corpos saem de previas/fauna (escultura) por ferramentas/fauna.mjs e moram em assets/fauna, um pacote por bicho.
   Cada bicho é uma malha só, com uma chamada de desenho: perto, meio e longe são três pedaços do mesmo índice, e a sombra usa o do meio.
   45-bichos chama V8.fauna.novo(bicho) e V8.fauna.pose(...); quem decide o que o bicho faz continua em 61, 62 e 62c.
   Pose = 69 números em cima do repouso: bacia, lombo, tórax, pescoço, cabeça, boca, orelhas, rabo e quatro patas. Graus e metros. */
{
  const PI=Math.PI,G=PI/180,H=Math.hypot,{sin,cos,min,max,abs}=Math,{mix,clamp,ss}=V8,frac=x=>x-Math.floor(x);
  const F=V8.fauna={esp:{},n:0,erro:null,DE:{r:0,b:3,l:6,t:9,n1:12,n2:15,c:18,q:21,oE:22,oD:25,r0:28,r1:31,r2:34,F:37}},DE=F.DE,NP=69;
  /* ================= MATERIAL ================= um programa para todos; muda o tom */
  const RUI=`float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float mn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
  const material=(alto,tom)=>{const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,side:THREE.DoubleSide,envMapIntensity:.8});m.userData.v8a=true;const uTom={value:new THREE.Vector3(...tom)},uAlt={value:alto},uMol={value:0};m.userData.molhado=uMol;
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uTom,uAlt,uMol});
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aA;varying vec4 vA;varying vec3 vB;uniform vec3 uTom;').replace('#include <color_vertex>','vColor=color*color;vColor=mix(vColor,vColor*uTom,step(.01,aA.y));vA=aA;').replace('#include <begin_vertex>','#include <begin_vertex>\nvB=position;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vA;varying vec3 vB;uniform float uAlt,uMol;float gF=0.,gK=0.;\n'+RUI)
        .replace('#include <color_fragment>',`diffuseColor.rgb*=vColor;{float fw=length(fwidth(vB));gK=vA.y*(1.-smoothstep(.003,.011,fw));if(gK>.01){float pe=smoothstep(.62,.45,vB.y/uAlt);float a=mn(vB*mix(vec3(150.,95.,34.),vec3(150.,34.,150.),pe)),b=mn(vB*mix(vec3(330.,230.,80.),vec3(330.,80.,330.),pe)+4.);gF=a*.6+b*.4;diffuseColor.rgb*=mix(1.,mix(.58,1.42,gF),gK);}diffuseColor.rgb*=mix(1.,.55,uMol*step(.01,vA.y));}`)
        .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(vA.z,vA.z*.5,uMol);')
        /* o pelo usa a normal da pele dos dois lados: sem isso cada fio pisca */.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;if(gK>.01){vec3 vp=-vViewPosition,sx=dFdx(vp),sy=dFdy(vp),r1=cross(sy,normal),r2=cross(normal,sx);float h=gF*.0022*gK,de=dot(sx,r1);vec3 g=sign(de)*(dFdx(h)*r1+dFdy(h)*r2),q=abs(de)*normal-g;float l=dot(q,q);if(l>1e-24&&l<1e12)normal=q*inversesqrt(l);}')
        .replace('#include <normal_fragment_maps>','')
        .replace('#include <aomap_fragment>',`{float ao=mix(.30,1.,vA.x),nv=clamp(dot(nonPerturbedNormal,normalize(vViewPosition)),0.,1.),fe=pow(1.-nv,2.5)*step(.01,vA.y);reflectedLight.indirectDiffuse*=ao*(1.+.9*fe);reflectedLight.indirectSpecular*=ao*ao;reflectedLight.directDiffuse*=mix(1.,ao,.55)*(1.+.7*fe);reflectedLight.directSpecular*=ao;}`);};
    m.customProgramCacheKey=()=>'fauna-3';return m;};
  F.material=material;
  /* ================= ARQUIVO ================= */
  const desplana=(b,A,c)=>{const o=new Uint8Array(A.buffer),w=A.BYTES_PER_ELEMENT,n=A.length/c;let q=0;for(let k=0;k<c;k++)for(let y=0;y<w;y++)for(let i=0;i<n;i++)o[(i*c+k)*w+y]=b[q++];return A;};
  F.abre=async b=>{const n=new DataView(b.buffer,b.byteOffset).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n))),g=new Uint8Array(await new Response(new Blob([b.subarray(4+n)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()),V=h.V,N=h.I[0]+h.I[1]+h.I[2];let q=0;const le=(A,c)=>{const r=desplana(g.subarray(q,q+A.byteLength),A,c);q+=A.byteLength;return r;};
    const pP=le(new Uint16Array(V*3),3),pN=le(new Int8Array(V*3),3),pS=le(new Uint8Array(V*4),4),pW=le(new Uint8Array(V*4),4),pK=le(new Uint8Array(V*3),3),pA=le(new Uint8Array(V*4),4),pI=le(new Int32Array(N),1),P=new Float32Array(V*3),I=V>65535?new Uint32Array(N):new Uint16Array(N);
    for(let i=0;i<V*3;i++)P[i]=h.o[i%3]+pP[i]*h.s;let a=0;for(let i=0;i<N;i++){const z=pI[i];a+=(z>>>1)^-(z&1);I[i]=a;}
    const G=new THREE.BufferGeometry(),B=(n,A,c,z)=>G.setAttribute(n,new THREE.BufferAttribute(A,c,z));B('position',P,3);B('normal',pN,3,true);B('skinIndex',pS,4);B('skinWeight',pW,4,true);B('color',pK,3,true);B('aA',pA,4,true);G.setIndex(new THREE.BufferAttribute(I,1));
    return{h,G,I:[[0,h.I[0]],[h.I[0],h.I[1]],[h.I[0]+h.I[1],h.I[2]]]};};
  /* ================= POSE ================= */
  const ZE=new Float32Array(NP),po=F.po=(o={},b)=>{const p=new Float32Array(b||ZE);for(const k in o)if(k!=='F'){const v=o[k],i=DE[k];if(Array.isArray(v))v.forEach((x,j)=>{p[i+j]=x;});else p[i]=v;}
    /* pata: x y z do repouso, a canela, s dedos, g giro, i inclina, d 0 pisa no chão, 1 segue o corpo */if(o.F)o.F.forEach((f,i)=>{if(f)for(const k in f)p[DE.F+i*8+'xyzasgid'.indexOf(k)]=f[k];});return p;};
  const cheia=(p,A,k)=>{for(let i=0;i<NP;i++)p[i]+=(A[i]-p[i])*k;},soma=(p,A,k)=>{for(let i=0;i<NP;i++)p[i]+=A[i]*k;};F.cheia=cheia;F.soma=soma;
  const chave=F.chave=K=>(t,p)=>{let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;const A=K[i][1];if(i===K.length-1){p.set(A);return p;}const[b,B,j]=K[i+1],u=clamp((t-K[i][0])/(b-K[i][0]),0,1),k=j==='q'?u*u:j==='b'?1-(1-u)**3:j==='l'?u:u*u*(3-2*u);for(let n=0;n<NP;n++)p[n]=A[n]+(B[n]-A[n])*k;return p;};
  /* ---- ossos ---- posição e giro no espaço do bicho; todos os ossos são filhos diretos da raiz */
  const NOMES=['bacia','lomba','torax','n1','n2','cabeca','queixo','orE','orD','rabo0','rabo1','rabo2','escE','bracoE','anteE','canFE','casFE','escD','bracoD','anteD','canFD','casFD','coxaE','pernaE','canTE','casTE','coxaD','pernaD','canTD','casTD'],IX=Object.fromEntries(NOMES.map((n,i)=>[n,i])),PAI=[-1,0,1,2,3,4,5,5,5,0,9,10,2,12,13,14,15,2,17,18,19,20,0,22,23,24,0,26,27,28];
  const _e=new THREE.Euler(),_q=new THREE.Quaternion(),_q2=new THREE.Quaternion(),_v=new THREE.Vector3(),_w=new THREE.Vector3(),_d=new THREE.Vector3(),_x=new THREE.Vector3(),_y=new THREE.Vector3(),_K=new THREE.Vector3(),_m=new THREE.Matrix4(),_m2=new THREE.Matrix4(),EX=new THREE.Vector3(1,0,0);
  const eul=(q,x,y,z)=>q.setFromEuler(_e.set(x*G,y*G,z*G,'YXZ'));
  /* d = osso, la = eixo de lado da perna: coxa dobrada até a linha do polo não vira do avesso */const base=(m,d,la)=>{_y.copy(la).addScaledVector(d,-la.dot(d)).normalize();_x.crossVectors(_y,d);return m.makeBasis(d,_x,_y);};
  /* pescoço esticado para baixo fica mais comprido: a espádua desce com ele */const estica=(D,a)=>(D.E.estica??.16)*ss(35,100,a);
  class Corpo{
    constructor(D,NM=NOMES){this.D=D;const h=D.h,o=NM.map(n=>h.O[n][1]);this.R=o.map(v=>new THREE.Vector3(...v));this.P=this.R.map(v=>v.clone());this.Q=o.map(()=>new THREE.Quaternion());this.g=new THREE.Group();
      this.b=o.map((v,i)=>{const b=new THREE.Bone();b.position.copy(this.R[i]);this.g.add(b);return b;});this.g.updateMatrixWorld(true);
      const m=this.m=new THREE.SkinnedMesh(D.G,D.M[0]);m.castShadow=m.receiveShadow=true;this.g.add(m);this.sk=new THREE.Skeleton(this.b);m.bind(this.sk,new THREE.Matrix4());m.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,h.H*.6,0),h.H*2.1);m.userData.keep=true;this.l=0;
      const poe=l=>{const[a,n]=D.I[l];D.G.setDrawRange(a,n);};m.onBeforeRender=()=>poe(this.l);m.onBeforeShadow=()=>poe(max(1,this.l));}
    filho(n,x,y,z,e=1){const p=PAI[n],Q=this.Q[n];Q.copy(this.Q[p]).multiply(eul(_q,x,y,z));this.P[n].copy(this.R[n]).sub(this.R[p]).multiplyScalar(e).applyQuaternion(this.Q[p]).add(this.P[p]);}
    perna(i,p){const T=i>1,k=DE.F+i*8,a0=T?(i===2?22:26):(i===0?13:18),n1=a0,n2=a0+1,nc=a0+2,nf=a0+3,pai=T?0:2,R=this.R,P=this.P,Q=this.Q,d=p[k+7],s=i%2?-1:1;
      if(!T){const e=a0-1;/* a espádua corre com a mão */Q[e].copy(Q[2]).multiply(_q.setFromAxisAngle(EX,-clamp(p[k+2]/this.D.h.H,-.6,.6)*32*G));P[e].copy(R[e]).sub(R[2]).applyQuaternion(Q[2]).add(P[2]);P[n1].copy(R[n1]).sub(R[e]).applyQuaternion(Q[e]).add(P[e]);}
      else P[n1].copy(R[n1]).sub(R[0]).applyQuaternion(Q[0]).add(P[0]);
      const Qc=Q[nf];_q2.identity();if(d>0)_q2.slerp(Q[pai],d);Qc.copy(_q2).multiply(eul(_q,0,p[k+5]*s,p[k+6]*s));const Qm=Q[nc].copy(Qc).multiply(_q.setFromAxisAngle(EX,p[k+3]*G));Qc.multiply(_q.setFromAxisAngle(EX,p[k+4]*G));
      const C=P[nf].set(R[nf].x+p[k]*s,R[nf].y+p[k+1],R[nf].z+p[k+2]);if(d>0){_v.copy(C).sub(R[pai]).applyQuaternion(Q[pai]).add(P[pai]);C.lerp(_v,d);}
      const K=P[nc].copy(R[nc]).sub(R[nf]).applyQuaternion(Qm).add(C),A=P[n1],l1=this.D.L[i][0],l2=this.D.L[i][1];_d.copy(K).sub(A);let l=_d.length();const mx=(l1+l2)*.998;if(l>mx)l=mx;l=max(l,abs(l1-l2)+.01);_d.normalize();
      const pp=_w.set(0,0,T?1:-1).applyQuaternion(Q[pai]);pp.addScaledVector(_d,-pp.dot(_d)).normalize();const co=clamp((l1*l1+l*l-l2*l2)/(2*l1*l),-1,1),si=Math.sqrt(1-co*co);P[n2].copy(A).addScaledVector(_d,l1*co).addScaledVector(pp,l1*si);_K.copy(A).addScaledVector(_d,l);
      const L=this.D.B[i];pp.crossVectors(_d,pp).normalize();_v.copy(P[n2]).sub(A).normalize();Q[n1].setFromRotationMatrix(base(_m,_v,pp).multiply(L[0]));_v.copy(_K).sub(P[n2]).normalize();Q[n2].setFromRotationMatrix(base(_m2,_v,pp).multiply(L[1]));
      /* se não alcança, a canela acompanha */_v.copy(_K).sub(K);if(_v.lengthSq()>1e-8){K.add(_v);C.add(_v);}}
    poe(p){const f=(n,k,e)=>this.filho(n,p[k],p[k+1],p[k+2],e),es=1+estica(this.D,p[DE.n1]+p[DE.n2]);eul(this.Q[0],p[3],p[4],p[5]);this.P[0].set(this.R[0].x+p[0],this.R[0].y+p[1],this.R[0].z+p[2]);f(1,DE.l);f(2,DE.t);f(3,DE.n1);f(4,DE.n2,es);f(5,DE.c,es);this.filho(6,p[21],0,0);f(7,DE.oE);f(8,DE.oD);f(9,DE.r0);f(10,DE.r1);f(11,DE.r2);
      for(let i=0;i<4;i++)this.perna(i,p);for(let i=0;i<30;i++){this.b[i].position.copy(this.P[i]);this.b[i].quaternion.copy(this.Q[i]);}}
  }
  Object.assign(F,{Corpo,eul,base});
  /* medidas que a pose usa: comprimento dos ossos, base de cada um no repouso, e quanto o pescoço desce para o focinho achar o chão */
  const mede=D=>{const R=NOMES.map(n=>new THREE.Vector3(...D.h.O[n][1]));D.L=[];D.B=[];for(let i=0;i<4;i++){const T=i>1,a=T?(i===2?22:26):(i===0?13:18),l1=R[a].distanceTo(R[a+1]),l2=R[a+1].distanceTo(R[a+2]);D.L.push([l1,l2]);
      const polo=new THREE.Vector3(0,0,T?1:-1),dir=R[a+2].clone().sub(R[a]).normalize(),p2=dir.clone().cross(polo).normalize(),b=(p,q)=>base(new THREE.Matrix4(),q.clone().sub(p).normalize(),p2).clone().transpose();D.B.push([b(R[a],R[a+1]),b(R[a+1],R[a+2])]);}
    const nariz=D.nariz=D.E.nariz||.30,c=D.h.cab;if(c){const N=[c[0]-sin(c[2])*nariz,c[1]+cos(c[2])*nariz],J=['bacia','lomba','torax','n1','n2','cabeca'].map(n=>[D.h.O[n][1][1],D.h.O[n][1][2]]),db=D.E.dobra||.55;
      /* altura do nariz com o tronco inclinado (b,l,t), o pescoço dobrado th e a cara no ângulo fa do mundo */const nz=(tr,th,fa)=>{const S=tr[0]+tr[1]+tr[2],a=[...tr,(th-S)*db,(th-S)*(1-db),fa-th],e=1+estica(D,th-S);let p=J[0],A=0;for(let i=0;i<6;i++){A+=a[i]*G;const q=i<5?J[i+1]:N,k=i===3||i===4?e:1,y=(q[0]-J[i][0])*k,z=(q[1]-J[i][1])*k;p=[p[0]+y*cos(A)-z*sin(A),p[1]+y*sin(A)+z*cos(A)];}return p[0];};
      /* dobra o pescoço até o limite do bicho; o que faltar desce no corpo, com as pernas dobrando */D.desce=(alvo,fa,tr,dy,lim)=>{let a=0,b=lim;for(let i=0;i<20;i++){const m=(a+b)/2;nz(tr,m,fa)+dy>alvo?a=m:b=m;}const S=tr[0]+tr[1]+tr[2];return{n1:(a-S)*db,n2:(a-S)*(1-db),c:fa-a,dy:min(0,alvo-nz(tr,a,fa)-dy)};};}};
  F.NOMES=NOMES;F.mede=mede;
  /* ================= PASSADA ================= chaves por velocidade: [m/s, passada, apoio, FE, FD, TE, TD, altura da pata, quique, galope] */
  const passada=(D,v,o)=>{const K=D.E.passo;let i=0;while(i<K.length-2&&v>K[i+1][0])i++;const a=K[i],b=K[i+1],u=clamp((v-a[0])/(b[0]-a[0]),0,1);for(let k=0;k<10;k++)o[k]=mix(a[k],b[k],u);return o;};
  const PA=new Float32Array(10);
  const anda=(R,D,p,mv,dt)=>{const E=D.E,h=D.h.H,g=passada(D,R.v/R.esc,PA),S=g[1],DU=g[2],gal=g[9];R.ph=frac(R.ph+R.v/R.esc*dt/S);if(mv<.004)return;const w=2*PI*R.ph,d=S*DU,A=E.canela||[20,24];
    for(let i=0;i<4;i++){const T=i>1,k=DE.F+i*8,f=frac(R.ph-g[3+i]);let z,y=0,a=0,s=0;if(f<DU){const e=f/DU;z=d/2-d*e;a=A[T?1:0]*ss(.70,1,e);y=h*.045*ss(.72,1,e);}
      else{const q=(f-DU)/(1-DU);z=mix(-d/2,d/2,mix(q,q*q*(3-2*q),.7));y=g[7]*h*(T?.85:1)*Math.pow(sin(PI*Math.pow(q,.85)),1.1)+h*.045*(1-q);a=mix(A[T?1:0],T?44+gal*14:62+gal*20,ss(0,.35,q))*(1-ss(.45,.95,q));s=(E.dedo??36)*sin(PI*min(1,q*1.2))*(q<.84?1:0);}
      const c=(E.quadril||0)*(1-gal);p[k]-=c*mv;p[k+1]+=y*mv;p[k+2]+=(z+(gal*(T?.04:-.02))*h)*mv;p[k+3]+=a*mv;p[k+4]+=s*mv;}
    const W=(1-gal)*mv,X=gal*mv,q=g[8]*h,gg=cos(w-.35),en=cos(w-2*PI*.90),co=E.coluna??1;
    p[0]+=.018*h*sin(w)*W;p[1]+=(-.018*h+q*cos(w*2))*W+(-.05*h-q*cos(w-2*PI*.34))*X;
    p[3]+=(1.0*sin(w*2))*W+(2-7*gg+6*en)*X*co;p[4]+=2.5*sin(w)*W;p[5]+=2.8*sin(w+.4)*W;p[7]-=2*sin(w)*W;p[6]+=10*en*X*co;p[9]+=(-2+8*en)*X*co;p[10]-=2.5*sin(w)*W;p[11]-=2.6*sin(w+1.2)*W;
    p[12]+=(E.pesc?.[0]??4)*W+2*cos(w*2)*W+((E.pesc?.[1]??8)-13*en*co+5*gg)*X;p[13]+=2*sin(w+.6)*W;p[15]+=1.4*cos(w*2-.4)*W;p[18]+=(-(E.pesc?.[0]??4)-1.6*cos(w*2-.6))*W+(-(E.pesc?.[1]??8)+2*gg-4*en*co)*X;
    const rb=E.rabo||{},ra=rb.anda||[4,8],rc=rb.corre||[-26,4];p[28]+=ra[0]*W+(rc[0]+6*en)*X;p[29]+=ra[1]*sin(w)*W;p[32]+=ra[1]*.8*sin(w-.7)*W;p[31]+=rc[1]*X+5*sin(w-1)*X;p[35]+=ra[1]*.7*sin(w-1.4)*W;p[34]+=6*sin(w-1.8)*X;p[22]+=(E.orCorre??-26)*X;p[25]+=(E.orCorre??-26)*X;p[21]+=(E.bocaCorre||0)*X;};
  /* ================= POSTURAS ================= família: canino, casco, porco, lebre, gato, urso. cada postura: (p, k, R, D, o) soma ou mistura na pose */
  const FAM=F.FAM={};F.P=new Float32Array(NP);
  const nomes=F.nomes=['agacha','deita','senta','coca','sacode','ergue','salto','rosna','fareja','pasta','bebe','uiva','raspa','brinca','enrosca','espia','coice','rola','morde','espreguica','lambe','chama','fuca'];
  const VEL={salto:22,morde:18,agacha:9,ergue:7,coice:20,sacode:10,espia:7,raspa:9,deita:2.4,enrosca:1.8,senta:4,pasta:2.6,bebe:2.4,uiva:3.2,rola:3,espreguica:3};
  /* o que é igual para todos */
  const comum=(R,D,p,dt,o,mv)=>{const E=D.E,h=D.h.H,x=R.x,T=x.t+=dt,s=R.seed,re=sin(T*2*PI*(E.folego||.32)+s)*(1+1.6*x.cans);
    p[9]+=.8*re;p[6]-=.6*re;p[1]+=.004*h*re;p[12]-=.8*re;
    /* olhar: cabeça e orelhas escolhem um rumo; assustado, as duas orelhas apontam para lá */x.lt-=dt;if(x.lt<0){x.lt=.8+Math.random()*(o.alert?1.6:4.5);x.ly=o.alert?0:(Math.random()-.5)*2;x.lx=Math.random()<.3?-6:0;}if(o.olha!==undefined&&o.olha!==null)x.ly=clamp(o.olha/1.2,-1,1);
    const calmo=(1-mv*.75)*(1-x.q.pasta)*(1-x.q.deita*.6);x.yl+=(x.ly*calmo-x.yl)*(1-Math.exp(-dt*(o.alert?7:3.2)));p[13]+=x.yl*26;p[16]+=x.yl*22;p[19]+=x.yl*14;p[18]+=x.lx*calmo;
    for(const[k,c]of[[22,0],[25,1]]){const j='o'+c;x[j]-=dt;if(x[j]<-.22)x[j]=1.2+Math.random()*5;const m=x[j]<0?sin(-x[j]/.22*PI):0;p[k+1]+=(c?-1:1)*(-24*m*(1-x.al)+x.yl*0);p[k]+=x.al*(E.orAlerta??-4)-10*m;p[k+1]+=x.yl*18;}
    const rb=E.rabo||{},qt=rb.quieto||[0,8,1.3];p[28]+=qt[0];p[29]+=qt[1]*sin(T*qt[2]+s)*(1-mv*.6);p[32]+=qt[1]*.9*sin(T*qt[2]+s-.8)*(1-mv*.6);p[35]+=qt[1]*.9*sin(T*qt[2]+s-1.5)*(1-mv*.6);
    /* abana; o rabo baixo é medo ou aviso */const ab=x.ab+=((o.rabo||0)-x.ab)*(1-Math.exp(-dt*5));if(ab>.02){const a=sin(T*13+s)*32*ab;p[29]+=a;p[32]+=a*.7;p[35]+=a*.5;p[28]-=22*ab;p[4]+=sin(T*13+s)*3*ab;}else if(ab<-.02){p[28]-=ab*26;p[31]-=ab*14;}
    x.al+=((o.alert?1:0)-x.al)*(1-Math.exp(-dt*7));};
  const novoX=()=>({t:Math.random()*9,q:Object.fromEntries(nomes.map(n=>[n,0])),lt:1,ly:0,lx:0,yl:0,o0:2,o1:3,ab:0,al:0,cans:0,cl:null,ct:0,dor:0,dt:9,p:new Float32Array(NP),n:0,man:0});
  /* ---- pose do quadro ---- vel no mundo; o = {p:{postura:0..1}, alert, slope, manca, rabo, olha, dor, atk, pasta} */
  F.pose=(R,vel,dt,o)=>{const D=R.F&&R.F.D;if(!D)return;if(D.E.ave)return F.poseAve(R,vel,dt,o);/* 44c */const C=R.F,E=D.E,x=R.x,q=x.q,h=D.h.H,p=x.p,al=o.p||{},FM=FAM[E.fam];
    R.v+=(min(vel,14)-R.v)*(1-Math.exp(-dt*10));const mv=ss(.05,.40,R.v/R.esc/h);x.cans+=((R.v/R.esc>h*4?1:0)-x.cans)*(1-Math.exp(-dt*(R.v>1?.25:.12)));
    /* parado e sem ordem, pasta ou olha */R.gt-=dt;if(R.gt<0){R.gt=3+Math.random()*7;R.gr=Math.random()<(o.alert?0:o.pasta??E.pasta??0)?1:0;}
    const parado=o.alert||al.deita||al.rosna||al.agacha||al.senta||al.enrosca?0:(R.gr||0)*(1-mv);
    for(const n of nomes){let a=al[n]||0;if(n==='pasta')a=max(a,parado);q[n]+=(a-q[n])*(1-Math.exp(-dt*(VEL[n]||5)));if(q[n]<.002&&!a)q[n]=0;}
    p.fill(0);p[21]=E.boca0??-2.5;anda(R,D,p,mv,dt);comum(R,D,p,dt,o,mv);FM(R,D,p,dt,o,mv,q);
    x.man+=((o.manca||0)-x.man)*(1-Math.exp(-dt*4));if(x.man>.02){const m=x.man,l=max(0,sin(R.ph*2*PI))*mv,k=DE.F+(R.seed%1<.5?0:8);/* poupa uma mão: a cabeça sobe quando ela pisa */p[k+1]+=.05*h*m;p[k+2]*=1-.45*m;p[k+3]+=22*m;p[12]-=9*l*m;p[1]-=.025*h*(1-l)*m*mv;p[5]+=3*m*l;}
    /* golpe que levou: encolhe e volta */if(o.dor&&!x.dor)x.dt=0;x.dor=o.dor;if(x.dt<.55){x.dt+=dt;const k=ss(0,.07,x.dt)*(1-ss(.25,.55,x.dt)),l=R.seed%2<1?1:-1;p[1]-=.07*h*k;p[2]-=.05*h*k;p[4]+=8*l*k;p[10]+=9*l*k;p[13]+=22*l*k;p[12]-=10*k;p[21]+=18*k;p[22]-=34*k;p[25]-=34*k;p[28]+=26*k;}
    C.g.rotation.x=o.slope||0;C.poe(p);};
  /* ---- morte ---- as pernas cedem, tomba de lado, um último esforço, fica */
  F.cai=(R,dt)=>{const D=R.F&&R.F.D;if(!D||R.fim)return;if(D.E.ave)return F.caiAve(R,dt);R.dt=(R.dt||0)+dt;const E=D.E,h=D.h.H,x=R.x,T=R.dt,s=R.seed%2<1?1:-1,Q=D.morte||(D.morte={});const M=Q[s]||(Q[s]=(()=>{const L=E.largo||.15*h,yb=D.h.O.bacia[1][1],a=E.cai||[.02,.16,-.10,.10],f=(x,y,z,a,sd)=>({x,y,z,a,s:sd,d:1});
        const J=po({r:[0,-.30*h,.05*h],b:[7,0,-8*s],l:[3,0,0],t:[8,0,-5*s],n1:[26,-10*s,0],n2:[8,0,0],c:[-6,0,8*s],q:10,oE:[-20,0,0],oD:[-20,0,0],r0:[20,0,0],F:[{x:.03*h,z:.10*h,a:30,s:20},{x:.02*h,z:-.12*h,a:50,s:30},{x:.05*h,z:.10*h},{x:-.02*h,z:.05*h}]});
        const K=(y,rx,n,q)=>po({r:[-.12*h*s,y,0],b:[0,0,-86*s*rx],n1:[n,0,-7*s],n2:[n*.4,0,-8*s],c:[4,0,-6*s],q,oE:[-14,0,0],oD:[-14,0,0],r0:[14,6*s,0],r1:[8,8*s,0],F:(b=>[f(b[0],a[1]*h,a[3]*h,34,26),f(b[1],(a[1]-.03)*h,-.02*h,46,30),f(b[0],(a[1]-.06)*h,-a[2]*h,14,22),f(b[1],(a[1]-.08)*h,.01*h,20,26)])(s>0?[-.085*h*rx,-.03*h]:[-.03*h,-.085*h*rx])/* as patas de baixo ficam por cima do chão */});
        return chave([[0,ZE],[.20,J,'b'],[.62,J],[.98,K(mix(yb*.35,L,.4)-yb,.55,18,12),'q'],[1.22,K(L-yb,1,14,8),'q'],[1.9,K(L-yb-.006,1,28,7)]]);})());
    M(T,x.p);const k=ss(1.5,1.7,T)*(1-ss(2.6,3.3,T));if(k>0){x.p[9]+=2.4*k*sin(T*3);for(let i=0;i<4;i++)x.p[DE.F+i*8+2]+=.05*h*k*sin(T*(13+i*2.3));}R.F.g.rotation.x*=1-min(1,dt*3);R.F.poe(x.p);R.fim=T>=4;};
  /* ================= NOVO BICHO ================= o corpo chega depois; até lá não há nada para ver */
  const bytes=t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;},espera={};
  F.traz=k=>espera[k]||(espera[k]=(async()=>{const A=F.fonte?await F.fonte(k):bytes((await __pacote('fauna-'+k)).corpo),D=await F.abre(A);D.E=F.esp[k];D.k=k;D.M=(D.E.tons||[[1,1,1]]).map(t=>material(D.h.H,t));if(!D.E.ave)mede(D);F.n++;return F.D[k]=D;})().catch(x=>{F.erro=String(x&&x.stack||x);console.error('fauna',k,x);return null;}));
  F.D={};F.tem=k=>!!F.esp[k];F.corpo=(k,o={})=>F.esp[k].corpo?F.esp[k].corpo(o):k;
  F.novo=(k,o={})=>{const E=F.esp[k],g=new THREE.Group(),R={g,m:new THREE.Object3D(),kind:k,F:null,x:novoX(),D:{H:E.H,leg:E.H*.7,bird:0},ph:Math.random(),v:0,lx:undefined,graze:0,gt:Math.random()*5,seed:Math.random()*9,esc:1,tom:o.tone||0};
    const chega=D=>{if(!D)return;const C=R.F=new(D.E.ave?F.CorpoAve:Corpo)(D);C.m.material=D.M[(R.tom||0)%D.M.length];R.m=C.m;const v=1+(R.seed%1-.5)*.06;C.g.scale.set(v,1,v);g.add(C.g);if(R.dt)F.cai(R,.01);else F.pose(R,0,.01,{});if(o.pronto)o.pronto(R);},n=F.corpo(k,o);/* se já veio, veste na hora */if(F.D[n])chega(F.D[n]);else F.traz(n).then(chega);return R;};
  /* distância da câmera em alturas do bicho: 16 perto, 52 meio; a troca tem folga para não piscar */
  F.dist=(R,d)=>{const C=R.F;if(!C)return;const h=max(.45,C.D.h.H),u=d/h,l=C.l;C.l=u<(l>0?15:17)?0:u<(l>1?48:54)?1:2;};
}
