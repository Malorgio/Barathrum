"""Leva o Cavaleiro Errante da prévia para o jogo.
Antes, com python3 previas/inimigos/servidor.py no ar, abrir /previas/inimigos/assar.html: grava ferramentas/assados/cavaleiro/.
Depois este programa e python3 build.py. Gera src/v8/88y1-cavaleiro-corpo.js e assets/cavaleiro/. A luta (88y2) é escrita à mão.
O esqueleto e o material de base são os de Gundar (V8.gundar, em 88i3)."""
import os, re, shutil
le = lambda p: open(p, encoding='utf8').read()
def troca(s, *pares):
    for a, b in pares:
        assert s.count(a) == 1, (s.count(a), a[:80]); s = s.replace(a, b)
    return s
def limpa(s):
    s = re.sub(r'^import .*$', '', s, flags=re.M); s = re.sub(r'^Object\.assign\(ESC.*$', '', s, flags=re.M)
    return re.sub(r'\bexport (?=const|let|class|function|async)', '', s)
def meio(s, a, b): i = s.index(a); return s[i:s.index(b, i)]
rec = lambda s: '\n'.join('    ' + l for l in s.strip().split('\n'))
P = 'previas/inimigos/'
sup = le(P + 'superficies.js'); sup = sup[sup.index('/* relevo pela tela'):]
sup = troca(sup, ('const[aC,aN]=aco(),[sC,sN]=sarja(),[eC,eN]=elos(),t=', "const[aC,aN]=TX.aco,[sC,sN]=TX.sarja,[eC,eN]=TX.elos,t="),
  ('vec4 b=texture2D(tBr,q);', 'vec4 b=vec4(texture2D(tBr,vec2(q.x,q.y*.5)).rgb,texture2D(tBr,vec2(q.x,q.y*.5+.5)).g);b.a*=.74;b.rgb*=.72;'),
  ("corda:mt('corda','canhamo',{e:.10,ganho:.6,sat:.6,rel:1.2,modo:'pano',sujo:0}),pele:mt('pele','couro',{e:.5,ganho:4.0,sat:.3,tinta:[1.08,.90,.78],rel:.3}),barba:mt('barba','feltro',{e:.12,ganho:.10,sat:.3,rel:1.4,modo:'pano',sujo:0}),", ''),
  ('breu:new THREE.MeshBasicMaterial({color:0x020202}),', "breu:Object.assign(new THREE.MeshBasicMaterial({color:0x020202}),{userData:{v8a:true}}),pedra:mt('pedra','pedra',{e:1.7,ganho:.62,sat:.6,rel:1.1}),"))
her = le('previas/chefes/heroi.js'); her = meio(her, 'const lado=', 'export function heroi')
cav = le(P + 'cavaleiro.js')
cav = her + cav[cav.index('export const ESCALA'):cav.index('/* ---- chapa batida')] + "const INV=(()=>{const Be=OSSOS.anteE[1],Ne=OSSOS.maoE[1];return " + meio(cav, 'new THREE.Matrix4().makeBasis(V(-q2,q2,0),V(0,0,1),V(q2,q2,0)).setPosition(mix(Be[0]', ';') + ";})();\n" + cav[cav.index('/* ---- pose ----'):]
capa = le(P + 'capa.js'); mov = le(P + 'movimentos.js')
def escopo(nome, src, usa, sai): return '  const ' + nome + '=(()=>{' + usa + '\n' + rec(limpa(src)) + '\n    return{' + sai + '};})();\n'
o = '/* ---------- CAVALEIRO ERRANTE: O CORPO E O MOVIMENTO ----------\n   Gerado por ferramentas/cavaleiro.py a partir de previas/inimigos. Não editar aqui: mude lá e rode o programa. */\n{\n'
o += '  const G0=V8.gundar,{V,Corpo,leva,doisOssos,eul,mix,clamp,ss}=G0;\n'
o += '''  /* o material de Gundar com a névoa do mundo aberto no lugar da névoa da câmara dele */
  const material=(n,op)=>{const m=G0.material(n,op),f=m.onBeforeCompile,k=m.customProgramCacheKey();m.onBeforeCompile=s=>{f(s);s.uniforms.uAmb={value:new THREE.Color(0,0,0)};s.uniforms.uAmb2={value:new THREE.Color(0,0,0)};const a=s.fragmentShader.indexOf('{float ff=1.-exp(-length(vW-cameraPosition)*uDens);'),fim='ff*ff*.35+ff*.65);}',b=s.fragmentShader.indexOf(fim,a);if(a<0||b<0)throw Error('névoa do material');s.fragmentShader=s.fragmentShader.slice(0,a)+'#include <fog_fragment>'+s.fragmentShader.slice(b+fim.length);};m.customProgramCacheKey=()=>k+'-mundo';m.userData.v8a=true;return m;};\n'''
o += escopo('S1', sup, 'const H=Math.hypot,PI=Math.PI;', 'materias')
o += escopo('S2', cav, 'const q2=Math.SQRT1_2,PI=Math.PI,G=PI/180,H=Math.hypot,abs=Math.abs,max=Math.max,min=Math.min;', 'ESCALA,OSSOS,INV,poseC')
o += escopo('S3', capa, '', 'Capa,abas')
o += escopo('S4', mov, '', 'GUARDA,PARADO,MOV,pose,passo,respira,soma,amostra')
o += '  V8.cavaleiro={...S1,...S2,...S3,...S4,Corpo,V,eul,mix,clamp,ss,desempacota:G0.desempacota,relogio:G0.U.t};\n}\n'
assert 'export ' not in o and 'import ' not in o
open('src/v8/88y1-cavaleiro-corpo.js', 'w', encoding='utf8').write(o)
D = 'assets/cavaleiro'; os.makedirs(D, exist_ok=True)
for f in sorted(os.listdir('ferramentas/assados/cavaleiro')): shutil.copy('ferramentas/assados/cavaleiro/' + f, D + '/' + f)
print('88y1', len(o) // 1024, 'KB; assets', sum(os.path.getsize(D + '/' + f) for f in os.listdir(D)) // 1024, 'KB')
