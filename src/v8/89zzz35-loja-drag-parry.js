/* ---------- LOJA DO PROFETA, DRAG E PARRY (Felipe, 31/12, branch Muse) ----------
   Defeito provado em tela: banca do Profeta com grade de icones vazia,
   imagem da direita ausente e cliques mortos em segundo plano; drag
   da HUD sem prova; parry de escudo andando para tras sem sequencia.
   Felipe ordenou "Nao mexa no inventario": este modulo nao toca no
   inventario, nem no preview de 6 colunas, nem no drag do inventario
   (suspenso). So loja/modal, drag da HUD e parry, sem redesenhar:
   - icone da grade e preview da direita pintados pela ponte do app
     com cache proprio e retry, direto no render e em vigia curta
     enquanto a banca esta aberta, com contagem no log;
   - clique no slot/aba que chega como pointerdown mas perde o click
     (segundo plano) e refeito uma vez se a selecao nao mudou;
   - modal de compra/venda: Esc cancela, abertura/cancelamento no log;
   - drag da HUD: casas do cinto na barra recebem o ponteiro direto
     (filhos sem pointer-events), troca/remocao do 89zzz34 intactas;
   - parry/guarda de escudo andando para tras: corpo encara a camera
     na vista de cima e o estado vai para o log. */
