import json,sys,urllib.request,hashlib,concurrent.futures as c
out=sys.argv[1];H={'User-Agent':'asset-check/1.0'};tot=0
def g(u):return urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=120).read()
def f(a):
    d=json.loads(g('https://api.polyhaven.com/files/'+a));r=[]
    for k,s in(('Diffuse','c'),('nor_gl','n'),('Rough','r')):
        q=d[k]['2k']['jpg'];assert q['url'].startswith('https://dl.polyhaven.org/');b=g(q['url']);assert hashlib.md5(b).hexdigest()==q['md5'] and b[:2]==b'\xff\xd8'
        open(f'{out}/{a}_{s}.jpg','wb').write(b);r.append(len(b))
    return a,r
with c.ThreadPoolExecutor(3) as e:
    for a,r in e.map(f,sys.argv[2:]):print(a,r);tot+=sum(r)
print('MB',tot/1e6)
