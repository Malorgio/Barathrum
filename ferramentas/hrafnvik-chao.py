#!/usr/bin/env python3
"""Refaz previas/hrafnvik/concept/dados/chao.bin (o chão da cidade e as folhas de rocha) com o relevo em perto.bin/longe.bin.
Usa o motor de JavaScript do macOS; quatro partes por vez. Uso: python3 ferramentas/hrafnvik-chao.py"""
import os, re, subprocess, tempfile, concurrent.futures as cf
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
JSC = '/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc'
B = 'previas/hrafnvik/concept/'
d = tempfile.mkdtemp()
def le(f): return open(B + f, encoding='utf8').read()
open(d + '/planta.mjs', 'w', encoding='utf8').write(le('planta.js'))
c = le('cidade.js'); a = c.index('/* ================= TERRENO'); b = c.index('export function terreno')
cab = c[c.index('const zq='):a]
open(d + '/cidade.mjs', 'w', encoding='utf8').write(
    "import*as P from './planta.mjs';const{alt,beira,onda,N,STAVE}=P,mix=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};\n" + cab + c[a:b])
def parte(p):
    k, i, n = p; out = f'{d}/c{k}_{i}.txt'
    s = f"""import*as P from './planta.mjs';import*as C from './cidade.mjs';
const f=n=>{{const u=readFile('{os.path.abspath(B)}/dados/'+n,'binary');return new Float32Array(u.buffer.slice(u.byteOffset,u.byteOffset+u.byteLength));}};
P.usa(f('perto.bin'),f('longe.bin'));const H=C.altura({k}),A=C.linhas({k},Math.floor(H*{i}/{n}),Math.floor(H*({i}+1)/{n}));
const u=new Uint8Array(A.buffer),h=[];for(let q=0;q<256;q++)h.push((q<16?'0':'')+q.toString(16));let L=[];for(let q=0;q<u.length;q++){{L.push(h[u[q]]);if(L.length>=65536){{print(L.join(''));L=[];}}}}print(L.join(''));"""
    m = f'{d}/m{k}_{i}.mjs'; open(m, 'w').write(s)
    r = subprocess.run([JSC, '-m', m], capture_output=True, text=True)
    if r.returncode or r.stderr.strip() or 'Exception' in r.stdout[:300]: raise SystemExit((p, r.stdout[:600], r.stderr[:600]))
    return bytes.fromhex(re.sub(r'\s', '', r.stdout))
P = [(0,i,4) for i in range(4)] + [(1,0,2),(1,1,2),(2,0,1),(3,0,1),(4,0,1),(5,0,1)]
with cf.ThreadPoolExecutor(4) as e: L = list(e.map(parte, P))
D = [[441,241],[281,221],[81,81],[281,130],[226,56],[170,26]]
t = b''.join(L); assert len(t) == sum(a*b for a, b in D)*20, (len(t), [len(x) for x in L])
open(B + 'dados/chao.bin', 'wb').write(t); print('chao.bin', len(t)//1024, 'KB')
