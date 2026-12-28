/* ---------- V8.84g — A ÁGUA DOS RIOS DA ILHA ---------- a conta está em 16k */
{
  const {ss}=V8,I=V8.ilha,G=new THREE.Group();G.name='v8rios';G.userData.keep=true;scene.add(G);
  const n=V8.waterN.clone();n.repeat.set(1.5,1);n.needsUpdate=true;
  const m=new THREE.MeshStandardMaterial({color:0x1a262a,roughness:.28,metalness:0,normalMap:n,normalScale:new THREE.Vector2(.5,.5),envMapIntensity:.6,side:THREE.DoubleSide,transparent:true,opacity:.86});m.userData.v8a=true;
  for(const R of I.RI){const P=R.P;for(let a=0;a<R.n;a+=60){const g=new V8Geo(),e=Math.min(R.n,a+60);for(let i=a;i<=e;i++){const p=P[Math.max(0,i-1)],q=P[Math.min(R.n,i+1)],l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,dx=(q[0]-p[0])/l,dz=(q[1]-p[1])/l,w=R.W[i]+1.2;
      for(let k=0;k<4;k++){const u=k/3*2-1;g.v(P[i][0]-dz*w*u,R.A[i],P[i][1]+dx*w*u,0,1,0,k/3,i*.33);}if(i>a){const b=(i-a)*4;for(let k=0;k<3;k++)g.q(b+k-4,b+k-3,b+k+1,b+k);}}
    const M=new THREE.Mesh(g.build(false),m);M.geometry.computeBoundingSphere();M.renderOrder=1;M.receiveShadow=true;M.userData.keep=true;M.userData.tag='rio';M.matrixAutoUpdate=false;G.add(M);}}
  let tp=0;const o=V8.tickWorld;V8.tickWorld=function(dt){o(dt);const t=performance.now(),d=Math.min(.1,(t-tp)/1000);tp=t;n.offset.y=(n.offset.y-d*.35)%1;G.visible=player.zone==='vila';};
  /* a boca da gruta e as duas de cada ponte natural; s = 1 rio abaixo, -1 rio acima */
  const boca=(R,i,sg,av)=>{const e=R.P[i],b=R.P[Math.max(0,Math.min(R.n,i-5*sg))],a=Math.atan2(e[0]-b[0],e[1]-b[1]),y=R.A[i],w=R.W[i],s=new THREE.Shape();s.absellipse(0,0,w+.8,4.6,0,Math.PI);
   const v=new THREE.Mesh(new THREE.ShapeGeometry(s,20),new THREE.MeshBasicMaterial({color:0x040506,side:THREE.DoubleSide}));v.position.set(e[0]+Math.sin(a)*av,y-.3,e[1]+Math.cos(a)*av);v.rotation.y=a;v.userData.keep=true;G.add(v);
   const M=[],Q=new THREE.Quaternion(),E=new THREE.Euler();for(let k=0;k<13;k++){const t=k/12*Math.PI,r=1.7+V8.noise(k*3.1,5)*1.5;M.push(new THREE.Matrix4().compose(new THREE.Vector3(v.position.x+Math.cos(a)*Math.cos(t)*(w+1.7),y-.5+Math.sin(t)*5.6,v.position.z-Math.sin(a)*Math.cos(t)*(w+1.7)),Q.setFromEuler(E.set(k*1.3,k*2.1,k*.7)).clone(),new THREE.Vector3(r,r,r)));}
   const p=new THREE.InstancedMesh(V8.boulder,V8.rochaM,M.length);M.forEach((q,i)=>p.setMatrixAt(i,q));p.castShadow=p.receiveShadow=true;p.userData.keep=true;p.computeBoundingSphere();G.add(p);return v.position;};
  I.gruta=boca(I.RI[1],I.RI[1].n,1,I.RI[1].W[I.RI[1].n]-1);I.pontes=[];
  for(const R of I.RI)for(const u of R.X)if(u.ponte)for(const sg of[1,-1]){let i=u.i;while(i>2&&i<R.n-2&&groundH(...R.P[i])>R.A[i]+4)i-=sg;I.pontes.push(boca(R,i,sg,.5).toArray().map(Math.round));}
}
