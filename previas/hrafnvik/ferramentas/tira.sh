#!/bin/zsh
# fotografa em duas metades ao mesmo tempo não é seguro (mesma pasta de saída): uma por vez, com espera curta. uso: tira.sh nome vistas
S=/private/tmp/claude-501/s/460951350035/scratchpad; R=$(git rev-parse --show-toplevel)
(LIM=100 $S/ci.sh "$R" $2 960 540 > $S/log_$1.txt 2>&1 &); for i in $(seq 1 22); do sleep 2; grep -q '^R\|ESGOT\|rror' $S/log_$1.txt && break; done
grep -v '"n"\|^R\|tempos\|pronto' $S/log_$1.txt | cut -c1-400 | head; timeout 9 $S/folhat.sh $1 800 2 ${(s:,:)2}
