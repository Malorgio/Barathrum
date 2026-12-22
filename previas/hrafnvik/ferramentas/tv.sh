#!/bin/sh
# uso: tv.sh raiz vistas w h [js extra]
S=@HV@
R="$1" N="$2" W="$3" H="$4" X="$5" python3 -I - <<'P'
import json,os;S="@HV@";e=os.environ
json.dump({"perfil":S+"/perfil_t","saida":S+"/tr","raizes":{"/":e["R"]},"url":f"/previas/hrafnvik/trecho/index.html?w={e['W']}&h={e['H']}","js":f"new Promise(async r=>{{const t=Date.now();while(!window.PRONTO&&Date.now()-t<45e3)await new Promise(z=>setTimeout(z,200));if(!window.PRONTO)return r('sem PRONTO');for(const n of '{e['N']}'.split(',').filter(Boolean))console.log(JSON.stringify(await foto(n)));{e['X']};r(1);}})","limite":int(e.get("LIM","56"))},open(S+"/q_tr.json","w"))
P
$S/abre.sh $S/q_tr.json
