/* ---------- MENOS CHAMADAS: PEÇAS DO MESMO MATERIAL VIRAM UMA ----------
   Os lotes (30) fundem o que existe quando a vila fica pronta. O que nasce depois ou se mexe
   ficava de fora, peça por peça: a folha de cada porta tinha seis tábuas e ferragens, cada vulto da
   névoa quatro partes, cada coisa caída no chão o modelo inteiro da mão. Aqui as peças de um mesmo
   grupo que dividem o material viram uma malha só, no espaço do grupo; o grupo continua se mexendo
   inteiro (porta que abre, item que cai). As originais ficam escondidas, não removidas. */
{
  const _m=new THREE.Matrix4(),_i=new THREE.Matrix4(),_n=new THREE.Matrix3(),_v=new THREE.Vector3();
  const fundir=(raiz,sombra)=>{if(!raiz||raiz.userData.fundido)return 0;raiz.userData.fundido=true;raiz.updateMatrixWorld(true);_i.copy(raiz.matrixWorld).invert();
    const G=new Map();raiz.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||Array.isArray(o.material)||!o.visible||o.children.length||o.userData.naoFunde)return;
      const g=o.geometry;if(!g||!g.attributes.position||g.morphAttributes&&Object.keys(g.morphAttributes).length)return;
      for(let p=o.parent;p&&p!==raiz;p=p.parent)if(!p.visible)return;
      const k=o.material.uuid+(o.castShadow?'s':'')+(o.receiveShadow?'r':'');let l=G.get(k);if(!l)G.set(k,l=[]);l.push(o);});
    let poupou=0;
    for(const l of G.values()){if(l.length<2)continue;
      let nv=0,ni=0;const uv=l.every(o=>o.geometry.attributes.uv),cor=l.every(o=>o.geometry.attributes.color);
      for(const o of l){const g=o.geometry;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count;}
      const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=uv?new Float32Array(nv*2):null,C=cor?new Float32Array(nv*3):null,I=nv>65535?new Uint32Array(ni):new Uint16Array(ni);let b=0,q=0;
      for(const o of l){const g=o.geometry,a=g.attributes,n=a.position.count;_m.multiplyMatrices(_i,o.matrixWorld);_n.getNormalMatrix(_m);const inv=_m.determinant()<0;
        for(let k=0;k<n;k++){_v.fromBufferAttribute(a.position,k).applyMatrix4(_m);P[(b+k)*3]=_v.x;P[(b+k)*3+1]=_v.y;P[(b+k)*3+2]=_v.z;
          if(a.normal){_v.fromBufferAttribute(a.normal,k).applyMatrix3(_n).normalize();N[(b+k)*3]=_v.x;N[(b+k)*3+1]=_v.y;N[(b+k)*3+2]=_v.z;}
          if(U){U[(b+k)*2]=a.uv.getX(k);U[(b+k)*2+1]=a.uv.getY(k);}
          if(C){C[(b+k)*3]=a.color.getX(k);C[(b+k)*3+1]=a.color.getY(k);C[(b+k)*3+2]=a.color.getZ(k);}}
        const ix=g.index,c=ix?ix.count:n;for(let k=0;k<c;k+=3){const A=ix?ix.getX(k):k,B=ix?ix.getX(k+1):k+1,D=ix?ix.getX(k+2):k+2;I[q+k]=b+A;I[q+k+1]=b+(inv?D:B);I[q+k+2]=b+(inv?B:D);}
        b+=n;q+=c;}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));
      if(U)g.setAttribute('uv',new THREE.BufferAttribute(U,2));if(C)g.setAttribute('color',new THREE.BufferAttribute(C,3));g.setIndex(new THREE.BufferAttribute(I,1));g.computeBoundingSphere();
      const m=new THREE.Mesh(g,l[0].material);m.castShadow=sombra??l[0].castShadow;m.receiveShadow=l[0].receiveShadow;m.userData.keep=true;m.userData.tag='fundido';raiz.add(m);
      for(const o of l)o.visible=false;poupou+=l.length-1;}
    return poupou;};
  V8.fundir=fundir;
  const conta={portas:0,vultos:0,chao:0};V8.fundidos=conta;
  /* portas das casas que abrem e vultos da névoa: uma vez, quando tudo já existe */
  let feito=false,lt=0;
  const _t=V8.tickPoderes;V8.tickPoderes=function(dt){_t(dt);
    if(!feito&&V8.ready){feito=true;
      for(const L of[V8.vilaDentro,V8.salmoura&&V8.salmoura.casasDentro])if(L)for(const q of L)if(q.porta)conta.portas+=fundir(q.porta);
      if(typeof entities!=='undefined')for(const e of entities)if(e.g)conta.vultos+=fundir(e.g);}
    /* o que está no chão para pegar, e o que cai depois de pousar */
    if((lt-=dt)>0)return;lt=.5;
    for(const it of interactables){const g=it.mesh;if(g&&g.isGroup&&!g.userData.fundido)conta.chao+=fundir(g);}
    for(const it of lootDrops){const g=it.mesh;if(!g||g.userData.fundido||!g.isGroup)continue;const q=g.userData.q;if(q&&!q.ok)continue;conta.chao+=fundir(g);}};
}
