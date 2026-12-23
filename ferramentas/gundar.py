"""Leva Gundar da prévia para o jogo.
Antes, com python3 previas/chefes/ferramentas/servidor.py no ar, abrir /previas/chefes/assar.html (corpo) e
/previas/chefes/assar-camara.html (câmara e boca da galeria): gravam ferramentas/assados/gundar*. Depois este programa e python3 build.py.
Gera src/v8/88i3-gundar-corpo.js (esqueleto, materiais, movimento) e assets/gundar/. A câmara no jogo e a luta estão em 88i4 e 88i5, à mão."""
import json, os, re, shutil
le = lambda p: open(p, encoding='utf8').read()
def corta(s, a, b):
    i = s.index(a); j = s.index(b, i); return s[:i] + s[j:]
def limpa(s):
    s = re.sub(r'^import .*?;(?:import .*?;)*(?:Object\.assign\(ESC.*?\);)?\s*$', '', s, flags=re.M)
    s = re.sub(r'^export \{.*?\};\s*$', '', s, flags=re.M)
    return re.sub(r'\bexport (?=const|let|class|function|async)', '', s)
rec = lambda s: '\n'.join('    ' + l for l in s.strip().split('\n'))
kit = le('previas/ferrugal/trecho/kit.js')
P = 'previas/chefes/'
c = le(P + 'corpo.js')
c = corta(c, '/* ---- formas ---- */', 'const SOMBRA=')
c = corta(c, '  cesto(m){', '  /* partes já simplificadas'); c = corta(c, '/* pesos do corpo num ponto', '/* base ortonormal')
g = le(P + 'gundar.js')
g = corta(g, '/* ================= CARNE', "export const YB="); g = corta(g, 'export function gundar(TX)', '/* corpo pronto, saído')
g = g.replace('/* ---- materiais ---- */', "const LADOS=[[1,'E'],[-1,'D']];\n/* ---- materiais ---- */", 1)
s = le(P + 'simples.js'); s = s[s.index('const desplana='):]; s = corta(s, 'export async function empacota', 'export async function desempacota')
a = le(P + 'anima.js')
k = le(P + 'camara.js'); agua = k[k.index('/* água parada'):k.index('/* a boca da galeria')]
agua = agua.replace('let agua,alvo,cEsp;', '').replace('cameraPosition', 'uCam').replace('viewMatrix*vec4(position,1.)', 'modelViewMatrix*vec4(position,1.)').replace('uniform float uLi,uT;', 'uniform vec3 uCam;uniform float uLi,uT;').replace('uT:U.t}', 'uT:U.t,uCam:{value:V(0,0,0)}}')
assert 'uCam' in agua and 'modelViewMatrix' in agua
chao = re.search(r'export const chao=.*', k).group(0); gota = re.search(r'export const gota=.*', k).group(0); AG = re.search(r'export const AGUA=.*?;', k).group(0)
d = json.loads(le('ferramentas/assados/gundar.json'))
# cada arquivo tem o seu escopo: os nomes curtos (H, G, V) se repetem
def escopo(nome, src, usa, sai):
    return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(limpa(src)) + '\n    return{' + sai + '};})();\n'
rv = le('previas/ferrugal/relevo.js')
i = kit.index('RUI='); i = kit.rindex('\n', 0, i) + 1; j = kit.index('`;', i) + 2; rui = limpa(kit[i:j])
o = '/* ---------- GUNDAR, O CAPATAZ: O CORPO E O MOVIMENTO ----------\n   Gerado por ferramentas/gundar.py a partir de previas/chefes. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '\n'.join('  ' + limpa(l) for l in rv.split('\n') if re.match(r'(export )?const (ss|mix|vn|fb|H)=', l)) + '\n'
o += '\n'.join('  ' + l for l in rui.split('\n')) + '\n  const U={t:{value:0},nev:{value:new THREE.Color(0x18222b)},dens:{value:.026}},T={};\n'
o += escopo('K1', c, '', 'V,Corpo,leva,doisOssos,eul,material,brasa,calor,amb')
o += escopo('K2', g, 'const{V,Corpo,leva,doisOssos,eul,material,brasa}=K1;', 'FORNO,OSSOS,YB,gundarPronto,pose')
o += escopo('K3', s, '', 'desempacota')
o += escopo('K4', a, 'const{V}=K1,{pose,YB,FORNO}=K2;', 'TAM,CLIPES,Anima')
o += escopo('K5', AG + '\n' + chao + '\n' + agua + '\n' + gota, 'const PI=Math.PI,H=Math.hypot,max=Math.max,min=Math.min,{V}=K1,GOTAS=' + json.dumps(d['gotas'], separators=(',', ':')) + ';', 'AGUA,chao,uAg,matAgua,gota,GOTAS')
o += '  V8.gundar={U,ss,mix,clamp,vn,...K1,...K2,...K3,...K4,...K5,COL:' + json.dumps(d['col']) + ',ARG:' + json.dumps(d['arg']) + '};\n}\n'
open('src/v8/88i3-gundar-corpo.js', 'w', encoding='utf8').write(o)
os.makedirs('assets/gundar', exist_ok=True)
for de, para in (('gundar.bin', 'corpo.bin'), ('gundar-camara.bin', 'camara.bin'), ('gundar-boca.bin', 'boca.bin')): shutil.copy('ferramentas/assados/' + de, 'assets/gundar/' + para)
for t in ('couro', 'feltro'):
    for x in 'cn': shutil.copy(f'previas/chefes/tex/{t}-{x}.jpg', f'assets/gundar/{t}-{x}.jpg')
print('88i3', len(o) // 1024, 'KB; assets', sum(os.path.getsize('assets/gundar/' + f) for f in os.listdir('assets/gundar')) // 1024, 'KB')
