"""Gera index.html e mac/app/index.html (arquivo único) a partir de
game-source.html + src/telas + src/v8/*.js + assets/ + three.module.js."""
import base64, glob, json, re

html = open('game-source.html', encoding='utf8').read()
three = open('three.module.js', encoding='utf8').read()
three = re.sub(r'\nexport \{[^}]*\};?\s*$', '\n', three)

tex = {}
for p in sorted(glob.glob('assets/textures/*.jpg')):
    name = p.split('/')[-1][:-4]
    tex[name] = 'data:image/jpeg;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
snd = {}
for p in sorted(glob.glob('assets/sons/*.m4a')):
    snd[p.split('/')[-1][:-4]] = base64.b64encode(open(p, 'rb').read()).decode()
gente = base64.b64encode(open('assets/gente.bin', 'rb').read()).decode()
objetos = base64.b64encode(open('assets/objetos.bin', 'rb').read()).decode()
ukh = base64.b64encode(open('assets/ukhumar.bin', 'rb').read()).decode()
ilha = {p.split('/')[-1][:-4]: 'data:image/jpeg;base64,' + base64.b64encode(open(p, 'rb').read()).decode() for p in sorted(glob.glob('assets/ilha/*.jpg'))}
ilham = base64.b64encode(open('assets/ilha.bin', 'rb').read()).decode()
v8 = 'const ILHA_MAPA="' + base64.b64encode(open('assets/ilha/mapa.bin','rb').read()).decode() + '";\n' + 'const ILHA_TEX=' + json.dumps(ilha) + ',ILHA_MOD="' + ilham + '";\n'
v8 += 'const V8_GENTE="' + gente + '";\nconst V8_OBJETOS="' + objetos + '";\nconst V8_UKH="' + ukh + '";\nconst V8_TEX=' + json.dumps(tex) + ';\nObject.assign(window.__V6_AUDIO=window.__V6_AUDIO||{},' + json.dumps(snd) + ');\n'

jpg = lambda p: 'data:image/jpeg;base64,' + base64.b64encode(open(p, 'rb').read()).decode()
v8 += 'const V8_TELAS=' + json.dumps({**json.load(open('assets/telas/textos.json', encoding='utf8')),
    'chama': [jpg(p) for p in sorted(glob.glob('assets/telas/chama*.jpg'))],
    'fotos': {p.split('/')[-1][:-4]: jpg(p) for p in sorted(glob.glob('assets/telas/lugares/*.jpg'))}}, ensure_ascii=False) + ';\n'

# O jogo entra em pedaços: um <script type="text/plain"> por módulo, montados em ordem por src/telas/carga.html,
# que pinta a tela entre um e outro. Por isso, nada no nível de fora de um módulo pode depender de um módulo seguinte.
m = re.search(r'<script type="module">(.*?)</script>', html, re.S)
partes = [('base', m.group(1).replace("import * as THREE from 'three';", ''))]
partes += [(p.split('/')[-1][:-3], open(p, encoding='utf8').read()) for p in sorted(glob.glob('src/v8/*.js'))]
names = sorted(set(re.findall(r'THREE\.([A-Za-z0-9_]+)', '\n'.join(t for _, t in partes))))
pedaco = lambda n, t: '<script type="text/plain" data-p="' + n + '">' + t.replace('THREE.', 'T3.') + '</script>\n'
peso = open('src/telas/tempos.json', encoding='utf8').read().strip()
ukn = {p.split('/')[-1][:-4]: ('data:image/jpeg;base64,' if p.endswith('.jpg') else '') + base64.b64encode(open(p, 'rb').read()).decode() for p in sorted(glob.glob('assets/ukhumar-nova/*.*'))}
inline = '<script type="text/plain" id="ukn">' + json.dumps(ukn) + '</script>\n<script>\n' + v8 + '</script>\n<script>\n' + three + '\nconst T3={' + ','.join(names) + '};\n</script>\n'
inline += ''.join(pedaco(n, t) for n, t in partes) + '<script>__carga.monta(' + peso + ');</script>'
html = re.sub(r'<script type="importmap">.*?</script>\s*', '', html, flags=re.S)
m = re.search(r'<script type="module">.*?</script>', html, re.S)
html = html[:m.start()] + inline + html[m.end():]
carga = re.sub(r'\{\{(\w+)\}\}', lambda k: jpg('assets/telas/' + k.group(1) + '.jpg'), open('src/telas/carga.html', encoding='utf8').read())
html = html.replace('<body>', '<body>\n' + carga, 1)
for out in ('index.html', 'mac/app/index.html'):
    open(out, 'w', encoding='utf8').write(html)
print('index.html + mac/app/index.html:', len(html) // 1024, 'KB')
