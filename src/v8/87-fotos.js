/* ---------- V8.87 — A OBRA SOBE AOS POUCOS ----------
   compileAsync prepara todos os materiais de uma vez, o que prende o jogo; e não envia as texturas, que então sobem todas à placa
   no primeiro quadro em que a cidade aparece, o que o congela. V8.aquece faz as duas coisas, e envia a geometria, quadro a quadro: chamar no lugar do
   compileAsync, com tudo já na raiz, e antes de raiz.visible=true. */
{
  const quadro=()=>new Promise(r=>{const t=setTimeout(r,250);requestAnimationFrame(()=>{clearTimeout(t);r();});});/* com a janela escondida não há quadro: o relógio garante o fim */
  /* as fotos soltas do material e as que onBeforeCompile pôs nos uniformes */
  const fotosDe=raiz=>{const P=renderer.properties,ms=new Set(),L=new Set(),poe=x=>{if(Array.isArray(x))x.forEach(poe);else if(x&&x.isTexture&&!x.isRenderTargetTexture&&!x.isVideoTexture&&x.version>0&&x.image&&P.get(x).__version!==x.version)L.add(x);};
    raiz.traverse(o=>{if(o.material)for(const m of[].concat(o.material))ms.add(m);});
    for(const m of ms){for(const k in m)poe(m[k]);for(const u of[P.get(m).uniforms,m.uniforms])if(u)for(const k in u)u[k]&&poe(u[k].value);}return[...L];};
  /* um exemplar de cada programa: o mesmo material muda de programa se a malha é instanciada, tem cor por vértice com alfa ou tangente */
  const exemplares=raiz=>{const V=new Map();raiz.traverse(o=>{if(!o.material)return;const a=o.geometry&&o.geometry.attributes||{},k=[o.isInstancedMesh?1:0,o.instanceColor?1:0,o.isSkinnedMesh?1:0,a.color?a.color.itemSize:0,a.tangent?1:0].join();
      for(const m of[].concat(o.material)){const c=m.uuid+k;if(!V.has(c))V.set(c,o);}});return new Set(V.values());};
  /* com a tela de carga aberta ninguém está andando: cada quadro pode trabalhar mais, e a espera encolhe */
  const cota=(calma)=>V8.montaChao?45:calma;
  V8.aquece=async raiz=>{const t0=performance.now();let n=0,u=0;for(const o of exemplares(raiz)){if(!V8.montaChao||performance.now()-u>45){await quadro();u=performance.now();}try{renderer.compile(o,camera,scene);}catch(e){}n++;}
    await quadro();try{await renderer.compileAsync(raiz,camera,scene);}catch(e){}const t=performance.now()-t0|0;return[n,t,...await V8.sobeFotos(raiz),...await V8.sobeMalhas(raiz)];};
  /* antes de abrir a passagem: o que está à volta de quem chega sobe inteiro, e todo programa pedido termina de compilar.
     O three só confere o programa no primeiro desenho, e a espera (até 340 ms num quadro) caía na cara de quem virava a câmera */
  const quentes=new WeakSet();V8.aquecePerto=async(x,z,R=320)=>{const t0=performance.now(),L=[],v=new THREE.Vector3(),anda=o=>{if(!o.visible)return;if((o.isMesh||o.isPoints)&&o.geometry&&!quentes.has(o)){const g=o.geometry;if(!g.boundingSphere)try{g.computeBoundingSphere();}catch(e){}const b=o.boundingSphere||g.boundingSphere;if(b){v.copy(b.center).applyMatrix4(o.matrixWorld);if(Math.hypot(v.x-x,v.z-z)<R+b.radius){quentes.add(o);L.push(o);}}}for(const c of o.children)anda(c);};
    anda(scene);const feixe={traverse:f=>L.forEach(f),traverseVisible:f=>L.forEach(f)};let u=performance.now();const vez=async()=>{if(performance.now()-u>45){await quadro();u=performance.now();}};
    const tc=performance.now(),C=V8.corposPerto?await V8.corposPerto(x,z,vez):0,dc=performance.now()-tc|0;for(const o of exemplares(feixe)){await vez();try{renderer.compile(o,camera,scene);}catch(e){}}
    const t1=performance.now();for(const p of renderer.info.programs){while(p.isReady&&!p.isReady()&&performance.now()-t0<6000){await quadro();u=performance.now();}await vez();try{p.getUniforms();p.getAttributes();}catch(e){console.warn('programa',e);}}
    const t2=performance.now(),F=await V8.sobeFotos(feixe),M=await V8.sobeMalhas(feixe);V8.pertoMs=[C,dc,L.length,t1-t0|0,t2-t1|0,F[1],M[1]];return V8.pertoMs;};
  /* no máximo duas por quadro; a segunda só se a primeira foi leve */
  V8.sobeFotos=async raiz=>{const L=fotosDe(raiz),t0=performance.now();let pior=0;
    for(let i=0;i<L.length;){await quadro();const a=performance.now();let d=0;for(let n=0;(n<2||V8.montaChao)&&i<L.length&&d<cota(6);n++){try{renderer.initTexture(L[i]);}catch(e){console.warn('foto',e);}i++;d=performance.now()-a;}pior=Math.max(pior,d);}
    return[L.length,performance.now()-t0|0,+pior.toFixed(1)];};
  /* a geometria sobe sem ser desenhada: malhas de empréstimo, com a faixa de desenho zerada, num alvo de um pixel. O detalhe de
     perto (lod 0) fica de fora, para não encher a memória com a cidade inteira; ele sobe quando alguém chega, como antes */
  V8.sobeMalhas=async raiz=>{const t0=performance.now(),L=[],vistas=new Set();raiz.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||o.userData.lod===0)return;const k=o.isInstancedMesh?o:o.geometry;if(!vistas.has(k)){vistas.add(k);L.push(o);}});
    const cena=new THREE.Scene(),cam=new THREE.PerspectiveCamera(),mat=new THREE.MeshBasicMaterial(),alvo=new THREE.WebGLRenderTarget(1,1);let pior=0;
    try{for(let i=0;i<L.length;){await quadro();const a=performance.now();let d=0;
        while(i<L.length&&d<cota(5)){const F=[];for(let n=0;n<4&&i<L.length;n++,i++){const o=L[i],g=o.geometry,m=o.isInstancedMesh?new THREE.InstancedMesh(g,mat,0):new THREE.Mesh(g,mat);if(o.isInstancedMesh){m.instanceMatrix=o.instanceMatrix;m.instanceColor=o.instanceColor;}
            m.frustumCulled=false;F.push([g,g.drawRange.start,g.drawRange.count]);cena.add(m);}
          const antes=renderer.getRenderTarget();for(const[g]of F)g.setDrawRange(0,0);
          try{renderer.setRenderTarget(alvo);V8.renderCru.call(renderer,cena,cam);}finally{renderer.setRenderTarget(antes);for(const[g,s,c]of F)g.setDrawRange(s,c);cena.clear();}
          d=performance.now()-a;}pior=Math.max(pior,d);}
    }catch(e){console.warn('malhas',e);}finally{mat.dispose();alvo.dispose();}
    return[L.length,performance.now()-t0|0,+pior.toFixed(1)];};
  /* Mostrar a obra de uma vez é de propósito (medido em 24/12/2026): a placa prepara os materiais do primeiro desenho em paralelo.
     Em fatias de peças, ou um material por quadro, vários quadros seguidos travam e a soma piora. */
}
