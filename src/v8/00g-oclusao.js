/* ---------- V8.00g — RECORTE DO QUE ESTÁ ATRÁS (occlusion culling) ----------
   Medido em 01/01 em Aldermere (5 pontos de rua, 4 direções): de 35% a 70% das chamadas de desenho e de 21% a 63% dos triângulos
   eram de coisas inteiras escondidas atrás de casa e muralha. As maiores: o vale, o trigo e a mata das estradas do lado de fora dos muros.
   Como funciona: a cada desenho de uma dessas peças (uma célula de mata, um campo de trigo), a placa conta se algum ponto dela passou
   no teste de profundidade. Duas respostas seguidas de "nenhum ponto" e a peça deixa de ser desenhada; no lugar dela vai só a caixa que a
   envolve, invisível (sem cor e sem gravar profundidade), e a mesma pergunta. Quando a caixa aparece, a peça volta no quadro seguinte.
   A sombra não muda: a passada da sombra não passa por aqui, então o que está atrás da casa ainda projeta sombra na rua.
   Custo: uma caixa de 12 triângulos por peça escondida, no lugar de milhares; a pergunta à placa é de graça no WebGL2.
   ?semoclusao desliga, para comparar. */
{
  const gl=renderer.getContext(),A=gl.ANY_SAMPLES_PASSED_CONSERVATIVE;
  const O=V8.oclusao={liga:!/[?&]semoclusao/.test(location.search),pulados:0,testes:0,voltas:0,pronto:false};
  const TAGS=new Set(['troncos','folhas','rocha','vale','trigo']);
  const E=new WeakMap(),bb=new THREE.Box3(),M=new THREE.Matrix4(),sz=new THREE.Vector3(),ct=new THREE.Vector3();
  const caixaM=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false});caixaM.userData.v8a=true;
  const caixaO=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),caixaM);caixaO.matrixAutoUpdate=false;caixaO.frustumCulled=false;
  /* só peças paradas: instâncias que não andam (a mata das estradas, o vale, o trigo). O miúdo e a serra fria mudam de lugar a cada passo e ficam de fora */
  const serve=o=>o.isInstancedMesh&&o.count>0&&TAGS.has(o.userData.tag)&&o.instanceMatrix.usage!==THREE.DynamicDrawUsage;
  /* caixa justa: a soma das caixas de cada instância, com 1,5 m de folga */
  const caixa=(o,e)=>{if(e.b&&e.ver===o.instanceMatrix.version&&e.n===o.count)return;const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();
    e.b=e.b||new THREE.Box3();e.b.makeEmpty();for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);e.b.union(bb.copy(g.boundingBox).applyMatrix4(M));}
    e.b.applyMatrix4(o.matrixWorld).expandByScalar(1.5);e.ver=o.instanceMatrix.version;e.n=o.count;};
  const le=e=>{if(!e.q||!gl.getQueryParameter(e.q,gl.QUERY_RESULT_AVAILABLE))return;const viu=gl.getQueryParameter(e.q,gl.QUERY_RESULT)>0,vale=e.vale;gl.deleteQuery(e.q);e.q=null;
    if(!vale)return;/* pergunta feita antes da caixa estar montada: não vale */
    if(viu){if(e.oculto)O.voltas++;e.oculto=false;e.seg=0;}else if(++e.seg>=2)e.oculto=true;};
  const pergunta=(e,f)=>{e.q=gl.createQuery();gl.beginQuery(A,e.q);try{return f();}finally{gl.endQuery(A);}};
  const cru=renderer.renderBufferDirect;
  renderer.renderBufferDirect=function(c,s,g,m,o,gr){
    if(!O.liga||s!==scene||c!==camera||scene.overrideMaterial||!serve(o))return cru.call(this,c,s,g,m,o,gr);
    let e=E.get(o);if(!e)E.set(o,e={q:null,oculto:false,seg:0});le(e);caixa(o,e);
    /* com a câmera dentro (ou rente) da caixa a pergunta não serve: desenha */
    if(e.b.distanceToPoint(camera.position)<2){e.oculto=false;e.seg=0;return cru.call(this,c,s,g,m,o,gr);}
    if(e.oculto){O.pulados++;
      if(!e.q&&O.pronto){e.b.getSize(sz);e.b.getCenter(ct);caixaO.matrixWorld.compose(ct,caixaO.quaternion,sz);caixaO.modelViewMatrix.multiplyMatrices(camera.matrixWorldInverse,caixaO.matrixWorld);caixaO.normalMatrix.getNormalMatrix(caixaO.modelViewMatrix);
        e.vale=true;O.testes++;pergunta(e,()=>cru.call(this,c,s,caixaO.geometry,caixaM,caixaO,null));}
      else if(!O.pronto){e.oculto=false;e.seg=0;return cru.call(this,c,s,g,m,o,gr);}
      return;}
    if(e.q)return cru.call(this,c,s,g,m,o,gr);
    e.vale=O.pronto;return pergunta(e,()=>cru.call(this,c,s,g,m,o,gr));};
  /* a caixa é montada uma vez, fora do desenho; até lá nada se esconde */
  const faz=renderer.render;renderer.render=function(s,c){if(!O.pronto&&s===scene&&c===camera&&!renderer.getRenderTarget()){try{renderer.compile(caixaO,camera,scene);}catch(x){}const p=renderer.properties.get(caixaM).currentProgram;O.pronto=!!(p&&(!p.isReady||p.isReady()));}return faz.call(this,s,c);};
}

