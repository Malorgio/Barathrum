"""Leva o Dragão Negro da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/negro/assar.html: grava ferramentas/assados/negro-jogo/.
Depois este programa e python3 build.py. Gera src/v8/88zg-negro-corpo.js e assets/negro/. O lodaçal (16p, 88y4) e a luta (88zh) são escritos à mão."""
import os, shutil
from cavaleiro_util import le, troca, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'negro/'; A = 'ferramentas/assados/negro-jogo/'
base = meio(le(P + 'superficies.js'), '/* relevo pela tela', '/* gravura da borda')
sup = troca(limpa(le(Q + 'superficies.js')), ('(TX,U)=>', '(TX)=>'))
cor = limpa(le(Q + 'corpo.js')); mov = limpa(le(Q + 'movimentos.js')); aci = limpa(le(Q + 'acido.js'))
ini = meio(cor, 'const PI=Math.PI', 'const smin='); pos = cor[cor.index('/* ===== pose ====='):]
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(src) + '\n    return{' + sai + '};})();\n'
mat = meio(le('src/v8/88y1-cavaleiro-corpo.js'), '  /* o material de Gundar com a névoa', '  const S1=')
o = '/* ---------- DRAGÃO NEGRO: O CORPO, O MOVIMENTO E O ÁCIDO ----------\n   Gerado por ferramentas/negro.py a partir de previas/inimigos/negro. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0;\n' + mat
o += escopo('S0', limpa(base), 'const H=Math.hypot,PI=Math.PI;', 'junta')
o += escopo('S1', sup, 'const{junta}=S0;', 'materias,CV')
o += escopo('S2', ini + '\n' + pos, '', 'OSSOS,poseK')
o += escopo('S3', mov, '', 'MOV,li,mk')
o += escopo('S4', aci, '', 'fazAcido')
o += '  V8.negro={...S1,...S2,...S3,...S4,Corpo,material};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88zg-negro-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/negro'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)): shutil.copy(A + f, D + '/' + f)
print('88zg', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
