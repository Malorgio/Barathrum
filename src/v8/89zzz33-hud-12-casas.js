/* ---------- HUD 12 CASAS CENTRALIZADAS (Felipe aprovou 31/12, branch Muse) ----------
   31/12, depois: ficou com 10 casas (1 a 0); - e = são do minimapa e o Lume sai da barra.
   As caixas quadradas que ja existem (mao esquerda, mao direita, municao,
   tocha, cura, cinto 1-4, montaria, Lume) juntadas lado a lado no centro da
   barra inferior, todas na mesma distancia, mesmo tamanho e mesmo desenho.
   A 12a e a caixa vazia ja existente repetida. Numeros embaixo mantidos,
   mesmo tamanho e cor de fonte de antes (--kt), sequencia 1234567890-=,
   e as teclas acionam a casa correspondente. Texto da coluna central
   (#v8col) e barra do alvo mais altos, sem encostar na HUD.
   Inventario nao entra: aguardando Felipe. */
(function () {
  if (window.__hud12) return;
  window.__hud12 = true;
  /* 10 casas, de 1 a 0 (Felipe, 31/12): - e = ficam com o minimapa (ampliar e esconder, 70-comandos).
     Antes a barra prendia as duas teclas e o minimapa nunca as recebia. */
  var TECLAS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
  var CODIGOS = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0'];

  var st = document.createElement('style');
  st.id = 'hud-12-casas';
  st.textContent =
    '#hx .barra12{position:absolute;left:50%;bottom:calc(var(--u)*7.4);transform:translateX(-50%);display:flex;gap:calc(var(--u)*.5);transition:opacity .8s}' +
    '#hx .barra12.fora{opacity:0}' +
    '#hx .barra12:not(.fora)>*{opacity:1!important;transform:none!important}' +
    '#hx .barra12>*{position:relative!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;flex:none;width:calc(var(--u)*5)!important;height:calc(var(--u)*5)!important}' +
    '#hx .barra12 .casa-vazia{background:rgba(8,7,6,.42);box-shadow:inset 0 0 0 1px rgba(226,212,178,.28),0 0 0 1px rgba(0,0,0,.4)}' +
    'body.v8con #hx .barra12 .casa-vazia{background:#000}' +
    /* numeros embaixo: mesmo tamanho e cor de antes (--kt do cinto) */
    '#hx .barra12 kbd{display:block!important;position:absolute;left:0!important;right:0!important;top:calc(100% + var(--u)*.45)!important;bottom:auto!important;width:auto!important;transform:none!important;text-align:center;font:var(--kt)!important;color:rgba(220,207,174,.55)!important;text-shadow:0 1px 2px #000,0 0 4px #000}' +
    /* texto da coluna central mais alto, sem encostar na HUD */
    '#v8col{bottom:19.6vh!important}body.v8chefe #v8col{bottom:23.9vh!important}' +
    'body.dlg #v8col,body.v8fala #v8col{bottom:22.4vh!important}' +
    '#bossBar,body #bossBar{bottom:16.8vh!important}';
  (document.head || document.documentElement).appendChild(st);

  var barra = null, casas = [];
  function rotula() {
    casas.forEach(function (el, i) {
      var k = el.querySelector(':scope > kbd');
      if (!k) { k = document.createElement('kbd'); el.appendChild(k); }
      if (k.textContent !== TECLAS[i]) k.textContent = TECLAS[i];
      if (k.classList.contains('seta')) k.classList.remove('seta');
      if (el.classList.contains('fora')) el.classList.remove('fora');
    });
  }
  function instala() {
    var hx = document.getElementById('hx');
    if (!hx || barra) return !!barra;
    var maos = hx.querySelectorAll('.cruz .mao');
    var c2 = hx.querySelectorAll('.c2 .cx');
    var c4 = hx.querySelectorAll('.c4 > div');
    var mt = hx.querySelector('.mt'), alm = hx.querySelector('.alm');
    if (maos.length < 3 || c2.length < 2 || c4.length < 4 || !mt || !alm) return false;
    barra = document.createElement('div');
    barra.className = 'barra12 rec';
    barra.setAttribute('aria-label', 'Barra de atalhos');
    casas = [maos[0], maos[1], maos[2], c2[0], c2[1], c4[0], c4[1], c4[2], c4[3], mt];
    /* o Lume sai da barra: continua no cinto do inventário. Fora da barra ele voltaria ao canto antigo */
    alm.style.display = 'none';
    casas.forEach(function (el) { barra.appendChild(el); });
    hx.appendChild(barra);
    rotula();
    /* recolhimento imersivo: segue os recipientes antigos */
    var recipientes = [hx.querySelector('.cruz'), hx.querySelector('.c2'), hx.querySelector('.c4')];
    /* a barra piscava: o desenho antigo (89j) refaz a casa do cavalo e as do cinto com a tecla velha ("1" em vez de "6")
       e sem a tecla, e até 0,3 s depois este arquivo punha a certa de volta. Agora a correção vem na mesma hora, antes
       de a tela ser desenhada, sempre que alguém mexe numa casa. */
    if (window.MutationObserver) new MutationObserver(rotula).observe(barra, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    setInterval(function () {
      rotula();
      var fora = recipientes.every(function (r) { return !r || r.classList.contains('fora'); });
      barra.classList.toggle('fora', fora);
    }, 300);
    console.log('hud12: 12 casas centralizadas, mesma distancia, atalhos 1234567890-=, coluna central mais alta');
    return true;
  }
  if (!instala()) {
    var t = setInterval(function () { if (instala()) clearInterval(t); }, 250);
    setTimeout(function () { clearInterval(t); }, 120000);
  }

  function legado(code) {
    var e = new KeyboardEvent('keydown', { code: code, bubbles: true, cancelable: true });
    e.__v72 = e.__v8 = true;
    dispatchEvent(e);
  }
  function cinto(i) {
    var c = window.V8 && V8.cinto && V8.cinto[i];
    if (!c) return;
    V8.cintoI = i; V8.cintoT = 3;
    if (c.n() > 0) { if (!(V8.fazendo && V8.fazendo())) c.usa(); }
    else if (typeof flashPrompt === 'function') flashPrompt('Nada nesse espaço do cinto.');
  }
  function aciona(i) {
    var nome = ['mao esquerda', 'mao direita', 'municao', 'tocha', 'cura', 'cinto 1', 'cinto 2', 'cinto 3', 'cinto 4', 'montaria'][i];
    console.log('hud12: tecla ' + TECLAS[i] + ' -> ' + nome);
    try {
      if (i === 0) { if (V8.trocaE) V8.trocaE(); else legado('KeyG'); }
      else if (i === 1) { if (V8.arma && V8.arma.troca) V8.arma.troca(); }
      else if (i === 2) legado('KeyY');
      else if (i === 3) { if (V8.maos4) V8.maos4.usa('tocha'); }
      else if (i === 4) { if (V8.maos4) V8.maos4.usa('curar'); }
      else if (i >= 5 && i <= 8) cinto(i - 5);
      else if (i === 9) legado('KeyO');
    } catch (err) { console.warn('hud12: acao falhou', err); }
  }
  addEventListener('keydown', function (e) {
    var i = CODIGOS.indexOf(e.code);
    if (i < 0 || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    if (!document.body.classList.contains('playing')) return;
    if (document.body.classList.contains('dlg') || document.body.classList.contains('v8pag')) return;
    if (typeof marketOpen !== 'undefined' && marketOpen) return;
    var a = document.activeElement;
    if (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName || '')) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    aciona(i);
  }, true);
  if (window.V8) V8.hud12 = { casas: 10, atalhos: TECLAS.slice(), aciona: aciona };
  else {
    var tv = setInterval(function () {
      if (window.V8) { V8.hud12 = { casas: 10, atalhos: TECLAS.slice(), aciona: aciona }; clearInterval(tv); }
    }, 250);
    setTimeout(function () { clearInterval(tv); }, 120000);
  }
})();
