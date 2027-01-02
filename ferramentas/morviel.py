#!/usr/bin/env python3
"""Anathelion: junta a planta assada e o relevo num módulo do jogo.
A planta mora em previas/morviel/planta.js; ANATHELION.assa(), numa página com ela aberta, devolve o texto que
fica em ferramentas/assados/morviel-planta.json. Este programa grava src/v8/16zh-morviel-planta.js."""
import json
d = json.load(open('ferramentas/assados/morviel-planta.json', encoding='utf8'))
r = open('previas/morviel/terra.js', encoding='utf8').read() + open('ferramentas/morviel-relevo.js', encoding='utf8').read()
open('src/v8/16zh-morviel-planta.js', 'w', encoding='utf8').write(
    '/* ---------- V8.16zh — ANATHELION: A PLANTA E O RELEVO ----------\n'
    '   GERADO por ferramentas/morviel.py (planta: previas/morviel/planta.js; montanha e água: previas/morviel/terra.js; relevo: ferramentas/morviel-relevo.js): não editar aqui.\n'
    '   Ligada em 28/12/2026 a pedido de Felipe; ?morviel=0 desliga, só para comparar. */\n'
    'if(V8.MORV=!/[?&]morviel=0/.test(location.search)){\nconst PL=' + json.dumps(d, separators=(',', ':'), ensure_ascii=False) + ';\n' + r + '}\n')
print('16zh gravado')
