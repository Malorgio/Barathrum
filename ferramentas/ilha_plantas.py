"""Plantas de areia e de gelo do Poly Haven (CC0) -> assets/ilha-plantas.bin (mesmo formato de ilha.bin) e assets/ilha/*.jpg.
O arbusto é feito de folhas soltas: em vez de reduzir a malha, fica uma parte das folhas, mais largas.
Uso: python3 -I ferramentas/ilha_plantas.py PASTA_DO_POLYHAVEN PASTA_TEMP"""
import json,os,random,struct,subprocess,sys
D,TMP=sys.argv[1:3];AQ=os.path.dirname(os.path.abspath(__file__));RZ=os.path.dirname(AQ)
JSC='/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
# modelo, peça, triângulos (0 = como veio), fração das folhas, largura
L=[('wild_rooibos_bush','wild_rooibos_bush_c',0,.8,1.35),('wild_rooibos_bush','wild_rooibos_bush_d',0,.9,1.35),
   ('crystalline_iceplant','crystalline_iceplant_a_LOD0',620,1,1),('crystalline_iceplant','crystalline_iceplant_c_LOD0',480,1,1),
   ('dry_branches_medium_01','dry_branches_medium_01_a',420,1,1),('dry_branches_medium_01','dry_branches_medium_01_b',300,1,1)]
TY={5121:('B',1),5123:('H',2),5125:('I',4),5126:('f',4)};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def rot(q,v):
    x,y,z,w=q;a,b,c=v;tx,ty,tz=2*(y*c-z*b),2*(z*a-x*c),2*(x*b-y*a);return[a+w*tx+y*tz-z*ty,b+w*ty+z*tx-x*tz,c+w*tz+x*ty-y*tx]
def folhas(m,f,k,r):
    P,I=m['p'],m['i'];n=len(P)//3;pai=list(range(n));W={}
    def a(x):
        while pai[x]!=x:pai[x]=pai[pai[x]];x=pai[x]
        return x
    for v in range(n):
        c=tuple(round(P[v*3+e],5) for e in range(3));pai[a(v)]=a(W.setdefault(c,v))
    for t in range(0,len(I),3):pai[a(I[t+1])]=a(I[t]);pai[a(I[t+2])]=a(I[t])
    G={}
    for t in range(0,len(I),3):G.setdefault(a(I[t]),[]).append(I[t:t+3])
    J=[]
    for g in G.values():
        if len(g)>60:J+=sum(g,[]);continue   # galho fica inteiro
        if r.random()>f:continue
        vs={i for t in g for i in t};c=[sum(P[v*3+e] for v in vs)/len(vs) for e in range(3)]
        for v in vs:
            for e in range(3):P[v*3+e]=c[e]+(P[v*3+e]-c[e])*k
        J+=sum(g,[])
    print('  folhas',len(G),'triângulos',len(I)//3,'->',len(J)//3);m['i']=J;return m
def enxuga(m):
    M={};o={'p':[],'n':[],'u':[],'i':[]}
    for i in m['i']:
        if i not in M:M[i]=len(M);o['p']+=m['p'][i*3:i*3+3];o['n']+=m['n'][i*3:i*3+3];o['u']+=m['u'][i*2:i*2+2]
        o['i'].append(M[i])
    return o
blob=b'';H=[]
def poe(b):
    global blob
    blob+=b'\0'*(-len(blob)%4);o=len(blob);blob+=b;return o
for n,nm,al,f,k in L:
    p=f'{D}/m/{n}/';g=json.load(open(p+n+'.gltf'));B=[open(p+b['uri'],'rb').read() for b in g['buffers']]
    def acc(i):
        a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];t,s=TY[a['componentType']];c=NC[a['type']];st=v.get('byteStride') or s*c;o=v.get('byteOffset',0)+a.get('byteOffset',0);r=[]
        for q in range(a['count']):r+=struct.unpack_from('<'+t*c,B[v['buffer']],o+q*st)
        return r
    m={'p':[],'n':[],'u':[],'i':[]};nd=next(x for x in g['nodes'] if x['name']==nm)
    for q in g['meshes'][nd['mesh']]['primitives']:
        A=q['attributes'];b=len(m['p'])//3;m['p']+=acc(A['POSITION']);m['n']+=acc(A['NORMAL']);m['u']+=acc(A['TEXCOORD_0']);m['i']+=[i+b for i in acc(q['indices'])]
    R=nd.get('rotation',[0,0,0,1]);sc=nd.get('scale',[1,1,1]);m['p']=[c for q in range(0,len(m['p']),3) for c in rot(R,[m['p'][q+e]*sc[e] for e in range(3)])];m['n']=[c for q in range(0,len(m['n']),3) for c in rot(R,m['n'][q:q+3])]
    if f<1:m=folhas(m,f,k,random.Random(7))
    if al:e=f'{TMP}/{nm}.json';json.dump(m,open(e,'w'));m=json.loads(subprocess.run([JSC,RZ+'/ferramentas/simplifica.js','--',e,str(al)],capture_output=True,text=True,check=True).stdout)
    m=enxuga(m);P=m['p'];mi=[min(P[q::3]) for q in range(3)];ma=[max(P[q::3]) for q in range(3)];c=((mi[0]+ma[0])/2,mi[1],(mi[2]+ma[2])/2);P=[v-c[q%3] for q,v in enumerate(P)]
    H.append({'m':n,'id':nm,'nv':len(P)//3,'ni':len(m['i']),'d':[round(ma[q]-mi[q],3) for q in range(3)],'p':poe(struct.pack('<%df'%len(P),*P)),'n':poe(struct.pack('<%db'%len(P),*[max(-127,min(127,round(v*127))) for v in m['n']])),'u':poe(struct.pack('<%df'%len(m['u']),*m['u'])),'i':poe(struct.pack('<%dH'%len(m['i']),*m['i']))})
    print(nm,len(m['i'])//3,H[-1]['d'],flush=True)
    for s,o in(('diff','c'),('nor_gl','n'),('alpha','a')):
        if s=='alpha' and n!='wild_rooibos_bush':continue
        subprocess.run(['sips','-Z','1024' if n=='wild_rooibos_bush' and o!='n' else '512','-s','format','jpeg','-s','formatOptions','74',f'{p}textures/{n}_{s}_1k.jpg','--out',f'{RZ}/assets/ilha/{n}-{o}.jpg'],check=True,capture_output=True)
h=json.dumps(H,separators=(',',':')).encode();h+=b' '*(-len(h)%4);open(RZ+'/assets/ilha-plantas.bin','wb').write(struct.pack('<I',len(h))+h+blob);print((len(h)+len(blob))//1024,'KB')
