"""vetor.py cinza.raw saida.svg: contorno do logo branco em curvas de Bézier.
Corre a linha de meio tom com precisão de fração de pixel, acha os cantos vivos e ajusta curvas (Schneider) entre eles."""
import sys, struct, math
d = open(sys.argv[1], 'rb').read(); W, H = struct.unpack('<II', d[:8]); g = d[8:]
X0, Y0, LW, LH, ISO, ERRO = 100, 190, 1144, 330, 119.5, .30
v = lambda x, y: g[y * W + x]
# 1. linha de meio tom: segmentos por célula, com o branco sempre do mesmo lado
seg = {}
def corta(a, b):
    (x0, y0), (x1, y1) = a, b; p, q = v(*a), v(*b); t = (ISO - p) / (q - p); return (x0 + (x1 - x0) * t, y0 + (y1 - y0) * t)
for y in range(Y0, Y0 + LH):
    for x in range(X0, X0 + LW):
        c = [(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)]; s = [v(*p) > ISO for p in c]
        if all(s) or not any(s): continue
        ar = [(tuple(sorted((c[i], c[(i + 1) % 4]))), s[i]) for i in range(4) if s[i] != s[(i + 1) % 4]]
        sai = [a for a, d_ in ar if d_]; ent = [a for a, d_ in ar if not d_]
        if len(sai) == 1: seg[sai[0]] = ent[0]
        else:
            for a, d_ in ar:  # sela: liga a aresta à seguinte
                if d_:
                    i = [k for k, _ in ar].index(a); seg[a] = ar[(i + 1) % 4][0]
voltas = []
while seg:
    k0 = k = next(iter(seg)); L = []
    while k in seg: L.append(corta(*k)); k = seg.pop(k)
    if len(L) > 24: voltas.append(L)
sub = lambda a, b: (a[0] - b[0], a[1] - b[1]); som = lambda a, b: (a[0] + b[0], a[1] + b[1]); mul = lambda a, s: (a[0] * s, a[1] * s)
dot = lambda a, b: a[0] * b[0] + a[1] * b[1]; tam = lambda a: math.hypot(*a)
def uni(a):
    t = tam(a); return (a[0] / t, a[1] / t) if t else (0, 0)
# 2. passo igual de meio pixel, para medir ângulo sem depender da grade
def igual(L, h=.5):
    P = L + [L[0]]; s = [0]
    for a, b in zip(P, P[1:]): s.append(s[-1] + tam(sub(b, a)))
    n = max(8, round(s[-1] / h)); o = []; j = 0
    for i in range(n):
        t = s[-1] * i / n
        while s[j + 1] < t: j += 1
        f = (t - s[j]) / ((s[j + 1] - s[j]) or 1); o.append(som(P[j], mul(sub(P[j + 1], P[j]), f)))
    return o
def reta(P):
    """reta de mínimos quadrados: centro e direção"""
    n = len(P); c = (sum(p[0] for p in P) / n, sum(p[1] for p in P) / n); a = sum((p[0] - c[0]) ** 2 for p in P); b = sum((p[0] - c[0]) * (p[1] - c[1]) for p in P); e = sum((p[1] - c[1]) ** 2 for p in P)
    t = .5 * math.atan2(2 * b, a - e); u = (math.cos(t), math.sin(t)); return c, u if dot(u, sub(P[-1], P[0])) > 0 else mul(u, -1)
def cantos(P):
    n = len(P); ang = []
    for i in range(n):
        a = reta([P[(i - k) % n] for k in range(9, 1, -1)])[1]; b = reta([P[(i + k) % n] for k in range(2, 10)])[1]; ang.append(math.degrees(math.acos(max(-1, min(1, dot(a, b))))))
    return [i for i in range(n) if ang[i] > 33 and ang[i] == max(ang[(i + k) % n] for k in range(-7, 8)) and ang[i] > max(ang[(i + k) % n] for k in range(-7, 0))]
def aguca(P, i):
    """o JPEG arredonda a ponta: o canto fica onde os dois lados se encontram, se isso cair perto"""
    n = len(P); (c, u), (e, w) = reta([P[(i - k) % n] for k in range(10, 3, -1)]), reta([P[(i + k) % n] for k in range(4, 11)]); z = u[0] * w[1] - u[1] * w[0]
    if abs(z) < .25: return P[i]
    r = sub(e, c); t = (r[0] * w[1] - r[1] * w[0]) / z; p = som(c, mul(u, t)); q = tam(sub(p, P[i])); return p if q < 1.3 else som(P[i], mul(sub(p, P[i]), 1.3 / q))
