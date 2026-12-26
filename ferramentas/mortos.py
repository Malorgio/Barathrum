"""Leva o Afogado de margem e o Enforcado de estrada da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/mortos/assar.html?so=0, 1 e arvore: grava ferramentas/assados/mortos-jogo/.
Depois ferramentas/vazios.py (superfícies e ossos vêm dele), este programa e python3 build.py. Gera src/v8/88yv-mortos-corpo.js e assets/mortos/. O lugar (16zc), a árvore (88yw) e a luta (88yx) são escritos à mão."""
import os, re, shutil
from cavaleiro_util import le, limpa, rec, meio
Q = 'previas/inimigos/mortos/'; A = 'ferramentas/assados/mortos-jogo/'
sup = le(Q + 'superficies.js'); cor = le(Q + 'corpo.js'); mov = le(Q + 'movimentos.js'); med = le(Q + 'medidas.js'); arv = le(Q + 'arvore.js'); cdm = le(Q + 'cordame.js')
ini = cor[cor.index('const q2='):cor.index('export const carregaCorpos')]; fio = meio(cor, '/* ---- corda ----', '/* ---- pose ----'); pos = cor[cor.index('/* ---- pose ----'):]
pesc = 'const PESC=' + re.search(r'PESC=([.\d]+)', med)[1] + ';'
gal = re.search(r'export const (GALHOS=.*?);\n', arv)[1]
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(limpa(src)) + '\n    return{' + sai + '};})();\n'
cav = le('src/v8/88y1-cavaleiro-corpo.js'); mat = meio(cav, '  /* o material de Gundar com a névoa', '  const S1=')
o = '/* ---------- AFOGADO E ENFORCADO: OS CORPOS, A CORDA E O MOVIMENTO ----------\n   Gerado por ferramentas/mortos.py a partir de previas/inimigos/mortos. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,KA=V8.cavaleiro,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0,{poseC}=KA;' + pesc + '\n' + mat
o += escopo('S1', sup, 'const doVazio=V8.vazio.materias;', 'materias')
o += escopo('S2', ini + fio + pos, 'const DO_VAZIO=V8.vazio.OSSOS;', 'TIPOS,ESCALAS,OSSOS,NO,Corda,poseK')
o += escopo('S3', mov, 'const VAGO=V8.vazio.VAGO,DO_VAZIO=V8.vazio.MOV,{amostra}=KA;', 'MOV,pose,PENDE')
o += escopo('S4', cdm, '', 'fazCorda')
o += '  const ' + gal + ';\n  V8.mortos={...S1,...S2,...S3,...S4,GALHOS,PE,NOS,Corpo,material};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88yv-mortos-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/mortos'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)): shutil.copy(A + f, D + '/' + f)
print('88yv', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
