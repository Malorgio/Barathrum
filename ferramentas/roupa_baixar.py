"""Tira dos pacotes do MakeHuman Community só as peças usadas, sem baixar o pacote inteiro. Uso: python3 -I ferramentas/roupa_baixar.py PASTA_DAS_PECAS"""
import io,sys,os,zipfile,urllib.request as u
from concurrent.futures import ThreadPoolExecutor
B='https://files.makehumancommunity.org/asset_packs/';D=sys.argv[1]
class R(io.RawIOBase):
    def __init__(s,url):s.url=url;s.p=0;s.n=int(u.urlopen(u.Request(url,method='HEAD',headers={'User-Agent':'asset-fetch/1.0'}),timeout=30).headers['Content-Length']);s.tot=0
    def seekable(s):return True
    def readable(s):return True
    def tell(s):return s.p
    def seek(s,o,w=0):s.p=o if w==0 else s.p+o if w==1 else s.n+o;return s.p
    def readinto(s,b):
        if s.p>=s.n:return 0
        e=min(s.n,s.p+len(b))-1;d=u.urlopen(u.Request(s.url,headers={'User-Agent':'asset-fetch/1.0','Range':f'bytes={s.p}-{e}'}),timeout=60);assert d.status==206;d=d.read();b[:len(d)]=d;s.p+=len(d);s.tot+=len(d);return len(d)
L={'suits02/suits02_cc0':['viking_tunic','monk_robe','monk_robe_hood','monk_robe_hood_down'],'dress03/dress03_cc-by':['punkduck_medieval_dress'],'dress02/dress02_cc-by':['elvs_ladies_apron'],'shoes03/shoes03_ccby':['punkduck_medieval_boots','punkduck_winter_boots'],'pants01/pants01_cc0':['toigo_wool_pants','toigo_harem_pants'],'hats03/hats03_cc-by':['mindfront_knitted_hat_01','mindfront_sherpa_hat'],'skirts01/skirts01_cc0':['toigo_long_full_skirt'],'gloves01/gloves01_cc0':['toigo_gloves_medium']}
def f(k):
    r=R(B+k+'.zip');z=zipfile.ZipFile(io.BufferedReader(r,1<<20));o=[]
    for i in z.infolist():
        q=i.filename.split('/');d=q[-2] if len(q)>1 else ''
        if i.is_dir() or not any(d.endswith(n) for n in L[k]):continue
        nm=os.path.basename(i.filename)
        if i.file_size>60<<20 or nm.lower().endswith(('.blend','.thumb')):continue
        os.makedirs(f'{D}/{d}',exist_ok=True);open(f'{D}/{d}/{nm}','wb').write(z.read(i));o.append(f'{d}/{nm} {i.file_size//1024}K')
    return k,r.tot>>20,o
with ThreadPoolExecutor(4) as ex:
    for k,t,o in ex.map(f,L):print('##',k,t,'MB lidos');print('  '+'\n  '.join(o))
