import os,json,sys
U='/private/tmp/claude-501/s/276587683249/scratchpad/ui/'
AT=['Vigor','Fôlego','Força','Agilidade','Percepção','Inteligência','Carisma','Sorte']
C=[
('cavaleiro','Cavaleiro','Serviu a uma casa que caiu.',[14,13,14,7,7,8,11,6],'f-aldermere','Aguenta golpe de frente e veste ferro sem arrastar o pé.','Esquiva mal e enxerga pouco. De longe, é alvo.',['w_gladio','k_esc_redondo','a_camisaMalha','k_con_oleo','c_bandage:2','c_food:2']),
('guerreiro','Guerreiro','Lutou por soldo.',[13,12,15,10,8,6,8,8],'f-estrada','Bate mais forte que os outros no primeiro dia.','Não sabe tratar ferida nem consertar o que quebra.',['w_machadinha','k_esc_broquel','a_couro','k_con_amolar','c_bandage:3','k_con_carneSeca:2']),
('cacador','Caçador','Viveu do mato.',[10,12,9,12,15,8,6,8],'f-lagoa','Acerta de longe e acha o ponto fraco.','Sem escudo. Se o bicho chega perto, corre.',['w_arco','m_arrows:20','a_couro','p_capuz','k_armadilha','k_con_carneSeca:3']),
('ladrao','Ladrão','Entrou onde não devia.',[8,11,7,15,12,8,8,11],'f-nevoeiro','Esquiva bem e acha o que os outros deixam passar.','Três golpes e cai.',['w_punhal','a_cordame','p_capaChuva','k_con_corda','k_con_velaSebo:3','hud/saco:30']),
('penitente','Penitente','Carregou o ferro da fé.',[15,11,13,7,7,11,10,6],'f-cripta','Tem mais vida que todos e demora a adoecer.','Lento. Todo golpe custa fôlego que ele não tem.',['w_clava','k_esc_barril','a_acolchoada','k_con_velaCera:3','c_bandage:2','c_food']),
('coveiro','Coveiro','Enterrou os outros.',[12,14,13,8,9,9,5,10],'f-lagoa','Cava, carrega e anda o dia todo.','Ninguém gosta de falar com ele. Paga mais caro.',['w_pa','a_trapos','p_luvasCouro','k_con_lamparina','k_con_corda','c_food:2']),
('druida','Druida','Conhecia o bosque.',[12,12,8,9,13,13,6,7],'f-estrada','Sabe que erva cura e qual mata. Aguenta o frio.','Bate fraco.',['w_bordao','a_mantoPele','p_bolsaErvas','c_herb:4','k_con_mel:2','c_water:2']),
('bruxo','Bruxo','Curou quem ninguém tocava.',[8,9,7,10,11,16,7,12],'f-nevoeiro','Cada remédio rende mais na mão dele.','Corpo fraco, pouco fôlego. Não faz magia.',['w_misericordia','p_veu','p_capaNevoa','k_con_antidoto:2','k_con_curMel:3','c_herb:3']),
('bardo','Bardo','Cantou para pagar a cama.',[9,10,7,12,10,10,15,7],'f-casa','Compra barato, vende caro e faz gente falar.','Numa briga limpa, perde.',['w_seax','a_trapos','p_capaLa','k_div_alaudeDesafinado','k_con_vinhoAur:2','hud/saco:60'])]
css="""<style>
.cam{position:absolute;inset:-60px;will-change:transform;transition:opacity .6s}
.cam.bg{background-size:cover;background-position:center}
.fig img{position:absolute;left:195px;bottom:-240px;height:1165px;filter:brightness(1.12) contrast(1.04)}
.sombra{background:radial-gradient(30% 14% at 47% 99%,rgba(0,0,0,.8),transparent)}
.nv1{background:radial-gradient(60% 30% at 40% 78%,rgba(168,178,184,.28),transparent),radial-gradient(50% 24% at 78% 70%,rgba(150,160,168,.24),transparent)}
.nv2{background:radial-gradient(46% 20% at 62% 99%,rgba(160,168,172,.34),transparent),radial-gradient(40% 16% at 30% 97%,rgba(140,148,152,.26),transparent)}
.frente{background:radial-gradient(38% 60% at 0% 108%,#060504 55%,transparent),radial-gradient(40% 48% at 103% 112%,#060504 50%,transparent);filter:blur(7px)}
.vinh{background:linear-gradient(90deg,rgba(6,5,4,.92),rgba(6,5,4,.6) 24%,transparent 36%,transparent 55%,rgba(6,5,4,.8) 66%,rgba(6,5,4,.92))}
.lista{z-index:1;isolation:isolate;position:absolute;left:131px;top:148px;width:260px}
.lista div{height:58px;line-height:58px;font-size:25px;color:#b5aa94;position:relative;cursor:pointer;text-shadow:0 1px 4px #000}
.lista .s{color:#fbf2de}.lista .s::before{content:'';position:absolute;left:-60px;right:-20px;top:6px;bottom:6px;z-index:-1;background:linear-gradient(90deg,transparent,rgba(198,154,91,.34) 26%,transparent);border-bottom:1px solid;border-image:linear-gradient(90deg,transparent,#c69a5b 30%,transparent) 1}
.lado{position:absolute;left:953px;top:125px;width:356px;text-shadow:0 1px 4px #000}
.lado h2{font:400 48px/54px Alegreya;color:#f8f0de}.lado .q{font-size:20px;line-height:28px;color:var(--t2);margin-bottom:22px}
.lado p{font-size:18px;line-height:25px;color:var(--osso);padding:0 0 12px}.lado p.r{color:#d9a596}
.n3{display:flex;border:solid;border-width:1px 0;border-image:linear-gradient(90deg,var(--fio),rgba(206,178,126,.08)) 1;padding:12px 0 10px;margin:8px 0 14px}.n3 div{flex:1;font-size:15px;line-height:20px;color:var(--t3)}.n3 b{display:block;height:36px;font:400 31px/36px Alegreya;color:#f4ecdb}.n3 small{font-size:16px}
.a8{display:grid;grid-template-columns:1fr 1fr;column-gap:26px;margin-bottom:20px}.a8 div{display:flex;justify-content:space-between;font-size:16px;line-height:25px;color:var(--t3)}.a8 b{font:500 17px/25px 'Alegreya Sans'}.a8 .f,.a8 .f b{color:var(--ouro2)}
.lv{display:grid;grid-template-columns:repeat(6,54px);gap:6px}.lv .casa{width:54px;height:54px}.lv em{font-size:13px!important;right:4px!important;bottom:1px!important}
.seg{position:absolute;left:953px;width:356px;bottom:53px}.seg .acao{position:static;transform:none;width:356px;text-align:center}
.vol{position:absolute;left:131px;bottom:53px;font-size:20px;line-height:46px;color:var(--t2)}
</style>"""
def item(x):
    k,_,n=x.partition(':');src='hud/saco.png' if k.startswith('hud') else 'itens/%s.png'%k
    return "<div class=casa><img src='assets/%s'>%s</div>"%(src,"<em>%s</em>"%n if n else '')
