"""Transforma em som o que toca.js anotou, com as gravações do jogo: ganho, altura, corte de agudo, lado, eco e mesa.
Uso: python3 -I mistura.py saida.json destino.m4a [ambiente em dB, ou 0]. Precisa de numpy e ffmpeg. Imprime o volume por segundo."""
import json, os, subprocess, sys
import numpy as np
SR = 44100; AQ = os.path.dirname(os.path.abspath(__file__)); RZ = os.path.join(AQ, '../../..')
D = json.load(open(sys.argv[1])); N = int((D['seg'] + 1) * SR); nos = {n['id']: n for n in D['nos']}; cache = {}
def abre(k):
    if k not in cache:
        p = f'{RZ}/assets/instrumentos/{k}.m4a'
        if not os.path.exists(p): p = f'{RZ}/assets/sons/{k}.m4a'
        cache[k] = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, '<f4').astype('f8')
    return cache[k]
def curva(L, t0, n, ini=1.):
    """AudioParam em passos de 64 amostras: valor, rampa, alvo exponencial, cancelar"""
    q = 64; m = n // q + 2; ev = []
    for e in L:
        if e[0] == 'c': ev = [x for x in ev if x[1] < e[1]]
        elif e[0] == 'h':
            v = valor(ev, e[1], ini); ev = [x for x in ev if x[1] < e[1]] + [['v', e[1], v]]
        else: ev.append(e)
    ev.sort(key=lambda x: x[1]); T = t0 + np.arange(m) * q / SR; y = np.full(m, float(ini)); v, tv = ini, 0.
    for i, e in enumerate(ev):
        fim = ev[i + 1][1] if i + 1 < len(ev) else 1e12
        if e[0] == 'v': s = (T >= e[1]); y[s] = e[2]; v = e[2]
        elif e[0] == 'l':
            s = (T >= tv) & (T < e[1]); y[s] = v + (e[2] - v) * (T[s] - tv) / max(e[1] - tv, 1e-6); y[T >= e[1]] = e[2]; v = e[2]
        elif e[0] == 'e':
            s = T >= e[1]; y[s] = e[2] + (v - e[2]) * np.exp(-(T[s] - e[1]) / e[3]); v = e[2] + (v - e[2]) * np.exp(-(min(fim, 1e9) - e[1]) / e[3]) if fim < 1e9 else e[2]
        tv = e[1] if e[0] != 'e' else min(fim, 1e9)
    return np.interp(np.arange(n), np.arange(m) * q, y)
