"""Peças de roupa do MakeHuman Community (CC0 e CC BY) ajustadas ao corpo de homem e de mulher -> bin e fotos da prancha.
Uso: python3 -I ferramentas/roupa.py DATA_DO_MAKEHUMAN PASTA_DAS_PECAS PASTA_PELOS SAIDA"""
import glob,json,os,re,struct,subprocess,sys
D,R,C,O=sys.argv[1:5];os.makedirs(O+'/tex',exist_ok=True)
PECAS={'tunica':'rehmanpolanski_viking_tunic','calcaLa':'toigo_wool_pants','bota':'punkduck_medieval_boots','vestido':'punkduck_medieval_dress','avental':'elvs_ladies_apron','habito':'donitz_monk_robe','capuz':'donitz_monk_robe_hood','capuzBaixo':'donitz_monk_robe_hood_down','gorro':'mindfront_knitted_hat_01','saia':'toigo_long_full_skirt','bufante':'toigo_harem_pants','luva':'toigo_gloves_medium','gorroPele':'mindfront_sherpa_hat','botaPele':'punkduck_winter_boots'}
V=[];VT=[];G={}
g=''
for l in open(D+'/3dobjs/base.obj'):
    t=l.split()
    if not t:continue
    if t[0]=='v':V.append([float(x) for x in t[1:4]])
    elif t[0]=='vt':VT.append((float(t[1]),float(t[2])))
    elif t[0]=='g':g=t[1]
    elif t[0]=='f':
        q=[tuple(int(x)-1 for x in q.split('/')[:2]) for q in t[1:]];G.setdefault(g,[]).append(q)
body=G['body'];olho=G['helper-l-eye']+G['helper-r-eye']
# peso do braço por vértice, para baixar os braços da pose de estúdio
W=json.load(open(D+'/rigs/default_weights.mhw'))['weights'];BR=[{},{}];CB={}
for b,L in W.items():
    if re.match(r'(upperarm|lowerarm|wrist|metacarpal|finger)',b):
        for i,w in L:BR[b.endswith('.R')][i]=BR[b.endswith('.R')].get(i,0)+w
    if re.match(r'(head|neck|jaw|eye|oris|levator|orbicularis|risorius|special|temporalis|oculi|tongue|wrist|metacarpal|finger|foot|toe)',b):
        for i,w in L:CB[i]=CB.get(i,0)+w
def forma(L):
    P=[v[:] for v in V]
    for n,k in L:
        for l in open(f'{D}/targets/{n}.target'):
            if l[0]=='#' or not l.strip():continue
            i,x,y,z=l.split();i=int(i)
            for e,d in enumerate((x,y,z)):P[i][e]+=float(d)*k
    return P
M='macrodetails/';CORPO={s:forma([(M+f'caucasian-{q}-young',1),(M+f'universal-{q}-young-averagemuscle-averageweight',1)]) for s,q in(('h','male'),('m','female'))}
def baixa(P,pw,P0):
    # P pontos, pw pesos (esq, dir), P0 corpo que dá o ombro
    import math
    for l,g in enumerate(('joint-l-shoulder','joint-r-shoulder')):
        J={i for f in G[g] for i,_ in f};c=[sum(P0[i][e] for i in J)/len(J) for e in range(3)];a=math.radians(ANG)*(-1 if l==0 else 1);C,Z=math.cos(a),math.sin(a)
        for q,p in enumerate(P):
            w=pw(l,q)
            if w>0:x,y=p[0]-c[0],p[1]-c[1];p[0]+=(x*C-y*Z-x)*w;p[1]+=(x*Z+y*C-y)*w
    return P
ANG=33
def obj(p):
    n=0;uv=[];F=[]
    for l in open(p,errors='ignore'):
        t=l.split()
        if not t:continue
        if t[0]=='v':n+=1
        elif t[0]=='vt':uv.append((float(t[1]),float(t[2])))
        elif t[0]=='f':F.append([tuple(int(x or 1)-1 for x in q.split('/')[:2]) for q in t[1:]])
    return n,uv,F
