/* ---------- V8.00c — O QUADRO SEM DESPERDÍCIO ----------
   Medido em 28/12/2026 no M1: o tempo do quadro é da placa, ponto a ponto da tela. Aqui sai o que era calculado e não aparecia. */
{
  /* as luzes de chama ficam sempre na cena (tirar e pôr recompila tudo), mas apagadas elas eram calculadas em cada ponto, e uma delas com sombra.
     Luz com cor zero, ou longe demais para chegar, agora é pulada: a imagem é a mesma */
  const C=THREE.ShaderChunk,k='lights_fragment_begin',a='getPointLightInfo( pointLight, geometryPosition, directLight );',b='RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );';
  const s=C[k],i=s.indexOf(a),j=s.indexOf(b,i);
  if(i<0||j<0)console.warn('quadro: o laço das luzes mudou');
  else C[k]=s.slice(0,i)+'if ( pointLight.color.r + pointLight.color.g + pointLight.color.b > 0.0 ) {\n\t\t'+a+'\n\t\tif ( directLight.visible ) {'+s.slice(i+a.length,j)+b+'\n\t\t} }'+s.slice(j+b.length);

  /* material visto pela primeira vez travava o jogo até a placa terminar de montá-lo: 2,8 s perdidos em 20 s de campo, com paradas de até 1,2 s.
     Agora ele é montado à parte, e a peça aparece quando fica pronta, em geral num quarto de segundo. Na abertura e nas viagens, com a tela coberta, nada muda. */
  const cru=renderer.renderBufferDirect,vistos=new WeakMap(),lote=new Map(),espera=new Map(),PRAZO=4000;let perguntou=0;const q=V8.montagem={liga:true,adiados:0,vencidos:0,get fila(){return lote.size+espera.size;}};
  const chave=o=>(o.isInstancedMesh?1:0)|(o.isInstancedMesh&&o.instanceColor?2:0)|(o.isSkinnedMesh?4:0)|(o.isPoints?8:0)|(o.receiveShadow?16:0)|(o.geometry.attributes.color?32:0)|(o.geometry.attributes.tangent?64:0)|(o.geometry.morphAttributes&&o.geometry.morphAttributes.position?128:0);
  const meu=o=>{for(let p=o;p;p=p.parent)if(p===P.g)return true;return false;};
  const solta=()=>started&&q.liga&&!(V8.viajando&&V8.viajando());
  renderer.renderBufferDirect=function(c,s,g,m,o,gr){
    if(s===scene&&c===camera&&!scene.overrideMaterial){let v=vistos.get(m);if(!v)vistos.set(m,v=new Set());const k=chave(o);
      if(!v.has(k)){
        if(!solta()||meu(o)){v.add(k);return cru.call(this,c,s,g,m,o,gr);}
        const id=m.uuid+k,e=espera.get(id);
        if(!e){if(!lote.has(id)){lote.set(id,{o,m});q.adiados++;}return;}
        const ag=performance.now(),velho=ag-e.t>PRAZO;/* perguntar se ficou pronto também custa: uma pergunta por quadro, e não antes de 0,1 s */if(!velho){if(perguntou||ag-e.t<100)return;perguntou=1;if(!(e.p&&e.p.isReady()))return;}
        if(velho)q.vencidos++;v.add(k);espera.delete(id);}}
    return cru.call(this,c,s,g,m,o,gr);};
  /* chamado uma vez por quadro, fora do desenho: manda montar o que apareceu de novo, pouco por vez */
  const desenha=renderer.render;renderer.render=function(s,c){if(s===scene&&c===camera)perguntou=0;
    if(s===scene&&c===camera&&lote.size&&!renderer.getRenderTarget()){const t0=performance.now();for(const[id,e]of lote){lote.delete(id);const um={traverseVisible(){},traverse(f){const a=e.o.material;if(Array.isArray(a)){f({__proto__:e.o,material:e.m});}else f(e.o);}};
        try{renderer.compile(um,camera,scene);espera.set(id,{t:t0,p:renderer.properties.get(e.m).currentProgram});}catch(x){console.warn('montagem',x);espera.set(id,{t:-1e9});}
        if(performance.now()-t0>4)break;}}
    return desenha.call(this,s,c);};
}
