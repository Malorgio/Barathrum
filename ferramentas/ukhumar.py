"""Modelos GLB (Sketchfab, CC BY) de Ukhumar -> assets/ukhumar.bin, no formato de objetos.bin.
Uso: python3 -I ukhumar.py PASTA_DOS_GLB[:OUTRA] SAIDA PASTA_TEMP
Cada pasta PASTA/<id>/<id>.glb. Malha reduzida ao alvo (simplifica.js), nós achatados, cor e relevo em JPEG."""
import json,os,struct,subprocess,sys,math
D,OUT,TMP=sys.argv[1:4];AQ=os.path.dirname(os.path.abspath(__file__));JSC='/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
# id, alvo de triângulos, textura de cor, textura de relevo
L=[('lamassu',3600,512,512),('leaoalado',4500,512,256),('ishtar',7000,512,256),('zigurate2',9000,256,0),('jarro',500,256,0),('ceramica',700,256,0),
   ('tamareira',4000,512,0),('cipreste',3000,512,0),('junco',600,256,0),('colpapiro',1200,512,256),
   ('tendaarab',3000,512,256),('tendapano',4000,512,256),('banca',4500,512,256),('especiarias',3500,512,0),('tapetevelho',400,512,0),('cestos',1500,512,0),
   ('lanterna',1500,256,0),('bule',800,256,0),('dallah',900,256,0),('caixote',300,256,0),('saco',600,256,0),('saco2',800,256,0),('potespend',1500,256,0),('potes',1500,512,0)]
DS=D.split(':')
ALFA={'tamareira','cipreste','junco','lanterna'}  # folhas e filigrana: textura com alfa (PNG); o resto vai opaco em JPEG
TY={5120:('b',1),5121:('B',1),5122:('h',2),5123:('H',2),5125:('I',4),5126:('f',4)};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def mul(A,B):return [sum(A[r+4*k]*B[k+4*c] for k in range(4)) for c in range(4) for r in range(4)]
def nodeM(n):
    if 'matrix' in n:return n['matrix']
    t=n.get('translation',[0,0,0]);q=n.get('rotation',[0,0,0,1]);s=n.get('scale',[1,1,1]);x,y,z,w=q
    R=[1-2*(y*y+z*z),2*(x*y+z*w),2*(x*z-y*w),0, 2*(x*y-z*w),1-2*(x*x+z*z),2*(y*z+x*w),0, 2*(x*z+y*w),2*(y*z-x*w),1-2*(x*x+y*y),0, 0,0,0,1]
    for c in range(3):
        for r in range(3):R[4*c+r]*=s[c]
    R[12],R[13],R[14]=t;return R
def ler(f):
    b=open(f,'rb').read();cl=struct.unpack('<I',b[12:16])[0];g=json.loads(b[20:20+cl]);o=20+cl;bl=struct.unpack('<I',b[o:o+4])[0];BIN=b[o+8:o+8+bl]
    def acc(i):
        a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];t,s=TY[a['componentType']];n=NC[a['type']];st=v.get('byteStride') or s*n;off=v.get('byteOffset',0)+a.get('byteOffset',0);r=[]
        for k in range(a['count']):r+=struct.unpack_from('<'+t*n,BIN,off+k*st)
        if a.get('normalized') and t in 'BHbh':m={'B':255,'H':65535,'b':127,'h':32767}[t];r=[x/m for x in r]
        return r
    def img(ti):
        if ti is None:return None
        im=g['images'][g['textures'][ti['index']]['source']];v=g['bufferViews'][im['bufferView']];ext='.png' if 'png' in im.get('mimeType','') else '.jpg'
        p=os.path.join(TMP,'i%d%s'%(ti['index'],ext));open(p,'wb').write(BIN[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]);return p
    G={}
    def walk(ni,M):
        n=g['nodes'][ni];W=mul(M,nodeM(n))
        if 'mesh' in n:
            for p in g['meshes'][n['mesh']]['primitives']:
                if p.get('mode',4)!=4:continue
                m=G.setdefault(p.get('material',-1),{'p':[],'n':[],'u':[],'i':[]});a=p['attributes'];base=len(m['p'])//3;P=acc(a['POSITION']);nv=len(P)//3
                I=acc(p['indices']) if 'indices' in p else list(range(nv))
                for k in range(nv):x,y,z=P[3*k:3*k+3];m['p']+=[W[0]*x+W[4]*y+W[8]*z+W[12],W[1]*x+W[5]*y+W[9]*z+W[13],W[2]*x+W[6]*y+W[10]*z+W[14]]
                if 'NORMAL' in a:
                    N=acc(a['NORMAL'])
                    for k in range(nv):
                        x,y,z=N[3*k:3*k+3];X,Y,Z=W[0]*x+W[4]*y+W[8]*z,W[1]*x+W[5]*y+W[9]*z,W[2]*x+W[6]*y+W[10]*z;l=math.sqrt(X*X+Y*Y+Z*Z) or 1;m['n']+=[X/l,Y/l,Z/l]
                else:
                    nn=[0.0]*(3*nv);pp=m['p'][3*base:]
                    for t in range(0,len(I),3):
                        a_,b_,c_=I[t],I[t+1],I[t+2];ux,uy,uz=[pp[3*b_+q]-pp[3*a_+q] for q in range(3)];vx,vy,vz=[pp[3*c_+q]-pp[3*a_+q] for q in range(3)];cx,cy,cz=uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx
                        for w_ in(a_,b_,c_):nn[3*w_]+=cx;nn[3*w_+1]+=cy;nn[3*w_+2]+=cz
                    for k in range(nv):x,y,z=nn[3*k:3*k+3];l=math.sqrt(x*x+y*y+z*z) or 1;m['n']+=[x/l,y/l,z/l]
                U=acc(a['TEXCOORD_0']) if 'TEXCOORD_0' in a else [0.0]*(2*nv)
                tt=(g['materials'][p['material']].get('pbrMetallicRoughness',{}).get('baseColorTexture',{}).get('extensions',{}).get('KHR_texture_transform') if 'material' in p else None)
                if tt:
                    so=tt.get('offset',[0,0]);sc=tt.get('scale',[1,1]);ro=tt.get('rotation',0);cr,sr=math.cos(ro),math.sin(ro)
                    for k in range(nv):x,y=U[2*k]*sc[0],U[2*k+1]*sc[1];U[2*k]=cr*x+sr*y+so[0];U[2*k+1]=-sr*x+cr*y+so[1]
                m['u']+=U
                m['i']+=[base+x for x in I]
        for c in n.get('children',[]):walk(c,W)
    for r in g['scenes'][g.get('scene',0)]['nodes']:walk(r,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])
    out=[]
    for k,m in G.items():
        mat=g['materials'][k] if k>=0 else {};pb=mat.get('pbrMetallicRoughness',{});cf=pb.get('baseColorFactor',[1,1,1,1])
        out.append((m,img(pb.get('baseColorTexture')),img(mat.get('normalTexture')),mat.get('name',''),cf,mat.get('alphaMode','OPAQUE'),mat.get('doubleSided',False)))
    return out
