/* ---------- REVISÃO 100% (Felipe, 31/12: "tem erros ai revise e deixe 100%") ----------
   Erros achados na revisão das capturas:
   1. HUD baixa demais (bottom 2.4u): números 1234567890-= cortados
      na base da tela. Sobe para 3.8u: continua baixa, número inteiro.
   2. Resto de massa no canto inferior direito: é o canvas do emblema
      do loading (#pas canvas, right/bottom) vazando em jogo. #pas
      fechado some inteiro; em jogo, canvas/.lz do #pas somem salvo
      carta de item aberta (#pas.item.on).
   3. Casas vazias da HUD opacas pretas: o background:#000!important
      da barra12 vencia a translucidez. Vazias ficam rgba .38.
   4. Cinto do inventário: cavalo escuro demais e quantidade do Lume
      miúda no canto. Cavalo clareado, quantidade legível.
   5. Loja: preview da direita sincroniza também por vigia de seleção
      (clique que troca .on sem trocar data-ic) e ícone que falhou
      volta a ser pedido; modal Esc já no 35.
   Sem redesenhar nada: só correção dos erros acima. */
(function () {
  if (window.__revisao37) return;
  window.__revisao37 = true;
  var st = document.createElement('style');
  st.id = 'revisao-100-37';
  st.textContent =
    'html body #hx .barra12{bottom:calc(var(--u)*3.8)!important}' +
    '#pas:not(.on){display:none!important;visibility:hidden!important}' +
    'body.playing #pas:not(.item) canvas,body.playing #pas:not(.item) .lz{display:none!important}' +
    '#pas canvas.embl{display:none!important}' +
    'html body #hx .barra12>*:has(>.sl.nada),html body #hx .barra12>.mt.nada,html body #hx .barra12>.casa-vazia{background:rgba(8,7,6,.38)!important}' +
    'html body #hx .barra12 .sl.nada{background:rgba(8,7,6,.38)!important}' +
    '.mz .c.vz{background:rgba(7,7,6,.22)!important}' +
    '.mz .ci .c.reserva-montaria img{filter:brightness(2.3) contrast(1.05)!important}' +
    '.mz .ci .c.reserva-lume .q{position:absolute;right:6px;bottom:4px;font:600 17px/1 "Avenir Next",sans-serif;color:#f3e6c4;text-shadow:0 1px 2px #000,0 0 4px #000}' +
    '.mz .ci .c.reserva-lume img{filter:brightness(1.35)}' +
    /* logo 92% também na abertura (Felipe: abriu sem o logo 92%) */
    '#cg .q .lg{transform:scale(.92)!important;transform-origin:50% 21%!important}';
  (document.head || document.documentElement).appendChild(st);
  /* modulos da carga injetam CSS depois: reaplica por cima */
  /* reaplica por cima só quando outro estilo entra depois deste: o reenvio
     a cada 1,5 s refazia o estilo da página inteira mesmo sem mudança (auditoria 31/12) */
  if (window.V8ui) V8ui.porUltimo(st);
  else setInterval(function(){ if(st.parentNode && st.parentNode.lastElementChild!==st) st.parentNode.appendChild(st); },1500);

  /* loja: se a seleção mudou e o preview não acompanhou, repinta */
  var ultimoSel = '';
  setInterval(function () {
    var mk = document.getElementById('market');
    if (!mk || !mk.classList.contains('open')) { ultimoSel = ''; return; }
    var sel = document.querySelector('#marketBox .v8li .v8l.on');
    var k = sel ? String(sel.dataset.k || '') : '';
    if (k && k !== ultimoSel) {
      ultimoSel = k;
      if (window.V8 && V8.loja35 && V8.loja35.pinta) {
        V8.loja35.pinta();
        setTimeout(function () { V8.loja35.pinta(); }, 250);
      }
    }
  }, 200);
  console.log('revisao37: HUD numeros inteiros, massa #pas fora, vazias translucidas, cinto legivel, loja preview sincroniza');
})();
