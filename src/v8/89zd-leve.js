/* ============================================================================
   LEVE: o mesmo quadro com menos trabalho. Nada aqui muda a imagem.
   1. As malhas fundidas (30-lotes) têm o tamanho da vila: sem corte, tudo era desenhado mesmo atrás da câmera.
      Cada malha grande vira pedaços que repartem os mesmos vértices, e a câmera e a sombra só desenham os que alcançam.
   2. A cada quadro o three recalculava a matriz de uns 8 mil objetos, quase todos parados. Agora só a de quem mudou.
   ============================================================================ */
{
  /* conferir o registro de cada programa de luz obriga o jogo a parar até a placa acabar de montá-lo (1 s em 22 programas ao chegar no gelo). ?shader liga de novo */
  renderer.debug.checkShaderErrors=/[?&]shader/.test(location.search);
  /* ---- 1. pedaços ---- */
  const MIN=12000,ALVO=9000,LADO=14;
  const reparte=o=>{const g=o.geometry,P=g.attributes.position,I=g.index.array,n=I.length/3,cx=new Float32Array(n),cz=new Float32Array(n),ord=new Uint32Array(n);
    for(let t=0;t<n;t++){const a=I[t*3],b=I[t*3+1],c=I[t*3+2];cx[t]=(P.getX(a)+P.getX(b)+P.getX(c))/3;cz[t]=(P.getZ(a)+P.getZ(b)+P.getZ(c))/3;ord[t]=t;}
    const F=[],corta=(i,f)=>{let x0=1/0,x1=-1/0,z0=1/0,z1=-1/0;for(let k=i;k<f;k++){const t=ord[k];if(cx[t]<x0)x0=cx[t];if(cx[t]>x1)x1=cx[t];if(cz[t]<z0)z0=cz[t];if(cz[t]>z1)z1=cz[t];}
      const dx=x1-x0,dz=z1-z0;if(f-i<=ALVO||Math.max(dx,dz)<LADO){F.push([i,f]);return;}
      const e=dx>dz?cx:cz,m=dx>dz?(x0+x1)/2:(z0+z1)/2;let a=i,b=f-1;while(a<=b){if(e[ord[a]]<m)a++;else{const q=ord[a];ord[a]=ord[b];ord[b]=q;b--;}}
      if(a===i||a===f){F.push([i,f]);return;}corta(i,a);corta(a,f);};corta(0,n);
    if(F.length<2)return 0;
    /* a ordem dos triângulos muda, os vértices não: todos os pedaços usam o mesmo índice */
    const N=new I.constructor(I.length);for(let k=0;k<n;k++){const t=ord[k]*3;N[k*3]=I[t];N[k*3+1]=I[t+1];N[k*3+2]=I[t+2];}I.set(N);g.index.needsUpdate=true;
    const v=new THREE.Vector3(),de=k=>({configurable:true,get:()=>o[k],set:x=>{o[k]=x;}});
    for(const[i,f]of F){const q=new THREE.BufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.setIndex(g.index);q.setDrawRange(i*3,(f-i)*3);
      const bx=new THREE.Box3();for(let k=i*3;k<f*3;k++)bx.expandByPoint(v.fromBufferAttribute(P,I[k]));q.boundingBox=bx;q.boundingSphere=bx.getBoundingSphere(new THREE.Sphere());q.boundingSphere.radius+=1;
      const m=new THREE.Mesh(q,o.material);for(const k of['material','castShadow','receiveShadow','renderOrder','customDepthMaterial','customDistanceMaterial'])Object.defineProperty(m,k,de(k));
      m.matrixAutoUpdate=false;m.userData.keep=true;m.userData.tag='pedaco';m.raycast=()=>{};o.add(m);}
    o.layers.mask=0;o.updateWorldMatrix(true,true);return F.length;};
  V8.reparte=()=>{const t=performance.now(),L=[];scene.traverse(o=>{const g=o.geometry,m=o.material;if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||!g||!g.index||!o.frustumCulled||o.layers.mask!==1||Array.isArray(m)||m.type!=='MeshStandardMaterial'||m.transparent)return;
      if(o.userData.tag==='pedaco'||g.groups.length||g.drawRange.count!==1/0||g.morphAttributes.position||!g.attributes.position.array||g.index.count/3<MIN)return;L.push(o);});
    let p=0;const feitas=new Set();for(const o of L){if(feitas.has(o.geometry))continue;feitas.add(o.geometry);p+=reparte(o);}V8.pedacos=[L.length,p,performance.now()-t|0];};
  if(!/[?&]inteiro/.test(location.search))__carga.fim.unshift(V8.reparte);

  /* ---- 2. matriz só de quem mudou ---- */
  if(!/[?&]inteiro/.test(location.search)){const O=THREE.Object3D.prototype;
    O.updateMatrixWorld=function(force){
      if(this.matrixAutoUpdate){const p=this.position,q=this.quaternion,s=this.scale;let u=this._u;
        if(!u||u[0]!==p.x||u[1]!==p.y||u[2]!==p.z||u[3]!==q.x||u[4]!==q.y||u[5]!==q.z||u[6]!==q.w||u[7]!==s.x||u[8]!==s.y||u[9]!==s.z||this._up!==this.parent){
          if(!u)u=this._u=new Float64Array(10);u[0]=p.x;u[1]=p.y;u[2]=p.z;u[3]=q.x;u[4]=q.y;u[5]=q.z;u[6]=q.w;u[7]=s.x;u[8]=s.y;u[9]=s.z;this._up=this.parent;this.updateMatrix();}}
      if(this.matrixWorldNeedsUpdate||force){if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=false;force=true;}
      const c=this.children;for(let i=0,l=c.length;i<l;i++){const f=c[i];
        /* jogando, o que está escondido não refaz a conta: guarda só que o pai andou, e acerta tudo no quadro em que voltar a aparecer */
        if(f.visible===false&&V8.pulaEscondido&&!f.isCamera){if(force===true)f.matrixWorldNeedsUpdate=true;continue;}
        if(f.matrixWorldAutoUpdate===true||force===true)f.updateMatrixWorld(force);}
    };
    /* lookAt recalcula a matriz por este outro caminho; sem esquecer o que se guardou, objeto que volta à mesma pose (a câmera parada) ficava com a rotação do meio do quadro */
    if(!/[?&]escondidos/.test(location.search)){const pas=document.getElementById('pas'),_t=V8.tickWorld;/* só com o jogo aberto: atrás da carga há quem meça peça escondida */V8.tickWorld=function(dt){_t(dt);V8.pulaEscondido=V8.escOff?false:!V8.tapado&&!V8.montaChao&&!(pas&&pas.classList.contains('on'));};}
    const _w=O.updateWorldMatrix;O.updateWorldMatrix=function(a,b){if(this._u)this._u[0]=NaN;_w.call(this,a,b);};}
}
