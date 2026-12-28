"""Grava src/v8/16zk-elysum-planta.js a partir da planta cotada (previas/cidades-novas/plantas.json) e da estrada traçada.
Uso: python3 ferramentas/elysum.py. Mudou a planta, rode de novo; não editar o arquivo gravado."""
import json, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
c = json.load(open('previas/cidades-novas/plantas.json'))['elysum']; e = next(x for x in json.load(open('previas/cidades-novas/estradas.json')) if x['nome'] == 'Morkberath')
def corte(p, q, a, b):
    r = (q[0]-p[0], q[1]-p[1]); s = (b[0]-a[0], b[1]-a[1]); d = r[0]*s[1]-r[1]*s[0]
    if abs(d) < 1e-9: return None
    t = ((a[0]-p[0])*s[1]-(a[1]-p[1])*s[0])/d; u = ((a[0]-p[0])*r[1]-(a[1]-p[1])*r[0])/d
    return (p[0]+r[0]*t, p[1]+r[1]*t) if 0 <= t <= 1 and 0 <= u <= 1 else None
# a porta fica onde a rua corta o muro, virada para fora
L = c['limite']; portas = []
for n, x, z in c['portas']:
    m = None
    for rn, l, p in c['ruas']:
        for i in range(1, len(p)):
            for j in range(len(L)):
                a, b = L[j-1], L[j]; k = corte(p[i-1], p[i], a, b)
                if k and (m is None or (k[0]-x)**2+(k[1]-z)**2 < m[0]): m = ((k[0]-x)**2+(k[1]-z)**2, round(k[0], 1), round(k[1], 1), j, rn)
    print(n, m); portas.append([n, m[1], m[2], m[3]])
P = dict(O=c['O'], limite=L, ruas=[[n, l, p] for n, l, p in c['ruas']], praca=c['pracas'][0][1], portas=portas,
         marcos=[[m['n'], m['x'], m['z'], m['w'], m['d'], m['h'], m['r']] for m in c['marcos']], casas=[[k['x'], k['z'], k['w'], k['d'], k['h'], k['r']] for k in c['casas']],
         via=[[round(p[0]-c['O'][0], 1), round(p[1]-c['O'][1], 1)] for p in e['p']])
open('src/v8/16zk-elysum-planta.js', 'w', encoding='utf8').write('/* ---------- V8.16zk — MORKBERATH: A PLANTA ----------\n   GERADO por ferramentas/elysum.py a partir de previas/cidades-novas. Não editar aqui. */\nV8.elysum={P:' + json.dumps(P, ensure_ascii=False, separators=(',', ':')) + '};\n')
print(len(P['casas']), 'casas,', len(P['marcos']), 'marcos, via', P['via'][0], P['via'][-1]); print(P['via'][-14:])
