"""Leva a Mãe do Charco e a cria da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/mae/assar.html e assar.html?t=cria: grava ferramentas/assados/mae-jogo/.
Depois este programa e python3 build.py. Gera src/v8/88yy-mae-corpo.js e assets/mae/. O charco (16p, 88y4) e a luta (88yz) são escritos à mão."""
import os, re, shutil
from cavaleiro_util import le, troca, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'mae/'; A = 'ferramentas/assados/mae-jogo/'
base = meio(le(P + 'superficies.js'), '/* relevo pela tela', '/* gravura da borda')
sup = limpa(le(Q + 'superficies.js')); cor = limpa(le(Q + 'corpo.js')); mov = limpa(le(Q + 'movimentos.js'))
# o junco usava a névoa da prévia: aqui vale a do mundo
sup = troca(sup, ('Object.assign(s.uniforms,{uNev:U.nev,uDens:U.dens});', ''), ('varying vec3 vM;uniform vec3 uNev;uniform float uDens;', 'varying vec3 vM;'), ('junco.onBeforeCompile=s=>', "junco.userData.v8a=true;junco.customProgramCacheKey=()=>'mae-junco';junco.onBeforeCompile=s=>"), ('(TX,U)=>', '(TX)=>'))
sup, n = re.subn(r"\.replace\('#include <fog_fragment>','\{float ff=.*?ff\*\.65\);\}'\)", '', sup); assert n == 1
# o centro de cada ovo sai do campo da escultura: aqui vai pronto
import json
CE = json.loads(le(Q + 'pronto/centro.json'))
ini = meio(cor, 'const PI=Math.PI', '/* ruído de volume'); cria = re.search(r'^const OSSOC=.*?;$', cor, re.M).group(0); pos = cor[cor.index('/* ===== pose ====='):]
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(src) + '\n    return{' + sai + '};})();\n'
cav = le('src/v8/88y1-cavaleiro-corpo.js'); mat = meio(cav, '  /* o material de Gundar com a névoa', '  const S1=')
o = '/* ---------- MÃE DO CHARCO E CRIA: O CORPO E O MOVIMENTO ----------\n   Gerado por ferramentas/mae.py a partir de previas/inimigos/mae. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0;\n' + mat
o += escopo('S0', limpa(base), 'const H=Math.hypot,PI=Math.PI;', 'junta')
o += escopo('S2', ini + '\n' + cria + '\n' + pos, 'const CENTRO=' + json.dumps(CE, separators=(',', ':')) + ';', 'OSSOS,OSSOC,OVOS,CENTRO,poseK,poseC')
o += escopo('S1', sup, 'const{junta}=S0,{OVOS,CENTRO}=S2;', 'materias,OV')
o += escopo('S3', mov, '', 'MOV,li,lc')
o += '  V8.mae={...S1,...S2,...S3,Corpo,material};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88yy-mae-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/mae'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)): shutil.copy(A + f, D + '/' + f)
print('88yy', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
