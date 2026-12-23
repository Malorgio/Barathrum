"""Junta three.js, malhas e tecidos numa página só. Uso: python3 ferramentas/roupa_prancha.py previas/roupas/alder SAIDA.html"""
import base64,glob,json,os,re,sys
D,O=sys.argv[1:3];b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
t=open('three.module.js',encoding='utf8').read();n=re.search(r'\nexport \{([^}]*)\};?\s*$',t).group(1);t=re.sub(r'\nexport \{[^}]*\};?\s*$','\n',t)
T={os.path.basename(p)[:-4]:f"data:image/{'png' if p.endswith('png') else 'jpeg'};base64,"+b(p) for p in glob.glob(D+'/tex/*')}
for s in('homem','mulher'):T['pele-'+s]='data:image/jpeg;base64,'+b(f'assets/gente/pele-{s}.jpg')
open(O,'w',encoding='utf8').write('<!doctype html><meta charset=utf8><style>body{margin:0;background:#24221f;overflow:hidden}canvas{display:block}</style><body><script>const TX='+json.dumps(T)+',BIN="'+b(D+'/roupa.bin')+'";</script><script>'+t.replace('</script','<\\/script')+'\nconst THREE={'+','.join(x.strip() for x in n.split(','))+'};\n'+open(D+'/prancha.js',encoding='utf8').read()+open(D+'/trajes.js',encoding='utf8').read()+'</script>')
