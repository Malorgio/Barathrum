# Le o relevo, as estradas e os marcos do jogo. Rodar da raiz do repositorio.
import json,re,math,array
b=open('assets/ilha/mapa.bin','rb').read()
NX,NZ,G,GX,GZ=561,381,30,-8400,-6200;N=NX*NZ
S=array.array('h');S.frombytes(b[:2*N]);H=array.array('h');H.frombytes(b[2*N:4*N]);U=b[4*N:]
BI=['gelo','pinho','mata','capim','seco','cinza','brejo','areia']
def ler(a,x,z):
  u=min(max((x-GX)/G,0),NX-1.001);v=min(max((z-GZ)/G,0),NZ-1.001);i=int(u);j=int(v);p=u-i;q=v-j;k=j*NX+i
  return ((a[k]*(1-p)+a[k+1]*p)*(1-q)+(a[k+NX]*(1-p)+a[k+NX+1]*p)*q)/10
costa=lambda x,z:ler(S,x,z)
alt=lambda x,z:ler(H,x,z)
def bio(x,z):
  i=round((x-GX)/60);j=round((z-GZ)/60);v=[(U[q*281*191+j*281+i],BI[q]) for q in range(8)];v.sort(reverse=True);s=sum(a for a,_ in v) or 1
  return ' '.join(f'{n}{round(100*a/s)}' for a,n in v[:2] if a>.12*s)
def incl(x,z,r=60):
  h=[alt(x+r*math.cos(t*.785),z+r*math.sin(t*.785)) for t in range(8)];return (max(h)-min(h))/(2*r),max(h)-min(h)
def seg(P,x,z):
  m=1e9
  for a,b in zip(P,P[1:]):
    ux,uz=b[0]-a[0],b[1]-a[1];t=min(max(((x-a[0])*ux+(z-a[1])*uz)/(ux*ux+uz*uz or 1),0),1);m=min(m,math.hypot(x-a[0]-ux*t,z-a[1]-uz*t))
  return m
C={'Aldermere':(0,0),'Ferrugal':(-4250,-2700),'Aurelia':(4500,-2700),'Derradeira':(-6950,420),'Salmoura':(-300,2280),'Ukhumar':(4600,2650),'Hrafnvik':(1560,-3130)}
dj=json.load(open('previas/ilha-mapa/do-jogo.json'))
txt=open('previas/ilha-mapa/dados.js').read()
m=re.search(r'"?R"?:\{',txt);i=m.end()-1;d=0;j=i
while 1:
  if txt[j]=='{':d+=1
  if txt[j]=='}':
    d-=1
    if d==0:break
  j+=1
DR=json.loads(re.sub(r'([{,])\s*([a-zA-Z]+):',r'\1"\2":',txt[i:j+1]))
EST={}
for n,p in DR.items():
  k=n[0].upper()+n[1:]
  if k in dj['EST']:
    e=dj['EST'][k];r=math.hypot(*e['M'][0]);EST['Aldermere a '+k]=[q for q in p if math.hypot(*q[:2])<r]+e['M']+[e['F']]
  else:EST['Aldermere a '+k]=p
for t in json.load(open('assets/ilha/trilhas.json')):EST[t['nome']]=[q[:2] for q in t['p']]
RIOS=dict(dj['RIOS'])
marc=[('Torre da Sentinela',-2521,-1290),('Carvalho dos Enforcados',-3409,295),('Torre do Passo Sul',960,302),('Capela do Passo',329,-830),('Vela da Baía',1754,3244),('Forno Velho',-3324,-2465),('Menir Grande',2462,1290),('Torre dos Lenhadores',-4635,-1230),('Torre do Frio',2371,-2327),('Arco Partido',2669,-1324),('O Dente',4230,-1330),('A Mesa',3560,1180)]
mas=[(n,tuple(p)) for n,p in json.load(open('previas/europa-esquecida/ferramentas/masmorras.json'))]
EX=mas+[(n,(x,z)) for n,x,z in marc]
