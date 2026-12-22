#!/bin/bash
# uso: [LUGAR=cidade] ./testar.sh
# teste de colisão do trecho ou da cidade, partes independentes ao mesmo tempo. Usa node; sem node, defina ELECTRON.
# Depois de mudar obra.js, fotografe qualquer vista e copie da saída: solidos.json para trecho/dados/, solidos-cidade.json para cidade/dados/.
cd "$(dirname "$0")/../../../previas/salmoura/${LUGAR:-trecho}" || exit 1; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; N=node; A=testa_colisao.mjs; [ "${LUGAR:-trecho}" = cidade ] && A=testa_cidade.mjs
if [ -n "${ELECTRON:-}" ]; then export ELECTRON_RUN_AS_NODE=1; N="$ELECTRON"; fi
P="pe corre agua camera"; [ "${LUGAR:-trecho}" = cidade ] && P="pe corre0 corre1 corre2 corre3 agua camera"
for p in $P; do Q=${p#corre}; [ "$Q" = "$p" ] && Q=; PARTE=$Q "$N" --experimental-default-type=module $A ${p%[0-9]} > "$T/$p" 2>&1 & done; wait; for p in $P; do cat "$T/$p"; done
