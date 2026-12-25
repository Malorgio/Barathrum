"""Grava assets/lagoa-nova/obra.bin a partir da saída JSON de pecas.js: python3 ferramentas/lagoa/pecas.py saida.json"""
import base64, json, os, struct, sys
d = json.load(open(sys.argv[1], encoding='utf8')); h = json.dumps(d['h'], separators=(',', ':')).encode(); z = base64.b64decode(d['b'])
os.makedirs('assets/lagoa-nova', exist_ok=True); open('assets/lagoa-nova/obra.bin', 'wb').write(struct.pack('<I', len(h)) + h + z)
for p in d['h']['pecas']: print(p['nome'], p['tex'], p['nv'], p['ni'] // 3)
print('obstaculos', len(d['h']['sol']), 'KB', len(z) // 1024, d['h']['fogo'], d['h']['pia'])
