"""Leva os quatro esqueletos da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/esqueletos/assar.html?so=0, 1, 2, 3 e cemiterio: grava ferramentas/assados/esqueletos-jogo/.
Depois ferramentas/vazios.py (as superfícies vêm dele), este programa e python3 build.py. Gera src/v8/88ym-esqueletos-corpo.js e assets/esqueletos/. O lugar (16y), as peças (88yn) e a luta (88yo) são escritos à mão."""
import os, re, shutil
from cavaleiro_util import le, limpa, meio, rec
Q = 'previas/inimigos/esqueletos/'; A = 'ferramentas/assados/esqueletos-jogo/'
sup = le(Q + 'superficies.js')
cor = le(Q + 'corpo.js'); ini = cor[cor.index('const q2='):cor.index('const g0=')]; pos = cor[cor.index('/* ---- pose ----'):]
mov = le(Q + 'movimentos.js')
cem = le(Q + 'cemiterio.js')
onde = re.findall(r'\[\[([-.\w\[\]]+),null,([-.\w\[\]]+)\],\[([-.\d,]+)\]', cem[cem.index('export const PECAS'):])
fx, _, fz = re.search(r'FOGO=\[([^\]]+)\]', cem)[1].split(',')
onde = '[' + ','.join('[%s,%s,%s]' % (x.replace('FOGO[0]', fx), z.replace('FOGO[2]', fz), r) for x, z, r in onde) + ']'
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(limpa(src)) + '\n    return{' + sai + '};})();\n'
cav = le('src/v8/88y1-cavaleiro-corpo.js'); mat = meio(cav, '  /* o material de Gundar com a névoa', '  const S1=')
gun = le('src/v8/88i3-gundar-corpo.js'); vn = meio(gun, '  const H=(x,y,s=0)', '  const fb=').replace('const H=', 'const hs=').replace('H(X', 'hs(X')
o = '/* ---------- ESQUELETOS: OS CORPOS, O DESMONTE E O MOVIMENTO ----------\n   Gerado por ferramentas/esqueletos.py a partir de previas/inimigos/esqueletos. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,KA=V8.cavaleiro,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0,{poseC}=KA;\n' + vn + mat
o += escopo('S1', sup, 'const doVazio=V8.vazio.materias;', 'materias')
o += escopo('S2', ini + pos, 'const DO_VAZIO=V8.vazio.OSSOS,poseD=V8.guarda.poseD;', 'TIPOS,ESCALAS,OSSOS,OSSOS_M,NE,poseE,solta,desmonta,encaixa,Corrente')
o += escopo('S3', mov, 'const{GUARDA,PARADO,amostra,mov,DE,passo}=KA,doCavaleiro=KA.pose,MC=KA.MOV,GE=V8.guarda.GE,daGuarda=V8.guarda.pose;', 'BASE,CALMO,MOV,pose,estala,SOBE,JUNTA')
o += '  V8.esqueleto={...S1,...S2,...S3,Corpo,PECAS:' + onde + ',material};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88ym-esqueletos-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/esqueletos'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)): shutil.copy(A + f, D + '/' + f)
print('88ym', len(o) // 1024, 'KB; peças', onde.count('],['), '; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
