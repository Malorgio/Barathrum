#!/bin/zsh
# simula as três peças do manto em paralelo e grava previas/lumia/dados/manto.bin
D=${0:A:h}; T=$(mktemp -d); J=/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc
for p in saia capa capuz; do $J -m $D/manto.mjs -- $p > $T/$p & done; wait; cat $T/saia $T/capa $T/capuz | python3 $D/manto.py
