/* ---------- INVENTÁRIO EXATO DA REFERÊNCIA (Felipe, 31/12) ----------
   Screenshot dele: título Inventário à esquerda, grade 6 colunas x
   6 linhas sem rolagem, ficha grande à direita, linha "Cinto" com
   separador embaixo da grade e as casas do cinto na mesma largura.
   As duas últimas casas do cinto são sempre reservadas: montaria
   (ícone do cavalo, dados/hud/montaria.jpg) e Lume (ícone do saco,
   dados/hud/saco.png, com a quantidade). Reservadas não arrastam,
   não recebem drop, não trocam e não esvaziam. Sem filtros, sem
   "X Lume" no topo, sem Reparar tudo, sem personagem à direita,
   sem barra da HUD duplicada sobre o inventário. Elementos, fonte
   e tamanho de casa (92px) são os que já existem; só o layout
   passa a ser o da referência. Mecânica e save não mudam: o cinto
   continua com 4 casas usáveis (1-4) + montaria + Lume. */
(function () {
  if (window.__inventarioExato) return;
  window.__inventarioExato = true;

  var st = document.createElement('style');
  st.id = 'inventario-exato-36';
  st.textContent =
    /* título e grade 6x6, sem rolagem */
    '.mz h2{left:131px!important;top:54px!important}' +
    '.mz .lu,.mz .nav,.mz .pj,.mz .ca,.mz .mt,.mz .mo{display:none!important}' +
    '.mz .gr{left:127px!important;top:121px!important;width:605px!important;height:605px!important;' +
      'grid-template-columns:repeat(6,92px)!important;grid-auto-rows:92px!important;gap:9px!important;overflow:hidden!important}' +
    '.mz .gr>*:nth-child(n+37){display:none!important}' +
    '.mz .c u{display:none!important}' +
    /* cinto: separador + 6 casas na largura da grade */
    '.mz .hd{left:131px!important;top:730px!important}' +
    '.mz .fio{left:187px!important;top:742px!important;width:541px!important}' +
    '.mz .ci{left:131px!important;top:755px!important;gap:9px!important}' +
    '.mz .ci .c{width:92px!important;height:92px!important}' +
    '.mz .ci .c.reserva{cursor:default}' +
    '.mz .ci .c.reserva-montaria{cursor:pointer}' +
    '.mz .ci .c.reserva img{inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important}' +
    '.mz .ci .c.reserva-lume img{inset:7%!important;width:86%!important;height:86%!important;object-fit:contain!important}' +
    /* rodapé sem Reparar tudo; Jogar fora fica discreto embaixo */
    '.mz .fo{left:131px!important;top:855px!important;width:597px!important}' +
    '.mz .fo button[data-r],.mz .fo button[data-ref]{display:none!important}' +
    /* ficha grande à direita, como a referência */
    '.mz .fi{left:783px!important;top:64px!important;width:548px!important;height:800px!important;' +
      'overflow:hidden!important;background:rgba(10,9,8,.5);box-shadow:inset 0 0 0 1px rgba(205,191,159,.06)}' +
    '.mz .art{width:548px!important;height:392px!important}' +
    '.mz .art img{width:380px!important;height:380px!important}' +
    '.mz .fi h3{font-size:42px!important;line-height:48px!important}' +
    '.mz .nu{width:480px!important}' +
    '.mz .fi .fz,.mz .fi .lo{max-width:480px!important}' +
    /* HUD não duplica sobre o inventário */
    'body:has(#equip.open) #hx{display:none!important}' +
    /* HUD: 12 casas mais baixas, perto da base; resto de massa fora.
       Os recipientes antigos (.cruz/.c2/.c4) ficam vazios depois que
       as casas mudam para a barra12 e o Lume (.alm) herdava fundo/
       respiro da posição antiga no canto inferior direito. */
    '#hx .barra12{bottom:calc(var(--u)*2.4)!important}' +
    '#hx:has(.barra12) .cruz,#hx:has(.barra12) .c2,#hx:has(.barra12) .c4{display:none!important}' +
    '#hx .barra12 .alm{background:#000!important;padding:0!important;overflow:hidden}' +
    '#hx .barra12 .alm small{display:none!important}' +
    '#hx .barra12 .alm img{position:absolute!important;inset:4%!important;width:92%!important;height:92%!important;object-fit:contain!important}' +
    /* casas sem item levemente mais translúcidas (número/borda ficam) */
    '.mz .c.vz{background:rgba(7,7,6,.16)!important}' +
    '.mz .ci .c.vz{background:rgba(7,7,6,.18)!important}' +
    '#hx .barra12 .nada,#hx .barra12 .casa-vazia{background:rgba(8,7,6,.3)!important}' +
    '#hx .barra12>*:has(>.sl.nada){background:rgba(0,0,0,.35)!important}' +
    '.mz .ci .c.reserva-montaria img{filter:brightness(1.7) contrast(1.05)!important}' +
    /* resto de massa: telas fechadas não vazam para a HUD em jogo */
    'body.playing #pas:not(.on){display:none!important}' +
    'body.playing #tt{display:none!important}' +
    '#equip:not(.open){visibility:hidden!important}' +
    '#hx .barra12 .alm .lz{display:none!important}';
  (document.head || document.documentElement).appendChild(st);

  function lume() {
    try { return Math.floor(player.coins).toLocaleString('pt-BR'); } catch (e) { return '0'; }
  }
  function temMontaria() {
    try { var T = window.V8 && V8.montaria; return !!(T && T.ok && T.tipo && !T.morto); } catch (e) { return false; }
  }

  function arranja() {
    var mz = document.querySelector('#equipList .mz');
    if (!mz) return;
    var h2 = mz.querySelector('h2');
    if (h2 && h2.textContent !== 'Inventário') h2.textContent = 'Inventário';

    /* grade sempre 6x6 cheia de casas, sem rolagem */
    var gr = mz.querySelector('.gr');
    if (gr) {
      var reais = gr.querySelectorAll(':scope > :not(.vz36)').length;
      var alvo = Math.max(0, 36 - reais);
      var fill = gr.querySelectorAll(':scope > .vz36');
      if (fill.length < alvo) {
        for (var i = fill.length; i < alvo; i++) {
          var s = document.createElement('span');
          s.className = 'c vz vz36';
          gr.appendChild(s);
        }
      } else if (fill.length > alvo) {
        for (var j = alvo; j < fill.length; j++) fill[j].remove();
      }
      if (gr.scrollTop) gr.scrollTop = 0;
    }

    /* cinto: 1-4 usáveis + montaria + Lume reservadas no fim */
    var ci = mz.querySelector('.ci');
    if (!ci) return;
    var mont = ci.querySelector('.reserva-montaria');
    if (!mont) {
      mont = document.createElement('button');
      mont.className = 'c reserva reserva-montaria';
      mont.setAttribute('aria-label', 'Montaria');
      mont.innerHTML = '<kbd>O</kbd><img src="dados/hud/montaria.jpg" alt="" draggable="false">';
      mont.addEventListener('pointerdown', function (e) { e.stopPropagation(); }, true);
      mont.addEventListener('click', function (e) {
        e.stopPropagation();
        if (!temMontaria()) {
          if (typeof flashPrompt === 'function') flashPrompt('Você não tem montaria.');
          return;
        }
        if (typeof toggleEquip === 'function') toggleEquip(false);
        V8.montaria.assobia();
      });
      ci.appendChild(mont);
    }
    mont.classList.toggle('vz', !temMontaria());
    var lu = ci.querySelector('.reserva-lume');
    if (!lu) {
      lu = document.createElement('button');
      lu.className = 'c reserva reserva-lume';
      lu.setAttribute('aria-label', 'Lume');
      lu.innerHTML = '<img src="dados/hud/saco.png" alt="" draggable="false"><span class="q"></span>';
      lu.addEventListener('pointerdown', function (e) { e.stopPropagation(); e.preventDefault(); }, true);
      lu.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); });
      ci.appendChild(lu);
    }
    var q = lu.querySelector('.q');
    if (q && q.textContent !== lume()) q.textContent = lume();
    /* reservadas sempre as duas últimas, nessa ordem */
    if (ci.lastElementChild !== lu) ci.appendChild(lu);
    if (lu.previousElementSibling !== mont) ci.insertBefore(mont, lu);
  }

  setInterval(arranja, 250);
  arranja();
  console.log('inventario36: grade 6x6 sem rolagem, ficha direita, cinto 1-4 + montaria + lume reservadas, sem filtros/X Lume/Reparar tudo');
})();
