/* ---------- V8.15 — FOGO, FUNDIR PEÇAS E A MATA DO SUL ----------
   Fundir malhas da mesma matéria, as chamas do mundo e a tocha de mão. A lagoa da
   abertura morava aqui e saiu em 24/12/2026 (docs/COMECO-NO-VALE.md): no lugar dela
   ficou a encosta natural, com mata. */
{
  const R=V8.rnd(90210),V=(x,y,z)=>new THREE.Vector3(x,y,z),hyp=Math.hypot;
  /* ---- fundir peças de mesma matéria ---- */
  const junta=(L,mat,tag,sombra=true)=>{let nv=0,ni=0;for(const[g]of L){nv+=g.attributes.position.count;ni+=(g.index||g.attributes.position).count;}
    const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=new Float32Array(nv*2),K=new Float32Array(nv*3),I=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let b=0,e=0;const v=V(),nm=new THREE.Matrix3();
    for(const[g,m,tint]of L){const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,c=g.attributes.color,ix=g.index;nm.getNormalMatrix(m);const t_=tint??1;
      for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);const k=(b+i)*3,k2=(b+i)*2;P[k]=v.x;P[k+1]=v.y;P[k+2]=v.z;v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();N[k]=v.x;N[k+1]=v.y;N[k+2]=v.z;if(u){U[k2]=u.getX(i);U[k2+1]=u.getY(i);}K[k]=(c?c.getX(i):1)*t_;K[k+1]=(c?c.getY(i):1)*t_;K[k+2]=(c?c.getZ(i):1)*t_;}
      if(ix)for(let i=0;i<ix.count;i++)I[e++]=ix.getX(i)+b;else for(let i=0;i<p.count;i++)I[e++]=i+b;b+=p.count;}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('color',new THREE.BufferAttribute(K,3));g.setIndex(new THREE.BufferAttribute(I,1));g.computeBoundingSphere();
    const o=new THREE.Mesh(g,mat);o.castShadow=sombra;o.receiveShadow=true;o.userData.keep=true;o.userData.tag=tag;scene.add(o);return o;};
  V8.junta=junta;
  /* sombra barata: cada peça vira a caixa que a contém; vara fina não projeta */
  V8.silhueta=(L,tag='silhueta')=>{const P=[],I=[],v=V(),mn=V(),sz=V(),F=[0,2,1,1,2,3,4,5,6,5,7,6,0,1,4,1,5,4,2,6,3,3,6,7,0,4,2,2,4,6,1,3,5,3,7,5];
    for(const[g,m]of L){if(!g.boundingBox)g.computeBoundingBox();g.boundingBox.getSize(sz);const e=m.elements,d=[sz.x*Math.hypot(e[0],e[1],e[2]),sz.y*Math.hypot(e[4],e[5],e[6]),sz.z*Math.hypot(e[8],e[9],e[10])].sort((a,b)=>b-a);if(d[1]<.13)continue;
      mn.copy(g.boundingBox.min);const b=P.length/3;for(let i=0;i<8;i++){v.set(mn.x+sz.x*(i&1?.96:.04),mn.y+sz.y*(i&2?.96:.04),mn.z+sz.z*(i&4?.96:.04)).applyMatrix4(m);P.push(v.x,v.y,v.z);}for(const i of F)I.push(b+i);}
    if(!P.length)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeBoundingSphere();
    const o=new THREE.Mesh(g,V8.soSombra||(V8.soSombra=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:THREE.DoubleSide})));o.castShadow=true;o.userData.keep=true;o.userData.tag=tag;scene.add(o);return o;};
  const ferroM=new THREE.MeshStandardMaterial({color:0x4a4038,roughness:.62,metalness:.65,vertexColors:true,side:THREE.DoubleSide});V8.ferroM=ferroM;

  /* ================= FOGO ================= */
  const FM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:V8.uTime},vertexShader:`attribute vec4 o;varying vec2 u;varying float s;uniform float t;void main(){u=uv;s=o.w;vec3 c=o.xyz;vec4 m=viewMatrix*vec4(c,1.);vec3 up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;float h=abs(o.w);m.xyz+=vec3(1.,0.,0.)*position.x*h*.95+up*(position.y+.5)*h*1.5;gl_Position=projectionMatrix*m;}`,
   fragmentShader:`varying vec2 u;varying float s;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec2 p=vec2((u.x-.5)*2.,u.y);float tt=t*1.9+s*31.;float q=n(vec2(p.x*2.6+s*9.,p.y*2.4-tt))*.62+n(vec2(p.x*5.6,p.y*5.-tt*1.7))*.38;p.x+=(q-.5)*.85*p.y;float w=mix(.62,.06,pow(p.y,.8))*(.75+.5*q);float b=smoothstep(w,w*.25,abs(p.x))*smoothstep(1.02,.35,p.y+q*.42)*smoothstep(0.,.07,p.y);
     vec3 c=mix(vec3(.95,.16,.02),vec3(1.,.62,.20),smoothstep(.15,.75,b));c=mix(c,vec3(1.,.90,.62),smoothstep(.72,1.,b)*smoothstep(.6,.1,p.y));gl_FragColor=vec4(c*b*1.5,b);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});
  const fogos=[];V8.fogo=(x,y,z,h,luz=0,al=16)=>{fogos.push([x,y,z,h]);if(luz){const l=new THREE.PointLight(0xff8136,luz,al,1.7);l.position.set(x,y+h*.75,z);l.userData.b=luz;scene.add(l);return l;}};
  V8.pertoFogo=()=>!(V8.planta&&V8.planta.fora(59.4,-38.3))&&hyp(player.pos.x-59.4,player.pos.z+38.3)<3.4;
  /* o caldeirão dos ladrões enfim tem brasa */V8.fogo(59.4,groundH(59.4,-38.3)+.05,-38.3,.5,12,13);
  for(const f of V8.fogosLonge||[])V8.fogo(...f);

  /* bloco de pedra roído, para muro e ruína */V8.blocoG=(()=>{const b=new THREE.BoxGeometry(1,1,1,5,9,5),p=b.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),n=V8.fbm(X*2.3+Z*1.7+4,Y*3.1+Z*2.1+2,3)-.5,k=1+n*.30-(Math.abs(X)+Math.abs(Z)>.9?.07:0)-(Math.abs(Y)>.49?.05:0);p.setXYZ(i,X*k,Y*(1+n*.05),Z*k);}b.computeVertexNormals();return b;})();
  {/* todas as chamas numa chamada só */const q=new THREE.PlaneGeometry(1,1),g=new THREE.InstancedBufferGeometry();g.setIndex(q.index);g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);g.setAttribute('o',new THREE.InstancedBufferAttribute(new Float32Array(fogos.flat()),4));g.instanceCount=fogos.length;const o=new THREE.Mesh(g,FM);o.frustumCulled=false;o.renderOrder=6;o.userData.keep=true;scene.add(o);V8.chamas=o;}
  {/* a tocha que se carrega usa a mesma chama, sempre para cima */const q=new THREE.PlaneGeometry(1,1),g=new THREE.InstancedBufferGeometry(),A4=new THREE.InstancedBufferAttribute(new Float32Array(4),4);g.setIndex(q.index);g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);g.setAttribute('o',A4);g.instanceCount=1;const o=new THREE.Mesh(g,FM);o.frustumCulled=false;o.renderOrder=6;o.userData.keep=true;scene.add(o);const v=new THREE.Vector3();
    const eu=new THREE.Euler(),lz=new THREE.Vector3();scene.add(handTorch);handTorch.userData.keep=true;{const c=makeTorchMesh(1);for(const m of[c.children[1],c.children[0]]){m.scale.set(.5,m===c.children[0]?1.15:.9,.5);handTorch.add(m);m.userData.keep=true;}}handFlame.layers.mask=0;    for(const tm of[handTorch,beltTorch])for(const k of['outer','inner'])tm.userData[k].layers.mask=0;
    const ts=V8.tickShadow;
    /* chama e luz saem do mesmo ponto, na ponta do cabo; V8.tochaMao diz em que mão ela vai (0 esquerda, 1 direita) */
    V8.poeTocha=()=>{const cb=P.sword.userData.fogo&&P.sword.visible&&player.torch>0&&!(V8.arma&&V8.arma.st==='guardada')&&P.sword;const tm=handTorch.visible?handTorch:beltTorch.visible?beltTorch:cb||null;o.visible=!!tm&&P.g.visible;if(!o.visible){if(tm===handTorch)handTorch.position.y=-900;return;}
      P.g.updateMatrixWorld();if(tm===handTorch){const D=V8.tochaMao?1:0,q=V8.tochaInc||[.22,.14];{const g=V8.PALMA;v.set(D?-g[0]:g[0],g[1],g[2]);}(D?P.J.wristR:P.J.wristL).localToWorld(v);handTorch.position.copy(v);eu.set(q[0],P.g.rotation.y,(D?1:-1)*(V8.espelho?1:-1)*q[1],'YXZ');handTorch.quaternion.setFromEuler(eu);handTorch.updateMatrixWorld(true);}
      v.set(0,cb&&tm===cb?cb.userData.fogo:.66,0);if(tm===cb)cb.updateWorldMatrix(true,false);tm.localToWorld(v);lz.copy(v);lz.y+=.12;lz.x+=Math.sin(P.g.rotation.y)*.10;lz.z+=Math.cos(P.g.rotation.y)*.10;playerLight.position.copy(P.g.worldToLocal(lz));A4.setXYZW(0,v.x,v.y,v.z,tm===beltTorch?.34:V8.fp>.5?.40:.50);A4.needsUpdate=true;};
    V8.tickShadow=function(){ts();V8.poeTocha();};}
  V8.tickWorld=(_t=>function(dt){_t(dt);V8.chamas.visible=player.zone==='vila';})(V8.tickWorld);
  /* ---- a mata que cobre a cabeceira do vale, onde era a bacia ---- */
  {const B=V8.bosque,tr=[[],[],[],[],[],[],[]],ja=[];
   for(let i=0;i<300&&ja.length<150;i++){const a=R()*6.2832,d=Math.sqrt(R())*52,x=-60+Math.cos(a)*d,z=140+Math.sin(a)*d*.92;
     if(hyp(x,z)>186||hyp(x,z)<78||x>-14||Math.abs(z-122)<11&&x>-40||!V8.livre(x,z)||V8.noise(x*.045+3,z*.045+8)<.30)continue;
     if(hyp(groundH(x+1,z)-groundH(x-1,z),groundH(x,z+1)-groundH(x,z-1))/2>.62||ja.some(e=>hyp(e[0]-x,e[1]-z)<2.4)||obstacles.some(o=>hyp(o.x-x,o.z-z)<o.r+1.4))continue;
     const s=.75+R()*.65;ja.push([x,z]);tr[R()<.70?4+(R()*3|0):R()*4|0].push([x,z,s]);obstacles.push({x,z,r:.5*s});}
   for(let k=0;k<4;k++)if(tr[k].length)B.bySector(tr[k],b=>B.inst(B.dead[k].g,B.barkM,b.map(([s])=>B.spotM(s[0],s[1],s[2]*.95,R()*6.28))));
   for(let k=0;k<3;k++)if(tr[4+k].length)B.bySector(tr[4+k],b=>{const ms=b.map(([s])=>B.spotM(s[0],s[1],s[2],R()*6.28,.9+R()*.3));B.inst(B.pines[k].t,B.barkM,ms);B.inst(B.pines[k].f,B.pineM,ms);});}
}
