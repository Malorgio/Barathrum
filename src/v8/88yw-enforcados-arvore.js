/* ---------- A ÁRVORE DOS ENFORCADOS: AS PEÇAS ----------
   Sai da prévia (assets/mortos/arvore.bin): peça 0, o carvalho; 1 e 2, a corda de cada um, do galho ao tronco. Cortada, a peça some. */
if(V8.lugarM){
  const G=V8.mortos,P=V8.lugarM.arvore,H=Math.hypot;
  /* o tronco segura o passo */{const t=P.mundo(G.PE[0],G.PE[2]),_c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone!=='vila')return;const x=pos.x-t.x,z=pos.z-t.z,d=H(x,z),m=.44+r;if(d<m&&d>.001){pos.x=t.x+x/d*m;pos.z=t.z+z/d*m;}};P.tronco=t;}
  P.monta=(raiz,TX,partes)=>{const e=(n,a,o)=>G.material('mortos-'+n,{c:TX[a+'-c'],n:TX[a+'-n'],rel:1.1,...o}),M={viga:e('tronco','viga',{e:1.3,ganho:1.35,sat:.30,tinta:[1.0,.95,.88]}),corda:e('corda','canhamo',{e:.12,ganho:1.5,sat:.6,tinta:[1,.86,.62]})},g=new THREE.Group(),y=groundH(P.X,P.Z);P.y=y;P.amarra=[];
    for(const p of partes){const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(p.P,3));h.setAttribute('normal',new THREE.Float32BufferAttribute(Float32Array.from(p.N,v=>v/127),3));h.setAttribute('aC',new THREE.Float32BufferAttribute(p.C,4));h.setIndex(Array.from(p.I));const m=new THREE.Mesh(h,M[p.m]);m.castShadow=m.receiveShadow=true;if(p.l)P.amarra[p.l-1]=m;g.add(m);}
    g.position.set(P.X,y,P.Z);g.rotation.y=P.yaw;g.traverse(o=>{o.userData.keep=true;});raiz.add(g);return g;};
}
