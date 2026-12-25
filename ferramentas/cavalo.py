"""Leva o Cavalo da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/cavalo/assar.html?t=viagem (e aldeia, carga, guerra) e ?so=abrigo: grava ferramentas/assados/cavalo-jogo/.
Depois este programa e python3 build.py. Gera src/v8/88yk-cavalo-corpo.js e assets/cavalo/. O lugar (16x), o abrigo (88yl) e a montaria (89zl) são escritos à mão.
O esqueleto vem de Gundar; o material com a névoa do mundo, do Cavaleiro; as fotos de couro e madeira, dos pacotes que já existem."""
import base64, json, os, shutil
from cavaleiro_util import le, troca, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'cavalo/'; A = 'ferramentas/assados/cavalo-jogo/'
base = meio(le(P + 'superficies.js'), '/* relevo pela tela', '/* gravura da borda')
sup = limpa(le(Q + 'superficies.js')); cor = limpa(le(Q + 'corpo.js')); mov = limpa(le(Q + 'movimentos.js')); cri = limpa(le(Q + 'crina.js'))
ini = meio(cor, 'export const TIPOS' if 'export const TIPOS' in cor else 'const TIPOS=', 'const PF={}')
fora = meio(cor, 'const PF={}', '/* tronco: [z')
a = fora.index('  if(!PF[t]){const F=exato'); b = fora.index('\n', a); fora = fora[:a] + fora[b + 1:]
T = {t: base64.b64encode(bytes(json.load(open(A + 'pf-' + t + '.json')))).decode() for t in ('viagem', 'aldeia', 'carga', 'guerra')}
fora = troca(fora, ('const PF={};', 'const PF={};for(const[t,b]of Object.entries(' + json.dumps(T) + '))PF[t]=Float32Array.from(atob(b),c=>c.charCodeAt(0)/255*.36);'))
pos = cor[cor.index('const X0=V(1,0,0),E='):]
# a crina usava a névoa da prévia: aqui vale a do mundo
i = cri.index('m.onBeforeCompile=s=>'); f = "ff*ff*.35+ff*.65);}');};"; j = cri.index(f, i) + len(f)
cri = cri[:i] + "m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');};m.customProgramCacheKey=()=>'crina-mundo';m.userData.v8a=true;" + cri[j:]
cab = 'const{sin,cos,min,max,abs,PI,hypot:H}=Math,G=PI/180;'
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(src) + '\n    return{' + sai + '};})();\n'
cav = le('src/v8/88y1-cavaleiro-corpo.js'); mat = meio(cav, '  /* o material de Gundar com a névoa', '  const S1=')
o = '/* ---------- O CAVALO: O CORPO E O MOVIMENTO ----------\n   Gerado por ferramentas/cavalo.py a partir de previas/inimigos/cavalo. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,{V,Corpo,leva,eul,mix,clamp,ss}=G0;\n' + mat
o += escopo('S0', limpa(base), 'const H=Math.hypot,PI=Math.PI;', 'junta')
o += escopo('S1', ini + '\n' + fora + '\n' + pos, cab, 'TIPOS,PATAS,ossos,CRISTA,foraPescoco,poseC')
o += escopo('S2', sup, 'const{junta}=S0,{TIPOS}=S1;', 'PELAGEM,materias')
o += escopo('S3', cri, 'const{TIPOS,CRISTA,foraPescoco}=S1,{PELAGEM}=S2;', 'Crina,Redea')
o += escopo('S4', mov, '', 'MOV,li,lm,mk,mm,frac')
o += '  V8.cavalo={...S1,...S2,...S3,...S4,Corpo,material};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88yk-cavalo-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/cavalo'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)):
    if f.endswith('.bin'): shutil.copy(A + f, D + '/' + f)
print('88yk', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
