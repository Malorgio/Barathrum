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
  /* trabalho longo em fatias: fio() devolve a vez ao jogo quando a fatia passa de 7 ms */
  V8.fio=()=>{let t=performance.now();return()=>performance.now()-t<7?null:quadro().then(()=>{t=performance.now();});};
  V8.bytes=async s=>{const N=1<<20,L=[];let n=0;for(let i=0;i<s.length;i+=N){const a=atob(s.slice(i,i+N)),u=new Uint8Array(a.length);for(let k=0;k<a.length;k++)u[k]=a.charCodeAt(k);L.push(u);n+=u.length;await quadro();}const r=new Uint8Array(n);n=0;for(const u of L){r.set(u,n);n+=u.length;}return r;};
  V8.aquece=async raiz=>{const t0=performance.now();let n=0;for(const o of exemplares(raiz)){await quadro();try{renderer.compile(o,camera,scene);}catch(e){}n++;}
    await quadro();try{await renderer.compileAsync(raiz,camera,scene);}catch(e){}const t=performance.now()-t0|0;return[n,t,...await V8.sobeFotos(raiz),...await V8.sobeMalhas(raiz)];};
  /* no máximo duas por quadro; a segunda só se a primeira foi leve */
  V8.sobeFotos=async raiz=>{const L=fotosDe(raiz),t0=performance.now();let pior=0;
    for(let i=0;i<L.length;){await quadro();const a=performance.now();let d=0;for(let n=0;n<2&&i<L.length&&d<6;n++){try{renderer.initTexture(L[i]);}catch(e){console.warn('foto',e);}i++;d=performance.now()-a;}pior=Math.max(pior,d);}
    return[L.length,performance.now()-t0|0,+pior.toFixed(1)];};
  /* a geometria sobe sem ser desenhada: malhas de empréstimo, com a faixa de desenho zerada, num alvo de um pixel. O detalhe de
     perto (lod 0) fica de fora, para não encher a memória com a cidade inteira; ele sobe quando alguém chega, como antes */
  V8.sobeMalhas=async raiz=>{const t0=performance.now(),L=[],vistas=new Set();raiz.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||o.userData.lod===0)return;const k=o.isInstancedMesh?o:o.geometry;if(!vistas.has(k)){vistas.add(k);L.push(o);}});
    const cena=new THREE.Scene(),cam=new THREE.PerspectiveCamera(),mat=new THREE.MeshBasicMaterial(),alvo=new THREE.WebGLRenderTarget(1,1);let pior=0;
    try{for(let i=0;i<L.length;){await quadro();const a=performance.now();let d=0;
        while(i<L.length&&d<5){const F=[];for(let n=0;n<4&&i<L.length;n++,i++){const o=L[i],g=o.geometry,m=o.isInstancedMesh?new THREE.InstancedMesh(g,mat,0):new THREE.Mesh(g,mat);if(o.isInstancedMesh){m.instanceMatrix=o.instanceMatrix;m.instanceColor=o.instanceColor;}
            m.frustumCulled=false;F.push([g,g.drawRange.start,g.drawRange.count]);cena.add(m);}
          const antes=renderer.getRenderTarget();for(const[g]of F)g.setDrawRange(0,0);
          try{renderer.setRenderTarget(alvo);V8.renderCru.call(renderer,cena,cam);}finally{renderer.setRenderTarget(antes);for(const[g,s,c]of F)g.setDrawRange(s,c);cena.clear();}
          d=performance.now()-a;}pior=Math.max(pior,d);}
    }catch(e){console.warn('malhas',e);}finally{mat.dispose();alvo.dispose();}
    return[L.length,performance.now()-t0|0,+pior.toFixed(1)];};
  /* Mostrar a obra de uma vez é de propósito (medido em 24/12/2026): a placa prepara os materiais do primeiro desenho em paralelo.
     Em fatias de peças, ou um material por quadro, vários quadros seguidos travam e a soma piora. */
}
