import json,sys,struct,zlib
d=json.load(open(sys.argv[1]));nome=sys.argv[2];out=sys.argv[3];N=int(sys.argv[4]) if len(sys.argv)>4 else 8
Q=d[nome]['quadros'];idx=[round(i*(len(Q)-1)/max(1,N-1)) for i in range(N)]
W,H=160*N,320;img=bytearray(b'\x18\x14\x12'*W*H)
def px(x,y,c):
    if 0<=x<W and 0<=y<H:img[(y*W+x)*3:(y*W+x)*3+3]=bytes(c)
def ln(a,b,c):
    n=int(max(abs(b[0]-a[0]),abs(b[1]-a[1])))+1
    for i in range(n+1):
        t=i/n;x=int(a[0]+(b[0]-a[0])*t);y=int(a[1]+(b[1]-a[1])*t)
        for dx in(0,1):
            for dy in(0,1):px(x+dx,y+dy,c)
ossos=[('raiz','col1',(220,210,190)),('col1','pesc',(220,210,190)),('pesc','cab',(220,210,190)),('cab','cabT',(220,210,190))]
for s,c in(('l',(90,170,230)),('r',(230,110,90))):
    ossos+=[('omb'+s,'cot'+s,c),('cot'+s,'pun'+s,c),('pun'+s,'mao'+s,c),('raiz','qua'+s,c),('qua'+s,'joeF'+s,c),('joeF'+s,'tor'+s,c),('tor'+s,'bico'+s,c),('col1','omb'+s,c)]
for k,i in enumerate(idx):
    J=Q[i];ox=k*160+80;oy=150;s=200
    for a,b,c in ossos:
        # vista de lado: Y para a direita (frente), Z para cima
        ln((ox+J[a][1]*s,oy-J[a][2]*s),(ox+J[b][1]*s,oy-J[b][2]*s),c)
    ln((k*160,oy+0.72*s),(k*160+150,oy+0.72*s),(80,70,60))
def png(fn,w,h,data):
    raw=b''.join(b'\0'+bytes(data[y*w*3:(y+1)*w*3]) for y in range(h))
    ch=lambda t,b:struct.pack('>I',len(b))+t+b+struct.pack('>I',zlib.crc32(t+b))
    open(fn,'wb').write(b'\x89PNG\r\n\x1a\n'+ch(b'IHDR',struct.pack('>IIBBBBB',w,h,8,2,0,0,0))+ch(b'IDAT',zlib.compress(raw))+ch(b'IEND',b''))
png(out,W,H,img)
