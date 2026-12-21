(()=>{
const T=T3,TOL=0.03;
const vis=o=>{for(;o;o=o.parent)if(o.visible===false)return false;return true;};
const ray=new T.Raycaster();ray.firstHitOnly=false;
/* ---- chão desenhado: raio contra as malhas de terreno ---- */
let TER=null;
const terr=()=>{if(TER)return TER;TER=[];scene.traverse(o=>{if(o.isMesh&&(o.userData.tag==='chao'||o.material===V8.chaoLonge)){o.updateMatrixWorld();if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();TER.push({o,b:o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)});}});return TER;};
const GC=new Map();
const rG=(x,z)=>{const k=Math.round(x*20)+'_'+Math.round(z*20);if(GC.has(k))return GC.get(k);let best=null;
  for(const t of terr()){if(x<t.b.min.x-.01||x>t.b.max.x+.01||z<t.b.min.z-.01||z>t.b.max.z+.01)continue;ray.set(new T.Vector3(x,t.b.max.y+5,z),new T.Vector3(0,-1,0));ray.far=1e4;const h=ray.intersectObject(t.o,false);if(h.length){const y=h[0].point.y;if(best===null||y>best)best=y;}}
  GC.set(k,best);return best;};
const lG=(x,z,zone)=>zone&&zone!=='vila'?floorYAt(zone,x,z):pisoH(x,z);
/* ---- quem é corpo vivo (medido à parte) ---- */
const vivos=()=>{const s=new Set();const add=g=>{if(g)s.add(g);};add(P.g);for(const v of villagers)add(v.g);if(typeof residents!=='undefined')for(const v of residents)add(v.g);for(const e of enemies)add(e.k&&e.k.g);
  const B=V8.beasts;if(B)for(const b of (Array.isArray(B)?B:Object.values(B)))add(b&&(b.g||b.k&&b.k.g));for(const b of V8.bodies)add(b.g);return s;};
const nome=o=>{const p=[];let q=o;while(q&&q!==scene){if(q.name)p.unshift(q.name);else if(q.userData&&q.userData.tag)p.unshift('#'+q.userData.tag);q=q.parent;}return p.slice(-3).join('/');};
const srcDe=o=>{for(let p=o;p&&p!==scene;p=p.parent)if(p.userData&&p.userData.__s)return p.userData.__s;return'';};
const corDe=o=>{const m=Array.isArray(o.material)?o.material[0]:o.material;return m&&m.color?m.color.getHexString():'';};
function folhas(cx,cz,R,o2){const L=[],skip=vivos(),bb=new T.Box3(),mi=new T.Matrix4(),mw=new T.Matrix4();
  const rec=o=>{if(o.visible===false)return;if(skip.has(o))return;if(o===skyGroup)return;
    if(o.isMesh&&!o.isSkinnedMesh&&o.geometry&&o.geometry.attributes&&o.geometry.attributes.position&&!o.geometry.isInstancedBufferGeometry&&o.userData.tag!=='chao'&&o.material!==V8.chaoLonge){
      const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();
      if(o.isInstancedMesh){for(let i=0;i<o.count;i++){o.getMatrixAt(i,mi);if(mi.elements[0]===0&&mi.elements[5]===0)continue;mw.multiplyMatrices(o.matrixWorld,mi);bb.copy(g.boundingBox).applyMatrix4(mw);
          const x=(bb.min.x+bb.max.x)/2,z=(bb.min.z+bb.max.z)/2;if(Math.hypot(x-cx,z-cz)>R)continue;add(o,i,bb,mw.clone());}}
      else{bb.copy(g.boundingBox).applyMatrix4(o.matrixWorld);const sz=bb.getSize(new T.Vector3());if(Math.max(sz.x,sz.y,sz.z)>2.5){if(bb.min.x<cx+R&&bb.max.x>cx-R&&bb.min.z<cz+R&&bb.max.z>cz-R)pecas(o,cx,cz,R,L);}else{const x=(bb.min.x+bb.max.x)/2,z=(bb.min.z+bb.max.z)/2;if(Math.hypot(x-cx,z-cz)<=R)add(o,-1,bb,o.matrixWorld.clone());}}}
    for(const c of o.children)rec(c);};
  const add=(o,i,bb,m)=>{const s=bb.getSize(new T.Vector3());if(s.x<.01&&s.y<.01&&s.z<.01)return;if(Math.max(s.x,s.z)>80)return;
    L.push({o,i,b:bb.clone(),m,mi:m.clone().invert(),gb:o.geometry.boundingBox,s,big:Math.max(s.x,s.y,s.z)>3,chao:Math.max(s.x,s.z)>25});};
  scene.updateMatrixWorld(true);for(const c of scene.children)if(c.userData.tag!=='lote')rec(c);
  const ja=new Set(L.map(q=>q.o));for(const o of (window.__REC?[...window.__REC.keys()]:[])){if(ja.has(o)||o.isInstancedMesh||o.isSkinnedMesh)continue;let p=o,ok=true,top=null;for(;p;p=p.parent){if(p.visible===false||skip.has(p)){ok=false;break;}top=p;}if(!ok||top!==scene)continue;
    if(o.userData.tag==='chao'||!o.geometry||!o.geometry.attributes.position)continue;const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();bb.copy(g.boundingBox).applyMatrix4(o.matrixWorld);const sz=bb.getSize(new T.Vector3());if(Math.max(sz.x,sz.y,sz.z)>2.5){if(bb.min.x<cx+R&&bb.max.x>cx-R&&bb.min.z<cz+R&&bb.max.z>cz-R)pecas(o,cx,cz,R,L);continue;}const x=(bb.min.x+bb.max.x)/2,z=(bb.min.z+bb.max.z)/2;if(Math.hypot(x-cx,z-cz)<=R)add(o,-1,bb,o.matrixWorld.clone());}
  return L;}
const V=new T.Vector3();
const PC=new WeakMap();
function ilhas(o){/* peças soltas de uma malha fundida, em coordenadas do mundo, com caixa girada no eixo y */if(PC.has(o))return PC.get(o);
  const g=o.geometry,p=g.attributes.position,ix=g.index,n=p.count,mw=o.matrixWorld,W=new Float32Array(n*3),v=new T.Vector3();
  for(let i=0;i<n;i++){v.fromBufferAttribute(p,i).applyMatrix4(mw);W[i*3]=v.x;W[i*3+1]=v.y;W[i*3+2]=v.z;}
  const K=new Map(),rep=new Int32Array(n);for(let i=0;i<n;i++){const k=Math.round(W[i*3]*400)+','+Math.round(W[i*3+1]*400)+','+Math.round(W[i*3+2]*400);let r=K.get(k);if(r===undefined)K.set(k,r=i);rep[i]=r;}
  const U=new Int32Array(n).map((_,i)=>i),f=i=>{while(U[i]!==i){U[i]=U[U[i]];i=U[i];}return i;};
  const nt=ix?ix.count/3:n/3,tri=t=>ix?[ix.getX(t*3),ix.getX(t*3+1),ix.getX(t*3+2)]:[t*3,t*3+1,t*3+2];
  for(let t=0;t<nt;t++){const[a,b,c]=tri(t);U[f(rep[a])]=f(rep[b]);U[f(rep[b])]=f(rep[c]);}
  const M=new Map();for(let t=0;t<nt;t++){const q=tri(t),r=f(rep[q[0]]);let e=M.get(r);if(!e)M.set(r,e={t:[],s:0,c:0});e.t.push(q);
    const ax=W[q[1]*3]-W[q[0]*3],ay=W[q[1]*3+1]-W[q[0]*3+1],az=W[q[1]*3+2]-W[q[0]*3+2],bx=W[q[2]*3]-W[q[0]*3],by=W[q[2]*3+1]-W[q[0]*3+1],bz=W[q[2]*3+2]-W[q[0]*3+2];
    const nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,l=Math.hypot(nx,ny,nz);if(l>1e-9&&Math.abs(ny/l)<.4){const a=Math.atan2(nz,nx)*4;e.c+=Math.cos(a)*l;e.s+=Math.sin(a)*l;}}
  const out=[];for(const e of M.values()){const yaw=Math.atan2(e.s,e.c)/4,c=Math.cos(yaw),s=Math.sin(yaw);const lb=new T.Box3(),wb=new T.Box3();
    for(const q of e.t)for(const i of q){const x=W[i*3],y=W[i*3+1],z=W[i*3+2];wb.expandByPoint(v.set(x,y,z));lb.expandByPoint(v.set(x*c+z*s,y,-x*s+z*c));}
    /* matriz local->mundo: gira -yaw */const m=new T.Matrix4().makeRotationY(-yaw);out.push({wb,lb,m,nt:e.t.length});}
  PC.set(o,out);return out;}
function pecas(o,cx,cz,R,L){for(const q of ilhas(o)){const x=(q.wb.min.x+q.wb.max.x)/2,z=(q.wb.min.z+q.wb.max.z)/2;if(Math.hypot(x-cx,z-cz)>R)continue;const s=q.wb.getSize(new T.Vector3());if(Math.max(s.x,s.z)>80)continue;
    L.push({o,i:-2,b:q.wb.clone(),m:q.m,mi:q.m.clone().invert(),gb:q.lb,s,big:Math.max(s.x,s.y,s.z)>3,chao:Math.max(s.x,s.z)>25,nt:q.nt});}}
function obb(A,B){/* cantos da caixa de A no espaço local de B */const b=new T.Box3();for(let k=0;k<8;k++){V.set(k&1?A.b.max.x:A.b.min.x,k&2?A.b.max.y:A.b.min.y,k&4?A.b.max.z:A.b.min.z).applyMatrix4(B.mi);b.expandByPoint(V);}
  const sc=Math.max(1e-4,new T.Vector3().setFromMatrixScale(B.m).length()/1.732),t=TOL/sc;const g=B.gb;
  return b.min.x<=g.max.x+t&&b.max.x>=g.min.x-t&&b.min.y<=g.max.y+t&&b.max.y>=g.min.y-t&&b.min.z<=g.max.z+t&&b.max.z>=g.min.z-t;}
function raios(A,B){/* B grande: raios curtos saindo de A até B */if(B.i>=0)return obb(A,B)&&obb(B,A);
  const b=A.b,cx=(b.min.x+b.max.x)/2,cz=(b.min.z+b.max.z)/2,cy=(b.min.y+b.max.y)/2,hx=(b.max.x-b.min.x)/2,hz=(b.max.z-b.min.z)/2,hy=(b.max.y-b.min.y)/2;
  const tests=[];for(const[fx,fz]of[[0,0],[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]]){{const o=Math.min(hy,.3)+.01;tests.push([cx+fx*hx,b.min.y+o,cz+fz*hz,0,-1,0,o+TOL+.02]);}tests.push([cx+fx*hx,b.max.y-.02,cz+fz*hz,0,1,0,.02+TOL+.02]);}
  for(const[dx,dz,h]of[[1,0,hx],[-1,0,hx],[0,1,hz],[0,-1,hz]])for(const fy of[-.6,0,.6])tests.push([cx,cy+fy*hy,cz,dx,0,dz,h+TOL]);
  for(const t of tests){ray.set(new T.Vector3(t[0],t[1],t[2]),new T.Vector3(t[3],t[4],t[5]));ray.far=t[6];ray.near=0;if(ray.intersectObject(B.o,false).length)return true;}
  /* A dentro de B (peça encaixada na parede) */return false;}
function toca(A,B){const a=A.b,b=B.b;if(a.min.x>b.max.x+TOL||a.max.x<b.min.x-TOL||a.min.y>b.max.y+TOL||a.max.y<b.min.y-TOL||a.min.z>b.max.z+TOL||a.max.z<b.min.z-TOL)return false;
  if(A.chao||B.chao)return true;
  return obb(A,B)&&obb(B,A);}
function mede(cx,cz,R,zone){const L=folhas(cx,cz,R);const n=L.length,P=new Int32Array(n).map((_,i)=>i),f=i=>{while(P[i]!==i){P[i]=P[P[i]];i=P[i];}return i;};
  const G=new Map(),C=2;L.forEach((A,i)=>{for(let gx=Math.floor(A.b.min.x/C);gx<=Math.floor(A.b.max.x/C);gx++)for(let gz=Math.floor(A.b.min.z/C);gz<=Math.floor(A.b.max.z/C);gz++){const k=gx+'_'+gz;(G.get(k)||G.set(k,[]).get(k)).push(i);}});
  const viz=L.map(()=>[]);const vis2=new Set();
  for(const arr of G.values())for(let x=0;x<arr.length;x++)for(let y=x+1;y<arr.length;y++){const i=arr[x],j=arr[y],k=i<j?i*n+j:j*n+i;if(vis2.has(k))continue;vis2.add(k);if(toca(L[i],L[j])){viz[i].push(j);viz[j].push(i);P[f(i)]=f(j);}}
  /* chão sob cada folha */
  L.forEach(A=>{const b=A.b,hx=(b.max.x-b.min.x)/2,hz=(b.max.z-b.min.z)/2,cx=(b.min.x+b.max.x)/2,cz=(b.min.z+b.max.z)/2;let gmax=-1e9,gmin=1e9,lmax=-1e9,lmin=1e9;
    for(const[fx,fz]of[[0,0],[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]]){const x=cx+fx*hx,z=cz+fz*hz,l=lG(x,z,zone),r=zone&&zone!=='vila'?l:(rG(x,z)??l);gmax=Math.max(gmax,r);gmin=Math.min(gmin,r);lmax=Math.max(lmax,l);lmin=Math.min(lmin,l);}
    A.gmax=gmax;A.gmin=gmin;A.lmax=lmax;A.lmin=lmin;A.vao=b.min.y-gmax;A.vaoL=b.min.y-lmax;A.solo=A.chao||A.vao<=TOL||A.vaoL<=TOL;
    A.pe=!viz[L.indexOf(A)]?true:true;});
  /* pé: nada do mesmo grupo embaixo dele */
  L.forEach((A,i)=>{A.pe=!viz[i].some(j=>L[j].b.min.y<A.b.min.y-.005);});
  const comp=new Map();L.forEach((A,i)=>{const r=f(i);(comp.get(r)||comp.set(r,[]).get(r)).push(i);});
  const voa=[],pes=[];
  for(const[r,ids]of comp){const M=ids.map(i=>L[i]);const no=M.some(A=>A.solo);const box=new T.Box3();M.forEach(A=>box.union(A.b));
    if(!no){let vao=1e9,vaoL=1e9,low=null;for(const A of M){if(A.vao<vao){vao=A.vao;low=A;}vaoL=Math.min(vaoL,A.vaoL);}
      const c=box.getCenter(new T.Vector3()),s=box.getSize(new T.Vector3());
      voa.push({x:+c.x.toFixed(2),y:+box.min.y.toFixed(2),z:+c.z.toFixed(2),vao:+vao.toFixed(3),vaoL:+vaoL.toFixed(3),n:M.length,tam:[+s.x.toFixed(2),+s.y.toFixed(2),+s.z.toFixed(2)],
        quem:nome(low.o)+(low.i>=0?'['+low.i+']':''),src:srcDe(low.o),geo:low.o.geometry.type,cor:corDe(low.o),inst:low.i>=0,tag:low.o.userData.tag||''});}
    else{/* pés no ar dentro de grupo apoiado */for(const A of M)if(A.pe&&!A.solo&&A.vao>.04&&A.vao<1.5&&A.s.y<3){const c=A.b.getCenter(new T.Vector3());pes.push({x:+c.x.toFixed(2),y:+A.b.min.y.toFixed(2),z:+c.z.toFixed(2),vao:+A.vao.toFixed(3),vaoL:+A.vaoL.toFixed(3),tam:[+A.s.x.toFixed(2),+A.s.y.toFixed(2),+A.s.z.toFixed(2)],quem:nome(A.o)+(A.i>=0?'['+A.i+']':''),src:srcDe(A.o),geo:A.o.geometry.type,cor:corDe(A.o),grp:M.length});}}}
  voa.sort((a,b)=>b.vao-a.vao);pes.sort((a,b)=>b.vao-a.vao);
  /* canto no ar: base larga apoiada num ponto só (encosta) */
  const canto=L.filter(A=>A.solo&&!A.chao&&A.pe&&Math.min(A.s.x,A.s.z)>.35&&A.s.y>.15&&A.b.min.y-A.gmin>.10).map(A=>{const c=A.b.getCenter(new T.Vector3());return{src:srcDe(A.o),x:+c.x.toFixed(2),z:+c.z.toFixed(2),ar:+(A.b.min.y-A.gmin).toFixed(3),tam:[+A.s.x.toFixed(2),+A.s.y.toFixed(2),+A.s.z.toFixed(2)],quem:nome(A.o)+(A.i>=0?'['+A.i+']':''),geo:A.o.geometry.type,cor:corDe(A.o)};}).sort((a,b)=>b.ar-a.ar);
  return{n,comp:comp.size,voa,pes,canto};}
/* ---- chão desenhado x chão lógico ---- */
function difChao(cx,cz,R,st=.37){let mx=-1e9,mn=1e9,s=0,c=0,pmx=null,pmn=null;for(let x=cx-R;x<=cx+R;x+=st)for(let z=cz-R;z<=cz+R;z+=st){const r=rG(x,z);if(r===null)continue;const d=pisoH(x,z)-r;if(d>mx){mx=d;pmx=[+x.toFixed(1),+z.toFixed(1)];}if(d<mn){mn=d;pmn=[+x.toFixed(1),+z.toFixed(1)];}s+=Math.abs(d);c++;}
  return{max:+mx.toFixed(3),onde:pmx,min:+mn.toFixed(3),ondeMin:pmn,media:+(s/c).toFixed(3),n:c};}
/* ---- pés dos vivos ---- */
const PRE=new WeakMap();
function baixos(m){if(PRE.has(m))return PRE.get(m);const p=m.geometry.attributes.position;let lo=1e9,hi=-1e9;for(let i=0;i<p.count;i++){const y=p.getY(i);lo=Math.min(lo,y);hi=Math.max(hi,y);}
  const lim=lo+(hi-lo)*.12,I=[];for(let i=0;i<p.count;i++)if(p.getY(i)<=lim)I.push(i);const step=Math.max(1,Math.floor(I.length/220));const J=I.filter((_,k)=>k%step===0);PRE.set(m,J);return J;}
function pePonto(g){/* menor ponto do corpo (pele) e o chão embaixo dele */let best=null;const v=new T.Vector3();g.updateMatrixWorld(true);
  g.traverse(o=>{if(!o.isSkinnedMesh||!vis(o))return;for(const i of baixos(o)){o.getVertexPosition(i,v);o.localToWorld(v);if(!best||v.y<best.y)best={x:v.x,y:v.y,z:v.z};}});
  if(!best){const b=new T.Box3().setFromObject(g);if(b.isEmpty())return null;best={x:(b.min.x+b.max.x)/2,y:b.min.y,z:(b.min.z+b.max.z)/2};}return best;}
window.__F={mede,difChao,pePonto,rG,lG,folhas,terr,vivos};return 'ok';})()
