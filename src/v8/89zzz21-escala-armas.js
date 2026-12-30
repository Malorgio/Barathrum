/* ---------- ESCALA REAL DAS ARMAS (Felipe, 30/12, branch Muse) ----------
   Armas menores, na escala ideal real em relação a quem empunha.
   Os modelos da armaria nascem em centímetros reais (assa esc=.01) e iam
   para a mão, costas e inimigos em escala 1; vários passavam do tamanho
   histórico da peça e dominavam a tela, sobretudo em primeira pessoa.
   Aqui cada família tem um comprimento-alvo real; o fator é medido na
   bounding box do modelo (não chutado) e só encolhe, nunca aumenta:
   fator = clamp(alvo / medido, 0.78, 1). A escala vai na malha, em volta
   do ponto de pega (origem da geometria), então mão, costas/cinto,
   inimigos e primeira pessoa encolhem juntos. Corda e flecha do arco
   acompanham. Dano, alcance, save e HUD não mudam. A tabela medida vai
   para o log com a altura do personagem como régua. */
{
  const ALVO = {
    /* adagas e lâminas curtas */
    adaga: .38, misericordia: .40, punhal: .36, estilete: .38, seax: .42,
    facao: .50, gancho: .35, foice: .45,
    /* espadas */
    espada: .68, gladio: .62, espadaArmar: .88, sabre: .88, falcione: .88,
    khopesh: .82, bispoEspada: .92, espadaQuebrada: .62,
    espadaLonga: 1.05, dragaoGarra: 1.35,
    /* machados e impacto */
    machadinha: .45, machadoLenha: .55, martelo: .42, enxo: .55,
    machado: .75, clava: .68, porrete: .68, maca: .60, estrela: .62,
    macaGuerra: .72, marteloGuerra: .78, picareta: .80, badalo: .72,
    casteloMachado: 1.12, machadoDanes: 1.25, mangual: .85,
    /* hastes */
    lanca: 2.05, montanhaLanca: 2.15, alabarda: 1.95, glaive: 1.95,
    voulge: 1.90, foiceGuerra: 1.95, forcado: 1.75, arpao: 1.85,
    partasana: 2.05, bicoCorvo: 1.45, bordao: 1.70, cajado: 1.65,
    remo: 1.80, pa: 1.25, enxada: 1.35,
    /* distância: comprimento do arco / largura da besta */
    arco: 1.18, arcoLongo: 1.78, arcoComposto: 1.08,
    bestaLeve: .62, besta: .72
  };
  const ALVO_ESCUDO = { broquel: .36, barril: .62, pequeno: .72,
    redondo: .80, grande: 1.05, torre: 1.22 };
  const clampF = f => Math.max(.78, Math.min(1, f));

  /* régua: altura do corpo do jogador na geometria vestida */
  let altura = 2.07;
  try {
    const g = P && P.gF;
    if (g) { g.computeBoundingBox(); const h = g.boundingBox.max.y - g.boundingBox.min.y;
      if (h > 1.2 && h < 2.6) altura = h; }
  } catch (e) { /* fica a régua das medidas HUM: cabeça em 1.95 + raio */ }

  const medeGeo = geo => {
    if (!geo) return 0;
    geo.computeBoundingBox();
    const b = geo.boundingBox;
    return Math.max(b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z);
  };
  const fatores = {}, tabela = [];
  const fatorArma = id => {
    if (fatores[id] !== undefined) return fatores[id];
    fatores[id] = 1;
    let f = 1;
    try {
      const alvo = ALVO[id];
      if (alvo && V8.armaGeo) {
        const medido = medeGeo(V8.armaGeo(id));
        if (medido > .05) f = clampF(alvo / medido);
        tabela.push({ id, medido, alvo, fator: f, final: medido * f });
      }
    } catch (e) { console.warn('escala arma', id, e); }
    fatores[id] = f;
    return f;
  };
  const fatoresEsc = {}, escudoOrig = V8.escudoMalha;
  const fatorEscudo = id => {
    if (fatoresEsc[id] !== undefined) return fatoresEsc[id];
    fatoresEsc[id] = 1; /* trava antes de medir: sem recursão pela malha */
    let f = 1;
    try {
      const alvo = ALVO_ESCUDO[id];
      if (alvo && escudoOrig) {
        const medido = medeGeo(escudoOrig(id).geometry);
        if (medido > .05) f = clampF(alvo / medido);
        tabela.push({ id: 'escudo:' + id, medido, alvo, fator: f, final: medido * f });
      }
    } catch (e) { console.warn('escala escudo', id, e); }
    fatoresEsc[id] = f;
    return f;
  };

  /* malha da arma já nasce na escala real, em volta da pega */
  if (V8.armaMalha && !V8.armaMalha.__escala) {
    const orig = V8.armaMalha;
    V8.armaMalha = function (id, o) {
      const m = orig.apply(this, arguments);
      const f = fatorArma(id);
      if (f !== 1) m.scale.setScalar(f);
      m.userData.escala = f;
      return m;
    };
    V8.armaMalha.__escala = true;
  }
  if (V8.escudoMalha && !V8.escudoMalha.__escala) {
    const orig = V8.escudoMalha;
    V8.escudoMalha = function (id, ql) {
      const m = orig.apply(this, arguments);
      const f = fatorEscudo(id);
      if (f !== 1) m.scale.setScalar(f);
      m.userData.escala = f;
      return m;
    };
    V8.escudoMalha.__escala = true;
  }
  /* corda e flecha acompanham o arco encolhido */
  if (V8.armaCorda && !V8.armaCorda.__escala) {
    const orig = V8.armaCorda;
    V8.armaCorda = function (G, id) {
      const r = orig.apply(this, arguments);
      const f = fatorArma(id), co = G && G.userData && G.userData.corda;
      if (co && f !== 1) {
        const poe0 = co.poe, linha = G.children.find(c => c.isLine);
        co.poe = q => {
          poe0([q[0] * f, q[1] * f, q[2] * f]);
          if (linha) {
            const p = linha.geometry.attributes.position;
            for (const i of [0, 2]) p.setXYZ(i, p.getX(i) * f, p.getY(i) * f, p.getZ(i) * f);
            p.needsUpdate = true;
          }
        };
        co.poe(co.R0 || [0, 0, 0]);
        if (co.f) co.f.scale.multiplyScalar(f);
      }
      return r;
    };
    V8.armaCorda.__escala = true;
  }

  /* o que já está no mundo encolhe junto: mão, escudo, costas, inimigos */
  try { if (typeof buildWeaponVisual === 'function' && player.weapon) buildWeaponVisual(player.weapon); } catch (e) {}
  try { if (V8.buildShield && player.shieldType) V8.buildShield(player.shieldType); } catch (e) {}
  try {
    if (typeof backBow !== 'undefined' && backBow) {
      const f = fatorArma('arco');
      backBow.traverse(o => { if (o.isMesh && o.userData.arma === 'arco') o.scale.setScalar(f); });
    }
  } catch (e) {}
  try {
    for (const k of V8.bodies || []) {
      if (k === P) continue;
      if (k.sword) k.sword.traverse(o => {
        if (o.isMesh && o.userData.arma) o.scale.setScalar(fatorArma(o.userData.arma));
      });
      if (k.shield) k.shield.traverse(o => {
        if (o.isMesh && o.userData.tipo) o.scale.setScalar(fatorEscudo(o.userData.tipo));
      });
    }
  } catch (e) {}

  /* tabela medida no log, personagem como régua */
  const REP = ['adaga', 'espada', 'espadaLonga', 'dragaoGarra', 'machado',
    'casteloMachado', 'maca', 'mangual', 'lanca', 'alabarda', 'arco',
    'arcoLongo', 'bestaLeve', 'besta'];
  for (const id of REP) fatorArma(id);
  for (const id of Object.keys(ALVO_ESCUDO)) fatorEscudo(id);
  console.log('escala regua personagem: ' + altura.toFixed(2) + ' m');
  for (const t of tabela) {
    console.log('escala ' + t.id + ': ' + Math.round(t.medido * 100) + 'cm -> ' +
      Math.round(t.final * 100) + 'cm x' + t.fator.toFixed(2) +
      ' (' + (t.final / altura).toFixed(2) + ' da altura)');
  }
  V8.escalaArmas = { altura, fatorArma, fatorEscudo, tabela };
  console.log('escala armas: fatores ativos mao/costas/inimigos/FP, so encolhe');
}
