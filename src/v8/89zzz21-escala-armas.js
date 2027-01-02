/* ---------- TAMANHO DAS ARMAS E DOS ESCUDOS NO CORPO ----------
   Pedido de Felipe (02/01/2027): "algumas parecem miniaturas, principalmente armas de duas mãos; precisam ter mais
   peso visual e o tamanho proporcional de uma arma pesada".
   A versão de 30/12 só sabia encolher, até 22%, e usava o comprimento de peças reais, feitas para gente de 1,75 m.
   O corpo do jogo tem 2,07 m: nele, um montante de 1,35 m lia como espada de uma mão. Agora o alvo é o da peça real
   vezes 1,18 (2,07 / 1,75), e as de duas mãos ficam no alto da faixa histórica.
   O tamanho entra na própria geometria, em volta da pega, uma vez só. Assim mão, costas, bainha, inimigo, primeira
   pessoa e o lugar da segunda mão leem a mesma medida. O cabo não engrossa: a mão fecha nele como antes. O que
   passa da grossura do cabo (lâmina, cabeça, guarda) cresce com CHEIO.
   Dano, alcance, peso, preço e save não mudam. */
{
  /* comprimento de ponta a ponta, em metros, no corpo de 2,07 m */
  const ALVO = {
    adaga: .42, misericordia: .48, punhal: .45, estilete: .44, seax: .54, facao: .64, gancho: .34, foice: .54,
    espada: .82, gladio: .74, espadaArmar: 1.06, sabre: 1.06, falcione: .98, khopesh: .92, bispoEspada: 1.10, espadaQuebrada: .64,
    espadaLonga: 1.32, dragaoGarra: 1.82,
    machadinha: .54, machadoLenha: .70, machadoLenhador: 1.10, martelo: .46, enxo: .60, clava: .86, porrete: .80, estrela: .80, macaGuerra: .92, badalo: 1.02,
    machado: 1.12, maca: .98, mangual: 1.05, marteloGuerra: 1.32, picareta: 1.20, casteloMachado: 1.62, machadoDanes: 1.76, bicoCorvo: 1.78,
    lanca: 2.40, montanhaLanca: 2.65, alabarda: 2.42, glaive: 2.40, voulge: 2.28, foiceGuerra: 2.25, forcado: 1.90, arpao: 2.16,
    partasana: 2.52, bordao: 1.98, cajado: 1.88, remo: 1.95, pa: 1.48, enxada: 1.55,
    arco: 1.32, arcoLongo: 2.02, arcoComposto: 1.22, bestaLeve: .86, besta: 1.06
  };
  /* quanto a lâmina ou a cabeça enche além do comprimento: [largura, grossura] */
  const CHEIO = {
    dragaoGarra: [1.22, 1.35], espadaLonga: [1.20, 1.30], casteloMachado: [1.22, 1.30], machadoDanes: [1.12, 1.30], machado: [1.0, 1.25],
    marteloGuerra: [.80, 1.35], bicoCorvo: [.68, 1.30], picareta: [.82, 1.40], maca: [1.05, 1.05], badalo: [1.0, 1.0], mangual: [1.0, 1.0],
    alabarda: [1.12, 1.25], glaive: [1.08, 1.25], voulge: [1.14, 1.30], foiceGuerra: [.88, 1.30], partasana: [.95, 1.20], montanhaLanca: [1.15, 1.25],
    lanca: [1.35, 1.30], arpao: [1.0, 1.15], remo: [.95, 1.0], enxada: [.90, .95], forcado: [1.25, 1.1]
  };
  /* de duas mãos e compridas demais para pender do braço: vão ao ombro, como o montante */
  for (const id of ['casteloMachado', 'marteloGuerra']) if (V8.ARMAS[id]) V8.ARMAS[id][3] = 'alto';

  const RC = .026, KC = 1.06, altura = 2.07, tabela = [], lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const mede = g => { g.computeBoundingBox(); const b = g.boundingBox; return Math.max(b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z); };
  const arco = id => (V8.ARMAS[id] || [])[3] === 'arco';
  const fator = {}, feitas = new WeakSet();

  const geo0 = V8.armaGeo;
  const cresce = (id, g) => {
    if (feitas.has(g)) return; feitas.add(g);
    const alvo = ALVO[id], M = V8.ARMAS[id]; if (!alvo || !M) return;
    const medido = mede(g); if (!(medido > .05)) return;
    const k = lim(alvo / medido, .70, 2.3);
    if (fator[id] === undefined) {
      fator[id] = k; tabela.push({ id, medido, final: medido * k, fator: k });
      /* a segunda mão anda com o cabo; a pega [1] é a origem e fica */
      if (M[2] && !arco(id)) M[2] = [M[1] + (M[2][0] - M[1]) * k, M[1] + (M[2][1] - M[1]) * k];
    }
    if (arco(id)) return; /* o arco cresce na malha, com a corda (abaixo) */
    const c = CHEIO[id] || [1, 1], kz = k * c[0], kx = k * c[1], p = g.attributes.position, n = g.attributes.normal, pd = g.attributes.pd;
    /* dentro do raio do cabo quase nada muda; daí para fora cresce inteiro */
    const sc = (r, q) => r <= RC ? KC : (RC * KC + (r - RC) * q) / r;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z), sx = sc(r, kx), sz = sc(r, kz);
      p.setXYZ(i, x * sx, y * k, z * sz);
      if (n) { const a = n.getX(i) / sx, b = n.getY(i) / k, d = n.getZ(i) / sz, h = Math.hypot(a, b, d) || 1; n.setXYZ(i, a / h, b / h, d / h); }
      if (pd && pd.getX(i) > .5) { const X = pd.getY(i), Z = pd.getW(i), R = Math.hypot(X, Z); pd.setXYZW(i, pd.getX(i), X * sc(R, kx), pd.getZ(i) * k, Z * sc(R, kz)); }
    }
    p.needsUpdate = true; if (n) n.needsUpdate = true; if (pd) pd.needsUpdate = true;
    g.computeBoundingBox(); g.computeBoundingSphere();
  };
  V8.armaGeo = function (id, ql) {
    const g = geo0.call(this, id, ql);
    try { cresce(id, g); } catch (e) { console.warn('escala arma', id, e); }
    return g;
  };
  const fatorArma = id => { if (fator[id] === undefined) V8.armaGeo(id); return fator[id] || 1; };

  /* arco: malha, corda e flecha crescem juntas */
  const malha0 = V8.armaMalha;
  V8.armaMalha = function (id, o) { const m = malha0.apply(this, arguments); if (arco(id)) m.scale.setScalar(fatorArma(id)); return m; };
  const corda0 = V8.armaCorda;
  V8.armaCorda = function (G, id) {
    const r = corda0.apply(this, arguments), co = G && G.userData && G.userData.corda;
    if (!co || !arco(id)) return r;
    const f = fatorArma(id), poe0 = co.poe, linha = [...G.children].reverse().find(c => c.isLine);
    co.R0 = co.R0.map(v => v * f);
    /* q já vem no espaço da arma, da ponta dos dedos: só as duas pontas da corda mudam de lugar */
    co.poe = q => { poe0(q); if (!linha) return; const p = linha.geometry.attributes.position; for (const i of [0, 2]) p.setXYZ(i, p.getX(i) * f, p.getY(i) * f, p.getZ(i) * f); p.needsUpdate = true; };
    co.poe(co.R0); if (co.f) co.f.scale.multiplyScalar(f);
    return r;
  };

  /* escudo: a altura certa mora em 89zze (V8.escudoAlt), que arruma o que vai à mão. Aqui só o que ainda não passou por lá */
  const esc0 = V8.escudoMalha, fEsc = {};
  const fatorEscudo = id => { if (fEsc[id]) return fEsc[id]; const a = (V8.escudoAlt || {})[id]; fEsc[id] = 1; if (a && esc0) { const g = esc0(id).geometry; g.computeBoundingBox(); const h = g.boundingBox.max.y - g.boundingBox.min.y; if (h > .05) { fEsc[id] = a / h; tabela.push({ id: 'escudo:' + id, medido: h, final: a, fator: a / h }); } } return fEsc[id]; };
  if (esc0) V8.escudoMalha = function (id) { const m = esc0.apply(this, arguments); m.scale.setScalar(fatorEscudo(id)); return m; };

  /* o que já está no mundo: a geometria é a mesma, basta pedir cada uma; a mão do jogador é refeita */
  try { for (const k of V8.bodies || []) if (k !== P && k.armaId) { V8.armaGeo(k.armaId, .24); V8.empunha(k.sword, k.armaId); } } catch (e) { console.warn('escala corpos', e); }
  try { if (player.weapon) buildWeaponVisual(player.weapon); } catch (e) {}
  try { if (V8.buildShield && player.shieldType) V8.buildShield(player.shieldType); } catch (e) {}
  try { if (typeof backBow !== 'undefined' && backBow) { const f = fatorArma('arco'); backBow.traverse(o => { if (o.isMesh && o.userData.arma === 'arco') o.scale.setScalar(f); }); } } catch (e) {}

  V8.escalaArmas = { altura, ALVO, CHEIO, fatorArma, fatorEscudo, tabela };
}
