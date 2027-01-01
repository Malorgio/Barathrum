/* ---------- ARRASTAR NA BARRA E PESO DAS ARMAS (Felipe, 31/12) ----------
   As casas do cinto na barra trocam entre si, e soltas fora dela se esvaziam. As outras têm função fixa.
   Arma pesa x1,5 e armadura x1,25, e os passos médio e pesado freiam mais. Desenho e espaço saíram daqui em 01/01/2027. */
(function () {
  if (window.__hudDragEspacoCarga) return;
  window.__hudDragEspacoCarga = true;
  function salva() { try { if (typeof saveGame === 'function') saveGame(); } catch (e) {} }
  function aviso(t) { try { if (typeof flashPrompt === 'function') flashPrompt(t); } catch (e) {} console.log(t); }

  /* ---- casas do cinto na HUD: alvo de drop e arrastaveis ---- */
  function marcaCasas() {
    var barra = document.querySelector('#hx .barra12');
    if (!barra) return false;
    Array.prototype.forEach.call(barra.children, function (el, i) {
      if (i >= 5 && i <= 8) el.dataset.c = String(i - 5);
      el.dataset.casa = String(i);
    });
    return true;
  }

  var arr = null;
  document.addEventListener('pointerdown', function (e) {
    var casa = e.target.closest && e.target.closest('#hx .barra12>*');
    if (!casa || e.button) return;
    var i = +casa.dataset.casa;
    if (!(i >= 5 && i <= 8)) return; /* maos/municao/tocha/cura/montaria/lume: funcao fixa */
    if (!window.V8 || !V8.cinto || !V8.cinto[i - 5] || !V8.cinto[i - 5].k) return;
    arr = { de: i - 5, x: e.clientX, y: e.clientY, g: null, el: casa };
  }, true);
  document.addEventListener('pointermove', function (e) {
    if (!arr) return;
    if (!arr.g && Math.hypot(e.clientX - arr.x, e.clientY - arr.y) > 9) {
      arr.g = document.createElement('div');
      arr.g.className = 'tlarr';
      var k = V8.cinto[arr.de].k;
      arr.g.innerHTML = V8.img ? V8.img(k) : '';
      arr.g.style.cssText = 'width:56px;height:56px;margin:-28px 0 0 -28px';
      document.body.appendChild(arr.g);
      arr.el.classList.add('arrastando');
    }
    if (arr.g) { arr.g.style.left = e.clientX + 'px'; arr.g.style.top = e.clientY + 'px'; }
  }, true);
  function fimArr(e) {
    if (!arr) return;
    var a = arr; arr = null;
    if (!a.g) return;
    a.g.remove(); a.el.classList.remove('arrastando');
    if (e.type !== 'pointerup') return;
    var alvo = document.elementFromPoint(e.clientX, e.clientY);
    var casa = alvo && alvo.closest && alvo.closest('#hx .barra12>*');
    var k1 = V8.cinto[a.de] && V8.cinto[a.de].k;
    if (!k1) return;
    if (casa && casa.dataset.c !== undefined && +casa.dataset.c !== a.de) {
      var j = +casa.dataset.c, k2 = V8.cinto[j] && V8.cinto[j].k;
      V8.poeCinto(j, k1);
      V8.poeCinto(a.de, k2 || null);
    } else if (!casa) {
      V8.poeCinto(a.de, null);
    } else return;
    salva();
  }
  document.addEventListener('pointerup', fimArr, true);
  document.addEventListener('pointercancel', fimArr, true);

  /* ---- carga: armas e armaduras pesam mais nos passos ---- */
  var cargaFeita = false;
  function instalaCarga() {
    if (cargaFeita) return true;
    try {
      if (window.V8 && V8.peso && V8.peso.T && typeof weaponKg === 'function' && typeof armorKg === 'function') {
        var wk = weaponKg, ak = armorKg;
        weaponKg = function (id) { return Math.round(wk(id) * 1.5 * 10) / 10; };
        armorKg = function (id) { return Math.round(ak(id) * 1.25 * 10) / 10; };
        var T = V8.peso.T;
        Object.assign(T[1], { move: .92, atk: .94, stam: 1.20, volta: .88, roll: .80, nado: .86 });
        Object.assign(T[2], { move: .82, atk: .86, stam: 1.45, volta: .72, roll: .62, nado: .68 });
        cargaFeita = true;
        console.log('carga: arma x1.5, armadura x1.25; media move .955->.92 atk .97->.94 stam 1.1->1.2 roll .88->.80; pesada move .90->.82 atk .92->.86 stam 1.25->1.45 roll .74->.62');
        return true;
      }
    } catch (e) { console.warn('carga: ajuste falhou', e); }
    return false;
  }

  setInterval(function () { marcaCasas(); instalaCarga(); }, 500);
  marcaCasas();
})();
