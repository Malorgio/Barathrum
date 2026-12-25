#!/usr/bin/env python3
"""Prepara os corpos do Vazio: lê o MakeHuman (CC0) e as roupas da comunidade, põe tudo na pose de repouso do esqueleto do jogo
e grava um arquivo cru que previas/inimigos/vazio/montar.html transforma em corpo pronto.
uso (guardas do Destacamento; Caçador; Assassinos): o mesmo, com a palavra guardas, cacador, emboscada ou mercenarios no lugar de PASTA_DOS_OSSOS
uso: python3 -I ferramentas/vazio.py MAKEHUMAN/data PASTA_DAS_PECAS SAIDA.bin PASTA_DOS_OSSOS
   PASTA_DOS_OSSOS: ossos.json {arquivo:[nome,...]} e obj/*.obj do BodyParts3D 4.0 (CC BY 4.0)"""
import json,math,re,struct,sys,glob,os
D,R,OUT,BP=sys.argv[1:5]
GUARDA=BP in('guardas','cacador','emboscada','mercenarios')  # os dois do Destacamento, o Caçador e os três da Emboscada: gente viva, sem ossos à mostra, as duas mãos fechadas
q2=math.sqrt(.5)
V=[];VT=[];G={};g=''
for l in open(D+'/3dobjs/base.obj'):
    t=l.split()
    if not t:continue
    if t[0]=='v':V.append([float(x) for x in t[1:4]])
    elif t[0]=='vt':VT.append((float(t[1]),float(t[2])))
    elif t[0]=='g':g=t[1]
    elif t[0]=='f':G.setdefault(g,[]).append([tuple(int(x)-1 for x in q.split('/')[:2]) for q in t[1:]])
print('grupos',{k:len(v) for k,v in G.items() if not k.startswith('joint')})
RIG=json.load(open(D+'/rigs/default.mhskel'));W0=json.load(open(D+'/rigs/default_weights.mhw'))['weights']
def forma(L):
    P=[v[:] for v in V]
    for n,k in L:
        for l in open(f'{D}/targets/{n}.target'):
            if l[0]=='#' or not l.strip():continue
            i,x,y,z=l.split();i=int(i)
            for e,d in enumerate((x,y,z)):P[i][e]+=float(d)*k
    return P
M='macrodetails/'
FORMAS={'velho':[(M+'caucasian-male-old',1),(M+'universal-male-old-minmuscle-minweight',1)],
        'soldado':[(M+'caucasian-male-young',1),(M+'universal-male-young-averagemuscle-minweight',1)]}
