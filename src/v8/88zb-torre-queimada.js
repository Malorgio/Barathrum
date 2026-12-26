/* ---------- A TORRE QUEIMADA: AS PEÇAS ----------
   Saem da prévia (assets/carmesim/ruina.bin): l=0 a torre, l=1 a 4 os panos de muro caídos. Eles seguram o fogo; o peso do dragão os desfaz. */
if(V8.torreQ){
  const P=V8.torreQ,G=V8.carmesim,{clamp}=V8.gundar,H=Math.hypot,PI=Math.PI;
  /* [peça, x, z, giro] no referencial do lugar */
  const PANOS=[[1,-13,8,.5],[2,14,5,-.6],[3,-6,20,.15],[4,10,20,-.3],[1,-20,-6,1.2],[3,20,-9,-1.1]];
  P.muro=[];for(let i=0;i<30;i++){if(i===14||i===15)continue;const a=PI*1.02+i/30*PI*1.05,q=P.mundo(Math.cos(a)*9.5,P.TZ-6+Math.sin(a)*9.025);P.muro.push({x:q.x,z:q.z,r:.78,h:clamp(6.4*Math.sin((i+2)/33*PI)+1.7*Math.sin(i*2.3)+.8,.7,8.4)});}
  P.panos=PANOS.map(([k,x,z,g])=>{const q=P.mundo(x,z),gm=P.yaw+g,o={k,x:q.x,z:q.z,g:gm,vivo:1,ob:[]};for(const a of[-1.7,-.6,.6,1.7])o.ob.push({x:q.x+a*Math.cos(gm),z:q.z-a*Math.sin(gm),r:.72,h:2.1});return o;});
  P.cobre=()=>[...P.muro,...P.panos.filter(o=>o.vivo).flatMap(o=>o.ob)];
  {const _c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone!=='vila'||H(pos.x-P.X,pos.z-P.Z)>48)return;const bate=o=>{const dx=pos.x-o.x,dz=pos.z-o.z,d=H(dx,dz),m=o.r+r;if(d<m&&d>.001){pos.x=o.x+dx/d*m;pos.z=o.z+dz/d*m;}};for(const o of P.muro)bate(o);for(const p of P.panos)if(p.vivo)for(const o of p.ob)bate(o);};}
  P.monta=(raiz,TX,partes)=>{const e=(n,a,o)=>G.material('torreq-'+n,{c:TX[a+'-c'],n:TX[a+'-n'],...o}),
      /* a prévia usa outras texturas: aqui, as que o jogo já carrega, puxadas para o carvão */M={pedra:e('pedra','pedra',{e:1.3,ganho:.40,sat:.25,rel:1.3}),rocha:e('rocha','pedra',{e:2.2,ganho:.38,sat:.3,rel:1.4}),viga:e('viga','viga',{e:.9,ganho:.20,sat:.3,rel:1.4})},geo={},g=new THREE.Group();
    for(const p of partes){const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.BufferAttribute(p.P,3));h.setAttribute('normal',new THREE.BufferAttribute(p.N,3,true));h.setAttribute('aC',new THREE.BufferAttribute(p.C,4));h.setAttribute('aE',new THREE.BufferAttribute(new Float32Array(p.P.length/3*4),4));h.setIndex(new THREE.BufferAttribute(p.I,1));(geo[p.l]=geo[p.l]||[]).push([h,M[p.m]]);}
    const poe=(k,x,z,a)=>{const o=new THREE.Group();for(const[h,m]of geo[k]){const q=new THREE.Mesh(h,m);q.castShadow=q.receiveShadow=true;o.add(q);}o.position.set(x,groundH(x,z)-.04,z);o.rotation.y=a;g.add(o);return o;};
    const t=P.mundo(0,P.TZ);poe(0,t.x,t.z,P.yaw);for(const o of P.panos)o.obj=poe(o.k,o.x,o.z,o.g);g.traverse(o=>{o.userData.keep=true;});raiz.add(g);return g;};
  /* o peso cai em cima: vira entulho baixo */
  P.quebra=o=>{if(!o.vivo)return;o.vivo=0;if(o.obj){o.obj.scale.set(1.12,.16,1.5);}for(let i=0;i<3;i++)spawnBurst(o.x+(i-1)*1.2,groundH(o.x,o.z)+.8,o.z,0x6a645c,10);V8.som('queda',o.x,o.z,{v:1,rate:.6,ref:10});V8.som('rola',o.x,o.z,{v:.8,rate:.8,ref:8});};
  P.refaz=()=>{for(const o of P.panos){o.vivo=1;if(o.obj)o.obj.scale.set(1,1,1);}};
}
