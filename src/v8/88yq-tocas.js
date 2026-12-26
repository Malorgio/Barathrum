/* ---------- A CARNIÇA E A CASA QUEIMADA: AS PEÇAS ----------
   Saem da prévia (assets/caes/ruina.bin), cada uma centrada em si, e assentam aqui no chão de verdade. Os lugares estão em 16z. */
if(V8.tocas){
  const G=V8.caes;
  for(const n in V8.tocas){const P=V8.tocas[n];for(const[k,x,z,g,r]of G.ONDE[n]){if(r){const q=P.mundo(x,z);obstacles.push({x:q.x,z:q.z,r});}
      /* parede: três apoios ao longo dela */if(k<2)for(const a of k?[-.62,0,.62]:[-.85,0,.85]){const q=P.mundo(x+a*Math.cos(g),z-a*Math.sin(g));obstacles.push({x:q.x,z:q.z,r:.40});}}}
  let M=null;V8.tocas.monta=(n,raiz,TX,partes)=>{const P=V8.tocas[n],y0=groundH(P.X,P.Z),B={},e=(q,a,o)=>G.material('toca-'+q,{c:TX[a+'-c'],n:TX[a+'-n'],rel:1.1,sat:.5,...o});
    M=M||{viga:e('viga','viga',{e:1.5,ganho:.42}),rocha:e('rocha','pedra',{e:1.7,ganho:.50}),pedra:e('pedra','pedra',{e:1.1,ganho:.60,rel:1.4}),osso:e('osso','viga',{e:2.4,ganho:1.15,sat:.25,rel:.6,tinta:[1.0,.92,.74]})};
    for(const[k,x,z,g]of G.ONDE[n]){const w=P.mundo(x,z),y=groundH(w.x,w.z)-y0-.03,s=Math.sin(g),c=Math.cos(g);for(const p of partes)if(p.l===k){const m=k===G.OSSO?'osso':p.m,b=B[m]||(B[m]={P:[],N:[],C:[],I:[]}),i0=b.P.length/3,a=p.P,v=p.N;for(let i=0;i<a.length;i+=3){b.P.push(x+a[i]*c+a[i+2]*s,y+a[i+1],z-a[i]*s+a[i+2]*c);b.N.push((v[i]*c+v[i+2]*s)/127,v[i+1]/127,(-v[i]*s+v[i+2]*c)/127);}for(const q of p.C)b.C.push(q);for(const q of p.I)b.I.push(q+i0);}}
    const g=new THREE.Group();for(const m in B){const b=B[m],h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(b.P,3));h.setAttribute('normal',new THREE.Float32BufferAttribute(b.N,3));h.setAttribute('aC',new THREE.Float32BufferAttribute(b.C,4));h.setIndex(b.I);const q=new THREE.Mesh(h,M[m]);q.castShadow=q.receiveShadow=true;g.add(q);}
    if(n==='fogo'){/* a água da tina */const a=P.agua=new THREE.Mesh(new THREE.CircleGeometry(.445,20),new THREE.MeshStandardMaterial({color:0x0c1210,roughness:.06,metalness:0,envMapIntensity:1.3}));a.rotation.x=-Math.PI/2;const w=P.tina;a.position.set(5.2,groundH(w.x,w.z)-y0+.58,3.0);g.add(a);}
    g.position.set(P.X,y0,P.Z);g.rotation.y=P.yaw;g.traverse(o=>{o.userData.keep=true;});raiz.add(g);return g;};
}
