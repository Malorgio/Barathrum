"""Corta e converte as gravações de Ferrugal (Freesound, CC0) para assets/sons/ e credita em creditos.json.
Uso: python3 -I ferramentas/ferrugal-sons.py PASTA   (PASTA tem os WAV mono de 44,1 kHz, <id do Freesound>.wav)"""
import wave, array, math, sys, subprocess, os, json, tempfile
D = sys.argv[1]; SR = 44100; OUT = 'assets/sons/'
# nome: (gravação, início, duração, entrada, saída, laço)
C = {
 'rodaPerto1': (566463, 6, 10, .02, .02, 1), 'rodaLonge1': (724850, 20, 10, .02, .02, 1), 'gotaMina1': (627789, 14, 13, .02, .02, 1), 'vozesCantina1': (539811, 14, 15, .02, .02, 1),
 'bigorna1': (669696, 2.71, 2.05, .005, .12, 0), 'bigorna2': (669696, 6.07, 2.15, .005, .12, 0), 'bigorna3': (669696, 7.73, 1.65, .005, .12, 0),
 'marteloAgua1': (675468, .31, 1.1, .005, .4, 0), 'marteloAgua2': (675468, 6.21, 1.5, .005, .4, 0),
 'fole1': (567083, 1.25, 1.0, .12, .25, 0), 'fole2': (567083, 3.45, .95, .12, .25, 0), 'fole3': (567083, 8.75, 1.0, .12, .25, 0),
 'vagonete1': (351382, 1, 5.5, .9, 1.2, 0), 'vagonete2': (351382, 9.5, 5.5, .9, 1.2, 0),
 'paCarvao1': (395876, 17.3, 1.6, .02, .3, 0), 'paCarvao2': (395876, 20.1, 1.5, .02, .3, 0), 'paCarvao3': (395876, 11.14, 1.3, .01, .3, 0),
 'picareta1': (457585, .26, 4.8, .01, .5, 0), 'picareta2': (457585, 12.1, 5.2, .01, .5, 0),
 'amolar1': (423443, .7, 2.7, .1, .3, 0), 'amolar2': (423443, 3.85, 2.8, .1, .3, 0),
 'fornalha1': ('fogo1', 4, 11, .02, .02, 1),
 'sinoTurno1': (147913, 13.63, 8.5, .004, 5, 0), 'sineta1': (767307, .48, 1.9, .004, .8, 0)}
INFO = {724850: ('water wheel mill in the forest 3', 'rozhkovkirill'), 566463: ('Water Wheel.mp3', 'blackatomproductions'), 669696: ('repetitive anvil hammering.wav', 'vestibule-door'),
 675468: ('S24-22 Blacksmith hitting anvil with hammer; two versions.wav', 'craigsmith'), 567083: ('20180327_Bellows.wav', 'cabled_mess'), 351382: ('minecart.wav', 'wmquincy101'),
 395876: ('Shoveling coal.wav', 'jokallset'), 457585: ('Mining with Pick Axe in a group', 'MiraclesHappen'), 627789: ('underground mine dripping.wav', 'poots'), 539811: ('Tavern_Greece_indoor.wav', 'denkmal'),
 423443: ('Sound of someone sharping his metal knife on a grindstone', 'florianreichelt'), 147913: ('Large bell ringing', 'flarn2006'), 767307: ('BELLHand_Ringing Small Hand Bell_HvD_OwSFX', 'Hano_van_Dalen')}
# o fogo já estava no projeto (Lago da Revelação, CC0): PASTA/fogo1.wav vem de previas/lago-da-revelacao/sons/fogo1.m4a
FOGO = {'id': 681366, 'titulo': 'Campfire (Position 1)', 'autor': 'SKrafft', 'url': 'https://freesound.org/people/SKrafft/sounds/681366/', 'lic': 'publicdomain/zero'}
src = {}; tot = 0; cj = json.load(open(OUT + 'creditos.json', encoding='utf-8'))
for nome, (i, t0, d, fi, fo, laco) in C.items():
    if i not in src:
        r = wave.open(f'{D}/{i}.wav'); assert r.getframerate() == SR and r.getnchannels() == 1; src[i] = array.array('h', r.readframes(r.getnframes()))
    a = src[i][int(t0 * SR):int((t0 + d) * SR)]; n = len(a); assert n > .98 * d * SR, nome
    m = sum(a) / n; x = [v - m for v in a]; pico = max(map(abs, x)); rms = math.sqrt(sum(v * v for v in x[::5]) / len(x[::5]))
    g = min(.92 * 32767 / pico, .11 * 32767 / rms) if laco else .86 * 32767 / pico
    a1, b1 = int(fi * SR), int(fo * SR)
    y = array.array('h', (int(v * g * min(1, k / a1, (n - 1 - k) / b1)) for k, v in enumerate(x)))
    with tempfile.NamedTemporaryFile(suffix='.wav') as f:
        w = wave.open(f.name, 'w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.tobytes()); w.close()
        subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '64000', f.name, OUT + nome + '.m4a'], check=True)
    e = [max(abs(v) for v in y[k * n // 24:(k + 1) * n // 24:3]) for k in range(24)]; M = max(e); tot += os.path.getsize(OUT + nome + '.m4a')
    print(f'{nome:15}{d:5.1f}s ganho {g:5.1f} |' + ''.join(' .:-=+*#%@'[int(v / M * 9)] for v in e) + '|')
    if i not in INFO: cj[nome] = {**FOGO, 'corte': [t0, d]}; continue
    t, autor = INFO[i]; cj[nome] = {'id': i, 'titulo': t, 'autor': autor, 'url': f'https://freesound.org/people/{autor}/sounds/{i}/', 'lic': 'publicdomain/zero', 'corte': [t0, d]}
json.dump(cj, open(OUT + 'creditos.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); print(tot // 1024, 'KB')
