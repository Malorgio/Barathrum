"""Gera src/v8/16g-derradeira.js (planta e colisão) e src/v8/88m-derradeira.js (obra) da Derradeira fortificada.
Fontes: previas/derradeira (relevo.js, pecas.js, fase2/leve.js, fase2/vila.js) e ferramentas/derradeira-*.js.
Antes, se a prévia mudar: python3 ferramentas/servidor.py e abrir /previas/derradeira/assar/index.html,
que grava ferramentas/assados/derradeira*; depois este programa e python3 build.py."""
import base64, json, re
le = lambda p: open(p, encoding='utf8').read()
def t(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:90]); return s.replace(a, b)
def corta(s, a, b):
    i = s.index(a); return s[:i] + s[s.index(b, i):]
limpa = lambda s: re.sub(r'^\s*(import|export \*|export \{)[^\n]*\n', '', s, flags=re.M)
nomes = lambda s: [n for l in re.findall(r'^export const ([^\n]*)', s, re.M) for n in topo(l)] + re.findall(r'\bexport const (\w+)', s)
def topo(l):
    """nomes declarados numa linha `const a=..., b=...`: só as vírgulas de fora de parênteses"""
    o, p, i, q = [], 0, 0, None; ini = 0; partes = []
    for i, c in enumerate(l):
        if q: q = None if c == q else q
        elif c in '\'"`': q = c
        elif c in '([{': p += 1
        elif c in ')]}': p -= 1
        elif c == ';' and p == 0: partes.append(l[ini:i]); break
        elif c == ',' and p == 0: partes.append(l[ini:i]); ini = i + 1
    else: partes.append(l[ini:])
    return [m.group(1) for m in (re.match(r'\s*(\w+)\s*=', x) for x in partes) if m]
def unicos(L): return list(dict.fromkeys(L))
D = json.loads(le('ferramentas/assados/derradeira.json'))
grade = base64.b64encode(open('ferramentas/assados/derradeira-grade.bin', 'rb').read()).decode()
# ---- a planta
R = le('previas/derradeira/relevo.js'); R = R[R.index('export const ss='):]
R = t(R, 'let A=null;export const carrega=j=>{A=j;return j;};\n', '')
R = corta(R, '/* chão de hoje (at)', '/* ---- a rua')
R = t(R, 'EST||A.est', 'EST')
N = [n for n in unicos(nomes(R)) if n not in ('hoje', 'natural')]
R = re.sub(r'\bexport ', '', R).rstrip()
s = le('ferramentas/derradeira-planta.js')
s = t(s, '/*RELEVO*/', R); s = t(s, '/*NOMES*/', ','.join(N)); s = t(s, '/*GRADE*/', grade)
s = t(s, '/*TRONCOS*/', json.dumps([[u, v, .42] for u, v in D['arvores']]))
s = t(s, '/*LUZES*/', json.dumps([[u, v, y, round(q * 15, 1), 22 if q > 2 else 13] for u, v, y, q in D['luzes']]))
open('src/v8/16g-derradeira.js', 'w', encoding='utf8').write(s)
# ---- peças
P = le('previas/derradeira/pecas.js')
sem = re.search(r'^let sem=5501;[^\n]*', P, re.M).group(0)
P = sem + '\n' + P[P.index('export const m4='):P.index('/* ================= JUNTAR')]
P = re.sub(r'^/\* viga: .*?(?=^/\* tábua de pé)', '', P, flags=re.S | re.M)
P = re.sub(r'^export const (bloco|telhaG)=.*\n', '', P, flags=re.M)
P = re.sub(r'\bexport ', '', P).rstrip()
# ---- materiais
L = limpa(le('previas/derradeira/fase2/leve.js'))
L = t(L, 'const {THREE,R,V,geo,m4,noise,nevoa}=B;\n', '')
L = t(L, 'nevoa(s);', ''); L = t(L, 'm.onBeforeCompile=nevoa;', '')
L = t(L, 'M.agua=B.M.agua;', '')
L = t(L, "const J='../../../assets/textures/',F='fotos/';", '')
L = re.sub(r"J\+'(\w+)\.jpg'", r'V8_TEX.\1', L); L = re.sub(r"F\+'(\w+)\.jpg'", r'ATIVO.\1', L)
L = t(L, "'der2_'", "'derradeira_'")
nl = unicos(nomes(L))
L = re.sub(r'\bexport ', '', L).rstrip()
# ---- a cidade
W = le('previas/derradeira/fase2/vila.js')
usa = re.search(r"import \{([^}]*)\} from './leve.js'", W).group(1).split(',')
W = limpa(W)
W = re.sub(r'^export const cena=.*\n', 'const cena=raiz;\n', W, flags=re.M)
W = re.sub(r'^export const (ren|cam)=.*\n', '', W, flags=re.M)
W = t(W, 'export const OPC={jogo:0,quarto:null};', 'const OPC={jogo:1,quarto:V8.derradeira.quarto?{a:V8.derradeira.quarto.ESC.a1,z0:V8.derradeira.quarto.VAO.b0-4.92,z1:V8.derradeira.quarto.VAO.b1-4.92}:null};/* b da casa = z daqui + 4,92 */')
W = corta(W, 'const serra=()=>{', '/* ================= ' + re.search(r'const serra=.*?/\* =+ (\w+)', W, re.S).group(1))
W = re.sub(r'^const (povo|PIS|contato|gente)=.*\n', '', W, flags=re.M)
W = t(W, 'if(!OPC.jogo)L.push(serra);', ''); W = t(W, 'if(!OPC.jogo)L.push(povo,gente,contato);', '')
W = W[:W.index('/* ================= CÉU E LUZ')]
# os véus: no quadro da cidade, com força e vaivém pela hora
W = t(W, 'viewMatrix*vec4(cp.xyz,1.)', 'modelViewMatrix*vec4(cp.xyz+vec3(sin(t*.11+cp.z*.3),0.,cos(t*.09+cp.x*.2))*.5,1.)')
W = t(W, 'uniforms:{cor:', 'uniforms:{f:{value:1},t:{value:0},cor:')
W = t(W, "'attribute vec4 cp;", "'uniform float f,t;attribute vec4 cp;")
W = t(W, 'a=ca.y*smoothstep', 'a=ca.y*f*smoothstep')
W = re.sub(r'\bexport ', '', W).rstrip()
if not re.search(r'\blet O\b|,O=|\blet [^;\n]*\bO\b', W): W = 'let O;\n' + W
pecas = set('R r_ V m4 geo noise fbm parede tabua tronco pedra lapide tubo arvore'.split())
ul = [n for n in usa if n not in pecas and n in nl]
falta = [n for n in usa if n not in pecas and n not in nl and n not in ('THREE', 'NEV', 'abre', 'nevoa')]
assert not falta, falta
o = le('ferramentas/derradeira-obra.js')
for k, v in {'/*PECAS*/': P, '/*LEVE*/': L, '/*NOMES_LEVE*/': ','.join(nl), '/*USA_LEVE*/': ','.join(ul), '/*VILA*/': W}.items(): o = t(o, k, v)
open('src/v8/88m-derradeira.js', 'w', encoding='utf8').write(o)
print('16g', len(s) // 1024, 'KB; 88m', len(o) // 1024, 'KB; nomes do relevo:', ' '.join(N))