def valor(ev, t, ini): return float(curva([x for x in ev], t, 1, ini)[0])
def fir(x, IR): n = 1 << int(np.ceil(np.log2(len(x) + len(IR)))); return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(IR, n), n)[:len(x)]
def passa(x, f0, Q=.4):
    """passa-baixa do Web Audio (Q em dB), pela resposta em frequência"""
    w0 = 2 * np.pi * f0 / SR; al = np.sin(w0) / (2 * 10 ** (Q / 20)); c = np.cos(w0); b = np.array([(1 - c) / 2, 1 - c, (1 - c) / 2]); a = np.array([1 + al, -2 * c, 1 - al])
    n = len(x) + 8192; w = np.exp(-2j * np.pi * np.arange(n // 2 + 1) / n); H = (b[0] + b[1] * w + b[2] * w * w) / (a[0] + a[1] * w + a[2] * w * w); return np.fft.irfft(np.fft.rfft(x, n) * H, n)[:len(x)]
def filtra(x, n):
    """qualquer filtro do Web Audio em série: highpass, lowshelf, peaking, highshelf"""
    w0 = 2 * np.pi * n['f'] / SR; c, sn = np.cos(w0), np.sin(w0); A = 10 ** (n['db'] / 40); tp = n['ft']
    if tp == 'highpass': al = sn / (2 * 10 ** (n['q'] / 20)); b = [(1 + c) / 2, -(1 + c), (1 + c) / 2]; a = [1 + al, -2 * c, 1 - al]
    elif tp == 'peaking': al = sn / (2 * n['q']); b = [1 + al * A, -2 * c, 1 - al * A]; a = [1 + al / A, -2 * c, 1 - al / A]
    else:
        al = sn / 2 * 2 ** .5; k = 2 * A ** .5 * al; g = 1 if tp == 'lowshelf' else -1
        b = [A * ((A + 1) - g * (A - 1) * c + k), g * 2 * A * ((A - 1) - g * (A + 1) * c), A * ((A + 1) - g * (A - 1) * c - k)]; a = [(A + 1) + g * (A - 1) * c + k, -g * 2 * ((A - 1) + g * (A + 1) * c), (A + 1) + g * (A - 1) * c - k]
    m = x.shape[-1] + 16384; w = np.exp(-2j * np.pi * np.arange(m // 2 + 1) / m); H = (b[0] + b[1] * w + b[2] * w * w) / (a[0] + a[1] * w + a[2] * w * w); return np.fft.irfft(np.fft.rfft(x, m) * H, m)[..., :x.shape[-1]]
def serie(x, i):
    n = nos[i]
    while n['para'] and nos[n['para'][0]]['tipo'] == 'filtro': n = nos[n['para'][0]]; x = filtra(x, n)
    return x
grupos = {}
for n in D['nos']:
    if n['tipo'] != 'fonte' or 'b' not in n: continue
    b = abre(n['b']); G = nos[n['para'][0]]; i0 = int(n['ini'] * SR); f = n['fim'] if n['fim'] else 1e9; m = int(min((len(b) / SR - n['de']) / n['r'], f - n['ini']) * SR); m = min(m, N - i0)
    if m <= 0: continue
    x = np.interp(n['de'] * SR + np.arange(m) * n['r'], np.arange(len(b)), b, right=0) * curva(G['g'], n['ini'], m); e = min(64, m); x[-e:] *= np.linspace(1, 0, e)
    grupos.setdefault(G['para'][0], np.zeros(N))[i0:i0 + m] += x
seco = np.zeros((2, N)); molha = np.zeros((2, N)); partes = {}
for g, x in grupos.items():
    x = x * curva(nos[g]['g'], 0, N); q = nos[nos[g]['para'][0]]; x = passa(x, q['f']); p = nos[q['para'][0]]; an = (p['p'] + 1) * np.pi / 4; y = np.stack([x * np.cos(an), x * np.sin(an)]); seco += y; bus = p['para'][0]
    if len(p['para']) > 1: molha += y * nos[p['para'][1]]['g'][-1][2]; me = nos[p['para'][1]]['para'][0]
B = curva([e for e in nos[bus]['g']], 0, N); molha = serie(molha, me); rng = np.random.default_rng(3); M = int(SR * 2.2)
IR = rng.uniform(-1, 1, (2, M)) * (1 - np.arange(M) / M) ** 3.2 * np.minimum(1, np.arange(M) / 600); IR /= np.sqrt((IR ** 2).sum() / 2) / 1  # o ConvolverNode normaliza a energia
ec = np.stack([passa(fir(molha[c], IR[c]), 2600) for c in (0, 1)]) * .2 * B
ent = serie(seco * B, bus) * 1.7 + ec * 2.0 * 1.0
"""mesa de 60b: dois compressores (com o ganho de volta do Chrome) e a trava"""
def comp(x, thr, knee, ratio, at, rel):
    lv = np.abs(x).max(0); m = N // 64; pk = lv[:m * 64].reshape(m, 64).max(1); db = 20 * np.log10(pk + 1e-9); over = db - thr
    red = np.where(over <= 0, 0, np.where(over < knee, -(1 - 1 / ratio) * over ** 2 / (2 * max(knee, 1e-6)), -(1 - 1 / ratio) * (over - knee / 2))); s = 0.; o = np.empty(m); ka, kr = np.exp(-64 / SR / at), np.exp(-64 / SR / rel)
    for i, r in enumerate(red): k = ka if r < s else kr; s = r + (s - r) * k; o[i] = s
    cheio = -(1 - 1 / ratio) * (-thr - knee / 2); return x * 10 ** ((np.interp(np.arange(N), np.arange(m) * 64, o) - .6 * cheio) / 20)
y = comp(comp(ent, -15, 12, 2.2, .012, .28), -4, 0, 20, .001, .12) * .76; a = np.abs(y); y = np.where(a < .8, y, np.sign(y) * (.8 + .17 * (1 - np.exp(-(a - .8) / .17))))
np.save(sys.argv[2] + '.npy', y.astype('f4'))
def db(z): return 20 * np.log10(np.sqrt((z ** 2).mean()) + 1e-9)
S = D['seg']; print('dB por 2 s:', ' '.join(f'{db(y[:, int(s * SR):int((s + 2) * SR)]):.0f}' for s in range(0, int(S), 2))); print('pico', round(float(np.abs(y).max()), 2))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'aac', '-b:a', '160k', sys.argv[2]], input=y.T.astype('<f4').tobytes(), check=True)
