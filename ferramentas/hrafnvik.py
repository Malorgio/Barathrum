#!/usr/bin/env python3
"""Gera src/v8/16l-hrafnvik.js (o corte do fiorde e os níveis da cidade) a partir de previas/hrafnvik/concept/planta.js.
Não editar 16l à mão: mudar a planta ou este arquivo e rodar `python3 ferramentas/hrafnvik.py && python3 build.py`."""
import re, os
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
  {const l=I.livre,b=I.bosque;I.livre=(x,z)=>!H.cidade(x,z,2)&&l(x,z);I.bosque=(x,z)=>H.cidade(x,z,1)?0:b(x,z);}
}
"""
open('src/v8/16l-hrafnvik.js', 'w', encoding='utf8').write(T.replace('@PLANTA@', s.strip()).replace('@NOMES@', ','.join(dict.fromkeys(nomes))))
print('16l:', os.path.getsize('src/v8/16l-hrafnvik.js') // 1024, 'KB;', len(set(nomes)), 'nomes')
