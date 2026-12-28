"""Escreve src/v8/59-som-medidas.js: volume percebido, maior décimo de segundo e pico de cada gravação, para o jogo igualar tudo sem adivinhar.
Uso: python3 -I ferramentas/som/ganhos.py medidas.json [outra.json ...]   (as medidas vêm de ferramentas/som/mede.js)"""
import json, sys
m = {}
for a in sys.argv[1:]: m.update(json.load(open(a)))
q = {k: [v['lufs'], v['max100'], v['pico'], v['dur']] for k, v in sorted(m.items()) if 'lufs' in v}
open('src/v8/59-som-medidas.js', 'w', encoding='utf-8').write(
 "/* gerado por ferramentas/som/ganhos.py: gravação → [volume percebido LUFS, maior décimo de segundo, pico, segundos]. Gravação nova: medir e gerar de novo. */\nV8.medSom=" + json.dumps(q, separators=(',', ':')) + ";\n")
print(len(q), 'gravações')
