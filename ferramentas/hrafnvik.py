#!/usr/bin/env python3
"""Leva Hrafnvik para o jogo. Gera src/v8/16l (corte do fiorde e níveis), 88u (piso e colisão) e 88v (obra), a partir de previas/hrafnvik.
Antes, se a cidade mudou: python3 ferramentas/hrafnvik-chao.py; python3 ferramentas/servidor.py 8765 e abrir /previas/hrafnvik/cidade/assar.html.
Não editar os gerados à mão: mudar a planta ou este arquivo e rodar `python3 ferramentas/hrafnvik.py && python3 build.py`."""
import re, os, shutil
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
s = open('previas/hrafnvik/concept/planta.js', encoding='utf8').read()
# o chão de baixo passa a ser o do jogo, não a cópia da prévia
a = s.index('let P=null,L=null;'); b = s.index('/* eixo do fiorde')
s = s[:a] + 'export const hoje=(X,Z)=>H.baixo(X,Z);\n' + s[b:]
nomes = []
for m in re.finditer(r'export\s+function\s+(\w+)', s): nomes.append(m[1])
def serie(t, i):
    """nomes declarados numa série `const a=…,b=…;`, pulando o que está dentro de parênteses, colchetes e chaves"""
    out = []; n = 0; espera = True
    while i < len(t):
        c = t[i]
        if espera:
            m = re.compile(r'\s*(\w+)\s*=').match(t, i)
            if m: out.append(m[1]); i = m.end(); espera = False; continue
        if c in '([{': n += 1
        elif c in ')]}': n -= 1
        elif c == "'": i = t.index("'", i + 1)
        elif c == '/' and t[i+1] == '*': i = t.index('*/', i) + 1
        elif c == ',' and n == 0: espera = True
        elif c == ';' and n == 0: break
        i += 1
    return out
