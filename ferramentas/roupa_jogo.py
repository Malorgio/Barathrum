#!/usr/bin/env python3
"""Peças de roupa (MakeHuman Community, CC0 e CC BY) prontas para o jogo: ajustadas às mesmas formas do corpo
(jovem, forte, gordo, magro, velho, criança), na pose de descanso, em três níveis de malha.
Uso: python3 -I ferramentas/roupa_jogo.py DATA_DO_MAKEHUMAN PASTA_DAS_PECAS assets/roupa.bin"""
import glob,json,math,multiprocessing as mp,os,re,struct,sys
D,R,SAI=sys.argv[1:4];AQ=os.path.dirname(os.path.abspath(__file__))
# o corpo do jogo é a referência: formas, juntas, escala e redutor vêm de corpo.py
q=open(AQ+'/corpo.py',encoding='utf8').read();q=q[:q.index('# ---------- cabeca')].replace('out[alvos.pop(0)]=[T[k]','out[alvos.pop(0)]=[(k,)+tuple(T[k])')
q=q.replace('\n    return out\n','\n    for x in alvos:out[x]=[(k,)+tuple(T[k]) for k in range(len(T)) if vivo[k]]\n    return out\n')  # sem mais o que juntar: fica o menor alcançado
q=re.sub(r'\nc2,c8=curv.*?\nCAV=[^\n]*','',q,flags=re.S)
sys.argv=['x',D,'x'];exec(q)
q=open(AQ+'/roupa.py',encoding='utf8').read();exec(q[q.index('def obj('):q.index('def veste(')])
PARTES=(('ba',('upperarm',)),('aa',('lowerarm','wrist','metacarpal','finger')),('cx',('upperleg',)),('cn',('lowerleg',)),('pe',('foot','toe')))
PS={}
for b,L in W.items():
    for n,p in PARTES:
        if b.startswith(p):
            d=PS.setdefault((n,b[-1]),{})
            for i,x in L:d[i]=d.get(i,0)+x
H_=('HJ','HJf','HJg','HJm','HV');M_=('MJ','MJg','MJm','MV');C_=('CM',)
CORTE=lambda f:f
PECAS={ # pasta, forma que dá a malha, formas, afastamento, corte (altura em metros da prancha), pernas?, níveis
 'tunica':('rehmanpolanski_viking_tunic','HJ',H_+C_,.0045,None,0,(3000,1300,480)),
 'calca':('toigo_wool_pants','HJ',H_+C_,.002,lambda x,y,z:y>.95,1,(1300,640,260)),
 'bota':('punkduck_medieval_boots','HJ',H_+M_+C_,0,None,1,(2000,800,280)),
 'vestido':('punkduck_medieval_dress','MJ',M_+C_,.003,None,0,(3600,1500,560)),
 'avental':('elvs_ladies_apron','MJ',H_+M_,.006,lambda x,y,z:y<.775,0,(2200,900,320)),
 'habito':('donitz_monk_robe','HJ',H_,0,None,0,(4200,1700,640)),
 'capuz':('donitz_monk_robe_hood','MJ',H_+M_+C_,0,None,0,(2400,1000,380)),
 'capuzBaixo':('donitz_monk_robe_hood_down','HJ',H_+M_,0,None,0,(2400,1000,380)),
 'gorro':('mindfront_knitted_hat_01','HJ',H_+C_,.006,None,0,(440,300,150))}
MG={'tunica':.80,'habito':.78}
def avmexe(x,y,z):return(x*(1+(1-y)*.5),max(.545,1-(1-y)*2.3),z+((1-y)*.22 if z>0 else 0)) if y<1 else (x,y,z)
def zona(n,uv,p):
    u=sum(a[0] for a in uv)/3;v=sum(a[1] for a in uv)/3;x=sum(a[0] for a in p)/3;y=sum(a[1] for a in p)/3
    if n=='tunica':
        if u<.545 and v<.28:return 1
        if .948<y<1.0 and abs(x)<.235:return 2
        if .745<y<.782:return 3
    if n=='vestido' and v>.95:return 3
    return 0
