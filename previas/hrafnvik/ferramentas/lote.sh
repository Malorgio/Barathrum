#!/bin/zsh
# refaz cada vista até existir foto nova; duas por vez para não ocupar a placa muito tempo
S=@HV@; touch $S/marca; echo > $S/log_lote.txt
for t in 1 2 3; do f=(); for v in chegada cais noite estaleiro stave entrada terraco queda boca aerea agua; do [ $S/fin/$v.jpg -nt $S/marca ] || f+=$v; done; [ ${#f} = 0 ] && break
 for ((i=1;i<=${#f};i+=3)); do LIM=170 $S/vf.sh "$1" ${(j:,:)f[$i,$((i+2))]} 56 1920 1080 | grep '"n"\|ERR\|ESG\|perdido' | cut -c1-120 >> $S/log_lote.txt; done; done; echo FIM >> $S/log_lote.txt
