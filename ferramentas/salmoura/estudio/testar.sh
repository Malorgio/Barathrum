#!/bin/bash
# teste de colisão, quatro partes ao mesmo tempo. Usa node; sem node, defina ELECTRON.
# PAGINA=cidade testa a cidade inteira (o arquivo da saída é solidos-cidade.json); sem ela, o trecho.
# Depois de mudar obra.js, fotografe qualquer vista e copie o solidos.json da saída para previas/salmoura/trecho/dados/.
cd "$(dirname "$0")/../../../previas/salmoura/${PAGINA:-trecho}" || exit 1; A=testa_colisao.mjs; [ -f testa_cidade.mjs ] && A=testa_cidade.mjs; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; N=node
if [ -n "${ELECTRON:-}" ]; then export ELECTRON_RUN_AS_NODE=1; N="$ELECTRON"; fi
for p in pe corre agua camera; do "$N" --experimental-default-type=module $A $p > "$T/$p" 2>&1 & done; wait; for p in pe corre agua camera; do cat "$T/$p"; done
