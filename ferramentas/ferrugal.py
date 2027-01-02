"""Gera src/v8/16c-ferrugal.js (planta) e src/v8/88g-ferrugal.js (obra) da Ferrugal nova.
Fontes: previas/ferrugal (relevo.js, trecho/kit.js, trecho/trecho.js) e ferramentas/ferrugal-*.js.
Antes, se a prévia mudar: python3 ferramentas/servidor.py e abrir /previas/ferrugal/trecho/assar.html
(a cidade) e assar.html?cena=fundo (a mina), que gravam ferramentas/assados/ferrugal*; depois este
programa e python3 build.py."""
import base64, json, math, os, re, shutil, glob
le = lambda p: open(p, encoding='utf8').read()
b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
def t(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:80]); return s.replace(a, b)
rec = lambda s: '\n'.join('  ' + l for l in s.strip().split('\n'))
def grade():
    """A grade assada mais as células que a auditoria achou abertas dentro de escora e tapume (ferramentas/foto/ferrugal/auditoria.json)."""
    R = json.loads(le('ferramentas/assados/ferrugal.json'))['grade']; b = open('ferramentas/assados/ferrugal-grade.bin', 'rb').read()
    G = bytearray(); v = x = d = 0
    for c in b:
        x |= (c & 127) << d; d += 7
        if not c & 128: G += bytes([v]) * x; v ^= 1; x = d = 0
    assert len(G) == R['w'] * R['h'], len(G)
    for u, v in json.loads(le('ferramentas/assados/ferrugal-escoras.json')): G[int((v - R['v0']) / .2) * R['w'] + int((u - R['u0']) / .2)] = 1
    o = bytearray(); v = n = 0
    def poe(x):
        while x > 127: o.append(x & 127 | 128); x >>= 7
        o.append(x)
    for g in G:
        if g != v: poe(n); v = g; n = 0
        n += 1
    poe(n); return base64.b64encode(bytes(o)).decode()
# ---------- planta ----------
Q = re.sub(r'\bexport ', '', le('previas/ferrugal/relevo.js'))
Q = Q[Q.index('const ss='):Q.index('/* busca em grade com a regra')]
Q = re.sub(r"/\* -+ terreno de hoje.*?(?=/\* ruído barato)", '/* a encosta da ilha naquele ponto, sobre a praça: quem chama cidadeNO diz */let HN=0;const natural=()=>HN;\n', Q, flags=re.S)
Q = re.sub(r"/\* chão de hoje, já com.*?(?=/\* =+ NÍVEIS)", '', Q, flags=re.S)
Q = t(Q, 'solto*11;', 'solto*11*ss(170,110,a)*ss(330,220,u);')
D = json.loads(le('ferramentas/assados/ferrugal.json'))
luz, perto = [], []
for l in D['luz']:
    x, y, z, f = l[:4]; fogo = len(l) > 4 and l[4]
    if fogo: luz.append([round(-z, 2), round(y - .85, 2), x, .5, 13, 20])
    elif all(math.dist((x, y, z), p) > 13 for p in perto): perto.append((x, y, z)); luz.append([round(-z, 2), round(y - .1, 2), x, .1, 7, 13])
