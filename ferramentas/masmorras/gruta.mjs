/* Caverna para as masmorras grandes: o vão é uma função de distância, o chão é um mapa de alturas com trilhas, e a rocha sai da conta.
   trilhas: caminhos [[x,z,y],...] com meia largura, e praças redondas. Quem anda e o que se vê usam a mesma altura. */
import { esculpe, PI, H, mix, clamp, ss, sorte, ruido, nuvem, V } from './malha.mjs';
export const smin = (a, b, k) => { const t = clamp(.5 + .5 * (b - a) / k); return mix(b, a, t) - k * t * (1 - t); };
export const elip = (x, y, z, cx, cy, cz, a, b, c) => { const p = (x - cx) / a, q = (y - cy) / b, r = (z - cz) / c, k = H(p, q, r), g = H(p / a, q / b, r / c); return k < 1e-4 ? -Math.min(a, b, c) : k * (k - 1) / Math.max(g, 1e-6); };
export const capsula = (x, y, z, a, b, r) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz)); return H(x - a[0] - dx * t, y - a[1] - dy * t, z - a[2] - dz * t) - r; };
export const caixaD = (x, y, z, cx, cy, cz, a, b, c, r = 0) => { const p = Math.abs(x - cx) - a + r, q = Math.abs(y - cy) - b + r, s = Math.abs(z - cz) - c + r; return H(Math.max(p, 0), Math.max(q, 0), Math.max(s, 0)) + Math.min(Math.max(p, q, s), 0) - r; };
/* rede de caminhos: devolve [distância até a beira (negativa em cima), altura] do mais perto */
export function rede(C, D = []) {
  const S = []; for (const { p, w } of C) for (let i = 1; i < p.length; i++) S.push([p[i - 1], p[i], w]);
  return (x, z) => { let d = 1e9, y = 0, sw = 0, sy = 0; const põe = (e, h) => { if (e < d) { d = e; y = h; } if (e < 1.5) { const k = ss(1.5, -1.5, e) + 1e-4; sw += k; sy += k * h; } };
    for (const [a, b, w] of S) { const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)), e = H(x - a[0] - dx * t, z - a[1] - dz * t) - w; if (e < Math.max(d, 1.5)) põe(e, mix(a[2], b[2], t)); }
    for (const [cx, cz, r, h] of D) { const e = H(x - cx, z - cz) - r; if (e < Math.max(d, 1.5)) põe(e, h); } return [d, sw ? sy / sw : y]; };
}
/* põe a superfície na obra, separando o material por triângulo e projetando a foto pelo lado de cada um */
export function veste(O, m, matDe, { esc = 5, tom = () => .5 } = {}) {
  const K = new Map(), P = m.P, N = m.N; for (let i = 0; i < m.I.length; i += 3) { const t = [m.I[i], m.I[i + 1], m.I[i + 2]], c = [0, 1, 2].map(k => (P[t[0] * 3 + k] + P[t[1] * 3 + k] + P[t[2] * 3 + k]) / 3), n = V.uni([0, 1, 2].map(k => N[t[0] * 3 + k] + N[t[1] * 3 + k] + N[t[2] * 3 + k])), mt = matDe(c, n); if (!mt) continue; const a = n.map(Math.abs), e = a[1] > .62 ? 1 : a[0] > a[2] ? 0 : 2, l = O.lote(mt); let k = K.get(l); if (!k) K.set(l, k = new Map());
    for (const v of t) { const q = v * 3 + e; let j = k.get(q); if (j === undefined) { j = l.P.length / 3; k.set(q, j); const p = [P[v * 3], P[v * 3 + 1], P[v * 3 + 2]], u = e === 1 ? [p[0], p[2]] : e === 0 ? [p[2], p[1]] : [p[0], p[1]]; l.P.push(...p); l.N.push(N[v * 3], N[v * 3 + 1], N[v * 3 + 2]); l.U.push(u[0] / esc, u[1] / esc); const q_ = tom(p, n); q_.length ? l.T.push(...q_) : l.T.push(q_, 0, 0); } l.I.push(j); } }
}
/* relevo da rocha: bloco grande, camada e quebra miúda. k abaixa tudo perto do caminho */
export const relevo = (x, y, z, k = 1) => ((nuvem(x * .055 + 7, y * .07, z * .055, 3) - .5) * 9 + (nuvem(x * .16, y * .42 + 3, z * .16, 3) - .5) * 3.4 + (Math.abs(ruido(x * .5, y * .6, z * .5) - .5) - .25) * .9) * k;
/* rocha(oco, chao): oco(x,y,z) negativo no vão; chao(x,z) = [altura, calma 0..1]. Devolve a função da pedra */
export const rocha = (oco, chao, forca = 1) => { let ux = NaN, uz = NaN, h; return (x, y, z) => { if (x !== ux || z !== uz) { h = chao(x, z); ux = x; uz = z; } let d = -oco(x, y, z); const e = y - h[0]; if (d > 9 && e > 9) return Math.min(d, e) - 4; if (d < -9) return d + 4; const calma = h[1] * ss(7, 2, Math.abs(e - 1)); d += relevo(x, y, z, forca * (1 - .75 * calma)); return smin(d, e * .7, 1.2 * (1 - h[1] * .9) + .1); }; };
/* gelo que pende e coluna de gelo */
export const gelos = (O, R) => {
  const estalactite = (x, y, z, L, r, mat = 'gelo') => { const sd = R() * 99, tx = (R() - .5) * .1, tz = (R() - .5) * .1, n = Math.max(3, Math.min(9, Math.round(L / .9))); O.sup(mat, r > .5 ? 9 : 6, n, (u, v) => { const a = u * 2 * PI, k = r * Math.pow(1 - v, .8) * (1 + .25 * Math.sin(v * 21 + sd) * (1 - v)) * (1 + .3 * (ruido(Math.cos(a) * 1.3 + sd, v * 3, Math.sin(a) * 1.3) - .5)) + .004; return [x + Math.cos(a) * k + tx * v * L, y - v * L, z + Math.sin(a) * k + tz * v * L]; }, (u, v) => [u * 3, v * L], { esc: 3, fechaU: 1, foge: p => [x, p[1], z], tom: () => [.55 + R() * .1, 0, 0] }); };
  const coluna = (x, y0, y1, z, r, mat = 'gelo') => { const sd = R() * 99, n = Math.round((y1 - y0) / 1.4); O.sup(mat, 14, n, (u, v) => { const a = u * 2 * PI, e = Math.abs(v * 2 - 1), k = r * (.55 + 1.1 * Math.pow(e, 2.6)) * (1 + .5 * (nuvem(Math.cos(a) * 1.6 + sd, v * (y1 - y0) * .12, Math.sin(a) * 1.6, 3) - .5) + .12 * Math.sin(a * 5 + sd)); return [x + Math.cos(a) * k, mix(y0, y1, v), z + Math.sin(a) * k]; }, (u, v) => [u * 6, v * (y1 - y0)], { esc: 4, fechaU: 1, foge: p => [x, p[1], z], tom: () => [.5, 0, 0] }); };
  return { estalactite, coluna };
};
