"""Leva o Carmesim da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/carmesim/assar.html e ruina.html: gravam ferramentas/assados/carmesim-jogo/.
Depois este programa e python3 build.py. Gera src/v8/88za-carmesim-corpo.js e assets/carmesim/. O lugar (16zd), a ruína (88zb) e a luta (88zc) são escritos à mão."""
import os, shutil
from cavaleiro_util import le, troca, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'carmesim/'; A = 'ferramentas/assados/carmesim-jogo/'
base = meio(le(P + 'superficies.js'), '/* relevo pela tela', '/* gravura da borda')
sup = troca(limpa(le(Q + 'superficies.js')), ('(TX,U)=>', '(TX)=>'))
cor = limpa(le(Q + 'corpo.js')); mov = limpa(le(Q + 'movimentos.js')); fogo = limpa(le(Q + 'fogo.js'))
ini = meio(cor, 'const PI=Math.PI', 'const smin='); pos = cor[cor.index('/* ===== pose ====='):]
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(src) + '\n    return{' + sai + '};})();\n'
mat = meio(le('src/v8/88y1-cavaleiro-corpo.js'), '  /* o material de Gundar com a névoa', '  const S1=')
o = '/* ---------- CARMESIM: O CORPO, O MOVIMENTO E O FOGO ----------\n   Gerado por ferramentas/carmesim.py a partir de previas/inimigos/carmesim. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0;\n' + mat
o += escopo('S0', limpa(base), 'const H=Math.hypot,PI=Math.PI;', 'junta')
o += escopo('S1', sup, 'const{junta}=S0;', 'materias,CV')
o += escopo('S2', ini + '\n' + pos, '', 'OSSOS,poseK')
o += escopo('S3', mov, '', 'MOV,li,mk')
o += escopo('S4', fogo, '', 'fazFogo')
o += '  V8.carmesim={...S1,...S2,...S3,...S4,Corpo,material};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88za-carmesim-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/carmesim'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)): shutil.copy(A + f, D + '/' + f)
print('88za', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
