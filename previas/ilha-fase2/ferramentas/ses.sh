#!/bin/zsh
# ses.sh a.js[:saida.jpg] ... : abre a minha cópia com a prévia montada, roda tudo e FECHA
S=/private/tmp/claude-501/s/619387772200/scratchpad; t=$SECONDS
$S/ini.sh ${JOGO:-$S/f2} > $S/ini.log 2>&1; echo "abriu em $((SECONDS-t)) s: $(tail -1 $S/ini.log)"
for a in "$@"; do j=${a%%:*}; o=${a#*:}; $S/rc.sh $S/$j 200 > $S/ses.out; if [ "$o" != "$a" ]; then head -c 200 $S/ses.out | grep -aE "ERRO|TIMEOUT"; sed 's/^data:image\/jpeg;base64,//' $S/ses.out | base64 -D > $S/$o; echo "$o $(stat -f %z $S/$o) ($((SECONDS-t)) s)"; else echo "== $j ($((SECONDS-t)) s)"; head -c 4000 $S/ses.out; echo; fi; done
[ -s $S/ti/erros.txt ] && head -c 800 $S/ti/erros.txt
kill $(cat $S/ti.pid); echo fechado
