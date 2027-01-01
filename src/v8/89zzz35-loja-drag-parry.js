/* ---------- ESCUDO ERGUIDO ANDANDO PARA TRÁS (Felipe, 31/12) ----------
   Na vista de cima o corpo encara a câmera: escudo na frente, passo para trás. A loja saiu daqui em 01/01/2027 (74-mercado). */
(function () {
  if (window.__lojaDragParry35) return;
  window.__lojaDragParry35 = true;

  function log(m) { console.log(m); }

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

})();
