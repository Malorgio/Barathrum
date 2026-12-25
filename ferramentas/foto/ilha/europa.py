"""Roteiro de prova dos lugares da Europa esquecida. Uso: python3 ferramentas/foto/ilha/europa.py torre,horreos saida.json"""
import json, sys
B = json.load(open('ferramentas/foto/ilha/viva.json')); G = json.load(open('ferramentas/foto/itens/agua.json'))
pre = B['passos'][1]['js']; pre = pre[:pre.index('const V=V8.ilhaViva')]
# lugar: vistas [nome, de x, de z, para x, para z] no referencial do lugar
VIS = {'torre': [['chegada', 4.1, 30.5, 1, 2], ['cruz', 5.6, 11, 9.2, 6.4], ['porta', -6.5, 9, -2.3, 1.4], ['longe', -51, 57, 2, 0]],
       'horreos': [['chegada', -9.4, 17, 1.5, -3], ['riscado', 14.5, 1.2, 11.6, 3.8], ['eira', -2.0, 4.6, 4, -6.5], ['longe', -29, 30, 2, -4]],
       'casaturfa': [['chegada', -8.2, 15.2, 1.8, 0], ['curral', 13, 14.2, 5.6, 3]], 'anel': [['porta', .6, 84, 0, 52], ['dentro', -1.4, 20, 3.4, -6], ['barranco', 41, 41, 0, 0]],
       'igreja': [['chegada', -29.5, 21.5, -6, 1], ['porta', -14, 3.4, -6.2, -.2], ['cruzes', -14.2, -8.4, -4, -10.2], ['oficina', -5.5, 19.5, 2, 9]],
       'kulla': [['chegada', -7.6, 26.5, .2, 1], ['porta', 4.2, 13.2, -.4, 3.2], ['horta', 20.6, 16.6, 6, 3]], 'stecci': [['chegada', -4.6, 13.6, 1.6, -3], ['mao', .55, 6, 1.45, 1.6], ['roda', .5, -4.3, 4.2, -1.2], ['longe', -27, 25, 3, -6]],
       'turfa': [['corte', 5.35, 3.4, 8.6, -.2], ['longe', -13, 24, 3, -6]], 'oratorio': [['chegada', -11.2, 10.8, -.2, 0], ['porta', -8.3, 2.9, -3, 1.1], ['perfil', -7.6, -9.6, .2, 0]],
       'lacustre': [['margem', 17.7, 53.1, 0, 0], ['passarela', 9.8, 29.4, 0, 0], ['rua', 3, 12.3, -6, 12.5]]}
P = [G['passos'][0]]
for l in sys.argv[1].split(','):
    for i, (n, a, b, c, d) in enumerate(VIS[l]):
        js = pre + "const P=V8.europa.de['%s'],a=%s,b=%s;await vai2(P.x+a,P.z+b);camYaw=Math.atan2(%s-a,%s-b);player.yaw=camYaw;V8.europa.monta(P);for(let i=0;i<120&&!P.ok&&!P.erro;i++)await w2(250);await w2(%d);" % (l, a, b, c, d, 2600 if i == 0 else 1500)
        if i == 0: js += "const o={d:V8.europa.dados[P.id],erro:P.erro,chao:[],preso:0,perto:[]};for(const[x,z]of[[0,0],[12,0],[-12,0],[0,14],[0,-14],[20,20]])o.chao.push(+(groundH(P.x+x,P.z+z)-V8.europa.alt(P,x,z)).toFixed(2));o.via=+V8.europa.via(P.x,P.z).toFixed(1);for(const q of PLACES)if(q.id!=='eu_'+P.id&&Math.hypot(q.x-P.x,q.z-P.z)<120)o.perto.push(q.id);"
        else: js += "const o={};"
        js += "const p=player.pos;o.pos=[+(p.x-P.x-a).toFixed(2),+(p.z-P.z-b).toFixed(2),+(p.y-groundH(p.x,p.z)).toFixed(2)];o.lab=(nearestInteract()||{}).label;o.r=[renderer.info.render.calls,renderer.info.render.triangles];window.__o=[o,__er.slice(0,4)];"
        P.append({'js': js, 'n': 'eu-%s-%s' % (l, n), 't': 100, 'v': 'return window.__o'})
json.dump({'antes': B.get('antes', 2000), 'passos': P}, open(sys.argv[2], 'w'), ensure_ascii=False)
