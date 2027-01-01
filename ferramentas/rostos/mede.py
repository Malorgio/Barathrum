# Luz pintada, beira do pescoço e volume do cabelo de cada cabeça. Uso: python3 mede.py [cabeça ...] (da raiz do repositório)
# A correção da luz vai para o quarto uint16 da posição; as medidas, para docs/rostos-medidas.json (junta com --junta).
import json,struct,array,math,sys,subprocess,os,tempfile,glob
T=os.environ.get('ROSTOS_TMP') or tempfile.gettempdir();A='assets/rostos/'
def bmp(f,lado):
    o=T+'/'+os.path.basename(f)+'.bmp';subprocess.run(['sips','-s','format','bmp','-Z',str(lado),f,'--out',o],check=True,stdout=subprocess.DEVNULL)
    b=open(o,'rb').read();os.remove(o);off=struct.unpack_from('<I',b,10)[0];w,h=struct.unpack_from('<ii',b,18);n=struct.unpack_from('<H',b,28)[0]//8;passo=(w*n+3)//4*4
    def px(x,y):
        x=min(w-1,max(0,x));y=min(abs(h)-1,max(0,y));i=off+((h-1-y) if h>0 else y)*passo+x*n;return b[i+2],b[i+1],b[i]
    return w,px
LIN=[((c/255+.055)/1.055)**2.4 if c>10 else c/255/12.92 for c in range(256)]
def suave(pts,val,cel,raio):
    """média de val em volta de cada ponto, em caixas de lado cel, com queda gaussiana"""
    C={}
    for p,v in zip(pts,val):
        k=tuple(int(math.floor(c/cel)) for c in p);e=C.setdefault(k,[0]*(len(v)+1))
        for i,x in enumerate(v): e[i]+=x
        e[-1]+=1
    n=int(math.ceil(2*raio/cel));D=[(a,b,c,math.exp(-(a*a+b*b+c*c)*cel*cel/(2*raio*raio))) for a in range(-n,n+1) for b in range(-n,n+1) for c in range(-n,n+1) if a*a+b*b+c*c<=n*n];R={}
    for k in C:
        s=[0]*len(val[0]);w=0
        for a,b,c,g in D:
            e=C.get((k[0]+a,k[1]+b,k[2]+c))
            if e:
                w+=g
                for i in range(len(s)): s[i]+=g*e[i]/e[-1]
        R[k]=[x/w for x in s]
    return [R[tuple(int(math.floor(c/cel)) for c in p)] for p in pts]
