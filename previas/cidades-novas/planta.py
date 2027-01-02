"""Plantas cotadas de Leonathar, Morkberath e Anathelion. python3 previas/cidades-novas/planta.py
Lê o relevo de previas/ilha-zoom/dados.json (15 m), assenta as casas ao longo das ruas sem sobrepor nada e grava plantas.json e um SVG por cidade.
Metros. x para leste, z para sul, origem no centro da cidade. plantas.json manda na construção."""
import json, math, gzip, base64, os, random
AQ = os.path.dirname(os.path.abspath(__file__)); RZ = os.path.join(AQ, '..', '..')
D = json.load(open(os.path.join(RZ, 'previas/ilha-zoom/dados.json'))); nx, nz, st = D['nx'], D['nz'], D['st']
lo, hi = (gzip.decompress(base64.b64decode(D[k])) for k in ('lo', 'hi')); A = [0.0]*(nx*nz)
for j in range(nz):
    p = 0
    for i in range(nx):
        k = j*nx+i; p = (p+lo[k]+hi[k]*256) & 65535; A[k] = (p-65536 if p > 32767 else p)/5
def alt(x, z):
    u, v = (x-D['x0'])/st, (z-D['z0'])/st; i, j = int(u), int(v); f, g = u-i, v-j; q = lambda a, b: A[b*nx+a]
    return (q(i, j)*(1-f)+q(i+1, j)*f)*(1-g)+(q(i, j+1)*(1-f)+q(i+1, j+1)*f)*g
def seg(px, pz, a, b):
    ux, uz = b[0]-a[0], b[1]-a[1]; t = max(0, min(1, ((px-a[0])*ux+(pz-a[1])*uz)/((ux*ux+uz*uz) or 1))); return math.hypot(px-a[0]-ux*t, pz-a[1]-uz*t)
linha = lambda x, z, L: min(seg(x, z, L[i], L[i+1]) for i in range(len(L)-1))
def dentro(x, z, P):
    s = False
    for i in range(len(P)):
        a, b = P[i], P[i-1]
        if (a[1] > z) != (b[1] > z) and x < (b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0]: s = not s
    return s
def cantos(o, m=0):
    c, s = math.cos(math.radians(o['r'])), math.sin(math.radians(o['r'])); w, d = o['w']/2+m, o['d']/2+m
    return [(o['x']+a*c-b*s, o['z']+a*s+b*c) for a, b in((-w, -d), (w, -d), (w, d), (-w, d))]
def bate(p, q):
    for P, Q in((p, q), (q, p)):
        for i in range(4):
            a, b = P[i], P[(i+1) % 4]; n = (b[1]-a[1], a[0]-b[0]); u = [n[0]*v[0]+n[1]*v[1] for v in P]; w = [n[0]*v[0]+n[1]*v[1] for v in Q]
            if max(u) <= min(w)+1e-6 or max(w) <= min(u)+1e-6: return False
    return True
