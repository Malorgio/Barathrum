#!/bin/zsh
# fecha a minha cópia (pelo pid guardado), abre com o build atual e entra no jogo
S=/private/tmp/claude-501/s/619387772200/scratchpad
[ -f $S/ti.pid ] && kill $(cat $S/ti.pid) 2>/dev/null; sleep 2
cp "$1/mac/app/index.html" $S/ti/Barathrum.app/Contents/Resources/app/app/index.html; rm -f $S/ti/cmd.js $S/ti/erros.txt
cd $S/ti; nohup ./Barathrum.app/Contents/MacOS/Barathrum --disable-backgrounding-occluded-windows --disable-renderer-backgrounding --disable-background-timer-throttling > app.log 2>&1 &
echo $! > $S/ti.pid; disown
for i in {1..14}; do echo 'typeof V8!=="undefined"&&V8.ready?"ok":"nao"' > $S/r.js; [ "$($S/rc.sh $S/r.js 60)" = ok ] && break; done
$S/entra.sh
