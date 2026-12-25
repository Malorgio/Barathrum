/* ---------- O CEMITÉRIO DE ESTRADA: MARCOS, COVAS E A CAIXA ----------
   As peças saem da prévia (assets/esqueletos/cemiterio.bin), cada uma centrada em si, e assentam aqui no chão de verdade. O lugar está em 16y. */
if(V8.cemiterio){
  const P=V8.cemiterio,G=V8.esqueleto,CAIXA=11;
  /* quanto cada peça barra o passo, na ordem de PECAS em previas/inimigos/esqueletos/cemiterio.js; cova se atravessa */
  const R=[.30,.28,.32,.26,.30,.16,.16,.16,0,0,.42,.14];
  G.PECAS.forEach(([x,z],k)=>{if(R[k]){const q=P.mundo(x,z);obstacles.push({x:q.x,z:q.z,r:R[k]});}});
  P.monta=(raiz,TX,partes)=>{const y0=groundH(P.X,P.Z),B={},e=(n,a,o)=>G.material('cem-'+n,{c:TX[a+'-c'],n:TX[a+'-n'],rel:1.1,sat:.6,...o}),
    M={viga:e('viga','viga',{e:1.7,ganho:.42}),rocha:e('rocha','pedra',{e:1.7,ganho:.50}),pedra:e('pedra','pedra',{e:.9,ganho:.62,rel:1.4}),terra:e('terra','pedra',{e:.42,ganho:.23,rel:1.8,tinta:[.80,.62,.46],sat:1})},g=new THREE.Group(),E=new THREE.Euler(),Q=new THREE.Matrix4(),v=new THREE.Vector3();
    G.PECAS.forEach(([x,z,rx,ry,rz],k)=>{const w=P.mundo(x,z),y=groundH(w.x,w.z)-y0-(k===CAIXA?0:.02);Q.makeRotationFromEuler(E.set(rx,ry,rz));
      for(const p of partes)if(p.l===k){const n=k===CAIXA?'caixa':p.m,b=B[n]||(B[n]={m:p.m,P:[],N:[],C:[],I:[]}),i0=b.P.length/3;for(let i=0;i<p.P.length;i+=3){v.set(p.P[i],p.P[i+1],p.P[i+2]).applyMatrix4(Q);b.P.push(x+v.x,y+v.y,z+v.z);v.set(p.N[i],p.N[i+1],p.N[i+2]).divideScalar(127).applyMatrix4(Q);b.N.push(v.x,v.y,v.z);}for(const q of p.C)b.C.push(q);for(const q of p.I)b.I.push(q+i0);}});
    for(const n in B){const b=B[n],h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(b.P,3));h.setAttribute('normal',new THREE.Float32BufferAttribute(b.N,3));h.setAttribute('aC',new THREE.Float32BufferAttribute(b.C,4));h.setAttribute('aE',new THREE.Float32BufferAttribute(new Float32Array(b.P.length/3*4),4));h.setIndex(b.I);const m=new THREE.Mesh(h,M[b.m]);m.castShadow=m.receiveShadow=true;m.userData.keep=true;if(n==='caixa')P.caixa=m;g.add(m);}
    g.position.set(P.X,y0,P.Z);g.rotation.y=P.yaw;g.userData.keep=true;raiz.add(g);return g;};
}
