#!/bin/zsh
# Monta "Introducao Barathrum.app" ao lado dos filmes: monta.sh <Electron pronto.app>. Fica fora do commit.
set -e; D=${0:A:h}; O="$D/../filme/Introducao Barathrum.app"; [ -d "$1/Contents" ] || { echo "falta o Electron"; exit 1; }
[ -e "$O" ] && { echo "ja existe: $O"; exit 1; }
cp -cR "$1" "$O"; A="$O/Contents/Resources/app"; cp "$D/main.js" "$A/main.js"; print -r -- "${D:h:h:h}" > "$A/raiz.txt"; echo '{"name":"introducao-barathrum","version":"0.0.0","main":"main.js"}' > "$A/package.json"
# CFBundleName fica como veio: o Electron acha os auxiliares por ele
for k in CFBundleIdentifier:com.barathrum.introducao CFBundleDisplayName:"Introducao Barathrum"; do /usr/libexec/PlistBuddy -c "Set :${k%%:*} ${k#*:}" "$O/Contents/Info.plist" 2>/dev/null || /usr/libexec/PlistBuddy -c "Add :${k%%:*} string ${k#*:}" "$O/Contents/Info.plist"; done
codesign --force --deep -s - "$O" 2>&1 | tail -1; echo pronto
