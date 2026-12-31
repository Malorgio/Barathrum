"""Corta os sons do corpo doente a partir das gravações livres que o jogo já tem (assets/sons). Nada é sintetizado: só corte, altura, filtro e repetição.
   python3 ferramentas/som/corpo.py     precisa de ffmpeg, numpy e scipy
   dentes      queixo que bate      estalos de pedra (armaPedra) curtos e agudos, em rajada irregular
   roncoFome   estômago             o gargarejo, quase uma oitava abaixo, sem agudo
   respSeca    fôlego de boca seca  a respiração gasta, sem grave e com a garganta raspando
   zumbido     zumbido no ouvido    o miolo da sineta, só a nota, esticado"""
import numpy as np, os, subprocess, sys
from scipy import signal as sg
SR = 44100; D = os.path.join(os.path.dirname(__file__), '..', '..', 'assets', 'sons') + '/'; R = np.random.default_rng(3112)
def le(n): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', D + n + '.m4a', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
def grava(n, x, pico=.8, kb=80):
    x = x / np.abs(x).max() * pico; f = int(.012 * SR); x[:f] *= np.linspace(0, 1, f); x[-f * 3:] *= np.linspace(1, 0, f * 3)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'aac', '-b:a', f'{kb}k', D + n + '.m4a'], input=x.astype(np.float32).tobytes(), check=True); print(n, round(len(x) / SR, 2), 's')
fil = lambda x, t, f, o=2: sg.sosfiltfilt(sg.butter(o, f, t, fs=SR, output='sos'), x)
def altura(x, r): return np.interp(np.arange(0, len(x) - 1, r), np.arange(len(x)), x)      # r<1: mais grave e mais longo
def ataque(x): i = int(np.argmax(np.abs(x) > .25 * np.abs(x).max())); return max(0, i - 60)
P = [le(f'armaPedra{i}') for i in (1, 3, 4, 5)]
for k in (1, 2, 3):
    T = R.uniform(1.1, 1.7); o = np.zeros(int((T + .3) * SR)); t = .03; rit = R.uniform(8.2, 10.5)
    while t < T:
        x = P[R.integers(4)]; a = ataque(x); c = altura(x[a:a + int(.07 * SR)], R.uniform(1.5, 1.9)); c = c * np.exp(-np.arange(len(c)) / (.0065 * SR)); g = np.sin(np.pi * min(1, t / T * .9 + .1)) ** .5 * R.uniform(.55, 1)
        i = int(t * SR); o[i:i + len(c)] += c * g / np.abs(c).max(); t += 1 / rit * R.uniform(.82, 1.2) * (1.9 if R.random() < .08 else 1)
    grava(f'dentes{k}', fil(fil(o, 'high', 1100), 'low', 7200), .7)
for k, (n, de, du, r, lp) in enumerate((('gargarejo1', .15, .9, .60, 620), ('gargarejo2', .7, 1.1, .54, 560), ('gargarejo1', 1.0, 1.2, .68, 700)), 1):
    x = altura(le(n)[int(de * SR):int((de + du) * SR)], r); x = fil(fil(x, 'low', lp, 3), 'high', 105, 3); e = np.sin(np.linspace(0, np.pi, len(x))) ** .7; w = 1 + .35 * np.sin(np.linspace(0, R.uniform(9, 16), len(x)))
    grava(f'roncoFome{k}', x * e * w)
for k, n in enumerate(('respGasta1', 'respGasta3', 'respGasta4', 'respGasta5'), 1):
    x = le(n); y = fil(x, 'high', 900) + 1.1 * fil(x, 'band', (2600, 5200)); grava(f'respSeca{k}', y)
x = le('sineta1'); n = 1 << 16; a = ataque(x) + int(.12 * SR); q = x[a:a + n]; q = np.pad(q, (0, n - len(q))) * np.hanning(n); f = np.fft.rfftfreq(n, 1 / SR); m = np.abs(np.fft.rfft(q)); m[(f < 1500) | (f > 6500)] = 0; f0 = f[m.argmax()]
b = sg.sosfilt(sg.butter(2, (f0 * .985, f0 * 1.015), 'band', fs=SR, output='sos'), x)[a:]; L = int(.5 * SR); o = np.zeros(int(7 * SR)); h = np.hanning(L)
for i in range(0, len(o) - L, L // 4): j = R.integers(0, max(1, min(len(b) - L, int(1.2 * SR)))); c = b[j:j + L]; o[i:i + L] += c / (np.sqrt((c ** 2).mean()) + 1e-9) * h
print('sineta em', round(f0), 'Hz'); grava('zumbido1', o * (.8 + .2 * np.sin(np.linspace(0, 20, len(o)))), .5)
