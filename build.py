"""Gera index.html e mac/app/index.html (arquivo único) a partir de
game-source.html + src/v8/*.js + assets/textures + assets/ilha + three.module.js."""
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
v8 = 'const ILHA_TEX=' + json.dumps(ilha) + ',ILHA_MOD="' + ilham + '";\n'
v8 += 'const V8_GENTE="' + gente + '";\nconst V8_OBJETOS="' + objetos + '";\nconst V8_UKH="' + ukh + '";\nconst V8_TEX=' + json.dumps(tex) + ';\nObject.assign(window.__V6_AUDIO=window.__V6_AUDIO||{},' + json.dumps(snd) + ');\n'
v8 += '\n'.join(open(p, encoding='utf8').read() for p in sorted(glob.glob('src/v8/*.js')))

m = re.search(r'<script type="module">(.*?)</script>', html, re.S)
game = m.group(1).replace("import * as THREE from 'three';", '') + '\n' + v8
names = sorted(set(re.findall(r'THREE\.([A-Za-z0-9_]+)', game)))
game = game.replace('THREE.', 'T3.')
inline = '<script>\n' + three + '\nconst T3={' + ','.join(names) + '};\n' + game + '\n</script>'
html = re.sub(r'<script type="importmap">.*?</script>\s*', '', html, flags=re.S)
m = re.search(r'<script type="module">.*?</script>', html, re.S)
html = html[:m.start()] + inline + html[m.end():]
for out in ('index.html', 'mac/app/index.html'):
    open(out, 'w', encoding='utf8').write(html)
print('index.html + mac/app/index.html:', len(html) // 1024, 'KB')
