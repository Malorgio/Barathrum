/* ---------- REVISÃO DE 31/12 ----------
   O #pas fechado (loading) não vaza para o jogo, e o logo da abertura fica a 92%. Barra, inventário e loja têm desenho próprio em 89zzzy2-telas.js. */
(function () {
  if (window.__revisao37) return;
  window.__revisao37 = true;
  var st = document.createElement('style');
  st.id = 'revisao-100-37';
  st.textContent =
    '#pas:not(.on){display:none!important;visibility:hidden!important}' +
    'body.playing #pas:not(.item) canvas,body.playing #pas:not(.item) .lz{display:none!important}' +
    '#pas canvas.embl{display:none!important}' +
    /* logo 92% também na abertura (Felipe: abriu sem o logo 92%) */
    '#cg .q .lg{transform:scale(.92)!important;transform-origin:50% 21%!important}';
  (document.head || document.documentElement).appendChild(st);
  /* modulos da carga injetam CSS depois: reaplica por cima */
  /* reaplica por cima só quando outro estilo entra depois deste: o reenvio
     a cada 1,5 s refazia o estilo da página inteira mesmo sem mudança (auditoria 31/12) */
  if (window.V8ui) V8ui.porUltimo(st);
  else setInterval(function(){ if(st.parentNode && st.parentNode.lastElementChild!==st) st.parentNode.appendChild(st); },1500);

  console.log('revisao37: massa #pas fora, logo 92%');
})();
