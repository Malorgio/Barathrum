/* ---------- HUD ACESA, DRAG, ESPACO E CARGA (Felipe, 31/12) ----------
   Barra12 sempre acesa em jogo (nao some no imersivo enquanto vitais
   ficam). Drag direto nas casas do cinto da HUD: trocar entre casas,
   arrastar para o inventario/fora remove. Item do inventario arrasta
   para a casa da HUD (data-c, barra sobre a tela do inventario).
   Inventario sem rolagem: grade 5x5 visivel = 25 espacos; espaco e
   regra tanto quanto peso, contador na tela, ganho de arma/armadura
   nova bloqueado sem espaco (nada e apagado do save).
   Carga leve-media-pesada com impacto maior: arma pesa x1,5, armadura
   x1,25 e os passos medio/pesado freiam mais. Sem redesenhar nada. */
(function () {
  if (window.__hudDragEspacoCarga) return;
  window.__hudDragEspacoCarga = true;
  var CAP = 25;

  var st = document.createElement('style');
  st.id = 'hud-drag-espaco-carga';
  st.textContent =
    'body.playing:not(.dlg):not(.v8pag) #hx{opacity:1!important;--v8op:1!important}' +
    '#hx .barra12{opacity:1!important;pointer-events:auto}' +
    '#hx .barra12>*,#hx .barra12 .sl{opacity:1!important}' +
    '#hx .barra12.fora{opacity:1!important}' +
    '#hx .barra12>*{pointer-events:auto;touch-action:none}' +
    'body:has(#equip.open) #hx{z-index:9!important;opacity:1!important}' +
    'body:has(#equip.open) #hx>*:not(.barra12){visibility:hidden!important}' +
    '.mz .gr{overflow:hidden!important}' +
    '.mz .fi{overflow:hidden!important}' +
    '.mzarr{z-index:80!important;pointer-events:none}' +
    '.barra12 .arrastando{opacity:.45!important}';
  (document.head || document.documentElement).appendChild(st);

  function salva() { try { if (typeof saveGame === 'function') saveGame(); } catch (e) {} }
  function aviso(t) { try { if (typeof flashPrompt === 'function') flashPrompt(t); } catch (e) {} console.log(t); }

  /* ---- casas do cinto na HUD: alvo de drop e arrastaveis ---- */
  function marcaCasas() {
    var hx = document.getElementById('hx');
    if (hx && document.body.classList.contains('playing')) {
      hx.style.setProperty('opacity', '1', 'important');
      hx.style.setProperty('--v8op', '1', 'important');
    }
    var barra = document.querySelector('#hx .barra12');
    if (!barra) return false;
    barra.classList.remove('fora');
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
      arr.g.className = 'mzarr';
      var k = V8.cinto[arr.de].k;
      arr.g.innerHTML = V8.img ? V8.img(k) : '';
      arr.g.style.cssText = 'position:fixed;width:56px;height:56px;transform:translate(-50%,-50%)';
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
      aviso('hud drag: cinto ' + (a.de + 1) + ' <-> cinto ' + (j + 1));
    } else if (!casa) {
      V8.poeCinto(a.de, null);
      aviso('hud drag: cinto ' + (a.de + 1) + ' esvaziado');
    } else return;
    salva();
  }
  document.addEventListener('pointerup', fimArr, true);
  document.addEventListener('pointercancel', fimArr, true);

  /* ---- espaco: 25 casas visiveis, sem rolagem ---- */
  function usados() {
    try { return window.V8 && V8.bolsa ? V8.bolsa().length : 0; } catch (e) { return 0; }
  }
  function contador() {
    var mz = document.querySelector('.mz');
    if (!mz || !document.getElementById('equip').classList.contains('open')) return;
    var ca = mz.querySelector('.ca');
    if (!ca) return;
    var u = usados(), peso = '';
    try {
      if (typeof carryWeight === 'function' && typeof carryCap === 'function')
        peso = ' · Peso ' + V8ui.num(carryWeight()) + ' de ' + V8ui.num(carryCap()) + ' kg';
    } catch (e) {}
    var txt = 'Espaço ' + u + '/' + CAP + peso + (u >= CAP ? ' · sem espaço: largue algo' : '');
    if (ca.dataset.espaco !== txt) { ca.dataset.espaco = txt; ca.textContent = txt; }
  }
  function semEspaco(novo) {
    if (!novo) return false;
    if (usados() < CAP) return false;
    aviso('Sem espaço no inventário (' + usados() + '/' + CAP + '). Largue algo antes.');
    return true;
  }
  var travaGanho = false;
  function instalaTrava() {
    if (travaGanho) return true;
    try {
      if (typeof gainWeapon === 'function' && typeof gainArmor === 'function') {
        var gw = gainWeapon, ga = gainArmor;
        gainWeapon = function (id) { if (semEspaco(!(typeof ownedWeapons !== 'undefined' && ownedWeapons.has(id)))) return; return gw(id); };
        gainArmor = function (id) { if (semEspaco(!(typeof ownedArmors !== 'undefined' && ownedArmors.has(id)))) return; return ga(id); };
        travaGanho = true;
        console.log('inventario: espaco ' + CAP + ' trava ganho de arma/armadura nova');
        return true;
      }
    } catch (e) { console.warn('inventario: trava de espaco falhou', e); }
    return false;
  }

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

  setInterval(function () { marcaCasas(); contador(); instalaTrava(); instalaCarga(); }, 500);
  marcaCasas();
  console.log('hud drag/espaco/carga: barra acesa, drag cinto HUD, inventario sem rolagem ' + CAP + ' espacos');
})();
