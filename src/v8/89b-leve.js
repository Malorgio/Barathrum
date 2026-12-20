/* ---------- V8.21 — SÓ O QUE SE VÊ ----------
   O capim era enviado inteiro, até o que estava atrás da câmera e sobre a
   pedra. Aqui ele é filtrado antes, com a mesma conta da placa de vídeo. */
{
  const gU=V8.grassU,CAMPOS=V8.grass.children.map((m,i)=>{const a=m.geometry.attributes.aOff,src=a.array.slice(),at=new THREE.InstancedBufferAttribute(new Float32Array(src.length),4);at.setUsage(THREE.DynamicDrawUsage);m.geometry.setAttribute('aOff',at);m.geometry.instanceCount=0;return{m,src,at,n:src.length/4,S:[38,84][i],IN:[-9,15][i]};});
  /* ---- trigo, couve e rocha: um desenho só para o mapa inteiro, então a lista é refeita com o que está à vista ---- */
  let PECAS=null;const colhe=()=>{PECAS=[];scene.traverse(m=>{if(!m.isInstancedMesh||!/^(trigo|couve|rocha)$/.test(m.userData.tag||''))return;const g=m.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const e=m.instanceMatrix.array.slice(0,m.count*16),n=m.count,R=new Float32Array(n),b=g.boundingSphere;for(let i=0;i<n;i++){const q=i*16;R[i]=(b.radius+b.center.length())*Math.max(Math.hypot(e[q],e[q+1],e[q+2]),Math.hypot(e[q+4],e[q+5],e[q+6]),Math.hypot(e[q+8],e[q+9],e[q+10]));}
      m.frustumCulled=false;PECAS.push({m,e,n,R,c:m.instanceColor?m.instanceColor.array.slice(0,n*3):null,som:m.castShadow});});};
  const filtra=(cx,cz,fx,fz,co,todo)=>{if(!PECAS)colhe();const se=Math.sqrt(Math.max(0,1-co*co));V8.pecas=[];for(const p of PECAS){const A=p.m.instanceMatrix.array,C=p.c&&p.m.instanceColor.array;let n=0;for(let i=0;i<p.n;i++){const q=i*16,r=p.R[i];if(r<.001)continue;if(!todo){const x=p.e[q+12]-cx,z=p.e[q+14]-cz,d=Math.hypot(x,z);
            /* dentro do cone alargado pelo raio da peça; rocha perto fica, pois a sombra dela pode entrar no quadro */if(d>r+(p.som?26:3)){const f=x*fx+z*fz,l=Math.abs(x*fz-z*fx);if(co>0?l*co-f*se>r:d*co-f>r*1.5)continue;}}
          const w=n*16;for(let k=0;k<16;k++)A[w+k]=p.e[q+k];if(C)for(let k=0;k<3;k++)C[n*3+k]=p.c[i*3+k];n++;}
        p.m.count=n;p.m.visible=n>0;p.m.instanceMatrix.needsUpdate=true;if(C)p.m.instanceColor.needsUpdate=true;V8.pecas.push([p.m.userData.tag,n,p.n]);}};

  /* ---- gente longe: os mesmos vértices, com menos triângulos. Pontos dentro de um cubinho viram um só ---- */
  {const FEITO=new WeakMap(),fila=[],reduz=(g,c)=>{const p=g.attributes.position,id=g.attributes.color,ix=g.index,M=new Map(),rp=new Uint32Array(p.count);for(let i=0;i<p.count;i++){const k=(Math.floor(p.getX(i)/c)+512)+(Math.floor(p.getY(i)/c)+512)*1024+(Math.floor(p.getZ(i)/c)+512)*1048576+(id?Math.floor(Math.sqrt(id.getX(i))*3.2)*25+Math.floor(Math.sqrt(id.getY(i))*3.2)*5+Math.floor(Math.sqrt(id.getZ(i))*3.2):0)*1073741824;let q=M.get(k);if(q===undefined)M.set(k,q=i);rp[i]=q;}
      const I=[];for(let i=0;i<ix.count;i+=3){const a=rp[ix.getX(i)],b=rp[ix.getX(i+1)],d=rp[ix.getX(i+2)];if(a!==b&&b!==d&&a!==d)I.push(a,b,d);}
      const n=new THREE.BufferGeometry();for(const k in g.attributes)n.setAttribute(k,g.attributes[k]);n.setIndex(I);n.boundingSphere=g.boundingSphere;n.boundingBox=g.boundingBox;return n;};
   let T=0;V8.gentePouca=[0,0];const _t=V8.tickPoderes;V8.tickPoderes=function(dt){_t(dt);
      if(fila.length){const g=fila.shift();FEITO.set(g,reduz(g,.06));}
      if((T-=dt)>0||player.zone!=='vila')return;T=.25;let lo=0,hi=0;
      for(const v of villagers){if(!v.g||v.dentro)continue;const d=Math.hypot(v.pos.x-camera.position.x,v.pos.z-camera.position.z);if(!v.peles){v.peles=[];v.g.traverse(m=>{if(m.isSkinnedMesh&&m.geometry.index&&m.geometry.index.count>6000&&!m.geometry.groups.length)v.peles.push([m,m.geometry]);});}
        const longe=v.longe?d>17:d>19;v.longe=longe;for(const[m,g]of v.peles){const q=FEITO.get(g);if(q===undefined){FEITO.set(g,null);fila.push(g);}const alvo=longe&&q?q:g;if(m.geometry!==alvo)m.geometry=alvo;if(alvo===g)hi+=g.index.count/3;else lo+=alvo.index.count/3;}}
      V8.gentePouca=[Math.round(hi),Math.round(lo)];};}

  /* ---- ancinho de nove dentes é uma peça, não nove: irmãos rígidos de mesmo material viram uma malha ---- */
  {let L=null,n0=0,n1=0;const une=(g,so)=>{const PA=[];g.traverse(o=>{if(o.children.length>1)PA.push(o);});for(const p of PA){const M=new Map();for(const c of p.children)if(c.isMesh&&!c.isSkinnedMesh&&!c.isInstancedMesh&&c.visible&&!c.children.length&&!Array.isArray(c.material)&&!c.userData.re&&!c.userData.keep&&c.geometry.attributes.normal&&!c.material.transparent&&(!so||/^Cone/.test(c.geometry.type))){const q=c.material,k=[q.type,q.color?q.color.getHex():0,q.emissive?q.emissive.getHex():0,q.roughness,q.metalness,q.map?q.map.uuid:0,q.bumpMap?q.bumpMap.uuid:0,q.normalMap?q.normalMap.uuid:0,q.side,q.vertexColors].join();(M.get(k)||M.set(k,[]).get(k)).push(c);}
        for(const C of M.values()){if(C.length<3)continue;const P=[],N=[],U=[],I=[],K=[],tc=C.some(c=>c.geometry.attributes.color),v=new THREE.Vector3(),nm=new THREE.Matrix3();let b=0;for(const c of C){c.updateMatrix();nm.getNormalMatrix(c.matrix);const a=c.geometry.attributes,x=c.geometry.index,q=a.position.count;for(let i=0;i<q;i++){v.fromBufferAttribute(a.position,i).applyMatrix4(c.matrix);P.push(v.x,v.y,v.z);v.fromBufferAttribute(a.normal,i).applyMatrix3(nm).normalize();N.push(v.x,v.y,v.z);U.push(a.uv?a.uv.getX(i):0,a.uv?a.uv.getY(i):0);if(tc)K.push(...(a.color?[a.color.getX(i),a.color.getY(i),a.color.getZ(i)]:[1,1,1]));}for(let i=0,m=x?x.count:q;i<m;i++)I.push((x?x.getX(i):i)+b);b+=q;}
          const G_=new THREE.BufferGeometry();G_.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G_.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G_.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));if(tc)G_.setAttribute('color',new THREE.Float32BufferAttribute(K,3));G_.setIndex(I);G_.computeBoundingSphere();const m=new THREE.Mesh(G_,C[0].material);m.castShadow=C[0].castShadow;m.receiveShadow=C[0].receiveShadow;for(const c of C)p.remove(c);p.add(m);n0+=C.length;n1++;}}};
   const _t=V8.tickPoderes;V8.tickPoderes=function(dt){_t(dt);if(L&&!L.length)return;if(!L)L=[...villagers.map(v=>v.g),...residents.map(v=>v.g)].filter(Boolean);for(let i=0;i<3&&L.length;i++)une(L.pop());if(!L.length){for(const g of scene.children.slice())if(g.isGroup&&g!==P.g)une(g,1);V8.unidas=[n0,n1];
        /* miudeza na mão ou no cinto não precisa de sombra própria */for(const v of villagers)v.g&&v.g.traverse(m=>{if(m.isMesh&&!m.isSkinnedMesh){const g=m.geometry;if(!g.boundingSphere)g.computeBoundingSphere();if(g.boundingSphere.radius<.3){m.castShadow=false;m.userData.cs=false;}}});}};}

  let mapa=null,MW=0;const frente=new THREE.Vector3(),ant={x:1e9,z:0,a:9,c:1e9,d:0,f:0,t:null};
  const le=()=>{const c=gU.padrao[1].image;MW=c.width;const d=c.getContext('2d').getImageData(0,0,MW,MW).data;mapa=new Uint8Array(MW*MW);
    /* o maior valor da vizinhança: na dúvida, o tufo vai */for(let y=0;y<MW;y++)for(let x=0;x<MW;x++){let m=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const X=x+i,Y=y+j;if(X<0||Y<0||X>=MW||Y>=MW)continue;const v=d[(Y*MW+X)*4+2];if(v>m)m=v;}mapa[y*MW+x]=m;}};
  const _ts=V8.tickShadow;V8.tickShadow=function(){_ts();if(!V8.grass.visible)return;if(!mapa)le();
    camera.getWorldDirection(frente);const cx=camera.position.x,cz=camera.position.z,uc=gU.uC.value,yaw=Math.atan2(frente.x,frente.z),pad=gU.sp.value===gU.padrao[1];let da=Math.abs(yaw-ant.a);if(da>Math.PI)da=Math.PI*2-da;
    if(da<.07&&Math.hypot(cx-ant.x,cz-ant.z)<.8&&Math.hypot(uc.x-ant.c,uc.y-ant.d)<.8&&Math.abs(camera.fov-ant.f)<2&&ant.t===gU.sp.value)return;
    ant.x=cx;ant.z=cz;ant.a=yaw;ant.c=uc.x;ant.d=uc.y;ant.f=camera.fov;ant.t=gU.sp.value;
    const hl=Math.hypot(frente.x,frente.z),todo=Math.abs(frente.y)>.62,fx=frente.x/(hl||1),fz=frente.z/(hl||1),half=Math.atan(Math.tan(camera.fov*Math.PI/360)*camera.aspect/Math.max(.5,hl))+.17,co=Math.cos(Math.min(3.1,half)),J=gU.gJ.value;V8.capim=[0,0];
    CAMPOS.forEach((C,k)=>{const{src,at,S,IN}=C,o=at.array;let n=0;for(let i=0;i<C.n;i++){const q=i*4;let x=(src[q]-.5)*S,z=(src[q+1]-.5)*S,a=x-uc.x+S*.5,b=z-uc.y+S*.5;x=uc.x+a-S*Math.floor(a/S)-S*.5;z=uc.y+b-S*Math.floor(b/S)-S*.5;
        const dC=Math.hypot(x-uc.x,z-uc.y);if(dC>S*.5+.8||dC<IN-6)continue;
        if(!todo){const ex=x-cx,ez=z-cz,d=Math.hypot(ex,ez);if(d>3.5&&(ex*fx+ez*fz)/d<co)continue;}
        if(pad){const u=Math.floor(((x-J.x)/J.z+.5)*MW),v=Math.floor(((z-J.y)/J.z+.5)*MW);if(u>=0&&v>=0&&u<MW&&v<MW&&src[q+2]*.92+.06>mapa[v*MW+u]/255*1.15+.03)continue;}
        /* perto da borda do passo de refresco fica uma folga: .8 m e 4 graus */
        const w=n*4;o[w]=src[q];o[w+1]=src[q+1];o[w+2]=src[q+2];o[w+3]=src[q+3];n++;}
      C.m.geometry.instanceCount=n;at.clearUpdateRanges&&at.clearUpdateRanges();at.addUpdateRange&&at.addUpdateRange(0,Math.max(4,n*4));at.needsUpdate=true;V8.capim[k]=n;});
    filtra(cx,cz,fx,fz,co,todo);};
}
