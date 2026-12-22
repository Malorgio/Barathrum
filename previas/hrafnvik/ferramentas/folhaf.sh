#!/bin/zsh
S=@HV@;o=$1;w=$2;c=$3;shift 3;L=${(j:,:)@};echo '<body>'>$S/fin/f.html
N=$L O=$o WW=$w C=$c python3 -I - <<'P'
import json,os;S="@HV@";e=os.environ;w=int(e['WW']);c=int(e['C']);L=e['N'].split(',');h=w*9//16
js=f"(async()=>{{const L={json.dumps(L)},k=document.createElement('canvas');k.width={w*c};k.height={h*((len(L)+c-1)//c)};const g=k.getContext('2d');for(let i=0;i<L.length;i++){{const m=new Image();m.src='/'+L[i]+'.jpg';await m.decode();g.drawImage(m,(i%{c})*{w},(i/{c}|0)*{h},{w-3},{h-3});}}const b=await new Promise(z=>k.toBlob(z,'image/jpeg',.9));await fetch('/x?n={e['O']}.jpg',{{method:'POST',body:b}});return 1;}})()"
json.dump({"perfil":S+"/perfil_f","saida":S+"/fin","raizes":{"/":S+"/fin"},"url":"/f.html","js":js},open(S+"/q_ff.json","w"))
P
$S/abre.sh $S/q_ff.json
