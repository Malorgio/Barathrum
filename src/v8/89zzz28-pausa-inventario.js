/* ---------- SOM DO INVENTÁRIO (Felipe, 30/12) ----------
   Abrir e fechar soa baú de madeira, não zíper. A pausa mora em 89zzzy4. */
(function () {
  if (window.__pausaInventario) return;
  window.__pausaInventario = true;

  /* inventário: título e baú de madeira ao abrir, tampa ao fechar.
     Observa a classe da tela: toggleEquip interno não é global. */
  function tituloInventario() {
    /* a tela real e .tl.iv (89zz7), nao #equip: titulo em h1/h2 */
    document.querySelectorAll('.mz h1,.mz h2,#equip h1,#equip h2').forEach(function (h) {
      if (h.textContent.trim() === 'Mochila') { h.textContent = 'Inventário'; console.log('inventario: titulo Inventario'); }
    });
  }
  function observaEquip() {
    var el = document.getElementById('equip');
    if (!el) return false;
    if (el.__pausaInventario) return true;
    el.__pausaInventario = true;
    var aberta = el.classList.contains('open');
    var bau = function (abrindo) {
      try {
        console.log('inventario: bau ' + (abrindo ? 'abrindo' : 'fechando') + ' pedido'); if (!V8 || !V8.som) { console.log('inventario: bau sem V8.som'); return; }
        var pp = window.__player; var x = pp ? pp.pos.x : 0, z = pp ? pp.pos.z : 0;
        if (abrindo) {
          console.log('inventario: bau abrindo som=' + V8.som('tabua', x, z, { v: .5, rate: .55, bus: 'tela', livre: 1 }));
          setTimeout(function () { V8.som('correnteSolta', x, z, { v: .22, rate: .7 }); }, 150);
          console.log('inventario: bau de madeira abrindo');
        } else {
          console.log('inventario: bau fechando som=' + V8.som('tabua', x, z, { v: .38, rate: .45, bus: 'tela', livre: 1 }));
          console.log('inventario: tampa do bau fechando');
        }
      } catch (e) { console.log('inventario: bau erro ' + (e && e.message)); }
    };
    new MutationObserver(function () {
      var on = el.classList.contains('open');
      if (on !== aberta) bau(on);
      aberta = on;
      if (on) tituloInventario();
    }).observe(el, { attributes: true, attributeFilter: ['class'], childList: true, subtree: false });
    /* o título nasce no render depois da classe: vigia leve enquanto aberta */
    setInterval(tituloInventario, 400);
    return true;
  }

  observaEquip(); setInterval(observaEquip, 700);
})();
