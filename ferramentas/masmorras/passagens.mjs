/* Confere as passagens: abre a grade do chão que o jogo usa e diz se sobra pedaço de chão onde o corpo de quem joga (raio 0,55 m) não chega.
   node ferramentas/masmorras/passagens.mjs [lugar ...]   Sai com erro se houver pedaço isolado com mais de MIN m². Rodar depois de cada assa.mjs. */
import fs from 'node:fs';
const CORPO = .55, MIN = 20, FORA = process.argv.slice(2), L = FORA.length ? FORA : ['degelo', 'aures', 'riscado', 'igreja-de-baixo', 'sumidouro'];
/* isolados de propósito: a outra margem do rio, no túnel do Sumidouro, não tem ponte */ const SABIDO = { sumidouro: [[-8, 9]] }; let ruim = 0;
for (const l of L) {
  const b = fs.readFileSync('assets/' + l + '/obra.bin'), B = 4 + b.readUInt32LE(0), g = JSON.parse(b.subarray(4, B)).grade; if (!g) { console.log(l + ': sem grade (colisão própria)'); continue; }
  const { x0, z0, h, nx, nz, pode } = g, n = nx * nz, D = new Float32Array(n).fill(99), alc = Math.ceil((CORPO + .1) / h) + 1; /* distância até a célula fechada mais perto, como no jogo (89zzy4, com a folga de 10 cm) */
  for (let o = 0; o < n; o++) { if (!b[B + pode + o]) { D[o] = 0; continue; } const i = o % nx, j = (o - i) / nx; for (let v = -alc; v <= alc; v++) for (let u = -alc; u <= alc; u++) { const x = i + u, z = j + v; if (x < 0 || z < 0 || x >= nx || z >= nz || !b[B + pode + z * nx + x]) D[o] = Math.min(D[o], Math.hypot(u, v) * h); } }
  const c = new Uint8Array(n), T = []; for (let s = 0; s < n; s++) { if (c[s] || D[s] < CORPO + .1) continue; const f = [s]; c[s] = 1; let q = 0, sx = 0, sz = 0; while (f.length) { const o = f.pop(); q++; sx += o % nx; sz += o / nx | 0; for (const t of [o - 1, o + 1, o - nx, o + nx]) if (t >= 0 && t < n && !c[t] && D[t] >= CORPO + .1) { c[t] = 1; f.push(t); } } T.push([q * h * h, x0 + sx / q * h, z0 + sz / q * h]); }
  T.sort((a, b) => b[0] - a[0]); const S = T.slice(1).filter(t => t[0] > MIN && !(SABIDO[l] || []).some(([x, z]) => Math.hypot(t[1] - x, t[2] - z) < 4)); ruim += S.length; console.log(l + ': ' + T[0][0].toFixed(0) + ' m² ligados' + (S.length ? '; ISOLADOS: ' + S.map(t => t[0].toFixed(0) + ' m² em volta de x ' + t[1].toFixed(0) + ', z ' + t[2].toFixed(0)).join('; ') : '; nada isolado'));
}
process.exit(ruim ? 1 : 0);