# 3. Schneider
def bz(c, t): s = 1 - t; return tuple(s ** 3 * c[0][k] + 3 * s * s * t * c[1][k] + 3 * s * t * t * c[2][k] + t ** 3 * c[3][k] for k in (0, 1))
def gera(P, u, a, b):
    C = [[0, 0], [0, 0]]; X = [0, 0]; p, q = P[0], P[-1]
    for pt, t in zip(P, u):
        s = 1 - t; A = (mul(a, 3 * s * s * t), mul(b, 3 * s * t * t)); r = sub(pt, som(mul(p, s ** 3 + 3 * s * s * t), mul(q, t ** 3 + 3 * s * t * t)))
        for i in (0, 1):
            X[i] += dot(A[i], r)
            for j in (0, 1): C[i][j] += dot(A[i], A[j])
    D = C[0][0] * C[1][1] - C[0][1] * C[1][0]; L = tam(sub(q, p)); l = r_ = 0
    if abs(D) > 1e-12: l = (X[0] * C[1][1] - X[1] * C[0][1]) / D; r_ = (C[0][0] * X[1] - C[1][0] * X[0]) / D
    if l < .02 * L or r_ < .02 * L or l > 3 * L or r_ > 3 * L: l = r_ = L / 3
    return [p, som(p, mul(a, l)), som(q, mul(b, r_)), q]
def ajusta(P, a, b, erro):
    if len(P) < 3 or tam(sub(P[0], P[-1])) < 1e-9 and len(P) < 4: L = tam(sub(P[-1], P[0])) / 3; return [[P[0], som(P[0], mul(a, L)), som(P[-1], mul(b, L)), P[-1]]]
    s = [0]
    for x, y in zip(P, P[1:]): s.append(s[-1] + tam(sub(y, x)))
    u = [x / s[-1] for x in s]
    for _ in range(14):
        c = gera(P, u, a, b); e = [tam(sub(bz(c, t), p)) for t, p in zip(u, P)]; m = max(e); k = e.index(m)
        if m < erro: return [c]
        if m > erro * 12: break
        n = []
        for t, p in zip(u, P):
            d1 = [mul(sub(c[i + 1], c[i]), 3) for i in range(3)]; d2 = [mul(sub(d1[i + 1], d1[i]), 2) for i in range(2)]; w = 1 - t
            q = sub(bz(c, t), p); f = som(som(mul(d1[0], w * w), mul(d1[1], 2 * w * t)), mul(d1[2], t * t)); h = som(mul(d2[0], w), mul(d2[1], t)); z = dot(f, f) + dot(q, h); n.append(min(1, max(0, t - dot(q, f) / z)) if z else t)
        u = n
    k = min(max(k, 2), len(P) - 3) if len(P) > 5 else len(P) // 2; t = uni(sub(P[max(0, k - 4)], P[min(len(P) - 1, k + 4)])); return ajusta(P[:k + 1], a, t, erro) + ajusta(P[k:], mul(t, -1), b, erro)
def direc(P): m = P[1:min(len(P), 9)]; return uni(sub((sum(p[0] for p in m) / len(m), sum(p[1] for p in m) / len(m)), P[0]))
f = lambda p: '%.2f %.2f' % (p[0] + .5 - X0, p[1] + .5 - Y0); out = []; nc = nb = nr = 0
for L in voltas:
    P = igual(L); K = cantos(P)
    if not K: K = [0]; liso = True
    else: liso = False
    V = {i: (P[i] if liso else aguca(P, i)) for i in K}; nc += 0 if liso else len(K); n = len(P); s = 'M' + f(V[K[0]])
    for a, b in zip(K, K[1:] + [K[0] + n]):
        T = [P[i % n] for i in range(a, b + 1)]; T = [V[a]] + (T[3:-3] if len(T) > 9 else T[1:-1]) + [V[b % n]]; c = sub(T[-1], T[0]); l = tam(c) or 1
        if not liso and max(abs((p[0] - T[0][0]) * c[1] - (p[1] - T[0][1]) * c[0]) / l for p in T) < .42: s += 'L' + f(T[-1]); nr += 1; continue
        if liso: t = uni(sub(P[3], P[-3])); da, db = t, mul(t, -1)
        else: da, db = direc(T), direc(T[::-1])
        for q in ajusta(T, da, db, ERRO): s += 'C' + ' '.join(f(p) for p in q[1:]); nb += 1
    out.append(s + 'Z')
open(sys.argv[2], 'w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d"><title>Barathrum</title><path fill="#eeeef4" fill-rule="evenodd" d="%s"/></svg>\n' % (LW, LH, LW, LH, ''.join(out)))
print(len(voltas), 'contornos;', nc, 'cantos;', nr, 'retas;', nb, 'curvas')
