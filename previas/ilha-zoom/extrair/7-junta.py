import json,gzip,base64,math,array,sys
S=sys.argv[1].rstrip('/')+'/'# pasta com o que os scripts 1 a 6 gravaram, mais arr.json
rd=lambda n:open(S+n,'rb').read()
nx,nz,st,X0,Z0=1121,761,15,-8400,-6000
H=array.array('h',rd('H.b'));C=array.array('h',rd('C.b'));B=rd('B.b');F=rd('F.b')
gz=lambda b:base64.b64encode(gzip.compress(bytes(b),9,mtime=0)).decode()
def lago(x,z):
    a=math.atan2(z-2625,x+300);return math.hypot((x+300)/1150,(z-2625)/420)*(1+.035*math.sin(a*5+1)+.02*math.sin(a*11))
lo=bytearray();hi=bytearray();cl=bytearray()
for j in range(nz):
    p=0
    for i in range(nx):
        k=j*nx+i;h=H[k]/10
        q=round(h*5) if h>-12 else round(h)*5
        q=max(-300,q);d=(q-p)&65535;p=q;lo.append(d&255);hi.append(d>>8)
        x=X0+i*st;z=Z0+j*st;ag=C[k]<14 or lago(x,z)<1.1
        cl.append(B[k]|(8 if ag else 0)|(min(15,F[k]*15//255)<<4))
D={'nx':nx,'nz':nz,'st':st,'x0':X0,'z0':Z0,'lo':gz(lo),'hi':gz(hi),'cl':gz(cl)}
pl=[]
fer=[(97,46),(168,105),(110,168),(44,100)]
def inp(P,x,y):
    c=False;j=len(P)-1
    for i in range(len(P)):
        a,b=P[i];e,f=P[j]
        if (b>y)!=(f>y) and x<(e-a)*(y-b)/(f-b)+a:c=not c
        j=i
    return c
for n,N,cx,cz,R in [('aldermere',281,0,0,210),('ferrugal',241,-4250,-2700,180),('aurelia',294,4500,-2700,220),('derradeira',321,-6950,420,240),('ukhumar',201,4600,2650,150),('salmoura',281,-300,2280,210)]:
    m=bytearray(rd('pl-'+n+'.b'))
    for j in range(N):
        for i in range(N):
            k=j*N+i
            if n=='ferrugal' and not inp(fer,i,j):m[k]=0
            if n=='aldermere' and math.hypot(i-140,j-140)>95:m[k]=0
            if n=='salmoura' and not(63<=i<=200 and 74<=j<=160):m[k]=0
    bits=bytearray((N*N+7)//8)
    for k in range(N*N):
        if m[k]:bits[k>>3]|=1<<(k&7)
    pl.append({'n':n,'N':N,'x':cx-R,'z':cz-R,'s':1.5,'b':gz(bits)})
D['pl']=pl
I=json.load(open('previas/nevoeiro-mosteiro/dados/ilha.json'))
r=lambda L,k=1:[[round(p[0]),round(p[1])] for p in L]
D['estradas']=[{'n':e['n'],'p':r(e['p'])} for e in I['estradas']]
D['trilhas']=[{'n':e['n'],'t':int('trilha' in e['n'] or 'subida' in e['n']),'p':r(e['p'][::2]+[e['p'][-1]])} for e in I['novas']]
D['rios']=[{'n':e['n'],'p':r(e['p'])} for e in I['rios']]
D['vila']=json.load(open(S+'vila.json'))
D['salCasas']=json.load(open(S+'sol2.json'))['salmoura']
A=[]
for c in json.load(open(S+'arr.json')):
    u=c['ux'];l=[]
    for q in c['l']:
        a,b=q['p'];l.append([q['t'],round(c['c'][0]+a*u[0]-b*u[1]),round(c['c'][1]+a*u[1]+b*u[0]),q['u'],q['c']])
    A.append({'n':c['n'],'l':l})
D['arr']=A
D['abrigos']=[[a['n'],round(a['x']),round(a['z'])] for a in I['abrigos']]
json.dump(D,open('previas/ilha-zoom/dados.json','w'),ensure_ascii=False,separators=(',',':'))
print({k:len(D[k]) for k in('lo','hi','cl')},[len(p['b']) for p in pl])
