/* ---------- V8.58 — MARCAS: poeira, névoa, sangue e área de choque ----------
   Um só lote de partículas e um só de decalques: custo fixo, sem alocar em combate. */
{
  const N=520,g=new THREE.BufferGeometry(),P=new Float32Array(N*3),C=new Float32Array(N*4),S=new Float32Array(N),v=[];let cur=0;
  for(let i=0;i<N;i++){P[i*3+1]=-999;v.push({l:0});}
  g.setAttribute('position',new THREE.BufferAttribute(P,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('aC',new THREE.BufferAttribute(C,4).setUsage(THREE.DynamicDrawUsage));g.setAttribute('aS',new THREE.BufferAttribute(S,1).setUsage(THREE.DynamicDrawUsage));
  const U={uL:{value:1},uH:{value:500}};
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:U,vertexShader:`attribute vec4 aC;attribute float aS;varying vec4 vC;uniform float uH;void main(){vC=aC;vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=min(aS*uH/max(.6,-p.z),220.);gl_Position=projectionMatrix*p;}`,
    fragmentShader:`varying vec4 vC;uniform float uL;void main(){vec2 q=gl_PointCoord-.5;float a=smoothstep(.5,.06,length(q));gl_FragColor=vec4(vC.rgb*uL,vC.a*a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});
  const pts=new THREE.Points(g,m);pts.frustumCulled=false;pts.renderOrder=6;pts.userData.keep=true;scene.add(pts);
  const solta=(x,y,z,o)=>{const i=cur=(cur+1)%N,q=v[i];P[i*3]=x;P[i*3+1]=y;P[i*3+2]=z;q.l=q.L=o.l;q.v=o.v;q.g=o.g||0;q.s0=o.s;q.s1=o.s1??o.s;q.a=o.a;q.br=o.br||0;C[i*4]=o.c[0];C[i*4+1]=o.c[1];C[i*4+2]=o.c[2];};
  const rr=k=>(Math.random()-.5)*k,chao=(x,z)=>floorYAt(player.zone,x,z),cor=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b];};
  const TER=cor(0x8a7558),NEV=cor(0xaab4ba),PED=cor(0x8e8a82),NVE=cor(0xe8eef4);
  V8.particula=solta;
  V8.poeira=(x,z,n=8)=>{const y=chao(x,z),tr=player.zone==='vila'?String(terrainAt('vila',x,z).name||''):'pedra',c=/neve/.test(tr)?NVE:/pedra/.test(tr)?PED:TER;if(weather.cur.rainAmt>.4)n*=.3;
    for(let i=0;i<n;i++)solta(x+rr(1),y+.08,z+rr(1),{l:.7+Math.random()*.7,v:[rr(1.8)+V8.vt[0]*.5,.4+Math.random()*.8,rr(1.8)+V8.vt[1]*.5],g:-.5,s:.25,s1:1.1,a:.34,c,br:1.6});};
  V8.sopro=(x,z,n=12)=>{const y=chao(x,z);for(let i=0;i<n;i++)solta(x+rr(1.6),y+Math.random()*2.6,z+rr(1.6),{l:1.2+Math.random()*1.4,v:[rr(1)+V8.vt[0],.15+Math.random()*.3,rr(1)+V8.vt[1]],s:.9,s1:2.8,a:.30,c:NEV,br:.6});};
  const SG=cor(0x5a0c10),SE=cor(0x14100f);
  V8.esguicho=(x,y,z,n,esc)=>{for(let i=0;i<n;i++)solta(x,y,z,{l:.5+Math.random()*.3,v:[rr(3.2),Math.random()*2.6,rr(3.2)],g:9,s:.07+Math.random()*.06,a:.95,c:esc?SE:SG});};
  /* impactos antigos passam a usar o mesmo lote */
  spawnBurst=function(x,y,z,color=0xc8b890,n=14){const verm=color===0x8f1622;if(verm){V8.esguicho(x,y,z,Math.min(12,n));V8.sangra(x,z,n>8?1:.5);return;}const c=cor(color);const br=Math.max(...c)>.9?2.2:1;for(let i=0;i<n;i++)solta(x,y,z,{l:.35+Math.random()*.3,v:[rr(4),Math.random()*3.2,rr(4)],g:9,s:.06,a:.9,c:c.map(q=>q*br)});};
  V8.tickPart=function(dt){U.uH.value=renderer.domElement.height*.9;const lu=player.zone==='vila'?.12+.95*dayCycle.daylight:.35;U.uL.value+=(lu-U.uL.value)*Math.min(1,dt*2);let viva=false;
    for(let i=0;i<N;i++){const q=v[i];if(q.l<=0)continue;viva=true;q.l-=dt;const u=1-q.l/q.L;if(q.l<=0){P[i*3+1]=-999;C[i*4+3]=0;continue;}q.v[1]-=q.g*dt;if(q.br){const k=Math.exp(-dt*q.br);q.v[0]*=k;q.v[2]*=k;}
      P[i*3]+=q.v[0]*dt;P[i*3+1]+=q.v[1]*dt;P[i*3+2]+=q.v[2]*dt;S[i]=q.s0+(q.s1-q.s0)*u;C[i*4+3]=q.a*Math.min(1,u*8)*(1-u);}
    pts.visible=viva;if(viva)for(const k of['position','aC','aS'])g.attributes[k].needsUpdate=true;};

  /* ---- sangue no chão: 150 manchas, seca com o tempo, a chuva leva ---- */
  const M=150,cv=document.createElement('canvas');cv.width=cv.height=128;{const q=cv.getContext('2d'),r=V8.rnd(66);q.fillStyle='#fff';for(let i=0;i<46;i++){const a=r()*6.28,d=Math.pow(r(),1.7)*52,s=(1-d/60)*15*r()+1.5;q.globalAlpha=.5+r()*.5;q.beginPath();q.ellipse(64+Math.cos(a)*d,64+Math.sin(a)*d,s*(1+r()*.8),s,a,0,7);q.fill();}}
  const tx=new THREE.CanvasTexture(cv),pg=new THREE.PlaneGeometry(1,1);pg.rotateX(-Math.PI/2);
  const bm=new THREE.MeshStandardMaterial({alphaMap:tx,color:0xffffff,transparent:true,depthWrite:false,roughness:.32,polygonOffset:true,polygonOffsetFactor:-3});bm.userData.v8a=true;
  /* alphaMap lê o canal verde: canvas transparente vira preto */
  {const q=cv.getContext('2d');q.globalCompositeOperation='destination-over';q.globalAlpha=1;q.fillStyle='#000';q.fillRect(0,0,128,128);}
  const bl=new THREE.InstancedMesh(pg,bm,M);bl.frustumCulled=false;bl.userData.keep=true;bl.receiveShadow=true;bl.renderOrder=2;const mt=new THREE.Matrix4(),z0=new THREE.Matrix4().makeScale(0,0,0);for(let i=0;i<M;i++){bl.setMatrixAt(i,z0);bl.setColorAt(i,new THREE.Color(0x4a0a0c));}scene.add(bl);
  const man=[];let bi=0,bt=0;const cc=new THREE.Color(),q_=new THREE.Quaternion(),up=new THREE.Vector3(0,1,0),nn=new THREE.Vector3(),q2=new THREE.Quaternion(),pp=new THREE.Vector3(),ss_=new THREE.Vector3();
  const pinta=(o,i,k)=>{const y=floorYAt(o.zn,o.x,o.z);if(o.zn==='vila')nn.set(groundH(o.x-.3,o.z)-groundH(o.x+.3,o.z),.6,groundH(o.x,o.z-.3)-groundH(o.x,o.z+.3)).normalize();else nn.copy(up);q_.setFromUnitVectors(up,nn);q2.setFromAxisAngle(up,o.a);q_.multiply(q2);mt.compose(pp.set(o.x,y+.03,o.z),q_,ss_.setScalar(o.s*k));bl.setMatrixAt(i,mt);bl.instanceMatrix.needsUpdate=true;};
  V8.sangra=function(x,z,k=1,esc=0){if(k<=0)return;const o={x:x+rr(.5),z:z+rr(.5),s:(.35+Math.random()*.5)*Math.sqrt(k)*1.3,a:Math.random()*6.28,t:0,zn:player.zone,esc};man[bi]=o;pinta(o,bi,1);bl.setColorAt(bi,cc.setHex(esc?0x0c0a0b:0x54090c));bl.instanceColor.needsUpdate=true;bi=(bi+1)%M;};
  V8.pinga=(x,z)=>V8.sangra(x,z,.16);V8.manchas=man;
  let pg_=0;V8.tickSangue=function(dt){if(player.bleed>0&&started&&!player.dead&&(pg_-=dt*Math.max(.4,Math.hypot(player.vel.x,player.vel.z)))<0){pg_=1.5;V8.pinga(player.pos.x,player.pos.z);}
    bt-=dt;if(bt>0)return;bt=1;const ch=player.zone==='vila'?weather.cur.rainAmt:0;man.forEach((o,i)=>{if(!o)return;o.t+=1+ch*9;if(o.t>420){man[i]=null;bl.setMatrixAt(i,z0);bl.instanceMatrix.needsUpdate=true;}else if(o.t>60){if(!o.esc)bl.setColorAt(i,cc.setRGB(.085*Math.max(.35,1-o.t/500),.008,.008));if(o.t>300)pinta(o,i,1-(o.t-300)/120);}});bl.instanceColor.needsUpdate=true;};

  /* ---- área de choque: NÃO se desenha. Felipe, 01/01: nenhum aviso visual de golpe; o corpo, o som e a regra continuam (docs/AVISO-DE-GOLPE.md).
     Quem golpeia ainda chama V8.marca com o lugar e o raio do impacto; os anéis dos chefes antigos ficam escondidos ---- */
  V8.marca=V8.tickMarca=()=>{};
  V8.semAnel=e=>{if(e.ring)e.ring.visible=false;};

  /* ---- luz que imita vela, e o braço que laça ---- */
  const lv=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture((()=>{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),r=q.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,'rgba(255,236,196,1)');r.addColorStop(.18,'rgba(236,180,110,.55)');r.addColorStop(1,'rgba(160,90,40,0)');q.fillStyle=r;q.fillRect(0,0,64,64);return c;})()),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));lv.visible=false;lv.userData.keep=true;scene.add(lv);
  V8.lume=(x,z,k)=>{if(x===undefined){lv.visible=false;return;}lv.visible=true;lv.position.set(x,floorYAt(player.zone,x,z)+1.35+Math.sin(t*2)*.04,z);lv.scale.setScalar(1.1+Math.sin(t*17)*.07);lv.material.opacity=k*.8;};
  const lg=new THREE.CylinderGeometry(.045,.085,1,7,10,true);lg.translate(0,.5,0);const lm=new THREE.Mesh(lg,new THREE.MeshStandardMaterial({color:0x5a4448,roughness:.35}));lm.material.userData.v8a=true;lm.visible=false;lm.frustumCulled=false;lm.userData.keep=true;scene.add(lm);let le=null;
  V8.lacoVis=e=>{le=e;lm.visible=!!e;};
  V8.tickLaco=()=>{if(!le)return;const a=new THREE.Vector3(le.pos.x,floorYAt(le.zone,le.pos.x,le.pos.z)+1.4,le.pos.z),b=new THREE.Vector3(player.pos.x,floorYAt(player.zone,player.pos.x,player.pos.z)+1.1+Math.sin(t*21)*.05,player.pos.z),d=b.clone().sub(a);lm.position.copy(a);lm.scale.set(1,d.length(),1);lm.quaternion.setFromUnitVectors(up,d.normalize());};
}
