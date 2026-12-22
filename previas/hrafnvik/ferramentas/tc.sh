#!/bin/zsh
# testes da cidade numa cópia; uso: tc.sh pasta-hrafnvik partes...
S=@HV@; H="$1"; shift; cp "$H"/cidade/*.{js,mjs} $S/tt/cidade/; cp "$H/concept/planta.js" $S/tt/concept/; cd $S/tt/cidade
for k in $@; do (timeout 50 $S/no teste.mjs $k "$H/concept/dados/" $S/m_$k.pgm > $S/c_$k.txt 2>&1; echo "saiu $?" >> $S/c_$k.txt; grep -v "^passou\|^passos\|saiu 0" $S/c_$k.txt | cut -c1-200 | head -30) & done; wait
