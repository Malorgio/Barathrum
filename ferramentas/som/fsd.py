"""Corta respiração, tosse, suspiro, frio e passos do FSD50K (CC0) para assets/sons/. Uso: python3 -I ferramentas/som/fsd.py PASTA_WAV PASTA_TEMP
Os pontos de corte saíram do espectro e da energia de cada gravação, não de ouvido. Número = id no Freesound; par = começo e fim em segundos; um número só = batida do passo."""
import array, math, os, struct, subprocess, sys, wave
V, T = sys.argv[1], sys.argv[2]; SR = 44100; os.makedirs(T, exist_ok=True)
F = {
 # respiração: cada pedaço é um fôlego inteiro
 'respCurta': [(345459, .08, 2.05), (345459, 2.2, 4.45), (345459, 4.76, 6.95), (345459, 7.26, 9.38)],
 'respGasta': [(202271, 1.5, 2.95), (202271, 3.05, 4.6), (202271, 4.7, 5.93), (202271, 7.18, 8.45), (202271, 8.45, 9.58)],
 'respExausta': [(317477, 1.68, 2.97), (317477, 4.24, 5.2), (317477, 5.22, 6.2), (317478, .02, .93), (317478, .93, 1.78), (317478, 2.54, 3.46), (317478, 3.46, 4.32), (317478, 4.76, 5.8), (317478, 5.82, 6.98)],
 'vozTosse': [(317439, .37, 1.14), (317439, 1.46, 2.14), (317439, 2.15, 2.62), (318079, 1.1, 1.92), (318079, 3.27, 3.95)],
 'vozArFora': [(318077, .34, .95), (317440, 4.68, 5.28)],
 'vozSuspiro': [(318081, .4, 2.9), (318083, .6, 3.2), (318087, .05, 1.9), (318091, .75, 2.4)],
 'vozDorContinua': [(317440, 5.3, 6.08), (317440, 1.78, 2.3), (318079, 5.68, 6.28), (318079, 6.28, 7.05), (318079, 8.05, 8.6)],
 'vozFrio': [(361673, .05, 1.95), (361673, 2.0, 3.98)],
 # passos: um pé por arquivo
 'passoNeve': [(379212, x) for x in (.87, 1.68, 2.37, 3.31, 4.01, 4.83, 5.67, 6.13)],
 'correNeve': [(94345, x) for x in (.63, 1.63, 2.33, 3.10, 3.96, 4.53, 5.92)],
 'passoLama': [(30934, x) for x in (1.01, 2.07, 3.19, 3.91, 5.07)],
 'passoTabua': [(405112, x) for x in (.16, 1.17, 2.22, 3.19, 4.41, 6.53, 7.36, 8.81)],
 'passoMata': [(264470, x) for x in (.23, .75, 1.73, 2.49, 3.77, 4.36, 5.73, 6.41, 7.07, 7.77)],
 'correMata': [(264470, x) for x in (10.43, 11.43, 11.84, 12.22, 12.61, 13.30, 13.68, 14.38, 14.71, 17.89)],
 'passoCapim': [(48248, x) for x in (.11, .63, 1.57, 2.51, 3.63, 4.72)],
 'passoPoca': [(173596, x) for x in (1.49, 2.58, 3.56, 4.75, 5.73, 6.76, 7.38, 8.07)],
 # corpo carregado
 'carga': [(391882, x) for x in (.49, 1.07, 1.93, 2.54, 3.41, 4.30, 5.20, 6.04, 6.92, 7.79)],
 'couro': [(127555, x) for x in (.76, 1.36, 1.82, 2.50, 2.84, 3.30, 3.62)],
 'tabuaRange': [(164494, x) for x in (.91, 1.40)],
}
A = {}
def le(i):
    if i not in A:
        w = wave.open(f'{V}/{i}.wav'); assert w.getframerate() == SR and w.getsampwidth() == 2; A[i] = array.array('h', w.readframes(w.getnframes()))[::w.getnchannels()]
    return A[i]
rms = lambda a: math.sqrt(sum(x*x for x in a)/max(1, len(a)))
for fam, L in F.items():
    for i, c in enumerate(L, 1):
        a = le(c[0]); passo = len(c) == 2
        if passo:
            p = int(c[1]*SR); q = 220; m = rms(a[max(0, p-441):p+441]); s = p
            while s > q and p-s < .16*SR and rms(a[s-q:s]) > .22*m: s -= q
            b = a[max(0, s-q):p+int((.13 if fam == 'passoPoca' else .2 if fam.startswith('corre') or fam == 'carga' else .3)*SR)]; e, f = 200, int((.06 if fam == 'passoPoca' else .11)*SR)
        else: b = a[int(c[1]*SR):int(c[2]*SR)]; e, f = int(.03*SR), int(.13*SR)
        media = sum(b)/len(b); h = 0.; r = []; ant = 0
        for x in b: h = .991*(h+x-ant); ant = x; r.append(h)   # tira o ronco abaixo de 60 Hz
        e = min(e, len(r)//4); f = min(f, len(r)//2)
        for j in range(e): r[j] *= j/e
        for j in range(f): r[-1-j] *= .5-.5*math.cos(math.pi*j/f)
        n = SR//10; mx = max(rms(r[j:j+n]) for j in range(0, max(1, len(r)-n), n//4)); g = min(10**((-19 if fam.startswith('resp') else -16)/20)*32768/mx, .85*32768/max(map(abs, r)))
        o = array.array('h', (int(x*g) for x in r)).tobytes(); k = f'{fam}{i}'; w = f'{T}/{k}.wav'
        open(w, 'wb').write(b'RIFF' + struct.pack('<I', 36+len(o)) + b'WAVEfmt ' + struct.pack('<IHHIIHH', 16, 1, 1, SR, SR*2, 2, 16) + b'data' + struct.pack('<I', len(o)) + o)
        subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '64000', w, f'assets/sons/{k}.m4a'], check=True)
        print(k, round(len(r)/SR, 2), f'{20*math.log10(g):+.0f}dB', end=' | ')