def lado(c):
    _,n,q,a,bg,bom,mau,it=c
    return "<h2>%s</h2><div class=q>%s</div><p>%s</p><p class=r>%s</p><div class=n3><div><b>%d</b>Vida</div><div><b>%d</b>Fôlego</div><div><b>%d<small> kg</small></b>Veste até</div></div><div class=a8>%s</div><div class=lv>%s</div>"%(n,q,bom,mau,50+6*a[0],70+3*a[1],int(28+1.5*a[1]),''.join("<div class='%s'>%s<b>%d</b></div>"%('f' if v>=13 else '',t,v) for t,v in zip(AT,a)),''.join(map(item,it)))
def tela(sel,mx=0,my=0):
    c=next(x for x in C if x[0]==sel);d=json.dumps({x[0]:{'h':lado(x),'bg':x[4]} for x in C},ensure_ascii=False)
    h="""<!doctype html><meta charset=utf-8><title>Criação</title><link rel=stylesheet href=ui.css>%s<body>
<div class='cam bg' data-p=10 style="background-image:url(%s.jpg);filter:brightness(.72)"></div><div class='cam nv1' data-p=18></div><div class='cam sombra' data-p=26></div>
<div class='cam fig' data-p=28><img src="p-%s.png"></div><div class='cam nv2' data-p=42></div><div class='cam frente' data-p=64></div><div class='veu vinh'></div>
<h1>Quem é você?</h1><div class=lista>%s</div><div class=lado>%s</div><div class=seg><div class=acao>Escolher</div></div><div class=vol>Voltar</div>
<script>const D=%s,cs=[...document.querySelectorAll('.cam')];let x=%s,y=%s,X=x,Y=y;const poe=()=>cs.forEach(e=>{const p=+e.dataset.p;e.style.transform='translate('+(-x*p)+'px,'+(-y*p*.45)+'px)'});poe();
onmousemove=e=>{X=e.clientX/innerWidth*2-1;Y=e.clientY/innerHeight*2-1};(function q(){x+=(X-x)*.035;y+=(Y-y)*.035;poe();requestAnimationFrame(q)})();
document.querySelectorAll('.lista div').forEach(b=>b.onclick=()=>{document.querySelector('.lista .s').className='';b.className='s';const k=b.dataset.k,f=document.querySelector('.fig'),g=document.querySelector('.bg');f.style.opacity=g.style.opacity=0;document.querySelector('.lado').innerHTML=D[k].h;setTimeout(()=>{f.firstChild.src='p-'+k+'.png';g.style.backgroundImage='url('+D[k].bg+'.jpg)';f.style.opacity=g.style.opacity=1},420)});</script>"""%(css,c[4],sel,''.join("<div data-k=%s class='%s'>%s</div>"%(x[0],'s' if x[0]==sel else '',x[1]) for x in C),lado(c),d,mx,my)
    open(U+'cria-%s.html'%sel,'w').write(h)
for k in sys.argv[1:]: tela(k)
