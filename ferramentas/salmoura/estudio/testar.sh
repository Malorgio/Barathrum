#!/bin/bash
# teste de colisão do trecho, quatro partes ao mesmo tempo. Usa node; sem node, defina ELECTRON.
# Depois de mudar obra.js, fotografe qualquer vista e copie o solidos.json da saída para previas/salmoura/trecho/dados/.
cd "$(dirname "$0")/../../../previas/salmoura/trecho" || exit 1; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; N=node
if [ -n "${ELECTRON:-}" ]; then export ELECTRON_RUN_AS_NODE=1; N="$ELECTRON"; fi
for p in pe corre agua camera; do "$N" --experimental-default-type=module testa_colisao.mjs $p > "$T/$p" 2>&1 & done; wait; for p in pe corre agua camera; do cat "$T/$p"; done
