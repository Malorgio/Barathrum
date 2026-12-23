# Junta fichas.txt + pontos.json + relevo do jogo e grava lugares.json. Rodar da raiz: python3 previas/europa-esquecida/ferramentas/monta.py
import json,sys,math;sys.path.insert(0,'previas/europa-esquecida/ferramentas')
from relevo import *
D='previas/europa-esquecida/';P=json.load(open(D+'ferramentas/pontos.json'));K='id item leva nome regiao refs material dono uso perigo historia recompensa cidade'.split();L=[]
for l in open(D+'ferramentas/fichas.txt'):
  if l[0]=='#' or not l.strip():continue
  f=dict(zip(K,[a.strip() for a in l.rstrip('\n').split('|')]));assert len(f)==13 and all(f.values()),l
  x,z=P[f['id']];f['p']=[x,z];f['leva']=int(f['leva']);f['refs']=[r.strip() for r in f['refs'].split(';')]
  f['altura']=round(alt(x,z));f['costa']=round(costa(x,z));f['bioma']=bio(x,z)
  if f['id'] in('3','30'):f['altura']={'3':-2,'30':-6}[f['id']] # margem do lago de Salmoura: 15-longe.js manda, nao mapa.bin
  e,d=min(((n,seg(q,x,z)) for n,q in EST.items()),key=lambda t:t[1]);f['estrada']=[e,round(d)]
  c=min(C,key=lambda n:math.hypot(x-C[n][0],z-C[n][1]));f['perto']=[c,round(math.hypot(x-C[c][0],z-C[c][1]))]
  v=min(EX,key=lambda q:math.hypot(x-q[1][0],z-q[1][1]));f['vizinho']=[v[0],round(math.hypot(x-v[1][0],z-v[1][1]))];L.append(f)
json.dump({'lugares':L,'existem':[[n,list(p)] for n,p in EX]},open(D+'lugares.json','w'),ensure_ascii=False,indent=1);print(len(L),'lugares')
for r in sorted({f['regiao'] for f in L}):print(r,[f['id'] for f in L if f['regiao']==r])
