import sys
sys.argv=['x']; exec(open('cria.py').read())
B="""<!doctype html><meta charset=utf-8><link rel=stylesheet href=ui.css><style>
body{background:#07090b}.a{position:absolute}.bg{position:absolute;inset:-30px;background-size:cover}
.grao{position:absolute;inset:0;opacity:.10;mix-blend-mode:overlay;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.8' numOctaves='2'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E")}
.et{position:absolute;left:72px;top:44px;font-size:19px;line-height:28px;display:flex;gap:30px;color:#8d8675;text-shadow:0 1px 4px #000}.et b{font-weight:400;color:#f6ecd6;border-bottom:1px solid #c69a5b}
.pe{position:absolute;left:72px;right:72px;bottom:30px;display:flex;justify-content:space-between;font-size:18px;line-height:44px;color:#b9af9b;text-shadow:0 1px 4px #000}
.ok{width:260px;text-align:center;font-size:22px;color:#fbf1dc;background:linear-gradient(90deg,transparent,rgba(190,132,66,.42) 22%,rgba(190,132,66,.42) 78%,transparent);border:solid;border-width:1px 0;border-image:linear-gradient(90deg,transparent,#d9ad6c 25%,#d9ad6c 75%,transparent) 1}
.nome{font:400 104px/100px Alegreya;color:#fbf3e1;letter-spacing:-1px;text-shadow:0 3px 26px rgba(0,0,0,.75)}
.fr{font-size:23px;line-height:32px;color:#e6dcc7;text-shadow:0 1px 6px #000}p,.fr{text-wrap:balance}.mal{color:#e0a08e}
</style>"""
def et(n): return "<div class=et>%s</div>"%''.join("<b>%s</b>"%t if i==n else "<span>%s</span>"%t for i,t in enumerate(['Povo','Ofício','Rosto']))
def pe(v,o): return "<div class=pe><span>%s</span><div class=ok>%s</div></div>"%(v,o)
# ---- ofício
ORD=[c[0] for c in C]
def oficio(sel):
    c=next(x for x in C if x[0]==sel);_,n,q,a,bg,bom,mau,it=c;i=ORD.index(sel)
    fila=''
    for j,d in enumerate(ORD):
        on=d==sel;x=812+j*69;h=212
        nm=next(y[1] for y in C if y[0]==d)
        cor='brightness(1.25) saturate(1.1) drop-shadow(0 0 14px rgba(255,170,90,.55))' if on else 'brightness(.03) drop-shadow(0 0 1px rgba(190,206,216,.55))'
        fila+="<img class=a src=q-%s.png style='height:%dpx;left:%dpx;bottom:166px;transform:translateX(-50%%);filter:%s;opacity:%s'>"%(d,h,x,cor,1)
        fila+="<img class=a src=q-%s.png style='height:%dpx;left:%dpx;bottom:166px;transform:translateX(-50%%) translateY(100%%) scaleY(-.42);transform-origin:50%% 0;filter:brightness(.02) blur(2.5px);opacity:.4'>"%(d,h,x)
        fila+="<div class=a style='left:%dpx;width:80px;bottom:128px;text-align:center;font-size:15px;line-height:20px;text-shadow:0 1px 4px #000;color:%s'>%s</div>"%(x-40,'#f6e3bd' if on else '#aaa18e',nm)
    itens=''.join(map(item,it))
    return B+"""<style>.casa{width:58px;height:58px;background:rgba(8,8,8,.45)}.nv{position:absolute;inset:0}</style><body>
<div class=bg style="background-image:url(lagoa.jpg);background-position:center 40%%;filter:brightness(.92) contrast(1.08) saturate(.85)"></div>
<div class=nv style="background:radial-gradient(60%% 26%% at 42%% 66%%,rgba(176,192,200,.42),transparent),linear-gradient(200deg,rgba(6,9,12,.72),transparent 46%%)"></div>
<div class=nv style="z-index:12">%s</div>
<div class=nv style="z-index:11;background:radial-gradient(70%% 9%% at 40%% 92%%,rgba(150,166,174,.25),transparent)"></div>
<div class=nv style="z-index:11;background:radial-gradient(26%% 46%% at 34%% 62%%,rgba(255,158,74,.20),transparent)"></div>
<img class=a src=q-%s.png style="z-index:12;height:1180px;left:420px;top:12px;transform:translateX(-50%%);filter:brightness(1.1) contrast(1.05)">
<div class=nv style="z-index:13;background:radial-gradient(44%% 13%% at 36%% 101%%,rgba(120,134,142,.5),transparent),linear-gradient(transparent 84%%,rgba(6,8,10,.8) 98%%)"></div>
<div class=grao style="z-index:14"></div>
<div style="position:absolute;inset:0;z-index:15">%s
<div class=a style="left:788px;top:132px;width:580px"><div class=nome style="margin-left:-5px">%s</div><div class=fr style="margin-top:20px">%s</div><div class="fr mal" style="margin-top:6px">%s</div>
<div style="display:flex;gap:8px;margin-top:26px">%s</div></div>
<div class=a style="left:0;right:0;bottom:30px;text-align:center;font-size:17px;line-height:44px;color:#b9af9b">Atributos</div>%s</div>"""%(fila,sel,et(1),n,bom,mau,itens,pe('Voltar','Seguir'))
# ---- povo
PV=[('alder','Alder','aldermere','50%','Gente de lavoura, igreja e barro.'),('aure','Aûre','aurelia','42%','Gente de vinho, oliva e pedra clara.'),('hrafir','Hrafir','hrafnvik','30%','Gente de barco, pele e mar frio.'),('rugl','Rugl','ferrugal','52%','Gente de forja, mina e neve.'),('ukhur','Ukhùr','ukhumar','45%','Gente de areia, barro e água guardada.')]
def povo(s):
    x=0;h=''
    for i,(k,n,f,pos,t) in enumerate(PV):
        on=k==s;w=600 if on else 210
        h+="<div class=a style='left:%dpx;top:0;width:%dpx;height:900px;overflow:hidden'><div class=a style='inset:-10px;background:url(%s.jpg) %s 50%%/auto 110%%;filter:%s'></div><div class=a style='inset:0;background:linear-gradient(rgba(5,6,8,.55),transparent 24%%,transparent 48%%,rgba(5,6,8,.93))'></div>"%(x,w,f,pos,'brightness(.8) contrast(1.05)' if on else 'brightness(.5) saturate(.55) blur(1.5px)')
        h+="<img class=a src=q-%s.png style='height:%dpx;left:50%%;top:%dpx;transform:translateX(-50%%);filter:%s'>"%(k,1030 if on else 690,70 if on else 210,'brightness(1.16) contrast(1.05) drop-shadow(0 0 40px rgba(0,0,0,.55))' if on else 'brightness(.62) saturate(.75)')
        h+="<div class=a style='inset:0;background:linear-gradient(transparent 60%%,rgba(5,6,8,.9) 90%%)%s'></div>"%('' if on else ';box-shadow:inset 0 0 50px rgba(0,0,0,.7)')
        h+=("<div class=a style='left:50px;right:50px;bottom:112px;text-align:center'><div class=nome>%s</div><div class=fr style='margin-top:12px'>%s</div></div>"%(n,t)) if on else "<div class=a style='left:0;right:0;bottom:150px;text-align:center;font-size:30px;color:#b5ab97'>%s</div>"%n
        h+='</div>';x+=w
    return B+"<body>"+h+"<div class=grao></div>"+et(0)+pe('Voltar','Seguir')
