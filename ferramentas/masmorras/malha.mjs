/* Ferramentas de pedra para as masmorras grandes: cada peça entra num lote (sala, material).
   Vértice: posição, normal, uv (em voltas da foto), tom, musgo e molhado. A luz vem depois, em assa.mjs. */
export const PI = Math.PI, H = Math.hypot;
export const mix = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ss = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sorte = s => { let a = s >>> 0 || 1; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const h3 = (x, y, z) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1440662683); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
export const ruido = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), f = x - i, g = y - j, h = z - k, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), w = h * h * (3 - 2 * h);
  const q = (a, b, c) => h3(i + a, j + b, k + c); return mix(mix(mix(q(0, 0, 0), q(1, 0, 0), u), mix(q(0, 1, 0), q(1, 1, 0), u), v), mix(mix(q(0, 0, 1), q(1, 0, 1), u), mix(q(0, 1, 1), q(1, 1, 1), u), v), w); };
export const nuvem = (x, y, z, o = 4) => { let s = 0, a = .5, t = 0; for (let i = 0; i < o; i++) { s += a * ruido(x, y, z); t += a; a *= .5; x = x * 2.03 + 7.1; y = y * 2.03 + 3.7; z = z * 2.03 + 1.3; } return s / t; };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const uni = a => { const l = H(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const V = { sub, cruz, uni, soma: (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], esc: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2] };

export class Obra {
  constructor() { this.L = new Map(); this.sala = 'x'; }
  lote(mat) { const k = this.sala + '|' + mat; let l = this.L.get(k); if (!l) this.L.set(k, l = { sala: this.sala, mat, P: [], N: [], U: [], T: [], I: [] }); return l; }
  /* grade de superfície: f(u,v) dá o ponto; uv(u,v,p) dá a foto em metros; esc é o tamanho da foto */
  sup(mat, nu, nv, f, uv, { esc = 4, inv = 0, tom = null, some = null, fechaU = 0, nor = null, olha = null, foge = null } = {}) {
    const l = this.lote(mat), b = l.P.length / 3, G = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) G.push(f(i / nu, j / nv));
    const at = (i, j) => { if (fechaU) i = (i % nu + nu) % nu; return G[clamp(j, 0, nv) * (nu + 1) + clamp(i, 0, nu)]; };
    const alvo = olha || foge; if (alvo && !nor) { let d = 0; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const p = at(i, j), n = uni(cruz(sub(at(i + 1, j), at(i - 1, j)), sub(at(i, j + 1), at(i, j - 1)))), q = typeof alvo === 'function' ? alvo(p) : alvo; d += n[0] * (q[0] - p[0]) + n[1] * (q[1] - p[1]) + n[2] * (q[2] - p[2]); } inv = (d < 0) === !!olha ? 1 : 0; }
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const p = at(i, j); let n;
      if (nor) n = nor(i / nu, j / nv, p); else { n = uni(cruz(sub(at(i + 1, j), at(i - 1, j)), sub(at(i, j + 1), at(i, j - 1)))); if (inv) n = [-n[0], -n[1], -n[2]]; }
      const q = uv(i / nu, j / nv, p), t = tom ? tom(i / nu, j / nv, p, n) : [.5, 0, 0];
      l.P.push(...p); l.N.push(...n); l.U.push(q[0] / esc, q[1] / esc); l.T.push(...t); }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = b + j * (nu + 1) + i, c = a + nu + 1; if (some && some((i + .5) / nu, (j + .5) / nv)) continue;
      /* a diagonal mais curta segue melhor a curva */
      const d1 = H(...sub(at(i, j), at(i + 1, j + 1))), d2 = H(...sub(at(i + 1, j), at(i, j + 1)));
      const T = d1 <= d2 ? [a, a + 1, c + 1, a, c + 1, c] : [a, a + 1, c, a + 1, c + 1, c];
      for (let k = 0; k < 6; k += 3) inv ? l.I.push(T[k], T[k + 2], T[k + 1]) : l.I.push(T[k], T[k + 1], T[k + 2]); }
  }
  /* bloco de oito cantos com quina quebrada. Cantos: 0..3 embaixo, 4..7 em cima, em volta. */
  bloco(mat, C, { ch = .03, tom = .5, esc = 3, so = null, musgo = 0, molha = 0 } = {}) {
    const l = this.lote(mat), b = l.P.length / 3, m = [0, 0, 0]; for (const c of C) for (let k = 0; k < 3; k++) m[k] += c[k] / 8;
    const F = [[3, 2, 1, 0], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], id = {}, su = C[0][0] * 1.7 + C[0][2] * .9 + C[0][1] * 2.3; let q = 0;
    const N = F.map(f => { let n = uni(cruz(sub(C[f[1]], C[f[0]]), sub(C[f[2]], C[f[0]]))); const c = f.reduce((s, i) => V.soma(s, C[i], .25), [0, 0, 0]); return V.esc(n, sub(c, m)) < 0 ? [-n[0], -n[1], -n[2]] : n; });
    const lado = V.esc(cruz(sub(C[F[1][1]], C[F[1][0]]), sub(C[F[1][2]], C[F[1][0]])), N[1]) > 0;
    F.forEach((f, k) => { const c = f.reduce((s, i) => V.soma(s, C[i], .25), [0, 0, 0]), n = N[k], e1 = uni(sub(C[f[1]], C[f[0]])), e2 = cruz(n, e1);
      for (const i of f) { const d = sub(c, C[i]), L = H(...d), p = V.soma(C[i], d, Math.min(.4, ch * 1.41 / (L || 1))); id[k + '_' + i] = b + q++; l.P.push(...p); l.N.push(...n); l.U.push((V.esc(p, e1) + su) / esc, (V.esc(p, e2) + su * .6) / esc); l.T.push(tom, musgo, molha); } });
    const tri = (a, c, d) => { const p = i => l.P.slice(i * 3, i * 3 + 3), n = cruz(sub(p(c), p(a)), sub(p(d), p(a))), o = sub(p(a), m); V.esc(n, o) > 0 ? l.I.push(a, c, d) : l.I.push(a, d, c); };
    F.forEach((f, k) => { if (so && !so.includes(k)) return; const g = f.map(i => id[k + '_' + i]); tri(g[0], g[1], g[2]); tri(g[0], g[2], g[3]); });
    const A = {}; F.forEach((f, k) => f.forEach((i, j) => { const o = f[(j + 1) % 4], e = Math.min(i, o) + '_' + Math.max(i, o); (A[e] = A[e] || []).push(k); }));
    for (const e in A) { const [i, j] = e.split('_'), [p, r] = A[e]; if (so && (!so.includes(p) || !so.includes(r))) continue; const a = id[p + '_' + i], c = id[p + '_' + j], d = id[r + '_' + j], g = id[r + '_' + i]; tri(a, c, d); tri(a, d, g); }
    for (let i = 0; i < 8; i++) { const k = F.map((f, k) => f.includes(i) ? k : -1).filter(k => k >= 0); if (so && k.some(x => !so.includes(x))) continue; tri(id[k[0] + '_' + i], id[k[1] + '_' + i], id[k[2] + '_' + i]); }
  }
  /* caixa no espaço: centro, tamanhos, giro em y (ry), tombo (rx, rz) e tremor nos cantos */
  caixa(mat, [x, y, z], [w, h, d], { ry = 0, rx = 0, rz = 0, treme = 0, r = Math.random, ...o } = {}) {
    const C = [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1], [-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]].map(([a, b, c]) => { let p = [a * w / 2 + (r() - .5) * treme, b * h / 2 + (r() - .5) * treme, c * d / 2 + (r() - .5) * treme];
      let s = Math.sin(rx), k = Math.cos(rx); p = [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; s = Math.sin(rz); k = Math.cos(rz); p = [p[0] * k - p[1] * s, p[0] * s + p[1] * k, p[2]]; s = Math.sin(ry); k = Math.cos(ry); return [x + p[0] * k + p[2] * s, y + p[1], z - p[0] * s + p[2] * k]; });
    this.bloco(mat, C, o);
  }
  /* tubo que segue uma lista de pontos com raio: raiz, corrente fina, cano, corda */
  tubo(mat, pts, raio, { lados = 7, esc = 1.5, tom = .5, liso = 0, sd = 1, fura = 0 } = {}) {
    const n = pts.length; let L = 0; const S = [0]; for (let i = 1; i < n; i++) S.push(L += H(...sub(pts[i], pts[i - 1]))); let ref = [0, 0, 1]; const Q = [];
    for (let i = 0; i < n; i++) { const t = uni(sub(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)])); let a = cruz(t, ref); if (H(...a) < .05) a = cruz(t, [1, 0, 0]); a = uni(a); const b = cruz(t, a); ref = cruz(a, t); Q.push([a, b]); }
    this.sup(mat, lados, n - 1, (u, v) => { const i = Math.round(v * (n - 1)), [a, b] = Q[i], w = u * 2 * PI, k = raio(i / (n - 1), i) * (1 + liso * (ruido(pts[i][0] * 3 + Math.cos(w) * 1.4 + sd, pts[i][1] * 3, pts[i][2] * 3 + Math.sin(w) * 1.4) - .5)); return [0, 1, 2].map(j => pts[i][j] + (a[j] * Math.cos(w) + b[j] * Math.sin(w)) * k); },
      (u, v) => { const i = Math.round(v * (n - 1)); return [u * Math.max(.5, Math.round(2 * PI * raio(0, 0) / esc * 2) / 2) * esc, S[i]]; }, { esc, inv: fura ? 1 : 0, fechaU: 1, tom: () => [tom, 0, 0] });
  }
  /* parede reta de a para b (planta), vista pelo lado esquerdo de quem anda de a para b se lado=1. vaos: aberturas em arco. */
  parede(mat, a, b, y0, y1, { vaos = [], passo = 1, esc = 4, lado = 1, relevo = .05, sd = 0, tom = null, fora = null, olha = null } = {}) {
    if (olha) lado = (b[1] - a[1]) * (olha[0] - a[0]) - (b[0] - a[0]) * (olha[1] - a[1]) > 0 ? 1 : -1;
    const L = H(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L, n = [dz * lado, 0, -dx * lado], Y0 = typeof y0 === 'function' ? y0 : () => y0, Y1 = typeof y1 === 'function' ? y1 : () => y1;
    const X = new Set([0, L]); for (const v of vaos) { const k = Math.max(6, Math.round(v.l * 5)); for (let i = 0; i <= k; i++) X.add(+(v.c + (v.reto ? (i / k * 2 - 1) : -Math.cos(i / k * PI)) * v.l).toFixed(4)); }
    let S = [...X].filter(s => s >= -1e-6 && s <= L + 1e-6).sort((p, q) => p - q); { const R = [S[0]]; for (let i = 1; i < S.length; i++) { const g = S[i] - S[i - 1], k = Math.ceil(g / passo); for (let j = 1; j <= k; j++) R.push(S[i - 1] + g * j / k); } S = R; }
    const topo = (v, s) => { const t = clamp((s - v.c) / v.l, -1, 1); return v.nasce + (v.reto ? 0 : v.alto !== undefined ? v.alto * Math.sqrt(1 - t * t) : v.l * Math.sqrt(1 - t * t)); };
    const l = this.lote(mat), tira = (s0, s1, f0, g0, f1, g1) => { /* entre duas alturas, com fiadas em alturas fixas */ const K = []; const lo = Math.min(f0, f1), hi = Math.max(g0, g1); for (let y = Math.ceil((lo + .05) / passo) * passo; y < hi - .05; y += passo) K.push(y);
      const col = (s, f, g) => [f, ...K.map(y => clamp(y, f, g)), g].map(y => { const r = relevo * (nuvem((a[0] + dx * s) * .35 + sd, y * .35, (a[1] + dz * s) * .35, 2) - .5) * 2, p = [a[0] + dx * s + n[0] * r, y, a[1] + dz * s + n[2] * r]; l.P.push(...p); l.N.push(...n); l.U.push((s + sd * 1.37) / esc, y / esc); l.T.push(...(tom ? tom(p, n) : [.5, 0, 0])); return l.P.length / 3 - 1; });
      const A = col(s0, f0, g0), B = col(s1, f1, g1); for (let i = 0; i < A.length - 1; i++) { const t = (p, q, r) => lado > 0 ? l.I.push(p, q, r) : l.I.push(p, r, q); t(A[i], A[i + 1], B[i + 1]); t(A[i], B[i + 1], B[i]); } };
    for (let i = 0; i < S.length - 1; i++) { const s0 = S[i], s1 = S[i + 1], m = (s0 + s1) / 2, v = vaos.find(v => Math.abs(m - v.c) < v.l); if (fora && fora(m)) continue;
      if (!v) { tira(s0, s1, Y0(s0), Y1(s0), Y0(s1), Y1(s1)); continue; }
      if (topo(v, m) < Y1(m)) tira(s0, s1, Math.min(topo(v, s0), Y1(s0)), Y1(s0), Math.min(topo(v, s1), Y1(s1)), Y1(s1)); if (v.base > Y0(m) + .05) tira(s0, s1, Y0(s0), v.base, Y0(s1), v.base); }
  }
  /* garganta de um vão: as duas ombreiras e o arco por dentro da espessura da parede. q: meio do vão; r: rumo da largura; d: rumo do fundo */
  garganta(mat, q, r, d, { l, base, nasce, alto = l, fundo, esc = 4, passo = .9, reto = 0, chao = null, chaoMat = 'laje' }) {
    const ha = Math.max(1, Math.round((nasce - base) / passo)), na = reto ? Math.max(1, Math.round(2 * l / passo)) : Math.max(8, Math.round(l * 4)), nv = 2 * ha + na, per = reto ? 2 * l : PI * l, Lt = 2 * (nasce - base) + per;
    const perf = j => j <= ha ? [-l, mix(base, nasce, j / ha), (nasce - base) * j / ha] : j >= ha + na ? [l, mix(nasce, base, (j - ha - na) / ha), (nasce - base) + per + (nasce - base) * (j - ha - na) / ha] : reto ? [mix(-l, l, (j - ha) / na), nasce, nasce - base + per * (j - ha) / na] : [-Math.cos((j - ha) / na * PI) * l, nasce + Math.sin((j - ha) / na * PI) * alto, nasce - base + per * (j - ha) / na];
    const nd = Math.max(1, Math.round(fundo / passo)), meio = [q[0] + d[0] * fundo / 2, (base + nasce) / 2, q[1] + d[1] * fundo / 2];
    this.sup(mat, nd, nv, (u, v) => { const k = perf(Math.round(v * nv)); return [q[0] + r[0] * k[0] + d[0] * u * fundo, k[1], q[1] + r[1] * k[0] + d[1] * u * fundo]; }, (u, v) => [u * fundo, perf(Math.round(v * nv))[2]], { esc, olha: meio });
    if (chao !== null) this.sup(chaoMat, nd, 2, (u, v) => [q[0] + r[0] * mix(-l, l, v) + d[0] * u * fundo, chao, q[1] + r[1] * mix(-l, l, v) + d[1] * u * fundo], (u, v, p) => [p[0], p[2]], { esc: 2.6, nor: () => [0, 1, 0] });
  }
  /* aduelas: o anel de pedras do arco e as ombreiras, saindo da parede. o: meio no chão; r: largura; f: para fora da parede */
  aduelas(mat, o, r, f, { l, base, nasce, alto = l, esp = .55, prof = .18, entra = .4, n = 0, omb = 1, sd = 1, chave = 1.25, tom = .5 }) {
    const R = sorte(sd * 977 + 13), k = n || (Math.round(l * 3.2) | 1); const P = (x, y, q) => [o[0] + r[0] * x + f[0] * q, y, o[1] + r[1] * x + f[1] * q];
    for (let i = 0; i < k; i++) { const a0 = PI - PI * i / k, a1 = PI - PI * (i + 1) / k, g = .012 / l, m = i === (k - 1) / 2, e = esp * (m ? chave : 1) * (1 + (R() - .5) * .08), pf = prof * (m ? 1.5 : 1) + (R() - .5) * .03; const c = (a, t) => [Math.cos(a) * (l + t), nasce + Math.sin(a) * (alto + t)];
      const q = [c(a0 - g, 0), c(a1 + g, 0), c(a1 + g, e), c(a0 - g, e)]; this.bloco(mat, [...q.map(p => P(p[0], p[1], -entra)), ...q.map(p => P(p[0], p[1], pf))], { ch: .035, tom: tom + (R() - .5) * .28 }); }
    if (omb) for (const s of [-1, 1]) { let y = base; while (y < nasce - .05) { let h = .38 + R() * .22; if (nasce - y - h < .3) h = nasce - y; const w = esp * (R() > .5 ? 1.45 : .95), pf = prof + (R() - .5) * .04, x0 = s * l, x1 = s * (l + w); const q = [[x0, y + .008], [x1, y + .008], [x1, y + h - .008], [x0, y + h - .008]]; this.bloco(mat, [...q.map(p => P(p[0], p[1], -entra)), ...q.map(p => P(p[0], p[1], pf))], { ch: .03, tom: tom + (R() - .5) * .28 }); y += h; } }
  }
  /* o lado de fora de cada triângulo é o da normal dos vértices */
  acerta() { for (const l of this.L.values()) for (let i = 0; i < l.I.length; i += 3) { const [a, b, c] = [l.I[i] * 3, l.I[i + 1] * 3, l.I[i + 2] * 3], P = l.P, N = l.N, n = cruz([P[b] - P[a], P[b + 1] - P[a + 1], P[b + 2] - P[a + 2]], [P[c] - P[a], P[c + 1] - P[a + 1], P[c + 2] - P[a + 2]]); if (n[0] * (N[a] + N[b] + N[c]) + n[1] * (N[a + 1] + N[b + 1] + N[c + 1]) + n[2] * (N[a + 2] + N[b + 2] + N[c + 2]) < 0) { const t = l.I[i + 1]; l.I[i + 1] = l.I[i + 2]; l.I[i + 2] = t; } } }
  conta() { let v = 0, t = 0; for (const l of this.L.values()) { v += l.P.length / 3; t += l.I.length / 3; } return { v, t, lotes: this.L.size }; }
}