if GUARDA:
    par=lambda n,k:[(n%'l',k),(n%'r',k)]
    FORMAS={'escudeiro':[(M+'caucasian-male-old',.45),(M+'caucasian-male-young',.55),(M+'universal-male-old-averagemuscle-averageweight',.45),(M+'universal-male-young-maxmuscle-averageweight',.55),
          ('head/head-square',.65),('head/head-scale-horiz-incr',.35),('nose/nose-hump-incr',.7),('nose/nose-point-width-incr',.6),('nose/nose-flaring-incr',.4),('chin/chin-width-incr',.6),('chin/chin-prominent-incr',.35),('mouth/mouth-angles-down',.5),('eyebrows/eyebrows-trans-down',.55),('neck/neck-scale-horiz-incr',.5)]+par('cheek/%s-cheek-bones-incr',.4)+par('eyes/%s-eye-bag-incr',.6),
        'lanceiro':[(M+'caucasian-male-young',1),(M+'universal-male-young-averagemuscle-minweight',1),
          ('head/head-oval',.5),('head/head-rectangular',.4),('nose/nose-curve-convex',.5),('nose/nose-point-down',.35),('nose/nose-point-width-decr',.4),('chin/chin-triangle',.35),('chin/chin-height-incr',.3),('forehead/forehead-temple-decr',.3)]+par('cheek/%s-cheek-inner-decr',.5)+par('cheek/%s-cheek-volume-decr',.6)}
    if BP=='cacador':FORMAS={'cacador':[(M+'caucasian-male-old',.62),(M+'caucasian-male-young',.38),(M+'universal-male-old-averagemuscle-minweight',.5),(M+'universal-male-young-averagemuscle-minweight',.5),
          ('head/head-rectangular',.55),('head/head-oval',.25),('nose/nose-hump-incr',.45),('nose/nose-scale-vert-incr',.45),('nose/nose-point-down',.3),('chin/chin-height-incr',.35),('chin/chin-prominent-incr',.3),('mouth/mouth-scale-vert-decr',.4),('eyebrows/eyebrows-trans-down',.45),('forehead/forehead-temple-decr',.4)]+par('cheek/%s-cheek-bones-incr',.65)+par('cheek/%s-cheek-volume-decr',.75)+par('eyes/%s-eye-bag-incr',.7)+par('eyes/%s-eye-eyefold-down',.4)}
    if BP=='emboscada':FORMAS={
        # chefe: magro, seco, nariz fino; redeiro: atarracado, cara larga, orelha de briga; besteira: mulher nova, rosto comprido
        'faca':[(M+'caucasian-male-old',.30),(M+'caucasian-male-young',.70),(M+'universal-male-old-averagemuscle-minweight',.3),(M+'universal-male-young-averagemuscle-minweight',.7),
          ('head/head-triangular',.4),('head/head-oval',.4),('nose/nose-hump-incr',.35),('nose/nose-point-width-decr',.5),('chin/chin-triangle',.5),('mouth/mouth-scale-vert-decr',.3),('eyebrows/eyebrows-angle-down',.5),('forehead/forehead-temple-decr',.5)]+par('cheek/%s-cheek-bones-incr',.7)+par('cheek/%s-cheek-inner-decr',.6)+par('cheek/%s-cheek-volume-decr',.7)+par('eyes/%s-eye-bag-incr',.4),
        'rede':[(M+'caucasian-male-old',.40),(M+'caucasian-male-young',.60),(M+'universal-male-old-averagemuscle-averageweight',.40),(M+'universal-male-young-maxmuscle-averageweight',.60),
          ('head/head-square',.6),('head/head-round',.3),('head/head-scale-horiz-incr',.45),('nose/nose-base-down',.3),('nose/nose-flaring-incr',.7),('nose/nose-point-width-incr',.8),('nose/nose-scale-horiz-incr',.4),('chin/chin-width-incr',.6),('neck/neck-scale-horiz-incr',.6),('eyebrows/eyebrows-trans-down',.7)]+par('cheek/%s-cheek-volume-incr',.35)+par('eyes/%s-eye-bag-incr',.7)+par('eyes/%s-eye-scale-decr',.4),
        'besta':[(M+'caucasian-female-young',.85),(M+'caucasian-female-old',.15),(M+'universal-female-young-averagemuscle-minweight',.85),(M+'universal-female-old-averagemuscle-minweight',.15),
          ('head/head-rectangular',.45),('nose/nose-hump-incr',.35),('nose/nose-scale-vert-incr',.3),('chin/chin-prominent-incr',.25),('mouth/mouth-scale-vert-decr',.25),('eyebrows/eyebrows-trans-down',.3)]+par('cheek/%s-cheek-bones-incr',.6)+par('cheek/%s-cheek-volume-decr',.5)+par('eyes/%s-eye-bag-incr',.4)}
    if BP=='mercenarios':FORMAS={
        # brutamontes: enorme, barriga e pescoço de touro, nariz quebrado; duelista: moço, seco, queixo fino; caçador de recompensa: velho de estrada, rosto cavado
        'bruto':[(M+'caucasian-male-old',.45),(M+'caucasian-male-young',.55),(M+'universal-male-old-maxmuscle-maxweight',.40),(M+'universal-male-young-maxmuscle-maxweight',.30),(M+'universal-male-young-maxmuscle-averageweight',.30),
          ('head/head-square',.7),('head/head-fat-incr',.35),('head/head-scale-horiz-incr',.4),('nose/nose-hump-incr',.6),('nose/nose-flaring-incr',.8),('nose/nose-point-width-incr',.9),('nose/nose-scale-horiz-incr',.6),('chin/chin-width-incr',.7),('chin/chin-prominent-incr',.4),('neck/neck-scale-horiz-incr',.8),('neck/neck-scale-depth-incr',.5),('eyebrows/eyebrows-trans-down',.9),('forehead/forehead-nubian-incr',.4)]+par('cheek/%s-cheek-volume-incr',.3)+par('eyes/%s-eye-scale-decr',.5)+par('eyes/%s-eye-bag-incr',.6),
        'duelista':[(M+'caucasian-male-young',.92),(M+'caucasian-male-old',.08),(M+'universal-male-young-averagemuscle-minweight',.75),(M+'universal-male-young-maxmuscle-minweight',.25),
          ('head/head-oval',.5),('head/head-triangular',.35),('nose/nose-curve-convex',.4),('nose/nose-point-width-decr',.5),('nose/nose-scale-vert-incr',.25),('chin/chin-triangle',.45),('chin/chin-prominent-incr',.35),('mouth/mouth-scale-vert-decr',.2),('eyebrows/eyebrows-angle-down',.35)]+par('cheek/%s-cheek-bones-incr',.7)+par('cheek/%s-cheek-inner-decr',.4)+par('cheek/%s-cheek-volume-decr',.5),
        'recompensa':[(M+'caucasian-male-old',.80),(M+'caucasian-male-young',.20),(M+'universal-male-old-averagemuscle-minweight',.55),(M+'universal-male-old-averagemuscle-averageweight',.45),
          ('head/head-rectangular',.65),('nose/nose-hump-incr',.7),('nose/nose-point-down',.4),('nose/nose-scale-vert-incr',.4),('chin/chin-height-incr',.4),('chin/chin-width-incr',.3),('mouth/mouth-angles-down',.6),('mouth/mouth-scale-vert-decr',.4),('eyebrows/eyebrows-trans-down',.6),('forehead/forehead-temple-decr',.5)]+par('cheek/%s-cheek-bones-incr',.6)+par('cheek/%s-cheek-volume-decr',.9)+par('cheek/%s-cheek-inner-decr',.5)+par('eyes/%s-eye-bag-incr',.9)+par('eyes/%s-eye-eyefold-down',.5)}
    for f in FORMAS:FORMAS[f]=[x for x in FORMAS[f] if os.path.exists(f'{D}/targets/{x[0]}.target') or print('falta',x[0])]
