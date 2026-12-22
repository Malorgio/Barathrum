#!/bin/bash
# uso: [LUGAR=cidade] ./testar.sh
# teste de colisão do trecho ou da cidade, quatro partes ao mesmo tempo. Usa node; sem node, defina ELECTRON.
# Depois de mudar obra.js, fotografe qualquer vista e copie da saída: solidos.json para trecho/dados/, solidos-cidade.json para cidade/dados/.
cd "$(dirname "$0")/../../../previas/salmoura/${LUGAR:-trecho}" || exit 1; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; N=node; A=testa_colisao.mjs; [ "${LUGAR:-trecho}" = cidade ] && A=testa_cidade.mjs
if [ -n "${ELECTRON:-}" ]; then export ELECTRON_RUN_AS_NODE=1; N="$ELECTRON"; fi
for p in pe corre agua camera; do "$N" --experimental-default-type=module $A $p > "$T/$p" 2>&1 & done; wait; for p in pe corre agua camera; do cat "$T/$p"; done
