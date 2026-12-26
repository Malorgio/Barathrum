"""Leva o Urso Faminto e o Javali atroz da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/feras/assar.html?t=urso, javali e toca: grava ferramentas/assados/feras-jogo/.
Depois este programa e python3 build.py. Gera src/v8/88ys-feras-corpo.js e assets/feras/. Os lugares (16zb), as peças (88yt) e a luta (88yu) são escritos à mão."""
import os, re, shutil
from cavaleiro_util import le, troca, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'feras/'; A = 'ferramentas/assados/feras-jogo/'
base = meio(le(P + 'superficies.js'), '/* relevo pela tela', '/* gravura da borda')
import re
lodo = re.search(r'^export (const lodo=`.*?`;)', le('previas/inimigos/caes/superficies.js'), re.S | re.M).group(1)  # a lama é a mesma dos cães
sup = limpa(le(Q + 'superficies.js')); cor = limpa(le(Q + 'corpo.js')); mov = limpa(le(Q + 'movimentos.js'))
# o pelo usava a névoa da prévia: aqui vale a do mundo
a = sup.index("Object.assign(s.uniforms,{uNev:U.nev,uDens:U.dens});"); sup = sup.replace("Object.assign(s.uniforms,{uNev:U.nev,uDens:U.dens});", '')
sup = troca(sup, ('varying vec3 vM;uniform vec3 uNev;uniform float uDens;', 'varying vec3 vM;'), ('tufo.onBeforeCompile=s=>', "tufo.userData.v8a=true;tufo.customProgramCacheKey=()=>'fera-tufo';tufo.onBeforeCompile=s=>"))
sup, n = re.subn(r"\.replace\('#include <fog_fragment>','\{float ff=.*?ff\*\.65\);\}'\)", '', sup); assert n == 1
ini = meio(cor, 'const PI=Math.PI', '/* cara:'); pos = cor[cor.index('/* ===== pose ====='):]
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(src) + '\n    return{' + sai + '};})();\n'
cav = le('src/v8/88y1-cavaleiro-corpo.js'); mat = meio(cav, '  /* o material de Gundar com a névoa', '  const S1=')
onde = meio(le(Q + 'toca.js'), 'ONDE=', '};')[5:] + '}'
o = '/* ---------- URSO FAMINTO E JAVALI ATROZ: O CORPO E O MOVIMENTO ----------\n   Gerado por ferramentas/feras.py a partir de previas/inimigos/feras. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0;\n' + mat
o += escopo('S0', limpa(base), 'const H=Math.hypot,PI=Math.PI;', 'junta')
o += escopo('S1', sup, 'const{junta}=S0;' + lodo, 'materias')
o += escopo('S2', ini + '\n' + pos, '', 'TIPOS,poseK')
o += escopo('S3', mov, '', 'MOV,li,mk')
o += '  V8.feras={...S1,...S2,...S3,Corpo,material,ONDE:' + onde + ',OSSO:7};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88ys-feras-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/feras'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)): shutil.copy(A + f, D + '/' + f)
print('88ys', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
