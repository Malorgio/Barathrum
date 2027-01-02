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

  /* ---- duas versões de cada material: com e sem luz de chama ----
     A placa pagava 13 ms por quadro em Salmoura, de dia, só por o cálculo das seis tochas estar escrito no material, mesmo com todas apagadas.
     Sem chama acesa por perto vale a versão sem elas, e a imagem é a mesma. A outra versão é montada à parte, e só se troca quando está pronta. */
  const cv=V8.semChama={liga:true,com:false,trocas:0,montados:0,vivos:new Map(),lista:[]},pend=[],pv=new THREE.Vector3(),SEG=20000;let tLista=0,tCom=0,tVez=0;
  const usa=m=>m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshToonMaterial;
  const acesa=l=>{if(l.intensity*Math.max(l.color.r,l.color.g,l.color.b)<.02)return false;for(let p=l;p;p=p.parent){if(!p.visible)return false;if(p===scene)return true;}return false;};
  const precisa=()=>{const t=performance.now();if(t>tLista){tLista=t+1000;const L=cv.lista;L.length=0;scene.traverseVisible(o=>{if(o.isPointLight)L.push(o);});}
    /* de noite o clarão se vê de longe; de dia some a poucos metros do alcance */
    const longe=dayCycle.daylight>.45&&player.zone==='vila'?14:80;for(const l of cv.lista)if(acesa(l)&&pv.setFromMatrixPosition(l.matrixWorld).distanceTo(camera.position)<(l.distance||60)+longe+(cv.com?6:0))return true;return false;};
  const monta=(m,i,k,o,com)=>{const era=m.v8SemPonto;m.v8SemPonto=!com;try{renderer.compile({traverseVisible(){},traverse(f){f(Array.isArray(o.material)?{__proto__:o,material:m}:o);}},camera,scene);const p=renderer.properties.get(m).currentProgram;cv.montados++;pend.push({i,k,com,p,t:performance.now()});i[com?'a':'b'].set(k,0);}catch(x){console.warn('chama',x);i[com?'a':'b'].set(k,1);}m.v8SemPonto=era;m.needsUpdate=true;};
  const pinta=renderer.renderBufferDirect;renderer.renderBufferDirect=function(c,s,g,m,o,gr){
    if(s===scene&&c===camera&&usa(m)){let i=cv.vivos.get(m);const k=chave(o);if(!i)cv.vivos.set(m,i={ks:new Map(),a:new Map(),b:new Map(),t:0,u:m.v8SemPonto?2:1});i.t=agora;if(!i.ks.has(k)){i.ks.set(k,o);i[m.v8SemPonto?'b':'a'].set(k,1);}}
    return pinta.call(this,c,s,g,m,o,gr);};
  let agora=0;const faz=renderer.render;renderer.render=function(s,c){
    if(s===scene&&c===camera&&!renderer.getRenderTarget()){agora=performance.now();
      if(!cv.liga)cv.com=true;else{const q=precisa();if(q){tCom=agora;cv.com=true;}else if(agora-tCom>4000)cv.com=false;}
      renderer.v8SemPonto=!cv.com;
      for(let n=0;n<3&&pend.length;n++){const e=pend[0];if(agora-e.t<60)break;if(agora-e.t<PRAZO&&!(e.p&&e.p.isReady())){pend.push(pend.shift());continue;}e.i[e.com?'a':'b'].set(e.k,1);pend.shift();}
      const t0=performance.now(),L=cv.com?'a':'b';tVez++;let folga=null,estreias=0;
      for(const[m,i]of cv.vivos){if(agora-i.t>SEG){cv.vivos.delete(m);continue;}
        const certo=!m.v8SemPonto===cv.com;let falta=null,ok=true;for(const[k,o]of i.ks){const e=i[certo?(cv.com?'b':'a'):L].get(k);if(e!==1)ok=false;if(e===undefined&&falta===null)falta=[k,o];}
        if(certo){if(falta&&!folga)folga=[m,i,falta];continue;}
        if(ok){/* a estreia de cada um custa à placa: dezenas no mesmo quadro davam parada de segundos */const u=cv.com?1:2;if(!(i.u&u)){if(estreias>=(solta()?2:12))continue;estreias++;i.u|=u;}m.v8SemPonto=!cv.com;m.needsUpdate=true;cv.trocas++;}
        else if(falta&&pend.length<24&&performance.now()-t0<4)monta(m,i,falta[0],falta[1],cv.com);}
      /* com tudo em dia, a outra versão vai sendo montada devagar, para a tocha acender na hora */
      if(folga&&tVez%8===0&&!pend.length&&!lote.size&&!espera.size)monta(folga[0],folga[1],folga[2][0],folga[2][1],!cv.com);}
    return faz.call(this,s,c);};

  /* a placa só termina cada material quando ele é desenhado pela primeira vez: ao girar a câmera depois de uma viagem, dezenas estreavam juntos e o jogo parava de 3 a 14 s.
     Ainda debaixo da tela de viagem, desenha-se em volta, uma direção por quadro, e espera-se a placa responder (a fila normal dela leva 0,34 s) */
  const gl=renderer.getContext(),qa=camera.quaternion.clone(),qy=camera.quaternion.clone(),EY=new THREE.Vector3(0,1,0);let mk=null,mt=0,boas=0,desde=0,ult=0,volta=0;
  V8.placaPronta=max=>{const a=performance.now();if(a-ult>1500&&!mk){desde=a;boas=0;volta=0;}ult=a;const sai=()=>{if(mk)gl.deleteSync(mk);mk=null;ult=0;q.esperou=a-desde|0;q.voltas=volta;return true;};if(a-desde>max||gl.isContextLost())return sai();
    if(mk){if(gl.getSyncParameter(mk,gl.SYNC_STATUS)!==gl.SIGNALED)return false;gl.deleteSync(mk);mk=null;if(volta>=6){boas=a-mt<600?boas+1:0;if(boas>=2)return sai();}}
    if(volta<6){volta++;qa.copy(camera.quaternion);camera.quaternion.premultiply(qy.setFromAxisAngle(EY,volta*Math.PI/3));camera.updateMatrixWorld(true);try{V8.renderCru.call(renderer,scene,camera);}finally{camera.quaternion.copy(qa);camera.updateMatrixWorld(true);}}
    mk=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();mt=a;return false;};

  /* ---- folha recortada sem degrau ----
     O recorte por transparência era tudo ou nada em cada ponto, e a copa ao longe virava serrilha que pisca. O quadro já tem quatro amostras por ponto:
     agora a borda da folha ocupa uma, duas ou três delas. O alfa do quadro fica como estava, por isso a mistura própria */
  {const a='if ( diffuseColor.a < alphaTest ) discard;',b='#ifdef OPAQUE';
    if(!C.alphatest_fragment.includes(a)||!C.opaque_fragment.includes(b)){console.warn('quadro: o recorte da folha mudou');V8.bordaEm=m=>m;V8.recorteLonge=l=>'if(q.a<('+l+'))discard;';}
    else{C.alphatest_fragment=C.alphatest_fragment.replace(a,'\n#ifdef V8_BORDA\n\tdiffuseColor.a = clamp( ( diffuseColor.a - alphaTest ) / max( fwidth( diffuseColor.a ), 0.0001 ) + 0.5, 0.0, 1.0 );\n\tif ( diffuseColor.a < 0.05 ) discard;\n#else\n\t'+a+'\n#endif\n');
      C.opaque_fragment=C.opaque_fragment.replace(b,'#if defined( OPAQUE ) && ! defined( V8_BORDA )');
      const vi=new WeakSet();V8.borda={liga:!/[?&]semborda/.test(location.search),n:0};
      V8.bordaEm=m=>{if(!V8.borda.liga)return m;m.alphaToCoverage=true;m.defines={...(m.defines||{}),V8_BORDA:''};m.blending=THREE.CustomBlending;m.blendSrc=THREE.OneFactor;m.blendDst=THREE.ZeroFactor;m.blendSrcAlpha=THREE.ZeroFactor;m.blendDstAlpha=THREE.OneFactor;V8.borda.n++;return m;};
      /* o retrato das árvores de longe: mesma borda, e o branco da casca não passa do tom da mata */
      V8.recorteLonge=lim=>'\n#ifdef V8_BORDA\n{float qa=clamp((q.a-('+lim+'))/max(fwidth(q.a),.0001)+.5,0.,1.);if(qa<.05)discard;diffuseColor.a=qa;}\n#else\nif(q.a<('+lim+'))discard;\n#endif\n{float lq=dot(q.rgb,vec3(.3,.6,.1))/max(q.a,.3);q.rgb*=min(1.,mix(1.,.17,smoothstep(40.,220.,vD))/max(lq,.001));}\n';
      renderer.v8Prepara=(m,s,o)=>{if(vi.has(m)||s!==scene)return;vi.add(m);if(!V8.borda.liga||!(m.alphaTest>0)||m.transparent||m.alphaToCoverage||m.blending!==THREE.NormalBlending||!usa(m)||o&&meu(o))return;
        V8.bordaEm(m);};}}
}
