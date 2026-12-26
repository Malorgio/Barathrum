"""Leva o Ogro da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/ogro/assar.html e assar.html?so=pedreira: grava ferramentas/assados/ogro-jogo/.
Depois este programa e python3 build.py. Gera src/v8/88zd-ogro-corpo.js e assets/ogro/. O lugar (16ze, 88ze) e a luta (88zf) são escritos à mão."""
import os, shutil
from cavaleiro_util import le, troca, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'ogro/'; A = 'ferramentas/assados/ogro-jogo/'
base = meio(le(P + 'superficies.js'), '/* relevo pela tela', '/* gravura da borda')
sup = troca(limpa(le(Q + 'superficies.js')), ('(TX,U)=>', '(TX)=>'))
cor = limpa(le(Q + 'corpo.js')); mov = limpa(le(Q + 'movimentos.js'))
ini = meio(cor, 'const PI=Math.PI', '/* o rosto: onde fica'); pos = cor[cor.index('/* ===== pose ====='):]
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(src) + '\n    return{' + sai + '};})();\n'
mat = meio(le('src/v8/88y1-cavaleiro-corpo.js'), '  /* o material de Gundar com a névoa', '  const S1=')
o = '/* ---------- OGRO: O CORPO E O MOVIMENTO ----------\n   Gerado por ferramentas/ogro.py a partir de previas/inimigos/ogro. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0;\n' + mat
o += escopo('S0', limpa(base), 'const H=Math.hypot,PI=Math.PI;', 'junta')
o += escopo('S1', sup, 'const{junta}=S0;', 'materias')
o += escopo('S2', ini + '\n' + pos, '', 'OSSOS,BR,poseK')
o += escopo('S3', mov, '', 'MOV,li,mk,TP,SP')
o += '  V8.ogro={...S1,...S2,...S3,Corpo,material};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88zd-ogro-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/ogro'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)): shutil.copy(A + f, D + '/' + f)
print('88zd', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
