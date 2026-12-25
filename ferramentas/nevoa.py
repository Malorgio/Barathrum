"""Leva O que Anda na Névoa da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/nevoa/assar.html e o mesmo com ?so=varzea: grava ferramentas/assados/nevoa-jogo/.
Depois este programa e python3 build.py. Gera src/v8/88yh-nevoa-corpo.js e assets/nevoa/. O chão (16t), a várzea (88yi) e a luta (88yj) são escritos à mão.
O esqueleto vem de Gundar; o material com a névoa do mundo, do Cavaleiro; couro e madeira, dos pacotes que já existem."""
import os, shutil
from cavaleiro_util import le, troca, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'nevoa/'; A = 'ferramentas/assados/nevoa-jogo/'
base = le(P + 'superficies.js'); base = meio(base, '/* relevo pela tela', '/* gravura da borda')
sup = limpa(le(Q + 'superficies.js')); cor = limpa(le(Q + 'corpo.js')); mov = limpa(le(Q + 'movimentos.js'))
ini = meio(cor, 'const PI=Math.PI', '/* ---- perna ----'); tra = meio(cor, '/* ===== trapos', '/* arquivo pronto'); pos = cor[cor.index('/* ===== pose ====='):]
# os trapos usavam a névoa da prévia: aqui vale a do mundo
a = tra.index('m.onBeforeCompile=s=>'); b = tra.index("ff*ff*.35+ff*.65);}');};", a) + len("ff*ff*.35+ff*.65);}');};"); tra = tra[:a] + 'm.userData.v8a=true;' + tra[b:]
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(src) + '\n    return{' + sai + '};})();\n'
cav = le('src/v8/88y1-cavaleiro-corpo.js'); mat = meio(cav, '  /* o material de Gundar com a névoa', '  const S1=')
o = '/* ---------- O QUE ANDA NA NÉVOA: O CORPO E O MOVIMENTO ----------\n   Gerado por ferramentas/nevoa.py a partir de previas/inimigos/nevoa. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0;\n' + mat
o += escopo('S0', limpa(base), 'const H=Math.hypot,PI=Math.PI;', 'junta')
o += escopo('S1', sup, 'const{junta}=S0;', 'materias,tam')
o += escopo('S2', ini + '\n' + tra + '\nconst polos=C=>{for(const n in OSSOS)C.polos[n]=V(0,0,1);for(const p of PERNAS)C.polos[\'coxa\'+p.n]=p.p0;};\n' + pos, '', 'OSSOS,PERNAS,Trapos,poseN,polos,yP')
o += escopo('S3', mov, '', 'MOV,PE,NP,FA,DU,mk,li,passo')
o += '  V8.nevoa={...S1,...S2,...S3,Corpo,material};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88yh-nevoa-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/nevoa'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)): shutil.copy(A + f, D + '/' + f)
print('88yh', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