M = lambda n, x, z, w, d, h, r=0, t='marco', o='': dict(n=n, x=x, z=z, w=w, d=d, h=h, r=r, t=t, o=o)
CID = {}
# ---------------------------------------------------------------- LEONATHAR
CID['teropolitata'] = dict(nome='Leonathar', O=(3800, -900), lema='Cidade sem muro: a borda é um fosso raso e doze marcos de pedra.', chao='#d9c7a2', casa='#b98f63', marco='#8b5a3c', rua='#efe3c6',
    limite=[(-215, -120), (-120, -165), (40, -170), (170, -130), (225, -30), (215, 80), (130, 150), (-30, 165), (-160, 135), (-225, 40)], tlim='fosso',
    casas=dict(w=(11, 15), d=(10, 13), h=(3.6, 4.4), rec=1.6, vao=(2.2, 6)),
    ruas=[('Rua das Fileiras', 12, [(-330, 6), (-215, 4), (-45, 0), (45, 0), (222, -10)]), ('Rua do Ferro', 8, [(-60, -41), (-70, -90), (-80, -162)]), ('Rua do Pão', 8, [(60, 30), (72, 90), (86, 150)]), ('Rua dos Velhos', 7, [(45, -30), (90, -80), (120, -146)]), ('Rua da Água', 7, [(-45, 30), (-86, 84), (-110, 146)]),
          ('Anel de dentro', 6, [(-150, 4), (-138, -62), (-72, -100), (20, -108), (100, -90), (150, -40), (158, -6), (146, 56), (76, 100), (-20, 108), (-92, 92), (-140, 60), (-150, 4)])],
    pracas=[('Praça da Formatura', [(-45, -32), (45, -32), (45, 32), (-45, 32)], 'areia batida, 90 × 64 m; nada no meio')],
    marcos=[M('Casa de Banhos', -4, 57, 46, 28, 7, 0, o='tanque frio de 12 × 6 m, sala de vapor redonda de 8 m, pátio de areia; banho em silêncio'), M('Pórtico', 0, -40, 78, 8, 5.2, 0, o='26 colunas lisas de madeira, 3 m entre eixos'), M('Templo', 0, -72, 17, 32, 10, 90, o='seis colunas na frente, sem estátua'), M('Casa dos Anciãos', 60, -18, 20, 16, 6, 0, o='28 lugares em pedra'),
            M('Casa dos Cinco', -61, 17, 12, 12, 5, 0, o='os cinco que mandam por um ano'), M('Celeiro comum', -58, -22, 12, 26, 6, 0, o='a ração sai daqui'),
            M('Caserna 1', -178, -40, 30, 9, 4.6, 78), M('Caserna 2', -190, 46, 30, 9, 4.6, 100), M('Caserna 3', 186, -46, 30, 9, 4.6, 104), M('Caserna 4', 184, 40, 30, 9, 4.6, 78),
            M('Pista', -10, 134, 164, 18, 0, 0, 'aberto', 'corrida de ida e volta, 164 m'), M('Campo de luta', 6, -138, 60, 34, 0, 0, 'aberto', 'areia, vala em volta')] +
           [M('Mesa comum %d' % (i+1), x, z, 19, 7, 4.4, 0, 'mesa', '15 homens por mesa') for i, (x, z) in enumerate([(-125, 20), (-101, 20), (-125, -13), (-101, -13), (100, 18), (124, 18), (100, -19), (124, -20)])],
    portas=[('Entrada do poente', -219, 4), ('Entrada do mar', 222, -10), ('Entrada do norte', -80, -162), ('Entrada do sul', 86, 150)],
    liga=[('estrada Aurelia–Ukhumar', 'terra batida de 7 m com pedra só na testada; marcos sem nome', (3385, -905)), ('praia do leste', 'trilho de carro de 4 m', (4170, -880))])
