import json,re,html,base64,sys,os,subprocess
S=(sys.argv[1] if len(sys.argv)>1 else '.')+'/'  # pasta com saida.txt, o que o roteiro.json imprime pela fila.sh
J=[];CH=None;ini=None
for l in open(S+'saida.txt',encoding='utf8'):
    m=re.match(r'>> \S+ (FICHAS|CHAVES) (.*)',l)
    if m: 
        if m[1]=='FICHAS': J+=json.loads(m[2])
        else: CH=json.loads(m[2])
    elif l.startswith('>> ini '): ini=json.loads(l[7:])
N={}
for l in []:
    m=re.match(r'>> \S+ FICHAS (.*)',l)
    if m:N={o['k']:o for o in json.loads(m[1])}
J=[N.get(o['k'],o) for o in J]
for o in J:
    if o['k'][6:] in('amolar','oleo','pregos','arame','carvao','isqueiro','caixaFogo') and o['k'].startswith('k:con_') and 'Borin, o Ferreiro' not in o['vende']:o['vende'].append('Borin, o Ferreiro')
src=open('src/v8/89zv-carga-item.js',encoding='utf8').read()
G=src[src.index('const GUER='):src.index('let mem=')]
GUER={a:(b,c) for a,b,c in re.findall(r"\['([^']+)','([^']+)','([^']+)'\]",G)}
hb=open('src/v8/89d-herbario.js',encoding='utf8').read();hb=hb[hb.index('const H={'):hb.index('const GEMEA')]
HB={}
for ln in hb.split('\n')[1:]:
    m=re.match(r"\s*(\w+):\[(.*)\][,}]",ln)
    if m:
        q=[x.replace("\\'","'") for x in re.findall(r"'((?:[^'\\]|\\.)*)'",m[2])];assert len(q)==5,(m[1],len(q));HB[m[1]]=q
assert len(HB)==12,len(HB)
for o in J:
    if o['k'].startswith('g:') and o['k'][2:] in HB:
        q=HB[o['k'][2:]];o['L']+=[['Faz',q[2]],['Cuidado',q[3]],['Colhe-se',q[4]]]
e=html.escape
kg=lambda v:'sem peso' if not v else (('%.2f'%v).rstrip('0').rstrip('.').replace('.',',')+' kg')
FORA={'Peso','Vale','Conserva','Validade','Estado','Quantos','Origem','Agora'}
def ordem(o):
    c=o['cat'];s=o.get('slot','')
    if o['k'].startswith('k:esc_'):return 'Escudos'
    if c=='armas':return 'Armas'
    if c=='armadura':return 'Armaduras de corpo'
    if o['k'].startswith('k:esc_'):return 'Escudos'
    if c=='veste':return 'Roupas, peças e adornos'
    return {'comida':'Comida e bebida','cura':'Cura','munição':'Munição','ofício':'Ofício e materiais','mercadoria':'Mercadorias','erva':'Ervas e preparos','remédio':'Cura'}.get(c,c.capitalize())
CATS=['Armas','Escudos','Armaduras de corpo','Roupas, peças e adornos','Comida e bebida','Cura','Ervas e preparos','Munição','Ofício e materiais','Mercadorias']
COR={'Comum':'#b9ae95','Incomum':'#6fb583','Raro':'#7fa6e6','Épico':'#e39a4c','Único':'#e0505f'}
itens=[o for o in J if 'nome' in o and not o['natural']]
nat=[o['nome'] for o in J if o.get('natural')]
grupos={}
for o in itens: grupos.setdefault(ordem(o),[]).append(o)
for c in grupos:
    if c not in CATS: CATS.append(c)
RO=['Comum','Incomum','Raro','Épico','Único']
def icone(n):
    p='assets/itens/%s.png'%n
    if not os.path.exists(p):return None
    t=S+'ic-'+n+'.png';subprocess.run(['sips','-Z','220',p,'--out',t],check=True,stdout=subprocess.DEVNULL)
    return 'data:image/png;base64,'+base64.b64encode(open(t,'rb').read()).decode()
