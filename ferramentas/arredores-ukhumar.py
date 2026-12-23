#!/usr/bin/env python3
"""Assa os arredores de Ukhumar para o jogo: python3 ferramentas/arredores-ukhumar.py
Roda ferramentas/arredores-ukhumar/assar.js no jsc do sistema (sem tela e sem servidor), sobre a planta do próprio jogo
(src/v8/16m-ukhumar-arredores.js) e o relevo gravado dele (relevo.bin), e grava assets/ukhumar-arredores/obra.bin.
Se o relevo da ilha mudar em volta de Ukhumar, relevo.bin tem de ser gravado de novo (ver LEIA.md da pasta)."""
import base64, gzip, json, os, struct, subprocess
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
J = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
r = subprocess.run([J, '-m', 'ferramentas/arredores-ukhumar/assar.js'], capture_output=True, text=True)
sai = r.stdout.split('\n')
print('\n'.join(l[2:] for l in sai if l.startswith('# ')))
d = next((l for l in sai if l.startswith('@')), None)
if not d: raise SystemExit(r.stdout[-1500:] + r.stderr[-3000:])
D = json.loads(d[1:]); H = D.pop('H')
def planos(b, w):
    """bytes de mesma ordem juntos: o gzip aperta bem mais"""
    return b''.join(b[i::w] for i in range(w))
corpo = b''; H['T'] = []
for k, w in (('V', 4), ('N', 1), ('U', 4), ('I', 4), ('B', 4), ('C', 4)):
    b = base64.b64decode(D[k]); H['T'].append([k, len(b)]); corpo += planos(b, w)
c = json.dumps(H, separators=(',', ':'), ensure_ascii=False).encode(); z = gzip.compress(corpo, 9, mtime=0)
os.makedirs('assets/ukhumar-arredores', exist_ok=True)
open('assets/ukhumar-arredores/obra.bin', 'wb').write(struct.pack('<I', len(c)) + c + z)
print('formas', len(H['F']), 'cabeçalho', len(c) >> 10, 'KB, corpo', len(corpo) >> 10, 'KB, apertado', len(z) >> 10, 'KB')
print('alturas', H['alt'])
