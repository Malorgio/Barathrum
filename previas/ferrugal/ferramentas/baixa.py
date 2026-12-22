import json,urllib.request as u,sys,os
from concurrent.futures import ThreadPoolExecutor as T
D=sys.argv[1]
N=dict(pedra='rock_boulder_dry',rocha='dark_rock_02',alven='castle_wall_varriation',reboco='worn_mossy_plasterwall',viga='old_planks_02',tabua='weathered_brown_planks',ardosia='rock_surface',telhado='roof_slates_03',chao='cobblestone_floor_08',terra='brown_mud_rocks_01',neve='snow_02',ferro='rust_coarse_01',tijolo='medieval_red_brick')
def g(x): return u.urlopen(u.Request(x,headers={'User-Agent':'texture-fetch/1.0'}),timeout=40).read()
def f(k):
    j=json.loads(g('https://api.polyhaven.com/files/'+N[k])); o=[]
    for m,s in(('Diffuse','c'),('nor_gl','n'),('arm','a')):
        r=j.get(m,{}).get('1k',{}).get('jpg')
        if not r: o.append('falta '+m); continue
        b=g(r['url']); assert b[:2]==b'\xff\xd8'; open(f'{D}/{k}-{s}.jpg','wb').write(b); o.append(len(b))
    return k,N[k],o
for r in T(6).map(f,N): print(*r)
