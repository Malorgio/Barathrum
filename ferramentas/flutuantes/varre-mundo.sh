#!/bin/zsh
S=/private/tmp/claude-501/s/573497607102/scratchpad
while read nome x z R; do
  [ -z "$nome" ] && continue
  $S/fr.sh f_scan_body.js "{nome:'f5$nome',x:$x,z:$z,R:$R,wait:3500}" > $S/fl/f5$nome.json
  echo "$nome $(head -c 80 $S/fl/f5$nome.json | tr -d '\n ')"
done <<LIST
vNO -25 -8 22
vNE 25 -8 22
vSO -22 22 22
vSE 22 22 22
vS 0 42 16
merc 3 6 14
lago 34 40 18
lagoa -62 134 28
abandon -34 70 16
queimada 38 84 16
ponte 8 104 14
ruiNE 66 -64 16
ruiO -72 -40 16
ruiSE 74 52 16
flor -118 62 22
mont -126 -104 22
castelo 135 -100 20
abr1 -309 586 18
abr2 49 1092 18
abr3 -340 1613 18
salA -322 2236 30
salB -262 2238 30
capela -376 2275 14
LIST