def card(o):
    L=[(a,b) for a,b in o.get('L',[]) if a not in FORA and b]
    vis=[('Peso',kg(o['kg'])),('Valor',str(round(o['valor']))+' Lume' if o['valor'] else 'sem preço')]
    ex=[]
    if o.get('dura'):ex.append(('Dura','%d dia%s até passar do ponto'%(o['dura'],'' if o['dura']==1 else 's')))
    if o.get('pilha',1)>1:ex.append(('Pilha','até %d'%o['pilha']))
    if o['vende']:ex.append(('Quem vende',', '.join(dict.fromkeys(o['vende']))))
    if o['compra']:ex.append(('Quem compra',', '.join(dict.fromkeys(o['compra']))))
    if o['carga']:ex.append(('Tela de carga',', '.join(o['carga'])))
    L=[(a,re.sub(r'(?<=\d)\.(?=\d)',',',re.sub(r'(\S) média ',r'\1, média ',b))) for a,b in L]
    dl=''.join('<dt>%s</dt><dd>%s</dd>'%(e(a),e(b)) for a,b in L+ex)
    sub=o['rarN']+((' · '+o['slot'].lower()) if o.get('slot') else '')
    gu=GUER.get(o['k']);g='<p class="gu"><b>%s.</b> %s</p>'%(e(gu[0]),e(gu[1])) if gu else ''
    # raros: o modelo fotografado no jogo, perto e no chão (recortes feitos por recorta.py)
    a,b=o['k'].split(':');mo=[ 'previas/itens/modelos/%s_%s-%s.jpg'%(a,b,q) for q in('mao','chao')];mo=[p for p in mo if os.path.exists(p)]
    # nos raros a imagem é o ícone aprovado; nos demais, a do jogo, e o ícone pintado quando o jogo não a devolveu
    ic=icone(a+'_'+b) if mo or not o.get('img') else None
    if ic:o['img']=ic
    im='<img class="ic" src="%s">'%o['img'] if o.get('img') else '<div class="sem">sem imagem no jogo</div>'
    if mo:im+='<div class="mo">%s</div>'%''.join('<img src="data:image/jpeg;base64,%s">'%base64.b64encode(open(p,'rb').read()).decode() for p in mo)
    return '<article><div class="e">%s<div class="pv">%s</div></div><div class="d"><h3>%s</h3><p class="r" style="color:%s">%s</p><p class="fl">%s</p><dl>%s</dl>%s</div></article>'%(im,''.join('<div><span>%s</span>%s</div>'%v for v in vis),e(o['nome']),COR[o['rarN']],e(sub),e(o['fl']),dl,g)
b64=lambda p:base64.b64encode(open(p,'rb').read()).decode()
sec=[];tot=0
for c in CATS:
    L=grupos.get(c)
    if not L:continue
    L.sort(key=lambda o:((o.get('slot') or ''),RO.index(o['rarN']),o['valor']) if c.startswith('Roupas') else (RO.index(o['rarN']),o['valor'],o['nome']))
    tot+=len(L);sec.append((c,len(L),''.join(map(card,L))))
kv=''
if CH and CH['o']:
    kv='<section data-c="Chaves e lembranças"><h2>Chaves e lembranças</h2>'+''.join('<article><div class="e">%s</div><div class="d"><h3>%s</h3><p class="r">resto de missão antiga, não se vende</p><p class="fl">%s</p></div></article>'%('<img class="esc" src="%s">'%q['u'] if q['u'] else '',e(q['nome']),e(q.get('d') or '')) for q in CH['o'])+'</section>'
