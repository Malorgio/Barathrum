"""Corta as vozes de esforço e dor (OpenGameArt, qubodup, CC0) para assets/sons/. Uso: python3 -I ferramentas/som/voz.py PASTA_FLAC PASTA_TEMP
A divisão foi feita por medida (altura, duração, quanto é sopro), não de ouvido. 05, 07 e 15 ficaram de fora: agudas ou longas demais para um corpo contido."""
import array, os, struct, subprocess, sys
V, T = sys.argv[1], sys.argv[2]; SR = 44100; os.makedirs(T, exist_ok=True)
for fam, L in {'vozLeve': (2, 12, 11), 'vozPesado': (1, 3, 6, 14), 'vozDor': (8, 13), 'vozDorForte': (4, 9), 'vozQueda': (10,)}.items():
    for i, n in enumerate(L, 1):
        k = fam + str(i); r = f'{T}/{k}.r.wav'; subprocess.run(['afconvert', '-f', 'WAVE', '-d', 'LEI16@44100', '-c', '1', '--mix', f'{V}/slightscream-{n:02d}.flac', r], check=True)
        b = open(r, 'rb').read(); p = b.index(b'data'); a = array.array('h', b[p+8:p+8+struct.unpack('<I', b[p+4:p+8])[0]//2*2]); m = max(map(abs, a)); c = max(0, next(j for j, v in enumerate(a) if abs(v) > m*.03) - 220); a = a[c:]
        for j in range(220): a[j] = a[j]*j//220
        f = min(2600, len(a)//5)
        for j in range(f): a[-1-j] = a[-1-j]*j//f
        a = array.array('h', (int(v*.85) for v in a)); q = a.tobytes(); w = f'{T}/{k}.wav'
        open(w, 'wb').write(b'RIFF' + struct.pack('<I', 36+len(q)) + b'WAVEfmt ' + struct.pack('<IHHIIHH', 16, 1, 1, SR, SR*2, 2, 16) + b'data' + struct.pack('<I', len(q)) + q)
        subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '80000', w, f'assets/sons/{k}.m4a'], check=True); print(k, round(len(a)/SR, 2))
