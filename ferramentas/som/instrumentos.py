"""Corta e converte os instrumentos da VCSL (CC0) para assets/instrumentos/. Uso: python3 -I ferramentas/som/instrumentos.py PASTA_VCSL PASTA_TEMP
PASTA_VCSL tem as subpastas Didgeridoo, FrameDrum, LongBow, Sustain (flauta tenor), ShakerLarge e ShakerSmall. O ganho é aplicado sobre 32 bits, antes de reduzir."""
import array, audioop, os, struct, subprocess, sys
V, T = sys.argv[1], sys.argv[2]; SR = 44100; OUT = 'assets/instrumentos/'; os.makedirs(OUT, exist_ok=True); os.makedirs(T, exist_ok=True)
# destino: (arquivo, pico desejado, segundos no máximo, saída suave)
L = {}
for i, n in enumerate(['Sus2', 'Sus8', 'Phrase3', 'Phrase1', 'Phrase5'], 1): L[f'didge{i}'] = (f'Didgeridoo/Didgeridoo1_{n}_Main', .7, 16, .6)
for n, r in [('As3', 2), ('C4', 1), ('D4', 1), ('E4', 2), ('Fs4', 1), ('Gs4', 1)]: L['arcada' + n] = (f'LongBow/BowedPsaltery_{n.replace("s", "#")}_Main_LongBow_rr{r}', .7, 9, .5)
for n in ['C3', 'D3', 'E3', 'Fs3', 'Gs3', 'C4']: L['flauta' + n] = (f'Sustain/TenRecorder_Sus_{n.replace("s", "#")}_rr1_Main', .6, 8, .6)
for i, n in enumerate(['L_Hit_v3_rr1', 'L_Hit_v3_rr2', 'L_HitMuted_v3_rr1', 'L_HitMuted_v3_rr2', 'S_Hit_v3_rr1', 'S_Hit_v3_rr2'], 1): L[f'pele{i}'] = (f'FrameDrum/HDrum{n}_Sum', .8, 3.6, .3)
for i, n in enumerate(['ShakerLarge/LShaker_Hit_rr1_Mid', 'ShakerLarge/LShaker_Hit_rr2_Mid', 'ShakerLarge/LShaker_Shake1D_rr2_Mid', 'ShakerLarge/LShaker_Shake1U_rr1_Mid', 'ShakerSmall/Mid_Shaker_Roll_Fast_rr2'], 1): L[f'semente{i}'] = (n, .6, 4.5, .15)
tot = 0
for k, (f, pico, mx, sai) in L.items():
    r = f'{T}/{k}.raw.wav'; subprocess.run(['afconvert', '-f', 'WAVE', '-d', 'LEI32@44100', '-c', '1', '--mix', f'{V}/{f}.wav', r], check=True)
    b = open(r, 'rb').read(); i = b.index(b'data'); n = struct.unpack('<I', b[i+4:i+8])[0]; d = b[i+8:i+8+n//4*4]
    d = d[:int(mx * SR) * 4]; g = pico * 2**31 / audioop.max(d, 4); a = array.array('h', audioop.lin2lin(audioop.mul(d, 4, g), 4, 2)); m = int(sai * SR); e = len(a)
    for j in range(m): a[e-1-j] = int(a[e-1-j] * (j / m) ** 1.5)
    for j in range(min(220, e)): a[j] = a[j] * j // 220
    w = f'{T}/{k}.wav'; q = a.tobytes(); open(w, 'wb').write(b'RIFF' + struct.pack('<I', 36+len(q)) + b'WAVEfmt ' + struct.pack('<IHHIIHH', 16, 1, 1, SR, SR*2, 2, 16) + b'data' + struct.pack('<I', len(q)) + q)
    subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '64000', w, OUT + k + '.m4a'], check=True); s = os.path.getsize(OUT + k + '.m4a'); tot += s; print(k, round(e/SR, 1), 's ganho', round(20*__import__('math').log10(g), 1), 'dB')
print(len(L), 'arquivos', tot // 1024, 'KB')