/* superfície a partir de uma função de distância (marching tetrahedra com vértices soldados): estátua, caveira, pedra caída */
export function esculpe(f, [x0, y0, z0], [x1, y1, z1], h) {
  const nx = Math.ceil((x1 - x0) / h), ny = Math.ceil((y1 - y0) / h), nz = Math.ceil((z1 - z0) / h), W = (nx + 1) * (ny + 1), D = new Float32Array(W * (nz + 1)), id = (i, j, k) => i + j * (nx + 1) + k * W;
  for (let k = 0; k <= nz; k++) for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) D[id(i, j, k)] = f(x0 + i * h, y0 + j * h, z0 + k * h);
  /* superfície em rede: um vértice por célula cortada, quatro por aresta */
  const P = [], I = [], M = new Int32Array(W * (nz + 1)).fill(-1), E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]];
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const d = []; let m = 0; for (let c = 0; c < 8; c++) { d[c] = D[id(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))]; if (d[c] < 0) m |= 1 << c; } if (m === 0 || m === 255) continue;
    let s = [0, 0, 0], n = 0; for (const [a, b] of E) if ((d[a] < 0) !== (d[b] < 0)) { const t = d[a] / (d[a] - d[b]); s[0] += mix(a & 1, b & 1, t); s[1] += mix(a >> 1 & 1, b >> 1 & 1, t); s[2] += mix(a >> 2, b >> 2, t); n++; }
    M[id(i, j, k)] = P.length / 3; P.push(x0 + (i + s[0] / n) * h, y0 + (j + s[1] / n) * h, z0 + (k + s[2] / n) * h); }
  const quad = (a, b, c, d, inv) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; inv ? I.push(a, c, b, a, d, c) : I.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz; k++) for (let j = 1; j < ny; j++) for (let i = 1; i < nx; i++) { const a = D[id(i, j, k)] < 0;
    if (a !== D[id(i + 1, j, k)] < 0) quad(M[id(i, j - 1, k - 1)], M[id(i, j, k - 1)], M[id(i, j, k)], M[id(i, j - 1, k)], !a);
    if (a !== D[id(i, j + 1, k)] < 0) quad(M[id(i - 1, j, k - 1)], M[id(i, j, k - 1)], M[id(i, j, k)], M[id(i - 1, j, k)], a);
    if (a !== D[id(i, j, k + 1)] < 0) quad(M[id(i - 1, j - 1, k)], M[id(i, j - 1, k)], M[id(i, j, k)], M[id(i - 1, j, k)], !a); }
  const N = [], e = h * .5; for (let i = 0; i < P.length; i += 3) { const [x, y, z] = [P[i], P[i + 1], P[i + 2]]; N.push(...uni([f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)])); }
  return { P, N, I };
}
/* põe uma escultura na obra, com giro, escala e foto em três lados */
export function poe(O, mat, m, [x, y, z], { s = 1, ry = 0, rx = 0, rz = 0, esc = 3, tom = .5, espelha = 1, musgo = 0, pinta = null } = {}) {
  const l = O.lote(mat), b = l.P.length / 3, cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), cz = Math.cos(rz), sz = Math.sin(rz);
  const g = (a, c, d) => { a *= espelha;[c, d] = [c * cx - d * sx, c * sx + d * cx];[a, c] = [a * cz - c * sz, a * sz + c * cz]; return [a * cy + d * sy, c, -a * sy + d * cy]; };
  for (let i = 0; i < m.P.length; i += 3) { const p = [m.P[i], m.P[i + 1], m.P[i + 2]], n = [m.N[i], m.N[i + 1], m.N[i + 2]], q = g(...p), w = g(...n), a = n.map(Math.abs); l.P.push(x + q[0] * s, y + q[1] * s, z + q[2] * s); l.N.push(...w);
    const uv = a[1] > a[0] && a[1] > a[2] ? [p[0], p[2]] : a[0] > a[2] ? [p[2], p[1]] : [p[0], p[1]]; l.U.push((uv[0] * s + x * .31) / esc, (uv[1] * s + z * .17) / esc); l.T.push(pinta ? Math.max(0, tom + pinta(...p)) : tom, musgo, 0); }
  for (let i = 0; i < m.I.length; i += 3) espelha > 0 ? l.I.push(b + m.I[i], b + m.I[i + 1], b + m.I[i + 2]) : l.I.push(b + m.I[i], b + m.I[i + 2], b + m.I[i + 1]);
}
