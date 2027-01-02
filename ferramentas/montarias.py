"""Leva as montarias voadoras de teste da prévia para o jogo.
Antes, com o servidor da prévia no ar: /previas/inimigos/montarias/montar.html (esculpe) e assar.html (simplifica) gravam ferramentas/assados/montarias-jogo/.
Depois este programa e python3 build.py. Gera src/v8/88zq-voadoras-corpo.js e assets/montarias/. O voo (89zlv) é escrito à mão."""
import os, shutil
from cavaleiro_util import le, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'montarias/'; A = 'ferramentas/assados/montarias-jogo/'
base = meio(le(P + 'superficies.js'), '/* relevo pela tela', '/* gravura da borda')
car = limpa(le(P + 'carmesim/corpo.js')); cor = limpa(le(Q + 'corpo.js'))
osso = meio(car, 'const lados=', 'const OSSOS=') + meio(cor, '/* ===== esqueletos', '/* ===== carne') + cor[cor.index('/* ===== pose ====='):]
osso = osso.replace('drake:OSD', 'drake:V8.carmesim.OSSOS')
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(src) + '\n    return{' + sai + '};})();\n'
o = '/* ---------- MONTARIAS VOADORAS: CORPO, PELE E MOVIMENTO ----------\n   Gerado por ferramentas/montarias.py a partir de previas/inimigos/montarias. Não editar aqui: mude lá e rode o programa. */\nif(V8.carmesim){\n'
o += '  const G0=V8.gundar,{V,leva,doisOssos,eul,mix,clamp,ss}=G0,{material,Corpo}=V8.carmesim;\n'
o += escopo('S0', limpa(base), 'const H=Math.hypot,PI=Math.PI;', 'junta')
sela = limpa(le(Q + 'sela.js')); sela = sela[sela.index('const peleSela='):]
o += escopo('S1', sela + '\n' + limpa(le(Q + 'superficies.js')), 'const{junta}=S0;', 'UL,materias,tinge,deDrake,deAzul')
o += escopo('S2', osso, 'const PI=Math.PI,H=Math.hypot,{abs,max,min,sin,cos}=Math;', 'OSQ,poseAsa,poseQ')
o += escopo('S3', limpa(le(Q + 'movimentos.js')), '', 'mq,MOVQ,MOVA,emPe')
o += '  V8.voadorasCorpo={...S1,...S2,...S3,Corpo};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88zq-voadoras-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/montarias'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)): shutil.copy(A + f, D + '/' + f)
print('88zq', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
