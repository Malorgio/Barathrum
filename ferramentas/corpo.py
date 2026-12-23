#!/usr/bin/env python3
"""Converte o corpo humano do MakeHuman (CC0) para o formato do Barathrum.
   uso: python3 -I corpo.py PASTA_MAKEHUMAN_DATA saida.bin PASTA_PELOS (obj e mhclo de cabelo, sobrancelha e cilio)
   Saida: cabeca, mao e pe reduzidos (mesmos vertices em todos os niveis),
   formas (idade, sexo, peso), tracos de rosto, expressoes e mapas de raio
   do tronco, braco e perna, que vestem a roupa do jogo."""
import sys, json, math, heapq, struct, os
D, OUT = sys.argv[1], sys.argv[2]
sub=lambda a,b:(a[0]-b[0],a[1]-b[1],a[2]-b[2]); add=lambda a,b:(a[0]+b[0],a[1]+b[1],a[2]+b[2])
mulv=lambda a,k:(a[0]*k,a[1]*k,a[2]*k); dot=lambda a,b:a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
cross=lambda a,b:(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
ln=lambda a:math.sqrt(dot(a,a)); nrm=lambda a:mulv(a,1/(ln(a) or 1))
def rot(v,ax,an):
    c,s=math.cos(an),math.sin(an);return add(add(mulv(v,c),mulv(cross(ax,v),s)),mulv(ax,dot(ax,v)*(1-c)))
def align(a,b):
    """rotacao minima de a para b, como funcao"""
    a,b=nrm(a),nrm(b);ax=cross(a,b);s=ln(ax);an=math.atan2(s,dot(a,b))
    if s<1e-7:return lambda v:v
    ax=mulv(ax,1/s);return lambda v:rot(v,ax,an)
# ---------- leitura ----------
V=[];F={};g='';VT=[];FT={}
for l in open(D+'/3dobjs/base.obj'):
    t=l.split()
    if not t:continue
    if t[0]=='v':V.append(tuple(map(float,t[1:4])))
    elif t[0]=='vt':VT.append((float(t[1]),float(t[2])))
    elif t[0]=='g':g=t[1]
    elif t[0]=='f':
        q=[x.split('/') for x in t[1:]];F.setdefault(g,[]).append([int(x[0])-1 for x in q])
        if g=='body':FT[tuple(int(x[0])-1 for x in q)]=[int(x[1])-1 for x in q]
def alvo(p):
    r={}
    for l in open(D+'/targets/'+p+'.target'):
        if l[:1]=='#' or not l.strip():continue
        t=l.split();r[int(t[0])]=tuple(map(float,t[1:4]))
    return r
def soma(base,*ts):
    o=list(base)
    for t,k in ts:
        for i,d in t.items():o[i]=add(o[i],mulv(d,k))
    return o
W=json.load(open(D+'/rigs/default_weights.mhw'))['weights'];DOM={}
for b,L in W.items():
    for i,x in L:
        if x>DOM.get(i,(0,''))[0]:DOM[i]=(x,b)
JN=json.load(open(D+'/rigs/default.mhskel'))['joints'];BN=json.load(open(D+'/rigs/default.mhskel'))['bones']
def jt(S,n):
    L=JN[n];return mulv((sum(S[i][0] for i in L),sum(S[i][1] for i in L),sum(S[i][2] for i in L)),1/len(L))
def reg(i):
    b=DOM.get(i,(0,'x'))[1]
    if b.startswith(('finger','metacarpal','wrist')):return 'mao'
    if b.startswith(('toe','foot')):return 'pe'
    if b.startswith('upperarm'):return 'arm'
    if b.startswith('lowerarm'):return 'ante'
    if b.startswith('upperleg'):return 'coxa'
    if b.startswith('lowerleg'):return 'canela'
    if b.startswith(('spine','root','pelvis','breast','clav','shoul')):return 'tronco'
    if b.startswith('neck'):return 'pescoco'
    return 'cabeca'
# ---------- formas ----------
M='macrodetails/'
def forma(sx,idade,musc='averagemuscle',peso='averageweight',ideal=0.0):
    ts=[(alvo(f'{M}caucasian-{sx}-{idade}'),1)]
    p=f'{M}universal-{sx}-{idade}-{musc}-{peso}'
    if os.path.exists(D+'/targets/'+p+'.target'):ts.append((alvo(p),1))
    if ideal:
        q=f'{M}proportions/{sx}-{idade}-{musc}-{peso}-idealproportions'
        if os.path.exists(D+'/targets/'+q+'.target'):ts.append((alvo(q),ideal))
    return soma(V,*ts)
FORMAS={'HJ':forma('male','young',ideal=.6),'HJf':forma('male','young','maxmuscle','averageweight',.6),'HJg':forma('male','young','averagemuscle','maxweight'),
 'HJm':forma('male','young','averagemuscle','minweight'),'HV':forma('male','old'),'MJ':forma('female','young',ideal=.4),'MJg':forma('female','young','averagemuscle','maxweight'),
 'MJm':forma('female','young','averagemuscle','minweight'),'MV':forma('female','old'),'CM':forma('male','child'),'CF':forma('female','child')}
B=FORMAS['HJ']
def alt(S):
    ys=[S[i][1] for i in range(13380)];return min(ys),max(ys)
ESC=2.08/(alt(B)[1]-alt(B)[0])
for k,S in FORMAS.items():print(k,'altura',round((alt(S)[1]-alt(S)[0])*ESC,3),'cabecas',round((alt(S)[1]-alt(S)[0])/(alt(S)[1]-min(S[i][1] for i in range(13380) if DOM.get(i,(0,''))[1]=='jaw' and S[i][2]>jt(S,'head____head')[2]+.5)),2))
# ---------- normais e curvatura na malha inteira ----------
def tris(fs):
    o=[]
    for f in fs:
        o.append((f[0],f[1],f[2]))
        if len(f)==4 and f[3]!=f[0]:o.append((f[0],f[2],f[3]))
    return o
def trisUV(fs):
    """mesmos triangulos de tris(), com o vertice de textura de cada canto"""
    o=[]
    for f in fs:
        u=FT[tuple(f)];o.append((u[0],u[1],u[2]))
        if len(f)==4 and f[3]!=f[0]:o.append((u[0],u[2],u[3]))
    return o
def normais(S,T):
    N={}
    for a,b,c in T:
        n=cross(sub(S[b],S[a]),sub(S[c],S[a]))
        for i in(a,b,c):N[i]=add(N.get(i,(0,0,0)),n)
    return{i:nrm(n) for i,n in N.items()}
BT=tris(F['body']);BNr=normais(B,BT);VZ={}
for a,b,c in BT:
    for i,j in((a,b),(b,c),(c,a)):VZ.setdefault(i,set()).add(j);VZ.setdefault(j,set()).add(i)
def curv(it):
    S={i:B[i] for i in VZ}
    for _ in range(it):S={i:mulv((sum(S[j][0] for j in VZ[i]),sum(S[j][1] for j in VZ[i]),sum(S[j][2] for j in VZ[i])),1/len(VZ[i])) for i in VZ}
    return{i:dot(sub(S[i],B[i]),BNr[i]) for i in VZ}
c2,c8=curv(2),curv(9)
CAV={i:max(-1,min(1,c2[i]*16+c8[i]*5)) for i in VZ}
# ---------- reducao por colapso: o vertice que fica e um vertice original ----------
def reduz(T,alvos,peso,S=B,trava=(),linha={}):
    T=[t for t in T if len(set(t))==3];Q={};vt={}
    def qadd(i,n,d,w):
        q=Q.setdefault(i,[0]*10);a,b,c=n
        for k,x in enumerate((a*a,a*b,a*c,a*d,b*b,b*c,b*d,c*c,c*d,d*d)):q[k]+=x*w
    ed={}
    for k,t in enumerate(T):
        n=cross(sub(S[t[1]],S[t[0]]),sub(S[t[2]],S[t[0]]));A=ln(n);n=mulv(n,1/(A or 1));d=-dot(n,S[t[0]])
        for i in t:qadd(i,n,d,A+1e-4);vt.setdefault(i,set()).add(k)
        for i,j in((0,1),(1,2),(2,0)):ed.setdefault((min(t[i],t[j]),max(t[i],t[j])),[]).append(k)
    borda=set()
    for(i,j),ks in ed.items():
        if len(ks)==1:
            borda|={i,j};t=T[ks[0]];fn=nrm(cross(sub(S[t[1]],S[t[0]]),sub(S[t[2]],S[t[0]])));e=sub(S[j],S[i]);n=nrm(cross(e,fn));d=-dot(n,S[i])
            for q in(i,j):qadd(q,n,d,ln(e)*ln(e)*6)
    def err(q,v):
        x,y,z=v;return q[0]*x*x+2*q[1]*x*y+2*q[2]*x*z+2*q[3]*x+q[4]*y*y+2*q[5]*y*z+2*q[6]*y+q[7]*z*z+2*q[8]*z+q[9]
    vivo=[True]*len(T);ver={i:0 for i in vt};h=[]
    def custo(a,b):
        # a some, b fica
        if a in trava or(a in borda and b not in borda)or a in linha and linha.get(b)!=linha[a]:return None
        q=[x+y for x,y in zip(Q[a],Q[b])];L=ln(sub(S[a],S[b]));return(max(0,err(q,S[b]))+1e-7*L)*peso.get(a,1)+L*L*2e-5*peso.get(a,1)
    def poe(i,j):
        for a,b in((i,j),(j,i)):
            c=custo(a,b)
            if c is not None:heapq.heappush(h,(c,a,b,ver[a],ver[b]))
    for i,j in ed:poe(i,j)
    n=len(T);out={};alvos=sorted(alvos,reverse=True)
    while alvos and n>alvos[0]:
        if not h:break
        c,a,b,x,y=heapq.heappop(h)
        if ver.get(a)!=x or ver.get(b)!=y:continue
        # vira a face?
        ok=True
        for k in vt[a]:
            t=T[k]
            if b in t:continue
            p=[S[i] for i in t];q=[S[b] if i==a else S[i] for i in t];n0=cross(sub(p[1],p[0]),sub(p[2],p[0]));n1=cross(sub(q[1],q[0]),sub(q[2],q[0]))
            if dot(nrm(n0),nrm(n1))<.25:ok=False;break
        va={i for k in vt[a] for i in T[k]};vb={i for k in vt[b] for i in T[k]}
        if ok and len((va&vb)-{a,b})>2:ok=False
        if not ok:continue
        for k in list(vt[a]):
            t=T[k]
            if b in t:
                vivo[k]=False;n-=1
                for i in t:vt[i].discard(k)
            else:T[k]=tuple(b if i==a else i for i in t);vt[b].add(k)
        Q[b]=[x+y for x,y in zip(Q[a],Q[b])];del vt[a];ver[a]=-1;ver[b]+=1
        for j in{i for k in vt[b] for i in T[k]}-{b}:poe(b,j)
        while alvos and n<=alvos[0]:out[alvos.pop(0)]=[T[k] for k in range(len(T)) if vivo[k]]
    return out
# ---------- cabeca ----------
jH=jt(B,'head____head');jN=jt(B,'neck01____head')
cab=[f for f in F['body'] if all(reg(i) in('cabeca','pescoco') or(B[i][1]>jN[1]-1.15 and abs(B[i][0])<1.15 and reg(i)=='tronco') for i in f)]
UN=sorted(os.path.basename(p)[:-7] for p in os.listdir(D+'/targets/expression/units/caucasian') if p.endswith('.target'))
EX={u:alvo('expression/units/caucasian/'+u) for u in UN}
imp={}
for u,t in EX.items():
    for i,d in t.items():imp[i]=max(imp.get(i,0),ln(d))
olho=[jt(B,'eye.L____head'),jt(B,'eye.R____head')];boca=min((i for i in range(13380) if DOM.get(i,(0,''))[1].startswith('oris')),key=lambda i:-B[i][2]);cB=B[boca]
peso={}
for f in cab:
    for i in f:
        d=min(ln(sub(B[i],o)) for o in olho);m=ln(sub(B[i],cB));w=1.0
        if d<.42:w=14
        elif m<.42 and B[i][2]>cB[2]-.35:w=10
        elif B[i][2]>jH[2]+.55 and B[i][1]>jH[1]-.6:w=4.5
        elif abs(B[i][0])>.62 and B[i][1]>jH[1]-.2 and B[i][1]<jH[1]+.75:w=1.1   # orelha
        elif B[i][1]>jH[1]+.95:w=.35
        if B[i][1]<jH[1]-.55:w*=.6
        peso[i]=w
NCAB=(4600,2500,1150)
LC=reduz(tris(cab),list(NCAB),peso);print('cabeca',len(tris(cab)),{k:len(t) for k,t in LC.items()})
dent=tris(F['helper-upper-teeth'])+tris(F['helper-lower-teeth'])
# ---------- mao e pe (esquerdos; o direito e espelho) ----------
mao=[f for f in F['body'] if all(B[i][0]>0 for i in f) and sum(reg(i)=='mao' for i in f)>=2 and all(reg(i) in('mao','ante') for i in f)]
pe=[f for f in F['body'] if all(B[i][0]>0 for i in f) and sum(reg(i)=='pe' for i in f)>=2 and all(reg(i) in('pe','canela') for i in f)]
# malha cheia: cabeca, braco inteiro e perna ate o joelho, sem reducao
maoC=[f for f in F['body'] if all(B[i][0]>0 and reg(i) in('mao','ante','arm') for i in f)]
peC=[f for f in F['body'] if all(B[i][0]>0 and reg(i) in('pe','canela') for i in f)]
pm={i:(2.2 if 'finger' in DOM[i][1] else 1) for f in mao for i in f}
LM=reduz(tris(mao),[820,420],pm);LP=reduz(tris(pe),[520,260],{});print('mao',len(tris(mao)),{k:len(t) for k,t in LM.items()},'pe',len(tris(pe)),{k:len(t) for k,t in LP.items()})
def pose_mao(S,curl,pol):
    """dobra os dedos pelos ossos do MakeHuman e poe a mao pendurada: -y dedos, +z polegar"""
    P={i:S[i] for f in mao+maoC for i in f};wr=jt(S,'wrist.L____head')
    k1=jt(S,'finger2-1.L____head');k4=jt(S,'finger5-1.L____head');k3=jt(S,'finger3-1.L____head')
    lat=nrm(sub(k1,k4));dr=nrm(sub(k3,wr));pal=nrm(cross(lat,dr))      # normal da palma
    th=jt(S,'finger1-2.L____head')
    if dot(sub(th,wr),pal)<0:pal=mulv(pal,-1)
    R={}  # osso -> lista de (eixo, centro, angulo) aplicada da ponta para a raiz
    for f in range(1,6):
        js=[jt(S,f'finger{f}-{q}.L____head') for q in(1,2,3)]
        for q in(1,2,3):
            L=[]
            for r in range(q,0,-1):
                if f==1:
                    d=nrm(sub(js[1],js[0]));ax=nrm(cross(d,add(mulv(pal,.8),mulv(lat,-.6))));an=pol[r-1]
                else:
                    d=nrm(sub(js[1],js[0]));ax=nrm(cross(d,pal));an=curl[r-1]*(1+.05*(f-3))
                L.append((ax,js[r-1],an))
            R[f'finger{f}-{q}.L']=L
    WI={}
    for b in R:
        for i,x in W.get(b,[]):
            if i in P:WI.setdefault(i,[]).append((b,x))
    o={}
    for i,p in P.items():
        L=WI.get(i,[]);t=sum(x for _,x in L);acc=mulv(p,max(0,1-t))
        for b,x in L:
            q=p
            for ax,c,an in R[b]:q=add(c,rot(sub(q,c),ax,an))
            acc=add(acc,mulv(q,x))
        o[i]=acc
    # base da mao: y para cima (oposto aos dedos), z polegar, x palma para dentro
    ey=mulv(dr,-1);ez=nrm(sub(lat,mulv(ey,dot(lat,ey))));ex=cross(ey,ez)
    L={i:(dot(sub(p,wr),ex),dot(sub(p,wr),ey),dot(sub(p,wr),ez)) for i,p in o.items()};loc=lambda p:(dot(sub(p,wr),ex),dot(sub(p,wr),ey),dot(sub(p,wr),ez))
    # antebraco e braco ficam a prumo sobre o pulso, cada um com o seu osso
    el=loc(jt(S,'lowerarm01.L____head'));om=loc(jt(S,'upperarm01.L____head'));r1=align(el,(0,1,0));e1=(0,ln(el),0);r2=align(sub(om,el),(0,1,0));q={}
    for i,p in L.items():
        a,b=PB['ante'].get(i,0),PB['arm'].get(i,0);h=max(0,1-a-b);x=mulv(p,h)
        if a:x=add(x,mulv(r1(p),a))
        if b:x=add(x,mulv(add(r2(sub(p,el)),e1),b))
        q[i]=mulv(x,ESC)
    return q
PB={'ante':{},'arm':{},'canela':{}}
for b,L in W.items():
    k='ante' if b.startswith('lowerarm') else 'arm' if b.startswith(('upperarm','clav','shoul','spine','breast')) else 'canela' if b.startswith(('lowerleg','upperleg')) else ''
    if k and not b.endswith('.R'):
        for i,x in L:PB[k][i]=min(1,PB[k].get(i,0)+x)
def pose_pe(S):
    P={i:S[i] for f in pe+peC for i in f};jo=jt(S,'lowerleg01.L____head');a=jt(S,'foot.L____head');t=jt(S,'toe2-1.L____head');d=sub(t,a);an=-math.atan2(d[0],d[2]);ch=alt(S)[0]
    o={}
    for i,p in P.items():
        q=rot(sub(p,a),(0,1,0),an);k=PB['canela'].get(i,0)
        if k:q=add(mulv(q,1-k),mulv(align(rot(sub(jo,a),(0,1,0),an),(0,1,0))(q),k))
        o[i]=mulv((q[0],q[1]+a[1]-ch,q[2]),ESC)
    return o
# ---------- conjunto de vertices ----------
TC,TCu=tris(cab),trisUV(cab);TMC,TMu=tris(maoC),trisUV(maoC);TPC,TPu=tris(peC),trisUV(peC)
# cabelo, sobrancelha e cilio: cada vertice preso a tres da pessoa, com afastamento
PELOS={}
PP=sys.argv[3]
for n in('short01','short02','short03','short04','long01','bob01','braid01','ponytail01','eyebrow001','eyebrow009','eyelashes01'):
    vt=[];fs=[];L=[];on=0
    for l in open(f'{PP}/{n}.obj',errors='replace'):
        t=l.split()
        if t and t[0]=='vt':vt.append((float(t[1]),float(t[2])))
        elif t and t[0]=='f':
            q=[tuple(int(x)-1 for x in c.split('/')[:2]) for c in t[1:]]
            for k in range(1,len(q)-1):fs.append((q[0],q[k],q[k+1]))
    for l in open(f'{PP}/{n}.mhclo',errors='replace'):
        t=l.split()
        if t[:1]==['verts']:on=1;continue
        if on:
            if not t or not t[0].isdigit():
                if L:break
                continue
            L.append(([int(x) for x in t[:3]],[float(x) for x in t[3:6]],[float(x) for x in t[6:9]]) if len(t)>3 else ([int(t[0])]*3,[1,0,0],[0,0,0]))
    PELOS[n]=(vt,fs,L)
ids=sorted({i for T in LC.values() for t in T for i in t}|{i for t in dent for i in t}|{i for t in TC for i in t}|{i for _,_,L in PELOS.values() for r,_,_ in L for i in r});IX={i:k for k,i in enumerate(ids)}
im=sorted({i for T in LM.values() for t in T for i in t}|{i for t in TMC for i in t});IM={i:k for k,i in enumerate(im)}
ip=sorted({i for T in LP.values() for t in T for i in t}|{i for t in TPC for i in t});IP={i:k for k,i in enumerate(ip)}
print('vertices: cabeca',len(ids),'mao',len(im),'pe',len(ip))
def locCab(S):
    h=jt(S,'head____head');return[mulv(sub(S[i],h),ESC) for i in ids]
hdr={'esc':ESC,'nCab':len(ids),'nMao':len(im),'nPe':len(ip),'blocos':[]};corpo=bytearray()
def bloco(nome,fmt,dados,**x):
    while len(corpo)%4:corpo.append(0)
    hdr['blocos'].append({'n':nome,'f':fmt,'o':len(corpo),'c':len(dados),**x});corpo.extend(struct.pack('<%d%s'%(len(dados),fmt),*dados))
def vet(nome,L,**x):
    m=max(max(abs(c) for c in v) for v in L) or 1e-9;bloco(nome,'h',[round(c/m*32767) for v in L for c in v],k=m,**x)
def esparso(nome,dic,ix,e=1.0,lim=2e-4,**x):
    """dic: vertice original -> delta em unidades do jogo"""
    L=[(ix[i],mulv(d,e)) for i,d in sorted(dic.items()) if i in ix and ln(d)*e>lim]
    if not L:print('vazio',nome);return
    m=max(max(abs(c) for c in d) for _,d in L);bloco('i:'+nome,'H',[i for i,_ in L]);bloco(nome,'h',[round(c/m*32767) for _,d in L for c in d],k=m,esp=1,**x)
for n,T in sorted(LC.items(),reverse=True):bloco(f'tri{n}','H',[IX[i] for t in T for i in t])
bloco('dente','H',[IX[i] for t in dent for i in t])
for n,T in sorted(LM.items(),reverse=True):bloco(f'mao{n}','H',[IM[i] for t in T for i in t])
for n,T in sorted(LP.items(),reverse=True):bloco(f'pe{n}','H',[IP[i] for t in T for i in t])
for n,T,U,I in(('tri',TC,TCu,IX),('mao',TMC,TMu,IM),('pe',TPC,TPu,IP)):
    us=sorted({u for t in U for u in t});iu={u:k for k,u in enumerate(us)};bloco(n+'C','H',[I[i] for t in T for i in t]);bloco(n+'Cu','H',[iu[u] for t in U for u in t])
    bloco(n+'uv','H',[max(0,min(65535,round(x*65535))) for u in us for x in VT[u]]);print('cheia',n,len(T))
for n,(vt,fs,L) in PELOS.items():
    M={}
    for f in fs:
        for c in f:M.setdefault(c,len(M))
    C=sorted(M,key=M.get);bloco('p:'+n,'H',[M[c] for f in fs for c in f]);bloco('p:uv:'+n,'H',[max(0,min(65535,round(x*65535))) for c in C for x in vt[c[1]]])
    bloco('p:r:'+n,'H',[IX[i] for c in C for i in L[c[0]][0]]);bloco('p:w:'+n,'h',[max(-32767,min(32767,round(x*8191))) for c in C for x in L[c[0]][1]]);vet('p:o:'+n,[mulv(L[c[0]][2],ESC) for c in C]);print('pelo',n,len(C),len(fs))
bloco('cav','b',[round(CAV.get(i,0)*127) for i in ids])
# peso pescoco/tronco por vertice
def pw(i,pref):
    return sum(x for b,L in PW.items() if b.startswith(pref) for x in [L.get(i,0)])
PW={b:dict(L) for b,L in W.items() if b.startswith(('neck','spine','clav','shoul','breast'))}
bloco('wPes','B',[min(255,round(255*pw(i,'neck'))) for i in ids]);bloco('wTor','B',[min(255,round(255*(pw(i,'spine')+pw(i,'clav')+pw(i,'shoul')+pw(i,'breast')))) for i in ids])
DED=(.10,.16,.10),(.05,.05,.05);PUN=(1.15,1.45,.75),(.35,.45,.55)
for k,S in FORMAS.items():
    vet('cab:'+k,locCab(S))
    if k in('HJ','HJf','HJg','MJ','MV','HV','CM'):
        m=pose_mao(S,*DED);vet('mao:'+k,[m[i] for i in im]);g_=pose_mao(S,*PUN)
        if k in('HJ','MJ'):vet('punho:'+k,[sub(g_[i],m[i]) for i in im])
    if k in('HJ','MJ','CM'):
        p=pose_pe(S);vet('pe:'+k,[p[i] for i in ip])
# ---------- tracos de rosto ----------
TR={}
def traco(n,*ps):
    d={}
    for p in ps:
        for i,v in alvo(p).items():d[i]=add(d.get(i,(0,0,0)),v)
    esparso('t:'+n,d,IX,ESC);TR[n]=1
for n in('head-oval','head-round','head-square','head-triangular','head-invertedtriangular','head-diamond','head-rectangular','head-fat-incr','head-fat-decr','head-age-incr','head-scale-horiz-incr','head-scale-horiz-decr','head-scale-vert-incr','head-scale-vert-decr'):traco(n[5:],'head/'+n)
for p in sorted(os.listdir(D+'/targets/nose')):
    if p.endswith('.target'):
        n=p[:-7]
        if any(q in n for q in('hump','base-down','base-up','width1','width2','width3','volume','curve-concave','curve-convex','greek-incr','compression','point-down','point-up','scale-vert','scale-depth','flaring','nostrils-width','septum-angle')):traco(n,'nose/'+n)
for n in('chin-bones-incr','chin-cleft-incr','chin-height-incr','chin-height-decr','chin-jaw-drop-incr','chin-prominent-incr','chin-prominent-decr','chin-width-incr','chin-width-decr','chin-triangle','chin-prognathism-incr'):traco(n,'chin/'+n)
for n in('bones-incr','bones-decr','inner-decr','inner-incr','volume-incr','volume-decr','trans-up','trans-down'):traco('cheek-'+n,'cheek/l-cheek-'+n,'cheek/r-cheek-'+n)
for n in('forehead-scale-vert-incr','forehead-scale-vert-decr','forehead-temple-decr','forehead-nubian-incr','forehead-trans-backward'):traco(n,'forehead/'+n)
for n in('angle-down','angle-up','trans-down','trans-up','trans-forward'):traco('brow-'+n,'eyebrows/eyebrows-'+n)
ol=sorted(q[:-7] for q in os.listdir(D+'/targets/eyes') if q.endswith('.target'))
for n in('scale-incr','scale-decr','trans-in','trans-out','bag-incr','eyefold-down','corner1-down','corner1-up','corner2-down','push1-in','push2-out','height2-decr','height2-incr','eyefold-angle-down'):
    if 'l-eye-'+n in ol:traco('eye-'+n,'eyes/l-eye-'+n,'eyes/r-eye-'+n)
    else:print('sem olho',n)
bo=[q[:-7] for q in os.listdir(D+'/targets/mouth') if q.endswith('.target')]
for n in('mouth-scale-horiz-incr','mouth-scale-horiz-decr','mouth-upperlip-volume-decr','mouth-upperlip-volume-incr','mouth-lowerlip-volume-incr','mouth-lowerlip-volume-decr','mouth-angles-down','mouth-angles-up','mouth-trans-down','mouth-trans-up','mouth-dimples-in','mouth-laugh-lines-in'):
    if n in bo:traco(n,'mouth/'+n)
    else:print('sem boca',n,[b for b in bo if n[:12] in b][:8])
for n in('scale-incr','scale-decr','lobe-incr','wing-incr','rot-forward'):
    if os.path.exists(D+f'/targets/ears/l-ear-{n}.target'):traco('ear-'+n,f'ears/l-ear-{n}',f'ears/r-ear-{n}')
asy=sorted(q[:-7] for q in os.listdir(D+'/targets/asym') if q.endswith('.target'));print('asym',asy)
for n in asy:
    if n.endswith('-l') and any(q in n for q in('nose-','jaw','mouth','brown','eye-','cheek','chin')):traco(n,'asym/'+n)
# ---------- expressoes: combinacoes de musculos ----------
E={'pisca':{'eye-left-closure':1,'eye-right-closure':1},
 'dor':{'eyebrows-left-down':.8,'eyebrows-right-down':.8,'eyebrows-left-inner-up':.75,'eyebrows-right-inner-up':.75,'eye-left-slit':.9,'eye-right-slit':1,'mouth-retraction':.35,'mouth-open':.14,'mouth-depression':.75,'nose-compression':.8,'nose-left-elevation':.5,'nose-right-elevation':.5},
 'raiva':{'eyebrows-left-down':1,'eyebrows-right-down':1,'eye-left-slit':.35,'eye-right-slit':.35,'nose-left-elevation':.5,'nose-right-elevation':.5,'nose-left-dilatation':.8,'nose-right-dilatation':.8,'mouth-compression':.7,'mouth-depression':.35},
 'grito':{'eyebrows-left-down':1,'eyebrows-right-down':1,'eye-left-slit':.4,'eye-right-slit':.4,'nose-left-elevation':.8,'nose-right-elevation':.8,'mouth-open':.85,'mouth-upward-retraction':.6,'mouth-retraction':.5,'neck-platysma':.9},
 'medo':{'eyebrows-left-inner-up':1,'eyebrows-right-inner-up':1,'eyebrows-left-up':.5,'eyebrows-right-up':.5,'eye-left-opened-up':.9,'eye-right-opened-up':.9,'mouth-part-later':.6,'mouth-retraction':.45,'neck-platysma':.4},
 'triste':{'eyebrows-left-inner-up':.9,'eyebrows-right-inner-up':.9,'eye-left-slit':.35,'eye-right-slit':.35,'mouth-depression':.8,'mouth-elevation':.3},
 'alegre':{'mouth-corner-puller':.75,'eye-left-slit':.4,'eye-right-slit':.4,'eyebrows-left-extern-up':.2,'eyebrows-right-extern-up':.2},
 'desprezo':{'eyebrows-left-down':.5,'eyebrows-right-extern-up':.8,'eye-left-slit':.5,'eye-right-slit':.25,'mouth-corner-puller':.2,'mouth-compression':.5,'nose-left-elevation':.4},
 'esforco':{'eyebrows-left-down':.8,'eyebrows-right-down':.8,'eye-left-slit':.7,'eye-right-slit':.7,'mouth-retraction':.8,'mouth-upward-retraction':.4,'nose-compression':.5,'neck-platysma':.7},
 'frio':{'eyebrows-left-inner-up':.5,'eyebrows-right-inner-up':.5,'eyebrows-left-down':.4,'eyebrows-right-down':.4,'eye-left-slit':.5,'eye-right-slit':.5,'mouth-compression':.6,'mouth-elevation':.5},
 'surpresa':{'eyebrows-left-up':1,'eyebrows-right-up':1,'eye-left-opened-up':.8,'eye-right-opened-up':.8,'mouth-open':.3},
 'cansaco':{'eye-left-closure':.42,'eye-right-closure':.45,'eyebrows-left-inner-up':.3,'eyebrows-right-inner-up':.3,'mouth-depression':.4,'mouth-part-later':.3},
 'falaA':{'mouth-open':.48,'mouth-part-later':.4},'falaO':{'mouth-open':.25,'mouth-pursing':.6,'mouth-protusion':.4},'falaE':{'mouth-retraction':.45,'mouth-part-later':.6,'mouth-open':.12}}
hdr['ex']=list(E)
for n,c in E.items():
    d={}
    for u,k in c.items():
        for i,v in EX[u].items():d[i]=add(d.get(i,(0,0,0)),mulv(v,k))
    esparso('e:'+n,d,IX,ESC,1e-4)
# ---------- mapas de raio ----------
def raios(S):
    ch=alt(S)[0];J={n:jt(S,n+'____head') for n in('upperleg01.L','lowerleg01.L','foot.L','spine05','spine03','spine01','neck01','head','upperarm01.L','lowerarm01.L','wrist.L','root')}
    Y=lambda n:(J[n][1]-ch)*ESC
    yL=Y('upperleg01.L');m={'hips':yL+.03,'leg':[J['upperleg01.L'][0]*ESC,-.03],'knee':-(yL-Y('lowerleg01.L')),'ankle':-(Y('lowerleg01.L')-Y('foot.L')),'arm':[J['upperarm01.L'][0]*ESC,0],
       'elbow':-ln(sub(J['upperarm01.L'],J['lowerarm01.L']))*ESC,'wrist':-ln(sub(J['lowerarm01.L'],J['wrist.L']))*ESC,'waist':.12,'torso':.22}
    yS=Y('upperarm01.L');yN=Y('neck01');yT=m['hips']+.34;m['arm'][1]=yS-yT;m['neck']=yN-yT;m['head']=Y('head')-yN;m['headZ']=J['head'][2]*ESC;m['alt']=(alt(S)[1]-ch)*ESC
    T=[t for t in BT if all(reg(i) in('tronco','coxa','pescoco','arm') for i in t)]
    P=[mulv((p[0],p[1]-ch,p[2]),ESC) for p in S[:13380]]
    def corta(T,y,zc,xc,n,meia,lim,Pq):
        """maior raio da fatia horizontal em cada direcao"""
        seg=[]
        for a,b,c in T:
            A,Bb,C=Pq[a],Pq[b],Pq[c]
            if min(A[1],Bb[1],C[1])>y or max(A[1],Bb[1],C[1])<y:continue
            q=[]
            for p,r in((A,Bb),(Bb,C),(C,A)):
                if(p[1]-y)*(r[1]-y)<0:
                    t=(y-p[1])/(r[1]-p[1]);q.append((p[0]+(r[0]-p[0])*t-xc,p[2]+(r[2]-p[2])*t-zc))
            if len(q)==2:seg.append(q)
        o=[]
        for k in range(n):
            a=(math.pi*k/(n-1)) if meia else 2*math.pi*k/n;dx,dz=math.sin(a),math.cos(a);best=0
            for(x0,z0),(x1,z1) in seg:
                ex,ez=x1-x0,z1-z0;det=dx*ez-dz*ex
                if abs(det)<1e-12:continue
                t=(x0*ez-z0*ex)/det;u=(x0*dz-z0*dx)/det
                if -1e-6<=u<=1+1e-6 and t>best and t<lim(a):best=t
            o.append(best)
        return o
    ax=m['arm'][0];lv=[yL-.06,yL,m['hips']+.03,m['hips']+.08,m['hips']+.12,m['hips']+.20,yT-.06,yT,yT+.06,yT+.12,yT+.18,yS-.10,yS-.05,yS,yS+.035,yS+.07,(yS+.07+yN)/2+.01,yN+.02]
    lv=sorted(lv);tr=[]
    for y in lv:
        lm=(lambda a:.42) if y<yS-.12 else (lambda a:min(.42,(ax+.02)/max(.05,math.sin(a))))
        r=corta(T,y,0,0,17,True,lm,P);tr.append([x if x>0 else min(.26,lm(math.pi*k/16)) for k,x in enumerate(r)])
    for r in tr:
        for k in range(17):
            if r[k]<=0:
                viz=[r[j] for j in range(17) if r[j]>0];r[k]=min(viz) if viz else .1
    # membros: gira cada um para pender em -y
    def membro(a,b,c,regs,n1,n2):
        A,Bq,C=jt(S,a+'____head'),jt(S,b+'____head'),jt(S,c+'____head');r1=align(sub(Bq,A),(0,-1,0));r2=align(sub(C,Bq),(0,-1,0));o=[]
        Tm=[t for t in BT if all(S[i][0]>-.02 for i in t) and all(reg(i) in regs for i in t)]
        u={i for t in Tm for i in t};P1={i:mulv(r1(sub(S[i],A)),ESC) for i in u};P2={i:mulv(r2(sub(S[i],Bq)),ESC) for i in u}
        l1,l2=ln(sub(Bq,A))*ESC,ln(sub(C,Bq))*ESC
        for k in range(n1):o.append(corta(Tm,-l1*(k/n1*.96+.04),0,0,16,False,lambda a:.22,P1))
        for k in range(n2):o.append(corta(Tm,-l2*(k/(n2-1)*.96+.03),0,0,16,False,lambda a:.16,P2))
        for r in o:
            v=[x for x in r if x>0] or[.05];mm=sum(v)/len(v)
            for q in range(16):
                if r[q]<=0:r[q]=mm
        return o
    return m,lv,tr,membro('upperarm01.L','lowerarm01.L','wrist.L',('arm','ante','mao','tronco'),5,6),membro('upperleg01.L','lowerleg01.L','foot.L',('coxa','canela','pe'),6,7)
hdr['med']={}
for k,S in FORMAS.items():
    m,lv,tr,br,pn=raios(S);hdr['med'][k]={q:([round(x,4) for x in v] if isinstance(v,list) else round(v,4)) for q,v in m.items()}
    bloco('lv:'+k,'f',lv);bloco('tr:'+k,'f',[x for r in tr for x in r]);bloco('br:'+k,'f',[x for r in br for x in r]);bloco('pn:'+k,'f',[x for r in pn for x in r])
    # olhos: centro e raio no referencial da cabeca
    h=jt(S,'head____head');e=[S[i] for f in F['helper-l-eye'] for i in f];c=mulv((sum(p[0] for p in e),sum(p[1] for p in e),sum(p[2] for p in e)),1/len(e));r=max(ln(sub(p,c)) for p in e)
    hdr['med'][k]['olho']=[round(x*ESC,5) for x in sub(c,h)]+[round(r*ESC,5)]
# casca do cranio por altura: raio horizontal da cabeca, para cabelo, barba e chapeu
ORE={i for i in range(13380) if abs(B[i][0])>.70 and jH[1]-.30<B[i][1]<jH[1]+.85 and B[i][2]<jH[2]+.75}
def casca(S,k):
    h=jt(S,'head____head');T=[t for t in LC[4600] if not any(i in ORE for i in t)];u=[S[i] for t in T for i in t];top=max(p[1] for p in u)
    qx=min(S[i][1] for i in range(13380) if DOM.get(i,(0,''))[1]=='jaw' and S[i][2]>h[2]+.5);zs=[p[2] for p in u if p[1]>h[1]+.6];zc=(max(zs)+min(zs))/2;RY=(top-qx)/2*1.06;yc=top-RY
    hdr['med'][k]['cas']=[round((yc-h[1])*ESC,5),round((zc-h[2])*ESC,5),round(RY*ESC,5)];o=[]
    for j in range(25):
        y=yc+RY*math.cos(math.pi*j/24)*.999;seg=[]
        for t in T:
            A,Bb,C=S[t[0]],S[t[1]],S[t[2]]
            if min(A[1],Bb[1],C[1])>y or max(A[1],Bb[1],C[1])<y:continue
            q=[]
            for p,r in((A,Bb),(Bb,C),(C,A)):
                if(p[1]-y)*(r[1]-y)<0:
                    w=(y-p[1])/(r[1]-p[1]);q.append((p[0]+(r[0]-p[0])*w,p[2]+(r[2]-p[2])*w-zc))
            if len(q)==2:seg.append(q)
        L=[]
        for q in range(17):
            a=math.pi*q/16;dx,dz=math.sin(a),math.cos(a);best=0
            for(x0,z0),(x1,z1) in seg:
                ex,ez=x1-x0,z1-z0;det=dx*ez-dz*ex
                if abs(det)<1e-12:continue
                w=(x0*ez-z0*ex)/det;v=(x0*dz-z0*dx)/det
                if -1e-6<=v<=1+1e-6 and w>best:best=w
            L.append(best*ESC)
        for q in range(17):           # buraco da orelha: interpola vizinhos
            if L[q]<=0 and 0<j<24:
                a=next((L[w] for w in range(q,-1,-1) if L[w]>0),0);b=next((L[w] for w in range(q,17) if L[w]>0),a);L[q]=((a or b)+(b or a))/2
        o+=L
    return o
for k in FORMAS:bloco('cs:'+k,'f',casca(FORMAS[k],k))
hdr['tracos']=list(TR);h=json.dumps(hdr,separators=(',',':')).encode();h+=b' '*((4-len(h)%4)%4)
open(OUT,'wb').write(struct.pack('<I',len(h))+h+bytes(corpo));print('bytes',len(h)+len(corpo)+4);print(json.dumps(hdr['med']['HJ']),json.dumps(hdr['med']['MJ']),json.dumps(hdr['med']['CM']))
