/* ---------- A ÁRVORE DOS ENFORCADOS: AS PEÇAS ----------
   Sai da prévia (assets/mortos/arvore.bin): peça 0, o carvalho; 1 e 2, a corda de cada um, do galho ao tronco. Cortada, a peça some. */
if(V8.lugarM){
  const G=V8.mortos,H=Math.hypot,PES=[];
  /* o tronco segura o passo, seja de que árvore for */{const _c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone!=='vila')return;for(const t of PES){const x=pos.x-t.x,z=pos.z-t.z,d=H(x,z),m=.44+r;if(d<m&&d>.001){pos.x=t.x+x/d*m;pos.z=t.z+z/d*m;}}};}
  const planta=P=>{P.tronco=P.mundo(G.PE[0],G.PE[2]);PES.push(P.tronco);
  P.monta=(raiz,TX,partes)=>{const e=(n,a,o)=>G.material('mortos-'+n,{c:TX[a+'-c'],n:TX[a+'-n'],rel:1.1,...o}),M={viga:e('tronco','viga',{e:1.3,ganho:1.35,sat:.30,tinta:[1.0,.95,.88]}),corda:e('corda','canhamo',{e:.12,ganho:1.5,sat:.6,tinta:[1,.86,.62]})},g=new THREE.Group(),y=groundH(P.X,P.Z);P.y=y;P.amarra=[];
    for(const p of partes){const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(p.P,3));h.setAttribute('normal',new THREE.Float32BufferAttribute(Float32Array.from(p.N,v=>v/127),3));h.setAttribute('aC',new THREE.Float32BufferAttribute(p.C,4));h.setIndex(Array.from(p.I));const m=new THREE.Mesh(h,M[p.m]);m.castShadow=m.receiveShadow=true;if(p.l)P.amarra[p.l-1]=m;g.add(m);}
    g.position.set(P.X,y,P.Z);g.rotation.y=P.yaw;P.assenta=()=>{P.y=groundH(P.X,P.Z);g.position.set(P.X,P.y,P.Z);g.rotation.y=P.yaw;Object.assign(P.tronco,P.mundo(G.PE[0],G.PE[2]));};g.traverse(o=>{o.userData.keep=true;});raiz.add(g);return g;};return P;};
  planta(V8.lugarM.arvore);
  /* lugares de empréstimo, para as cópias: a árvore anda com quem pende dela */
  const solto=()=>{const P={X:1e8,Z:1e8,yaw:0,y:0};P.mundo=(x,z)=>{const s=Math.sin(P.yaw),c=Math.cos(P.yaw);return{x:P.X+x*c+z*s,z:P.Z-x*s+z*c};};P.local=(x,z)=>{const s=Math.sin(P.yaw),c=Math.cos(P.yaw);return{x:(x-P.X)*c-(z-P.Z)*s,z:(x-P.X)*s+(z-P.Z)*c};};return P;};V8.lugaresM=()=>({margem:solto(),arvore:planta(solto())});
}
