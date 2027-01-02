#!/usr/bin/env python3
"""Recorta das folhas de foto (ferramentas/foto/raros.py) o modelo de perto e o modelo no chão.
Uso: python3 ferramentas/catalogo/recorta.py pasta-com-as-folhas   (escreve previas/itens/modelos/)"""
import glob,os,subprocess,sys
sys.path.insert(0,'ferramentas/foto')
import raros as r
D='previas/itens/modelos';os.makedirs(D,exist_ok=True);falta=[]
for nome,ids,n,t,h in(('raros-armas-a',r.ARMAS[:13],3,'w',358),('raros-armas-b',r.ARMAS[13:],3,'w',358),('raros-adornos',r.ADORNOS,3,'p',358),('raros-escudos',r.ESCUDOS,3,'k',358)):
    for i,id_ in enumerate(ids):
        f=glob.glob('%s/**/%s-%02d.jpg'%(sys.argv[1],nome,i//n+1),recursive=True)
        if not f:falta.append(id_);continue
        for q,x in(('mao',768),('chao',1536)):
            s='%s/%s_%s-%s.jpg'%(D,'g' if id_=='palida' else t,('esc_' if t=='k' else '')+id_,q)
            subprocess.run(['sips','-c',str(h),'382','--cropOffset',str((i%n)*(h+2)),str(x),f[0],'--out',s],check=True,stdout=subprocess.DEVNULL)
            subprocess.run(['sips','-Z','260','-s','formatOptions','80',s],check=True,stdout=subprocess.DEVNULL)
print('faltam',falta)
