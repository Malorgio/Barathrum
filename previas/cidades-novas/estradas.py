"""Traça as estradas até as três cidades pelo relevo do jogo, com o menor esforço, e limita a rampa do leito a 13% (15% na cratera de Anathelion).
python3 previas/cidades-novas/estradas.py grava estradas.json: [x, z, altura do leito] a cada 14 m, o mesmo formato de assets/ilha/trilhas.json."""
import os, json, math, heapq
AQ = os.path.dirname(os.path.abspath(__file__)); src = open(os.path.join(AQ, 'planta.py'), encoding='utf8').read().split('def seg(')[0]; exec(src)
PL = json.load(open(os.path.join(AQ, 'plantas.json'))); TR = json.load(open(os.path.join(RZ, 'assets/ilha/trilhas.json')))
LUG = [(l[2], l[3]) for l in D['europa']+D['jogo']]; X0, Z0 = D['x0'], D['z0']
def vai(a, b, m=60, lim=.2, pen=160):
    n = lambda p: (round((p[0]-X0)/st), round((p[1]-Z0)/st)); s, e = n(a), n(b); d = {s: 0}; pr = {}; Q = [(0, s)]
    viz = [(x, y) for x in range(-2, 3) for y in range(-2, 3) if (x or y) and not (x % 2 == 0 and y % 2 == 0)]; bx = min(s[0], e[0])-m, max(s[0], e[0])+m; bz = min(s[1], e[1])-m, max(s[1], e[1])+m
    while Q:
        f, k = heapq.heappop(Q)
        if k == e: break
        if f > d[k]+1e-6: continue
        h = A[k[1]*nx+k[0]]
        for x, y in viz:
            u = (k[0]+x, k[1]+y)
            if not (bx[0] < u[0] < bx[1] and bz[0] < u[1] < bz[1]): continue
            q = A[u[1]*nx+u[0]]
            if q < -4.8 and u != e: continue
            l = math.hypot(x, y)*st; g = abs(q-h)/l; c = f+l*(1+2.5*g+34*g*g+(pen*(g-lim) if g > lim else 0))*(6 if any(abs(X0+u[0]*st-p[0]) < 45 and abs(Z0+u[1]*st-p[1]) < 45 for p in LUG) else 1)
            if c < d.get(u, 1e18): d[u] = c; pr[u] = k; heapq.heappush(Q, (c, u))
    r = [e]
    while r[-1] in pr: r.append(pr[r[-1]])
    return [(X0+i*st, Z0+j*st) for i, j in r[::-1]]
def leito(P, R=.13):
    for _ in range(4): P = [P[0]]+[tuple((P[i-1][k]+2*P[i][k]+P[i+1][k])/4 for k in(0, 1)) for i in range(1, len(P)-1)]+[P[-1]]
    o, s, f = [], 0, 0
    for a, b in zip(P, P[1:]):
        l = math.dist(a, b)
        while f < l: o.append((a[0]+(b[0]-a[0])*f/l, a[1]+(b[1]-a[1])*f/l)); f += 14
        f -= l; s += l
    o.append(P[-1]); g = [alt(*p) for p in o]; h = [sum(g[max(0, i-3):i+4])/len(g[max(0, i-3):i+4]) for i in range(len(g))]; h[0], h[-1] = g[0], g[-1]
    for _ in range(6000):
        m = 0
        for i in range(len(h)-1):
            d = h[i+1]-h[i]; e = abs(d)-R*14
            if e > .01: q = e/2*(1 if d > 0 else -1); m = max(m, e); h[i] += q if i else 0; h[i+1] -= q if i+2 < len(h) else 0
        if m < .02: break
    return o, h, g, s
perto = lambda p, N: min((q for t in TR if t['nome'] in N for q in t['p']), key=lambda q: math.dist(p, q[:2]))
def porta(id, i): c = PL[id]; return (c['O'][0]+c['portas'][i][1], c['O'][1]+c['portas'][i][2])
R = []
def faz(nome, a, b, R_=.13, traco={}, **k):
    o, h, g, s = leito(vai(a, b, **traco), R_); r = max(abs(h[i+1]-h[i])/14 for i in range(len(h)-1)); corte, aterro = max(x-y for x, y in zip(g, h)), max(y-x for x, y in zip(g, h))
    R.append(dict(nome=nome, larga=1, **k, p=[[round(p[0]*2)/2, round(p[1]*2)/2, round(y, 1)] for p, y in zip(o, h)])); print(f'{nome}: {s/1000:.2f} km, rampa {r*100:.0f}%, corte {corte:.1f} m, aterro {aterro:.1f} m, de {tuple(map(round, a))} a {tuple(map(round, b))}')
t = porta('teropolitata', 0); faz('Leonathar', perto(t, ['Aurelia a Ukhumar'])[:2], t, materia='terra batida', largura=7)
e = porta('elysum', 0); faz('Morkberath', perto(e, ['Derradeira a Salmoura, pelo brejo'])[:2], e, materia='seixo rolado', largura=5)
m = PL['morviel']['O']; faz('Anathelion', (5120, -760), (m[0]-400, m[1]+8), materia='basalto', largura=8, R_=.15, traco=dict(m=110, lim=.12, pen=900))
json.dump(R, open(os.path.join(AQ, 'estradas.json'), 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
