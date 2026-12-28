#!/usr/bin/env python3
"""A estrada do lago à Vila do Nevoeiro: a linha (planta e altura) que o jogo segue.
Parte da linha antiga (estrada-vila-antiga.json), que segue igual nos primeiros 26 m, junto da ruína; dali em diante as curvas ficam
largas e a subida, sem degrau; e o fim é outro: em vez de contornar o muro cego do mosteiro, desce para a Ladeira dos Escribas de
frente para a vila. Grava a linha em assets/lagoa/lagoa.json e o trecho de dentro da vila em previas/nevoeiro-mosteiro/planta.js.
  python3 ferramentas/lagoa/estrada-vila.py     (depois: assar.html, nevoeiro.py e build.py)
Vila (x,z,h) = lagoa (z' = 310 - x ... ): x = 310 - zl, z = 340 + xl, h = hl - 35."""
import json,math,os,re
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
A=json.load(open(os.path.join(R,'ferramentas/lagoa/estrada-vila-antiga.json')))['vila']
hy=math.hypot
P=[(310-z,340+x,h-35) for x,z,h in A]                      # tudo em coordenadas da vila
FIXO=17                                                     # pontos junto da ruína que não mudam
CORTE=min(range(len(P)),key=lambda i:hy(P[i][0]-176,P[i][1]-137))
# o fim novo: contorna o alto do morro e desce com a vila aberta à frente
FIM=[(165,125.5,4.7),(151,114,5.35),(134,104,6.0),(115,96.5,6.05),(95,90,5.75),(75,84,5.05),(56,78.5,4.25),(41,74.2,3.5),(29.2,71.6,2.92)]
def passo(L,d):
    S=[0]
    for a,b in zip(L,L[1:]):S.append(S[-1]+hy(b[0]-a[0],b[1]-a[1]))
    n=round(S[-1]/d);o=[];j=0
    for i in range(n+1):
        s=S[-1]*i/n
        while j<len(L)-2 and S[j+1]<s:j+=1
        t=(s-S[j])/(S[j+1]-S[j] or 1);o.append(tuple(a+(b-a)*t for a,b in zip(L[j],L[j+1])))
    return o
def curva(C,m=24):
    o=[]
    for i in range(len(C)-1):
        a,b,c,d=C[max(0,i-1)],C[i],C[i+1],C[min(len(C)-1,i+2)]
        for k in range(m):
            t=k/m;o.append(tuple(.5*(2*q+(-p+r)*t+(2*p-5*q+4*r-s)*t*t+(-p+3*q-3*r+s)*t**3) for p,q,r,s in zip(a,b,c,d)))
    return o+[C[-1]]
L=passo(P[FIXO:CORTE]+curva([P[CORTE]]+FIM),1.6)
def macio(L,k,r,vezes,de,ate):
    for _ in range(vezes):
        M=[list(p) for p in L]
        for i in range(de,len(L)-ate):
            w=n=0
            for j in range(max(0,i-r),min(len(L),i+r+1)):
                q=1-abs(j-i)/(r+1);w+=L[j][k]*q;n+=q
            f=min(1,(i-de+1)/6,(len(L)-ate-i)/6);M[i][k]=L[i][k]+(w/n-L[i][k])*f
        L=[tuple(p) for p in M]
    return L
for k in(0,1):L=macio(L,k,5,3,1,1)
L=macio(L,2,9,3,1,1)
L=P[:FIXO]+L
S=[0]
for a,b in zip(L,L[1:]):S.append(S[-1]+hy(b[0]-a[0],b[1]-a[1]))
g=[abs(L[i+5][2]-L[i][2])/(S[i+5]-S[i]) for i in range(len(L)-5)]
print(len(L),'pontos',round(S[-1]),'m; maior rampa',round(max(g)*100),'%')
arq=os.path.join(R,'assets/lagoa/lagoa.json');d=json.load(open(arq));s=open(arq,encoding='utf8').read()
d['linhas']['vila']=[[round(z-340,2),round(310-x,2),round(h+35,2)] for x,z,h in L]
json.dump(d,open(arq,'w',encoding='utf8'),separators=(',',':'),ensure_ascii=False)
D=[[round(x,1),round(z,1),round(h,2)] for x,z,h in L if x<196]
D=D[::3]+([D[-1]] if (len(D)-1)%3 else [])
pl=os.path.join(R,'previas/nevoeiro-mosteiro/planta.js');t=open(pl,encoding='utf8').read()
l='export const LAGO='+json.dumps(D,separators=(',',':'))+';/* a estrada do lago, do morro à Ladeira: [x,z,altura]; gravada por ferramentas/lagoa/estrada-vila.py */\n'
t=re.sub(r'export const LAGO=.*\n','',t);k='export const LARGO=';assert t.count(k)==1
open(pl,'w',encoding='utf8').write(t.replace(k,l+k))
