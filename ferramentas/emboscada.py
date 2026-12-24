"""Leva os Assassinos de Emboscada da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/emboscada/assar.html?so=0, 1 e 2: grava ferramentas/assados/emboscada-jogo/.
Depois este programa e python3 build.py. Gera src/v8/88yc-emboscada-corpo.js e assets/emboscada/. O lugar e a luta (88yd) são escritos à mão.
O esqueleto vem de Gundar; a pose e o couro, do Cavaleiro; os tecidos e a foto de pele, do pacote dos Vazios."""
import json, os, shutil
from cavaleiro_util import le, troca, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'emboscada/'; A = 'ferramentas/assados/emboscada-jogo/'
base = le(P + 'superficies.js'); base = base[base.index('/* relevo pela tela'):]
base = troca(base, ('const[aC,aN]=aco(),[sC,sN]=sarja(),[eC,eN]=elos(),t=', 'const[aC,aN]=TX.aco,[sC,sN]=TX.sarja,[eC,eN]=TX.elos,t='))
sup = le(Q + 'superficies.js'); assert 'const MAO=OSSOS.maoE[1];' in sup  # vai na linha do import, que limpa() tira
cor = le(Q + 'corpo.js'); ini = meio(cor, 'const q2=', 'const abre=async'); pos = cor[cor.index('/* ---- pose ----'):]
mov = le(Q + 'movimentos.js')
cena = le(Q + 'cena.js'); cinza = meio(cena, 'const nasceCinza=', 'let ceu,')
cinza = troca(cinza, ('const nasceCinza=()=>{', 'const nuvem=()=>{let s_=99;const R=()=>(s_=(s_*16807)%2147483647)/2147483647;'), ('semente(99);', ''), ('po=new THREE.Points(g,m);', 'const po=new THREE.Points(g,m);'), ('cena.add(po);', 'return po;'))
olhos = json.dumps([json.loads(le(A + f'olhos-{i}.json')) for i in (0, 1, 2)])
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(limpa(src)) + '\n    return{' + sai + '};})();\n'
cav = le('src/v8/88y1-cavaleiro-corpo.js'); mat = meio(cav, '  /* o material de Gundar com a névoa', '  const S1=')
o = '/* ---------- ASSASSINOS DE EMBOSCADA: OS CORPOS E O MOVIMENTO ----------\n   Gerado por ferramentas/emboscada.py a partir de previas/inimigos/emboscada. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,KA=V8.cavaleiro,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0,{poseC}=KA;\n' + mat
o += escopo('S0', base, 'const H=Math.hypot,PI=Math.PI;', 'junta,barro,materias')
o += escopo('S1', sup, 'const{junta,barro}=S0,doCavaleiro=S0.materias,MAO=KA.OSSOS.maoE[1];', 'materias')
o += escopo('S2', ini + pos + '\n' + cinza, 'const DO_CAVALEIRO=KA.OSSOS,DO_VAZIO=V8.vazio.OSSOS;', 'OSSOS,ESCALAS,LAM,FROUXA,ARMADA,poseE,prende,estica,nuvem')
o += escopo('S3', mov, 'const{PARADO,amostra,mov,DE,passo,respira}=KA,DO_CAVALEIRO=KA.MOV;', 'MOV,GD,PP,EXTRA,rente,corre,VR,CR,VC,CC,VP,TROCA,junto,muda,caido:{...GD[0],...amostra(QK,1.9),nuca:[10,0,0],cabeca:[14,16,10]}')
o += '  V8.emboscada={...S1,...S2,...S3,Corpo,OLHOS:' + olhos + ',material};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88yc-emboscada-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/emboscada'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)):
    if not f.endswith('.json'): shutil.copy(A + f, D + '/' + f)
print('88yc', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
