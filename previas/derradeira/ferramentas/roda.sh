#!/bin/zsh
# roda.sh url script saida [larg alt limite]
S=/private/tmp/claude-501/s/837083685455/scratchpad
export URL="$1" SCRIPT="$2" SAIDA="$3" LARG=${4:-1600} ALT=${5:-900} LIMITE=${6:-50000} PERFIL=$S/perfil$$
$S/Prova.app/Contents/MacOS/Barathrum > $S/log$$ 2>&1 & P=$!
( sleep $((LIMITE/1000+8)); kill -9 $P 2>/dev/null && echo TRAVOU >> $S/log$$ ) & W=$!
wait $P 2>/dev/null; pkill -P $W 2>/dev/null; kill $W 2>/dev/null
grep -a -v -E "ERROR:|WARNING:|Security" $S/log$$; rm -rf $S/log$$ $S/perfil$$