def cru(A,sc,P):
    k=[abs(P[sc[e][0]][e]-P[sc[e][1]][e])/sc[e][2] if e in sc else 1 for e in range(3)]
    return[tuple(sum(P[i][e]*w for i,w in zip(ix,ws))+d[e]*k[e] for e in range(3)) for ix,ws,d in A]
def pesos(A):
    o={}
    for k,d in PS.items():o[k]=[max(0,min(1,sum(d.get(i,0)*w for i,w in zip(ix,ws)))) for ix,ws,_ in A]
    return o
def pose(R_,pw,P,pernas,mg=1):
    """braço e perna pendem em -y, como no esqueleto do jogo; devolve em metros do jogo"""
    ch=alt(P)[0];o=[[p[0],p[1]-ch,p[2]] for p in R_]
    def mov(k,f):
        for q,w in enumerate(pw[k]):
            if w>1e-4:
                n=f(R_[q])
                for e in range(3):o[q][e]+=(n[e]-(R_[q][e]-(ch if e==1 else 0)))*w
    for s in 'LR':
        a,b,c=(jt(P,x+'.'+s+'____head') for x in('upperarm01','lowerarm01','wrist'));r1,r2=align(sub(b,a),(0,-1,0)),align(sub(c,b),(0,-1,0));l=ln(sub(b,a))
        # manga larga ao pender vira ombreira: junta ao braço e baixa o alto do ombro
        def f1(p):v=r1(sub(p,a));return(a[0]+v[0]*mg,a[1]-ch+(v[1]*1.06 if v[1]<0 else v[1]*(1-(1-mg)*1.6)),v[2]*(mg+1)/2)
        def f2(p):v=r2(sub(p,b));return(a[0]+v[0],a[1]-ch-l*1.06+(v[1]*1.05 if v[1]<0 else v[1]),v[2])
        mov(('ba',s),f1);mov(('aa',s),f2)
        if pernas:
            a,b,c,t=(jt(P,x+'.'+s+'____head') for x in('upperleg01','lowerleg01','foot','toe2-1'));r1,r2=align(sub(b,a),(0,-1,0)),align(sub(c,b),(0,-1,0));d=sub(t,c);an=-math.atan2(d[0],d[2])
            def g1(p):v=r1(sub(p,a));e=(a[1]-b[1])/ln(sub(b,a));return(a[0]+v[0],a[1]-ch+v[1]*e,v[2])
            def g2(p):v=r2(sub(p,b));e=(b[1]-c[1])/ln(sub(c,b));return(a[0]+v[0],b[1]-ch+v[1]*e,v[2])
            def g3(p):v=rot(sub(p,c),(0,1,0),an);return(a[0]+v[0],c[1]-ch+v[1],v[2])
            mov(('cx',s),g1);mov(('cn',s),g2);mov(('pe',s),g3)
    return[tuple(c*ESC for c in p) for p in o]
def abre(n):
    d=PECAS[n][0];cl=glob.glob(f'{R}/{d}/*.mhclo')[0];lic=next((l for l in open(cl,errors='ignore') if 'license' in l.lower()),'');assert 'agpl' not in lic.lower(),(n,lic)
    A,sc,_,ob=mhclo(cl);_,uv,F=obj(f'{R}/{d}/{ob}');return A,sc,uv,F
def norm(P,T):
    N=[[0,0,0] for _ in P]
    for a,b,c in T:
        n=cross(sub(P[b],P[a]),sub(P[c],P[a]))
        for i in(a,b,c):
            for e in range(3):N[i][e]+=n[e]
    return[nrm(n) for n in N]
def anel(P,T,ar,mx):
    g={}
    for t in T:
        if max(ar[i] for i in t)>.3:continue
        a,b,c=(P[i] for i in t)
        for p in(a,b,c,mulv(add(a,b),.5),mulv(add(b,c),.5),mulv(add(c,a),.5),mulv(add(add(a,b),c),1/3)):
            k=(int(p[1]/.02),int((math.atan2(p[0],p[2]+.015)/math.tau%1)*48));r=math.hypot(p[0],p[2]+.015);g[k]=(max if mx else min)(g.get(k,r),r)
    return g
