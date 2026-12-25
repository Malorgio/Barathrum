/* ---------- O ABRIGO DOS CAVALOS: TELHADO DE COLMO, MANJEDOURA, COCHO E A ARCA ----------
   As peças saem da prévia (assets/cavalo/abrigo.bin), cada uma centrada em si, e assentam aqui no chão de verdade. O lugar está em 16x. */
if(V8.abrigoCavalos){
  const P=V8.abrigoCavalos,G=V8.cavalo,PI=Math.PI;
  /* [peça, x, z, giro, quanto barra o passo], na ordem de PECAS em previas/inimigos/cavalo/abrigo.js */
  const ONDE=[[0,0,-2.7,0,0],[1,5.7,-1.6,PI/2,.75],[2,-5.8,-3.4,0,.85],[3,3.6,3.2,0,0],[4,-4.2,2.4,.25,.5]];
  for(let i=0;i<8;i++)ONDE.push([5,-8.2+i*2.1,-6.3,PI/2,.3]);for(const x of[-8.2,8.6])for(let i=0;i<4;i++)ONDE.push([5,x,-6.3+i*2.1,0,.3]);
  for(const[,x,z,,r]of ONDE)if(r){const q=P.mundo(x,z);obstacles.push({x:q.x,z:q.z,r});}
  for(const x of[-3.9,0,3.9])for(const z of[-4.4,-1.0]){const q=P.mundo(x,z);obstacles.push({x:q.x,z:q.z,r:.16});}for(let i=0;i<12;i++){const q=P.mundo(-3.7+i*.672,-4.35);obstacles.push({x:q.x,z:q.z,r:.38});}for(const x of[2.0,3.6,5.2]){const q=P.mundo(x,3.2);obstacles.push({x:q.x,z:q.z,r:.14});}
  P.monta=(raiz,TX,partes)=>{const y0=groundH(P.X,P.Z),B={},e=(n,a,o)=>G.material('abr-'+n,{c:TX[a+'-c'],n:TX[a+'-n'],rel:1.1,sat:.6,...o}),
    M={viga:e('viga','viga',{e:1.2,ganho:.62}),tabua:e('tabua','tabua',{e:.9,ganho:.62}),rocha:e('rocha','pedra',{e:1.7,ganho:.55}),pedra:e('pedra','pedra',{e:1.5,ganho:.60}),palha:e('palha','canhamo',{e:.55,ganho:.42,sat:.75,tinta:[1.05,.90,.62],rel:2,ru:[.85,1]}),ferro:e('ferro','ferro',{e:.6,ganho:.35,sat:.2}),agua:new THREE.MeshStandardMaterial({color:0x0d1210,roughness:.06,envMapIntensity:1.1})};M.palha.side=THREE.DoubleSide;
    for(const[k,x,z,g]of ONDE)for(const p of partes)if(p.l===k){const q=P.mundo(x,z),y=groundH(q.x,q.z)-y0-.02,s=Math.sin(g),c=Math.cos(g),b=B[p.m]||(B[p.m]={P:[],N:[],C:[],I:[]}),i0=b.P.length/3,a=p.P,n=p.N;
      for(let i=0;i<a.length;i+=3){b.P.push(x+a[i]*c+a[i+2]*s,y+a[i+1],z-a[i]*s+a[i+2]*c);b.N.push((n[i]*c+n[i+2]*s)/127,n[i+1]/127,(-n[i]*s+n[i+2]*c)/127);}for(const v of p.C)b.C.push(v);for(const v of p.I)b.I.push(v+i0);}
    const g=new THREE.Group();for(const n in B){const b=B[n],h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(b.P,3));h.setAttribute('normal',new THREE.Float32BufferAttribute(b.N,3));h.setAttribute('aC',new THREE.Float32BufferAttribute(b.C,4));h.setAttribute('aE',new THREE.Float32BufferAttribute(new Float32Array(b.P.length/3*4),4));h.setIndex(b.I);if(!M[n])throw Error('abrigo sem material '+n);const m=new THREE.Mesh(h,M[n]);m.castShadow=n!=='agua';m.receiveShadow=true;m.userData.keep=true;g.add(m);}
    g.position.set(P.X,y0,P.Z);g.rotation.y=P.yaw;g.userData.keep=true;raiz.add(g);return g;};
}