/* ---------- CONTRALUZ NA FOLHA (subsurface scattering barato) ----------
   Olhando para o sol através da copa, a folha fina deixa passar luz e brilha na cor dela. Aqui: quanto mais a câmera olha na direção do sol
   através daquele ponto da folha, mais luz do sol, tingida pela cor da folha, se soma. Só nas folhas (material recortado e de dois lados).
   Custo: cinco contas por ponto de folha, só onde há sol. Nada muda de costas para o sol.
   A marca é posta no material antes de ele ser montado pela primeira vez, então nada é recompilado. ?semcontraluz desliga. */
{
  const C=THREE.ShaderChunk,K=.55,b='#include <opaque_fragment>';
  const Z=V8.contraluz={liga:!/[?&]semcontraluz/.test(location.search),n:0,mats:[],
    /* para comparar no mesmo lugar: tira ou devolve a marca (os materiais são remontados) */
    troca(on){for(const m of Z.mats){const d={...(m.defines||{})};if(on)d.V8_FOLHA='';else delete d.V8_FOLHA;m.defines=d;m.needsUpdate=true;}}};
  if(!C.opaque_fragment)console.warn('contraluz: o fim do material mudou');
  else{
    const T='\n#if defined( V8_FOLHA ) && NUM_DIR_LIGHTS > 0\n{float czS=pow(clamp(dot(normalize(-vViewPosition),directionalLights[0].direction),0.,1.),8.);outgoingLight+=diffuseColor.rgb*directionalLights[0].color*czS*'+K.toFixed(2)+';}\n#endif\n';
    C.opaque_fragment=T+C.opaque_fragment;
    const visto=new WeakSet(),folha=m=>m.alphaTest>0&&m.side===THREE.DoubleSide&&(m.isMeshLambertMaterial||m.isMeshStandardMaterial);
    const cru=renderer.renderBufferDirect;
    renderer.renderBufferDirect=function(c,s,g,m,o,gr){
      if(Z.liga&&m&&!visto.has(m)){visto.add(m);if(folha(m)&&!renderer.properties.get(m).currentProgram){m.defines={...(m.defines||{}),V8_FOLHA:''};Z.n++;Z.mats.push(m);}}
      return cru.call(this,c,s,g,m,o,gr);};
  }
}
