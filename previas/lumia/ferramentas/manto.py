"""Lê as três malhas simuladas e grava em 16 bits: cabeçalho JSON (tamanho em 4 bytes) e os pontos em décimos de milímetro."""
import sys,json,struct,array,os
C=[];D=array.array('h')
for l in sys.stdin:
    n,u,v,*q=l.split();C.append({'n':n,'u':int(u),'v':int(v),'o':len(D)});D.extend(max(-32768,min(32767,round(float(x)*1e4))) for x in q)
h=json.dumps(C).encode();h+=b' '*((4-len(h)%4)%4)
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../dados/manto.bin'),'wb').write(struct.pack('<I',len(h))+h+D.tobytes());print('manto.bin',len(D)*2>>10,'KB')
