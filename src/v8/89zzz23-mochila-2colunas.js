/* ---------- MOCHILA EM 2 COLUNAS (Felipe, 30/12, branch Muse) ----------
   Layout aprovado no preview: esquerda inventário + cinto, direita
   preview grande do item com ficha. Sem personagem 3D na mochila.
   Tipografia só a que já está no jogo (variáveis --cm-f-* / Alegreya);
   nenhuma fonte nova, nenhum @font-face, nenhum link de fonte.
   Overlay tardio: embrulha renderEquip e reorganiza o DOM já ligado
   (mover nó preserva os handlers de clique/arrastar/teclado). */
(function () {
  if (window.__mochila2col) return;
  window.__mochila2col = true;

  var css = document.createElement('style');
  css.textContent = [
    /* duas colunas: inventário | preview do item */
    '.v8inv{grid-template-columns:minmax(0,1fr) 400px!important;column-gap:72px!important;',
    'font-family:var(--cm-f-serif)!important}',
    '.v8inv h2,.v8inv h3,.v8f,.v8b,.v8cab input{font-family:var(--cm-f-serif)!important}',
    /* personagem 3D fora da mochila (coluna do retrato) */
    '.v8inv>.v8personagem{display:none!important}',
    /* grade respira no centro da coluna esquerda */
    '.v8inv .v8gr{margin:6px auto 0}',
    '.v8inv .v8ci{justify-content:center}',
    '.v8inv .v8fo{text-align:center}',
    /* resumo (defesa/carga/bolso) vira rodapé discreto da esquerda */
    '.v8inv .v8re{max-width:624px;margin:14px auto 0;grid-template-columns:repeat(5,auto);',
    'justify-content:space-between;gap:2px 18px;font-family:var(--cm-f-serif)}',
    '.v8inv .v8re dt,.v8inv .v8re dd{display:inline}',
    /* coluna direita: divisor fino dourado com losango de chama, como o preview */
    '.v8inv .v8fi{position:relative;border-left:1px solid rgba(201,162,94,.28);',
    'padding-left:36px;text-align:center;font-family:var(--cm-f-serif)}',
    '.v8inv .v8fi::before{content:"";position:absolute;left:-5px;top:50%;width:9px;height:9px;',
    'transform:rotate(45deg);border:1px solid var(--cm-gold,#c9a25e);background:#e89646;',
    'box-shadow:inset 0 0 0 2.5px #171310}',
    '.v8inv .v8fi h3{font-size:30px!important;margin-top:10px}',
    '.v8inv .v8fi dl{text-align:left;margin-top:18px}',
    '.v8inv .v8fi .fl{max-width:340px;margin:16px auto}',
    '.v8inv .v8ac{justify-content:center}',
    /* preview grande do item */
    '.v8pvbig{height:250px;display:flex;align-items:center;justify-content:center}',
    '.v8pvbig img{max-width:100%;max-height:250px;object-fit:contain;',
    'filter:drop-shadow(0 10px 14px rgba(0,0,0,.65))}',
    '@media(max-width:980px){.v8inv{grid-template-columns:1fr!important}',
    '.v8inv .v8fi{border-left:0;padding-left:0}}',
    /* tela real da mochila (.mz, 1440x900): grade+cinto esquerda, ficha direita */
    '.mz{font-family:var(--cm-f-serif)!important}',
    '.mz .pj{display:none!important}',
    '.mz .fi{left:792px!important;width:500px!important}',
    '.mz::before{content:"";position:absolute;left:700px;top:56px;bottom:56px;width:1px;',
    'background:rgba(201,162,94,.28)}',
    '.mz::after{content:"";position:absolute;left:696px;top:50%;width:9px;height:9px;',
    'transform:rotate(45deg);border:1px solid var(--cm-gold,#c9a25e);background:#e89646;',
    'box-shadow:inset 0 0 0 2.5px #171310}'
  ].join('');
  document.head.appendChild(css);

  function reorganiza() {
    var inv = document.querySelector('#equipList .v8inv');
    if (!inv) return;
    /* marca e esconde a coluna do personagem (a que tem o retrato #v8pv) */
    var pv = inv.querySelector('#v8pv');
    if (pv) {
      var col = pv;
      while (col.parentElement && col.parentElement !== inv) col = col.parentElement;
      col.classList.add('v8personagem');
      /* resumo desce para a coluna do inventário, como rodapé */
      var re = col.querySelector('.v8re');
      var grade = inv.querySelector('#v8gr');
      if (re && grade && grade.parentElement) grade.parentElement.appendChild(re);
    }
    poePreview();
  }

  var pondo = false;
  function poePreview() {
    if (pondo) return;
    var f = document.getElementById('v8fi');
    if (!f) return;
    var atual = f.querySelector('.v8pvbig');
    /* item em foco: o da ficha (dataset.k) ou o selecionado na grade */
    var k = f.dataset.k;
    var cel = k && document.querySelector('.v8i[data-k="' + CSS.escape(k) + '"]');
    if (!cel) cel = document.querySelector('.v8i.sel');
    var img = cel && cel.querySelector('img[data-ic]');
    if (!img) { if (atual) atual.remove(); return; }
    if (atual && atual.dataset.ic === img.dataset.ic) return;
    pondo = true;
    try {
      if (atual) atual.remove();
      var caixa = document.createElement('div');
      caixa.className = 'v8pvbig';
      caixa.dataset.ic = img.dataset.ic;
      var grande = document.createElement('img');
      grande.alt = '';
      grande.draggable = false;
      grande.dataset.ic = img.dataset.ic;
      if (img.getAttribute('src')) grande.src = img.getAttribute('src');
      caixa.appendChild(grande);
      f.insertBefore(caixa, f.firstChild);
    } finally { pondo = false; }
  }

  /* mostra() reescreve a ficha no hover/clique: recoloca o preview */
  var obs = new MutationObserver(function () { poePreview(); });
  function vigia() {
    var f = document.getElementById('v8fi');
    if (f && !f.__vigiada) { f.__vigiada = true; obs.observe(f, { childList: true }); }
  }

  var _render = window.renderEquip;
  if (typeof _render === 'function') {
    window.renderEquip = function () {
      var r = _render.apply(this, arguments);
      reorganiza();
      vigia();
      return r;
    };
  }
  /* ícones pintam depois (ponte): sincroniza o preview quando a grade pintar */
  setInterval(function () {
    var equip = document.getElementById('equip');
    if (equip && equip.classList.contains('open')) { reorganiza(); vigia(); }
  }, 700);

  console.log('mochila 2 colunas: inventario esquerda, preview item direita, sem personagem, fonte do jogo');
})();
