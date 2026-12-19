import re
html=open('game-source.html').read()
three=open('three.module.js').read()
three=re.sub(r'\nexport \{[^}]*\};?\s*$','\n',three)
m=re.search(r'<script type="module">(.*?)</script>',html,re.S)
game=m.group(1).replace("import * as THREE from 'three';",'')
names=sorted(set(re.findall(r'THREE\.([A-Za-z0-9_]+)',game)))
game=game.replace('THREE.','T3.')
inline='<script>\n'+three+'\nconst T3={'+','.join(names)+'};\n'+game+'\n</script>'
html=re.sub(r'<script type="importmap">.*?</script>\s*','',html,flags=re.S)
m=re.search(r'<script type="module">.*?</script>',html,re.S)
html=html[:m.start()]+inline+html[m.end():]
open('index.html','w').write(html)
print('built index.html')
