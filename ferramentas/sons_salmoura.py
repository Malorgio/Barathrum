#!/usr/bin/env python3
"""Corta as quatro gravações CC0 de Salmoura (docs/CREDITOS.md) em assets/sons/*.m4a. Só recorte, nível e entrada/saída suave; nada sintetizado.
Uso: python3 -I ferramentas/sons_salmoura.py PASTA_COM_WAV (afconvert -f WAVE -d LEI16@44100)"""
import array, os, subprocess, sys, tempfile, wave
P = sys.argv[1]; D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'sons')
# nome: (gravação, início, fim, entrada, saída, pico)
C = {'pier1': (260263, 1, 31, 0, 0, .55), 'corda1': (145721, 31.2, 34.6, .12, .5, .7), 'corda2': (145721, 36, 41.6, .2, .8, .7), 'corda3': (145721, 54.5, 57.2, .12, .5, .7), 'corda4': (145721, 58, 63.2, .2, .8, .7),
     'boia1': (675693, 7.3, 11.1, .02, .9, .8), 'boia2': (675693, 19.6, 23.4, .02, .9, .8), 'boia3': (675693, 23.45, 26.9, .02, .9, .8), 'boia4': (675693, 83.5, 86.9, .02, .9, .8),
     'remo1': (438846, 9, 18, .8, 1.5, .6), 'remo2': (438846, 27, 36.5, .8, 1.5, .6)}
for n, (g, a, b, e, s, pico) in C.items():
    w = wave.open('%s/%d.wav' % (P, g)); c = w.getnchannels(); r = w.getframerate(); w.setpos(int(a * r)); q = array.array('h', w.readframes(int((b - a) * r)))
    m = [sum(q[i:i + c]) / c for i in range(0, len(q), c)]; k = pico * 32767 / max(abs(x) for x in m); N = len(m)
    o = array.array('h', (int(x * k * min(1, i / (e * r) if e else 1, (N - i) / (s * r) if s else 1)) for i, x in enumerate(m)))
    with tempfile.NamedTemporaryFile(suffix='.wav') as t:
        v = wave.open(t.name, 'wb'); v.setnchannels(1); v.setsampwidth(2); v.setframerate(r); v.writeframes(o.tobytes()); v.close()
        subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '80000', t.name, os.path.join(D, n + '.m4a')], check=True)
