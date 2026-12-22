"""Modelos glTF do Poly Haven (CC0) -> assets/ilha.bin (malha reduzida por ferramentas/simplifica.js) e assets/ilha/*.jpg.
Uso: python3 -I ferramentas/ilha_modelos.py PASTA_DO_POLYHAVEN PASTA_TEMP"""
import json,os,struct,subprocess,sys,math
from concurrent.futures import ThreadPoolExecutor
D,TMP=sys.argv[1:3];AQ=os.path.dirname(os.path.abspath(__file__));RZ=os.path.dirname(AQ)
JSC='/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
# modelo, triângulos por peça (0 = como veio), peças (None = todas), textura
L=[('namaqualand_cliff_01',5200,None,1024),('namaqualand_boulder_02',1500,None,512),('boulder_01',1200,None,512),('rock_face_01',2600,None,1024),
   ('rock_moss_set_01',420,None,1024),('dead_tree_trunk_02',1800,None,512),('tree_stump_01',1300,None,512),('fern_02',0,('fern_02_a','fern_02_d'),512)]
TY={5121:('B',1),5123:('H',2),5125:('I',4),5126:('f',4)};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def rot(q,v):
    x,y,z,w=q;a,b,c=v;tx,ty,tz=2*(y*c-z*b),2*(z*a-x*c),2*(x*b-y*a);return[a+w*tx+y*tz-z*ty,b+w*ty+z*tx-x*tz,c+w*tz+x*ty-y*tx]
T=[]
for n,al,so,tx in L:
    p=f'{D}/m/{n}/';g=json.load(open(p+n+'.gltf'));B=[open(p+b['uri'],'rb').read() for b in g['buffers']]
    def acc(i):
        a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];t,s=TY[a['componentType']];c=NC[a['type']];st=v.get('byteStride') or s*c;o=v.get('byteOffset',0)+a.get('byteOffset',0);r=[]
        for k in range(a['count']):r+=struct.unpack_from('<'+t*c,B[v['buffer']],o+k*st)
        return r
    for nd in g['nodes']:
        if 'mesh' not in nd or so and nd['name'] not in so:continue
        q=g['meshes'][nd['mesh']]['primitives'][0];A=q['attributes'];P=acc(A['POSITION']);N=acc(A['NORMAL']);R=nd.get('rotation',[0,0,0,1]);S=nd.get('scale',[1,1,1])
        P=[c for k in range(0,len(P),3) for c in rot(R,[P[k+e]*S[e] for e in range(3)])];N=[c for k in range(0,len(N),3) for c in rot(R,N[k:k+3])]
        T.append((n,nd['name'],al,{'p':P,'n':N,'u':acc(A['TEXCOORD_0']),'i':acc(q['indices'])}))
    for s,o in(('diff','c'),('nor_gl','n')):subprocess.run(['sips','-Z',str(tx if s=='diff' else 512),'-s','format','jpeg','-s','formatOptions','72',f'{p}textures/{n}_{s}_1k.jpg','--out',f'{RZ}/assets/ilha/{n}-{o}.jpg'],check=True,capture_output=True)
def limpa(m,f=.02):
    # lascas soltas do escaneamento saem: só fica pedaço com mais de 2% dos triângulos; triângulo muito esticado também sai
    P,I=m['p'],m['i'];W={};pai=[]
    w=[W.setdefault((round(P[k],4),round(P[k+1],4),round(P[k+2],4)),len(W)) for k in range(0,len(P),3)];pai=list(range(len(W)))
    def r(a):
        while pai[a]!=a:pai[a]=pai[pai[a]];a=pai[a]
        return a
    for k in range(0,len(I),3):
        a=r(w[I[k]])
        for e in(1,2):pai[r(w[I[k+e]])]=a
    n={};[n.__setitem__(r(w[I[k]]),n.get(r(w[I[k]]),0)+1) for k in range(0,len(I),3)];t=len(I)//3
    m['i']=[i for k in range(0,len(I),3) if n[r(w[I[k]])]>f*t for i in I[k:k+3]];print('  pedaços',len(n),'triângulos',t,'->',len(m['i'])//3);return m
def red(x):
    n,nm,al,m=x
    if al:m=limpa(m)
    if al and len(m['i'])//3>al:
        e=f'{TMP}/{nm}.json';json.dump(m,open(e,'w'));m=json.loads(subprocess.run([JSC,RZ+'/ferramentas/simplifica.js','--',e,str(al)],capture_output=True,text=True,check=True).stdout)
    return n,nm,m
blob=b'';H=[]
def poe(b):
    global blob
    blob+=b'\0'*(-len(blob)%4);o=len(blob);blob+=b;return o
with ThreadPoolExecutor(4) as ex:
    for n,nm,m in ex.map(red,T):
        P=m['p'];mi=[min(P[k::3]) for k in range(3)];ma=[max(P[k::3]) for k in range(3)];cx,cz=(mi[0]+ma[0])/2,(mi[2]+ma[2])/2
        P=[v-(cx,mi[1],cz)[k%3] for k,v in enumerate(P)];nv=len(P)//3;assert nv<65536,nm
        H.append({'m':n,'id':nm,'nv':nv,'ni':len(m['i']),'d':[round(ma[k]-mi[k],3) for k in range(3)],'p':poe(struct.pack('<%df'%len(P),*P)),'n':poe(struct.pack('<%db'%len(P),*[max(-127,min(127,round(v*127))) for v in m['n']])),'u':poe(struct.pack('<%df'%len(m['u']),*m['u'])),'i':poe(struct.pack('<%dH'%len(m['i']),*m['i']))})
        print(nm,len(m['i'])//3,H[-1]['d'],flush=True)
h=json.dumps(H,separators=(',',':')).encode();h+=b' '*(-len(h)%4);open(RZ+'/assets/ilha.bin','wb').write(struct.pack('<I',len(h))+h+blob);print((len(h)+len(blob))//1024,'KB')
