"""Assa as quatro folhas dos efeitos do corpo na tela (src/v8/89zzzz-corpo-na-tela.js). Tudo desenhado aqui, sem foto de fora.
   python3 ferramentas/efeitos/assa.py      precisa de numpy, scipy e pillow
   gelo.jpg   R quando o ponto congela (0 na beira, 1 no meio)  G altura do cristal  B quando a película entre os cristais chega
   agua.png   R,G inclinação da gota  B em que grau a gota aparece (0 = sem gota)
   corpo.jpg  R lama (quando suja)  G veia  B rachadura
   ferrugem.jpg  R quando o ponto enferruja (0 na beira)  G crosta: 0 buraco, 1 lasca solta  B escorrido e, acima de .5, trinca do metal"""
import numpy as np, os
from PIL import Image, ImageDraw
from scipy import ndimage as nd
W, H = 1280, 720
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'assets', 'corpo-tela')
R = np.random.default_rng(3112)
Y, X = np.mgrid[0:H, 0:W].astype(np.float32)
norm = lambda a: (a - a.min()) / (a.max() - a.min() + 1e-9)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))

def ruido(esc, oit=4, seed=0, ax=1, ay=1):
    r = np.random.default_rng(seed); s = np.zeros((H, W), np.float32); amp = 1
    for o in range(oit):
        e = max(2, esc / 2 ** o); g = r.random((int(H / e * ay) + 4, int(W / e * ax) + 4)).astype(np.float32)
        s += amp * nd.map_coordinates(g, [Y / H * (g.shape[0] - 3) + 1, X / W * (g.shape[1] - 3) + 1], order=3, mode='nearest'); amp *= .5
    return norm(s)

# distância da beira em medida de tela: 0 na beira, 1 no meio; os cantos ficam mais perto da beira
u, v = np.abs(X / W * 2 - 1), np.abs(Y / H * 2 - 1)
beira = 1 - (u ** 3.2 + v ** 3.2) ** (1 / 3.2)            # negativo no canto
beira = np.clip((beira + .19) / 1.19, 0, 1)

# ---------- gelo: penas que nascem na beira e se abrem em ramos de 60 graus ----------
S = 2
tempo = Image.new('L', (W * S, H * S), 255); alt = Image.new('L', (W * S, H * S), 0)
tr = []
def pena(x, y, a, L, t0, vel, g, nivel):
    """um talo, com ramos dos dois lados cada vez mais curtos até a ponta"""
    n = max(3, int(L / (5.6 if nivel == 0 else 4.4))); px, py = x, y; curva = R.normal(0, .010 if nivel == 0 else .004)
    for i in range(n):
        k = i / n; a += curva + R.normal(0, .012); q = L / n; nx, ny = px + np.cos(a) * q, py + np.sin(a) * q; t = t0 + (k * L) * vel
        tr.append((t, px, py, nx, ny, g * (1 - .72 * k), 1 - .45 * k - .18 * nivel))
        if nivel < 2 and i > 0:
            ab = np.pi / 3 + R.normal(0, .035); l2 = L * (.40 if nivel == 0 else .30) * (1 - k) ** .8 * (.55 + .45 * np.sin(min(1, k * 5) * np.pi / 2)) * R.uniform(.72, 1.1)
            if l2 > 4:
                for s in (-1, 1):
                    if R.random() < .93: pena(nx, ny, a + s * ab, l2, t + 1.5 * vel, vel, g * (.62 if nivel == 0 else .6) * (1 - .4 * k), nivel + 1)
        px, py = nx, ny
per = 2 * (W + H); n = 84
for i in range(n):
    d = (i + R.uniform(-.45, .45)) / n * per % per
    if d < W: x, y, a = d, -4, np.pi / 2
    elif d < W + H: x, y, a = W + 4, d - W, np.pi
    elif d < 2 * W + H: x, y, a = 2 * W + H - d, H + 4, -np.pi / 2
    else: x, y, a = -4, per - d, 0
    canto = min(1, min(np.hypot(x - cx, y - cy) for cx in (0, W) for cy in (0, H)) / 380)
    c = np.arctan2(H / 2 - y, W / 2 - x); a = a + R.normal(0, .42); a = a + .30 * np.arctan2(np.sin(c - a), np.cos(c - a))
    L = R.uniform(50, 175) * (1.75 - .85 * canto) * (1.35 if R.random() < .2 else 1)
    pena(x, y, a, L, R.uniform(0, 26) + 52 * canto, 1.0, 3.0, 0)
