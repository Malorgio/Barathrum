#!/usr/bin/env python3
"""Leva a planta de Aldermere do rio (previas/aldermere-rio-e-ilha/planta.js) para o jogo: gera src/v8/16zf-aldermere-planta.js.
A planta manda; o relevo vem de ferramentas/aldermere-rio-relevo.js; a cidade em pé é src/v8/89zh3-aldermere-cidade.js. Depois: python3 build.py."""
import os, re
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
le = lambda p: open(p, encoding='utf8').read()
p = le('previas/aldermere-rio-e-ilha/planta.js')
nomes = re.findall(r'^export const (\w+)', p, re.M)
p = re.sub(r'^export const', 'const', p, flags=re.M)
o = '/* GERADO por ferramentas/aldermere-rio.py a partir da planta cotada e de aldermere-rio-relevo.js. Não editar à mão. */\nif(V8.ALDRIO=/[?&]aldermere=rio/.test(location.search)){\nconst PL=(()=>{\n' + p + '\nreturn{' + ','.join(nomes) + '};})();V8.planta=PL;\n' + le('ferramentas/aldermere-rio-relevo.js') + '\n}\n'
open('src/v8/16zf-aldermere-planta.js', 'w', encoding='utf8').write(o)
print('16zf', len(o) // 1024, 'KB', len(nomes), 'nomes')
