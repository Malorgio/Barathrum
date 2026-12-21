/* ---------- V8.3 — LOTES ----------
   O mundo tem ~8 mil malhas estáticas com ~1400 materiais: cada uma era uma
   chamada de desenho. Aqui elas são fundidas por célula de 40 m e textura, com
   cor, rugosidade e metal gravados por vértice. O original sai da árvore de
   desenho mas continua vivo: se o jogo o mover, esconder ou remover, o trecho
   dele some do lote e ele volta a ser desenhado sozinho. */
{
  const CELL=40,rec=new Map(),chunks=[],canon=new Map(),imgMean=new WeakMap();
  const nzU={value:V8.noiseTex},wetU={value:0};
  function canonMat(m){
    const src=x=>x?x.source.uuid:'-';
    const key=src(m.map)+src(m.normalMap)+src(m.roughnessMap)+(m.side===THREE.FrontSide?'f':'d');
    if(canon.has(key))return canon.get(key);
    const cl=x=>{if(!x)return null;const c=x.clone();c.wrapS=c.wrapT=THREE.RepeatWrapping;c.repeat.set(1,1);c.offset.set(0,0);c.rotation=0;
      c.anisotropy=4;c.needsUpdate=true;return c;};
    const n=new THREE.MeshStandardMaterial({map:cl(m.map),normalMap:cl(m.normalMap),roughnessMap:cl(m.roughnessMap),vertexColors:true,
      side:m.side===THREE.FrontSide?THREE.FrontSide:THREE.DoubleSide,roughness:1,metalness:1,envMapIntensity:0.8});
    if(m.normalScale)n.normalScale.copy(m.normalScale);n.userData.v8a=true;n.userData.key=key;
    n.onBeforeCompile=sh=>{sh.uniforms.nz=nzU;sh.uniforms.rk={value:V8.TX.rockD};sh.uniforms.uWet=wetU;
      sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aRM;varying vec2 vRM;varying vec3 vWP;varying float vUpN;varying vec3 vWN;')
        .replace('#include <begin_vertex>','#include <begin_vertex>\nvRM=aRM;vWP=position;vUpN=normal.y;vWN=normal;');
      sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vRM;varying vec3 vWP;varying float vUpN;uniform sampler2D nz,rk;uniform float uWet;varying vec3 vWN;')
        .replace('#include <color_fragment>',`diffuseColor.rgb*=vColor.rgb*vColor.rgb*4.0;
          #ifndef USE_MAP
          {vec3 an=abs(vWN);vec2 ru=an.y>an.x&&an.y>an.z?vWP.xz:an.x>an.z?vWP.zy:vWP.xy;float rl=dot(texture2D(rk,ru*0.23).rgb,vec3(0.333));diffuseColor.rgb*=mix(0.42+rl*2.3,1.0,vRM.y);}
          #endif
          {float g1=texture2D(nz,vec2(vWP.x+vWP.z*0.7,vWP.y*0.8+vWP.z*0.3)*0.061).r,g2=texture2D(nz,vec2(vWP.x-vWP.z,vWP.y*0.35)*0.31).r;
          diffuseColor.rgb*=(0.66+0.50*g1)*(0.82+0.30*g2);diffuseColor.rgb*=mix(1.0,0.64,uWet*(0.5+0.5*max(vUpN,0.0)));}`)
        .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor*=vRM.x;roughnessFactor*=mix(1.0,0.45,uWet*(0.4+0.6*max(vUpN,0.0)));')
        .replace('#include <metalnessmap_fragment>','float metalnessFactor=vRM.y;');};
    n.customProgramCacheKey=()=>'v8lote2';
    canon.set(key,n);return n;}
  const _m3=new THREE.Matrix3(),_v=new THREE.Vector3(),_sph=new THREE.Sphere(),_n=new THREE.Vector3();
  const flatCache=new WeakMap();
  function flatOf(g){let f=flatCache.get(g);if(!f){f=g.index?g.toNonIndexed():g.clone();f.computeVertexNormals();flatCache.set(g,f);}return f;}
  const snap=o=>[o.position.x,o.position.y,o.position.z,o.quaternion.x,o.quaternion.y,o.quaternion.z,o.quaternion.w,o.scale.x,o.scale.y];
  const same=(o,s)=>{const p=o.position,q=o.quaternion;return Math.abs(p.x-s[0])+Math.abs(p.y-s[1])+Math.abs(p.z-s[2])<1e-4&&
    Math.abs(q.x-s[3])+Math.abs(q.y-s[4])+Math.abs(q.z-s[5])+Math.abs(q.w-s[6])<1e-4&&Math.abs(o.scale.x-s[7])+Math.abs(o.scale.y-s[8])<1e-4;};
  const nodes=new Map(); // nó (malha ou grupo) → {s, lista de malhas}
  let watch=[],wi=0,built=false;
  V8.buildBatch=function(){
    const dyn=new Set(),mark=r=>{if(r)(r.isObject3D?r:r.g||(r.k&&r.k.g)||{traverse(){}}).traverse(o=>dyn.add(o));};
    mark(P.g);for(const v of villagers)mark(v.g);for(const r of residents)mark(r);for(const e of enemies)mark(e.k.g);
    if(merchant.npc)mark(merchant.npc);for(const a of lifeAnimals)mark(a);for(const a of lifeKids)mark(a);
    for(const it of interactables)if(it.mesh)mark(it.mesh);for(const l of lootDrops)if(l.mesh||l.m)mark(l.mesh||l.m);
    for(const k of V8.bodies||[])mark(k.g);mark(camera);mark(skyGroup);mark(celestialGroup);
    scene.updateMatrixWorld(true);
    const list=[];
    (function walk(o){if(!o.visible||dyn.has(o)||o.userData.keep||o.userData.v8off)return;
      if(o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&!Array.isArray(o.material)&&o.geometry.attributes.position){
        const m=o.material,std=m.isMeshStandardMaterial,bas=m.isMeshBasicMaterial&&m.fog!==false;
        if((std||bas)&&!m.transparent&&!m.alphaTest&&!m.onBeforeCompile.v8&&m.blending===THREE.NormalBlending){
          if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();
          _sph.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);
          if(_sph.radius<60&&isFinite(_sph.radius))list.push({o,m,x:_sph.center.x,z:_sph.center.z,r:_sph.radius,std});}}
      for(const c of o.children)walk(c);})(scene);
    const groups=new Map();
    for(const e of list){const glow=e.std&&(V8.lum(e.m.emissive)*e.m.emissiveIntensity>0.002||e.m.emissiveMap);
      e.mat=!e.std||glow?e.m:canonMat(e.m);e.bake=e.mat!==e.m;
      const cls=e.r<0.5?0:e.r<2.6?1:2,sh=e.o.castShadow&&e.r>0.3?1:0;
      const k=[Math.floor(e.x/CELL),Math.floor(e.z/CELL),cls,sh,e.mat.uuid].join();
      let g=groups.get(k);if(!g)groups.set(k,g={mat:e.mat,bake:e.bake,cls,sh,l:[]});g.l.push(e);}
    for(const g of groups.values()){
      if(g.l.length===1&&!g.bake)continue; // sozinho e brilhante: nada a ganhar
      let nv=0,ni=0;for(const e of g.l){e.g=g.bake&&e.m.flatShading?flatOf(e.o.geometry):e.o.geometry;nv+=e.g.attributes.position.count;ni+=e.g.index?e.g.index.count:e.g.attributes.position.count;}
      const P3=new Float32Array(nv*3),N3=new Int8Array(nv*4),U2=new Float32Array(nv*2),C3=g.bake?new Uint8Array(nv*4):null,RM=g.bake?new Uint8Array(nv*2):null;
      const I=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let b=0,q=0;
      const mesh=new THREE.Mesh(new THREE.BufferGeometry(),g.mat);
      for(const e of g.l){const a=e.g.attributes,mw=e.o.matrixWorld,n=a.position.count;_m3.getNormalMatrix(mw);
        const t=e.m.map;if(t)t.updateMatrix();const te=t?t.matrix.elements:null;
        for(let i=0;i<n;i++){_v.fromBufferAttribute(a.position,i).applyMatrix4(mw);P3[(b+i)*3]=_v.x;P3[(b+i)*3+1]=_v.y;P3[(b+i)*3+2]=_v.z;
          if(a.normal){_n.fromBufferAttribute(a.normal,i).applyMatrix3(_m3).normalize();N3[(b+i)*4]=_n.x*127;N3[(b+i)*4+1]=_n.y*127;N3[(b+i)*4+2]=_n.z*127;}
          if(a.uv){const u=a.uv.getX(i),v=a.uv.getY(i);U2[(b+i)*2]=te&&g.bake?te[0]*u+te[3]*v+te[6]:u;U2[(b+i)*2+1]=te&&g.bake?te[1]*u+te[4]*v+te[7]:v;}
          if(C3){const c=e.m.color,vc=e.m.vertexColors&&a.color;const enc=x=>Math.round(Math.sqrt(V8.clamp(x/4,0,1))*255);
            C3[(b+i)*4]=enc(c.r*(vc?a.color.getX(i):1));C3[(b+i)*4+1]=enc(c.g*(vc?a.color.getY(i):1));C3[(b+i)*4+2]=enc(c.b*(vc?a.color.getZ(i):1));C3[(b+i)*4+3]=255;
            RM[(b+i)*2]=V8.clamp(e.m.roughness,0,1)*255;RM[(b+i)*2+1]=V8.clamp(e.m.metalness,0,1)*255;}}
        const flip=mw.determinant()<0,ix=e.g.index,c=ix?ix.count:n;
        for(let i=0;i<c;i+=3){const A=ix?ix.getX(i):i,B=ix?ix.getX(i+1):i+1,D=ix?ix.getX(i+2):i+2;I[q+i]=b+A;I[q+i+1]=b+(flip?D:B);I[q+i+2]=b+(flip?B:D);}
        rec.set(e.o,{mesh,a:q,n:c});b+=n;q+=c;}
      const G=mesh.geometry;G.setAttribute('position',new THREE.BufferAttribute(P3,3));G.setAttribute('normal',new THREE.BufferAttribute(N3,4,true));
      G.setAttribute('uv',new THREE.BufferAttribute(U2,2));if(C3){G.setAttribute('color',new THREE.BufferAttribute(C3,4,true));G.setAttribute('aRM',new THREE.BufferAttribute(RM,2,true));}
      G.setIndex(new THREE.BufferAttribute(I,1));G.computeBoundingSphere();
      mesh.castShadow=!!g.sh;mesh.receiveShadow=true;mesh.matrixAutoUpdate=false;mesh.userData.keep=true;mesh.userData.tag='lote';
      scene.add(mesh);const s=G.boundingSphere;chunks.push({mesh,x:s.center.x,z:s.center.z,r:s.radius,cls:g.cls});}
    /* vigia: malha + grupos acima dela */
    for(const o of rec.keys()){for(let p=o;p&&p!==scene;p=p.parent){let n=nodes.get(p);if(!n)nodes.set(p,n={o:p,s:snap(p),l:[]});n.l.push(o);}}
    watch=[...nodes.values()];
    const par=new Set();for(const o of rec.keys())par.add(o.parent);
    for(const p of par)p.children=p.children.filter(c=>!rec.has(c));
    (function prune(o){for(const c of o.children)prune(c);if(o!==scene)return;
      o.children=o.children.filter(c=>!(c.type==='Group'&&nodes.has(c)&&!hasLeaf(c)));})(scene);
    built=true;V8.batch={lotes:chunks.length,malhas:rec.size,canon:canon.size,fora:0};};
  function hasLeaf(o){return o.children.some(c=>c.type!=='Group'||hasLeaf(c));}
  function evict(o,back){const r=rec.get(o);if(!r)return;rec.delete(o);V8.batch.fora++;
    const ix=r.mesh.geometry.index;ix.array.fill(0,r.a,r.a+r.n);ix.needsUpdate=true;
    if(back)for(let c=o,p=o.parent;p;c=p,p=p.parent){if(!p.children.includes(c))p.children.push(c);if(p===scene)break;}}
  const evictNode=(n,back)=>{for(const o of n.l)evict(o,back);n.l.length=0;n.dead=true;};
  const _rm=THREE.Object3D.prototype.remove;
  THREE.Object3D.prototype.remove=function(...a){if(built)for(const o of a){const n=o&&nodes.get(o);if(n){evictNode(n,false);nodes.delete(o);}
      if(o&&o.parent===this&&!this.children.includes(o))o.parent=null;}return _rm.apply(this,a);};
  function check(n){if(n.dead||!n.l.length)return;if(!n.o.visible||!same(n.o,n.s))evictNode(n,true);}
  /* o recorte antigo mexia em visible de cada malha e de cada luz */
  updateCulling=function(dt){};
  let ct=0;const far=[46,118,330];
  /* as casas que abrem (88, 88e, 88f) dizem se quem joga está lá dentro, longe das paredes */
  V8.dentroDeCasa=()=>{const p=player.pos;if(V8.dentro)return true;for(const L of[V8.vilaDentro,V8.salmoura&&V8.salmoura.casasDentro])if(L)for(const q of L)if(q.vis!==false&&q.dentro(p.x,p.z,-.7))return true;return false;};
  V8.tickBatch=function(dt){
    if(!built){if(V8.ready&&V8.sweep())V8.buildBatch();return;}
    wetU.value=V8.wet;
    const k=Math.min(watch.length,160);for(let i=0;i<k;i++){if(wi>=watch.length)wi=0;check(watch[wi++]);}
    ct-=dt;if(ct>0)return;ct=0.25;
    const px=player.pos.x,pz=player.pos.z,zoneFar=player.zone!=='vila';
    for(const c of chunks){const v=Math.hypot(c.x-px,c.z-pz)-c.r<(zoneFar?Math.min(far[c.cls],70):far[c.cls]);if(c.mesh.visible!==v)c.mesh.visible=v;}
  };
}
