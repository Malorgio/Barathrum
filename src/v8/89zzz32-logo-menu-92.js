/* ---------- LOGO DO MAIN MENU A 92% (Felipe aprovou 31/12, branch Muse) ----------
   So o logo BARATHRUM do menu principal encolhe proporcionalmente a 92%,
   respiro entre o M final e a ruina ao fundo. O logo vivo e um canvas
   transparente (#cg .lg) com o desenho dentro: escala o elemento com
   origem no centro do logo (50% 21%), fundo/menu intactos. O titulo
   em texto (#title .logo) acompanha: clamp(44px,7.2vw,104px) ->
   clamp(40.48px,6.624vw,95.68px). Barra 12 casas/inventario nao entram. */
(function () {
  if (window.__logoMenu92) return;
  window.__logoMenu92 = true;
  var st = document.createElement('style');
  st.id = 'logo-menu-92';
  st.textContent =
    '#cg.fundo .q .lg{transform:scale(.92);transform-origin:50% 21%}' +
    '#title .logo{font-size:clamp(40.48px,6.624vw,95.68px)!important}';
  (document.head || document.documentElement).appendChild(st);
  console.log('logo menu: titulo a 92% scale(.92) origem 50% 21%');
})();
