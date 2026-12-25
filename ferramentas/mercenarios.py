"""Leva os Mercenários da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/mercenarios/assar.html?so=0, 1, 2 e pouso: grava ferramentas/assados/mercenarios-jogo/.
Depois este programa e python3 build.py. Gera src/v8/88ye-mercenarios-corpo.js e assets/mercenarios/. O chão (16s), o pouso (88yf) e a luta (88yg) são escritos à mão.
O esqueleto vem de Gundar; a pose e o couro, do Cavaleiro; os tecidos e a foto de pele, do pacote dos Vazios."""
import json, os, shutil
from cavaleiro_util import le, troca, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'mercenarios/'; A = 'ferramentas/assados/mercenarios-jogo/'
base = le(P + 'superficies.js'); base = base[base.index('/* relevo pela tela'):]
base = troca(base, ('const[aC,aN]=aco(),[sC,sN]=sarja(),[eC,eN]=elos(),t=', 'const[aC,aN]=TX.aco,[sC,sN]=TX.sarja,[eC,eN]=TX.elos,t='))
sup = le(Q + 'superficies.js'); assert 'const MAO=OSSOS.maoE[1];' in sup  # vai na linha do import, que limpa() tira
cor = le(Q + 'corpo.js'); ini = meio(cor, 'const q2=', 'const abre=async'); pos = cor[cor.index('/* ---- pose ---- a do Cavaleiro'):]
mov = le(Q + 'movimentos.js')
olhos = json.dumps([json.loads(le(A + f'olhos-{i}.json')) for i in (0, 1, 2)])
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(limpa(src)) + '\n    return{' + sai + '};})();\n'
cav = le('src/v8/88y1-cavaleiro-corpo.js'); mat = meio(cav, '  /* o material de Gundar com a névoa', '  const S1=')
o = '/* ---------- MERCENÁRIOS: OS CORPOS E O MOVIMENTO ----------\n   Gerado por ferramentas/mercenarios.py a partir de previas/inimigos/mercenarios. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,KA=V8.cavaleiro,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0,{poseC}=KA;\n' + mat
o += escopo('S0', base, 'const H=Math.hypot,PI=Math.PI;', 'junta,barro,materias')
o += escopo('S1', sup, 'const{junta,barro}=S0,doCavaleiro=S0.materias,MAO=KA.OSSOS.maoE[1];', 'materias,procurado')
o += escopo('S2', ini + pos, 'const DO_CAVALEIRO=KA.OSSOS,DO_VAZIO=V8.vazio.OSSOS;', 'OSSOS,ESCALAS,MACHADO,MACA,ESPADA,poseM,prende')
o += escopo('S3', mov, 'const{PARADO,amostra,mov,DE,passo,respira}=KA,DO_CAVALEIRO=KA.MOV;', 'MOV,GD,PP,LACO,PRATA,anda,corre,VA,CA,VC,CC,junto,muda')
o += '  V8.mercenario={...S1,...S2,...S3,Corpo,OLHOS:' + olhos + ',material};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88ye-mercenarios-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/mercenarios'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)):
    if not f.endswith('.json'): shutil.copy(A + f, D + '/' + f)
print('88ye', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