def rosto():
    L=[('Nome','Aldric'),('Corpo','Homem'),('Porte','Forte'),('Idade','Maduro'),('Rosto','Marcado'),('Pele',None),('Cabelo','Para trás'),('Barba','Cheia'),('Cicatriz','Na face')]
    r=''
    for i,(a,b) in enumerate(L):
        on=i==7
        v="".join("<i style='display:inline-block;width:26px;height:26px;margin-left:9px;background:%s;%s'></i>"%(q,'outline:1.5px solid #f0dfb9;outline-offset:3px' if z==2 else '') for z,q in enumerate(['#d09c77','#c39a7c','#b88a6a','#a97c5e','#8a6148','#6d4a36'])) if b is None else ("<span style='color:#d9ad6c'>‹</span>&ensp;%s&ensp;<span style='color:#d9ad6c'>›</span>"%b if on else b)
        r+="<div style='display:flex;justify-content:space-between;align-items:center;height:58px;padding:0 26px;margin:0 -26px;font-size:%dpx;color:%s;%s'><span>%s</span><span style='display:flex;align-items:center'>%s</span></div>"%(25 if on else 22,'#fbf1dc' if on else '#b9af9b','background:linear-gradient(90deg,transparent,rgba(190,132,66,.34) 14%,rgba(190,132,66,.2) 80%,transparent);' if on else '',a,v)
    return B+"""<body><div class=bg style="background-image:url(lagoa.jpg);filter:blur(13px) brightness(.62)"></div><div class=a style="inset:0;background:radial-gradient(34%% 54%% at 66%% 46%%,rgba(150,170,184,.34),transparent)"></div>
<img class=a src=q-rosto.png style="height:1060px;left:985px;top:0;-webkit-mask:linear-gradient(90deg,transparent 2%%,#000 24%%,#000 80%%,transparent 98%%);transform:translateX(-50%%);filter:brightness(1.1) contrast(1.05)">
<div class=a style="inset:0;background:linear-gradient(90deg,rgba(6,7,9,.9) 18%%,rgba(6,7,9,.5) 38%%,transparent 52%%),linear-gradient(transparent 70%%,rgba(6,7,9,.85))"></div><div class=grao></div>%s
<div class=a style="left:72px;top:170px;width:430px">%s</div>%s"""%(et(2),r,pe('Voltar','Começar'))
for k in ['cavaleiro','coveiro','cacador']: open('of-%s.html'%k,'w').write(oficio(k))
open('pv.html','w').write(povo('hrafir'));open('ro.html','w').write(rosto())
