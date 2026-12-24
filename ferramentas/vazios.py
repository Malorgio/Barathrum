"""Leva os três Vazios da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/vazio/assar.html: grava ferramentas/assados/vazios/.
Depois este programa e python3 build.py. Gera src/v8/88y3-vazios-corpo.js e assets/vazios/. O charco (16p, 88y4) e a luta (88y5) são escritos à mão.
O esqueleto vem de Gundar (V8.gundar); a pose, a capa, o aço, a malha e o couro, do Cavaleiro (V8.cavaleiro e o pacote dele)."""
import os, re, shutil
from cavaleiro_util import le, troca, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'vazio/'
base = le(P + 'superficies.js'); base = meio(base, '/* relevo pela tela', 'export const barro')
sup = le(Q + 'superficies.js'); sup = troca(sup, ('const[aC,aN]=aco(),[sC,sN]=sarja(),[eC,eN]=elos(),t=', 'const[aC,aN]=TX.aco,[sC,sN]=TX.sarja,[eC,eN]=TX.elos,t='))
her = le('previas/chefes/heroi.js'); her = meio(her, 'const lado=', 'export function heroi')
cor = le(Q + 'corpo.js')
cor = her + cor[cor.index('export const ESCALA'):cor.index('/* chapa velha')] + cor[cor.index('/* ---- pose ----'):]
mov = le(Q + 'movimentos.js')
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(limpa(src)) + '\n    return{' + sai + '};})();\n'
cav = le('src/v8/88y1-cavaleiro-corpo.js'); mat = meio(cav, '  /* o material de Gundar com a névoa', '  const S1=')
o = '/* ---------- VAZIOS DO CHARCO: OS CORPOS E O MOVIMENTO ----------\n   Gerado por ferramentas/vazios.py a partir de previas/inimigos/vazio. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,{V,Corpo,leva,eul,mix,clamp,ss}=G0,poseC=V8.cavaleiro.poseC;\n' + mat
o += escopo('S1', base + sup, 'const H=Math.hypot,PI=Math.PI;', 'materias')
o += escopo('S2', cor, 'const q2=Math.SQRT1_2,PI=Math.PI,G=PI/180,H=Math.hypot;', 'ESCALA,OSSOS,poseV')
o += escopo('S3', mov, '', 'ACHOU,VAGO,BRUCOS,MOV,pose')
o += '  V8.vazio={...S1,...S2,...S3,Corpo};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88y3-vazios-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/vazios'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir('ferramentas/assados/vazios')): shutil.copy('ferramentas/assados/vazios/' + f, D + '/' + f)
print('88y3', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