# ---------------------------------------------------------------- MORKBERATH
CID['elysum'] = dict(nome='Morkberath', O=(-2160, 3090), lema='Vila de cal e telha no planalto; o castelo fica sozinho no morro, 45 m acima.', chao='#cfc79a', casa='#f0e6d2', marco='#b4683f', rua='#e9ddc0',
    limite=[(-150, -170), (-40, -205), (90, -190), (180, -120), (205, -10), (190, 95), (130, 142), (20, 150), (-90, 146), (-160, 120), (-192, 60), (-200, -30)], tlim='muro 2,2 m de grossura, 8 m de altura',
    casas=dict(w=(6, 9), d=(8, 11), h=(5.5, 9), rec=.3, vao=(0, .6)),
    ruas=[('Rua Direita', 8, [(-300, -250), (-150, -120), (-100, -90), (-28, -52), (20, -20), (40, 60), (30, 118)]), ('Rua da Porta do Lago', 7, [(20, -20), (90, -70), (150, -132), (260, -215)]), ('Costanilha', 5, [(40, 60), (100, 40), (150, 62), (158, 92)]), ('Rua do Poço', 5, [(-28, -52), (-70, 10), (-120, 40), (-165, 44)]), ('Rua dos Oleiros', 5, [(-70, 10), (-60, 75), (-95, 130)]), ('Rua do Torneio', 6, [(-10, -110), (-14, -170), (-14, -218)]), ('Subida do Castelo', 6, [(30, 118), (50, 158), (165, 205), (173, 213), (80, 233), (-6, 252), (-34, 282), (0, 298)]), ('Travessa da Cal', 3.6, [(-28, -52), (-10, -110), (30, -160)]), ('Travessa do Forno', 3.6, [(90, -70), (110, -10), (100, 40)]), ('Ronda do poente', 4, [(-100, -90), (-140, -40), (-165, 44)])],
    pracas=[('Praça Maior', [(-16, -50), (40, -50), (40, -8), (-16, -8)], 'arcadas nos quatro lados, 56 × 42 m')],
    marcos=[M('Castelo: muralha de cima', 24, 348, 128, 88, 12, 0, 'recinto', 'seis cubelos; porta de cotovelo ao norte'), M('Sala da Mesa', -4, 348, 30, 30, 15, 0, 'redondo', 'mesa de 9 m, 24 lugares, um sempre vazio'), M('Torre de menagem', 58, 362, 14, 14, 31, 0, o='cinco andares, escada na grossura do muro'), M('Capela do castelo', 50, 326, 9, 17, 9, 90), M('Igreja de tijolo', 72, -24, 15, 34, 13, 0, o='tijolo e madeira de laço; torre de 27 m solta da nave'), M('Torre da igreja', 58, -36, 6.4, 6.4, 27, 0), M('Claustro', 74, 14, 26, 24, 7, 0), M('Mercado coberto', -50, -94, 26, 12, 7, 28),
            M('Aljibe', -108, 14, 16, 11, 3, 20, o='cisterna de doze colunas sob a praça pequena'), M('Praça de torneio', -62, -266, 124, 62, 0, 0, 'aberto', 'liça de 90 m com tela no meio'), M('Arquibancada', -66, -229, 70, 8, 6, 0, o='madeira pintada, desbotada'), M('Moinho 1', -218, 62, 11, 11, 17, 0, 'redondo'), M('Moinho 2', -238, 88, 11, 11, 17, 0, 'redondo'), M('Moinho 3', -210, 112, 11, 11, 17, 0, 'redondo')],
    portas=[('Porta do Brejo', -168, -139), ('Porta do Lago', 163, -143), ('Porta do Torneio', -14, -199), ('Porta do Castelo', 42, 146)],
    liga=[('estrada Derradeira–Salmoura', 'calçada de seixo rolado de 5 m, com guia de telha em pé', (-2300, 2098)), ('As Antas', 'caminho de rebanho de 3 m', (-3050, 3560))])
