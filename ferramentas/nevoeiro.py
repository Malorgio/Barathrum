#!/usr/bin/env python3
"""Leva a Vila do Nevoeiro e o mosteiro para o jogo. Gera src/v8/16n (planta) e 88w (obra) a partir de previas/nevoeiro-mosteiro.
Antes, se a prévia mudou: python3 ferramentas/servidor.py 8791 e abrir /previas/nevoeiro-mosteiro/leve/assar.html (grava ferramentas/assados/nevoeiro*).
Não editar os gerados à mão: mudar a prévia, os moldes nevoeiro-planta.js e nevoeiro-obra.js ou este arquivo, e rodar isto e python3 build.py."""
import base64, json, os, re, shutil
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
le = lambda p: open(p, encoding='utf8').read()
D = 'previas/nevoeiro-mosteiro/'
def t(s, a, b, n=1):
    assert s.count(a) == n, (s.count(a), a[:90]); return s.replace(a, b)
rec = lambda s, n=2: '\n'.join(' ' * n + l if l else l for l in s.strip().split('\n'))
# ---------- planta ----------
q = le(D + 'planta.js'); q = 'const ORIGEM=[-4000,56,320];\n' + q[q.index('const hyp='):q.index('/* casas que se tocam')]
q = re.sub(r'\bexport ', '', q); assert 'import' not in q
c = le(D + 'trecho/cena.js')
pe = re.search(r'^const TERR=.*$', c, re.M)[0] + '\n' + c[c.index('const pesos='):c.index('const malha=')]
pe = re.sub(r'\bQ\.', '', pe).replace('max(', 'Math.max(').replace('abs(', 'Math.abs(').replace('Math.Math.', 'Math.')
r = json.load(open(D + 'dados/relevo-perto.json')); assert (r['x0'], r['z0'], r['st'], r['nx'], r['nz'], r['k']) == (-4320, -140, 5, 129, 209, 20)
b = bytearray(); v = 0
for h in r['H']:
    d = h - v; v = h; x = d * 2 if d >= 0 else -d * 2 - 1
    while x > 127: b.append(x & 127 | 128); x >>= 7
    b.append(x)
s = le('ferramentas/nevoeiro-planta.js')
for a, x in (('/*PLANTA*/', rec(q)), ('/*PESOS*/', rec(pe)), ('/*RELEVO*/', base64.b64encode(b).decode()), ('/*LUZES*/', json.dumps(json.loads(le('ferramentas/assados/nevoeiro.json'))['luz'], separators=(',', ':')))): s = t(s, a, x)
open('src/v8/16n-nevoeiro.js', 'w', encoding='utf8').write(s)
# ---------- materiais: os de Ferrugal, com a tinta da vila ----------
p = le(D + 'trecho/pecas.js'); i = p.index('const embrulha='); m = p[i:p.index('/* material comum')]
m = t(m, 'v(s);poe(s);', 'v(s);'); m = t(m, ".replace(VELHA,FIM).replace('void main() {',UNI+NEV+'\\nvoid main() {').replace('vA.y*.38','vA.y*nVid')", ".replace('vA.y*.38','vA.y*.16')")
m = t(m, "=>'nv'+k;return m;};", "=>'nev-'+k;m.name=k;return m;};")
a = m.index('export const materiais=async()'); z = m.index("const novo=(k")
m = m[:a] + """const ESC={...FE.ESC};const materiais=async A=>{Object.assign(M,FE.materiais(U,9,[[-42,-41,7]]));const T=FE.FT,L=new THREE.TextureLoader(),le=async(u,c)=>{const x=await L.loadAsync(u);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=8;x.colorSpace=c?THREE.SRGBColorSpace:THREE.NoColorSpace;return x;},tr=b=>Promise.all([le(A[b+'-c'],1),le(A[b+'-n']),le(A[b+'-r'])]);
  const[palha,cant,liso]=await Promise.all([tr('palha'),tr('cant'),tr('liso')]);
  """ + m[z:]