idx=''.join('<li><span>%s</span><i data-pg="%s"></i><b>%d</b></li>'%(e(c),e(c),n) for c,n,_ in sec)
H='''<!doctype html><html lang="pt-BR"><meta charset="utf8"><title>Barathrum: catálogo de itens</title><style>
@font-face{font-family:Cinzel;src:url(data:font/woff2;base64,%s)}@font-face{font-family:Alegreya;src:url(data:font/woff2;base64,%s)}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{background:#0f0d0b;color:#cfc4ac;font:9.4pt/1.32 Alegreya,serif;-webkit-print-color-adjust:exact}
.pg{width:210mm;height:297mm;padding:13mm 11mm 12mm;position:relative;overflow:hidden;page-break-after:always;background:#0f0d0b}
.pg:last-child{page-break-after:auto}.cab{font:600 17pt Cinzel;color:#e2d5b6;height:11mm;letter-spacing:.04em}.cab small{font:9pt Alegreya;color:#8d8169;letter-spacing:0;margin-left:3mm}
.pe{position:absolute;bottom:5.5mm;left:11mm;right:11mm;display:flex;justify-content:space-between;font-size:8pt;color:#7d725d}
.li{display:flex;gap:5mm;margin-bottom:4.5mm}article{width:91.5mm;display:flex;gap:3.5mm;border-top:.25mm solid #3a3226;padding-top:2.5mm}
.e{width:34mm;flex:none}.e img{width:34mm;height:34mm;display:block}.e .ic{background:radial-gradient(#4a4034,#241f1a 60%%,#0d0b0a)}.e .mo{display:flex;gap:1mm;margin-top:1mm}.e .mo img{width:16.5mm;height:15.5mm;object-fit:cover}.sem{height:34mm;background:#1b1713;display:flex;align-items:center;justify-content:center;font-size:8pt;color:#7d725d}
.pv{display:flex;justify-content:space-between;margin-top:1.6mm;font:600 9.6pt Alegreya;color:#e2d5b6}.pv span{display:block;font:7.6pt Alegreya;color:#8d8169}
.d{flex:1;min-width:0}h3{font:600 11pt/1.15 Cinzel;color:#eadfc3}.r{font-size:8.6pt;margin:.5mm 0 1mm}.fl{font-style:italic;color:#d9ceb4;margin-bottom:1.6mm}
dl{display:grid;grid-template-columns:19mm 1fr;gap:.35mm 2mm;font-size:8.6pt;line-height:1.25}dt{color:#8d8169}dd{color:#cfc4ac}.gu{margin-top:1.6mm;font-size:8.6pt;color:#a99b80}
.capa{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}.capa .bg{position:absolute;inset:0;width:100%%;height:100%%;object-fit:cover;filter:brightness(.62) saturate(.75)}
.capa>*{position:relative}.capa h1{font:600 38pt Cinzel;color:#eadfc3;letter-spacing:.12em}.capa h2{font:14pt Alegreya;color:#cfc4ac;margin-top:4mm}
ul{list-style:none;margin-top:4mm;max-width:130mm}li{display:flex;align-items:baseline;gap:4mm;padding:1.7mm 0;border-bottom:.2mm solid #2c261d;font-size:12pt}li span{flex:1}li b{width:14mm;text-align:right;color:#e2d5b6}li i{font-style:normal;color:#8d8169;font-size:9.5pt}
.nota{max-width:150mm;margin-top:9mm;color:#a99b80;font-size:10.5pt}.nota p{margin-bottom:2.4mm}#f{position:absolute;left:-400mm;top:0}section h2{display:none}</style><body>
<div class="pg capa"><img class="bg" src="data:image/jpeg;base64,%s"><h1>BARATHRUM</h1><h2>Catálogo de itens<br>%d itens, versão de 2 de janeiro de 2027</h2></div>
<div class="pg" id="ind"><div class="cab">Índice</div><ul>%s</ul><div class="nota">%s</div></div><div id="f">%s%s</div>
<script>window.pagina=async()=>{await document.fonts.ready;const mm=document.getElementById('ind').offsetHeight/297,cab=11*mm,util=(297-13-12)*mm-cab;let n=2;const pes=[];
for(const s of [...document.querySelectorAll('#f section')]){const A=[...s.querySelectorAll('article')],nome=s.dataset.c;let P=null,y=0,pri=0;const nova=()=>{P=document.createElement('div');P.className='pg';P.innerHTML='<div class="cab">'+nome+(pri?'<small>continuação</small>':'')+'</div><div class="pe"><span>Barathrum, catálogo de itens</span><span>'+(++n)+'</span></div>';document.body.appendChild(P);y=0;if(!pri){pri=n;const i=[...document.querySelectorAll('[data-pg]')].find(e=>e.dataset.pg===nome);if(i)i.textContent='página '+n;}};nova();
for(let i=0;i<A.length;i+=2){const r=document.createElement('div');r.className='li';r.append(...A.slice(i,i+2));P.appendChild(r);const h=r.offsetHeight+4.5*mm;if(y+h>util&&y>0){nova();P.appendChild(r);}y+=h;}}
document.getElementById('f').remove();const ov=[...document.querySelectorAll('.pg')].filter(p=>[...p.querySelectorAll('article')].some(a=>a.getBoundingClientRect().bottom>p.getBoundingClientRect().bottom-9*mm)).length;return JSON.stringify({paginas:n,estouram:ov,fichas:document.querySelectorAll('article').length});};</script></body></html>'''
nota='<p>Fichas, pesos, valores e imagens tirados do jogo publicado hoje, com ele rodando. A imagem é a mesma peça que a tela de carga e a bolsa mostram. Nas armas, nos adornos e nos escudos com modelo refeito, a imagem grande é o ícone e as duas pequenas são fotos do modelo no jogo: de perto e no chão.</p><p>O valor é o de referência, em Lume, sem a variação de estação, estoque e vendedor. Os números de arma e armadura não contam sua Força nem o desgaste.</p><p>“Tela de carga” diz em que viagens a peça pode aparecer. As ervas estão com o nome que se aprende no herbário.</p><p>Onze preparos de erva e o remédio ainda dividem o mesmo frasco como desenho. A erva seca usa o desenho da fresca.</p>'
H=H%(b64('previas/itens/fontes/cinzel.woff2'),b64('previas/itens/fontes/alegreya.woff2'),b64('assets/telas/lugares/lagoa.jpg'),tot+(len(CH['o']) if CH else 0),idx,nota,''.join('<section data-c="%s">%s</section>'%(e(c),x) for c,n,x in sec),kv)
open(S+'cat.html','w',encoding='utf8').write(H)
print('ini',ini);print('lidos',len(J),'no pdf',tot,'naturais',nat,'chaves',[q['nome'] for q in CH['o']] if CH else None)
print({c:n for c,n,_ in sec});print('erros',[(o['k'],o.get('erro'),o.get('ef')) for o in J if o.get('erro') or o.get('ef')])
print('sem img',[o['k'] for o in itens if not o.get('img')],'vazias',[o['k'] for o in itens if o.get('cheio',1)<.015],'icone',[o['k'] for o in itens if o.get('fonte')=='icone'])
print('sem peso',[o['nome'] for o in itens if not o['kg']],'sem preco',[o['nome'] for o in itens if not o['valor']],'sem texto',[o['nome'] for o in itens if not o['fl']])
from collections import Counter
print('nome repetido',[(n,[o['k'] for o in itens if o['nome']==n]) for n,q in Counter(o['nome'] for o in itens).items() if q>1])
