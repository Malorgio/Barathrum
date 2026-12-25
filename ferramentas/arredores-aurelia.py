#!/usr/bin/env python3
"""Assa a vinha de Aurelia: python3 ferramentas/arredores-aurelia.py && python3 build.py
Roda ferramentas/arredores-aurelia/assar.js no jsc do sistema, sobre a planta do jogo (src/v8/16s-aurelia-arredores.js)
e o relevo gravado dele, e grava assets/aurelia-arredores/obra.bin. Se o chão em volta do portão mudar, grave relevo.bin de novo."""
import base64, gzip, json, os, struct, subprocess
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
J = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
r = subprocess.run([J, '-m', 'ferramentas/arredores-aurelia/assar.js'], capture_output=True, text=True)
sai = r.stdout.split('\n')
print('\n'.join(l[2:] for l in sai if l.startswith('# ')))
d = next((l for l in sai if l.startswith('@')), None)
if not d: raise SystemExit(r.stdout[-1500:] + r.stderr[-3000:])
D = json.loads(d[1:]); z = gzip.compress(base64.b64decode(D['geo']), 9, mtime=0); D['H']['gz'] = len(z)
c = json.dumps(D['H'], separators=(',', ':'), ensure_ascii=False).encode()
os.makedirs('assets/aurelia-arredores', exist_ok=True)
open('assets/aurelia-arredores/obra.bin', 'wb').write(struct.pack('<I', len(c)) + c + z)
print('cabeçalho', len(c) >> 10, 'KB, malha', len(z) >> 10, 'KB')
