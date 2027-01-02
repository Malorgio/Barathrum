"""Leva o Conta-Olhos, O Que Puxa e O de Fora, preso, da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/par/montar.html e depois assar.html: grava ferramentas/assados/par-jogo/.
Depois este programa e python3 build.py. Gera src/v8/88zn-par-corpo.js e assets/par/. A luta (88zo) é escrita à mão.
O esqueleto vem de Gundar; o material com a névoa do mundo, do Cavaleiro; as fotos de pano, couro e corda, dos pacotes que já existem."""
import os, shutil
from cavaleiro_util import le, troca, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'par/'; A = 'ferramentas/assados/par-jogo/'
base = le(P + 'superficies.js'); base = meio(base, '/* relevo pela tela', '/* gravura da borda')
sup = limpa(le(Q + 'superficies.js')); mov = limpa(le(Q + 'movimentos.js')); cor = limpa(le(Q + 'corpo.js')); fio = limpa(le(Q + 'corda.js'))
ini = 'const PI=Math.PI,G=PI/180,H=Math.hypot,{abs,max,min,sin,cos}=Math;\n' + meio(cor, 'const YV=', 'const membro=') + meio(cor, 'const polosC=', '/* ================= O QUE PUXA') + meio(cor, 'const ladoP=', '/* mão fechada em volta') + meio(cor, 'const polosP=', '/* ---- o elo') + meio(cor, 'const PE=', 'const fazElo=')
pre = limpa(le(Q + 'preso.js')); mpr = limpa(le(Q + 'preso-movimentos.js'))
pre = meio(pre, 'const ladoR=', '/* ================= VOLUMES') + pre[pre.index('const polosR='):pre.index('TIPOS.preso=')]
pos = meio(cor, '/* ================= POSE', '/* ================= PRONTO')
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(src) + '\n    return{' + sai + '};})();\n'
cav = le('src/v8/88y1-cavaleiro-corpo.js'); mat = meio(cav, '  /* o material de Gundar com a névoa', '  const S1=')
o = '/* ---------- O CONTA-OLHOS E O QUE PUXA: O CORPO E O MOVIMENTO ----------\n   Gerado por ferramentas/par.py a partir de previas/inimigos/par. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0;\n' + mat
o += escopo('S0', limpa(base), 'const H=Math.hypot,PI=Math.PI;', 'junta')
o += escopo('S1', sup, 'const{junta}=S0;', 'materias,Contas,NO')
o += escopo('S2', ini + '\n' + pos + '\n' + fio + '\n' + pre, '', 'OSSOC,OSSOP,OSSOE,polosC,polosP,NV,vara,YV,PE,poseC,poseP,J0,J1,PEGA,LANCO,NL,Corda,Fios,FIOSC,FIOSP,OSSOR,polosR,poseR,Grilhao,geoElo,COLEIRA,FIOSR,PZ')
o += escopo('S3', mov + '\n' + 'const MR=(()=>{' + meio(mpr, 'const {sin,cos,PI}=Math;', 'const MR=').replace('const {sin,cos,PI}=Math;', '') + 'return' + mpr[mpr.index('const MR=') + 9:].rstrip().rstrip(';') + ';})();', '', 'MC,MP,MR,li')
o += '  V8.par={...S1,...S2,...S3,Corpo,material};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88zn-par-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/par'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)): shutil.copy(A + f, D + '/' + f)
print('88zn', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
