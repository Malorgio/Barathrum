/* ---------- V8.89zzh — O LEITO DAS ESTRADAS ----------
   As estradas entre cidades tinham só cor no chão. Aqui cada uma ganha matéria, largura e gasto próprios: cantaria, laje,
   paralelo, tijolo ou prancha, em foto, que falha por manchas e pela junta. Em volume, só o meio-fio e a pedra que se soltou para a beira.
   Uma janela de 110 m anda com quem anda; mais longe segue a fita pintada de 84.
   A idade vem do mapa aprovado (docs/ESTRADAS-E-RELEVO.md): inteira perto das cidades ricas, falhada no meio, improvisada nas pobres.
   V8.leito.de(x,z) = [distância ao eixo, estrada, metros desde o começo, idade 0 a 1], para som, passo e perigo. */
if(V8.ilha&&V8.sul){
  const I=V8.ilha,{ss,mix,clamp,rnd,noise}=V8,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z),PQ=18,ALC=112,PERTO=46,W=V8.leito={};
  const raiz=new THREE.Group();raiz.name='leito';raiz.userData.keep=true;scene.add(raiz);
  /* larg = meia largura; a e b = quanto o calçamento está inteiro em cada ponta, m = no meio; alc = até onde a cidade cuida dele;
     f = foto, lado = metros que a foto cobre, cor = tinta sobre a foto (sat = quanto da cor dela fica); fio = meio-fio */
  const FEITIO={
    Aurelia:{f:'cantaria',lado:2.6,larg:2.7,a:.92,b:1,m:.42,alc:1500,cor:[.86,.84,.80],sat:.75,fio:1},
    Ukhumar:{f:'laje',lado:2.9,larg:2.9,a:.9,b:.98,m:.40,alc:1300,cor:[1.9,1.55,1.25],sat:.85},
    Ferrugal:{f:'paralelo',lado:2.3,larg:2.3,a:.94,b:1,m:.45,alc:1500,cor:[.50,.48,.49],sat:.35,fio:1},
    Derradeira:{f:'tijolo',lado:3.1,larg:2.0,a:.78,b:.62,m:.20,alc:900,cor:[.74,.80,.76],sat:.6},
    Salmoura:{f:'prancha',lado:2.4,larg:1.9,a:.85,b:.95,m:.55,alc:420,cor:[1.7,1.6,1.45],sat:.8},
    'Ferrugal a Derradeira':{f:'paralelo',lado:2.5,larg:1.8,a:.6,b:.36,m:.12,alc:700,cor:[.56,.56,.54],sat:.6},
    'Derradeira a Salmoura, pelo brejo':{f:'prancha',lado:2.7,larg:1.6,a:.35,b:.85,m:.52,alc:600,cor:[1.35,1.36,1.22],sat:.6},
    'Aurelia a Ukhumar':{f:'cantaria',lado:3.0,larg:2.8,a:.95,b:.95,m:.40,alc:1400,cor:[.90,.80,.67],sat:.55,fio:1},
    'Salmoura a Ukhumar':{f:'laje',lado:2.4,larg:1.8,a:.25,b:.78,m:.14,alc:900,cor:[2.1,1.85,1.5],sat:.5},
    /* a que sobe da lagoa: mais gasta perto da água, inteira quando a vila aparece. Entra na vila (segue) e acaba na Ladeira dos Escribas */
    'Lagoa a Nevoeiro':{f:'laje',lado:2.7,larg:1.5,a:.62,b:.98,m:.86,alc:230,cor:[1.42,1.50,1.44],sat:.22,segue:1,alto:.052},
    'Aurelia a Hrafnvik':{f:'laje',lado:3.3,larg:2.1,a:.92,b:.42,m:.28,alc:1000,cor:[1.65,1.75,1.85],sat:.12}};
  /* ---- os eixos, a cada metro e meio ---- */
  const PASSO=1.5,EIXOS=[];
  const eixo=(nome,X,Z,n)=>{const f=FEITIO[nome];if(!f)return;const P=[];let s=0,falta=0;for(let i=1;i<n;i++){const l=hyp(X[i]-X[i-1],Z[i]-Z[i-1]);if(l<1e-4)continue;while(falta<l){const t=falta/l;P.push(mix(X[i-1],X[i],t),mix(Z[i-1],Z[i],t));falta+=PASSO;}falta-=l;s+=l;}
    EIXOS.push({nome,f,P:new Float32Array(P),n:P.length/2,L:s,k:EIXOS.length});};
  for(const[nome,R]of[['Ferrugal',V8.noroeste],['Aurelia',V8.nordeste],['Derradeira',V8.oeste],['Ukhumar',V8.sudeste],['Salmoura',V8.sul]])eixo(nome,R.PX,R.PZ,R.fim||R.N);
  for(const T of I.TRI)if(T.larga)eixo(T.nome,T.X,T.Z,T.n);
  {const N=V8.nevoeiro,L=typeof ILHA_LAGOA_T==='function'&&ILHA_LAGOA_T().vila;if(L&&N){const G=L.slice(16);eixo('Lagoa a Nevoeiro',G.map(p=>-3690-p[1]),G.map(p=>660+p[0]),G.length);}}
  W.eixos=EIXOS;
  /* quadro de 40 m: longe de estrada a pergunta sai de graça */
  const QD=new Map(),kq=(a,b)=>(a+1000)*2048+b+1000;for(const E of EIXOS)for(let i=0;i<E.n;i++){const k=kq(Math.floor(E.P[i*2]/40),Math.floor(E.P[i*2+1]/40));let l=QD.get(k);if(!l)QD.set(k,l=[]);l.push(E.k*1e5+i);}
  const idade=(E,s)=>{const f=E.f,pa=ss(f.alc,f.alc*.35,s),pb=ss(f.alc,f.alc*.35,E.L-s);return clamp(Math.max(mix(f.m,f.a,pa),mix(f.m,f.b,pb))+(noise(s*.021+E.k*31,4)-.5)*.62*(1-Math.max(pa,pb)*.75),0,1);};W.idade=idade;
  const O=[1e9,null,0,0];W.de=(x,z)=>{O[0]=1e9;O[1]=null;const a=Math.floor(x/40),b=Math.floor(z/40);let bi=-1;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const l=QD.get(kq(a+i,b+j));if(l)for(const q of l){const E=EIXOS[q/1e5|0],p=q%1e5,d=hyp(E.P[p*2]-x,E.P[p*2+1]-z);if(d<O[0]){O[0]=d;bi=q;}}}if(bi>=0){const E=EIXOS[bi/1e5|0];O[1]=E;O[2]=bi%1e5*PASSO;O[3]=idade(E,O[2]);}return O;};
  /* ---- as peças: laje de canto comido, paralelo abaulado, tronco lavrado, meio-fio ---- */
  const tinge=(g,f)=>{const p=g.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const k=f(p.getX(i),p.getY(i),p.getZ(i));c[i*3]=k;c[i*3+1]=k*.99;c[i*3+2]=k*.965;}g.setAttribute('color',new THREE.BufferAttribute(c,3));return g;};
  /* contorno irregular, borda quebrada e topo gasto no meio: 1 por 1 na planta, topo em y=0 */
  const laje=(sd,n,quina,abaula)=>{const r=rnd(sd),B=[];for(let i=0;i<n;i++){const a=(i+.5)/n*6.283+.02,c=Math.cos(a),s=Math.sin(a),e=quina,q=1/Math.pow(Math.pow(Math.abs(c),e)+Math.pow(Math.abs(s),e),1/e);B.push([c*q*.5*(1-r()*.09),s*q*.5*(1-r()*.09),r()]);}
    const P=[],C=[],an=[[.52,-abaula*.25,1.02],[.84,-abaula*.55,1.0],[.95,-.022-abaula,.86],[1,-.07-abaula,.55],[1,-.20,.26]],ver=(j,i)=>{const b=B[i%n],o=an[j];return[b[0]*o[0],o[1]-(j===2?b[2]*.018:0),b[1]*o[0],o[2]*(.94+b[2]*.1)];};
    const tri=(a,b,c)=>{for(const q of[a,b,c]){P.push(q[0],q[1],q[2]);C.push(q[3],q[3]*.99,q[3]*.965);}};
    for(let i=0;i<n;i++){tri([0,0,0,.98],ver(0,i+1),ver(0,i));for(let j=0;j<4;j++){const a=ver(j,i),b=ver(j,i+1),c=ver(j+1,i),d=ver(j+1,i+1);tri(a,b,d);tri(a,d,c);}}
    let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
    /* normal pela média de quem divide o ponto: topo liso, quina viva só no corte */const N=new Map(),q=(i)=>Math.round(P[i]*400)+','+Math.round(P[i+1]*400)+','+Math.round(P[i+2]*400),nn=new Float32Array(P.length),u=V(0,0,0),v=V(0,0,0);
    for(let i=0;i<P.length;i+=9){u.set(P[i+3]-P[i],P[i+4]-P[i+1],P[i+5]-P[i+2]);v.set(P[i+6]-P[i],P[i+7]-P[i+1],P[i+8]-P[i+2]);u.cross(v);for(let k=0;k<9;k+=3){const s=q(i+k),o=N.get(s)||[0,0,0];o[0]+=u.x;o[1]+=u.y;o[2]+=u.z;N.set(s,o);}}
    for(let i=0;i<P.length;i+=3){const o=N.get(q(i)),l=hyp(o[0],o[1],o[2])||1;nn[i]=o[0]/l;nn[i+1]=o[1]/l;nn[i+2]=o[2]/l;}g.setAttribute('normal',new THREE.BufferAttribute(nn,3));return g;};
  const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),Eu=new THREE.Euler(),P_=V(0,0,0),S_=V(1,1,1),E_={},UP=V(0,1,0);
  /* ---- a matéria: foto da pedra sobre o chão que já existe. Onde a idade falha, some primeiro a junta, depois a pedra ---- */
  const MT={},U={olho:{value:V(0,0,0)}};let foto=null;
  const abre=(src,cor)=>new Promise((ok,ruim)=>{const i=new Image();i.onload=()=>{const t=new THREE.Texture(i);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(cor)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;ok(t);};i.onerror=ruim;i.src=src;});
  const carrega=()=>foto||(foto=(async()=>{const D=await __pacote('leito'),F={paralelo:[V8.TX.cobD,V8.TX.cobN]};for(const n of['cantaria','laje','tijolo','prancha'])F[n]=[await abre(D[n+'-c'],1),await abre(D[n+'-n'],0)];
    for(const E of EIXOS){const f=E.f,m=MT[E.k]=new THREE.MeshStandardMaterial({map:F[f.f][0],normalMap:F[f.f][1],roughness:.92,metalness:0,envMapIntensity:.6,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});m.normalScale.set(1.25,1.25);m.userData.v8a=true;const pr=f.f==='prancha'?1:0;
      m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{nz:{value:V8.noiseTex},uWet:V8.terrainU.uWet,tinta:{value:V(...f.cor)},sat:{value:f.sat},olho:U.olho});
        sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aId;varying vec2 vId;varying vec3 vPW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvId=aId;vPW=position;');
        sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vId;varying vec3 vPW;uniform sampler2D nz;uniform float uWet,sat;uniform vec3 tinta,olho;float molha;')
         .replace('#include <map_fragment>',`vec4 ft=texture2D(map,vMapUv);float lu=dot(ft.rgb,vec3(.333)),lm=dot(texture2D(map,vMapUv,5.0).rgb,vec3(.333));vec2 w=vPW.xz;
          float a1=texture2D(nz,w*.021+.2).r,a2=texture2D(nz,w*.097).r,a3=texture2D(nz,w*.41+.7).r;
          ${pr?'float fi=floor(vMapUv.y*8.0);a2=texture2D(nz,vec2(fi*.137,fi*.061+.3)).r;a3=texture2D(nz,vec2(fi*.37+vMapUv.x*.03,.41)).r;':''}
          float falta=a1*.38+a2*.42+a3*.20,firme=vId.x*1.22-.16-falta*.86+.12*(vId.x)+(lu-lm)*1.6*(1.0-vId.x*.6);
          float a=smoothstep(.0,.10,firme);float bd=${pr?'smoothstep(1.0,.985,abs(vId.y)-(a3-.5)*.10)':'smoothstep(1.03,.93,abs(vId.y)+(a3-.5)*.22-(lu-lm)*.5)'};a*=bd*smoothstep(108.0,84.0,distance(w,olho.xz));if(a<.02)discard;
          vec3 c=mix(vec3(lu),ft.rgb,sat)*tinta;/* gasto claro no meio, barro nas beiras e na falha, sulco da roda */
          float sul=exp(-pow((abs(vId.y)-.42)/.10,2.0));c*=(.74+.52*a2)*(1.0-.20*sul)*(1.0-.28*smoothstep(.6,1.0,abs(vId.y)));c=mix(vec3(.105,.085,.062),c,smoothstep(.0,.34,firme+.10*bd)*.9+.1);
          molha=clamp(uWet*.8+sul*uWet*.4,0.0,1.0);c*=1.0-.42*molha;diffuseColor=vec4(c,a);`)
         .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.93,.34,molha*(.5+.5*a1));');};
      m.customProgramCacheKey=()=>'leito'+pr;}
    /* o meio-fio e a pedra solta são da mesma pedra da estrada */
    for(const n of['cantaria','paralelo','laje','tijolo']){const m=new THREE.MeshStandardMaterial({map:n==='paralelo'?V8.TX.rockD:F[n][0],roughness:.95,vertexColors:true,envMapIntensity:.55});m.userData.v8a=true;cria(n,PEDRA,m,420);}
    return true;})().catch(e=>{console.error('leito',e);return false;}));
  const PEDRA=(()=>{const g=laje(3,10,7,.012),p=g.attributes.position,uv=[];for(let i=0;i<p.count;i++)uv.push(p.getX(i)*.19+.31+p.getY(i)*.12,p.getZ(i)*.13+.06+p.getY(i)*.2);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));return g;})();
  const cria=(id,g,m,max)=>{const o=new THREE.InstancedMesh(g,m,max);o.count=0;o.frustumCulled=false;o.receiveShadow=true;o.userData.keep=true;o.userData.tag='leito';o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);o.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(max*3).fill(1),3);o.instanceColor.setUsage(THREE.DynamicDrawUsage);raiz.add(o);E_[id]={o,max,n:0};};
  /* ---- um pedaço de 18 m, sempre o mesmo ---- */
  const TR=new Map(),PT=PQ/PASSO,LG=[-1.16,-1,-.82,-.5,-.36,-.16,.16,.36,.5,.82,1,1.16];
  const fora=(x,z)=>{if(V8.ALDRIO&&x*x+z*z<360000&&V8.planta.sdMuro(x,z)>-3)return true;const t=terrainAt('vila',x,z);return !!(t.water||t.deep||t.vadeia||t.name==='tábua');};
  const gera=(E,c)=>{const q=[],f=E.f,r=rnd(E.k*7919+c*131+5),i0=c*PT,o={q,m:null};if(i0+1>=E.n)return o;const g=(i,k)=>E.P[Math.max(0,Math.min(E.n-1,i))*2+k],NL=Math.min(PT,E.n-1-i0),W0=f.larg,W1=LG.length,P=[],N=[],T=[],D=[],X=[];let vivo=0;
    for(let i=0;i<=NL;i++){const k=i0+i,x=g(k,0),z=g(k,1),dx=g(k+1,0)-g(k-1,0),dz=g(k+1,1)-g(k-1,1),l=hyp(dx,dz)||1,nx=-dz/l,nz=dx/l;const id=fora(x,z)||!f.segue&&I.cidade&&I.cidade(x,z)?0:idade(E,k*PASSO);if(id>.06)vivo++;
      for(const u of LG){const a=u*W0,px=x+nx*a,pz=z+nz*a,sul=Math.exp(-(((Math.abs(u)-.42)/.1)**2))*.018;const y=groundH(px,pz);P.push(px,y+(f.alto||.034)-sul-(Math.abs(u)>1.1?.05:0),pz);const e=.5,gx=groundH(px+e,pz)-groundH(px-e,pz),gz=groundH(px,pz+e)-groundH(px,pz-e),m=hyp(gx,2*e,gz);N.push(-gx/m,2*e/m,-gz/m);T.push(a/f.lado,k*PASSO/f.lado);D.push(id,u);}}
    if(!vivo)return o;for(let i=0;i<NL;i++)for(let j=0;j<W1-1;j++){const a=i*W1+j;X.push(a,a+1,a+W1+1,a,a+W1+1,a+W1);}
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(T,2));G.setAttribute('aId',new THREE.Float32BufferAttribute(D,2));
    {const ax=P[3]-P[0],az=P[5]-P[2],bx=P[W1*3]-P[0],bz=P[W1*3+2]-P[2];if(az*bx-ax*bz<0)for(let i=0;i<X.length;i+=3){const t=X[i+1];X[i+1]=X[i+2];X[i+2]=t;}}G.setIndex(X);G.computeBoundingSphere();
    const m=o.m=new THREE.Mesh(G,MT[E.k]);m.receiveShadow=true;m.renderOrder=-1;m.userData.keep=true;m.userData.tag='leito';m.matrixAutoUpdate=false;raiz.add(m);
    if(f.f==='prancha')return o;
    const at=(s,a)=>{const u=s/PASSO,i=Math.floor(u),t=u-i,x=mix(g(i,0),g(i+1,0),t),z=mix(g(i,1),g(i+1,1),t),dx=g(i+2,0)-g(i-1,0),dz=g(i+2,1)-g(i-1,1),l=hyp(dx,dz)||1;return[x-dz/l*a,z+dx/l*a,Math.atan2(dx,dz)];};
    const poe=(s,a,cm,lg,alt,af,gi,inc)=>{const[x,z,ry]=at(s,a);if(fora(x,z))return;const y=groundH(x,z),e=.35,gx=(groundH(x+e,z)-groundH(x-e,z))/(2*e),gz=(groundH(x,z+e)-groundH(x,z-e))/(2*e);if(hyp(gx,gz)>.9)return;Q.setFromUnitVectors(UP,V(-gx,1,-gz).normalize());Q.multiply(new THREE.Quaternion().setFromEuler(Eu.set((r()-.5)*inc,ry+gi,(r()-.5)*inc)));const t=.72+r()*.36;q.push([f.f,M.compose(P_.set(x,y+af,z),Q,S_.set(lg,alt,cm)).toArray(),[f.cor[0]*t,f.cor[1]*t,f.cor[2]*t],x,z]);};
    const s0=c*PQ,s1=s0+NL*PASSO;if(f.fio)for(const l of[-1,1])for(let s=s0;s<s1-.2;){const cm=.7+r()*.5,k=idade(E,s);if(noise(s*.2+l*8+E.k,6)*.6+r()*.4<k*1.05-.05)poe(s+cm/2,l*(W0+.06),cm*.99,.24,1.4,.10-(1-k)*r()*.09,(r()-.5)*.05,.05+(1-k)*.18);s+=cm+.015;}
    /* o que se soltou foi parar na beira: pouca, e só onde a estrada falha */
    for(let s=s0;s<s1;s+=.9){const k=idade(E,s);if(k<.10||r()>(1-k)*.34)continue;const l=r()<.5?-1:1;poe(s,l*W0*(.86+r()*.55),.30+r()*.28,.24+r()*.22,.9,.03+r()*.035,r()*6.28,.35);}
    return o;};
  /* a fita pintada de 84 trazia sempre o mesmo paralelo claro: sob o leito novo ela volta a ser barro */
  let pintadas=null;const limpa=()=>{if(!pintadas){pintadas=[];scene.traverse(o=>{if(o.isMesh&&o.userData.tag==='estrada'&&o.geometry.attributes.aSp){o.geometry.boundingSphere||o.geometry.computeBoundingSphere();pintadas.push(o);}});}
    for(let i=pintadas.length-1;i>=0;i--){const o=pintadas[i],b=o.geometry.boundingSphere;if(hyp(b.center.x-player.pos.x,b.center.z-player.pos.z)>b.radius+170)continue;const a=o.geometry.attributes.aSp;for(let k=0;k<a.count;k++)a.setY(k,0);a.needsUpdate=true;pintadas.splice(i,1);return;}};
  /* ---- anda ---- */
  let ux=1e9,uz=1e9,fila=[],sujo=false,tU=0;const chave=(E,c)=>E.k*1e5+c,solta=t=>{if(t.m){raiz.remove(t.m);t.m.geometry.dispose();}};
  const arruma=()=>{sujo=false;for(const id in E_)E_[id].n=0;const L=[...TR.values()].sort((a,b)=>a.d-b.d);for(const t of L){if(t.d>PERTO+PQ)break;for(const[id,m,c]of t.q){const e=E_[id];if(e.n>=e.max)continue;e.o.instanceMatrix.array.set(m,e.n*16);e.o.instanceColor.array.set(c,e.n*3);e.n++;}}
    for(const id in E_){const e=E_[id];e.o.count=e.n;e.o.visible=e.n>0;V8.sobe(e.o.instanceMatrix,e.n);V8.sobe(e.o.instanceColor,e.n);}W.conta={pedacos:TR.size,...Object.fromEntries(Object.entries(E_).map(([k,e])=>[k,e.n]))};};
  W.anda=(x,z,ms)=>{if(hyp(x-ux,z-uz)>6){ux=x;uz=z;const quer=new Map(),a0=Math.floor((x-ALC)/40),a1=Math.floor((x+ALC)/40),b0=Math.floor((z-ALC)/40),b1=Math.floor((z+ALC)/40);
      for(let b=b0;b<=b1;b++)for(let a=a0;a<=a1;a++){const l=QD.get(kq(a,b));if(l)for(const q of l){const E=EIXOS[q/1e5|0],i=q%1e5,d=hyp(E.P[i*2]-x,E.P[i*2+1]-z);if(d>ALC)continue;const c=Math.floor(i/PT),k=chave(E,c);const o=quer.get(k);if(!o)quer.set(k,{E,c,d});else if(d<o.d)o.d=d;}}
      for(const k of[...TR.keys()]){const o=quer.get(k);if(!o){solta(TR.get(k));TR.delete(k);}else TR.get(k).d=o.d;}sujo=true;
      fila=[...quer].filter(([k])=>!TR.has(k)).sort((a,b)=>a[1].d-b[1].d);}
    const t0=performance.now();while(fila.length&&performance.now()-t0<ms){const[k,o]=fila.shift();TR.set(k,{d:o.d,...gera(o.E,o.c)});sujo=true;}
    const t=performance.now();if(sujo&&(t-tU>300||!fila.length)){tU=t;arruma();}};
  W.fila=()=>pronto?fila.length:1;W.refaz=()=>{TR.forEach(solta);TR.clear();ux=1e9;};
  let pronto=false,pediu=false;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,on=player.zone==='vila'&&!W.semLeito;raiz.visible=on;if(!on)return;
    if(!pediu){pediu=true;carrega().then(b=>{pronto=b;});}if(!pronto)return;U.olho.value.set(p.x,p.y,p.z);limpa();W.anda(p.x,p.z,V8.montaChao?6:1);};
}