def nosso(b):
    s={'L':'E','R':'D'}.get(b[-1],'') if b[-2:-1]=='.' else ''
    n=b.split('.')[0]
    if re.match('finger[2-5]',n):return ('garraE' if s=='E' else 'maoD')
    if re.match('(finger|metacarpal|wrist)',n):return 'mao'+s
    if n.startswith('upperarm'):return 'braco'+s
    if n.startswith('lowerarm'):return 'ante'+s
    if n.startswith('upperleg'):return 'coxa'+s
    if n.startswith('lowerleg'):return 'canela'+s
    if n.startswith(('foot','toe')):return 'pe'+s
    if n.startswith(('root','pelvis','spine05')):return 'bacia'
    if n.startswith(('spine04','spine03')):return 'lomba'
    if n.startswith(('spine','breast','clav','shoulder')):return 'peito'
    if n.startswith('neck'):return 'nuca'
    if n=='jaw' or n.startswith('tongue') or n in('oris04','oris06','oris07','oris02','oris01'):return 'mandibula'
    return 'cabeca'
OS=['bacia','lomba','peito','nuca','cabeca','mandibula']+[a+s for s in 'ED' for a in('braco','ante','mao','coxa','canela','pe')]+['garraE']
PES=[{} for _ in V];DED=[{} for _ in V]
for b,L in W0.items():
    n=OS.index(nosso(b))
    for i,w in L:
        PES[i][n]=PES[i].get(n,0)+w
        if b.startswith('finger'):DED[i][b]=DED[i].get(b,0)+w
def lado(s):
    A=[s*.195,1.435,-.01];B=[A[0]+s*q2*.29,A[1]-q2*.29,-.01];Mm=[B[0]+s*q2*.26,B[1]-q2*.26,0]
    return A,B,Mm,[s*.095,.93,0],[s*.105,.50,.015],[s*.11,.085,-.02]