# segunda leva: nasce mais para dentro e só aparece no fim, para fechar o cerco
for i in range(110):
    for _ in range(40):
        x, y = R.uniform(0, W), R.uniform(0, H); b = beira[int(y), int(x)]
        if .10 < b < .42: break
    c = np.arctan2(H / 2 - y, W / 2 - x); pena(x, y, c + R.normal(0, .55), R.uniform(45, 105), 150 + b * 330, 1.0, 2.2, 0)
tm = 350.
tr.sort(key=lambda q: -q[0]); dt, da = ImageDraw.Draw(tempo), ImageDraw.Draw(alt)
for t, a, b, c, d, g, h in tr: dt.line((a * S, b * S, c * S, d * S), fill=int(min(250, t / tm * 250)), width=max(2, int(g * S + 2)))
for t, a, b, c, d, g, h in sorted(tr, key=lambda q: q[6]): da.line((a * S, b * S, c * S, d * S), fill=int(30 + 215 * max(0, h) ** 1.5), width=max(1, int(round(g * S * .5))))
T = np.asarray(tempo.resize((W, H), Image.LANCZOS)).astype(np.float32) / 255; A = np.asarray(alt.resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
A = np.clip(.80 * nd.gaussian_filter(A, .7) + .16 * nd.gaussian_filter(A, 3), 0, 1)
tem = nd.gaussian_filter((A > .16).astype(np.float32), .8)
fundo = np.clip(beira * 1.45 + (ruido(90, 4, 5) - .5) * .34, 0, 1)           # entre os cristais, a película segue a beira
T = np.where(tem > .35, np.minimum(T, 1), 1); T = nd.minimum_filter(T, 3); T = nd.gaussian_filter(T, .7)
gelo = np.stack([T, A, fundo], -1)

# ---------- água: gotas paradas, cada uma com a sua inclinação e o grau em que aparece ----------
nx = np.zeros((H, W), np.float32); ny = nx.copy(); gr = nx.copy(); ocup = np.zeros((H, W), bool)
def gota(x, y, r, grau, alonga):
    global nx, ny
    x0, x1, y0, y1 = int(max(0, x - r * 1.6)), int(min(W, x + r * 1.6 + 1)), int(max(0, y - r * 2)), int(min(H, y + r * 2.2 + 1))
    if x1 - x0 < 3 or y1 - y0 < 3: return False
    sub = (slice(y0, y1), slice(x0, x1)); dx, dy = (X[sub] - x) / r, (Y[sub] - y) / (r * alonga)
    an = np.arctan2(dy, dx); f1, f2 = R.uniform(0, 6.28, 2); borda = 1 + .07 * np.sin(2 * an + f1) + .05 * np.sin(3 * an + f2)
    dx = dx * (1 + .18 * np.clip(-dy, 0, 1)); q = np.sqrt(dx * dx + dy * dy) / borda; m = q < 1
    if (ocup[sub] & m).any(): return False
    ocup[sub] |= q < 1.12; k = q ** 1.6
    nx[sub] = np.where(m, dx * k / np.maximum(q, .02), nx[sub]); ny[sub] = np.where(m, dy * k / np.maximum(q, .02), ny[sub]); gr[sub] = np.where(m, grau, gr[sub]); return True
grandes = 0
for tam, qt in ((( 15, 27), 60), ((8, 15), 260), ((3.6, 8), 900), ((1.8, 3.6), 2600)):
    for _ in range(qt):
        x, y = R.uniform(0, W), R.uniform(0, H); b = beira[int(y), int(x)]
        if R.random() > (1.05 - b * 1.5 if tam[0] > 7 else 1.0 - b * 1.02): continue        # o meio fica quase limpo
        r = R.uniform(*tam); g = .12 + .30 * R.random() if R.random() < .30 else .42 + .56 * R.random()
        if tam[0] > 14: g = max(g, .55)
        gota(x, y, r, g, R.uniform(1.0, 1.35 if r < 9 else 1.6))
agua = np.stack([nx * .5 + .5, ny * .5 + .5, gr], -1)

# ---------- lama: respingos e esfregões, mais nos cantos de baixo ----------
lama = np.zeros((H, W), np.float32)
def poe(m, sub): lama[sub] = np.maximum(lama[sub], m)
def respingo(x, y, r, peso):
    p = r * 2.6; sub = (slice(int(max(0, y - p)), int(min(H, y + p))), slice(int(max(0, x - p)), int(min(W, x + p))))
    if sub[0].stop - sub[0].start < 2 or sub[1].stop - sub[1].start < 2: return
    dx, dy = X[sub] - x, Y[sub] - y; an = np.arctan2(dy, dx); f = R.uniform(0, 6.28, 5); rr = r * (1 + .07 * np.sin(2 * an + f[0]) + .06 * np.sin(3 * an + f[1]) + .05 * np.sin(7 * an + f[2]) + .26 * np.maximum(0, np.sin(an + f[3])) ** 14 + .18 * np.maximum(0, np.sin(2 * an + f[4])) ** 22)
    poe(ss(1.05, .78, np.hypot(dx, dy) / rr) * peso, sub)
for _ in range(2300):
    x, y = R.uniform(0, W), H * R.beta(2.1, 1.15); b = beira[int(min(H - 1, y)), int(min(W - 1, x))]
    if R.random() > (1 - b * 1.25) * (.25 + .75 * y / H): continue
    respingo(x, y, min(26, 1.3 + R.pareto(1.55) * 2.0), R.uniform(.35, 1) * (1 - .55 * b))
# esfregão: a mão passou e levou a lama em riscos
rs = ruido(150, 5, 21, ax=.5, ay=3.2); fio = ruido(26, 3, 22, ax=.4, ay=2.0); rot = lambda a, g: nd.rotate(a, g, reshape=False, mode='reflect', order=1)
esq, dir_ = rot(rs * .7 + fio * .45, -28), rot(rs * .7 + fio * .45, 31)
m_ = ss(.40, .60, X / W); risco = norm(esq * (1 - m_) + dir_ * m_); canto = np.clip(1.25 - np.hypot(np.minimum(X, W - X) / (W * .34), (H - Y) / (H * .52)), 0, 1)
lat = np.clip(1 - beira * 3.4, 0, 1) * (.35 + .65 * Y / H)
borrao = np.clip(ss(.40, .72, risco) * (canto * 1.15 + lat * .55), 0, 1)
gros = ruido(9, 3, 31); LM = np.clip(np.maximum(lama, borrao * .95) * (.72 + .42 * gros), 0, 1)

# ---------- veia: raiz fina que entra pelos cantos ----------
ve = Image.new('L', (W * S, H * S), 0); dv = ImageDraw.Draw(ve)
def veia(x, y, a, L, g, f):
    p = 0
    while p < L and g > .35:
        q = R.uniform(5, 11); a += R.normal(0, .23); nx_, ny_ = x + np.cos(a) * q, y + np.sin(a) * q
        dv.line((x * S, y * S, nx_ * S, ny_ * S), fill=int(255 * f * (1 - .75 * p / L)), width=max(1, int(g * S))); x, y = nx_, ny_; p += q; g *= .985
        if R.random() < .15: veia(x, y, a + R.choice([-1, 1]) * R.uniform(.45, .95), (L - p) * R.uniform(.45, .8), g * .68, f * .85)
for i in range(74):
    c = i % 4 if i < 48 else R.integers(4); cx, cy = (0, W, W, 0)[c], (0, 0, H, H)[c]
    if R.random() < .62: x, y = cx + (1 if cx == 0 else -1) * R.uniform(0, 330), cy
    else: x, y = cx, cy + (1 if cy == 0 else -1) * R.uniform(0, 260)
    veia(x, y, np.arctan2(H / 2 - y, W / 2 - x) + R.normal(0, .5), R.uniform(90, 240), R.uniform(1.6, 4.6), R.uniform(.6, 1))
VE = np.asarray(ve.resize((W, H), Image.LANCZOS)).astype(np.float32) / 255; VE = np.clip(nd.gaussian_filter(VE, .8) * .95 + nd.gaussian_filter(VE, 6) * .75, 0, 1)

# ---------- rachadura: barro seco, placas que diminuem para a beira ----------
def placas(n, seed, l):
    r = np.random.default_rng(seed); P = np.stack([r.uniform(-60, W + 60, n), r.uniform(-60, H + 60, n)], 1)
    from scipy.spatial import cKDTree
    k = cKDTree(P); dx = (ruido(70, 2, seed + 1) - .5) * 15; dy = (ruido(70, 2, seed + 2) - .5) * 15
    d, _ = k.query(np.stack([(X + dx).ravel(), (Y + dy).ravel()], 1), k=2); d = d.reshape(H, W, 2); return ss(l, .3, d[..., 1] - d[..., 0])
RA = np.maximum(placas(190, 41, 4.2), .62 * placas(900, 51, 2.2)) * (.55 + .45 * ruido(120, 3, 61))
corpo = np.stack([LM, VE, np.clip(RA, 0, 1)], -1)

# ---------- ferrugem: a armadura que se desfaz. Mancha que come da beira para dentro, crosta em lasca, escorrido para baixo ----------
g1, g2, g3 = ruido(260, 5, 71), ruido(64, 4, 72), ruido(15, 3, 73); g4 = ruido(6, 2, 77)
ilha = beira * 1.32 + (g1 - .5) * .34 + (g2 - .5) * .15 + (g3 - .5) * .13 + (g4 - .5) * .10 + .05
# salpico: pontos soltos à frente da mancha, como ferrugem começa de verdade
for _ in range(1500):
    x, y = R.uniform(4, W - 4), R.uniform(4, H - 4); b = beira[int(y), int(x)]
    if R.random() > 1.05 - b * 1.7: continue
    r = min(11, 1.1 + R.pareto(2.0) * 1.3); p = int(r * 2 + 2); sub = (slice(max(0, int(y) - p), min(H, int(y) + p)), slice(max(0, int(x) - p), min(W, int(x) + p)))
    dd = np.hypot(X[sub] - x, Y[sub] - y) / r * (1 + .35 * (g3[sub] - .5) * 2); ilha[sub] = np.where(dd < 1, np.minimum(ilha[sub], ilha[int(y), int(x)] - .16 * (1 - dd * .5)), ilha[sub])
ilha = np.clip(ilha, 0, 1)
fino = ruido(4, 2, 74); crosta = np.clip(.50 + (g2 - .5) * .62 + (g3 - .5) * .38 + (g4 - .5) * .42 + (fino - .5) * .45, 0, 1)
furo = ss(.62, .74, norm(nd.gaussian_filter(R.random((H, W)).astype(np.float32), 2.0))) * ss(.35, .6, g2); crosta = np.clip(crosta * (1 - .8 * furo), 0, 1)
fonte = ss(.34, .20, ilha) * ss(.52, .70, ruido(20, 3, 75, ax=1.6, ay=.6)); desce = np.zeros((H, W), np.float32); ac = np.zeros(W, np.float32)
for y in range(H): ac = np.maximum(ac * .9885, fonte[y]); desce[y] = ac
desce = nd.gaussian_filter(desce * (1 - ss(.6, 1, fonte)) * ruido(30, 3, 76, ax=2.4, ay=.35), (3, .9))
ri = Image.new('L', (W * S, H * S), 0); dr = ImageDraw.Draw(ri)
def trinca(x, y, a, L, g):                                # o metal que abre: anda em trechos retos e quebra de repente
    p = 0
    while p < L:
        q = R.uniform(9, 34); a += R.normal(0, .42); nx_, ny_ = x + np.cos(a) * q, y + np.sin(a) * q; k = 1 - p / L
        dr.line((x * S, y * S, nx_ * S, ny_ * S), fill=int(120 + 135 * k), width=max(1, int(g * k * S))); x, y = nx_, ny_; p += q
        if R.random() < .20: trinca(x, y, a + R.choice([-1, 1]) * R.uniform(.5, 1.1), (L - p) * R.uniform(.3, .6), g * .6 * k)
for i in range(15):
    d = (i + R.uniform(-.3, .3)) / 15 * per % per
    x, y = (d, 0) if d < W else (W, d - W) if d < W + H else (2 * W + H - d, H) if d < 2 * W + H else (0, per - d)
    trinca(x, y, np.arctan2(H / 2 - y, W / 2 - x) + R.normal(0, .3), R.uniform(120, 330), R.uniform(2.2, 3.6))
RI = np.asarray(ri.resize((W, H), Image.LANCZOS)).astype(np.float32) / 255
ferr = np.stack([ilha, crosta, np.clip(np.maximum(desce * .55, RI * .5 + .5 * (RI > .12)), 0, 1)], -1)      # até .5 é escorrido; acima, trinca

os.makedirs(OUT, exist_ok=True); im = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8))
im(gelo).save(OUT + '/gelo.jpg', quality=88, subsampling=0, optimize=True); im(corpo).save(OUT + '/corpo.jpg', quality=86, subsampling=0, optimize=True); im(ferr).save(OUT + '/ferrugem.jpg', quality=84, subsampling=0, optimize=True); im(agua).save(OUT + '/agua.png', optimize=True)
for f in ('gelo.jpg', 'corpo.jpg', 'ferrugem.jpg', 'agua.png'): print(f, os.path.getsize(OUT + '/' + f) // 1024, 'KB')