m = t(m, "le(I+'chao'+n+'-c.jpg',1),await le(I+'chao'+n+'-n.jpg')", "le(ILHA_TEX['chao'+n+'-c'],1),await le(ILHA_TEX['chao'+n+'-n'])")
# o solo: sem a névoa da prévia, com a luz das lanternas assada e a borda que se desmancha no chão da ilha
m = t(m, 'new THREE.MeshStandardMaterial({map:a[0],normalMap:a[1],roughness:1})', 'new THREE.MeshStandardMaterial({map:a[0],normalMap:a[1],roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4})')
m = t(m, 'm.onBeforeCompile=s=>{poe(s);Object.assign(s.uniforms,{c2:', 'm.onBeforeCompile=s=>{Object.assign(s.uniforms,{uCam:U.cam,uNoite:U.noite,uLuz:U.luz,c2:')
m = t(m, 'attribute vec4 aA,aG;varying vec4 vA,vG;varying vec3 vM,vN0;', 'attribute vec4 aA,aG;attribute vec2 aL;varying vec2 vL;varying vec4 vA,vG;varying vec3 vM,vN0;')
m = t(m, 'vA=aA;vG=aG;vM=(modelMatrix*vec4(transformed,1.)).xyz;vN0=mat3(modelMatrix)*objectNormal;', 'vA=aA;vG=aG;vL=aL;vM=transformed;vN0=objectNormal;')
m = t(m, "varying vec4 vA,vG;varying vec3 vM,vN0;uniform sampler2D c2", "varying vec2 vL;varying vec4 vA,vG;varying vec3 vM,vN0;uniform vec3 uCam;uniform float uNoite,uLuz;uniform sampler2D c2")
m = t(m, "'+RUI+UNI+NEV)", "'+RUI)"); m = t(m, "float dl=length(vM-cameraPosition);", "float dl=length(vM-uCam);if(vA.y<.99&&n2*.35+n3*.4+hh(floor(vM*7.))*.25>vA.y*1.15)discard;")
m = t(m, ".replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=vA.w;reflectedLight.indirectSpecular*=vA.w;').replace('#include <fog_fragment>',FIM);}", ".replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=vA.w;reflectedLight.indirectSpecular*=vA.w;reflectedLight.indirectDiffuse+=diffuseColor.rgb*(vec3(1.,.46,.15)*vL.x*mix(.4,11.*uLuz,uNoite)+vec3(1.,.52,.20)*vL.y*mix(1.2,10.*uLuz,uNoite));');}")
m = t(m, "customProgramCacheKey=()=>'solo'", "customProgramCacheKey=()=>'nev-solo'"); m = t(m, 'M.solo=m;};', "m.name='solo';M.solo=m;};")
m = t(m, 'vec3(.62,.80,.34);', 'vec3(.42,.50,.24);'); m = t(m, 'vec3(.76,.73,.42);', 'vec3(.55,.51,.31);')  # a relva da prévia era mais clara que o capim do jogo
for x in ('UNI', 'NEV', 'FIM', 'poe(', 'VELHA', 'cameraPosition', 'velho'): assert x not in m, x
RUI = re.search(r'const RUI=`.*?`;', le('src/v8/88g-ferrugal.js'), re.S)[0]
# ---------- ruído em textura e árvores de folha larga ----------
u = le(D + 'leve/ruido.js'); u = u[u.index('const fr='):]; u = t(u, 'textura=THREE=>', 'textura=()=>'); u = t(u, 'textura(THREE)', 'textura()'); u = t(u, 'export const ruidoLeve=(THREE,mats)=>', 'const ruidoLeve=mats=>'); u = t(u, 'let tex;', 'let tex=null;')
g = le(D + 'trecho/mata.js'); av = g[g.index('const pose='):g.index('/* pin = [x,y,z,altura]')]; av = t(av, 'V(', 'V3(', av.count('V('))
lg = re.search(r'for\(const\[x,z,h\]of(\[\[33,40,9\].*?\]\])\)', c)[1]
av += """/* árvores da vila, do pomar e do claustro, nos lugares da prévia */
const arvores=()=>{sem=5;const lg=[],dv=(x,z)=>min(PL.dLinha(PL.ESTRADA,x,z)[0],PL.dLinha(PL.FERRO,x,z)[0],PL.dLinha(PL.LADEIRA,x,z)[0],PL.dLinha(PL.LAGO,x,z)[0]);for(const[x,z,h]of""" + lg + """)if(!N.casa(x,z,.35)&&dv(x,z)>3.5&&N.lado(x,z)<1)lg.push([x,N.alt(x,z)-.1,z,h,.25+.6*R()]);
  for(let i=0;i<4;i++)for(let k=0;k<4;k++){const x=138+k*5+i*.5,z=185+i*6;if(PL.dPoli([[136,182],[156,182],[147,205],[134,211]],x,z)<-1.5)lg.push([x,N.alt(x,z)-.05,z,r_(4.2,5.2),R()*.5]);}{const p=PL.doM(-11.5,18.4);lg.push([p[0],PL.M.y-.2,p[1],7,0]);}
  N.arv=lg.map(q=>[q[0],q[2],q[3]*.034+.1]);const nor=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');};
  const ft=new THREE.MeshStandardMaterial({map:folhaTex(),alphaTest:.4,side:THREE.DoubleSide,roughness:.85,vertexColors:true}),tr=new THREE.MeshStandardMaterial({color:0x4a3d30,roughness:.95});ft.onBeforeCompile=nor;ft.customProgramCacheKey=()=>'nev-folha';ft.userData.v8a=tr.userData.v8a=true;const C=new THREE.Color();
  for(let k=0;k<3;k++){const a=larga(41+k*97,7,2.6),q=lg.filter((_,i)=>i%3===k),ms=q.map(x=>pose(x[0],x[1],x[2],x[3]/7));for(const[geo,mat,cor]of[[a.t,tr],[a.f,ft,1]]){const o=new THREE.InstancedMesh(geo,mat,q.length);ms.forEach((w,i)=>{o.setMatrixAt(i,w);if(cor){const s=q[i][4]||0;o.setColorAt(i,C.setRGB(mix(.8,1.5,s),mix(.95,1,s),mix(.7,.45,s)));}});o.castShadow=o.receiveShadow=true;o.userData.keep=true;o.computeBoundingSphere();raiz.add(o);}}};
"""
av = t(av, 'q=rnd(sd)', 'q=(s=>()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;})(sd)')
o = le('ferramentas/nevoeiro-obra.js')
for a, x in (('/*MATERIAIS*/', rec(RUI + '\n' + m)), ('/*RUIDO*/', rec(u)), ('/*ARVORES*/', rec(av))): o = t(o, a, x)
open('src/v8/88w-nevoeiro.js', 'w', encoding='utf8').write(o)
# ---------- pacote ----------
A = 'assets/nevoeiro-nova/'; os.makedirs(A, exist_ok=True)
for a, x in (('nevoeiro', 'obra'), ('nevoeiro-chao', 'chao'), ('nevoeiro-grade', 'grade')): shutil.copy('ferramentas/assados/' + a + '.bin', A + x + '.bin')
for n, x in (('palha', 'previas/salmoura/trecho/tex/riet_01'), ('cant', 'previas/sete-selos-roma/trecho/tex/sandstone_blocks_05'), ('liso', 'previas/sete-selos-roma/trecho/tex/sandstone_blocks_08')):
    for k in 'cnr': shutil.copy(x + '_' + k + '.jpg', A + n + '-' + k + '.jpg')
os.makedirs('assets/nevoeiro-salas', exist_ok=True)
for a, x in (('nevoeiro-salas', 'obra'), ('nevoeiro-salas-grade', 'grade')): shutil.copy('ferramentas/assados/' + a + '.bin', 'assets/nevoeiro-salas/' + x + '.bin')
print('16n', len(s) // 1024, 'KB; 88w', len(o) // 1024, 'KB')