for m in re.finditer(r'export\s+(?:const|let)\s+', s): nomes += serie(s, m.end())
for m in re.finditer(r'export\s*\{([^}]*)\};?', s): nomes += [x.strip() for x in m[1].split(',')]
s = re.sub(r'export\s*\{[^}]*\};?', '', s); s = re.sub(r'\bexport\s+(?=(?:const|let|function)\b)', '', s)
s = re.sub(r'(?m)^\s*/\*.*?\*/\s*$\n?', '', s)
assert 'alt' in nomes and 'fio' in nomes and 'import' not in s, nomes
T = r"""/* ---------- V8.16l — O FIORDE DE HRAFNVIK ----------
   GERADO por ferramentas/hrafnvik.py a partir de previas/hrafnvik/concept/planta.js: não editar aqui.
   Corta o fiorde, a bancada da cidade e a serra no relevo da ilha. X corre ao longo do fiorde, Z+ é a água; alturas sobre a água. */
{
  const I=V8.ilha,H=V8.hrafnvik={baixo:null},AG=I.MAR,g0=groundH;
  H.baixo=(X,Z)=>{const[x,z]=P.mundo(X,Z);I.semFiorde=1;const h=g0(x,z)-AG;I.semFiorde=0;return h;};
  const P=H.P=(()=>{@PLANTA@
  return{@NOMES@};})();
  /* o corte é caro por ponto: guardado em ladrilhos de 32 por 32, um ponto por metro */
  const X0=-520,X1=420,Z0=-330,Z1=330,N=32,LA=new Map(),lad=(a,b)=>{const k=a*64+b;let t=LA.get(k);if(!t){t=new Float32Array((N+1)*(N+1));for(let j=0;j<=N;j++)for(let i=0;i<=N;i++)t[j*(N+1)+i]=P.alt(X0+a*N+i,Z0+b*N+j);LA.set(k,t);}return t;};
  const alt=H.alt=(X,Z)=>{const u=X-X0,v=Z-Z0,a=u/N|0,b=v/N|0,t=lad(a,b),p=u-a*N,q=v-b*N,i=p|0,j=q|0,f=p-i,g=q-j,k=j*(N+1)+i;return(t[k]*(1-f)+t[k+1]*f)*(1-g)+(t[k+N+1]*(1-f)+t[k+N+2]*f)*g;};
  const den=(X,Z)=>X>X0&&X<X1&&Z>Z0&&Z<Z1,perto=(x,z)=>Math.abs(x-P.O[0])<720&&Math.abs(z-P.O[1])<720;
  H.dentro=(x,z)=>{if(!perto(x,z))return false;const[X,Z]=P.local(x,z);return den(X,Z);};
  /* distância à água do fiorde, com sinal; longe dele, 1e9. A costa da ilha (16j) pergunta aqui */
  I.fiorde=(x,z)=>{if(I.semFiorde||!perto(x,z))return 1e9;const[X,Z]=P.local(x,z);if(!den(X,Z))return 1e9;const f=P.fio(X,Z);return f[0]<60&&f[2]>.02?f[0]:1e9;};
  groundH=(x,z)=>{if(!perto(x,z))return g0(x,z);const[X,Z]=P.local(x,z);return den(X,Z)?alt(X,Z)+AG:g0(x,z);};
  /* a cidade: nada nasce na bancada, na água nem na estrada */
  H.cidade=(x,z,m=0)=>{if(!perto(x,z))return false;const[X,Z]=P.local(x,z);if(!den(X,Z))return false;const q=P.beira(X)-Z;return P.fio(X,Z)[0]<3+m||X>-155-m&&X<238+m&&q>-1&&q<116+m||P.estrada(X,Z)[0]<5+m;};
  V8.hraJ=V8.hraJ||{value:0};
  /* a malha de longe passa por baixo do chão da cidade, que tem o seu próprio nível de longe */
  {const c=I.chaoDe;I.chaoDe=(x,z,st,longe)=>{const h=c(x,z,st);if(!longe||!perto(x,z))return h;const[X,Z]=P.local(x,z);return X>-160&&X<264&&Z>-196&&Z<28?h-14:h;};}
  /* no paredão a pique nada se segura: mato e pedra ali ficavam no ar quando vistos de longe */
  const pique=(x,z)=>H.dentro(x,z)&&Math.hypot(groundH(x+3,z)-groundH(x-3,z),groundH(x,z+3)-groundH(x,z-3))>5.4;
  I.cidade=(x,z)=>H.cidade(x,z,5);
  {const l=I.livre,b=I.bosque;I.livre=(x,z)=>!H.cidade(x,z,2)&&!pique(x,z)&&l(x,z);I.bosque=(x,z)=>H.cidade(x,z,1)||pique(x,z)?0:b(x,z);}
}
"""
open('src/v8/16l-hrafnvik.js', 'w', encoding='utf8').write(T.replace('@PLANTA@', s.strip()).replace('@NOMES@', ','.join(dict.fromkeys(nomes))))
print('16l:', os.path.getsize('src/v8/16l-hrafnvik.js') // 1024, 'KB;', len(set(nomes)), 'nomes')

exec(re.search(r"def serie\(s, i\):.*?(?=plan = )", open('ferramentas/salmoura.py', encoding='utf8').read(), re.S)[0].replace("B + arq", "'previas/hrafnvik/' + arq").replace("def serie", "def serie2").replace("serie(s, m", "serie2(s, m"))
le = lambda p: open(p, encoding='utf8').read()
mol = le('ferramentas/hrafnvik-planta.js'); k = '/*MODULOS*/'; assert mol.count(k) == 1
open('src/v8/88u-hrafnvik.js', 'w', encoding='utf8').write(mol.replace(k, modulo('medidas', 'cidade/medidas.js', re.search(r'export const\{([^}]*)\}=P;', le('previas/hrafnvik/cidade/medidas.js'))[1].split(',')) + modulo('colisao', 'cidade/colisao.js')))
# abrir o pacote e trocar os níveis: o mesmo código de Salmoura
o = le('ferramentas/salmoura-obra.js'); m = le('ferramentas/hrafnvik-obra.js')
def entre(a, b):
    i = o.index(a); return o[i:o.index(b, i)]
abre = entre('  /* ================= ABRIR O PACOTE', '  S.nivel=')
for a, b in (("__pacote('salmoura')", "__pacote('hrafnvik')"), ("V8.salmouraPronta", "V8.hrafnvikPronta"), ("console.error('Salmoura'", "console.error('Hrafnvik'"), ("m.name==='brejo'", "m.isShaderMaterial||m.name==='longe'||m.name==='chao'"), ("m.name='salPre'", "m.name='hraPre'"),
             ("S.mapa&&S.mapa();", "chaoPisa(p,ix,G,M,H);S.solidos();S.escadinhas();"), ("try{raiz.visible=true;", "try{raiz.visible=true;raiz.updateMatrixWorld(true);")):
    assert abre.count(a) == 1, (a, abre.count(a)); abre = abre.replace(a, b)
halo = [l for l in o.split('\n') if l.startswith('  let HA=null;const halo=')]; dire = entre('  const direto=async', '  /* ================= ABRIR O PACOTE'); assert len(halo) == 1
# o que se pisa é o que se vê: os triângulos do chão da cidade
pisa = """  const chaoPisa=(p,ix,G,M,H)=>{for(const e of H.O){if(e.n!=='chão'||e.o.f!==4)continue;for(const[g]of e.L[0]){const q=G[g],t=new Float32Array(q.I*3);for(let j=0;j<q.I;j++)for(let d=0;d<3;d++)t[j*3+d]=p[(q.v+ix[q.i+j])*3+d];S.Q.usaTri(t);}}};
"""
for k, v in (('/*DIRETO*/', dire + pisa), ('/*ABRIR*/', abre), ('/*HALO*/', halo[0])):
    assert m.count(k) == 1, k; m = m.replace(k, v)
open('src/v8/88v-hrafnvik-obra.js', 'w', encoding='utf8').write(m)
os.makedirs('assets/hrafnvik-nova', exist_ok=True); shutil.copy('ferramentas/assados/hrafnvik.bin', 'assets/hrafnvik-nova/obra.bin')
print('88u, 88v;', os.path.getsize('assets/hrafnvik-nova/obra.bin') // 1024, 'KB de obra')
