/* ---------- V8.40 — FERROS ----------
   Algema, corrente e força. O elo é um oval de vergalhão, a algema é uma cinta
   grossa com dobradiça e rebite, a ferrugem é de foto (ambientCG Rust004, CC0).
   A corrente é uma corda de elos com peso: cai, arrasta no fundo, estica e trava.
   O braço vai aonde a mão precisa ir (ombro e cotovelo resolvidos juntos) e cada
   parte do corpo é uma mola: atrasa, passa do ponto e volta. */
{
  const {hash2,fbm}=V8,PI=Math.PI,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
  const tx=(n,cor)=>{const t=new THREE.Texture(),i=new Image();i.onload=()=>{t.image=i;t.needsUpdate=true;};i.src=V8_TEX[n];t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;if(cor)t.colorSpace=THREE.SRGBColorSpace;return t;};
  const mat=new THREE.MeshStandardMaterial({map:tx('ferrugem',1),normalMap:tx('ferrugem_n'),roughnessMap:tx('ferrugem_r'),color:0xffffff,metalness:.12,roughness:.85});mat.normalScale.set(1.1,1.1);mat.userData.v8a=true;
  /* junta peças numa malha só */
  const junta=L=>{const p=[],n=[],u=[];for(const g0 of L){const g=g0.index?g0.toNonIndexed():g0;p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);u.push(...g.attributes.uv.array);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));return g;};
  const uv=(g,a,b)=>{const q=g.attributes.uv;for(let i=0;i<q.count;i++)q.setXY(i,q.getX(i)*a,q.getY(i)*b);return g;};
  /* carcomido: o ferro perde corpo onde a ferrugem comeu */
  const roi=(g,k,f)=>{const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),d=(fbm(x*f+z*f*.7+9,y*f+z*f*.4+3,3)-.5)*k;p.setXYZ(i,x+n.getX(i)*d,y+n.getY(i)*d,z+n.getZ(i)*d);}return g;};
  class Oval extends THREE.Curve{constructor(r,h){super();this.r=r;this.h=h;}getPoint(t,o=V()){const {r,h}=this,a=PI*r,T=2*a+4*h;let s=((t%1+1)%1)*T;if(s<2*h)return o.set(r,-h+s,0);s-=2*h;if(s<a)return o.set(Math.cos(s/r)*r,h+Math.sin(s/r)*r,0);s-=a;if(s<2*h)return o.set(-r,h-s,0);s-=2*h;return o.set(-Math.cos(s/r)*r,-h-Math.sin(s/r)*r,0);}}
  const FIO=.0098,RE=.0225,HE=.027,PASSO=2*(HE+RE)-2*FIO*.92,elo=roi(uv(new THREE.TubeGeometry(new Oval(RE,HE),34,FIO,9,true),2.2,.7),.0042,70);
  /* algema: r raio de dentro, h altura, e espessura, az achatamento */
  const algema=(r,h,e,az)=>{const q=h/2,c=Math.min(.004,e*.45),P=[[r,-q+c],[r,q-c],[r+c*.7,q],[r+e+.002,q],[r+e+.0035,q-c],[r+e+.0035,q-h*.17],[r+e,q-h*.22],[r+e,-q+h*.22],[r+e+.0035,-q+h*.17],[r+e+.0035,-q+c],[r+e+.002,-q],[r+c*.7,-q],[r,-q+c]],D=[];
    P.forEach((a,i)=>{const z=P[i+1];D.push(new THREE.Vector2(...a));if(z){const l=Math.hypot(z[0]-a[0],z[1]-a[1]);if(l>.004)for(const k of[.0009/l,1-.0009/l])D.push(new THREE.Vector2(a[0]+(z[0]-a[0])*k,a[1]+(z[1]-a[1])*k));}});
    const cinta=roi(uv(new THREE.LatheGeometry(D.reverse(),56),r*15,.55),.0028,38);cinta.scale(1,1,az);const L=[cinta],cil=(rr,hh,x,y,z,eixo)=>{const g=uv(new THREE.CylinderGeometry(rr,rr,hh,12),.4,.3);if(eixo==='x')g.rotateZ(PI/2);if(eixo==='z')g.rotateX(PI/2);g.translate(x,y,z);return roi(g,.0012,90);};
    /* dobradiça de um lado */for(const y of[-.36,0,.36])L.push(cil(.0062,h*.30,r+e+.006,y*h,0));L.push(cil(.0034,h*1.10,r+e+.006,0,0));
    /* abas e rebite do outro */for(const s of[-1,1]){const g=uv(new THREE.BoxGeometry(.021,h*.74,.0062,2,4,1),.3,.4);g.translate(-(r+e+.009),0,s*.0042);L.push(roi(g,.0012,80));}
    for(const y of[-.2,.2]){L.push(cil(.0042,.021,-(r+e+.011),y*h,0,'z'));for(const s of[-1,1]){const g=uv(new THREE.SphereGeometry(.0072,10,6),.3,.3);g.scale(1,1,.55);g.translate(-(r+e+.011),y*h,s*.0088);L.push(g);}}
    /* argola onde a corrente prende */const a=uv(new THREE.TorusGeometry(.0165,.0062,9,18),1,.4);a.rotateY(PI/2);a.translate(0,0,(r+e)*az+.0135);L.push(roi(a,.002,70));
    const m=new THREE.Mesh(junta(L),mat);m.visible=false;m.userData.keep=true;m.castShadow=false;m.userData.arg=V(0,0,(r+e)*az+.030);return m;};

  /* ---- corda de elos ---- */
  const _d=V(),_e=V();
  class Corda{
    constructor(n){this.n=n;this.p=Array.from({length:n+1},()=>V());this.o=this.p.map(()=>V());this.pos=false;}
    /* a, b: pontas presas (ou nulas) */
    passo(dt,a,b,chao,t,pega){const p=this.p,o=this.o,n=this.n;if(!this.pos){this.pos=true;const A=a||p[0],B=b||A.clone().add(V(0,-PASSO*n,0));p.forEach((q,i)=>{q.lerpVectors(A,B,i/n);o[i].copy(q);});}
      if(!(dt>0))return;const S=2,h=dt/S,d=a&&b?a.distanceTo(b):0,L=Math.max(PASSO,d/n);this.lp=L;
      for(let s=0;s<S;s++){const f=Math.exp(-h*2.6);for(let i=0;i<=n;i++){const q=p[i],z=o[i],x=q.x,y=q.y,w=q.z;q.x+=(x-z.x)*f+Math.sin(t*.8+i*.35)*h*h*.22;q.y+=(y-z.y)*f-h*h*4.6;q.z+=(w-z.z)*f+Math.cos(t*.7+i*.3)*h*h*.22;z.set(x,y,w);if(q.y<chao){q.y=chao;q.x=x+(q.x-x)*.25;q.z=w+(q.z-w)*.25;}}
        for(let k=0;k<14;k++){if(a)p[0].copy(a);if(b)p[n].copy(b);if(pega)for(const[i,v]of pega)if(i<=n)p[i].copy(v);for(let j=0;j<n;j++){const i=k%2?n-1-j:j;_d.subVectors(p[i+1],p[i]);const l=_d.length()||1e-6,x=(l-L)/l*.5;if(k<13||l>L){p[i].addScaledVector(_d,x);p[i+1].addScaledVector(_d,-x);}}}
        if(a)p[0].copy(a);if(b)p[n].copy(b);}}
    corta(k){/* o elo k cede: devolve o toco que fica na algema */const c=new Corda(k);c.pos=true;for(let i=0;i<=k;i++){c.p[i].copy(this.p[i]);c.o[i].copy(this.o[i]);}this.p.splice(0,k);this.o.splice(0,k);this.n-=k;return c;}
  }
  const MAX=150,malha=new THREE.InstancedMesh(elo,mat,MAX);malha.frustumCulled=false;malha.castShadow=false;malha.visible=false;malha.userData.keep=true;scene.add(malha);
  {const c=new THREE.Color();for(let i=0;i<MAX;i++){const k=.72+hash2(i,4)*.5;c.setRGB(k,k*(.94+.08*hash2(i,9)),k*(.88+.14*hash2(i,2)));malha.setColorAt(i,c);}}
  const _m=new THREE.Matrix4(),_x=V(),_z=V(),_c=V();
  const desenha=cordas=>{let n=0;for(const c of cordas)for(let i=0;i<c.n&&n<MAX;i++){_d.subVectors(c.p[i],c.p[i+1]);const l=_d.length()||1e-5;_d.multiplyScalar(1/l);_x.set(1,.13,.31);_x.addScaledVector(_d,-_x.dot(_d)).normalize();_z.crossVectors(_x,_d);
      const a=(i%2?PI/2:0)+(hash2(i,7)-.5)*.5,cs=Math.cos(a),sn=Math.sin(a);_e.copy(_x).multiplyScalar(cs).addScaledVector(_z,sn);_z.crossVectors(_e,_d);_d.multiplyScalar(Math.max(1,l/PASSO));_c.addVectors(c.p[i],c.p[i+1]).multiplyScalar(.5);_m.makeBasis(_e,_d,_z).setPosition(_c);malha.setMatrixAt(n++,_m);}
    malha.count=n;malha.instanceMatrix.needsUpdate=true;};

  /* ---- mola ---- */
  class Molas{constructor(){this.m={};}
    um(k,alvo,dt,w=9,z=.55){const q=this.m[k]||(this.m[k]=[alvo,0]),n=w>18?3:2,h=dt/n;for(let i=0;i<n;i++){q[1]+=((alvo-q[0])*w*w-2*z*w*q[1])*h;q[0]+=q[1]*h;}return q[0];}
    v3(k,o,dt,w,z){o.x=this.um(k+'x',o.x,dt,w,z);o.y=this.um(k+'y',o.y,dt,w,z);o.z=this.um(k+'z',o.z,dt,w,z);return o;}
    bate(k,x,y,z){for(const[e,v]of[['x',x],['y',y],['z',z]])if(this.m[k+e])this.m[k+e][1]+=v;}
    zera(){this.m={};}}

  /* ---- ombro e cotovelo: a mão chega ao ponto dado, no espaço do tronco ---- */
  const A1=V(),A2=V(),A3=V(),B1=V(),B2=V(),B3=V(),M1=new THREE.Matrix4(),M2=new THREE.Matrix4();
  const braco=(arm,elb,pulso,alvo,polo)=>{const l1=-elb.position.y,l2=-pulso.position.y;B1.subVectors(alvo,arm.position);const d=Math.min((l1+l2)*.996,Math.max(Math.abs(l1-l2)+.05,B1.length()));B1.normalize();
    const c=Math.min(1,Math.max(-1,(d*d-l1*l1-l2*l2)/(2*l1*l2))),th=Math.acos(c);A1.set(0,-(l1+l2*c),l2*Math.sin(th)).normalize();A2.set(0,0,-1).addScaledVector(A1,A1.z).normalize();A3.crossVectors(A1,A2);B2.copy(polo).addScaledVector(B1,-polo.dot(B1)).normalize();B3.crossVectors(B1,B2);
    M1.makeBasis(B1,B2,B3);M2.makeBasis(A1,A2,A3).transpose();M1.multiply(M2);arm.quaternion.setFromRotationMatrix(M1);elb.rotation.set(-th,0,0);};
  V8.ferro={mat,algema,Corda,Molas,braco,desenha,malha,PASSO};
}