# ---------------------------------------------------------------- ANATHELION
CID['morviel'] = dict(nome='Anathelion', O=(6380, -330), lema='Cidade de cúpulas entre a cratera e o mar; a muralha olha para o vulcão, não para gente.', chao='#b9b1a6', casa='#cfa98c', marco='#7a4b52', rua='#ded6c8',
    limite=[(-250, -170), (-120, -200), (60, -195), (230, -175), (330, -95), (355, 20), (330, 130), (230, 195), (60, 215), (-110, 210), (-240, 170), (-285, 0)], tlim='muralha tripla a oeste; muro do mar a leste',
    casas=dict(w=(9, 14), d=(10, 14), h=(8, 15), rec=.2, vao=(0, 1.6)),
    ruas=[('Via do Meio', 16, [(-400, 8), (-285, 4), (-150, 0), (-70, 6), (40, 0), (150, -10)]), ('Via do Porto', 12, [(40, 0), (120, 60), (215, 100), (300, 118)]), ('Via da Cinza', 10, [(-150, 0), (-140, -90), (-118, -198)]), ('Via dos Mosaicos', 9, [(-150, 0), (-136, 100), (-110, 208)]), ('Rua do Vidro', 6, [(-70, 6), (-60, 90), (-40, 160), (20, 212)]), ('Rua dos Cambistas', 6, [(40, 0), (30, -80), (10, -140), (50, -194)]), ('Rua de Baixo', 6, [(-136, 100), (-60, 90), (40, 110), (120, 60)]), ('Rua de Cima', 6, [(-140, -90), (-60, -84), (30, -80), (110, -100), (180, -88)]), ('Marginal', 9, [(180, -160), (262, -92), (292, 10), (300, 118), (210, 176)]), ('Beco das Cisternas', 4, [(-215, 2), (-206, 80), (-136, 100)]), ('Beco do Sal', 4, [(-215, 2), (-206, -80), (-140, -90)])],
    pracas=[('Foro da Coluna', [(-92, -22), (-48, -22), (-48, 36), (-92, 36)], 'oval no desenho final, 44 × 58 m; coluna de 28 m partida no alto'), ('Adro da Cúpula', [(150, -46), (176, -46), (176, 34), (150, 34)], '26 × 80 m, livre, de frente para a porta')],
    marcos=[M('Igreja da Cúpula', 217, -6, 74, 68, 52, 0, 'cupula', 'cúpula de 30 m; mosaico coberto de fuligem até a altura do braço'), M('Hipódromo em ruína', 98, 158, 176, 46, 9, 0, 'aberto', 'arquibancada só de um lado'), M('Palácio dos Mosaicos', 122, -52, 40, 34, 14, 0), M('Cisterna das Colunas', -178, 48, 36, 44, 2, 0, o='sob a rua: 8 × 10 colunas, 9 m de altura'), M('Casa do Fogo', -186, -40, 24, 20, 11, 0, o='onde se vigia a cratera; o sino da cinza'), M('Arsenal', 322, 58, 20, 40, 9, 0), M('Farol', 392, 126, 12, 12, 34, 0, 'redondo'), M('Porto Velho', 372, 66, 56, 92, 0, 0, 'agua', 'bacia escavada na praia'), M('Porto da Cinza', 372, 168, 56, 60, 0, 0, 'agua', 'para carregar pedra-pome'), M('Mercado das Cúpulas', -8, 52, 44, 26, 9, 0, o='doze cúpulas baixas'), M('Vala da lava', -330, -60, 10, 300, 0, 4, 'agua', 'vala de 10 m que desvia o que desce; seca na maior parte do ano')],
    portas=[('Porta do Fogo', -285, 4), ('Porta da Cinza', -118, -199), ('Porta dos Mosaicos', -110, 209), ('Porta do Mar', 330, 122)],
    liga=[('Ponte da Caldeira', 'basalto preto de 8 m, com sulco de carro e abrigo de cinza a cada 300 m', (5120, -760))])

def assenta(id, C):
    ox, oz = C['O']; R = random.Random(id); K = C['casas']; L = []; C['marcos'] = [m for m in C['marcos'] if m['t'] != 'nada']; fixo = [cantos(m, 1.2) for m in C['marcos']]
    for nome, larg, P in C['ruas']:
        for lado in(-1, 1):
            for i in range(len(P)-1):
                a, b = P[i], P[i+1]; l = math.hypot(b[0]-a[0], b[1]-a[1]); ux, uz = (b[0]-a[0])/l, (b[1]-a[1])/l; s = 1.0
                while s < l-4:
                    w, d = R.uniform(*K['w']), R.uniform(*K['d']); m = s+w/2; e = larg/2+K['rec']+d/2; x, z = a[0]+ux*m-uz*e*lado, a[1]+uz*m+ux*e*lado
                    o = dict(x=round(x, 1), z=round(z, 1), w=round(w, 1), d=round(d, 1), h=round(R.uniform(*K['h']), 1), r=round(math.degrees(math.atan2(uz, ux))+(180 if lado > 0 else 0), 1)); q = cantos(o)
                    H = [alt(ox+v[0], oz+v[1]) for v in q]; pts = q+[((q[k][0]+q[k-1][0])/2, (q[k][1]+q[k-1][1])/2) for k in range(4)]
                    ok = max(H)-min(H) < 5 and min(H) > -4.6 and all(dentro(*v, C['limite']) and linha(*v, C['limite']+C['limite'][:1]) > 6 for v in pts) and not any(linha(*v, r[2]) < r[1]/2+.05 for v in pts for r in C['ruas']) and not any(dentro(*v, p[1]) for v in pts for p in C['pracas']) and not any(bate(q, f) for f in fixo) and not any(bate(cantos(o, -.06), cantos(c, -.06)) for c in L if math.hypot(c['x']-o['x'], c['z']-o['z']) < 22)
                    if ok: o['rua'] = nome; o['dn'] = round(max(H)-min(H), 1); L.append(o); s += w+R.uniform(*K['vao'])
                    else: s += 1.5
    return L
