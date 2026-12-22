#!/bin/zsh
S=/private/tmp/claude-501/s/619387772200/scratchpad
echo '(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));beginGame(false);await w(1200);V8.abertura.f="fim";V8.abertura.on=false;teleport("vila",0,12,Math.PI,true);await w(1200);setInterval(()=>{player.hp=player.maxHp;player.pain=0;player.hunger=player.thirst=100;player.cold=0;player.fatigue=0;},300);return "dentro "+started})()' > $S/r.js; $S/rc.sh $S/r.js 150; head -c 700 $S/ti/erros.txt 2>/dev/null; echo
