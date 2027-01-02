"""Corta respiração, tosse, suspiro, frio e passos do FSD50K (CC0) para assets/sons/. Uso: python3 -I ferramentas/som/fsd.py PASTA_WAV PASTA_TEMP [familia,familia]
Os pontos de corte saíram do espectro e da energia de cada gravação, não de ouvido. Número = id no Freesound; par = começo e fim em segundos; um número só = batida do passo."""
import array, math, os, struct, subprocess, sys, wave
V, T = sys.argv[1], sys.argv[2]; SO = set(sys.argv[3].split(',')) if len(sys.argv) > 3 else None; SR = 44100; os.makedirs(T, exist_ok=True)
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
 # leva 5, voz de cada criatura (02/01/2027)
 'ogroVoz': [(202066, 1.28, 2.16), (202066, 3.04, 3.8), (202066, 5.18, 6.06), (389615, 0, 1.1), (389617, .06, 1.4)],
 'ogroRuge': [(202072, 0, 2.34), (410343, 1.38, 4.7)],
 'ursoRosna': [(341178, .14, 2.06), (341178, 2.34, 3.84), (341178, 7.0, 8.34), (341178, 8.5, 9.96)],
 'ursoRuge': [(223978, .06, 1.96), (223978, 7.1, 8.88), (223978, 10.46, 12.24), (223978, 13.8, 15.24)],
 'javaliGrita': [(352698, 1.54, 3.24), (233177, .12, 1.04), (352698, .02, 1.24)],
 'javaliGrunhe': [(233169, 0, .78), (352698, 4.76, 5.92)],
 'caoRosna': [(434049, 5.56, 6.84), (434049, 12.64, 13.84), (434049, 11.16, 12.14), (434049, 7.84, 8.34)],
 'caoBravo': [(332173, .34, 1.5), (332173, 4.22, 4.92), (332173, 7.52, 8.7), (332173, 12.14, 12.88), (332176, .08, .92)],
 'caoUivo': [(382736, .08, 2.12)],
 'maeChora': [(359154, 1.18, 2.06), (359154, 8.42, 9.8), (31676, 1.04, 2.46), (31676, 5.4, 6.6), (31676, 8.4, 9.98), (31676, 11.58, 12.96)],
 'maeLamento': [(146964, .2, 4.9)],
 'mortoSopro': [(333623, .56, 1.76), (333623, 2.04, 4.1), (333623, 5.5, 6.7), (426229, .2, 2.68), (426229, 3.06, 5.58), (426229, 7.02, 9.6), (396048, .3, 2.36)],
 'mortoEngasga': [(157835, .82, 2.76), (157835, 3.16, 4.54), (157835, 10.08, 11.5)],
 'fantSuspiro': [(363646, .16, .8)],
 'fantMurmura': [(429331, .12, 4.9), (144904, .6, 5.4)],
 'homemDor': [(131709, .26, 1.0), (131709, 3.44, 3.9), (131709, 7.04, 7.9)],
 'homemMorre': [(396799, 0, 1.92), (345450, .02, 1.54), (249791, .36, 1.64), (178313, .96, 2.9), (243380, .28, 2.0), (243376, .3, 2.38)],
 'cavaloRelincha': [(385947, 5.0, 7.08)],
 'cavaloBufa': [(400702, 6.14, 6.76), (400702, 17.7, 18.28)],
 'cavaloFolego': [(275388, .16, 3.94)],
 'presoGuincha': [(340940, .34, 3.14)],
 'presoSopro': [(276577, .08, 4.9)],
}
# pancada: a frente entra em 2 ms, senão o golpe perde o peso
P = {
 'quedaCorpo': [(346692, .42, 1.25), (346693, .74, 1.6), (346694, .42, 1.25), (346695, .57, 1.3), (187136, .33, 1.0)],
 'corteCarne': [(35213, 0, .46)],
 'quebraOsso': [(234235, 1.1, 1.6), (234235, 2.7, 3.2), (234235, 3.55, 4.1), (257926, .2, .7), (144159, .1, .75)],
 'armaMadeira': [(349263, .24, .85), (349265, .32, 1.05), (349267, .46, .88), (349267, .89, 1.4), (164587, 0, 1.1), (320733, 4.44, 5.0), (320733, 6.68, 7.25), (320733, 9.17, 9.75), (320733, 10.43, 10.85), (320733, 17.72, 18.4)],
 'galhoParte': [(144945, .31, 1.1), (378292, .68, 1.5), (378292, 2.13, 2.95)],
 'armaPedra': [(389692, 1.47, 1.7), (389692, 2.54, 2.75), (389692, 2.9, 3.08), (389692, 4.74, 4.92), (389692, 5.4, 5.6), (389692, 5.93, 6.2)],
 'pedra': [(369981, .44, 1.2), (369981, 4.55, 5.15), (369981, 9.49, 10.1), (369981, 16.0, 16.6), (369981, 21.7, 22.3)],
 'armaMetal': [(326782, 0, 1.1), (326795, 0, .95), (326800, 0, .9), (326838, 0, 1.0), (326848, 0, .85), (96134, 0, .3)],
 'armaMetalGrave': [(96137, 0, .6), (96138, 0, .4)],
 'sacaLamina': [(245204, .15, .75), (245204, 1.1, 1.75), (245204, 2.5, 3.35), (245204, 5.75, 6.75), (394338, 0, 1.2)],
 'golpeAr': [(352719, .02, .5), (427823, .08, .6)] + [(181263, x, x+.36) for x in (.08, .92, 1.94, 2.98, 4.05, 5.22, 6.37, 7.59)],
 'golpeArPeso': [(421094, .74, 1.35)],
 'folegoPorco': [(233111, .25, 1.1), (233111, 3.2, 3.75), (233111, 6.62, 7.15), (233114, 0, .66), (233115, 0, .57), (233116, 0, .42), (233117, 0, 1.07), (233118, 0, .9), (233119, 0, .48)],
 'bufoPorco': [(233147, .26, .68), (233148, .05, .68), (233156, 0, .49), (233157, .2, .7), (233158, .05, .5)],
 'folegoVaca': [(233137, .15, .95), (233137, 1.02, 1.55), (233137, 1.95, 2.6), (233137, 2.65, 3.4), (233137, 4.45, 5.0)],
 'gemidoVaca': [(233141, .1, 1.3), (233146, .3, 1.95)],
 'papel': [(398897, .08, 1.3), (398898, .08, 1.5)],
 'pagina': [(112579, 2.02, 2.6), (112579, 3.48, 4.0), (112579, 5.1, 5.7), (112579, 7.1, 7.65), (112579, 8.6, 9.1)],
 'gaveta': [(165110, 2.35, 4.12)],
 'moeda': [(349274, .05, .6), (349275, .17, .75), (349276, .15, .6), (349279, .05, .7)],
 # leito: a gravação quase inteira, para costurar trechos
 'ventoNeve': [(45642, .05, 11.1)], 'nevasca': [(352421, .4, 17.6)], 'chuvaGelo': [(413854, .05, 14.3)], 'ventoFresta': [(182904, .05, 7.2)], 'ventoLargo': [(29530, .5, 12.6)],
}
LEITOS = ('ventoNeve', 'nevasca', 'chuvaGelo', 'ventoFresta', 'ventoLargo')
F.update(P)
A = {}
def le(i):
    if i not in A:
        w = wave.open(f'{V}/{i}.wav'); assert w.getframerate() == SR and w.getsampwidth() == 2; A[i] = array.array('h', w.readframes(w.getnframes()))[::w.getnchannels()]
    return A[i]