def desenha(id, C, L):
    ox, oz = C['O']; F = 2.0; xs = [p[0] for p in C['limite']]+[v[0] for m in C['marcos'] for v in cantos(m)]; zs = [p[1] for p in C['limite']]+[v[1] for m in C['marcos'] for v in cantos(m)]; x0, x1, z0, z1 = min(xs)-50, max(xs)+50, min(zs)-70, max(zs)+40; W, H = (x1-x0)*F, (z1-z0)*F; LG = 640
    X = lambda x: round((x-x0)*F, 1); Z = lambda z: round((z-z0)*F, 1); pol = lambda P: ' '.join(f'{X(a)},{Z(b)}' for a, b in P); s = []
    a = s.append; a(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W+LG:.0f}" height="{H:.0f}" viewBox="0 0 {W+LG:.0f} {H:.0f}" font-family="Georgia,serif"><rect width="100%" height="100%" fill="#f3ead6"/>')
    # relevo em quadros de 10 m, com a água
    for j in range(int((z1-z0)/10)+1):
        for i in range(int((x1-x0)/10)+1):
            x, z = x0+i*10, z0+j*10; h = alt(ox+x+5, oz+z+5); g = max(-1, min(1, (alt(ox+x, oz+z+10)-alt(ox+x+10, oz+z))/9))
            if h < -6: c = '#9db9c4'
            else: b = int(236+g*22-min(60, max(0, h)*.35)); c = f'#{max(0,min(255,b)):02x}{max(0,min(255,b-9)):02x}{max(0,min(255,b-34)):02x}'
            a(f'<rect x="{X(x)}" y="{Z(z)}" width="{10*F+.5}" height="{10*F+.5}" fill="{c}"/>')
    # curvas de 5 em 5 m
    N = 5
    for j in range(int((z1-z0)/N)):
        for i in range(int((x1-x0)/N)):
            x, z = x0+i*N, z0+j*N; q = [alt(ox+x+u*N, oz+z+v*N) for u, v in((0, 0), (1, 0), (1, 1), (0, 1))]
            for lv in range(int(math.floor(min(q)/5))*5+5, int(max(q))+1, 5):
                pt = []
                for k in range(4):
                    p, r = q[k], q[(k+1) % 4]
                    if (p < lv) != (r < lv): t = (lv-p)/(r-p); A1, B1 = ((0, 0), (1, 0), (1, 1), (0, 1))[k], ((0, 0), (1, 0), (1, 1), (0, 1))[(k+1) % 4]; pt.append((X(x+N*(A1[0]+(B1[0]-A1[0])*t)), Z(z+N*(A1[1]+(B1[1]-A1[1])*t))))
                if len(pt) > 1: a(f'<path d="M{pt[0][0]} {pt[0][1]}L{pt[1][0]} {pt[1][1]}" stroke="#8a6a45" stroke-width="{1.3 if lv%25==0 else .6}" opacity=".55"/>')
    traco = '' if 'mur' in C['tlim'] else 'stroke-dasharray="10 7"'
    a(f'<polygon points="{pol(C["limite"])}" fill="{C["chao"]}" fill-opacity=".45" stroke="#3c3128" stroke-width="{4 if "muro" in C["tlim"] or "muralha" in C["tlim"] else 2}" {traco}/>')
    if id == 'morviel':
        for k in(16, 30): P = [(p[0]-k, p[1]) for p in C['limite'] if p[0] < -100]; P.sort(key=lambda p: p[1]); a(f'<polyline points="{pol(P)}" fill="none" stroke="#3c3128" stroke-width="{3.4 if k==16 else 2.4}"/>')
    for n, l, P in C['ruas']: a(f'<polyline points="{pol(P)}" fill="none" stroke="#6b5a42" stroke-width="{l*F+2}" stroke-linejoin="round"/>')
    for n, l, P in C['ruas']: a(f'<polyline points="{pol(P)}" fill="none" stroke="{C["rua"]}" stroke-width="{l*F}" stroke-linejoin="round"/>')
    for n, P, o in C['pracas']: a(f'<polygon points="{pol(P)}" fill="{C["rua"]}" stroke="#6b5a42"/>')
    for o in L: a(f'<polygon points="{pol(cantos(o))}" fill="{C["casa"]}" stroke="#4a382a" stroke-width=".9"/>'); q = cantos(o); a(f'<path d="M{X((q[0][0]+q[3][0])/2)} {Z((q[0][1]+q[3][1])/2)}L{X((q[1][0]+q[2][0])/2)} {Z((q[1][1]+q[2][1])/2)}" stroke="#4a382a" stroke-width=".6" opacity=".6"/>')
    for i, m in enumerate(C['marcos']):
        f = {'aberto': '#e6d5a8', 'agua': '#86a7b5', 'recinto': '#d8c39c'}.get(m['t'], C['marco'])
        if m['t'] == 'redondo': a(f'<circle cx="{X(m["x"])}" cy="{Z(m["z"])}" r="{m["w"]/2*F}" fill="{f}" stroke="#231a14" stroke-width="1.6"/>')
        else: a(f'<polygon points="{pol(cantos(m))}" fill="{f}" stroke="#231a14" stroke-width="{4 if m["t"]=="recinto" else 1.6}"/>')
        if m['t'] == 'cupula': a(f'<circle cx="{X(m["x"])}" cy="{Z(m["z"])}" r="{15*F}" fill="#c9a05a" stroke="#231a14" stroke-width="1.6"/>')
    lab = []
    for i, m in enumerate(C['marcos']): lab.append((m['x'], m['z']+(-32 if m['t'] == 'recinto' else 0), str(i+1)))
    for x, z, t in lab: a(f'<circle cx="{X(x)}" cy="{Z(z)}" r="10" fill="#fff8e8" stroke="#231a14"/><text x="{X(x)}" y="{Z(z)+4.5}" font-size="12.5" text-anchor="middle" fill="#231a14">{t}</text>')
    for i, (n, x, z) in enumerate(C['portas']): a(f'<rect x="{X(x)-10}" y="{Z(z)-10}" width="20" height="20" fill="#231a14"/><text x="{X(x)}" y="{Z(z)+4.5}" font-size="12.5" text-anchor="middle" fill="#fff">{"ABCD"[i]}</text>')
    # cotas do conjunto, escala e norte
    a0, a1, b0, b1 = min(p[0] for p in C['limite']), max(p[0] for p in C['limite']), min(p[1] for p in C['limite']), max(p[1] for p in C['limite'])
    a(f'<path d="M{X(a0)} {H-26}H{X(a1)}M{X(a0)} {H-34}v16M{X(a1)} {H-34}v16M26 {Z(b0)}V{Z(b1)}M18 {Z(b0)}h16M18 {Z(b1)}h16" stroke="#231a14" stroke-width="1.4" fill="none"/><text x="{X((a0+a1)/2)}" y="{H-32}" text-anchor="middle" font-size="18">{a1-a0:.0f} m</text><text transform="translate(20 {Z((b0+b1)/2)}) rotate(-90)" text-anchor="middle" font-size="18">{b1-b0:.0f} m</text>')
    a(f'<g transform="translate({W-250} {H-60})"><path d="M0 0h200M0 -6v12M100 -6v12M200 -6v12" stroke="#231a14" stroke-width="2"/><text y="-12" font-size="14">0</text><text x="88" y="-12" font-size="14">50</text><text x="180" y="-12" font-size="14">100 m</text></g><path d="M{W-34} 74V28m-8 14l8-14l8 14" stroke="#231a14" stroke-width="2" fill="none"/><text x="{W-34}" y="92" text-anchor="middle" font-size="15">N</text>')
    y = 58; t = lambda s_, z_=15, f='#2a2019', w='': (a(f'<text x="{W+26}" y="{y}" font-size="{z_}" fill="{f}" {w}>{s_}</text>'))
    a(f'<rect x="{W}" width="{LG}" height="{H}" fill="#efe4cb"/><path d="M{W} 0V{H}" stroke="#231a14"/>'); t(C['nome'], 44); y += 28
    def quebra(tx, n=78):
        o, l = [], ''
        for p in tx.split():
            if len(l)+len(p) > n: o.append(l); l = ''
            l += (' ' if l else '')+p
        return o+[l]
    for l in quebra(C['lema']): t(l, 15, '#5a4a3a', 'font-style="italic"'); y += 20
    y += 6; t(f'Centro x {ox}, z {oz} · {len(L)} casas · chão de {min(alt(ox+o["x"],oz+o["z"]) for o in L):.0f} a {max(alt(ox+o["x"],oz+o["z"]) for o in L):.0f} m', 14); y += 26
    for i, m in enumerate(C['marcos']):
        if m['t'] == 'mesa' and not m['n'].endswith(' 1'): continue
        n = str(i+1) if m['t'] != 'mesa' else f'{i+1}–{i+8}'; med = f'{m["w"]:g} × {m["d"]:g} m' if m['t'] != 'redondo' else f'diâmetro {m["w"]:g} m'; med += f', alt. {m["h"]:g}' if m['h'] else ''
        t(f'<tspan font-weight="bold">{n}</tspan>  {"Mesas comuns" if m["t"]=="mesa" else m["n"]} · {med}', 14.5); y += 17
        for l in quebra(m['o'], 84) if m['o'] else []: t(l, 12.5, '#6b5a48'); y += 15
        y += 3
    y += 6; t('Ruas: '+'', 15, w='font-weight="bold"'); y += 18
    for l in quebra(' · '.join(f'{n} {l:g} m' for n, l, _ in C['ruas'])+' · '+' · '.join(f'{n}: {o}' for n, _, o in C['pracas']), 82): t(l, 13); y += 16
    y += 6; t('Entradas e ligações', 15, w='font-weight="bold"'); y += 18
    for l in quebra(' · '.join(f'{"ABCD"[i]} {p[0]}' for i, p in enumerate(C['portas'])), 82): t(l, 13); y += 16
    for n, o, p in C['liga']:
        for l in quebra(f'{n}, {math.hypot(p[0]-ox,p[1]-oz)/1000:.1f} km em linha reta: {o}', 82): t(l, 13); y += 16
    a('</svg>'); open(os.path.join(AQ, id+'.svg'), 'w', encoding='utf8').write('\n'.join(s)); return y, H
