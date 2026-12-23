"""Fotografa as pranchas: python3 fotografa.py [01 02 ...]. Precisa de um servidor na raiz do repositório, porta 8777."""
import sys,io,os
from playwright.sync_api import sync_playwright
from PIL import Image
aqui=os.path.dirname(os.path.abspath(__file__));os.makedirs(aqui+'/folhas',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    N=os.environ.get('N','28')
    for f in sys.argv[1:]:
        g=b.new_page(viewport={'width':1600,'height':900});g.on('pageerror',lambda e:print('ERRO',str(e)[:300]));g.on('console',lambda m:print('C',m.text[:500]) if m.type=='error' else None)
        g.goto('http://127.0.0.1:8777/previas/itens/index.html?n='+N+'&f='+f,timeout=580000);g.wait_for_function('window.pronto',timeout=580000);print(f,g.evaluate('window.pronto'))
        Image.open(io.BytesIO(g.locator('#p').screenshot())).convert('RGB').save(f'{aqui}/folhas/{f}.jpg',quality=88);g.close()
    b.close()
