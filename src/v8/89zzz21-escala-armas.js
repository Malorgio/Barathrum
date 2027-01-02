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
  /* CLASSES. Felipe (02/01/2027): o ícone é encurtado para caber no quadro; quem manda na medida é o nome da arma, "com
     diferenças claras entre adagas, espadas curtas, longas, montantes", e "a mesma coisa para machados".
     Peça real x 1,18. [onde divide (cm do modelo), lâmina ou cabeça (m), cabo (m), largura, grossura]
     Na espada divide logo acima da guarda: a lâmina alonga sem esticar guarda nem punho. No machado, logo abaixo da cabeça. */
  const CLASSE = {
    /* adaga: lâmina de um palmo a um palmo e meio */
    adaga: [3, .27, .14, 1.25, 1.1], punhal: [3.4, .31, .15, 1, 1], misericordia: [3.4, .35, .15, .95, 1],
    /* faca longa */
    seax: [2, .41, .16, 1, 1], facao: [2, .52, .16, 1, 1],
    /* espada curta: do quadril ao joelho */
    espadaQuebrada: [3.4, .50, .18, 1, 1], gladio: [2, .60, .18, 1.02, 1], espada: [3, .64, .18, 1.5, 1.25],
    /* espada de uma mão */
    falcione: [3.4, .84, .19, 1.15, 1.1], khopesh: [3, .70, .28, 1.05, 1], sabre: [3, .92, .20, 1.05, 1], espadaArmar: [4, .94, .22, 1.15, 1.15], bispoEspada: [4, .98, .23, 1.08, 1.1],
    /* longa: punho para duas mãos, lâmina até o peito de quem a finca no chão */
    /* bastarda, ou de uma mão e meia: entre a de armar e a longa */
    espadaBastarda: [4, 1.05, .30, 1, 1],
    espadaLonga: [4, 1.18, .37, 1.32, 1.25],
    /* montante: quase a altura da pessoa */
    flambergue: [8, 1.44, .54, 1, 1],
    /* machados: de cinto, de guerra, de duas mãos, dinamarquês */
    machadinha: [.5, .19, .31, .82, .85], machado: [17, .42, .74, 1, 1], machadoGuerra: [44, .50, .96, 1, 1], casteloMachado: [40, .55, 1.07, 1.08, 1.05], machadoDanes: [38, .60, 1.32, 1.10, 1]
  };
  /* comprimento de ponta a ponta, em metros, no corpo de 2,07 m */
  const ALVO = {
    adaga: .42, misericordia: .48, punhal: .45, seax: .54, facao: .64, gancho: .34, foice: .54,
    espada: .82, gladio: .74, espadaArmar: 1.06, sabre: 1.06, falcione: .98, khopesh: .92, bispoEspada: 1.10, espadaQuebrada: .64,
    espadaLonga: 1.32,
    machadinha: .54, machadoLenha: .86, machadoLenhador: 1.10, martelo: .46, enxo: .60, clava: .86, porrete: .80, estrela: .80, macaGuerra: .92, badalo: 1.02,
    machado: 1.12, maca: .98, mangual: 1.05, marteloGuerra: 1.32, picareta: 1.20, casteloMachado: 1.62, machadoDanes: 1.76,
    lanca: 2.40, montanhaLanca: 2.65, alabarda: 2.42, glaive: 2.40, voulge: 2.28, foiceGuerra: 2.25, forcado: 1.90, arpao: 2.16,
    partasana: 2.52, bordao: 1.98, cajado: 1.88, remo: 1.95, pa: 1.48, enxada: 1.55,
    arco: 1.32, arcoLongo: 2.02, arcoComposto: 1.22, bestaLeve: .86, besta: 1.06
  };
  /* quanto a lâmina ou a cabeça enche além do comprimento: [largura, grossura] */
  const CHEIO = {
    /* as de duas mãos de 41d-pesadas já nascem na proporção certa */
    badalo: [1.0, 1.0], mangual: [1.0, 1.0],
    glaive: [1.08, 1.25], voulge: [1.14, 1.30], foiceGuerra: [.88, 1.30], partasana: [.95, 1.20], montanhaLanca: [1.15, 1.25],
    lanca: [1.35, 1.30], arpao: [1.0, 1.15], remo: [.95, 1.0], enxada: [.90, .95], forcado: [1.25, 1.1]
  };
  /* de duas mãos e compridas demais para pender do braço: vão ao ombro, como o montante */
  for (const id of ['casteloMachado', 'marteloGuerra']) if (V8.ARMAS[id]) V8.ARMAS[id][3] = 'alto';

  for (const id in CLASSE) ALVO[id] = CLASSE[id][1] + CLASSE[id][2];

  const RC = .026, KC = 1.06, altura = 2.07, tabela = [], lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const mede = g => { g.computeBoundingBox(); const b = g.boundingBox; return Math.max(b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z); };
  const arco = id => (V8.ARMAS[id] || [])[3] === 'arco';
  const fator = {}, feitas = new WeakSet();

  const geo0 = V8.armaGeo;
  const cresce = (id, g) => {
    if (feitas.has(g)) return; feitas.add(g);
    const alvo = ALVO[id], M = V8.ARMAS[id]; if (!alvo || !M) return;
    const medido = mede(g); if (!(medido > .05)) return;
    const k = lim(alvo / medido, .70, 2.3), D = CLASSE[id];
    /* a pega é a origem, a ponta aponta para -y. Duas escalas: ky para o lado do cabo, kp para o lado da ponta */
    let ky = k, kp = k, y0 = 0;
    if (D) { const b = g.boundingBox; y0 = -(D[0] - M[1]) / 100; const guarda = /machad/.test(id) || id === 'casteloMachado' ? y0 : M[1] / 100; ky = D[2] / (b.max.y - guarda); kp = (D[1] - (guarda - y0) * ky) / (y0 - b.min.y); }
    const eixo = y => y >= y0 ? y * ky : y0 * ky + (y - y0) * kp;
    if (fator[id] === undefined) {
      fator[id] = k; tabela.push({ id, medido, final: medido * k, fator: k });
      /* a segunda mão anda com o cabo; a pega [1] é a origem e fica */
      if (M[2] && !arco(id)) M[2] = M[2].map(v => M[1] - eixo(-(v - M[1]) / 100) * 100);
    }
    if (arco(id)) return; /* o arco cresce na malha, com a corda (abaixo) */
    const c = CHEIO[id] || [1, 1], kz = D ? D[3] : k * c[0], kx = D ? D[4] : k * c[1], p = g.attributes.position, n = g.attributes.normal, pd = g.attributes.pd;
    /* dentro do raio do cabo quase nada muda; daí para fora cresce inteiro */
    const sc = (r, q) => r <= RC ? KC : (RC * KC + (r - RC) * q) / r;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z), sx = sc(r, kx), sz = sc(r, kz), sy = y >= y0 ? ky : kp;
      p.setXYZ(i, x * sx, eixo(y), z * sz);
      if (n) { const a = n.getX(i) / sx, b = n.getY(i) / sy, d = n.getZ(i) / sz, h = Math.hypot(a, b, d) || 1; n.setXYZ(i, a / h, b / h, d / h); }
      if (pd && pd.getX(i) > .5) { const X = pd.getY(i), Z = pd.getW(i), R = Math.hypot(X, Z); pd.setXYZW(i, pd.getX(i), X * sc(R, kx), eixo(pd.getZ(i)), Z * sc(R, kz)); }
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

  V8.escalaArmas = { altura, CLASSE, ALVO, CHEIO, fatorArma, fatorEscudo, tabela };
}
