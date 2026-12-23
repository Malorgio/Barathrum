#!/bin/zsh
# refaz cidade/rotas.json em 3 partes ao mesmo tempo e confere
S=/private/tmp/claude-501/s/460951350035/scratchpad; H=$PWD; cp cidade/*.{js,mjs} $S/tt/cidade/; cp concept/planta.js $S/tt/concept/; cd $S/tt/cidade
for i in 0 1 2; do PARTE=$i DE=3 $S/no rotas.mjs "$H/concept/dados/" $S/rt$i.json | tail -3 & done; wait
python3 -I -c "
import json,sys
r={}
for i in range(3):r.update(json.load(open('$S/rt%d.json'%i))['r'])
json.dump({'r':r},open('$H/cidade/rotas.json','w'),separators=(',',':'));print(len(r))"
$S/no rotas.mjs "$H/concept/dados/" "$H/cidade/rotas.json" 1
