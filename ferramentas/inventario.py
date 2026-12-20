"""Cópia instrumentada do jogo: registra toda malha, a forma de origem e a linha que a criou.
Uso: python3 inventario.py SAIDA.html   (depois, na página: __inventario())"""
import re,sys,glob,json
h=open('index.html',encoding='utf8').read()
s=h.index('const T3={');e=h.index('};',s)
inst="""};
{const reg=window.__reg=[],M0=T3.Mesh,I0=T3.InstancedMesh;const on=()=>{const E=Error.stackTraceLimit;Error.stackTraceLimit=14;const s=new Error().stack||'';Error.stackTraceLimit=E;return s;};
T3.Mesh=class extends M0{constructor(g,m){super(g,m);if(g)reg.push([this,on(),g.type,g.parameters]);}};
if(I0)T3.InstancedMesh=class extends I0{constructor(g,m,n){super(g,m,n);if(g)reg.push([this,on(),g.type,g.parameters]);}};}
"""
out=h[:e]+inst+h[e+2:]
open(sys.argv[1],'w',encoding='utf8').write(out)
# mapa linha do html -> arquivo:linha
L=out.split('\n');game=open('game-source.html',encoding='utf8').read();m=re.search(r'<script type="module">(.*?)</script>',game,re.S);g0=game[:m.start(1)].count('\n')+1
mk=out.index(inst)+len(inst);l0=out[:mk].count('\n')+1
mapa=[];n=m.group(1).count('\n')+1;mapa.append(['game-source.html',l0,l0+n-1,g0]);txt=out[mk:]
for p in sorted(glob.glob('src/v8/*.js')):
    t=open(p,encoding='utf8').read().replace('THREE.','T3.');i=out.find(t,mk)
    if i>=0:a=out[:i].count('\n')+1;mapa.append([p,a,a+t.count('\n'),1])
json.dump(mapa,open(sys.argv[1]+'.mapa.json','w'));print(mapa)
