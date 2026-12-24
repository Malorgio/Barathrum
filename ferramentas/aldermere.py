#!/usr/bin/env python3
"""Leva Aldermere nova para o jogo. Gera src/v8/89zh-aldermere.js e assets/aldermere-nova/ (fora do git: sai do assado e das fotos da prévia).
Antes, se a prévia mudou: python3 ferramentas/servidor.py 8791 e abrir /previas/vila-nevoeiro/cidade/assar.html. Depois: python3 build.py."""
import glob, os, shutil
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
le = lambda p: open(p, encoding='utf8').read()
def t(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:80]); return s.replace(a, b)
rec = lambda s, n: '\n'.join(' ' * n + l if l else l for l in s.strip().split('\n'))
f = le('previas/vila-nevoeiro/rua/foto.js')
v = f[f.index('const RUI=`'):f.index('const carrega=')]
v = t(v, 'export const veste', 'const veste')
v = t(v, 'attribute vec4 aE;', 'attribute vec4 aA;attribute vec2 aL;'); v = t(v, 'vE=aE;', 'vE=aA;vColor=vec3(aA.w,aL);'); v = t(v, "const chave='f'", "const chave='ald'")
m = f[f.index('  const mat=(t,c,o'):f.index("  for(const k of['pano'")] + f[f.index('  M.ferro=veste'):f.index('  return M;')]
o = le('ferramentas/aldermere-obra.js')
o = t(o, '/*VESTE*/', rec(v, 2)); o = t(o, '/*MATERIAIS*/', rec(m, 4)); o = t(o, 'THR=T3,', '')
open('src/v8/89zh-aldermere.js', 'w', encoding='utf8').write(o)
A = 'assets/aldermere-nova/'; os.makedirs(A, exist_ok=True); [shutil.copy('ferramentas/assados/aldermere' + a + '.bin', A + b + '.bin') for a, b in (('', 'obra'), ('-grade', 'grade'), ('-chao', 'chao'))]
for p in glob.glob('previas/vila-nevoeiro/rua/tex/*.jpg'): shutil.copy(p, A)
print('89zh', len(o) // 1024, 'KB')
