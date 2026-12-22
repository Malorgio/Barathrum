"""Monta o jogo com a prévia do ambiente da ilha, SEM tocar no jogo: lê build.py, acrescenta os módulos desta pasta antes de 90-fim.js
e grava só no caminho pedido. Uso (da raiz do repo): python3 previas/ilha-ambiente/monta.py SAIDA.html"""
import base64,glob,json,sys
A='previas/ilha-ambiente/';b=open('build.py',encoding='utf8').read()
def troca(a,n):
    global b;assert b.count(a)==1,a;b=b.replace(a,n)
troca("for out in ('index.html', 'mac/app/index.html'):","for out in (SAIDA,):")
troca("print('index.html + mac/app/index.html:'","print(SAIDA")
troca("for p in sorted(glob.glob('src/v8/*.js')))","for p in LISTA)")
troca("v8 += '\\n'.join(","v8 += EXTRA + '\\n'.join(")
tex={p.split('/')[-1][:-4]:'data:image/jpeg;base64,'+base64.b64encode(open(p,'rb').read()).decode() for p in sorted(glob.glob(A+'tex/*.jpg'))}
src=sorted(glob.glob('src/v8/*.js'));k=next(i for i,p in enumerate(src) if p.endswith('90-fim.js'))
exec(compile(b,'build.py','exec'),{'SAIDA':sys.argv[1],'LISTA':src[:k]+sorted(glob.glob(A+'src/*.js'))+src[k:],'EXTRA':'const ILHA_TEX='+json.dumps(tex)+',ILHA_MOD="'+base64.b64encode(open(A+'modelos.bin','rb').read()).decode()+'";\n'})
