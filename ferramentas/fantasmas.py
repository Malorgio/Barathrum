"""Leva Memória, Eco e Remorso da prévia para o jogo.
Antes, com o servidor da prévia no ar, abrir /previas/inimigos/fantasmas/assar.html?so=0, 1 e 2: grava ferramentas/assados/fantasmas-jogo/.
Depois este programa e python3 build.py. Gera src/v8/88zi-fantasmas-corpo.js e assets/fantasmas/. Os lugares (16zf, 88zj) e a pena de cada um (88zk) são escritos à mão.
O esqueleto e a pose vêm do Vazio; o pano, do Cavaleiro; couro, sarja, pedra e a foto de pele, dos pacotes que já existem."""
import os, shutil
from cavaleiro_util import le, troca, limpa, meio, rec
P = 'previas/inimigos/'; Q = P + 'fantasmas/'; A = 'ferramentas/assados/fantasmas-jogo/'
base = meio(le(P + 'superficies.js'), '/* relevo pela tela', '/* gravura da borda')
nev = limpa(le(Q + 'nevoa.js')); cor = le(Q + 'corpo.js'); mov = limpa(le(Q + 'movimentos.js'))
ini = troca(meio(cor, 'const q2=', 'export const carregaCorpos'), ('OSSOS={...DO_VAZIO,obj', 'OSSOS={...DO_VAZIO,obj'))
pano = meio(cor, '/* pano fechado em volta', '/* no punho direito')
sol = troca(meio(cor, 'export const solidos=', 'const candeia='), ('const[aC,aN]=aco()', 'const[aC,aN]=TX.aco'))
vida = meio(cor, '/* ---- pose ----', 'export const texturas')
# as cores e os panos de cada um saem do próprio fantasma()
tons = meio(cor, 'const F=C.F=figura(),fo=', 'C.fecha({...M'); panos = meio(cor, 'C.panos=[];const S={', 'C.raiz=V(0,.96,0)')
# o corpo já vem assado: veste() do Corpo faz as malhas e os ossos, aqui entra a névoa
faz = '''const fantasma=(TX,M,q,partes,bordas)=>{const C=new Corpo(OSSOS);for(const n of'ED'){C.polos['braco'+n]=V(0,0,-1);C.polos['coxa'+n]=V(0,0,1);}
  ''' + tons + '''const mats={...M,...Object.fromEntries(Object.keys(G).map(k=>[k,G[k][1]]))};C.veste(partes,mats);
  /* névoa não faz sombra; o que ele guarda faz */C.sombra=C.sombra.filter((h,j)=>{const s=/solido|lapide|cabo/.test(C.longe[j].name);if(!s)C.g.remove(h);return s;});
  {let v=0;const k=[0,0],J=[C.malhas,C.longe],n=bordas.length/4;for(const p of partes){const m=p.P.length/3,b=new Float32Array(m*4);for(let i=0;i<m;i++,v++)for(let s=0;s<4;s++)b[i*4+s]=bordas[s*n+v]/32767*3;J[p.l][k[p.l]++].geometry.setAttribute('aE',new THREE.BufferAttribute(b,4));}}
  for(const h of[...C.malhas,...C.longe])if(G[h.name])veste(h,G[h.name]);
  ''' + panos + '''C.raiz=V(0,.96,0);C.q=q;return C;};'''
mov = troca(mov, ("K=(k,q)=>t=>vive(amostra", "K=(k,q)=>t=>vive(amostra"))
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(limpa(src)) + '\n    return{' + sai + '};})();\n'
mat = meio(le('src/v8/88y1-cavaleiro-corpo.js'), '  /* o material de Gundar com a névoa', '  const S1=')
o = '/* ---------- MEMÓRIA, ECO E REMORSO: O CORPO DE NÉVOA E O MOVIMENTO ----------\n   Gerado por ferramentas/fantasmas.py a partir de previas/inimigos/fantasmas. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,KA=V8.cavaleiro,{V,Corpo,leva,eul,mix,clamp,ss}=G0,{Capa,amostra}=KA,DO_VAZIO=V8.vazio.OSSOS,{poseV}=V8.vazio,U={t:V8.uTime,nev:{value:scene.fog.color},dens:{value:.016}};\n' + mat
o += escopo('S0', base, 'const H=Math.hypot,PI=Math.PI;', 'junta')
o += escopo('S1', nev, '', 'figura,LUA,nevoeira,veste')
o += escopo('S2', ini + '\n' + pano + '\n' + sol + '\n' + faz + '\n' + vida, 'const{junta}=S0,{figura,nevoeira,veste}=S1;', 'OSSOS,ESCALAS,TIPOS,solidos,fantasma,poseF,Ecos,Corrente')
o += escopo('S3', mov, '', 'MOV,M0,E0,R0')
o += '  V8.fantasma={...S1,...S2,...S3,U,material};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88zi-fantasmas-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/fantasmas'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir(A)): shutil.copy(A + f, D + '/' + f)
print('88zi', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
