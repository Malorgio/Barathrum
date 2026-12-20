"""Modelos de objeto (glTF, CC0) -> assets/objetos.bin. Uso: python3 -I objetos.py PASTA_DOS_MODELOS SAIDA PASTA_TEMP
Cada um: malha reduzida ao alvo, cor e relevo em JPEG pequeno."""
import json,glob,os,struct,subprocess,sys
D,OUT,TMP=sys.argv[1:4];AQ=os.path.dirname(os.path.abspath(__file__));JSC='/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
L=[('roca','spinning_wheel_01',4200,512,512),('banco','wooden_stool_01',700,256,256),('tigela','wooden_bowl_02',420,256,0),('colher','wooden_spoon',260,128,0),('jarra','jug_01',900,256,256),('castical','wooden_candlestick',1100,256,256),('balde','wooden_bucket_01',1100,256,256),('cesto','wicker_basket_01',2200,512,512),('vassoura','wooden_broom',1400,256,0),('barril','wine_barrel_01',1600,512,512),('caixote','wooden_crate_02',1400,512,512),('lampiao','wooden_lantern_01',2200,512,256),('panela','brass_pot_01',1300,256,256),('pote','ceramic_vase_01',900,256,256)]
TY={5121:('B',1),5123:('H',2),5125:('I',4),5126:('f',4)};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def ler(f):
    g=json.load(open(f));b=[open(os.path.join(os.path.dirname(f),os.path.basename(x['uri'])),'rb').read() for x in g['buffers']]
    def acc(i):
        a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];t,s=TY[a['componentType']];n=NC[a['type']];st=v.get('byteStride') or s*n;o=v.get('byteOffset',0)+a.get('byteOffset',0);r=[]
        for k in range(a['count']):r+=struct.unpack_from('<'+t*n,b[v['buffer']],o+k*st)
        return r
    G={}
    for nd in g['nodes']:
        if 'mesh' not in nd:continue
        tr=nd.get('translation',[0,0,0])
        for p in g['meshes'][nd['mesh']]['primitives']:
            m=G.setdefault(p.get('material',0),{'p':[],'n':[],'u':[],'i':[]});a=p['attributes'];base=len(m['p'])//3;q=acc(a['POSITION'])
            m['p']+=[v+tr[k%3] for k,v in enumerate(q)];m['n']+=acc(a['NORMAL']);m['u']+=acc(a['TEXCOORD_0']);m['i']+=[base+x for x in acc(p['indices'])]
    def img(t):return os.path.join(os.path.dirname(f),'textures',os.path.basename(g['images'][g['textures'][t['index']]['source']]['uri'])) if t else None
    return [(m,img(g['materials'][k].get('pbrMetallicRoughness',{}).get('baseColorTexture')),img(g['materials'][k].get('normalTexture')),g['materials'][k].get('name','')) for k,m in G.items()]
blob=b'';H=[]
def poe(x):
    global blob
    while len(blob)%4:blob+=b'\0'
    o=len(blob);blob+=x;return[o,len(x)]
def jpg(p,w):
    if not p or not w:return None
    o=os.path.join(TMP,'t.jpg');subprocess.run(['sips','-Z',str(w),'-s','format','jpeg','-s','formatOptions','68',p,'--out',o],capture_output=True,check=True);return poe(open(o,'rb').read())
for nome,d,alvo,tc,tn in L:
    f=sorted(glob.glob(os.path.join(D,d,'**','*.gltf'),recursive=True))[0];ms=ler(f);tot=sum(len(m[0]['i']) for m in ms);pt=[]
    for m,c,n,mn in ms:
        e=os.path.join(TMP,'e.json');json.dump(m,open(e,'w'));r=json.loads(subprocess.run([JSC,os.path.join(AQ,'simplifica.js'),'--',e,str(max(60,int(alvo*len(m['i'])/tot)))],capture_output=True,text=True,check=True).stdout)
        P=r['p'];mi=[min(P[k::3]) for k in range(3)];ma=[max(P[k::3]) for k in range(3)];nv=len(P)//3
        pq=struct.pack('<%dH'%len(P),*[round((v-mi[k%3])/((ma[k%3]-mi[k%3]) or 1)*65535) for k,v in enumerate(P)]);nq=struct.pack('%db'%len(P),*[max(-127,min(127,round(v*127))) for v in r['n']]);uq=struct.pack('<%df'%len(r['u']),*r['u'])
        pt.append({'nv':nv,'ni':len(r['i']),'mi':[round(x,5) for x in mi],'ma':[round(x,5) for x in ma],'p':poe(pq),'n':poe(nq),'u':poe(uq),'i':poe(struct.pack('<%dH'%len(r['i']),*r['i'])),'c':jpg(c,tc),'r':jpg(n,tn),'m':mn})
    H.append({'id':nome,'pt':pt});print(nome,tot//3,'->',sum(q['ni'] for q in pt)//3,[q['m'] for q in pt],flush=True)
h=json.dumps(H,separators=(',',':')).encode();h+=b' '*(-len(h)%4);open(OUT,'wb').write(struct.pack('<I',len(h))+h+blob);print(OUT,(len(h)+len(blob))//1024,'KB')
