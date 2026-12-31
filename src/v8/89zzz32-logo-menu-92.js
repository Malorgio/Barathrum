/* ---------- LOGO DO MAIN MENU A 92% (Felipe aprovou 31/12, branch Muse) ----------
   So o titulo BARATHRUM do menu principal encolhe proporcionalmente:
   clamp(44px,7.2vw,104px) -> clamp(40.48px,6.624vw,95.68px), exatos 92%.
   Respiro entre o M final e a ruina ao fundo. Logo, fundo e menu
   nao sao redesenhados; barra de 12 casas/inventario nao entram. */
(function () {
  if (window.__logoMenu92) return;
  window.__logoMenu92 = true;
  var st = document.createElement('style');
  st.id = 'logo-menu-92';
  st.textContent = '#title .logo{font-size:clamp(40.48px,6.624vw,95.68px)!important}';
  (document.head || document.documentElement).appendChild(st);
  console.log('logo menu: titulo a 92% clamp(40.48px,6.624vw,95.68px)');
})();
