#!/usr/bin/env python3
"""Leva Aldermere nova para o jogo. Gera src/v8/89zh-aldermere.js e assets/aldermere-nova/ (fora do git: sai do assado e das fotos da prévia).
Antes, se a prévia mudou: python3 ferramentas/servidor.py 8791 e abrir /previas/vila-nevoeiro/cidade/assar.html. Depois: python3 build.py."""
import glob, json, os, shutil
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
m = t(m, 'molha:1.15', 'molha:.3')  # no jogo o topo da pedra ficava preto e só a quina aparecia
o = le('ferramentas/aldermere-obra.js')
o = t(o, '/*VESTE*/', rec(v, 2)); o = t(o, '/*MATERIAIS*/', rec(m, 4)); o = t(o, 'THR=T3,', '')
open('src/v8/89zh-aldermere.js', 'w', encoding='utf8').write(o)
A = 'assets/aldermere-nova/'; os.makedirs(A, exist_ok=True); [shutil.copy('ferramentas/assados/aldermere' + a + '.bin', A + b + '.bin') for a, b in (('', 'obra'), ('-grade', 'grade'), ('-chao', 'chao'))]
for p in glob.glob('previas/vila-nevoeiro/rua/tex/*.jpg'): shutil.copy(p, A)
J = json.load(open('ferramentas/assados/aldermere.json'))
C = json.dumps(J['casas'] + J['fechadas'], separators=(',', ':'), ensure_ascii=False)
open('src/v8/15c-aldermere-casas.js', 'w', encoding='utf8').write('''/* ---------- V8.15c — AS CASAS DE ALDERMERE NO LUGAR NOVO ---------- GERADO por ferramentas/aldermere.py
   Vale sempre, menos com ?aldermere=antiga. Interior, morador e porta nascem da posição da casa: mudando aqui, cedo, tudo vai junto.
   [nome, x e z de antes, x, z, giro, largura, fundo, piso] */
if(!/[?&]aldermere=(antiga|rio)/.test(location.search)){
  for(const[n,ax,az,x,z,ry,w,d,y]of ''' + C + '''){const c=CASAS.find(q=>abs2(q.x-ax)&&abs2(q.z-az));function abs2(v){return Math.abs(v)<.01;}if(!c){console.warn('Aldermere: casa sem par',n);continue;}
    const v=CASAS_NOVAS.find(q=>q[1]===c.x&&q[2]===c.z);if(v){v[1]=x;v[2]=z;v[3]=ry;v[4]=w;v[5]=d;}Object.assign(c,{x,z,ry,w,d,h:Math.min(c.h,2.85),FLn:y,movida:[ax,az]});}
  /* cerca, árvore e pedra da vila antiga não seguram o passo nem aparecem na nova */
  const dentro=(x,z)=>Math.hypot(x,z)<61||Math.abs(x)<24&&z<-31&&z>-107;for(let i=CERCAS.length-1;i>=0;i--)if(dentro(CERCAS[i][0],CERCAS[i][1]))CERCAS.splice(i,1);
  for(let i=obstacles.length-1;i>=0;i--)if(dentro(obstacles[i].x,obstacles[i].z))obstacles.splice(i,1);if(tree.list)tree.list=tree.list.filter(t=>!dentro(t[0],t[1]));
}
''')
open('src/v8/88b1-aldermere-piso.js', 'w', encoding='utf8').write('''/* GERADO por ferramentas/aldermere.py: o piso das casas mudadas é o da cidade nova, não o da encosta antiga. */
for(const c of CASAS)if(c.FLn!==undefined)c.FL=c.FLn;
''')
print('89zh', len(o) // 1024, 'KB')
