#!/bin/bash
# uso: ELECTRON=/caminho/do/electron ./fotografar.sh "vistas" [quadros] [largura] [altura] [sufixo] [json]
# variáveis: PAGINA (trecho ou cidade), SAIDA (pasta das fotos), PORTA (8871), MAXS (segundos), NIV (quadros da comparação de níveis), JS (expressão a avaliar no fim)
set -u; AQUI="$(cd "$(dirname "$0")" && pwd)"; RAIZ="$(cd "$AQUI/../../.." && pwd)"; PORTA=${PORTA:-8871}; SAIDA=${SAIDA:-$(mktemp -d)}; mkdir -p "$SAIDA"
: "${ELECTRON:?defina ELECTRON com o binário do Electron (npm install electron)}"
python3 "$AQUI/serve.py" "$RAIZ" "$PORTA" "$SAIDA" & S=$!; PERFIL=$(mktemp -d); trap 'kill $S; rm -rf "$PERFIL"' EXIT; sleep 1
EX=${6:-}; [ -n "$EX" ] || EX="{}"
export PERFIL MAXS=${MAXS:-300} JS=${JS:-} URLP="http://127.0.0.1:$PORTA/previas/salmoura/${PAGINA:-trecho}/index.html?f=$1&n=${2:-8}&w=${3:-960}&h=${4:-540}&niv=${NIV:-}&suf=${5:-}&ex=$EX"
"$ELECTRON" "$AQUI" 2>&1 | grep -v "ERROR:\|WARNING:"; echo "fotos em $SAIDA"
