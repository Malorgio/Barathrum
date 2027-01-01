/* ---------- HUD DE 12 CASAS (Felipe aprovou a prévia em 01/01/2027) ----------
   Uma barra só, no centro: 1 mão esquerda, 2 mão direita, 3 munição, 4 luz, 5 cura, 6 a 9 cinto,
   0 arma de reserva, - montaria, = Lume. Todas do mesmo tamanho e com a mesma distância.
   O minimapa, que usava - e =, passou para , e . (70-comandos). O desenho das casas mora em
   89zzzy2-telas.js; aqui fica só a ordem, a tecla e o que cada uma faz. */
(function () {
  if (window.__hud12) return;
  window.__hud12 = true;
  var TECLAS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='];
  var CODIGOS = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal'];

  var st = document.createElement('style');
  st.id = 'hud-12-casas';
  st.textContent =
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
    var res = document.createElement('div');
    res.className = 'rv nada';
    res.setAttribute('aria-label', 'Arma de reserva');
    casas = [maos[0], maos[1], maos[2], c2[0], c2[1], c4[0], c4[1], c4[2], c4[3], res, mt, alm];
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
    console.log('hud12: 12 casas, atalhos 1234567890-=');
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
    var nome = ['mao esquerda', 'mao direita', 'municao', 'tocha', 'cura', 'cinto 1', 'cinto 2', 'cinto 3', 'cinto 4', 'arma de reserva', 'montaria', 'Lume'][i];
    console.log('hud12: tecla ' + TECLAS[i] + ' -> ' + nome);
    try {
      if (i === 0) { if (V8.trocaE) V8.trocaE(); else legado('KeyG'); }
      else if (i === 1) { if (V8.arma && V8.arma.troca) V8.arma.troca(); }
      else if (i === 2) legado('KeyY');
      else if (i === 3) { if (V8.maos4) V8.maos4.usa('tocha'); }
      else if (i === 4) { if (V8.maos4) V8.maos4.usa('curar'); }
      else if (i >= 5 && i <= 8) cinto(i - 5);
      else if (i === 9) {
        var r = V8.eq && V8.eq.reserva;
        if (r && typeof ownedWeapons !== 'undefined' && ownedWeapons.has(r)) cycleWeapon();
        else if (typeof flashPrompt === 'function') flashPrompt('Sem arma de reserva.');
      }
      else if (i === 10) legado('KeyO');
      else if (i === 11 && typeof flashPrompt === 'function') flashPrompt((player.souls | 0).toLocaleString('pt-BR') + ' de Lume.');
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
  if (window.V8) V8.hud12 = { casas: 12, atalhos: TECLAS.slice(), aciona: aciona };
  else {
    var tv = setInterval(function () {
      if (window.V8) { V8.hud12 = { casas: 12, atalhos: TECLAS.slice(), aciona: aciona }; clearInterval(tv); }
    }, 250);
    setTimeout(function () { clearInterval(tv); }, 120000);
  }
})();
