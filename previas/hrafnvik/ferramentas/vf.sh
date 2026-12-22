#!/bin/zsh
# uso: v.sh pasta-raiz vista,vista quadros w h [extra js]
S=@HV@
R="$1" N="$2" Q="$3" W="$4" H="$5" X="${6:-{\}}" python3 -I - <<'P'
import json,os;S="@HV@";e=os.environ
json.dump({"perfil":S+"/perfil","saida":S+"/fin","raizes":{"/":e["R"]},"url":f"/previas/hrafnvik/concept/index.html?w={e['W']}&h={e['H']}","js":f"new Promise(async r=>{{while(!window.PRONTO)await new Promise(z=>setTimeout(z,200));for(const n of '{e['N']}'.split(','))console.log(JSON.stringify(await foto(n,{e['Q']},{e['X']})));r(1);}})","limite":int(e.get("LIM","280"))},open(S+"/q_fin.json","w"))
P
$S/abre.sh $S/q_fin.json
