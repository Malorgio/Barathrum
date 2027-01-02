"""Tira de assets/lagoa-nova/obra.bin as pedras e o entulho da prévia (escaneados simplificados demais, com a face aberta) e as colisões deles.
Fica só o lugar de cada pedra em "rochas" [x, z, raio, base, topo]: quem as desenha agora é src/v8/88za-espera.js.
Rodar depois de pecas.py: python3 ferramentas/lagoa/sem-pedras.py"""
import gzip, json, struct
A = 'assets/lagoa-nova/obra.bin'
b = open(A, 'rb').read(); n = struct.unpack('<I', b[:4])[0]; h = json.loads(b[4:4 + n]); B = gzip.decompress(b[4 + n:])
if not any(q['nome'] == 'pedras' for q in h['pecas']): raise SystemExit('já está sem as pedras')
def pontos(q): P = struct.unpack('<%df' % (q['nv'] * 3), B[q['p']:q['p'] + q['nv'] * 12]); return list(zip(P[0::3], P[2::3]))
FORA = ('pedras', 'entulho'); de = [p for q in h['pecas'] if q['nome'] == 'pedras' for p in pontos(q)]; ou = [p for q in h['pecas'] if q['nome'] not in FORA + ('ruina',) for p in pontos(q)]
conta = lambda L, x, z, r: sum((a - x) ** 2 + (c - z) ** 2 < r * r for a, c in L)
sol, ro = [], []
for s in h['sol']:
    if len(s) == 5 and conta(de, *s[:3]) > 12 and conta(ou, s[0], s[1], s[2] * .8) < 8: ro.append(s)
    else: sol.append(s)
novo = bytearray(); pecas = []
for q in h['pecas']:
    if q['nome'] in FORA: continue
    q = dict(q)
    for k, t in (('p', 12), ('n', 3), ('u', 8), ('c', 3), ('i', 0)):
        tam = q['nv'] * t if t else q['ni'] * 4; o = q[k]; q[k] = len(novo); novo += B[o:o + tam]; novo += b'\0' * (-len(novo) % 4)
    pecas.append(q)
print('colisões', len(h['sol']), '->', len(sol), '· rochas', len(ro), '· bytes', len(B), '->', len(novo))
h.update(pecas=pecas, sol=sol, rochas=ro, tam=len(novo)); c = json.dumps(h, separators=(',', ':'), ensure_ascii=False).encode()
open(A, 'wb').write(struct.pack('<I', len(c)) + c + gzip.compress(bytes(novo), 9, mtime=0))