out = {}
for id, C in CID.items():
    L = assenta(id, C); y, H = desenha(id, C, L); ox, oz = C['O']; ruim = []
    for m in C['marcos']:
        h = [alt(ox+v[0], oz+v[1]) for v in cantos(m)]; m['chao'] = [round(min(h), 1), round(max(h), 1)]
        if max(h)-min(h) > 4 and m['t'] != 'agua': ruim.append(f'{m["n"]} {min(h):.0f} a {max(h):.0f}')
        q = cantos(m, -.3)
        for n, l, P in C['ruas']:
            if m['t'] not in('recinto', 'agua') and any(linha(*v, P) < l/2 for v in q+[(m['x'], m['z'])]): ruim.append(f'{m["n"]} sobre {n}')
        for k in C['marcos']:
            if k is not m and k['t'] != 'recinto' and m['t'] != 'recinto' and bate(q, cantos(k, -.3)): ruim.append(f'{m["n"]} x {k["n"]}')
    ram = []
    for n, l, P in C['ruas']:
        g = 0
        for i in range(len(P)-1):
            q = math.dist(P[i], P[i+1]); k = max(1, int(q/12)); h = [alt(ox+P[i][0]+(P[i+1][0]-P[i][0])*t/k, oz+P[i][1]+(P[i+1][1]-P[i][1])*t/k) for t in range(k+1)]; g = max([g]+[abs(h[t+1]-h[t])/(q/k) for t in range(k)])
        ram.append(f'{n} {g*100:.0f}%')
    print(C['nome'], len(L), 'casas; legenda até', round(y), 'de', round(H)); print('  atenção:', ruim); print('  rampa:', ram)
    out[id] = {**{k: C[k] for k in('nome', 'O', 'limite', 'tlim', 'ruas', 'pracas', 'marcos', 'portas', 'liga')}, 'casas': L}
json.dump(out, open(os.path.join(AQ, 'plantas.json'), 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
