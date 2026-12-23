/* ---------- V8.43b — SALMOURA, A DO SAL: A OBRA ----------
   A cidade aprovada (previas/salmoura), guardada como formas únicas e listas de cópias, em três níveis de
   detalhe. Aqui se escolhe o nível de cada objeto pela distância e se junta o que é igual num desenho só. */
{
  const S=V8.salmoura,{OX,OZ,lo,mu}=S,AG=-6,hyp=Math.hypot,{ss,clamp}=V8,V3=(x,y,z)=>new THREE.Vector3(x,y,z);
  V8.salJ=V8.salJ||{value:0};
  const raiz=new THREE.Group();raiz.userData.keep=true;raiz.position.set(OX,AG,OZ);raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);S.grupo=raiz;
  const NL=6,U={luz:{value:[...Array(NL)].map(()=>new THREE.Vector4(0,-99,0,0))},noite:{value:0},forca:{value:1},t:{value:0},mare:{value:0}};
  /* barco parado balança na placa: cada peça leva o centro e a fase do seu barco (aP); fase zero é obra firme */
  const boia=s=>{s.uniforms.uT=U.t;s.uniforms.uMa=U.mare;s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
       attribute vec3 aP;uniform float uT,uMa;vec3 bal(vec3 w){if(aP.z==0.)return w;float f=aP.z,x=w.x-aP.x,z=w.z-aP.y,a=sin(uT*.9+f)*.020+sin(uT*1.7+f*2.3)*.008,b=sin(uT*.75+f*1.9)*.016;return w+vec3(-w.y*a,x*a+z*b+uMa+sin(uT*.62+f*1.7)*.03,-w.y*b);}`).replace('#include <project_vertex>',`vec4 mvPosition=vec4(transformed,1.);
       #ifdef USE_INSTANCING
       mvPosition=instanceMatrix*mvPosition;
       #endif
       mvPosition.xyz=bal(mvPosition.xyz);mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`);};
  const TX={},LIM=[11,42],SOMBRA=new Set(['alcatrao','alcatraoP','telhinha','telhaP','viga','vigaS','pisoP','estaca','casco','lona','barril','cais','caisP']);let O=null,fase=0;S.U=U;
  /* ================= MATERIAIS ================= */
  /* o ruído da prévia fazia 8 sorteios por leitura, por pixel (65 ms por quadro no M1); aqui os sorteios já vêm numa tabela 3D */
  const NZ=(()=>{const n=64,d=new Uint8Array(n*n*n);let a=90210;for(let i=0;i<d.length;i++){a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;d[i]=(t^t>>>14)>>>24;}const t=new THREE.Data3DTexture(d,n,n,n);t.format=THREE.RedFormat;t.type=THREE.UnsignedByteType;t.minFilter=t.magFilter=THREE.LinearFilter;t.wrapS=t.wrapT=t.wrapR=THREE.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true;return{value:t};})();
  const semCalculo=g=>{const a=g.indexOf('float vn(vec3 p)'),b=g.indexOf('float fb(vec3 p)');if(a<0||b<a)throw new Error('ruído mudou de forma na prévia');return g.slice(0,a)+'uniform highp sampler3D nz3;float vn(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return texture(nz3,(i+f+.5)/64.).r;}\n'+g.slice(b);};
  const fotos=async(A,F)=>{const L=new THREE.TextureLoader(),n=new Set();for(const k in F)for(const t of F[k].t)n.add(t);for(const t of n){const x=await L.loadAsync(A[t]);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=6;x.colorSpace=/_c$/.test(t)?THREE.SRGBColorSpace:THREE.NoColorSpace;TX[t]=x;}};
  const LAMP=`uniform vec4 lz[${NL}];uniform float uFo;`,SOMA=`if(uFo>.01){vec3 s=vec3(0.);for(int i=0;i<${NL};i++){vec3 d=lz[i].xyz-vP;float q=dot(d,d);s+=lz[i].w*max(.18,dot(normalize(d),vNW)*.6+.4)/(1.+q*.24)*smoothstep(330.,90.,q);}totalEmissiveRadiance+=diffuseColor.rgb*s*vec3(1.,.50,.20)*uFo;}`;
  const mat=(q,H)=>{const D=H.F[q.n],m=new THREE.MeshStandardMaterial({roughness:D.r??.9,metalness:D.m||0,side:q.lado});m.name=q.n;
    m.onBeforeCompile=s=>{boia(s);s.uniforms.lz=U.luz;s.uniforms.uFo=U.forca;s.uniforms.nz3=NZ;let dec='';for(const t of D.t){s.uniforms['t_'+t]={value:TX[t]};dec+=`uniform sampler2D t_${t};`;const n=t.replace(/_[cnr]$/,'');if(!dec.includes('m_'+n+';')){s.uniforms['m_'+n]={value:V3(...H.MED[n])};dec+=`uniform vec3 m_${n};`;}}
      s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
       varying vec3 vP,vNW,vL,vC,vO,vNO,vS;varying float vR,vB;varying vec2 vU;attribute float aR;attribute vec3 aC;`).replace('#include <begin_vertex>',`#include <begin_vertex>
       mat4 W=mat4(1.);
       #ifdef USE_INSTANCING
       W=instanceMatrix;
       #endif
       vP=(W*vec4(position,1.)).xyz;vNW=normalize(mat3(W)*normal);vS=vec3(length(W[0].xyz),length(W[1].xyz),length(W[2].xyz));vO=position;vNO=normal;vL=position*vS;vR=aR;vC=aC;vB=W[3].y;vU=uv;`);
      s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
       varying vec3 vP,vNW,vL,vC,vO,vNO,vS;varying float vR,vB;varying vec2 vU;${dec}${LAMP}${semCalculo(H.GL)}
       float gH,gR,gM,gK;vec2 gU;vec3 gN;`).replace('#include <map_fragment>',`${q.n==='brejo'?'if(vP.z<-2.&&(vP.x>-104.||vP.z<-43.))discard;':''}vec3 c=vec3(.5),NT=vec3(0.,0.,1.);vec2 UVT=vec2(0.);float NK=0.,H=0.,rg=roughness,mt=metalness;
       {${D.g}}
       diffuseColor.rgb=max(c,vec3(0.));gH=H;gR=clamp(rg,.05,1.);gM=mt;gU=UVT;gN=NT;gK=NK;`).replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <metalnessmap_fragment>','float metalnessFactor=gM;')
       .replace('#include <normal_fragment_maps>',`{vec3 N0=normal,e0=dFdx(-vViewPosition),e1=dFdy(-vViewPosition);vec2 s0=dFdx(gU),s1=dFdy(gU);vec3 a1=cross(e1,N0),a0=cross(N0,e0),TT=a1*s0.x+a0*s1.x,BB=a1*s0.y+a0*s1.y;float de=max(dot(TT,TT),dot(BB,BB)),sc=de<=0.?0.:inversesqrt(de);
        vec3 nn=gN;nn.xy*=gK*faceDirection;if(de>0.)normal=normalize(TT*(nn.x*sc)+BB*(nn.y*sc)+N0*max(nn.z,.2));
        vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float d2=dot(dx,r1),a=dFdx(gH),b=dFdy(gH),lim=length(dx)+length(dy);a=clamp(a,-lim*.6,lim*.6);b=clamp(b,-lim*.6,lim*.6);normal=normalize(abs(d2)*normal+sign(d2)*(a*r1+b*r2));}`)
       .replace('#include <emissivemap_fragment>',SOMA);};
    m.customProgramCacheKey=()=>'sal'+q.n+q.lado;return m;};
  const direto=async(q,im)=>{const f=async(i,s)=>{if(!(i>=0))return null;const t=new THREE.Texture(await createImageBitmap(im[i],{imageOrientation:q.fl?'flipY':'none'}));t.flipY=false;t.wrapS=t.wrapT=THREE.RepeatWrapping;if(s)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t;};
    const m=new THREE.MeshStandardMaterial({map:await f(q.map,1),normalMap:await f(q.nor),roughness:q.ro,metalness:q.me,opacity:q.op,transparent:q.tr,alphaTest:q.at||0,side:q.lado,depthWrite:q.dw!==false});m.onBeforeCompile=boia;m.name=q.n;m.color.fromArray(q.cor);if(q.em)m.emissive.fromArray(q.em);m.emissiveIntensity=q.ei;m.userData.ei=q.ei;return m;};
  /* ================= ABRIR O PACOTE ================= */
  const respira=()=>new Promise(r=>setTimeout(r,0));
  S.monta=()=>{if(fase)return S.pronta;fase=1;const t0=performance.now();return S.pronta=(async()=>{const A=await __pacote('salmoura'),b=(t=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;})(A.obra),n=new DataView(b.buffer).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n)));
      const z=new Uint8Array(await new Response(new Blob([b.subarray(4+n,4+n+H.gz)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());let q0=0;
      const le=(K,N)=>{const w=K.BYTES_PER_ELEMENT,o=new Uint8Array(N*w);for(let y=0;y<w;y++){const s=q0+y*N;for(let i=0;i<N;i++)o[i*w+y]=z[s+i];}q0+=N*w;return new K(o.buffer);};
      const p=le(Float32Array,H.V*3),nn=le(Int8Array,H.V*3);await respira();const uv=le(Float32Array,H.V*2),co=le(Float32Array,H.C),ix=le(Uint32Array,H.I);await respira();const m=le(Float32Array,H.N*12),r=le(Uint8Array,H.N),cc=le(Uint8Array,H.N*3);await respira();
      let o1=4+n+H.gz;const im=H.img.map(l=>{const x=new Blob([b.slice(o1,o1+l)]);o1+=l;return x;});await fotos(A,H.F);const M=[];for(const q of H.M)M.push(q.k?mat(q,H):await direto(q,im));
      /* matrizes inteiras, já no formato da placa */const N=H.N,MT=new Float32Array(N*16),pl=[0,1,2,4,5,6,8,9,10,12,13,14];for(let i=0;i<N;i++){for(let d=0;d<12;d++)MT[i*16+pl[d]]=m[d*N+i];MT[i*16+15]=1;if((i&32767)===32767)await respira();}
      const RR=new Float32Array(N),CC=new Float32Array(N*3);for(let i=0;i<N;i++)RR[i]=r[i]/255;for(let i=0;i<N*3;i++)CC[i]=cc[i]/255*H.cmax;
      /* formas: as repetidas viram geometria própria; as únicas vão para uma malha por material, com índice que muda */
      const G=[];{let v=0,i=0,k=0;for(const[V,I,c,u,t]of H.G){G.push({V,I,c,u,v,i,k});v+=V;i+=I;if(c)k+=V*3;}}
      const nf=(a,n)=>{const f=new Float32Array(n);for(let i=0;i<n;i++)f[i]=nn[a+i]/127;return f;};
      const chaves=new Map(),uni=new Map();for(const e of H.O){const P=e.o.boia?[e.p[0],e.p[2],1+Math.abs(e.p[0]*1.7+e.p[2]*2.9)%6]:null;for(let l=0;l<3;l++)if(typeof e.L[l]==='number')e.L[l]=e.L[e.L[l]];for(const L of new Set(e.L))for(const g of L){g.P=P;const[gi,mi,a,k]=g,q=G[gi];if(q.u){let d=uni.get(mi);if(!d)uni.set(mi,d={mi,v:0,i:0,l:[]});g.d=d;g.b=[];for(let j=0;j<k;j++){g.b.push([d.v,d.i,q,a+j,P]);d.v+=q.V;d.i+=q.I||q.V;}d.l.push(...g.b);}
          else{const c=gi+'|'+mi;let d=chaves.get(c);if(!d)chaves.set(c,d={gi,mi,g:null,o:null,cap:0,sig:''});g.d=d;}}}
      await respira();
      for(const d of uni.values()){const P=new Float32Array(d.v*3),Nn=new Float32Array(d.v*3),Uu=new Float32Array(d.v*2),R=new Float32Array(d.v),C=new Float32Array(d.v*3),Ba=new Float32Array(d.v*3);d.I=new Uint32Array(d.i);const M4=new THREE.Matrix4(),n3=new THREE.Matrix3(),w=V3(0,0,0);
        for(const[v,i,q,a,bp]of d.l){if(bp)for(let j=0;j<q.V;j++)Ba.set(bp,(v+j)*3);M4.fromArray(MT,a*16);n3.getNormalMatrix(M4);for(let j=0;j<q.V;j++){w.fromArray(p,(q.v+j)*3).applyMatrix4(M4).toArray(P,(v+j)*3);w.set(nn[(q.v+j)*3],nn[(q.v+j)*3+1],nn[(q.v+j)*3+2]).applyMatrix3(n3).normalize().toArray(Nn,(v+j)*3);Uu[(v+j)*2]=uv[(q.v+j)*2];Uu[(v+j)*2+1]=uv[(q.v+j)*2+1];R[v+j]=RR[a];for(let e=0;e<3;e++)C[(v+j)*3+e]=q.c?co[q.k+j*3+e]:CC[a*3+e];}
          if(q.I)for(let j=0;j<q.I;j++)d.I[i+j]=v+ix[q.i+j];else for(let j=0;j<q.V;j++)d.I[i+j]=v+j;}
        const g=new THREE.BufferGeometry();for(const[k,a,s]of[['position',P,3],['normal',Nn,3],['uv',Uu,2],['aR',R,1],['aC',C,3],['aP',Ba,3]])g.setAttribute(k,new THREE.BufferAttribute(a,s));d.ib=new THREE.BufferAttribute(new Uint32Array(d.i),1);d.ib.setUsage(THREE.DynamicDrawUsage);g.setIndex(d.ib);g.setDrawRange(0,0);d.o=new THREE.Mesh(g,M[d.mi]);prepara(d.o);await respira();}
      S.mapa&&S.mapa();await respira();O={H,M,G,MT,RR,CC,p,uv,co,ix,nf,chaves,uni};nivela(true);
      try{raiz.visible=true;await renderer.compileAsync(raiz,camera,scene);}catch(e){}V8.salmouraPronta=1;S.ms=performance.now()-t0;S.lampadas=H.luz;halo(H.luz.filter(l=>typeof l[4]!=='string'));})().catch(e=>{console.error('Salmoura',e);S.erro=String(e&&e.stack||e);});};
  /* primeiro só a profundidade: tábua atrás de tábua deixa de ser pintada, e cada pixel paga o material uma vez */
  const PRE=new Map(),preM=l=>{let m=PRE.get(l);if(!m){m=new THREE.MeshBasicMaterial({colorWrite:false,side:l,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:2});m.userData.v8a=true;m.name='salPre';m.onBeforeCompile=boia;PRE.set(l,m);}return m;};S.pre=PRE;
  const antes=o=>{const m=o.material;if(m.transparent||m.alphaTest>0||m.name==='brejo')return;let p;if(o.isInstancedMesh){p=new THREE.InstancedMesh(o.geometry,preM(m.side),1);p.instanceMatrix=o.instanceMatrix;p.count=o.count;}else p=new THREE.Mesh(o.geometry,preM(m.side));p.frustumCulled=false;p.matrixAutoUpdate=false;p.renderOrder=-20;p.castShadow=p.receiveShadow=false;p.userData.keep=true;o.userData.pre=p;raiz.add(p);};
  const prepara=o=>{const n=o.material.name;o.frustumCulled=false;o.matrixAutoUpdate=false;o.castShadow=SOMBRA.has(n);o.receiveShadow=true;o.userData.keep=true;raiz.add(o);antes(o);};
  const forma=d=>{const q=O.G[d.gi],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(O.p.slice(q.v*3,(q.v+q.V)*3),3));g.setAttribute('normal',new THREE.BufferAttribute(O.nf(q.v*3,q.V*3),3));g.setAttribute('uv',new THREE.BufferAttribute(O.uv.slice(q.v*2,(q.v+q.V)*2),2));if(q.c)g.setAttribute('aC',new THREE.BufferAttribute(O.co.slice(q.k,q.k+q.V*3),3));if(q.I)g.setIndex(new THREE.BufferAttribute(q.V<65536?new Uint16Array(O.ix.slice(q.i,q.i+q.I)):O.ix.slice(q.i,q.i+q.I),1));d.c=q.c;return g;};
  /* ================= NÍVEL DE CADA OBJETO ================= */
  const olho=V3(1e9,0,0),lc=V3(0,0,0);
  const nivela=tudo=>{const L=new Map();let mudou=tudo;for(const e of O.H.O){const d=hyp(e.p[0]-lc.x,e.p[1]-lc.y,e.p[2]-lc.z)-e.r,f=e.o.f||1,h=e.nv===undefined?0:1.5;let n=d<LIM[0]*f+(e.nv===0?h:0)?0:d<LIM[1]*f+(e.nv===1?3:0)?1:2;if(e.o.ate&&d>e.o.ate)n=3;if(n!==e.nv){e.nv=n;mudou=true;}}if(!mudou)return;
    for(const e of O.H.O){if(e.nv>2)continue;for(const g of e.L[e.nv]){let l=L.get(g.d);if(!l)L.set(g.d,l=[]);l.push(g);}}
    for(const d of O.uni.values()){const l=L.get(d)||[],s=l.map(g=>g[2]).join();if(s===d.sig)continue;d.sig=s;let k=0;for(const g of l)for(const[,i,q]of g.b){const c=q.I||q.V;d.ib.array.set(d.I.subarray(i,i+c),k);k+=c;}d.o.geometry.setDrawRange(0,k);d.ib.clearUpdateRanges&&d.ib.clearUpdateRanges();d.ib.addUpdateRange&&d.ib.addUpdateRange(0,k);d.ib.needsUpdate=true;d.o.visible=k>0;}
    for(const d of O.chaves.values()){const l=L.get(d)||[],s=l.map(g=>g[2]).join();if(s===d.sig)continue;d.sig=s;let k=0;for(const g of l)k+=g[3];if(!k){if(d.o)d.o.visible=false;continue;}
      if(k>d.cap){const cap=Math.ceil(k*1.35)+4;if(d.o){raiz.remove(d.o);if(d.o.userData.pre)raiz.remove(d.o.userData.pre);d.o.dispose();d.o.geometry.dispose();}const g=forma(d);g.setAttribute('aR',new THREE.InstancedBufferAttribute(new Float32Array(cap),1));if(!d.c)g.setAttribute('aC',new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3));g.setAttribute('aP',new THREE.InstancedBufferAttribute(new Float32Array(cap*3),3));d.o=new THREE.InstancedMesh(g,O.M[d.mi],cap);d.cap=cap;prepara(d.o);}
      const o=d.o,a=o.geometry.attributes;let i=0;for(const g of l){const b=g[2],c=g[3];if(g.P)for(let j=0;j<c;j++)a.aP.array.set(g.P,(i+j)*3);else a.aP.array.fill(0,i*3,(i+c)*3);o.instanceMatrix.array.set(O.MT.subarray(b*16,(b+c)*16),i*16);a.aR.array.set(O.RR.subarray(b,b+c),i);if(!d.c)a.aC.array.set(O.CC.subarray(b*3,(b+c)*3),i*3);i+=c;}
      o.count=k;o.visible=true;o.instanceMatrix.needsUpdate=true;a.aR.needsUpdate=a.aP.needsUpdate=true;if(!d.c)a.aC.needsUpdate=true;}
    for(const M of[O.uni,O.chaves])for(const d of M.values()){const p=d.o&&d.o.userData.pre;if(p){p.visible=d.o.visible;if(d.o.isInstancedMesh)p.count=d.o.count;}}};
  S.nivel=(a,b)=>{if(a){LIM[0]=a;LIM[1]=b;}if(O)nivela(true);return LIM;};
  /* ================= FAROL, FOGO E MASTRO ================= */
  const fx=OX+S.P.FAROL.u,fz=OZ+S.P.FAROL.v,topo=AG+S.P.N.farol+S.P.FAROL.topo+1.1,haloT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);for(const[k,a]of[[0,1],[.06,.55],[.16,.22],[.4,.06],[1,0]])q.addColorStop(k,'rgba(255,255,255,'+a+')');g.fillStyle=q;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);})();
  const fM=new THREE.MeshBasicMaterial({color:0xffb040,fog:false});fM.userData.v8a=true;const fLuz=new THREE.Mesh(new THREE.SphereGeometry(.34,12,10),fM);fLuz.position.set(fx,topo,fz);
  const fHalo=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));fHalo.material.userData.v8a=true;fHalo.renderOrder=6;fHalo.frustumCulled=false;for(const o of[fLuz,fHalo]){o.userData.keep=true;o.userData.tag='salmoura';scene.add(o);}
  {const{M4,peca,eixo,madF,bloco}=V8.oficina,f=S.fogo,x=OX+f.u,z=OZ+f.v,y=AG+S.K.piso(f.u,f.v),pe=[],ma=[];for(let k=0;k<11;k++){const a=k/11*6.283;pe.push([bloco[k%5],M4(x+Math.cos(a)*.66,y+.10,z+Math.sin(a)*.66,0,-a,0,.34,.26,.3),1.1]);}pe.push([new THREE.CircleGeometry(.8,16).rotateX(-Math.PI/2),M4(x,y+.03,z),.35]);
   for(let k=0;k<4;k++){const c=Math.cos(k*1.6),s=Math.sin(k*1.6),a=V3(x-c*.42,y+.1,z-s*.42),b=V3(x+c*.12,y+.42,z+s*.12);ma.push([peca(a.distanceTo(b),.12,.12,{n:1,q:1,e:.01}),eixo(a,b,V3(0,1,0)),.35]);}
   for(const o of[V8.junta(pe,V8.rockM,'salmouraFogo',false),V8.junta(ma,madF,'salmouraFogo',false)]){if(!o.parent)scene.add(o);o.userData.keep=true;}S.blocos.push({id:'fogo',u:f.u,v:f.v,ry:0,w:1.3,d:1.3,r:1.2,y0:S.K.piso(f.u,f.v)-.2,y1:S.K.piso(f.u,f.v)+.8});addInteract('vila',x,z,2.6,'Aquecer-se no fogo da praça',()=>restAt(x,z,'o fogo de Salmoura'));}
  {const[x,z]=mu(S.P.MASTRO.u,S.P.MASTRO.v);addInteract('vila',x,z,2.4,'Ler o mastro das contas',()=>showDialogue('O mastro das contas','Uma tabuinha por nome, uma por ano. Em todas, a mesma palavra: acidente. A última ainda está sem nome, e já foi pregada.'));}
  addInteract('vila',OX+.6,2206,2.6,'Chamar alguém',()=>showDialogue('Salmoura','Uma janela apaga. Depois outra. Alguém, do lado de dentro, conta até três e tranca a porta.'),{cond:()=>V8.trancada()});
  {const{x,z}=S.capela;addInteract('vila',x+4.6,z-8.2,2.2,'Ouvir a capela',()=>{V8.tocaSino&&V8.tocaSino(x,z,.5);showDialogue('A capela dos afogados','A água entra e sai pela porta, devagar, como quem respira. O sino bate sem ninguém. Lá dentro, riscados na parede, nomes. Um deles ainda pinga.');});}
  /* halo de cada lampião de rua: à noite, é por eles que se lê a cidade de longe */
  let HA=null;const halo=L=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(L.flatMap(l=>[l[0],l[1],l[2]]),3));HA=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:{no:{value:0}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:'uniform float no;varying float a;void main(){vec4 c=modelViewMatrix*vec4(position,1.);c.z+=.35;a=no*smoothstep(.6,5.,-c.z)*exp(-max(0.,-c.z-60.)*.004);gl_Position=projectionMatrix*c;gl_PointSize=clamp(1500./max(.5,-c.z),5.,380.);}',fragmentShader:'varying float a;void main(){float r=length(gl_PointCoord-.5)*2.,b=exp(-r*r*7.)*.34+exp(-r*r*60.)*.9;gl_FragColor=vec4(vec3(1.,.42,.10)*b*a*smoothstep(1.,.7,r),1.);}'}));HA.material.userData.v8a=true;HA.userData.keep=true;HA.frustumCulled=false;raiz.add(HA);};
  /* ================= TEMPO ================= */
  (V8.obras=V8.obras||[]).push({perto:(x,z)=>hyp(x-OX,z-OZ-60)<330,monta:()=>S.monta(),pronta:()=>!!V8.salmouraPronta||!!S.erro});
  let un=0,tt=0,tf=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const d=player.zone==='vila'?hyp(player.pos.x-OX,player.pos.z-OZ-60):1e9;if(d<900&&!fase)S.monta();
    {const v=d<1700;fLuz.visible=fHalo.visible=v;if(v){tf+=dt;const no=clamp(ss(16.4,18.6,dayCycle.hour)+ss(7.4,5.8,dayCycle.hour),0,1),c=tf%9,pis=ss(0,.5,c)*ss(3.6,3.0,c)+ss(4.2,4.7,c)*ss(6.2,5.6,c);fM.color.setRGB(1,.66,.24).multiplyScalar(.25+(.9+.8*no)*pis);fHalo.material.color.setRGB(1,.40,.07).multiplyScalar(1+1.2*no);fHalo.material.opacity=(.35+.5*no)*pis*Math.exp(-Math.max(0,d-60)*.0016);fHalo.scale.setScalar(V8.mix(14,90,clamp(d/900,0,1)));fHalo.position.copy(fLuz.position);}}
    raiz.visible=!!O&&d<1500;V8.salJ.value=raiz.visible?1:0;if(!raiz.visible)return;tt+=dt;un-=dt;camera.updateMatrixWorld();raiz.worldToLocal(lc.setFromMatrixPosition(camera.matrixWorld));if(un<=0&&olho.distanceTo(lc)>1.6){un=.25;olho.copy(lc);nivela();}
    const no=clamp(ss(16.4,18.6,dayCycle.hour)+ss(7.4,5.8,dayCycle.hour),0,1);U.noite.value=no;U.t.value=tt;if(HA){HA.visible=no>.02;HA.material.uniforms.no.value=no;}const casa=S.casasDentro&&S.casasDentro.some(q=>q.vis&&q.dentro(player.pos.x,player.pos.z,1));U.forca.value=casa?.9+1.9*no:2.85*no;for(const m of O.M)if(m.userData.ei!==undefined){if(m.name==='vidro'){m.emissive.setRGB(1,.46,.15);m.emissiveIntensity=.05+.85*no;}else if(/chama|brasa/.test(m.name))m.emissiveIntensity=m.userData.ei*(.5+.7*no);}
    const L=O.H.luz.filter(l=>typeof l[4]!=='string'||hyp(l[0]-lc.x,l[2]-lc.z)<12).map(l=>[l,hyp(l[0]-lc.x,l[1]-lc.y,l[2]-lc.z)]).sort((a,b)=>a[1]-b[1]);U.luz.value.forEach((v,i)=>{const l=L[i]&&L[i][0];if(l)v.set(l[0],l[1],l[2],l[3]*(.93+.07*Math.sin(tt*8+i*2.1)));else v.w=0;});};
}
