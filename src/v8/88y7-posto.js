/* ---------- O POSTO DA ESTRADA: CANCELA, GUARITA, MARCO E FOGO ----------
   As peças saem da prévia (assets/guardas/posto.bin), cada uma centrada em si, e assentam aqui no chão de verdade. O lugar está em 16q. */
{
  const P=V8.posto,G=V8.guarda;
  /* na ordem de PECAS, em previas/inimigos/destacamento/posto.js: x, z, giro; r = quanto barra o passo */
  const ONDE=[[-2.95,-2.9,0,.35],[3.05,-3.0,0,.3],[-4.95,-3.7,.42,1.05],[3.75,-1.5,-.35,.3],[-3.35,-.95,0,.55],[-4.35,-.55,0,.25],[-5.5,-1.9,0,.5]];
  for(const[x,z,,r]of ONDE){const q=P.mundo(x,z);obstacles.push({x:q.x,z:q.z,r});}
  P.monta=(raiz,TX,partes)=>{const y0=groundH(P.X,P.Z),B={},e=(n,a,o)=>G.material('pos-'+n,{c:TX[a+'-c'],n:TX[a+'-n'],rel:1.1,sat:.6,...o}),
    M={viga:e('viga','viga',{e:1.7,ganho:.42}),pedra:e('pedra','pedra',{e:1.7,ganho:.62}),rocha:e('rocha','pedra',{e:1.7,ganho:.55}),ferro:e('ferro','ferro',{e:.5,ganho:.30})};
    for(const p of partes){const[x,z,g]=ONDE[p.l],q=P.mundo(x,z),y=groundH(q.x,q.z)-y0-.03,s=Math.sin(g),c=Math.cos(g),b=B[p.m]||(B[p.m]={P:[],N:[],C:[],I:[]}),i0=b.P.length/3;
      for(let i=0;i<p.P.length;i+=3){const a=p.P,n=p.N;b.P.push(x+a[i]*c+a[i+2]*s,y+a[i+1],z-a[i]*s+a[i+2]*c);b.N.push((n[i]*c+n[i+2]*s)/127,n[i+1]/127,(-n[i]*s+n[i+2]*c)/127);}for(const v of p.C)b.C.push(v);for(const i of p.I)b.I.push(i+i0);}
    const g=new THREE.Group();for(const n in B){const b=B[n],h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(b.P,3));h.setAttribute('normal',new THREE.Float32BufferAttribute(b.N,3));h.setAttribute('aC',new THREE.Float32BufferAttribute(b.C,4));h.setAttribute('aE',new THREE.Float32BufferAttribute(new Float32Array(b.P.length/3*4),4));h.setIndex(b.I);const m=new THREE.Mesh(h,M[n]);m.castShadow=m.receiveShadow=true;m.userData.keep=true;g.add(m);}
    g.position.set(P.X,y0,P.Z);g.rotation.y=P.yaw;g.userData.keep=true;raiz.add(g);return g;};
}
