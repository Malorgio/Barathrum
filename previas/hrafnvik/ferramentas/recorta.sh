#!/bin/zsh
# amplia um pedaço de uma vista: recorta.sh vista topo esquerda lado saida
S=/private/tmp/claude-501/s/460951350035/scratchpad/tr; sips -c $4 $4 --cropOffset $2 $3 $S/$1.jpg --out $S/$5.jpg >/dev/null && sips -z 640 640 $S/$5.jpg >/dev/null