def mhclo(p):
    A=[];sc={};dl=set();md='';ob=''
    for l in open(p,errors='ignore'):
        t=l.split()
        if not t or l[0]=='#':continue
        if t[0] in('x_scale','y_scale','z_scale'):sc['xyz'.index(t[0][0])]=(int(t[1]),int(t[2]),float(t[3]))
        elif t[0]=='obj_file':ob=t[1]
        elif t[0]=='verts':md='v'
        elif t[0]=='delete_verts':md='d'
        elif re.match(r'^-?\d',t[0]):
            if md=='d':
                q=l.replace('-',' - ').split();i=0
                while i<len(q):
                    if i+2<len(q) and q[i+1]=='-':dl|=set(range(int(q[i]),int(q[i+2])+1));i+=3
                    else:dl.add(int(q[i]));i+=1
            elif md=='v':A.append(((int(t[0]),),(1,),(0,0,0)) if len(t)==1 else (tuple(map(int,t[:3])),tuple(map(float,t[3:6])),tuple(map(float,t[6:9]))))
    return A,sc,dl,ob
def veste(A,sc,P):
    k=[abs(P[sc[e][0]][e]-P[sc[e][1]][e])/sc[e][2] if e in sc else 1 for e in range(3)]
    R=[[sum(P[i][e]*w for i,w in zip(ix,ws))+d[e]*k[e] for e in range(3)] for ix,ws,d in A]
    return baixa(R,lambda l,q:sum(BR[l].get(i,0)*w for i,w in zip(*A[q][:2])),P)
blob=b'';H=[]
def poe(b):
    global blob
    blob+=b'\0'*(-len(blob)%4);o=len(blob);blob+=b;return o
def malha(nome,P,uv,F,extra={}):
    m={};p=[];u=[];I=[]
    for f in F:
        q=[]
        for a in f:
            if a not in m:m[a]=len(m);p+=[c*.1 for c in P[a[0]]];u+=uv[a[1]] if uv else (0,0)
            q.append(m[a])
        for i in range(1,len(q)-1):I+=[q[0],q[i],q[i+1]]
    H.append({'n':nome,'nv':len(m),'ni':len(I),'p':poe(struct.pack('<%df'%len(p),*p)),'u':poe(struct.pack('<%df'%len(u),*u)),'i':poe(struct.pack('<%dI'%len(I),*I)),'r':poe(struct.pack('<%dI'%len(m),*[a[0] for a in m])),**extra})
TX={}
for k,d in PECAS.items():
    cl=glob.glob(f'{R}/{d}/*.mhclo')[0];A,sc,dl,ob=mhclo(cl);n,uv,F=obj(f'{R}/{d}/{ob}');assert n==len(A),(k,n,len(A))
    t=dict(re.findall(r'^(diffuseTexture|normalmapTexture)\s+(\S+)',open(glob.glob(f'{R}/{d}/*.mhmat')[0]).read(),re.M));tx={}
    for a,b in(('diffuseTexture','c'),):
        if k not in('bota','vestido','botaPele','gorroPele'):continue
        if a in t and os.path.exists(f'{R}/{d}/{os.path.basename(t[a])}'):
            rec=k in('avental','touca','blusa');fo='png' if rec and b=='c' else 'jpeg';s=f'{k}-{b}.{"png" if fo=="png" else "jpg"}';subprocess.run(['sips','-Z','1024','-s','format',fo,f'{R}/{d}/{os.path.basename(t[a])}','--out',f'{O}/tex/{s}'],check=True,capture_output=True);tx[b]=s
    for s in 'hm':malha(f'{k}:{s}',veste(A,sc,CORPO[s]),uv,F,{'esc':sorted(dl) if s=='h' else [],'tx':tx})
    print(k,n,len(F),tx,len(dl))
for k in('short02','ponytail01','eyebrow001'):
    q=glob.glob(f'{C}/**/{k}.mhclo',recursive=True)
    if q:
        A,sc,dl,ob=mhclo(q[0]);n,uv,F=obj(os.path.dirname(q[0])+'/'+ob)
        for s in 'hm':malha(f'cab-{k}:{s}',veste(A,sc,CORPO[s]),uv,F)
        for f in glob.glob(os.path.dirname(q[0])+'/*diffuse*.png'):subprocess.run(['sips','-Z','1024',f,'--out',f'{O}/tex/cab-{k}.png'],check=True,capture_output=True)
        print('cabelo',k,n)
for s in 'hm':
    P=baixa([v[:] for v in CORPO[s]],lambda l,q:BR[l].get(q,0),CORPO[s]);malha('corpo:'+s,P,VT,body,{'nu':sorted(i for i,w in CB.items() if w>.5)});malha('olho:'+s,P,VT,olho)
h=json.dumps(H,separators=(',',':')).encode();h+=b' '*(-len(h)%4);open(O+'/roupa.bin','wb').write(struct.pack('<I',len(h))+h+blob);print((len(h)+len(blob))>>10,'KB')
