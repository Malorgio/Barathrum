/* ---------- A PEDREIRA: AS PEÇAS ----------
   Saem da prévia (assets/ogro/pecas.bin): 0 o esteio que ficou, 1 o buraco e as tábuas, 2 a 4 blocos cortados, 5 e 6 a bancada, 7 o carro de mão, 8 lascas.
   Tudo é parado: junta num desenho só por material. */
if(V8.pedreira&&V8.ogro){
  const P=V8.pedreira,G=V8.ogro,H=Math.hypot;let sm=8123;const R=()=>(sm=(sm*16807)%2147483647)/2147483647,r=(a,b)=>a+(b-a)*R();
  /* [peça, x, z, giro, tamanho, afunda, raio] no referencial do lugar */
  const L=[[0,3.6,15,0,1.15,0,.3],[1,-3.6,15,0,1.15,0,0],[7,-5.4,3.4,.3,1.1,0,.75]];
  for(let i=0;i<11;i++)for(const s of[1,-1]){const z=-11.6+i*2.25;if(z>10.5)continue;L.push([5+(i+(s>0?1:0))%2,s*(8.9+r(-.35,.45)),z,(s>0?-1:1)*1.57+r(-.2,.2),r(.95,1.25),r(.0,.5),1.35]);}
  for(let i=0;i<8;i++)L.push([5+i%2,-7.9+i*2.26,-13+r(-.4,.4),r(-.2,.2),r(1.05,1.4),r(0,.5),1.35]);
  for(let i=0;i<26;i++){const s=i%2?1:-1,x=s*r(5.6,7.6),z=r(-11,13);if(H(x+5.4,z-3.4)<1.8)continue;const k=2+i%3,t=r(.85,1.35);L.push([k,x,z,r(0,3.1),t,0,[.62,.45,.72][k-2]*t]);}
  for(const[x,z]of[[-2,-7],[3.4,-9.5],[-6,-1],[5.6,4.8],[1,3.4],[-3.2,9.6],[4.6,11.5],[0,-11]])L.push([8,x,z,r(0,6),1.2,0,0]);
  const pecas=L.map(([k,x,z,g,t,f,ra])=>{const q=P.mundo(x,z);return{k,x:q.x,z:q.z,g:P.yaw+g,t,f,r:ra};}),SOL=pecas.filter(q=>q.r);P.pecas=pecas;
  {const _c=collide;collide=function(pos,rr,zone='vila'){_c(pos,rr,zone);if(zone!=='vila'||H(pos.x-P.X,pos.z-P.Z)>30)return;for(const o of SOL){const dx=pos.x-o.x,dz=pos.z-o.z,d=H(dx,dz),m=o.r+rr;if(d<m&&d>.001){pos.x=o.x+dx/d*m;pos.z=o.z+dz/d*m;}}};}
  P.monta=(raiz,TX,partes)=>{const e=(n,a,o)=>G.material('pedreira-'+n,{c:TX[a+'-c'],n:TX[a+'-n'],...o}),M={pedra:e('pedra','pedra',{e:1.5,ganho:.80,sat:.35,rel:1.3}),rocha:e('rocha','pedra',{e:1.9,ganho:.70,sat:.4,rel:1.3}),viga:e('viga','viga',{e:.8,ganho:.95,sat:.55,rel:1.4}),tabua:e('tabua','viga',{e:.6,ganho:1.15,sat:.55,rel:1.3}),ferro:e('ferro','couro',{e:.2,ganho:.30,sat:.5,rel:.7})},B={};
    for(const q of pecas){const s=Math.sin(q.g),c=Math.cos(q.g),y0=groundH(q.x,q.z)-q.f;for(const p of partes){if(p.l!==q.k)continue;const b=B[p.m]=B[p.m]||{P:[],N:[],C:[],I:[]},o=b.P.length/3,n=p.P.length/3,kc=p.C instanceof Uint8Array?1/255:1;for(let i=0;i<n;i++){const x=p.P[i*3]*q.t,z=p.P[i*3+2]*q.t,a=p.N[i*3],d=p.N[i*3+2];b.P.push(q.x-P.X+x*c+z*s,y0-P.A+p.P[i*3+1]*q.t,q.z-P.Z-x*s+z*c);b.N.push(a*c+d*s,p.N[i*3+1],-a*s+d*c);for(let j=0;j<4;j++)b.C.push(p.C[i*4+j]*kc);}for(const i of p.I)b.I.push(i+o);}}
    const g=new THREE.Group();for(const m in B){const b=B[m],h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.BufferAttribute(new Float32Array(b.P),3));h.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(b.N),3,true));h.setAttribute('aC',new THREE.BufferAttribute(new Float32Array(b.C),4));h.setAttribute('aE',new THREE.BufferAttribute(new Float32Array(b.P.length/3*4),4));h.setIndex(b.I);const q=new THREE.Mesh(h,M[m]);q.castShadow=/pedra|viga/.test(m);q.receiveShadow=true;g.add(q);}
    g.position.set(P.X,P.A,P.Z);g.traverse(o=>{o.userData.keep=true;});raiz.add(g);return g;};
}