(function () {
  if (window.__lojaDragParry35) return;
  window.__lojaDragParry35 = true;

  var ALIAS = { 'w:tocha': 'w:tochaArma', 'c:arrows': 'm:arrows', 'c:bolts': 'm:bolts',
    'c:stones': 'm:stones', 'c:herb2': 'c:herb', 's:barril': 'k:esc_barril',
    's:redondo': 'k:esc_redondo', 's:broquel': 'k:esc_broquel', 's:torre': 'k:esc_torre' };
  function alias(k) { k = String(k || '').replace(/[!~]$/, ''); return ALIAS[k] || k; }
  function casaNoPonto(casas, x, y) {
    for (var i = 0; i < casas.length; i++) {
      var r = casas[i].rect;
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return casas[i];
    }
    return null;
  }
  function trocaCinto(cinto, de, para, poe) {
    if (de === para || !cinto[de] || !cinto[de].k) return false;
    var k1 = cinto[de].k, k2 = cinto[para] && cinto[para].k;
    poe(para, k1); poe(de, k2 || null);
    return true;
  }
  window.__loja35Helpers = { alias: alias, casaNoPonto: casaNoPonto, trocaCinto: trocaCinto };

  var st = document.createElement('style');
  st.id = 'loja-drag-parry-35';
  st.textContent =
    '#market{z-index:40!important;pointer-events:auto}' +
    '#marketBox,#marketBox .v8m,#marketBox .v8li,#marketBox .v8fi{pointer-events:auto}' +
    '#marketBox .v8l{pointer-events:auto;cursor:pointer}' +
    '#marketBox .v8l img,#marketBox .v8l .pr,#marketBox .v8l .qtd{pointer-events:none}' +
    '#marketBox .v8pvbig img{opacity:1!important;visibility:visible!important}' +
    '#hx .barra12{pointer-events:auto}' +
    '#hx .barra12>*{pointer-events:auto}' +
    '#hx .barra12>*>*{pointer-events:none}';
  (document.head || document.documentElement).appendChild(st);

  function log(m) { console.log(m); }
  function salva() { try { if (typeof saveGame === 'function') saveGame(); } catch (e) {} }

  /* ---- icones da banca + preview da direita ---- */
  var cache = {}, espera = {}, pintadosTotal = 0, ultimoLogLoja = '';
  function pede(rel) {
    if (cache[rel]) return cache[rel];
    if (Date.now() < (espera[rel] || 0)) return Promise.resolve(null);
    if (!window.barathrumDados) return Promise.resolve(null);
    var p = window.barathrumDados.dataUrl(rel).then(function (u) {
      if (!u) { delete cache[rel]; espera[rel] = Date.now() + 3000; }
      return u;
    }).catch(function () { delete cache[rel]; espera[rel] = Date.now() + 3000; return null; });
    cache[rel] = p;
    return p;
  }
  function pintaImg(img) {
    if (!img || !window.V8 || !V8.iconeDe) return;
    var k = alias(img.dataset.ic || img.dataset.k || '');
    if (!k) return;
    var src = img.getAttribute('src') || '';
    if (img.complete && img.naturalWidth > 1 && src.indexOf('data:image/gif') !== 0) {
      if (img.style.opacity === '0') img.style.opacity = '';
      img.style.visibility = 'visible';
      return;
    }
    var u = '';
    try { u = V8.iconeDe(k) || ''; } catch (e) {}
    if (u && u.indexOf('data:') === 0) { /* chifre PNG embutido e afins */
      if (src !== u) { img.onerror = null; img.src = u; pintadosTotal++; }
      img.style.opacity = ''; img.style.visibility = 'visible';
      return;
    }
    if (!u || u.indexOf('dados/itens/') < 0) {
      /* sem PNG pintado: recoloca na fila do retrato do estudio */
      try { if (V8.icone) V8.icone(k); } catch (e) {}
      return;
    }
    var rel = u.slice(u.indexOf('dados/'));
    pede(rel).then(function (d) {
      if (!d || !img.isConnected) return;
      img.onerror = null;
      if (img.getAttribute('src') !== d) { img.src = d; pintadosTotal++; }
      img.style.opacity = ''; img.style.visibility = 'visible';
      var rot = img.parentNode && img.parentNode.querySelector('.sem-ic');
      if (rot) rot.remove();
    });
  }
  function garantePreview(el) {
    var fi = el.querySelector('.v8fi');
    var sel = el.querySelector('.v8li .v8l.on') || el.querySelector('.v8li .v8l');
    if (!fi || !sel) return null;
    var k = alias(String(sel.dataset.k || '').split('#')[0]);
    var caixa = fi.querySelector('.v8pvbig');
    if (!caixa) {
      caixa = document.createElement('div');
      caixa.className = 'v8pvbig';
      fi.insertBefore(caixa, fi.firstChild);
    }
    var img = caixa.querySelector('img');
    if (!img) {
      img = document.createElement('img');
      img.alt = ''; img.draggable = false;
      caixa.appendChild(img);
    }
    if (k && img.dataset.ic !== k) {
      img.dataset.ic = k;
      var orig = sel.querySelector('img[data-ic]');
      var s = orig && orig.getAttribute('src');
      if (s && s.indexOf('data:image/gif') !== 0) img.src = s;
      else img.removeAttribute('src');
    }
    pintaImg(img);
    return img;
  }
  function pintaLoja() {
    var el = document.getElementById('marketBox');
    var mk = document.getElementById('market');
    if (!el || !mk || !mk.classList.contains('open')) return null;
    var imgs = Array.prototype.slice.call(el.querySelectorAll('.v8li .v8l img[data-ic]'));
    imgs.forEach(pintaImg);
    var pv = garantePreview(el);
    var ok = imgs.filter(function (i) {
      return i.complete && i.naturalWidth > 1 &&
        (i.getAttribute('src') || '').indexOf('data:image/gif') !== 0;
    }).length;
    var sel = el.querySelector('.v8li .v8l.on');
    var estado = 'loja35: icones ' + ok + '/' + imgs.length +
      ' preview=' + (pv ? (pv.dataset.ic || '?') + ':' + pv.naturalWidth + 'x' + pv.naturalHeight : 'ausente') +
      ' sel=' + (sel ? sel.dataset.k : 'nenhum');
    if (estado !== ultimoLogLoja) { ultimoLogLoja = estado; log(estado); }
    return { ok: ok, total: imgs.length, preview: pv };
  }
  setInterval(pintaLoja, 350);

  /* ---- clique morto em segundo plano: pointerdown sem click ---- */
  var pendente = null;
  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest('#marketBox .v8li .v8l, #marketBox .ab [data-l], #marketBox .ab [data-g]');
    if (!b) return;
    pendente = { b: b, k: b.dataset.k || b.dataset.l || b.dataset.g, t: Date.now(), clicou: false };
    setTimeout(function () {
      if (!pendente || pendente.b !== b || pendente.clicou) return;
      if (!b.isConnected) return;
      var sel = document.querySelector('#marketBox .v8li .v8l.on');
      if (b.classList.contains('v8l') && sel && sel.dataset.k === b.dataset.k) return;
      log('loja35: clique refeito (pointerdown sem click) alvo=' + pendente.k);
      b.click();
      setTimeout(pintaLoja, 60);
    }, 380);
  }, true);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#marketBox .v8li .v8l, #marketBox .ab [data-l], #marketBox .ab [data-g], #marketBox .v8ac [data-n]');
    if (!b) return;
    if (pendente && pendente.b === b) pendente.clicou = true;
    log('loja35: clique alvo=' + (b.dataset.k || b.dataset.l || b.dataset.g || ('comprar/vender x' + b.dataset.n)));
    setTimeout(pintaLoja, 60);
    setTimeout(pintaLoja, 500);
  }, true);

  /* ---- modal: Esc cancela, abertura/cancelamento no log ---- */
  var modalAberto = false;
  setInterval(function () {
    var m = document.querySelector('.v8conf');
    if (m && !modalAberto) { modalAberto = true; log('loja35: modal aberto "' + (m.getAttribute('aria-label') || '') + '"'); }
    if (!m && modalAberto) { modalAberto = false; log('loja35: modal fechado'); }
  }, 200);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var m = document.querySelector('.v8conf');
    if (!m) return;
    var botoes = m.querySelectorAll('button');
    for (var i = 0; i < botoes.length; i++) {
      if (/^N[aã]o$/i.test(botoes[i].textContent.trim())) {
        e.preventDefault(); e.stopPropagation();
        log('loja35: modal cancelado por Esc');
        botoes[i].click();
        return;
      }
    }
  }, true);

  /* ---- parry/guarda de escudo andando para tras ---- */
  var ultimoParryLog = 0;
  setInterval(function () {
    try {
      if (typeof player === 'undefined' || !player || player.dead) return;
      if (!player.blocking || player.shieldType === 'nenhum') return;
      var tras = window.V8 && V8.segurando && V8.segurando('tras');
      if (!tras) return;
      var ave = window.V8 && typeof V8.ave === 'number' ? V8.ave : 0;
      var cy = typeof camYaw === 'number' ? camYaw : null;
      if (ave > .5 && cy !== null && player.rollT <= 0 && player.atkT <= 0) {
        var d = Math.atan2(Math.sin(cy - player.yaw), Math.cos(cy - player.yaw));
        player.yaw += d * .55; /* encara a camera: escudo na frente, passo para tras */
      }
      if (Date.now() - ultimoParryLog > 900) {
        ultimoParryLog = Date.now();
        log('parry35: escudo erguido andando para tras ave=' + ave.toFixed(2) +
          ' fp=' + (window.V8 && V8.fpOn ? 1 : 0) +
          ' yaw=' + player.yaw.toFixed(3) + ' camYaw=' + (cy === null ? '?' : cy.toFixed(3)) +
          ' parryT=' + (typeof parryT === 'number' ? parryT.toFixed(3) : '?'));
      }
    } catch (err) { /* sem estado de jogo ainda */ }
  }, 120);

  function instala() {
    if (!window.V8) return false;
    V8.loja35 = { pinta: pintaLoja };
    log('loja35: banca pinta icone/preview, clique refeito, modal Esc, drag HUD, parry tras; inventario intocado');
    return true;
  }
  if (!instala()) {
    var t = setInterval(function () { if (instala()) clearInterval(t); }, 250);
    setTimeout(function () { clearInterval(t); }, 120000);
  }
})();
