"""Leva o Caçador dos Bosques da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/cacador/assar.html: grava ferramentas/assados/cacador-jogo/.
Depois este programa e python3 build.py. Gera src/v8/88y9-cacador-corpo.js e assets/cacador/. O lugar (16r), a tralha e a luta (88ya) são escritos à mão.
O esqueleto vem de Gundar; a pose e o couro, do Cavaleiro; os tecidos e a foto de pele, do pacote dos Vazios."""
import json, os, shutil
from cavaleiro_util import le, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'cacador/'; A = 'ferramentas/assados/cacador-jogo/'
base = le(P + 'superficies.js'); base = base[base.index('/* relevo pela tela'):]
x = 'const[aC,aN]=aco(),[sC,sN]=sarja(),[eC,eN]=elos(),t='; assert base.count(x) == 1
base = base.replace(x, 'const[aC,aN]=TX.aco,[sC,sN]=TX.sarja,[eC,eN]=TX.elos,t=')
sup = le(Q + 'superficies.js')
assert 'const MAO=OSSOS.maoE[1];' in sup  # vai na linha do import, que limpa() tira
cor = le(Q + 'corpo.js'); ini = meio(cor, 'const q2=', 'const abre=async'); pos = cor[cor.index('/* ---- pose ----'):]
mov = le(Q + 'movimentos.js')
olhos = json.dumps(json.loads(le(A + 'olhos.json')))
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(limpa(src)) + '\n    return{' + sai + '};})();\n'
cav = le('src/v8/88y1-cavaleiro-corpo.js'); mat = meio(cav, '  /* o material de Gundar com a névoa', '  const S1=')
o = '/* ---------- CAÇADOR DOS BOSQUES: O CORPO E O MOVIMENTO ----------\n   Gerado por ferramentas/cacador.py a partir de previas/inimigos/cacador. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,KA=V8.cavaleiro,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0,{poseC}=KA;\n' + mat
o += escopo('S0', base, 'const H=Math.hypot,PI=Math.PI;', 'junta,barro,materias')
o += escopo('S1', sup, 'const{junta,barro}=S0,doCavaleiro=S0.materias,MAO=KA.OSSOS.maoE[1];', 'materias')
o += escopo('S2', ini + pos, 'const DO_CAVALEIRO=KA.OSSOS,DO_VAZIO=V8.vazio.OSSOS;', 'OSSOS,ESCALA,FREIO,poseA,estica,poeFlecha,largaArco,giroArco,empunha,naAljava')
o += escopo('S3', mov, 'const{PARADO,amostra,mov,DE,passo,respira}=KA,DO_CAVALEIRO=KA.MOV;', 'MOV,P0,G,AG,VE,CE,VC,CC')
o += '  V8.cacador={...S1,...S2,...S3,Corpo,TAM:.80,OLHOS:' + olhos + ',material};\n}\n'
assert 'export ' not in o and 'import ' not in o and 'TAM=.80;' in cor
open('src/v8/88y9-cacador-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/cacador'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)):
    if not f.endswith('.json'): shutil.copy(A + f, D + '/' + f)
print('88y9', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