MARCOS=json.load(open('ferramentas/rostos/marcos.json'))
def faz(n,d):
    b=bytearray(open(A+n+'.bin','rb').read());v=d['v'];P=array.array('H');P.frombytes(bytes(b[:v*8]));N=array.array('b');N.frombytes(bytes(b[v*8:v*12]));U=array.array('H');U.frombytes(bytes(b[v*12:v*16]));I=array.array('H');I.frombytes(bytes(b[v*16:v*16+d['i']*2]))
    mn,mx=d['min'],d['max'];p=[tuple(mn[k]+(mx[k]-mn[k])*P[i*4+k]/65535 for k in range(3)) for i in range(v)]
    w,cor=bmp(A+n+'-cor.jpg',1024);w2,mas=bmp(A+n+'-mas.jpg',1024);C=[];M=[]
    for i in range(v):
        x,y=int(U[i*2]/65535*w),int(U[i*2+1]/65535*w);c=[0]*3;m=[0]*3
        for a,e in((0,0),(1,0),(-1,0),(0,1),(0,-1)):
            q=cor(x+a,y+e);r=mas(x+a,y+e)
            for k in range(3): c[k]+=LIN[q[k]]/5;m[k]+=r[k]/255/5
        C.append(c);M.append(m)
    pele=[i for i in range(v) if M[i][0]<.25 and M[i][2]>.3];fio=[i for i in range(v) if M[i][0]>.7]
    G=[None]*v
    for ids,val in((pele,[[math.log2(max(1e-3,C[i][k])) for k in range(3)] for i in pele]),(fio,[[math.log2(max(.03,M[i][2]))*1.667]*3 for i in fio])):
        if not ids: continue
        s=suave([p[i] for i in ids],val,.008,.022);ord_=lambda k:sorted(x[k] for x in s)[int(len(s)*.6)];alvo=[ord_(k) for k in range(3)]
        for i,x in zip(ids,s):
            g=[alvo[k]-x[k] for k in range(3)];l=g[0]*.3+g[1]*.6+g[2]*.1;G[i]=(max(-.9,min(1.55,l*.85)),max(-.28,min(.28,(g[0]-l)*.6)),max(-.28,min(.28,(g[2]-l)*.6)))
    # o que não é pele nem fio (olho, boca, beira) pega a média dos vizinhos
    ok=[i for i in range(v) if G[i]];V={}
    for i in ok:
        k=tuple(int(math.floor(c/.006)) for c in p[i]);e=V.setdefault(k,[0,0,0,0]);e[0]+=G[i][0];e[1]+=G[i][1];e[2]+=G[i][2];e[3]+=1
    for i in range(v):
        if G[i] is None:
            k=tuple(int(math.floor(c/.006)) for c in p[i]);s=[0,0,0,0]
            for a in(-1,0,1):
                for e in(-1,0,1):
                    for c in(-1,0,1):
                        q=V.get((k[0]+a,k[1]+e,k[2]+c))
                        if q: s=[x+y for x,y in zip(s,q)]
            G[i]=tuple(x/s[3] for x in s[:3]) if s[3] else (0,0,0)
        l,r,a=G[i];P[i*4+3]=(round((l+1)/2.6*255)<<8)|(round((r+.3)/.6*15)<<4)|round((a+.3)/.6*15)
    b[:v*8]=P.tobytes();open(A+n+'.bin','wb').write(b)
    pal=[]
    for a in MARCOS[n]['olhos']:
        ids=[i for i in pele if a[0]+5<p[i][0]*1000<a[2]-5 and a[4]+.5<p[i][1]*1000<a[4]+5 and p[i][2]>.05] or pele
        pal.append([round(sum(C[i][k] for i in ids)/len(ids),4) for k in range(3)])
    lum=[G[i][0] for i in pele]
    # beira do pescoço: corte horizontal, 24 direções, só pele
    def corte(y):
        o=d['pescoco']['c'];R=[0]*24
        for t in range(0,len(I),3):
            T3=I[t:t+3];
            if sum(M[i][0]>.5 for i in T3)>1: continue
            q=[p[i] for i in T3];s=[]
            for a,e in((0,1),(1,2),(2,0)):
                if (q[a][1]-y)*(q[e][1]-y)<0: f=(y-q[a][1])/(q[e][1]-q[a][1]);s.append((q[a][0]+(q[e][0]-q[a][0])*f,q[a][2]+(q[e][2]-q[a][2])*f))
            if len(s)==2:
                for f in(0,.25,.5,.75,1):
                    x,z=s[0][0]+(s[1][0]-s[0][0])*f-o[0],s[0][1]+(s[1][1]-s[0][1])*f-o[2];r=math.hypot(x,z)
                    if r<.1: k=int(math.atan2(x,z)/(2*math.pi)*24+.5)%24;R[k]=max(R[k],r)
        return [round(r*1000) for r in R]
    nuca=[i for i in pele if p[i][1]<-.11];med=lambda ids:[round(sum(C[i][k]*2**(G[i][0]+(G[i][1] if k==0 else G[i][2] if k==2 else 0)) for i in ids)/len(ids),4) for k in range(3)]
    cab=[i for i in fio if M[i][1]<.4 and p[i][1]>-.02 or M[i][0]>.7 and M[i][1]<.4]
    cx=lambda ids:[[round(f(p[i][k] for i in ids)*1000) for k in range(3)] for f in(min,max)] if ids else None
    # volume por direção, acima da sobrancelha: raio a partir do meio do crânio
    o=(0,.025,-.012);E=[[0]*12 for _ in range(4)];Q=[[0]*12 for _ in range(4)]
    for i in range(v):
        x,y,z=p[i][0]-o[0],p[i][1]-o[1],p[i][2]-o[2];r=math.sqrt(x*x+y*y+z*z);e=math.asin(y/r)/math.pi*180
        if e<0: continue
        a=min(3,int(e/22.5));k=int((math.atan2(x,z)/(2*math.pi)*12)+.5)%12;E[a][k]=max(E[a][k],r)
        if M[i][0]<.3: Q[a][k]=max(Q[a][k],r)
    mm=lambda X:[[round(c*1000) for c in l] for l in X]
    return dict(palpebra=pal,luz=dict(antes=[round(min(lum),2),round(max(lum),2)]),pele=med(pele),pelePescoco=med(nuca) if nuca else None,pescoco={'centro':d['pescoco']['c'],**{str(round(y*1000)):corte(y) for y in(-.125,-.132,-.14,-.15)}},cabelo=cx(cab),cabeca=cx(range(v)),volume=mm(E),cranio=mm(Q))
J=json.load(open(A+'rostos.json'))
if '--junta' in sys.argv:
    R={n:json.load(open(T+'/med-'+n+'.json')) for n in J};PAL={n:r.pop('palpebra') for n,r in R.items()};open('docs/rostos-medidas.json','w').write('{\n'+',\n'.join(json.dumps(n)+':'+json.dumps(r,separators=(',',':')) for n,r in R.items())+'\n}\n')
    K=json.load(open('ferramentas/rostos/marcos.json'))
    for n in J: J[n].update(K[n]);J[n]['pele']=R[n]['pele'];J[n]['luz']=1;J[n]['palpebra']=PAL[n]
    open(A+'rostos.json','w').write(json.dumps(J,sort_keys=True,separators=(',',':')))
else:
    for n in sys.argv[1:]: json.dump(faz(n,J[n]),open(T+'/med-'+n+'.json','w'))
