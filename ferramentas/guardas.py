"""Leva o escudeiro e o lanceiro da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/destacamento/assar.html: grava ferramentas/assados/guardas/.
Depois este programa e python3 build.py. Gera src/v8/88y6-guardas-corpo.js e assets/guardas/. O chão do posto (16q), o posto (88y7) e a luta (88y8) são escritos à mão.
O esqueleto vem de Gundar; a pose, o aço e o couro, do Cavaleiro (V8.cavaleiro e o pacote dele); os tecidos e a foto de pele, do pacote dos Vazios."""
import json, os, shutil
from cavaleiro_util import le, troca, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'destacamento/'; A = 'ferramentas/assados/guardas/'
base = le(P + 'superficies.js'); base = base[base.index('/* relevo pela tela'):]
base = troca(base, ('const[aC,aN]=aco(),[sC,sN]=sarja(),[eC,eN]=elos(),t=', 'const[aC,aN]=TX.aco,[sC,sN]=TX.sarja,[eC,eN]=TX.elos,t='))
sup = le(Q + 'superficies.js'); a = sup.index('const dado='); b = sup.index('const tela='); sup = sup[:a] + sup[b:]
a = sup.index('export const escudo='); b = sup.index('const peito='); sup = sup[:a] + sup[b:]
sup = troca(sup, ("escudo:escudo()}),e:elos(),es:escudo(),", "escudo:TX.escudo}),e:TX.elos,es:TX.escudo,"),
  ('vec4 ti=texture2D(uEs,vE.xy);', 'vec4 ti=vec4(texture2D(uEs,vec2(vE.x,vE.y*.5)).rgb,texture2D(uEs,vec2(vE.x,vE.y*.5+.5)).g);'))
her = le('previas/chefes/heroi.js'); her = meio(her, 'const lado=', 'export function heroi')
cor = le(Q + 'corpo.js'); cor = cor[cor.index('/* peça que estava solta volta'):]
mov = le(Q + 'movimentos.js')
cai = meio(le(Q + 'cena.js'), 'const CAI=', '\n')
olhos = json.dumps([json.loads(le(A + f'olhos-{i}.json')) for i in (0, 1)])
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(limpa(src)) + '\n    return{' + sai + '};})();\n'
cav = le('src/v8/88y1-cavaleiro-corpo.js'); mat = meio(cav, '  /* o material de Gundar com a névoa', '  const S1=')
o = '/* ---------- GUARDAS DO POSTO: OS CORPOS E O MOVIMENTO ----------\n   Gerado por ferramentas/guardas.py a partir de previas/inimigos/destacamento. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,KA=V8.cavaleiro,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0,{poseC}=KA,q2=Math.SQRT1_2,PI=Math.PI,{abs,max,min,sin,cos,exp}=Math;\n' + mat
o += escopo('S0', base, 'const H=Math.hypot,PI=Math.PI;', 'junta,barro,materias')
o += escopo('S1', sup, 'const{junta,barro}=S0,doCavaleiro=S0.materias;', 'materias')
o += '  const DV=V8.vazio.OSSOS,OSSOS={...KA.OSSOS,mandibula:DV.mandibula,garraE:DV.garraE,escudo:DV.escudo,chapeu:[\'cabeca\',[0,1.70,.012]]};\n'
assert "chapeu:['cabeca',[0,1.70,.012]]" in le(Q + 'corpo.js') and 'ESCALAS=[1.045,1.080]' in le(Q + 'corpo.js')
o += escopo('S2', cor + '\n' + cai, '', 'poseD,prende,CAI')
o += escopo('S3', mov, 'const{GUARDA,PARADO,amostra,mov,DE,passo,respira}=KA,DO_CAVALEIRO=KA.MOV;', 'LUGAR,GE,GL,MOV,pose')
o += '  V8.guarda={...S1,...S2,...S3,OSSOS,Corpo,ESCALAS:[1.045,1.080],OLHOS:' + olhos + ',material};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88y6-guardas-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/guardas'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)):
    if not f.endswith('.json'): shutil.copy(A + f, D + '/' + f)
print('88y6', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
