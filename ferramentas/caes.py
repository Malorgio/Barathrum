"""Leva a Matilha Pestilenta e as Bocas de fogo da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/caes/assar.html?t=pestilenta, rouca, fogo e ruina: grava ferramentas/assados/caes-jogo/.
Depois este programa e python3 build.py. Gera src/v8/88yp-caes-corpo.js e assets/caes/. Os lugares (16z), as peças (88yq) e a luta (88yr) são escritos à mão."""
import os, re, shutil
from cavaleiro_util import le, troca, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'caes/'; A = 'ferramentas/assados/caes-jogo/'
base = meio(le(P + 'superficies.js'), '/* relevo pela tela', '/* gravura da borda')
sup = limpa(le(Q + 'superficies.js')); cor = limpa(le(Q + 'corpo.js')); mov = limpa(le(Q + 'movimentos.js'))
# o pelo usava a névoa da prévia: aqui vale a do mundo
a = sup.index("Object.assign(s.uniforms,{uNev:U.nev,uDens:U.dens});"); sup = sup.replace("Object.assign(s.uniforms,{uNev:U.nev,uDens:U.dens});", '')
sup = troca(sup, ('varying vec3 vM;uniform vec3 uNev;uniform float uDens;', 'varying vec3 vM;'), ('tufo.onBeforeCompile=s=>', "tufo.userData.v8a=true;tufo.customProgramCacheKey=()=>'cao-tufo';tufo.onBeforeCompile=s=>"))
sup, n = re.subn(r"\.replace\('#include <fog_fragment>','\{float ff=.*?ff\*\.65\);\}'\)", '', sup); assert n == 1
ini = meio(cor, 'const PI=Math.PI', '/* cara:'); pos = cor[cor.index('/* ===== pose ====='):]
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(src) + '\n    return{' + sai + '};})();\n'
cav = le('src/v8/88y1-cavaleiro-corpo.js'); mat = meio(cav, '  /* o material de Gundar com a névoa', '  const S1=')
onde = meio(le(Q + 'ruina.js'), 'ONDE=', '};')[5:] + '}'
o = '/* ---------- CÃES CORROMPIDOS: O CORPO E O MOVIMENTO ----------\n   Matilha Pestilenta e Bocas de fogo. Gerado por ferramentas/caes.py a partir de previas/inimigos/caes. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0;\n' + mat
o += escopo('S0', limpa(base), 'const H=Math.hypot,PI=Math.PI;', 'junta')
o += escopo('S1', sup, 'const{junta}=S0;', 'materias')
o += escopo('S2', ini + '\n' + pos, '', 'TIPOS,OSSOS,poseK')
o += escopo('S3', mov, '', 'MOV,BASE,mk,li')
o += '  V8.caes={...S1,...S2,...S3,Corpo,material,ONDE:' + onde + ',OSSO:8};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88yp-caes-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/caes'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)): shutil.copy(A + f, D + '/' + f)
print('88yp', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
