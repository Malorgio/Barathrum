"""Modelos GLB (Sketchfab, CC BY / CC0) de Sete Selos -> um .bin no formato de objetos.bin.
Uso: python3 -I sete_selos.py PASTA_DOS_GLB SAIDA PASTA_TEMP [id ... ou id=alvo de triângulos]
Aproveita o leitor, a redução e o empacotador de ukhumar.py; só a lista muda."""
import os,re,sys
AQUI=os.path.dirname(os.path.abspath(__file__))
# id: (alvo de triângulos, textura de cor, textura de relevo)
LISTA={'capitel':(7400,1024,1024),'jonico':(3500,512,512),'leao':(3000,512,512),'augusto':(12000,1024,512),'togado':(11000,1024,512),
       'torso':(8000,1024,512),'bronze':(9000,512,512),'centuriao':(14000,1024,512),'laranjeira':(9000,512,0)}
ids=[]
for a in sys.argv[4:]:
    k,_,n=a.partition('=')
    if n:LISTA[k]=(int(n),)+LISTA[k][1:]
    ids.append(k)
ids=ids or list(LISTA)
f=open(os.path.join(AQUI,'ukhumar.py'),encoding='utf8').read()
f=re.sub(r'\nL=\[.*?\)\]\n','\nL='+repr([(k,)+LISTA[k] for k in ids])+'\n',f,count=1,flags=re.S)
f=re.sub(r'\nALFA=\{[^}]*\}',"\nALFA={'laranjeira'}",f,count=1)
sys.argv=[os.path.join(AQUI,'ukhumar.py')]+sys.argv[1:4]
exec(compile(f,sys.argv[0],'exec'),{'__name__':'__main__','__file__':sys.argv[0]})
