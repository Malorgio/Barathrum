/* ---------- ITENS CARREGAM STATUS + ÍCONE DA MOCHILA (Felipe, 30/12, branch Muse) ----------
   O que se tira de um corpo não vem limpo:
   - armadura de morto: chance de vir imunda. Vestir suja de uma vez e
     continua sujando devagar; lavar-se com sabão limpa corpo e armadura.
   - comida de monstro/morto: chance de vir infectada. Comer crua arrisca
     doença; cozinhar na fogueira mata o que vinha nela.
   - arma de quem embosca, de morto ou de fera: chance de carregar veneno
     do tipo da fonte, com proc baixo por golpe e sem empilhar com o pote.
   Chances balanceadas contra o resto: veneno de inimigo em você já é 5%
   por golpe sofrido; aqui o proc é 12% e o dano é menor que o do pote
   (1,5/s por 5s contra 2/s por 6s), porque a arma não gasta dose.
   Doença por comida infectada é 35% ao comer, e contractDisease ainda
   passa pela resistência do corpo — comer de monstro é risco, não sentença.
   Ícone da mochila: retrato que falhava ficava cacheado como imagem vazia
   e o slot parecia vazio para sempre. Aqui slot sem ícone mostra o nome
   do item até o retrato chegar, e a falha é tentada de novo. */
