"""Gera src/v8/16e-aurelia.js (planta) e src/v8/88j-aurelia.js (obra) da Aurelia nova.
Fontes: previas/sete-selos-roma (planta, materiais) e ferramentas/aurelia-*.js.
Antes, se a prévia mudar: python3 ferramentas/servidor.py e abrir /previas/sete-selos-roma/assar/index.html,
que grava ferramentas/assados/aurelia.*; depois este programa e python3 build.py."""
import base64, json, re, shutil
le = lambda p: open(p, encoding='utf8').read()
def t(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:80]); return s.replace(a, b)
P = le('previas/sete-selos-roma/concept/planta.js')
planta = re.sub(r'\bexport ', '', P[P.index('export const N='):P.index('const R=rnd(1907)')]).strip()
D = json.loads(le('ferramentas/assados/aurelia.json'))
grade = base64.b64encode(open('ferramentas/assados/aurelia-grade.bin', 'rb').read()).decode()
# moradas: portas de casas de cada bairro
lar = {k: D['casas'][i]['porta'] for k, i in dict(eufemia=22, vasco=2, bartolomeu=19, honorio=56, genoveva=53, rufino=13, clarisse=47, anselmo=16, tobias=43, iris=20).items()}
passo = t(t(le('ferramentas/aurelia-passo.js'), '/*RUA*/', json.dumps(lar)), '/*LUZES*/', json.dumps(D['luzes']))
s = le('ferramentas/aurelia-planta.js')
s = t(s, '/*PLANTA*/', '\n'.join('  ' + l for l in planta.split('\n')))
s = t(s, '/*COLISAO*/\n/*LUGARES*/', '  const GRADE="' + grade + '";\n' + passo.rstrip())
open('src/v8/16e-aurelia.js', 'w', encoding='utf8').write(s)
# materiais: as contas da prévia, com a luz do jogo
K = le('previas/sete-selos-roma/concept/kit.js'); F = le('previas/sete-selos-roma/trecho/fotos.js'); L = le('previas/sete-selos-roma/trecho/leve.js')
kit = re.sub(r'\bexport ', '', K[K.index('export const GL='):K.index('/* sujeira com causa')])
fotos = re.sub(r'\bexport ', '', F[F.index("const claro="):])
fotos = t(fotos, "d:J+'brown_mud_leaves_01_diff.jpg',r:J+'brown_mud_leaves_01_nor_gl.jpg'", "d:V8_TEX.brown_mud_leaves_01_diff,r:V8_TEX.brown_mud_leaves_01_nor_gl")
fotos = t(fotos, "d:J+'aerial_grass_rock_diff.jpg',r:J+'aerial_grass_rock_nor_gl.jpg'", "d:V8_TEX.aerial_grass_rock_diff,r:V8_TEX.aerial_grass_rock_nor_gl")
fotos = t(fotos, 'const abre=(T,u,cor)', 'const abreFoto=(u,cor)'); fotos = t(fotos, 'abre(T,u,c)', 'abreFoto(u,c)')
fotos = t(fotos, 'async function assaFotos(T,rr,GL,MATS,Q)', 'async function assaFotos(rr)')
fotos = t(fotos, "um(F.d||R+F.f+'_c.jpg',1),um(F.r||R+F.f+'_n.jpg',0),F.f?um(R+F.f+'_r.jpg',0):null", "um(F.d||ATIVO[F.f+'_c'],1),um(F.r||ATIVO[F.f+'_n'],0),F.f?um(ATIVO[F.f+'_r'],0):null")
fotos = t(fotos, 'n:2048', 'n:1024')
fotos = t(fotos, 'for(const k in FOTO){', 'for(const k in FOTO){await folga();')
fotos = t(fotos, 'rr.render(cena,cam)', 'V8.renderCru.call(rr,cena,cam)')
leve = L[L.index('const LADO='):L.index('/* ================= FUNDIR')]
leve = re.sub(r'\bexport ', '', leve)
leve = t(leve, "async function fotos(rr){Object.assign(FT,await assaFotos(T,rr,GL,MATS));return FT;}\n", '')
leve = t(leve, 'function assa(rr){', 'async function assa(rr){Object.assign(FT,await assaFotos(rr));')
leve = t(leve, "for(const k in MATS){if(FT[k])continue;", "for(const k in MATS){if(FT[k]||k==='monte'||k==='agua')continue;await folga();")
leve = t(leve, 'rr.render(cena,cam)', 'V8.renderCru.call(rr,cena,cam)')
leve = leve.replace(',1024]', ',512]').replace(',2048]', ',1024]')
# a luz do céu por vértice vem no quarto canal da cor; as cores vêm pela metade
leve = t(leve, 'attribute float aS;varying float vS;', 'varying float vS;', 3)
leve = leve.replace("'#include <begin_vertex>\\nvS=aS;", "'#include <begin_vertex>\\nvS=color.a;vColor=vec4(color.rgb*2.,1.);")
assert 'aS;' not in leve
fill = "reflectedLight.indirectDiffuse=reflectedLight.indirectDiffuse*vS+diffuseColor.rgb*vec3(.27,.205,.145)*(1.-vS);"
leve = t(leve, fill, "reflectedLight.indirectDiffuse*=mix(vec3(.34,.29,.23),vec3(1.),vS);", 2)
leve = t(leve, 's.uniforms.tV=VENTO;', 's.uniforms.tV=VENTO;s.uniforms.dia=uDia;')
leve = t(leve, "varying float vS;varying vec3 vQ;').replace('#include <normal_fragment_begin>'", "varying float vS;varying vec3 vQ;uniform float dia;').replace('#include <normal_fragment_begin>'")
leve = t(leve, 'outgoingLight+=diffuseColor.rgb*vec3(.34,.27,.13)*.55;', 'outgoingLight+=diffuseColor.rgb*vec3(.34,.27,.13)*.35*dia;')
leve = t(leve, "const folha=m=>{", "const folha=m=>{m.vertexColors=true;")
leve = re.sub(r"\(\)=>'(foto|leve|folha)", r"()=>'aurelia-\1", leve)
m = '\n'.join('  ' + l for l in (kit + '\n' + fotos + '\n' + leve).split('\n'))
m = re.sub(r'(?<![\w.$])T\.(?=[A-Z])', 'THREE.', m)
o = t(le('ferramentas/aurelia-obra.js'), '/*MATERIAIS*/', m.rstrip())
open('src/v8/88j-aurelia.js', 'w', encoding='utf8').write(o)
shutil.copy('ferramentas/assados/aurelia.bin', 'assets/aurelia-nova/obra.bin')
print('16e', len(s) // 1024, 'KB; 88j', len(o) // 1024, 'KB')