rms = lambda a: math.sqrt(sum(x*x for x in a)/max(1, len(a)))
for fam, L in F.items():
    if SO and fam not in SO: continue
    for i, c in enumerate(L, 1):
        a = le(c[0]); passo = len(c) == 2
        if passo:
            p = int(c[1]*SR); q = 220; m = rms(a[max(0, p-441):p+441]); s = p
            while s > q and p-s < .16*SR and rms(a[s-q:s]) > .22*m: s -= q
            b = a[max(0, s-q):p+int((.13 if fam == 'passoPoca' else .2 if fam.startswith('corre') or fam == 'carga' else .3)*SR)]; e, f = 200, int((.06 if fam == 'passoPoca' else .11)*SR)
        else: b = a[int(c[1]*SR):int(c[2]*SR)]; e, f = (int(.002*SR), int((c[2]-c[1])*.45*SR)) if fam in P and fam not in LEITOS else (int(.03*SR), int(.13*SR))
        media = sum(b)/len(b); h = 0.; r = []; ant = 0
        ro = .97 if fam == 'golpeAr' else .98 if fam in ('nevasca', 'chuvaGelo', 'ventoFresta') else .991   # ronco de microfone: 210, 140 ou 60 Hz
        for x in b: h = ro*(h+x-ant); ant = x; r.append(h)   # tira o ronco abaixo de 60 Hz
        e = min(e, len(r)//4); f = min(f, len(r)//2)
        for j in range(e): r[j] *= j/e
        for j in range(f): r[-1-j] *= .5-.5*math.cos(math.pi*j/f)
        n = SR//10; mx = max(rms(r[j:j+n]) for j in range(0, max(1, len(r)-n), n//4)); g = min(10**((-19 if fam.startswith('resp') else -16)/20)*32768/mx, .85*32768/max(map(abs, r)))
        o = array.array('h', (int(x*g) for x in r)).tobytes(); k = f'{fam}{i}'; w = f'{T}/{k}.wav'
        open(w, 'wb').write(b'RIFF' + struct.pack('<I', 36+len(o)) + b'WAVEfmt ' + struct.pack('<IHHIIHH', 16, 1, 1, SR, SR*2, 2, 16) + b'data' + struct.pack('<I', len(o)) + o)
        subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '80000' if fam in LEITOS or fam.startswith('armaM') else '64000', w, f'assets/sons/{k}.m4a'], check=True)
        print(k, round(len(r)/SR, 2), f'{20*math.log10(g):+.0f}dB', end=' | ')
