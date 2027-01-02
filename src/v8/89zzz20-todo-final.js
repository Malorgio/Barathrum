/* ---------- TODO FINAL ANTES DO SHADER (Felipe, 30/12, branch Muse) ----------
   Diagnóstico do teste real (screenshot + barathroll-log.txt):
   1. Mochila vazia: a ponte entregava os PNGs (log 'dados ponte: itens/...'),
      mas três vigias brigavam pelo mesmo <img>: o listener de erro do
      89zzz12 punha opacity 0 e re-tentava o file:// por cima do data URL,
      o retry do 89zzz14 recolocava o caminho file:// a cada 2s e a vigia
      da ponte (89zzz18) travava no dataset.ponte e nunca repintava.
      Correção na raiz no 89zzz12 + aqui uma vigia só, que impõe o data URL
      e limpa o opacity, sem trava permanente.
   2. Olho do loading: o cálculo em vh assumia largura que o canvas não tem
      e o centro não batia com o bloco história+descrição. Aqui ele é
      medido na tela: borda direita encostada na margem esquerda da coluna
      de texto, centro vertical no centro do bloco, menor (7.5vh).
   3. Arco FP diagonal enorme: o alvo do grip ficava além do alcance do
      braço (1,01 m contra ~0,71 m de braço), o IK clampava a direção e a
      mão parava perto da câmera, com inclinação de ~46 graus. Agora o alvo
      é mais para a frente e menos para o lado, grip baixo à esquerda,
      inclinação ~23 graus, escala de viewmodel 0.84, retículo livre.
      A pose se registra por último (redefine a trava do 89zzz18).
   4. Serras: retry via ponte no próprio 89zl-serras; aqui só o estado no log.
   5. Sem desenho: Óleo do Carmesim, Fel do Negro e Lume falso mapeados para
      desenho existente (89ld/89le); aqui a conferência no log.
   HUD não muda. Main não muda. Save não muda. */
{
  /* ---- 1. ícones de item: uma vigia só, sem trava ---- */
  if (window.barathrumDados && V8.iconeDe) {
    const ALIAS = { 'w:tocha': 'w:tochaArma', 'c:arrows': 'm:arrows', 'c:bolts': 'm:bolts',
      'c:stones': 'm:stones', 'c:herb2': 'c:herb', 's:barril': 'k:esc_barril',
      's:redondo': 'k:esc_redondo', 's:broquel': 'k:esc_broquel', 's:torre': 'k:esc_torre' };
    const cache = new Map(), esperaAte = new Map();
    let pintados = 0, logou = false;
    const pede = rel => {
      if (cache.has(rel)) return cache.get(rel);
      if (Date.now() < (esperaAte.get(rel) || 0)) return Promise.resolve(null);
      const p = window.barathrumDados.dataUrl(rel).then(u => {
        if (!u) { cache.delete(rel); esperaAte.set(rel, Date.now() + 3000); }
        return u;
      }).catch(() => { cache.delete(rel); esperaAte.set(rel, Date.now() + 3000); return null; });
      cache.set(rel, p);
      return p;
    };
    const varre = () => {
      document.querySelectorAll('img[data-ic]').forEach(img => {
        const k = (img.dataset.ic || '').replace(/[!~]$/, '');
        if (!k) return;
        const u = V8.iconeDe(ALIAS[k] || k);
        if (!u || !u.includes('dados/itens/')) return;
        img.__tentativas = 99; /* o listener antigo não re-tenta file:// por cima */
        const src = img.getAttribute('src') || '';
        if (img.complete && img.naturalWidth > 1 && !src.startsWith('data:image/gif')) {
          if (img.style.opacity === '0') img.style.opacity = '';
          return;
        }
        const rel = u.slice(u.indexOf('dados/'));
        pede(rel).then(d => {
          if (!d || !img.isConnected) return;
          img.onerror = null;
          if (img.getAttribute('src') !== d) { img.src = d; pintados++; }
          img.style.opacity = '';
          const rot = img.parentNode && img.parentNode.querySelector('.sem-ic');
          if (rot) rot.remove();
          if (!logou) { logou = true; console.log('icones itens v2: vigia unica impondo data URL, primeiro ' + k); }
        });
      });
    };
    setInterval(varre, 450); varre();
    /* diagnóstico da mochila: quantos slots pintaram de verdade */
    let estavaAberta = false;
    setInterval(() => {
      const mz = document.querySelector('.tl.iv');
      const aberta = !!mz && mz.offsetParent !== null;
      if (aberta && !estavaAberta) {
        setTimeout(() => {
          const imgs = [...document.querySelectorAll('.tl img[data-ic]')];
          const ok = imgs.filter(i => i.complete && i.naturalWidth > 1 &&
            !(i.getAttribute('src') || '').startsWith('data:image/gif') &&
            i.style.opacity !== '0').length;
          console.log('mochila icones: ' + ok + '/' + imgs.length + ' pintados' +
            (imgs.length ? ' ex=' + imgs.slice(0, 3).map(i =>
              i.dataset.ic + ':' + i.naturalWidth + 'x' + i.naturalHeight +
              ':' + (i.getAttribute('src') || '').slice(0, 22)).join(' ') : ''));
        }, 1200);
      }
      estavaAberta = aberta;
    }, 600);
  }

  /* ---- 2. olho do loading alinhado ao bloco de texto, medido na tela ---- */
  const PS = document.getElementById('pas');
  if (PS) {
    const css = document.createElement('style');
    css.textContent = '#pas.item canvas,#pas.item .embl{height:7.5vh!important;width:auto!important;opacity:.92}';
    document.head.appendChild(css);
    let logouOlho = false;
    const alinhaOlho = () => {
      if (!PS.classList.contains('item') || !PS.classList.contains('on')) return;
      const olho = PS.querySelector('canvas') || PS.querySelector('.embl');
      const h2 = PS.querySelector('h2'), fx = PS.querySelector('.fx');
      if (!olho || !h2) return;
      const rh = h2.getBoundingClientRect();
      const rf = fx && fx.getBoundingClientRect().height > 0 ? fx.getBoundingClientRect() : rh;
      const topo = Math.min(rh.top, rf.top), base = Math.max(rh.bottom, rf.bottom);
      const ro = olho.getBoundingClientRect();
      if (!ro.width || !ro.height) return;
      const gap = Math.round(innerHeight * 0.018);
      olho.style.left = Math.max(8, Math.round(rh.left - ro.width - gap)) + 'px';
      olho.style.top = Math.round((topo + base) / 2 - ro.height / 2) + 'px';
      olho.style.right = 'auto'; olho.style.bottom = 'auto';
      if (!logouOlho) {
        logouOlho = true;
        console.log('loading olho: alinhado a coluna texto left=' + olho.style.left +
          ' top=' + olho.style.top + ' colunaLeft=' + Math.round(rh.left) +
          ' bloco=' + Math.round(topo) + '-' + Math.round(base) +
          ' olho=' + Math.round(ro.width) + 'x' + Math.round(ro.height));
      }
    };
    setInterval(alinhaOlho, 250); alinhaOlho(); setTimeout(alinhaOlho, 80);
    new MutationObserver(alinhaOlho).observe(PS, { attributes: true, attributeFilter: ['class'] });
  }

  /* ---- 3. arco em primeira pessoa: grip baixo à esquerda, sem dominar a tela ---- */
  if (V8.poseAll && V8.alcanca && V8.mira) {
    const V = () => new T3.Vector3(), S = V(), T = V(), F = V(), D = V(), U = V();
    let logouArco = false;
    const corrigeArco2 = function (dt) {
      if (!P || !P.sword) return;
      const M = V8.ARMAS && V8.ARMAS[player.weapon];
      const arcoFP = dt > 0 && started && !player.dead && V8.fp > .5 &&
        M && M[3] === 'arco' && P.sword.visible && !(V8.arma && V8.arma.fora);
      if (!arcoFP) {
        if (P.sword.scale.x !== 1) P.sword.scale.setScalar(1);
        return;
      }
      const w = Math.min(1, V8.fp) * ((V8.aponta || player.charging || player.atkT > 0) ? 1 : .92);
      if (w < .05) return;
      const yaw = player.yaw;
      F.set(Math.sin(yaw), V8.miraY ? V8.miraY() : 0, Math.cos(yaw)).normalize();
      D.set(F.z, 0, -F.x).normalize(); /* direita do corpo */
      const pu = V8.puxada ? V8.puxada() : 0;
      /* mão esquerda: alvo mais para a frente que para o lado, para a mão
         parar longe da câmera; grip baixo à esquerda do retículo */
      P.armL.updateWorldMatrix(true, false); S.setFromMatrixPosition(P.armL.matrixWorld);
      T.copy(S).addScaledVector(F, 1.02).addScaledVector(D, -0.34); T.y = S.y - 0.40;
      V8.alcanca(P, 1, T, w);
      /* mão direita: corda baixa à direita, longe do centro */
      P.armR.updateWorldMatrix(true, false); S.setFromMatrixPosition(P.armR.matrixWorld);
      const mao = T.copy(S).addScaledVector(F, 0.88 - 0.30 * pu).addScaledVector(D, 0.30);
      mao.y = S.y - 0.42;
      if (P.em) P.em.mao = mao.clone();
      V8.alcanca(P, 0, mao, w);
      /* arco quase de pé, inclinado ~23 graus, escala de viewmodel */
      U.set(0, 1, 0).addScaledVector(D, -0.42).normalize();
      const G = P.sword;
      G.scale.setScalar(1 - 0.16 * w);
      if (G.parent) {
        const q = V8.mira(G, F, U, new T3.Quaternion());
        G.quaternion.slerp(q, w); G.updateMatrixWorld(true);
        const co = G.userData.corda;
        if (co && (V8.aponta || player.charging)) {
          const local = mao.clone(); G.worldToLocal(local);
          co.poe([local.x, local.y, local.z]);
          if (co.f) {
            co.f.visible = player.arrows > 0 && !(player.atkT > 0);
            co.f.position.copy(local); co.f.rotation.set(0, 0, 0);
          }
        }
      }
      if (!logouArco) {
        logouArco = true;
        console.log('arco fp v2: grip baixo a esquerda, inclinado 23 graus, escala 0.84, reticulo livre');
      }
    };
    /* registra por último: a trava do 89zzz18 reaplicava a pose antiga
       depois de qualquer poseAll novo; aqui a propriedade é redefinida */
    let atual = V8.poseAll;
    const envolve = fn => function (dt) { const r = fn.call(this, dt); corrigeArco2(dt); return r; };
    atual = envolve(atual);
    try {
      Object.defineProperty(V8, 'poseAll', {
        configurable: true, enumerable: true,
        get: () => atual,
        set: fn => { atual = envolve(fn); }
      });
    } catch (e) { V8.poseAll = atual; console.warn('arco fp v2: poseAll sem trava de ordem', e); }
  }

  /* ---- 4/5. conferência no log: serras e desenho dos três itens ---- */
  {
    const MAPA = { 'k:con_oleoCar': 'Óleo de arma', 'k:con_felNegro': 'Veneno de caça',
      'k:div_prataFalsa': 'Prata falsa' };
    const CO = V8.coisas;
    for (const k in MAPA) {
      const de = CO && CO.de && CO.de[k];
      console.log('desenho ' + k + ': ' + (de || 'SEM MAPA') +
        ' lv=' + !!(CO && CO.LV && CO.LV[de]) +
        ' icone=' + (V8.iconeDe ? V8.iconeDe(k) : '?') +
        ' fab=' + !!(V8.estudio && V8.estudio.FAB && V8.estudio.FAB[k]));
    }
    let estadoSerras = '';
    setInterval(() => {
      const S = V8.serras; if (!S) return;
      const e = S.ok ? 'pronta tri=' + S.tri : S.erro ? 'erro' : 'montando';
      if (e !== estadoSerras) {
        estadoSerras = e;
        console.log('serras estado: ' + e + (S.erro ? ' ' + String(S.erro).slice(0, 120) : ''));
      }
    }, 1500);
  }
  console.log('todo final: icones v2, olho medido, arco fp v2 ativos');
}
