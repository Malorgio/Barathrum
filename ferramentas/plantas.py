"""As plantas das cidades no mapa M (assets/plantas), tiradas do próprio jogo.

  python3 ferramentas/plantas.py roteiro saida.json [cidade ...]   escreve o roteiro de fotos (ferramentas/foto) que desenha cada planta
  python3 ferramentas/plantas.py guarda registro.txt ...           lê o que o roteiro devolveu e grava assets/plantas/*.jpg e quadros.json

Mudou uma cidade: rode o roteiro só dela, guarde e refaça com build.py. O desenho está em src/v8/89zzx-plantas-das-cidades.js.
A cidade precisa estar inteira na tela: OLHOS são pontos de onde o jogo mostra o que esconde de longe."""
import base64, json, os, sys

CIDADES = ['aldermere', 'ferrugal', 'aurelia', 'derradeira', 'ukhumar', 'salmoura', 'hrafnvik', 'nevoeiro', 'teropolitata', 'elysum', 'morviel', 'lumia']
OLHOS = {'derradeira': '[V8.derradeira.mundo(20,30),V8.derradeira.mundo(70,-25),V8.derradeira.mundo(-120,4)]',
         'hrafnvik': '[V8.hrafnvik.P.mundo(-80,-40),V8.hrafnvik.P.mundo(150,20)]'}
FORA = 1e7  # Lumia não tem lugar na ilha: a folha dela fica longe de tudo, para a seta de quem joga não cair nela

def passo(i):
    tela = "let c=document.getElementById('pl_');if(!c){c=document.createElement('canvas');c.id='pl_';c.width=2240;c.height=1400;c.style.cssText='position:fixed;inset:0;width:100vw;height:100vh;z-index:99999';document.body.appendChild(c);}const g=c.getContext('2d');"
    fim = "let r;try{while(!(r=G.next()).done);}catch(e){return 'ERRO '+e.stack.slice(0,400)}const V=r.value;return JSON.stringify({q:{x0:+V.x0.toFixed(2),z0:+V.z0.toFixed(2),sc:+V.sc.toFixed(4)},url:c.toDataURL('image/jpeg',.84)})"
    if i == 'lumia': return {'n': i, 't': 400, 'js': "const P=V8.mapa.plantas;" + tela + "const G=P.lumia(g);" + fim}
    nova = "const T=V8.%s,mc=V8.montaChao;V8.montaChao=1;for(let k=0;k<700&&!T.pronta;k++)await w2(500);V8.montaChao=mc;if(!T.pronta)return 'nao montou '+T.erro;T.raiz.visible=true;T.raiz.traverse(o=>{o.visible=true;});" % i if i in ('teropolitata', 'elysum') else ''
    return {'n': i, 't': 400, 'js': "const P=V8.mapa.plantas,v=P.quadro('%s');if(!v)return 'sem contorno';teleport('vila',v.c[0],v.c[1],0,true);await w2(2500);for(let k=0;k<600;k++){if((V8.obras||[]).filter(o=>(o.zona||'vila')==='vila'&&o.perto(...v.c)).every(o=>o.pronta()))break;await w2(500);}const falta=(V8.obras||[]).filter(o=>(o.zona||'vila')==='vila'&&o.perto(...v.c)&&!o.pronta()).length,quebrou=(V8['%s']||{}).erro;if(falta||quebrou)return 'nao montou: faltam '+falta+' '+(quebrou||'');await w2(1500);%sconst X=[];for(const o of %s){teleport('vila',o[0],o[1],0,true);await w2(3500);const G=V8.mapa.mede(v);let r;while(!(r=G.next()).done);X.push(r.value);}" % (i, i, nova, OLHOS.get(i, '[]')) + tela + "const G=P.levanta('%s',g,X);" % i + fim}

if sys.argv[1] == 'roteiro':
    json.dump({'antes': 2500, 'passos': [{'n': 'ini', 't': 200, 'js': "window.w2=ms=>new Promise(r=>setTimeout(r,ms));window.__er=[];addEventListener('error',e=>__er.push(e.message));return 1"}]
               + [passo(i) for i in sys.argv[3:] or CIDADES] + [{'n': 'fim', 't': 100, 'js': 'return JSON.stringify(__er.slice(0,4))'}]}, open(sys.argv[2], 'w'))
else:
    os.makedirs('assets/plantas', exist_ok=True); f = 'assets/plantas/quadros.json'
    Q = json.load(open(f)) if os.path.exists(f) else {}
    for a in sys.argv[2:]:
        for l in open(a, encoding='utf8'):
            p = l.rstrip('\n').split(' ', 2)
            if len(p) < 3 or p[1] not in CIDADES: continue
            if not p[2].startswith('{'): print(p[1], p[2][:200]); continue
            d = json.loads(p[2]); q = d['q']
            if p[1] == 'lumia': q['x0'] += FORA; q['z0'] += FORA
            Q[p[1]] = q; b = base64.b64decode(d['url'].split(',', 1)[1]); open('assets/plantas/%s.jpg' % p[1], 'wb').write(b); print(p[1], len(b) // 1024, 'KB')
    json.dump({k: Q[k] for k in CIDADES if k in Q}, open(f, 'w'), separators=(',', ':'))