def faz(n):
    d,b0,fs,fora,corta,pernas,niv=PECAS[n];A,sc,uv,F=abre(n);pw=pesos(A);B0=FORMAS[b0];c0=alt(B0)[0]
    r0=cru(A,sc,B0);pr=[(p[0]*.1,(p[1]-c0)*.1,p[2]*.1) for p in r0]
    T=[];TU=[]
    for f in F:
        for i in range(1,len(f)-1):
            t=(f[0],f[i],f[i+1])
            if len({c[0] for c in t})<3 or corta and (all if n=='avental' else any)(corta(*pr[c[0]]) for c in t):continue
            T.append(tuple(c[0] for c in t));TU.append(tuple(c[1] for c in t))
    ar=[max(pw['ba','L'][i]+pw['aa','L'][i],pw['ba','R'][i]+pw['aa','R'][i]) for i in range(len(A))]
    # ilhas da foto e zonas de cor: cada triângulo guarda a sua
    pai={}
    def raiz(x):
        while pai.setdefault(x,x)!=x:pai[x]=pai[pai[x]];x=pai[x]
        return x
    for t in TU:pai[raiz(t[0])]=raiz(t[1]);pai[raiz(t[1])]=raiz(t[2])
    Z=[zona(n,[uv[c] for c in tu],[pr[i] for i in t]) for t,tu in zip(T,TU)];IL=[raiz(t[0]) for t in TU];UV={}
    for t,tu,k in zip(T,TU,IL):
        for i,c in zip(t,tu):UV.setdefault((i,k),uv[c])
    zv={}
    for t,z in zip(T,Z):
        for i in t:zv.setdefault(i,set()).add(z)
    pos={}
    for f in sorted(fs,key=lambda f:f!=b0):
        P=FORMAS[f];r=r0 if f==b0 else cru(A,sc,P);p=pose(r,pw,P,pernas,MG.get(n,1));N=norm(p,T);p=[add(a,mulv(m,fora*ESC*10)) for a,m in zip(p,N)]
        if n=='avental':
            h=(alt(P)[1]-alt(P)[0])/(alt(FORMAS['MJ'])[1]-alt(FORMAS['MJ'])[0]);u=ESC*10*h;q=[a[1]/u for a in p]
            if f=='MJ':ref=q
            c=[y for y,m in zip(q,ref) if .97<m<1.03];cin=sum(c)/len(c)-1  # a cintura de cada forma; dali para baixo o pano cai igual
            p=[mulv((lambda v:(v[0],v[1]+(cin if m<1 else 0) if m<1 else y,v[2]))(avmexe(a[0]/u,m,a[2]/u)),u) for a,y,m in zip(p,q,ref)]
        pos[f]=p
    if n=='avental':
        for fx,un in((H_,'tunica'),(M_,'vestido')):
            Au,su,_,Fu=abre(un);wu=pesos(Au);Tu=[(f[0][0],f[i][0],f[i+1][0]) for f in Fu for i in range(1,len(f)-1)];au=[max(wu['ba',s][i]+wu['aa',s][i] for s in 'LR') for i in range(len(Au))]
            for f in fx:
                pu=pose(cru(Au,su,FORMAS[f]),wu,FORMAS[f],0,MG.get(un,1));nu=norm(pu,Tu);pu=[add(a,mulv(m,PECAS[un][3]*ESC*10)) for a,m in zip(pu,nu)];g=anel(pu,Tu,au,1);p=pos[f];h=anel(p,T,[0]*len(p),0)
                e={k:min(.14,max(0,g.get(k,0)+.010-r)) for k,r in h.items()}
                e={k:max([v]+[e.get((k[0]+i,(k[1]+j)%48),0) for i in(-1,0,1) for j in(-1,0,1)]) for k,v in e.items()}
                for i,a in enumerate(p):
                    if a[1]>(1.42 if fx is H_ else 1.30)*ESC*10:continue
                    y=a[1]/.02-.5;w=(math.atan2(a[0],a[2]+.015)/math.tau%1)*48-.5;s=t=0
                    for dy in(0,1):
                        for dw in(0,1):
                            v=e.get((math.floor(y)+dy,(math.floor(w)+dw)%48))
                            if v is not None:k=abs(1-dy-(y%1))*abs(1-dw-(w%1));s+=v*k;t+=k
                    if t:v=s/t;l=math.hypot(a[0],a[2]+.015) or 1;p[i]=(a[0]*(1+v/l),a[1],a[2]+(a[2]+.015)*v/l)
    p=pos[b0];N=norm(p,T);viz={}
    for t in T:
        for i in t:viz.setdefault(i,set()).update(t)
    S_=p
    for _ in range(3):S_=[mulv(tuple(sum(S_[j][e] for j in viz[i]) for e in range(3)),1/len(viz[i])) if i in viz else S_[i] for i in range(len(p))]
    cav=[dot(sub(S_[i],p[i]),N[i]) for i in range(len(p))]
    ps={i:8 if len(z)>1 else 2.2 if ar[i]>.3 else 1 for i,z in zv.items()}
    LV=reduz(T,[x for x in niv if x<len(T)] or [len(T)-2],ps,{i:mulv(p[i],1/ESC) for i in viz})
    # escala da trama: quatro voltas por metro, pela mediana da peça
    e=[]
    for t,tu in zip(T,TU):
        a,b=ln(sub(p[t[0]],p[t[1]])),math.hypot(uv[tu[0]][0]-uv[tu[1]][0],uv[tu[0]][1]-uv[tu[1]][1])
        if b>1e-6:e.append(a/b)
    e=sorted(e)[len(e)//2]*4;M={};tr={}
    for x in sorted(LV):
        o=[]
        for t in LV[x]:
            k=t[0]
            for i in t[1:]:o.append(M.setdefault((i,IL[k],Z[k]),len(M)))
        tr[x]=o
    V_=list(M);esq=[1 if pw['ba','L'][i]+pw['aa','L'][i]>=pw['ba','R'][i]+pw['aa','R'][i] else -1 for i,_,_ in V_]
    if jt(B0,'upperarm01.L____head')[0]<0:esq=[-x for x in esq]
    assert len(tr)==3,(n,list(tr))
    print(n,len(T),{k:len(t)//3 for k,t in tr.items()},'vertices',len(V_),flush=True)
    return n,{'tri':[tr[x] for x in sorted(tr,reverse=True)],'pos':{f:[pos[f][i] for i,_,_ in V_] for f in fs},'nor':[N[i] for i,_,_ in V_],'uv':[c*e for i,k,_ in V_ for c in UV.get((i,k),(0,0))],
        'ar':[round(127*min(1,ar[i])*s) for (i,_,_),s in zip(V_,esq)],'cav':[max(0,min(255,round(128+cav[i]*9000))) for i,_,_ in V_],'z':[z for _,_,z in V_]}
if __name__=='__main__':
    with mp.get_context('fork').Pool(4) as pool:RS=dict(pool.imap_unordered(faz,sorted(PECAS,key=lambda n:n not in('avental','habito'))))
    hdr=[];corpo=bytearray()
    def poe(n,fmt,L,**x):
        corpo.extend(b'\0'*(-len(corpo)%4));hdr.append({'n':n,'f':fmt,'o':len(corpo),'c':len(L),**x});corpo.extend(struct.pack('<%d%s'%(len(L),fmt),*L))
    for n in PECAS:
        r=RS[n]
        for i,t in enumerate(r['tri']):poe(f'{n}:t{i}','H',t)
        for f,p in r['pos'].items():poe(f'{n}:{f}','h',[round(c/2.2*32767) for v in p for c in v],k=2.2)
        poe(n+':n','b',[round(c*127) for v in r['nor'] for c in v]);m=max(map(abs,r['uv']));poe(n+':uv','h',[round(c/m*32767) for c in r['uv']],k=m)
        poe(n+':a','b',r['ar']);poe(n+':c','B',r['cav']);poe(n+':z','B',r['z'])
    h=json.dumps(hdr,separators=(',',':')).encode();h+=b' '*(-len(h)%4);open(SAI,'wb').write(struct.pack('<I',len(h))+h+corpo);print((len(h)+len(corpo))>>10,'KB')