statusItens: {
  const R = Math.random;
  const S = V8.statusItens = { armImunda: {}, armaVeneno: {}, comidaInf: 0, carneInf: 0 };
  const MORTO = /esquelet|morto|afogad|enforcad|cripta|sacrist|vazio|revenant|condenad|bispo/i;
  const EMBOSCA = /assassin|emboscad|mercen[aá]ri|bandid|ladr|batedor|contraband|saltead|desertor/i;
  const FERA = /javali|urso|lobo|matilha|pestilent|c[ãa]o|fera|monstro|tentacular|agarrador|ogro/i;
  const fonteDe = e => {
    if (!e) return null;
    const n = ((e.kind || '') + ' ' + (e.especie || '') + ' ' + (e.baseName || '') + ' ' + (e.name || ''));
    if (MORTO.test(n)) return 'cova';
    if (EMBOSCA.test(n)) return 'lamina';
    if (e.especie || e.animal || FERA.test(n)) return 'fera';
    return 'gente';
  };
  /* contexto do drop: quem morreu acompanha o globo até a mão pegar */
  let ctx = null;
  if (typeof rollDrop === 'function') {
    const _rd = rollDrop;
    rollDrop = function (e) { const a = ctx; ctx = fonteDe(e); try { return _rd.apply(this, arguments); } finally { ctx = a; } };
  }
  if (typeof dropLoot === 'function') {
    const _dl = dropLoot;
    dropLoot = function (zone, x, z, label, fn, color, ttl) {
      const f = ctx;
      return _dl(zone, x, z, label, () => {
        const a = ctx, antes = player.food, antesCarne = (player.kit && player.kit.carne) || 0;
        ctx = f;
        try { fn(); } finally { ctx = a; }
        if (player.food > antes) { const b = ctx; ctx = f; rolaComida(player.food - antes, false); ctx = b; ultFood = player.food; }
        const carne = ((player.kit && player.kit.carne) || 0) - antesCarne;
        if (carne > 0) { const b = ctx; ctx = f; rolaComida(carne, true); ctx = b; }
      }, color, ttl);
    };
  }
  const CH = {
    armadura: { cova: .60, gente: .20, lamina: .25, fera: .35 },
    comida: { cova: .45, gente: .15, lamina: .15, fera: .40 },
    arma: { cova: .30, lamina: .45, fera: .25, gente: .08 },
  };
  const rolaArmadura = id => {
    if (!ctx || !ARMORS[id] || S.armImunda[id]) return;
    if (R() < (CH.armadura[ctx] || 0)) {
      S.armImunda[id] = true;
      setTimeout(() => flashPrompt(ARMORS[id].name + ' vem imunda do corpo. Vestir assim vai feder.'), 600);
    }
  };
  const rolaArma = id => {
    if (!ctx || !WEAPONS[id] || S.armaVeneno[id] || WEAPONS[id].type === 'ranged') return;
    if (R() < (CH.arma[ctx] || 0)) {
      S.armaVeneno[id] = ctx === 'gente' ? 'lamina' : ctx;
      const nome = { cova: 'veneno de cova', lamina: 'veneno de lâmina', fera: 'veneno de fera' }[S.armaVeneno[id]];
      setTimeout(() => flashPrompt(WEAPONS[id].name + ' carrega ' + nome + ' na lâmina.'), 600);
    }
  };
  const rolaComida = (n, carne) => {
    if (!ctx || !(n > 0)) return;
    const p = CH.comida[ctx] || 0;
    let inf = 0; for (let i = 0; i < n; i++) if (R() < p) inf++;
    if (!inf) return;
    if (carne) S.carneInf += inf; else S.comidaInf += inf;
    setTimeout(() => flashPrompt('A comida cheira errado. Pode estar infectada.'), 600);
  };
  if (typeof gainArmor === 'function') { const o = gainArmor; gainArmor = function (id) { const r = o.apply(this, arguments); rolaArmadura(id); return r; }; }
  if (typeof gainWeapon === 'function') { const o = gainWeapon; gainWeapon = function (id) { const r = o.apply(this, arguments); rolaArma(id); return r; }; }
  if (V8.dar) {
    const o = V8.dar;
    V8.dar = function (k, n) {
      const antes = player.food, antesCarne = (player.kit && player.kit.carne) || 0;
      const r = o.apply(this, arguments);
      const [a, b] = String(k).split(':');
      if (a === 'a') rolaArmadura(b);
      else if (a === 'w') rolaArma(b);
      else if (k === 'c:food') rolaComida(Math.max(0, player.food - antes) || n || 1, false);
      else if (k === 'k:carne') rolaComida(Math.max(0, ((player.kit && player.kit.carne) || 0) - antesCarne) || n || 1, true);
      return r;
    };
  }
  /* comida do globo: player.food sobe dentro do callback do drop */
  let ultFood = null, comendo = false;
  if (typeof updateSurvival === 'function') {
    const o = updateSurvival;
    updateSurvival = function (dt) {
      const r = o.apply(this, arguments);
      if (ultFood !== null && player.food > ultFood && ctx) rolaComida(player.food - ultFood, false);
      if (ultFood !== null && player.food < ultFood && !comendo && S.comidaInf > 0) {
        /* saiu sem comer cru: cozinhou, vendeu ou largou — infecção vai junto */
        S.comidaInf = Math.max(0, S.comidaInf - (ultFood - player.food));
      }
      ultFood = player.food;
      /* armadura imunda vestida suja devagar: ~30 min até o povo notar */
      if (S.armImunda[player.armor] && V8.oficio && V8.oficio.suja) V8.oficio.suja(dt * .03);
      return r;
    };
  }
  /* vestir armadura imunda suja de uma vez */
  if (typeof equipArmor === 'function') {
    const o = equipArmor;
    equipArmor = function (id) {
      const antes = player.armor, r = o.apply(this, arguments);
      if (id !== antes && S.armImunda[id] && V8.oficio && V8.oficio.suja) {
        V8.oficio.suja(18);
        flashPrompt('O cheiro do morto sobe da armadura. Você está imundo.');
      }
      return r;
    };
  }
  /* lavar-se com sabão limpa também a armadura vestida */
  if (V8.oficio && V8.oficio.lava) {
    const o = V8.oficio.lava;
    V8.oficio.lava = function (sab) {
      const r = o.apply(this, arguments);
      if (r && sab && S.armImunda[player.armor]) {
        delete S.armImunda[player.armor];
        setTimeout(() => flashPrompt('A espuma tira o morto da armadura também.'), 800);
      }
      return r;
    };
  }
  /* comer: unidade infectada arrisca doença; cozinhar não passa por aqui */
  const comeInfectado = carne => {
    const inf = carne ? S.carneInf : S.comidaInf;
    const total = carne ? ((player.kit && player.kit.carne) || 0) + 1 : player.food + 1;
    if (!inf || total <= 0) return;
    if (R() >= inf / total) return;
    if (carne) S.carneInf--; else S.comidaInf--;
    if (R() < .35 && typeof contractDisease === 'function') {
      setTimeout(() => { if (!player.dead) contractDisease(R() < .6 ? 'infeccao' : 'pantano'); }, 2500);
    } else {
      setTimeout(() => { if (!player.dead) flashPrompt('O estômago revira, mas aguenta.'); }, 2500);
    }
  };
  if (typeof consume === 'function') {
    const o = consume;
    consume = function (kind) {
      const antes = player.food;
      comendo = true;
      const r = o.apply(this, arguments);
      comendo = false;
      if (kind === 'food' && player.food < antes) comeInfectado(false);
      ultFood = player.food;
      return r;
    };
  }
  if (V8.usaItem) {
    const o = V8.usaItem;
    V8.usaItem = function (it) {
      const k = it && it.k, antes = (player.kit && player.kit.carne) || 0;
      const r = o.apply(this, arguments);
      if (k === 'k:carne' && ((player.kit && player.kit.carne) || 0) < antes) comeInfectado(true);
      return r;
    };
  }
  /* arma com veneno: proc por golpe, sem empilhar com o pote nem com si mesma */
  if (typeof damageEnemy === 'function' && V8.envenena) {
    const o = damageEnemy;
    damageEnemy = function (e, d, k) {
      const r = o.apply(this, arguments);
      const tipo = S.armaVeneno[player.weapon];
      if (!tipo || !e || e.dead || e.veneno || e.hp === undefined) return r;
      if (V8.lamina && V8.lamina.doses > 0 && V8.lamina.arma === player.weapon) return r;
      if (R() < .12) V8.envenena(e, 5, 1.5);
      return r;
    };
  }
  /* ficha diz o que o item carrega */
  if (V8.ficha) {
    const o = V8.ficha;
    V8.ficha = function (it) {
      let h = o.apply(this, arguments);
      if (!it || !it.k) return h;
      const [a, b] = it.k.split(':');
      let linha = '';
      if (a === 'a' && S.armImunda[b]) linha = 'Imunda: vestir suja e o povo nota. Lavar-se com sabão limpa.';
      else if (a === 'w' && S.armaVeneno[b]) linha = 'Carrega veneno: cada golpe tem 12% de envenenar.';
      else if (it.k === 'c:food' && S.comidaInf > 0) linha = 'Parte desta comida pode estar infectada. Cozinhar resolve.';
      else if (it.k === 'k:carne' && S.carneInf > 0) linha = 'Parte desta carne pode estar infectada. Cozinhar resolve.';
      if (linha && h.includes('</dl>')) h = h.replace('</dl>', '<dt>Estado</dt><dd>' + linha + '</dd></dl>');
      return h;
    };
  }
  /* guardar no save */
  if (V8.saveExtra && V8.applyExtra) {
    const s = V8.saveExtra, a = V8.applyExtra;
    V8.saveExtra = () => ({ ...s(), statusItens: { armImunda: S.armImunda, armaVeneno: S.armaVeneno, comidaInf: S.comidaInf, carneInf: S.carneInf } });
    V8.applyExtra = v => {
      a(v);
      const q = v && v.statusItens;
      if (q) { S.armImunda = q.armImunda || {}; S.armaVeneno = q.armaVeneno || {}; S.comidaInf = q.comidaInf || 0; S.carneInf = q.carneInf || 0; }
    };
  }
  console.log('status itens: armadura imunda, comida infectada, arma com veneno');

  /* ================= ÍCONE DA MOCHILA =================
     Slot com item nunca parece vazio: sem ícone ainda, mostra o nome;
     retrato/estúdio que falhou não fica cacheado como vazio. */
  const VAZIO = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  const css = document.createElement('style');
  css.textContent = '.mz .c .sem-ic{position:absolute;inset:12% 8%;display:flex;align-items:center;justify-content:center;text-align:center;font:500 12px/1.25 Alegreya Sans,sans-serif;color:rgba(226,212,178,.75);pointer-events:none;overflow:hidden}';
  document.head.appendChild(css);
  if (V8.img) {
    const o = V8.img;
    V8.img = function (k, e) {
      const h = o.apply(this, arguments);
      if (!/src="(data:image\/gif|data:,|")/.test(h)) return h;
      const nome = (V8.nomeDe ? V8.nomeDe(k) : k).split(',')[0];
      return '<span class="sem-ic">' + nome.replace(/</g, '') + '</span>' + h;
    };
  }
  const tentaIcone = img => {
    const k = (img.dataset.ic || '').replace(/[!~]$/, '');
    if (!k) return;
    if (V8.estudio && V8.estudio.CACHE && V8.estudio.CACHE[k] === VAZIO) delete V8.estudio.CACHE[k];
    const pintado = V8.iconeDe && V8.iconeDe(k);
    if (pintado) { img.src = pintado + '?r=' + Date.now(); return; }
    if (V8.icone) V8.icone(k); /* recoloca na fila do retrato */
  };
  setInterval(() => {
    document.querySelectorAll('.tl img[data-ic]').forEach(img => {
      const src = img.getAttribute('src') || '';
      const vazio = src === VAZIO || src === 'data:,' || (img.complete && img.naturalWidth === 0 && src.includes('dados/'));
      if (vazio) tentaIcone(img);
      else if (img.complete && img.naturalWidth > 1) {
        const rot = img.parentNode && img.parentNode.querySelector('.sem-ic');
        if (rot) rot.remove();
      }
    });
  }, 2000);
}