blob=b'';H=[]
def poe(x):
    global blob
    while len(blob)%4:blob+=b'\0'
    o=len(blob);blob+=x;return[o,len(x)]
def jpg(p,w,alfa=False):
    if not p or not w:return None
    if alfa:o=os.path.join(TMP,'t.png');subprocess.run(['sips','-Z',str(w),'-s','format','png',p,'--out',o],capture_output=True,check=True);return poe(open(o,'rb').read())
    o=os.path.join(TMP,'t.jpg');subprocess.run(['sips','-Z',str(w),'-s','format','jpeg','-s','formatOptions','70',p,'--out',o],capture_output=True,check=True);return poe(open(o,'rb').read())
for nome,alvo,tc,tn in L:
    f=next((os.path.join(d,nome,nome+'.glb') for d in DS if os.path.exists(os.path.join(d,nome,nome+'.glb'))),None)
    if not f:print('falta',nome);continue
    ms=[m for m in ler(f) if m[0]['i']];tot=sum(len(m[0]['i']) for m in ms);pt=[]
    for m,c,n,mn,cf,am,ds in ms:
        e=os.path.join(TMP,'e.json');json.dump(m,open(e,'w'));al=max(40,int(alvo*len(m['i'])/tot))
        r=json.loads(subprocess.run([JSC,os.path.join(AQ,'simplifica.js'),'--',e,str(al)],capture_output=True,text=True,check=True).stdout) if len(m['i'])//3>al else m
        P=r['p'];nv=len(P)//3
        if nv>65535:print('  muitos vértices',nome,nv);continue
        mi=[min(P[k::3]) for k in range(3)];ma=[max(P[k::3]) for k in range(3)]
        pq=struct.pack('<%dH'%len(P),*[round((v-mi[k%3])/((ma[k%3]-mi[k%3]) or 1)*65535) for k,v in enumerate(P)]);nq=struct.pack('%db'%len(P),*[max(-127,min(127,round(v*127))) for v in r['n']]);uq=struct.pack('<%df'%len(r['u']),*r['u'])
        pt.append({'nv':nv,'ni':len(r['i']),'mi':[round(x,5) for x in mi],'ma':[round(x,5) for x in ma],'p':poe(pq),'n':poe(nq),'u':poe(uq),'i':poe(struct.pack('<%dH'%len(r['i']),*r['i'])),'c':jpg(c,tc,am!='OPAQUE' and nome in ALFA),'r':jpg(n,tn),'m':mn,'k':[round(x,3) for x in cf[:3]],'a':1 if am!='OPAQUE' and nome in ALFA else 0,'d':1 if ds else 0})
    H.append({'id':nome,'pt':pt});print(nome,tot//3,'->',sum(q['ni'] for q in pt)//3,len(pt),'partes',sum(q['c'][1] if q['c'] else 0 for q in pt)//1024,'KB cor',flush=True)
h=json.dumps(H,separators=(',',':')).encode();h+=b' '*(-len(h)%4);open(OUT,'wb').write(struct.pack('<I',len(h))+h+blob);print(OUT,(len(h)+len(blob))//1024,'KB')