sub=lambda a,b:[a[i]-b[i] for i in range(3)];dot=lambda a,b:sum(x*y for x,y in zip(a,b));ad=lambda a,b,k=1:[a[i]+b[i]*k for i in range(3)]
cr=lambda a,b:[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
def un(a):
    l=math.sqrt(dot(a,a)) or 1;return [x/l for x in a]
def base(d,p):
    d=un(d);c=un(cr(d,p));return d,un(cr(c,d)),c
def gira(p,o,ax,an):
    v=sub(p,o);c,s=math.cos(an),math.sin(an);k=dot(ax,v);x=cr(ax,v);return [o[i]+v[i]*c+x[i]*s+ax[i]*k*(1-c) for i in range(3)]
def marcos_mh(P):
    return lambda n:[sum(P[i][e] for i in RIG['joints'][n])/len(RIG['joints'][n]) for e in range(3)]
def fazer(P,J):
    H=lambda b:J(b+'____head');T=lambda b:J(b+'____tail')
    hip=[(H('upperleg01.L')[i]+H('upperleg01.R')[i])/2 for i in range(3)];sh=[(H('upperarm01.L')[i]+H('upperarm01.R')[i])/2 for i in range(3)]
    esc=.845/(hip[1]-H('foot.L')[1]);print('escala',esc,'ombro x',H('upperarm01.L')[0]*esc,'cabeca y',H('head')[1]*esc)
    cab=H('head');ys=[(hip[1],.93),(sh[1],1.435),(cab[1],1.605)]
    ky=[(ys[1][1]-ys[0][1])/(ys[1][0]-ys[0][0]),(ys[2][1]-ys[1][1])/(ys[2][0]-ys[1][0])]
    kx=.195/H('upperarm01.L')[0];print('kx/esc',kx/esc,'ky/esc',ky[0]/esc,ky[1]/esc)
    def tronco(p):
        y=p[1]
        Y=ys[0][1]+(y-ys[0][0])*(esc if y<ys[0][0] else ky[0]) if y<ys[1][0] else ys[1][1]+(y-ys[1][0])*ky[1] if y<ys[2][0] else ys[2][1]+(y-ys[2][0])*esc
        t=min(1,max(0,(y-ys[0][0])/(ys[1][0]-ys[0][0])));u=min(1,max(0,(y-sh[1])/(cab[1]-sh[1])))
        x=p[0]*(esc+(kx-esc)*t*(1-u));zc=hip[2]+(sh[2]-hip[2])*t+(cab[2]-sh[2])*u;zz=.0+(-.01)*t+(.022)*u
        return [x,Y,zz+(p[2]-zc)*esc]
    TR={n:tronco for n in('bacia','lomba','peito','nuca','cabeca','mandibula')}
    juntas={}
    for s,n,m in((1,'E','L'),(-1,'D','R')):
        A,B,Mm,c,j,f=lado(s);h=lambda b:H(b+'.'+m)
        dd=[s*q2,-q2,0];th=[0,0,1]
        def seg(a,b,pa,x,y,px,rad=esc):
            o0=base(sub(b,a),pa);o1=base(sub(y,x),px);k=math.sqrt(dot(sub(y,x),sub(y,x))/dot(sub(b,a),sub(b,a)))
            def f(p):
                v=sub(p,a);q=[dot(v,o0[0])*k,dot(v,o0[1])*rad,dot(v,o0[2])*rad]
                return [x[i]+o1[0][i]*q[0]+o1[1][i]*q[1]+o1[2][i]*q[2] for i in range(3)]
            return f
        ombro,cot,pul=h('upperarm01'),h('lowerarm01'),h('wrist')
        d1=h('finger3-1');pol=h('finger2-1');mm=h('finger5-1');larg=sub(pol,mm)
        TR['braco'+n]=seg(ombro,cot,larg,A,B,th);TR['ante'+n]=seg(cot,pul,larg,B,Mm,th)
        lm=math.sqrt(dot(sub(d1,pul),sub(d1,pul)))*esc
        mao=seg(pul,d1,larg,Mm,ad(Mm,dd,lm),th);TR['mao'+n]=mao
        # dedos: fecha em torno do cabo (D) ou em garra (E); eixo = polegar cruzado
        v=[s*q2,q2,0];ax=cr(dd,[-x for x in v]);ang={'D':(62,88,48),'E':(62,88,48) if GUARDA else (16,30,26)}[n]
        ded={}
        for k in range(2,6):
            js=[mao(h(f'finger{k}-{i}')) for i in(1,2,3)]
            ded[k]=(js,[a*math.pi/180*(1+(k-3)*.05) for a in ang])
        js=[mao(h(f'finger1-{i}')) for i in(1,2,3)]
        tp=(38,18,34) if n=='D' or GUARDA else (14,10,20)
        def dedo(p,b,js=js,ded=ded,tp=tp,ax=ax,dd=dd,s=s):
            k,i=int(b[6]),int(b[8]);o=[x[:] for x in (js if k==1 else ded[k][0])]
            a=[x*math.pi/180 for x in tp] if k==1 else ded[k][1];eixos=[ [x*-s for x in dd],ax,ax] if k==1 else [ax]*3
            for q in range(i):
                p=gira(p,o[q],eixos[q],a[q]);o=o[:q+1]+[gira(x,o[q],eixos[q],a[q]) for x in o[q+1:]]
            return p
        juntas[n]=(mao,dedo)
        TR['coxa'+n]=seg(h('upperleg01'),h('lowerleg01'),[0,0,1],c,j,[0,0,1]);TR['canela'+n]=seg(h('lowerleg01'),h('foot'),[0,0,1],j,f,[0,0,1])
        a,b=h('foot'),T('toe2-1.'+m);b=[b[0],a[1],b[2]];l=math.sqrt(dot(sub(b,a),sub(b,a)))*esc
        TR['pe'+n]=seg(a,b,[0,1,0],f,[f[0]+s*.012,f[1],f[2]+l],[0,1,0])
    TR['garraE']=TR['maoE'];fs=[TR[n] for n in OS]
    def um(p,w,d,s):
        t=sum(w.values()) or 1;o=[0,0,0];sd=sum(d.values())/t if d else 0
        for n,k in w.items():
            q=fs[n](p)
            for e in range(3):o[e]+=q[e]*k/t
        if sd>0:
            r=[0,0,0]
            for b,k in d.items():
                q=juntas['E' if b[-1]=='L' else 'D'][1](fs[OS.index('mao'+('E' if b[-1]=='L' else 'D'))](p),b)
                for e in range(3):r[e]+=q[e]*k/t
            o=[o[e]*(1-sd)+(r[e]+0*o[e]) for e in range(3)] if sd<.999 else r
        return o
    if P is None:return fs,juntas
    return um,[um(P[i],PES[i],DED[i],0) if PES[i] else tronco(P[i]) for i in range(len(P))]
blob=bytearray();HD=[]
def poe(f,dados):
    while len(blob)%4:blob.append(0)
    o=len(blob);blob.extend(struct.pack('<%d%s'%(len(dados),f),*dados));return [f,o,len(dados)]
def quatro(w):
    L=sorted(w.items(),key=lambda x:-x[1])[:4];t=sum(x[1] for x in L) or 1
    L=[(n,k/t) for n,k in L];return [n for n,_ in L]+[0]*(4-len(L)),[k for _,k in L]+[0]*(4-len(L))
def grava(nome,P,w,F,uv):
    m={};u={};pp=[];uu=[];S=[];Wt=[];f1=[];f2=[]
    for f in F:
        f=f if len(f)==4 else f+[f[-1]]
        for a,b in f[:4]:
            if a not in m:
                m[a]=len(m);pp+=P[a];s,k=quatro(w[a]);S+=s;Wt+=k
            if b not in u:u[b]=len(u);uu+=uv[b] if uv else (0,0)
            f1.append(m[a]);f2.append(u[b])
    HD.append({'n':nome,'P':poe('f',pp),'S':poe('B',S),'W':poe('f',Wt),'U':poe('f',uu),'F':poe('H',f1),'T':poe('H',f2)});print(nome,len(m),len(F))
def obj(p):
    uv=[];F=[]
    for l in open(p,errors='ignore'):
        t=l.split()
        if t and t[0]=='vt':uv.append((float(t[1]),float(t[2])))
        elif t and t[0]=='f':F.append([tuple(int(x or 1)-1 for x in (q.split('/')+['1'])[:2]) for q in t[1:]])
    return uv,F
def mhclo(p):
    A=[];sc={};ob='';md=''
    for l in open(p,errors='ignore'):
        t=l.split()
        if not t or l[0]=='#':continue
        if t[0] in('x_scale','y_scale','z_scale'):sc['xyz'.index(t[0][0])]=(int(t[1]),int(t[2]),float(t[3]))
        elif t[0]=='obj_file':ob=t[1]
        elif t[0]=='verts':md='v'
        elif t[0]=='delete_verts':md='d'
        elif md=='v' and re.match(r'^-?\d',t[0]):A.append(((int(t[0]),),(1,),(0,0,0)) if len(t)==1 else (tuple(map(int,t[:3])),tuple(map(float,t[3:6])),tuple(map(float,t[6:9]))))
    return A,sc,ob
PECAS={'tunica':'rehmanpolanski_viking_tunic','bota':'punkduck_medieval_boots','capuz':'donitz_monk_robe_hood','capuzBaixo':'donitz_monk_robe_hood_down','saia':'toigo_long_full_skirt','calca':'toigo_wool_pants'}
QUER={'velho':['tunica','capuzBaixo','calca'],'soldado':['tunica','bota','capuz','capuzBaixo','calca','saia']}
if BP=='cacador':QUER={'cacador':['tunica','bota','capuz','capuzBaixo','calca']}
elif BP=='emboscada':QUER={'faca':['tunica','bota','capuz','capuzBaixo','calca'],'rede':['tunica','bota','capuzBaixo','calca'],'besta':['tunica','bota','capuz','capuzBaixo','calca']}
elif BP=='mercenarios':QUER={'bruto':['tunica','bota','capuzBaixo','calca'],'duelista':['tunica','bota','calca'],'recompensa':['tunica','bota','capuzBaixo','calca','saia']}
elif GUARDA:QUER={'escudeiro':['tunica','bota','capuz','calca'],'lanceiro':['tunica','bota','capuz','capuzBaixo','calca','saia']}
for fn,L in FORMAS.items():
    P=forma(L);um,Q=fazer(P,marcos_mh(P))
    if fn=='velho' or GUARDA:
        grava('corpo:'+fn,Q,PES,G['body'],VT)
        for k in('helper-l-eye','helper-r-eye','helper-upper-teeth','helper-lower-teeth'):
            if k in G:grava(k[7:]+':'+fn,Q,[({OS.index('mandibula'):1} if 'lower' in k else {OS.index('cabeca'):1})]*len(P),G[k],VT)
    for k in QUER[fn]:
        A,sc,ob=mhclo(glob.glob(f'{R}/{PECAS[k]}/*.mhclo')[0]);uv,F=obj(f'{R}/{PECAS[k]}/{ob}')
        kk=[abs(P[sc[e][0]][e]-P[sc[e][1]][e])/sc[e][2] if e in sc else 1 for e in range(3)];X=[];PW=[]
        for ix,ws,d in A:
            p=[sum(P[i][e]*w for i,w in zip(ix,ws))+d[e]*kk[e] for e in range(3)];w={}
            for i,a in zip(ix,ws):
                for n,z in PES[i].items():w[n]=w.get(n,0)+z*max(a,0)
            w=w or {0:1};X.append(um(p,w,{},0));PW.append(w)
        grava(k+':'+fn,X,PW,F,uv)
def fecha():
    h=json.dumps({'ossos':OS,'b':HD}).encode();h+=b' '*(-len(h)%4)
    open(OUT,'wb').write(struct.pack('<I',len(h))+h+bytes(blob));print((len(h)+len(blob))>>10,'KB')
if GUARDA:fecha();sys.exit()
# ---------- ossos ----------
B={}
for k,v in json.load(open(BP+'/ossos.json')).items():
    P=[];F=[]
    for l in open(f'{BP}/obj/{k}.obj'):
        if l[:2]=='v ':
            x,y,z=map(float,l.split()[1:4]);P.append([x*.001,z*.001,-y*.001])
        elif l[:2]=='f ':F.append([int(x.split('/')[0])-1 for x in l.split()[1:4]])
    B.setdefault(v[0],[]).append((P,F))
def ce(n,q=None):
    P=B[n][0][0]
    if q:P=q(P)
    return [sum(p[e] for p in P)/len(P) for e in range(3)]
topo=lambda a,b=None:lambda P:[p for p in P if p[1]>max(q[1] for q in P)-a]
pe_=lambda a:lambda P:[p for p in P if p[1]<min(q[1] for q in P)+a]
MK={}
nd={1:'thumb',2:'index finger',3:'middle finger',4:'ring finger',5:'little finger'}
for m,l,sg in(('L','left',1),('R','right',-1)):
    fe=B[f'{l} femur'][0][0];tp=max(p[1] for p in fe);md=min(p[0]*sg for p in fe if p[1]>tp-.06);cab=[p for p in fe if p[1]>tp-.055 and p[0]*sg<md+.045]
    MK[f'upperleg01.{m}____head']=[sum(p[e] for p in cab)/len(cab) for e in range(3)]
    a=ce(f'{l} femur',pe_(.03));b=ce(f'{l} tibia',topo(.02));MK[f'lowerleg01.{m}____head']=[(a[e]+b[e])/2 for e in range(3)]
    a=ce(f'{l} talus',topo(.015));MK[f'foot.{m}____head']=a;MK[f'toe2-1.{m}____tail']=ce(f'proximal phalanx of {l} second toe')
    h=B[f'{l} humerus'][0][0];tp=max(p[1] for p in h);md=min(p[0]*sg for p in h if p[1]>tp-.05);cab=[p for p in h if p[1]>tp-.045 and p[0]*sg<md+.045]
    MK[f'upperarm01.{m}____head']=[sum(p[e] for p in cab)/len(cab) for e in range(3)]
    MK[f'lowerarm01.{m}____head']=ce(f'{l} humerus',pe_(.022))
    a=ce(f'{l} radius',pe_(.012));b=ce(f'{l} ulna',pe_(.012));c=ce(f'{l} lunate');MK[f'wrist.{m}____head']=[(a[e]+b[e]+2*c[e])/4 for e in range(3)]
    o=MK[f'wrist.{m}____head']
    perto=lambda P,o=o:sorted(P,key=lambda p:sum((p[e]-o[e])**2 for e in range(3)))[:max(8,len(P)//7)]
    MK[f'finger1-1.{m}____head']=ce(f'{l} first metacarpal bone',perto)
    for k in range(1,6):
        F3=['proximal','middle','distal'] if k>1 else ['proximal','distal']
        for i,q in enumerate(F3):MK[f'finger{k}-{i+1+(k==1)}.{m}____head']=ce(f'{q} phalanx of {l} {nd[k]}',perto)
MK['head____head']=[(ce('atlas')[e]+ce('occipital bone',pe_(.02))[e])/2 for e in range(3)];MK['foot.L____head']=MK['foot.L____head']
for k in('upperleg01.L','upperarm01.L','lowerarm01.L','wrist.L','finger3-1.L','lowerleg01.L','foot.L','head'):print(k,[round(x,3) for x in MK[k+'____head']])
fs,ju=fazer(None,lambda n:MK[n]);IX=OS.index
def dono(n):
    s='E' if 'left' in n else 'D'
    if re.search('toe|metatars|cuneiform|cuboid|navicular|calcan|talus|foot',n):return 'pe'+s,None
    k=[i for i,x in nd.items() if x in n]
    if k:
        k=k[0];i={'proximal':1,'middle':2,'distal':3}[n.split()[0]]+(1 if k==1 else 0);i=min(i,3)
        return ('garraE' if s=='E' and k>1 else 'mao'+s),f'finger{k}-{i}'
    if 'first metacarpal' in n:return 'mao'+s,'finger1-1'
    if re.search('metacarp|scaph|lunate|triq|pisi|trapez|capit|hamate',n):return 'mao'+s,None
    for a,b in(('humerus','braco'),('radius','ante'),('ulna','ante'),('femur','coxa'),('patella','canela'),('tibia','canela'),('fibula','canela')):
        if a in n:return b+s,None
    if re.search('sacrum|hip bone|(fourth|fifth) lumbar',n):return 'bacia',None
    if 'cartilage' in n or n=='zone of bone organ':return 'peito',None  # o manúbrio vem com nome genérico
    if re.search('lumbar|(eleventh|twelfth) (rib|thor)|(left|right) (eleventh|twelfth)',n):return 'lomba',None
    if re.search('thoracic|rib|cartilage|scapula|clavicle|stern|manub',n):return 'peito',None
    if 'mandible' in n or 'lower' in n:return 'mandibula',None
    if re.search('cervical|atlas|axis|hyoid',n):return 'nuca',None
    return 'cabeca',None
JT={}
for n,L in B.items():
    o,d=dono(n);s=o[-1];f=fs[IX('mao'+s)] if d else fs[IX(o)]
    for P,F in L:
        Q=[f(p) for p in P]
        if d:Q=[ju[s][1](p,d+('.L' if s=='E' else '.R')) for p in Q]
        g='dente' if 'tooth' in n else 'cranio' if o in('cabeca','mandibula') else 'osso'
        a=JT.setdefault(g+':'+o,([],[]));k=len(a[0]);a[0].extend(Q);a[1].extend([x+k for x in t] for t in F)
for n,(P,F) in JT.items():
    if len(P)>65535:print('GRANDE',n,len(P))
    HD.append({'n':n,'P':poe('f',[x for p in P for x in p]),'I':poe('I',[x for t in F for x in t])});print(n,len(P),len(F),[[round(f(p[e] for p in P),2) for f in(min,max)] for e in range(3)])
fecha()
