"""Atualiza dados.json com o jogo de hoje. Uso, na raiz do repositório:
   python3 previas/ilha-zoom/extrair/8-atualiza.py SAIDA
   SAIDA = o que o jogo escreveu ao rodar roteiro.json (linhas ">> - {...}")."""
import json,gzip,base64,math,array,sys
gz=lambda b:base64.b64encode(gzip.compress(bytes(b),9,mtime=0)).decode();ub=base64.b64decode
R={}
for l in open(sys.argv[1],encoding='utf8'):
    i=l.find('{"k"')
    if i>0:
        o=json.loads(l[i:]);R[o['k']]=o
P='previas/ilha-zoom/dados.json';D=json.load(open(P,encoding='utf8'));nx,nz,st,X0,Z0=D['nx'],D['nz'],D['st'],D['x0'],D['z0']
if 'H' in R:
    H=array.array('h',ub(R['H']['b']));C=array.array('h',ub(R['C']['b']));B=ub(R['B']['b']);F=ub(R['F']['b']);assert len(H)==len(C)==len(B)==len(F)==nx*nz
    def lago(x,z):
        a=math.atan2(z-2625,x+300);return math.hypot((x+300)/1150,(z-2625)/420)*(1+.035*math.sin(a*5+1)+.02*math.sin(a*11))
    lo=bytearray();hi=bytearray();cl=bytearray()
    for j in range(nz):
        p=0
        for i in range(nx):
            k=j*nx+i;h=H[k]/10
            if abs(h+16)<.4 and 5850<X0+i*st<6860 and -480<Z0+j*st<-150:h=-15# fundo plano bem em cima de uma curva de nível
            q=max(-300,round(h*5) if h>-12 else round(h)*5);d=(q-p)&65535;p=q;lo.append(d&255);hi.append(d>>8)
            x=X0+i*st;z=Z0+j*st;ag=C[k]<14 or lago(x,z)<1.1 or (h<-6.3 and(1330<x<1960 and -3420<z<-2790 or 5850<x<6860 and -480<z<-150 or 400<x<620 and 2800<z<3340))# o fiorde de Hrafnvik, o Braço de Anathelion e o Canal do Sal
            cl.append(B[k]|(8 if ag else 0)|((0 if ag else min(15,F[k]*15//255))<<4))
    D['lo'],D['hi'],D['cl']=gz(lo),gz(hi),gz(cl)
for n,cx,cz,r in[('hrafnvik',1640,-3100,240),('ukhumar',4700,2650,330)]:
    o=R.get('pl-'+n)
    if not o or o['c']<200 or o['er']:print('sem planta nova:',n,o and(o['c'],o['er']));continue
    m=ub(o['b']);N=o['N'];bits=bytearray((N*N+7)//8);K=.7071
    # a colisão marca também encosta e pedra: vale só a cidade e as ruínas dela, e nada de pontinho solto
    def dentro(k):
        x=(k%N)*1.5-r;z=(k//N)*1.5-r
        if n=='hrafnvik':a,b=K*(x+z),K*(z-x);return -140<a<205 and -88<b<34
        x+=100;return max(abs(x),abs(z))<150 or(150<x<300 and -110<z<140)
    V={k for k in range(N*N) if m[k] and dentro(k)}
    while V:
        G=[V.pop()]
        for k in G:
            for q in(k-1,k+1,k-N,k+N,k-N-1,k-N+1,k+N-1,k+N+1):
                if q in V:V.remove(q);G.append(q)
        if len(G)>5:
            for k in G:bits[k>>3]|=1<<(k&7)
    D['pl']=[p for p in D['pl'] if p['n']!=n]+[{'n':n,'N':N,'x':cx-r,'z':cz-r,'s':1.5,'b':gz(bits)}]
# Anathelion sai da planta que manda na obra: casas, muralha, monumentos, cais e ponte
PL=json.load(open('ferramentas/assados/morviel-planta.json',encoding='utf8'));r,N=300,401;X,Z=6140-r,-160-r;m=set()
def pinta(f,x0,x1,z0,z1):
    for j in range(max(0,int((z0-Z)/1.5)),min(N,int((z1-Z)/1.5)+2)):
        for i in range(max(0,int((x0-X)/1.5)),min(N,int((x1-X)/1.5)+2)):
            if f(X+i*1.5,Z+j*1.5):m.add(j*N+i)
def caixa(x,z,w,d,a,oco=0):
    c,s=math.cos(a),math.sin(a);q=(w+d)/2
    def f(px,pz):
        u=abs((px-x)*c+(pz-z)*s);v=abs(-(px-x)*s+(pz-z)*c);return u<w/2 and v<d/2 and not(oco and u<w/2-oco and v<d/2-oco)
    pinta(f,x-q,x+q,z-q,z+q)
def faixa(a,b,e):
    l2=(b[0]-a[0])**2+(b[1]-a[1])**2 or 1
    def f(px,pz):
        t=max(0,min(1,((px-a[0])*(b[0]-a[0])+(pz-a[1])*(b[1]-a[1]))/l2));return math.hypot(px-a[0]-(b[0]-a[0])*t,pz-a[1]-(b[1]-a[1])*t)<e
    pinta(f,min(a[0],b[0])-e,max(a[0],b[0])+e,min(a[1],b[1])-e,max(a[1],b[1])+e)
for c in PL['CASAS']:caixa(*c[:5])
for o in PL['M']:
    if o['w'] and not o.get('piso') and not o.get('sob'):caixa(o['x'],o['z'],o['w'],o['d'],o['rot'],4 if o.get('estadio') else 0)
W_=PL['MURO'];PO=[p[1:] for p in PL['PORTAS']]
for a,b in zip(W_,W_[1:]+W_[:1]):faixa(a,b,2.2)
for x,z in PO:m-={k for k in m if math.hypot(X+k%N*1.5-x,Z+k//N*1.5-z)<4}
bits=bytearray((N*N+7)//8)
for k in m:bits[k>>3]|=1<<(k&7)
D['pl']=[p for p in D['pl'] if p['n']!='morviel']+[{'n':'morviel','N':N,'x':X,'z':Z,'s':1.5,'b':gz(bits)}]
# estradas: as que o jogo tem hoje, mais a de Anathelion e as ruas dela
if 'eixos' in R:
    E={e['n']:e for e in R['eixos']['e']};fixa={'Ferrugal','Aurelia','Derradeira','Ukhumar','Salmoura'};print('eixos',[(n,e['L'],len(e['p'])) for n,e in E.items()])
    for t in D['estradas']:
        n=t['n'].split('–')[1]
        if n in E:t['p']=E[n]['p']
    for n,e in E.items():
        if n in fixa:continue
        v=[t for t in D['trilhas'] if t['n']==n]
        if v:v[0]['p']=e['p']
        else:D['trilhas'].append({'n':n,'t':0,'p':e['p']})
    D['pousos']=R['eixos']['pousos']
novas={'Ponte da Caldeira a Anathelion','Entrada de Leonathar','Entrada de Morkberath'};D['trilhas']=[t for t in D['trilhas'] if t['n'] not in novas]
D['trilhas'].append({'n':'Ponte da Caldeira a Anathelion','t':0,'p':[[round(p[0]),round(p[1])] for p in PL['ESTRADA']['L'][::3]+[PL['PONTE']['b']+[0],PL['PONTE']['a']+[0]]]})
D['ruas']=[{'w':v['w'],'p':[[round(p[0],1),round(p[1],1)] for p in v['L'][::2]+v['L'][-1:]]} for v in PL['RUAS']]
CN=json.load(open('previas/cidades-novas/estradas.json',encoding='utf8'))
for e in CN:
    if e['nome']!='Anathelion':D['trilhas'].append({'n':'Entrada de '+e['nome'],'t':0,'p':[[round(p[0]),round(p[1])] for p in e['p']]})
D['canal']=[[452,2862],[468,2910],[477,2952],[480,2986],[483,3018],[491,3050],[502,3082],[517,3136],[532,3190],[543,3230],[552,3268]]# 16zh-canal-do-sal.js
# Leonathar e Morkberath: também da planta que manda (a colisão só existe com a cidade montada)
for n,arq,cz,r in[('teropolitata','16zi-teropolitata',-900,260),('elysum','16zk-elysum',3190,345)]:
    s=open('src/v8/'+arq+'-planta.js',encoding='utf8').read();Q=json.JSONDecoder().raw_decode(s[s.index('P:{')+2:])[0];ox,oz=Q['O'];N=int(2*r/1.5)+1;X,Z=ox-r,cz-r;m=set()
    for c in Q['casas']:caixa(ox+c[0],oz+c[1],c[2],c[3],math.radians(c[5]))
    for c in Q['marcos']:caixa(ox+c[1],oz+c[2],c[3],c[4],math.radians(c[6]),2.4 if c[3]*c[4]>1500 else 0)
    L=[(ox+a,oz+b) for a,b in Q['limite']]
    if n=='elysum':
        for a,b in zip(L,L[1:]+L[:1]):faixa(a,b,1.6)
        for o in Q['portas']:m-={k for k in m if math.hypot(X+k%N*1.5-ox-o[1],Z+k//N*1.5-oz-o[2])<4}
    bits=bytearray((N*N+7)//8)
    for k in m:bits[k>>3]|=1<<(k&7)
    D['pl']=[p for p in D['pl'] if p['n']!=n]+[{'n':n,'N':N,'x':X,'z':Z,'s':1.5,'b':gz(bits)}]
    D['ruas']+=[{'w':v[1],'p':[[round(ox+a,1),round(oz+b,1)] for a,b in v[2]]} for v in Q['ruas']]
# a subida que vem da ponte termina onde começa a estrada de Anathelion
a=PL['ESTRADA']['L'][0]
for t in D['trilhas']:
    if t['n']=='subida da caldeira':
        i=min(range(len(t['p'])),key=lambda i:math.hypot(t['p'][i][0]-a[0],t['p'][i][1]-a[1]));t['p']=t['p'][:i+1]+[[a[0],a[1]]]
U=(4600,2650);u=lambda i,n,x,z,t:['ukh-'+i,n,U[0]+x,U[1]+z,t]
D['jogo']=[['charco','Charco dos Vazios',-3980,930,'Baixada de água escura e junco, com uma cerca afundada, perto da estrada do brejo. Três Vazios moram ali.'],
 u('baixo','Ukhumar de Baixo',225,-25,'A cidade de antes, com uma rua escavada que acaba no mesmo arco do portão de hoje.'),
 u('templo','Templo Raspado',255,52,'Sem teto. Três fundadores de pedra, sem rosto.'),
 u('tumba','Mausoléu de Ukhur',222,108,'Meio enterrado. A tampa está em dois pedaços, com marcas de dedo por dentro.'),
 u('canal','Canal Seco',213,-75,'Fechado de um lado.'),u('relogio','Relógio de Sol',172,66,'Relógio de sol de pedra, a leste da cidade.'),
 u('nomes','Os Nomes',25,238,'Campo de nomes ao vento, ao sul da cidade.'),u('oasis','Oásis do Poço',-590,-420,'Poço e tamareiras na rota do deserto.'),
 u('cova','Cova do Pigmento',-385,-165,'De onde sai a cor da cidade.'),u('horta','Hortas do Canal',-176,-12,'Horta regada pelo canal vivo, a oeste do muro.'),
 u('jaulas','As Jaulas',-645,-338,'Parada da rota de duna, com jaulas sob pano.'),u('fila','Fila dos Peregrinos',-187,-293,'Peregrinos a caminho do portão.'),
 u('caca','Acampamento dos Caçadores',-95,165,'Caçadores do deserto.'),u('saque','Acampamento dos Saqueadores',-690,-480,'Perto do oásis, longe da vista da cidade.'),
 u('osso','O Osso Grande',-380,-425,'Osso de lagarto e de caravana.')]
for c in D['arr']:# o que já foi construído sai dos previstos
    if c['n']=='Ukhumar':c['l']=[l for l in c['l'] if l[0]=='Duna que anda']
if 'lugares' in R:# o que o próprio jogo sabe que existe
    PS=R['lugares']['places'];cap=lambda n:' '.join(w if i and w in('de','do','da','dos','das','e','em') else w[0].upper()+w[1:] for i,w in enumerate(n.split(' ',1)[1].split(' ') if n.split(' ')[0] in('o','a','os','as','O','A') else n.split(' ')))
    D['abrigos']=[[p[1][2:],p[2],p[3]] for p in PS if p[0].startswith('abrigo')]
    D['passos']=[[p[0],cap(p[1]),p[2],p[3]] for p in PS if p[0] in('coloForja','passoSelo','fenda','boca')]
    fora={'capela','catedral','praca','igreja','cabana','taverna','fogueira','cripta','lago','poco'}
    D['jogo']+=[['vale-'+p[0],'Lagoa antiga' if p[0]=='lagoa' else cap(p[1]),p[2],p[3],'A lagoa onde o jogo começa hoje, até a nova entrar.' if p[0]=='lagoa' else 'Em volta de Aldermere.'] for p in PS if math.hypot(p[2],p[3])<330 and p[0] not in fora]
E=json.load(open('previas/europa-esquecida/lugares.json',encoding='utf8'))['lugares']
D['europa']=[[l['id'],l['nome'],*l['p'],l['material']+'. '+l['uso']+'. Perto de '+l['perto'][0]+'. Leva '+str(l['leva'])+', em prévia ou ficha: espera aprovação.'] for l in E]
if 'lugares' in R:# os que já foram construídos saem dos previstos, na posição de verdade
    J={p[1]:p for p in R['lugares']['places'] if p[0].startswith('eu_')};L={l['nome']:l for l in E}
    D['jogo']+=[['e-'+L[n]['id'],n,p[2],p[3],L[n]['material']+'. '+L[n]['uso']+'. Perto de '+L[n]['perto'][0]+'.'] for n,p in J.items() if n in L]
    D['jogo']+=[['santa-caucao','Santa Caução',p[2],p[3],'Em Aurelia.'] for p in R['lugares']['places'] if p[0]=='caucao'];print('sem ficha:',[n for n in J if n not in L])
    D['europa']=[e for e in D['europa'] if e[1] not in J]
if 'eixos' in R:D['pousos']=[[a[0][:1].upper()+a[0][1:] if a[0][:2]!='o ' else a[0][2:],a[1],a[2]] for a in R['eixos']['pousos']]
json.dump(D,open(P,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
if 'lugares' in R:json.dump({k:v for k,v in R['lugares'].items() if k!='k'},open('/dev/stdout','w'),ensure_ascii=False)
print('\n',sorted(R),len(D['europa']),len(D['jogo']),sum(len(c['l'])for c in D['arr']))
