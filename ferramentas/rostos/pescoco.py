# Beira do pescoço, só pele: 24 raios (mm) a cada 1 cm de altura, e a altura mais baixa com a volta inteira. Uso: ROSTOS_TMP=pasta python3 pescoco.py
import json,array,math,struct,subprocess,os,tempfile
T=os.environ.get('ROSTOS_TMP') or tempfile.gettempdir();A='assets/rostos/';J=json.load(open(A+'rostos.json'));M=json.load(open('docs/rostos-medidas.json'))
for n,d in J.items():
    o=T+'/'+n+'-m.bmp';subprocess.run(['sips','-s','format','bmp','-Z','512',A+n+'-mas.jpg','--out',o],check=True,stdout=subprocess.DEVNULL);q=open(o,'rb').read();os.remove(o)
    off=struct.unpack_from('<I',q,10)[0];w,h=struct.unpack_from('<ii',q,18);k=struct.unpack_from('<H',q,28)[0]//8;passo=(w*k+3)//4*4
    b=open(A+n+'.bin','rb').read();v=d['v'];P=array.array('H');P.frombytes(b[:v*8]);U=array.array('H');U.frombytes(b[v*12:v*16]);I=array.array('H');I.frombytes(b[v*16:v*16+d['i']*2]);mn,mx=d['min'],d['max']
    p=[tuple(mn[c]+(mx[c]-mn[c])*P[i*4+c]/65535 for c in range(3)) for i in range(v)]
    def fio(i):
        x=min(w-1,int(U[i*2]/65535*w));y=min(abs(h)-1,int(U[i*2+1]/65535*abs(h)));return q[off+((h-1-y) if h>0 else y)*passo+x*k+2]>128
    c=d['pescoco']['c'];tri=[]
    for t in range(0,len(I),3):
        f=I[t:t+3]
        if min(p[i][1] for i in f)<-.075 and sum(map(fio,f))<2: tri.append([p[i] for i in f])
    R={}
    for mm in range(-80,-201,-10):
        y=mm/1000+1e-5;L=[0]*24
        for f in tri:
            s=[]
            for a,e in((0,1),(1,2),(2,0)):
                if (f[a][1]-y)*(f[e][1]-y)<0: g=(y-f[a][1])/(f[e][1]-f[a][1]);s.append((f[a][0]+(f[e][0]-f[a][0])*g,f[a][2]+(f[e][2]-f[a][2])*g))
            if len(s)==2:
                for g in(0,.2,.4,.6,.8,1):
                    x,z=s[0][0]+(s[1][0]-s[0][0])*g-c[0],s[0][1]+(s[1][1]-s[0][1])*g-c[2];r=math.hypot(x,z);j=int(math.atan2(x,z)/(2*math.pi)*24+.5)%24;L[j]=max(L[j],r)
        if any(L): R[mm]=[round(r*1000) for r in L]
    nuca=[m for m,l in R.items() if sum(1 for r in l if r)>=20]
    M[n]['pescoco']={'centro':c,'voltaInteiraAte':min(nuca) if nuca else None,'raios':{str(m):l for m,l in R.items()}};print(n,min(nuca) if nuca else None,min(R))
open('docs/rostos-medidas.json','w').write('{\n'+',\n'.join(json.dumps(n)+':'+json.dumps(r,separators=(',',':')) for n,r in M.items())+'\n}\n')