s = le('ferramentas/ferrugal-planta.js')
s = t(s, '/*RELEVO*/', rec(Q)); s = t(s, '/*GRADE*/', grade()); s = t(s, '/*LUZES*/', json.dumps(luz, separators=(',', ':')))
open('src/v8/16c-ferrugal.js', 'w', encoding='utf8').write(s)
# ---------- materiais ----------
K = re.sub(r'\bexport ', '', le('previas/ferrugal/trecho/kit.js')); m = K[K.index('const ESC='):K.index('/* ================= OBRA =')]
m = re.sub(r'const NEVOA=.*\n', '', m)
m = re.sub(r"\n?\s*\.replace\('#include <fog_fragment>',NEVOA\)", '', m); assert 'NEVOA' not in m
m = m.replace('(modelMatrix*vec4(transformed,1.)).xyz', 'transformed'); m = t(m, 'vN0=mat3(modelMatrix)*objectNormal;', 'vN0=objectNormal;')
m = m.replace('viewMatrix*vec4(', 'viewMatrix*uGiro*vec4('); m = m.replace('cameraPosition', 'uCam')
m = m.replace('uniforms,{uT:U.t,', 'uniforms,{uGiro:U.giro,uCam:U.cam,uT:U.t,'); m = m.replace('uNev:U.nev,uDens:U.dens,', '').replace(',uNev:U.nev,uDens:U.dens', '')
m = m.replace('uniform float uT,uNoite,uDens,uRel;uniform vec3 uNev;', 'uniform mat4 uGiro;uniform vec3 uCam;uniform float uT,uNoite,uRel;').replace('uniform float uT,uNoite,uDens;uniform vec3 uNev;', 'uniform mat4 uGiro;uniform vec3 uCam;uniform float uT,uNoite;').replace('uniform float uT,uDens;uniform vec3 uNev;', 'uniform mat4 uGiro;uniform vec3 uCam;uniform float uT;')
assert 'uNev' not in m and 'uDens' not in m
# o céu do jogo ilumina menos que o da prévia: chão, molhado e poça clareiam, e o limo dos muros deixa de parecer terra
m = t(m, "st('chao','chao',{ganho:.40", "st('chao','chao',{ganho:.92"); m = t(m, 'cc*=1.-.48*gMo;cc=mix(cc,cc*.35,gPo);', 'cc*=1.-.30*gMo;cc=mix(cc,cc*.42,gPo);'); m = t(m, "tinta:[.95,1,1.05],rug:[.25,1],musgo:.45}", "tinta:[.95,1,1.05],rug:[.25,1],musgo:.22}"); m = t(m, "clamp(fu*(.5+.7*n2),0.,.92));", "clamp(fu*(.5+.7*n2),0.,${k==='chao'?'.60':'.92'}));")
m = t(m, 'roughness:.07,envMapIntensity:2.2', 'roughness:.16,envMapIntensity:.55')# o céu do jogo é mais claro que o da prévia
m = t(t(m, 'const M={},T={};', ''), 'const ESC=', 'const ESC0=')
# à noite o jogo é mais escuro que a prévia: a luz assada das lanternas sobe por uLuz, e o vidro fica âmbar
m = m.replace('uniform float uT,uNoite,uRel;', 'uniform float uT,uNoite,uRel,uLuz;').replace('uniforms,{uGiro:U.giro,', 'uniforms,{uGiro:U.giro,uLuz:U.luz,')
m = t(m, '*vL.x*mix(.4,11.,uNoite)', '*vL.x*mix(.4,11.*uLuz,uNoite)'); m = t(m, 'tr*mix(1.2,10.,uNoite)', 'tr*mix(1.2,10.*uLuz,uNoite)'); m = t(m, 'vec3(1.,.56,.24)*vL.x', 'vec3(1.,.46,.15)*vL.x'); m = t(m, 'vec3(2.1,.92,.30)', 'vec3(1.5,.48,.09)')
i, j = m.index('const veste='), m.index('const carrega=async'); antes, corpo, fim = m[:i], m[i:j], m[j:]
k = fim.index('  const st='); fotos, usa = fim[:k], fim[k:]
fotos = t(t(fotos, 'const carrega=async()=>{', 'const fotos=A=>T.pronto||(T.pronto=(async()=>{'), "'tex/'+a+'-'+b+'.jpg'", "A[a+'-'+b]") + '})().catch(e=>{T.pronto=null;throw e;}));/* Ferrugal e a Vila do Nevoeiro usam as mesmas fotos: quem chega depois espera por elas; antes voltava na hora, o material nascia sem foto e a peça não aparecia */\n'
usa = usa.rstrip(); assert usa.endswith('};'); usa = usa[:-2]
usa = re.sub(r"customProgramCacheKey=\(\)=>k\+q", "customProgramCacheKey=()=>'ferrugal'+eR+'f'+FL.length+k+q", usa)
corpo = t(corpo, 'customProgramCacheKey=()=>k+JSON', "customProgramCacheKey=()=>'ferrugal'+eR+'f'+FL.length+k+JSON"); corpo = t(corpo, "customProgramCacheKey=()=>k;", "customProgramCacheKey=()=>'ferrugal'+eR+'f'+FL.length+k;"); corpo = t(corpo, "()=>'ag'+k", "()=>'ferrugal-ag'+k")
m = antes + "const novoU=(giro=giroR)=>({t:{value:0},noite:{value:0},dens:{value:0},luz:{value:.5},rel:{value:0},cam:{value:new THREE.Vector3()},giro:{value:new THREE.Matrix4().makeRotationY(giro)}});\n" + fotos + 'const materiais=(U,eR=9,FL=FULI)=>{const M={},ESC={...ESC0,rocha:eR};\n' + t(corpo, '${FULI.map(', '${FL.map(') + usa + '\n  for(const q in M){M[q].userData.v8a=true;M[q].name=q;}return M;};'
# ---------- fumaça, vapor, gotas, faíscas ----------
P = le('previas/ferrugal/trecho/trecho.js'); a = P[P.index("const ar=(cen="):P.index('/* ================= LUZ, CÉU')]
a = t(a, "const ar=(cen='trecho')=>{const cid=cen==='trecho'||cen==='cidade';", 'const V3=(x,y,z)=>new THREE.Vector3(x,y,z),SOL=V3(-.66,.50,.56).normalize();\n' + re.search(r'const POCO=\[.*?\]\];', P).group(0) + "\nconst ar=(H,U,cena)=>{const cid=1,LZ=H.luz,F=H.fumo;")
L = [l for l in a.split('\n') if not l.startswith('  const F=[...FUMO]') and not l.startswith('  window.FUMACA') and not l.startswith('  /* flocos */')]
a = '\n'.join(L); assert 'FUMO' not in a and 'mod(p-cameraPosition' not in a
a = t(a, 'uniform vec3 sl;varying vec2 vQ', 'uniform vec3 sl,uCam;varying vec2 vQ'); a = t(a, 'sl:{value:SOL}', 'sl:{value:SOL},uCam:U.cam'); a = t(a, 'p-cameraPosition', 'p-uCam'); a = t(a, 'projectionMatrix*viewMatrix*vec4(p+', 'projectionMatrix*modelViewMatrix*vec4(p+')
a = t(a, 'sl:{value:SOL},uCam:U.cam', 'sl:{value:SOL},uCam:U.cam,uDens:U.dens'); a = t(a, 'varying vec3 vK;varying float vS;\n    vec3 cam_', 'varying vec3 vK;varying float vS,vF;\n    vec3 cam_'); a = t(a, 'vS=dot(S,sl);', 'vS=dot(S,sl);vF=length(p-uCam);')
a = t(a, 'uniform float t,n;varying vec2 vQ;varying vec3 vK;varying float vS;', 'uniform float t,n,uDens;varying vec2 vQ;varying vec3 vK;varying float vS,vF;'); a = t(a, 'clamp(al,0.,.94)', 'clamp(al,0.,.94)*exp(-vF*uDens*1.3)')
o = le('ferramentas/ferrugal-obra.js'); o = t(o, '/*MATERIAIS*/', rec(m)); o = t(o, '/*AR*/', rec(a))
open('src/v8/88g-ferrugal.js', 'w', encoding='utf8').write(o)
# ---------- pacotes ----------
for d, b in (('ferrugal-nova', 'ferrugal'), ('ferrugal-mina', 'ferrugal-mina'), ('ferrugal-salas', 'ferrugal-salas')):
    os.makedirs('assets/' + d, exist_ok=True); shutil.copy('ferramentas/assados/' + b + '.bin', 'assets/' + d + '/obra.bin')
for f in glob.glob('previas/ferrugal/trecho/tex/*.jpg'): shutil.copy(f, 'assets/ferrugal-nova/')
for q, b in (('88i-ferrugal-galeria', 'mina'), ('88i2-ferrugal-salas', 'salas')):
    q = 'src/v8/' + q + '.js'; G = le(q); g = b64('ferramentas/assados/ferrugal-' + b + '-grade.bin')
    G2 = re.sub(r'GRADE="[^"]*"', 'GRADE="' + g + '"', G)
    if G2 != G: open(q, 'w', encoding='utf8').write(G2)
print('16c', len(s) // 1024, 'KB; 88g', len(o) // 1024, 'KB; luzes', len(luz))
