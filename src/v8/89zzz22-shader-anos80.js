/* ---------- SHADER ANOS 80: CONAN/EXCALIBUR (Felipe, 30/12, branch Muse) ----------
   Pós-processamento e luz de filme dark fantasy 1980s, barato para
   Apple Silicon: cena em RT HalfFloat sem MSAA, bloom em meia
   resolução (brilho + blur separável), e UM passe final com ACES,
   grade Kodak 5247 (verdes dessaturados, médios âmbar, pretos
   carvão levantados), vinheta anamórfica e grão 35mm animado.
   Renderer: ACESFilmic, exposição 1.05 no exterior de dia.
   O bundle não tem three/addons, então EffectComposer/
   UnrealBloomPass/OutputPass são replicados aqui em miniatura
   sobre o T3 global (composer-lite).
   Atmosfera: FogExp2 quente 0x5c5346/0.018, sol baixo âmbar atrás
   do foco (rim, sem sombra), hemisfério fraco 0x6e7885/0x2b231d.
   Adaptações ao jogo real (conferido no bundle escala-armas):
   - o render principal é renderer.render(scene,camera) direto,
     NÃO V8.renderCru (esse é o desenho cru p/ título/ícones):
     o hook é em renderer.render, por fora da cadeia existente,
     e só intercepta cena do mundo + câmera principal + sem RT
     + jogo iniciado (título/loading/retrato/ícone crus);
   - dayCycle/updateSky sobrescreve scene.fog e a exposição a
     cada quadro: em vez de brigar, o look é reaplicado por
     quadro DEPOIS do updateSky, modulado por daylight e só no
     exterior (player.zone==='vila'). Interior e noite mantêm
     fog/exposição do jogo (sem lavar); sol/hemi 80s apagam
     junto com o daylight. Grade/vinheta/grão/bloom ficam.
   HUD não muda: o passe é só do canvas 3D, DOM fica por cima.
   Liga/desliga: V8.shader80s.liga() / .desliga() (antes/depois).
   FPS: V8.shader80s.fps() e log a cada 5 s. */
{
  const S80 = {
    ligado: true,
    uAmberTint: { value: 0.55 },
    uVignetteDarkness: { value: 0.85 },
    uGrainIntensity: { value: 0.045 },
    uTime: { value: 0 },
    bloomThreshold: 0.85, bloomStrength: 0.32, bloomRadius: 0.55,
  };
  let pronto = false, rtCena = null, rtA = null, rtB = null;
  let cenaQuad = null, camQuad = null, matBrilho = null, matBlur = null, matFinal = null;
  let sol80 = null, hemi80 = null, tmAntes = null, expAntes = null;
  let renderAntes = null, largura = 0, altura = 0;
  let quadros = 0, fpsT = performance.now(), fpsAtual = 0;
  const COR_FOG80 = () => new T3.Color(0x5c5346);

  const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
  const FRAG_BRILHO = `
    uniform sampler2D tDif; uniform float uLimiar; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDif, vUv).rgb;
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      float k = smoothstep(uLimiar, uLimiar + 0.35, l);
      gl_FragColor = vec4(c * k, 1.0);
    }`;
  const FRAG_BLUR = `
    uniform sampler2D tDif; uniform vec2 uDir; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDif, vUv).rgb * 0.227;
      c += texture2D(tDif, vUv + uDir * 1.384).rgb * 0.316;
      c += texture2D(tDif, vUv - uDir * 1.384).rgb * 0.316;
      c += texture2D(tDif, vUv + uDir * 3.230).rgb * 0.070;
      c += texture2D(tDif, vUv - uDir * 3.230).rgb * 0.070;
      gl_FragColor = vec4(c, 1.0);
    }`;
  /* passe único: ACES + grade 5247 + vinheta anamórfica + grão */
  const FRAG_FINAL = `
    uniform sampler2D tDif; uniform sampler2D tBloom;
    uniform float uBloom, uAmberTint, uVignetteDarkness, uGrainIntensity, uTime, uExposure;
    varying vec2 vUv;
    vec3 aces(vec3 x){
      return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    }
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)) + uTime * 43.7) * 43758.5453); }
    void main(){
      vec3 c = texture2D(tDif, vUv).rgb;
      c += texture2D(tBloom, vUv).rgb * uBloom;
      c = aces(c * uExposure);
      /* Kodak 5247: verde dessaturado puxado pro oliva */
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      float verde = clamp((c.g - max(c.r, c.b)) * 2.2, 0.0, 1.0);
      c = mix(c, vec3(l * 0.96, l * 1.0, l * 0.88), verde * 0.45);
      /* médios âmbar, pretos carvão levantados */
      float meio = 1.0 - abs(l - 0.45) * 2.0;
      c += vec3(0.10, 0.045, -0.05) * max(meio, 0.0) * uAmberTint;
      c = c * 0.94 + vec3(0.035, 0.030, 0.026);
      /* vinheta anamórfica: aperta mais nas laterais que em cima/baixo */
      vec2 d = vUv - 0.5; d.x *= 1.35;
      float vig = smoothstep(0.95, 0.35, length(d) * 1.6);
      c *= mix(1.0, vig, uVignetteDarkness * 0.75);
      /* grão 35mm: mais forte na sombra, some no céu estourado */
      float grao = (hash(vUv * vec2(1920.0, 1080.0)) - 0.5) * uGrainIntensity;
      c += grao * (1.0 - l * 0.7);
      gl_FragColor = vec4(pow(max(c, 0.0), vec3(0.4545)), 1.0);
    }`;

  function fazRT(w, h, profundidade) {
    return new T3.WebGLRenderTarget(w, h, {
      type: T3.HalfFloatType, format: T3.RGBAFormat,
      minFilter: T3.LinearFilter, magFilter: T3.LinearFilter,
      depthBuffer: !!profundidade, samples: 0, /* sem MSAA (prompt) */
    });
  }
  function dimensiona() {
    const s = new T3.Vector2(); renderer.getDrawingBufferSize(s);
    if (s.x === largura && s.y === altura && rtCena) return;
    largura = s.x; altura = s.y;
    if (rtCena) { rtCena.dispose(); rtA.dispose(); rtB.dispose(); }
    rtCena = fazRT(largura, altura, true);
    rtA = fazRT(Math.max(2, largura >> 1), Math.max(2, altura >> 1), false);
    rtB = fazRT(Math.max(2, largura >> 1), Math.max(2, altura >> 1), false);
  }
  function passe(mat, alvo) {
    cenaQuad.children[0].material = mat;
    renderer.setRenderTarget(alvo);
    renderAntes.call(renderer, cenaQuad, camQuad);
  }

  function setup80sAtmosphere(cena) {
    sol80 = new T3.DirectionalLight(0xffb469, 2.8);
    sol80.castShadow = false; /* rim barato: sombra é do sol do jogo */
    sol80.position.set(-30, 14, -55); /* baixo, atrás do foco */
    cena.add(sol80); cena.add(sol80.target);
    hemi80 = new T3.HemisphereLight(0x6e7885, 0x2b231d, 0.35);
    cena.add(hemi80);
  }
  function setup80sPostProcessing() {
    cenaQuad = new T3.Scene();
    camQuad = new T3.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quad = new T3.Mesh(new T3.PlaneGeometry(2, 2), null);
    quad.frustumCulled = false;
    cenaQuad.add(quad);
    const base = { depthTest: false, depthWrite: false, blending: T3.NoBlending };
    matBrilho = new T3.ShaderMaterial({ ...base, vertexShader: VERT, fragmentShader: FRAG_BRILHO,
      uniforms: { tDif: { value: null }, uLimiar: { value: S80.bloomThreshold } } });
    matBlur = new T3.ShaderMaterial({ ...base, vertexShader: VERT, fragmentShader: FRAG_BLUR,
      uniforms: { tDif: { value: null }, uDir: { value: new T3.Vector2() } } });
    matFinal = new T3.ShaderMaterial({ ...base, vertexShader: VERT, fragmentShader: FRAG_FINAL,
      uniforms: { tDif: { value: null }, tBloom: { value: null },
        uBloom: { value: S80.bloomStrength }, uAmberTint: S80.uAmberTint,
        uVignetteDarkness: S80.uVignetteDarkness, uGrainIntensity: S80.uGrainIntensity,
        uTime: S80.uTime, uExposure: { value: 1.05 } } });
    dimensiona();
    return {
      update(dt) { S80.uTime.value += dt; },
      resize() { largura = 0; dimensiona(); },
    };
  }

  let controlador = null, ultimoT = performance.now();
  /* reaplica o look depois do updateSky, modulado: exterior de dia
     = prompt cheio; noite/interior = fog/exposição/luz do jogo */
  function atmosferaPorQuadro() {
    const exterior = typeof player === 'undefined' || player.zone === 'vila';
    const dia = (typeof dayCycle !== 'undefined' && dayCycle.daylight) || 0;
    const f = exterior ? Math.min(1, Math.max(0, dia)) : 0;
    if (f > 0 && scene.fog) {
      const cor = COR_FOG80();
      scene.fog.color.lerp(cor, 0.85 * f);
      if (scene.background && scene.background.isColor) scene.background.lerp(cor, 0.85 * f);
      scene.fog.density += (0.018 - scene.fog.density) * 0.8 * f;
    }
    if (sol80) sol80.intensity = 2.8 * f;
    if (hemi80) hemi80.intensity = 0.35 * f;
    /* exposição do passe final: 1.05 de dia fora, a do jogo no resto */
    matFinal.uniforms.uExposure.value =
      renderer.toneMappingExposure * (1 - f) + 1.05 * f;
    return f;
  }
  function render80s(cena, cameraArg) {
    /* só o render principal do mundo, já em jogo, passa pelo filme;
       título/loading (started=false, tapado), retrato/ícone/miniatura
       com alvo próprio e qualquer outra cena vão crus pela cadeia */
    if (!S80.ligado || !pronto || cena !== scene || cameraArg !== camera ||
        renderer.getRenderTarget() ||
        (typeof started !== 'undefined' && !started) ||
        (typeof V8 !== 'undefined' && V8.tapado)) {
      return renderAntes.call(this, cena, cameraArg);
    }
    const agora = performance.now();
    controlador.update(Math.min(0.1, (agora - ultimoT) / 1000)); ultimoT = agora;
    quadros++;
    if (agora - fpsT >= 5000) {
      fpsAtual = Math.round(quadros * 1000 / (agora - fpsT));
      quadros = 0; fpsT = agora;
      console.log('shader80s: fps ' + fpsAtual);
    }
    dimensiona();
    atmosferaPorQuadro();
    /* sol atrás do foco: acompanha a câmera, baixo no horizonte */
    const dir = new T3.Vector3(); camera.getWorldDirection(dir);
    sol80.position.copy(camera.position).addScaledVector(dir, 60);
    sol80.position.y = camera.position.y + 16;
    sol80.target.position.copy(camera.position);
    renderer.setRenderTarget(rtCena);
    renderAntes.call(renderer, cena, cameraArg);
    matBrilho.uniforms.tDif.value = rtCena.texture; passe(matBrilho, rtA);
    const passo = S80.bloomRadius * 2.0;
    matBlur.uniforms.tDif.value = rtA.texture;
    matBlur.uniforms.uDir.value.set(passo / rtA.width, 0); passe(matBlur, rtB);
    matBlur.uniforms.tDif.value = rtB.texture;
    matBlur.uniforms.uDir.value.set(0, passo / rtA.height); passe(matBlur, rtA);
    matFinal.uniforms.tDif.value = rtCena.texture;
    matFinal.uniforms.tBloom.value = rtA.texture;
    passe(matFinal, null);
  }

  function liga() {
    if (pronto) { S80.ligado = true; console.log('shader80s: ligado'); return; }
    tmAntes = renderer.toneMapping; expAntes = renderer.toneMappingExposure;
    renderer.toneMapping = T3.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    setup80sAtmosphere(scene);
    controlador = setup80sPostProcessing(renderer, scene, camera);
    if (renderer.render !== render80s) renderAntes = renderer.render;
    renderer.render = render80s;
    pronto = true; S80.ligado = true;
    console.log('shader80s: ligado ACES 1.05 fog 0x5c5346/0.018 bloom 0.85/0.32/0.55 grade+vinheta+grao');
  }
  function desliga() {
    S80.ligado = false;
    /* fog/exposição: o updateSky reescreve no próximo quadro, então
       basta tirar as luzes 80s; o hook fica, mas passa cru */
    if (sol80) { scene.remove(sol80); scene.remove(sol80.target); sol80 = null; }
    if (hemi80) { scene.remove(hemi80); hemi80 = null; }
    if (tmAntes !== null) { renderer.toneMapping = tmAntes; renderer.toneMappingExposure = expAntes; }
    pronto = false;
    console.log('shader80s: desligado, cena como antes');
  }
  /* V8 nasce nos módulos data-p, depois deste overlay: registra quando existir */
  const registra = setInterval(() => {
    if (typeof V8 === 'undefined') return;
    clearInterval(registra);
    V8.shader80s = { liga, desliga, uniforms: S80,
      fps: () => fpsAtual,
      get ligado() { return S80.ligado && pronto; } };
  }, 250);

  /* espera o mundo existir; overlay tardio, sem tocar no loop */
  const espera = setInterval(() => {
    if (typeof renderer !== 'undefined' && typeof scene !== 'undefined' &&
        typeof camera !== 'undefined' && typeof T3 !== 'undefined') {
      clearInterval(espera); liga();
    }
  }, 500);
}
