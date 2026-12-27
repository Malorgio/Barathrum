"""Grava src/v8/16zi-teropolitata-planta.js a partir da planta cotada (previas/cidades-novas/plantas.json) e da estrada traçada.
Uso: python3 ferramentas/teropolitata.py. Mudou a planta, rode de novo; não editar o arquivo gravado."""
import json, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
c = json.load(open('previas/cidades-novas/plantas.json'))['teropolitata']; e = next(x for x in json.load(open('previas/cidades-novas/estradas.json')) if x['nome'] == 'Teropolitata')
P = dict(O=c['O'], limite=c['limite'], ruas=[[n, l, p] for n, l, p in c['ruas']], praca=c['pracas'][0][1], portas=c['portas'],
         marcos=[[m['n'], m['x'], m['z'], m['w'], m['d'], m['h'], m['r']] for m in c['marcos']], casas=[[k['x'], k['z'], k['w'], k['d'], k['h'], k['r']] for k in c['casas']],
         via=[[round(p[0]-c['O'][0], 1), round(p[1]-c['O'][1], 1)] for p in e['p']])
open('src/v8/16zi-teropolitata-planta.js', 'w', encoding='utf8').write('/* ---------- V8.16zi — TEROPOLITATA: A PLANTA ----------\n   GERADO por ferramentas/teropolitata.py a partir de previas/cidades-novas. Não editar aqui. */\nV8.teropolitata={P:' + json.dumps(P, ensure_ascii=False, separators=(',', ':')) + '};\n')
print(len(P['casas']), 'casas,', len(P['marcos']), 'marcos, via', P['via'][0], P['via'][-1])
