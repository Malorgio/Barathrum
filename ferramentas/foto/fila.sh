#!/bin/zsh
# uma cópia do jogo por vez neste Mac: espera a vez, roda o roteiro, solta
# uso: APP=/caminho/Teste.app/Contents/MacOS/Barathrum zsh fila.sh perfil pagina roteiro.json pasta-das-fotos ["cena=4500,-2700&hora=11"]
T=/tmp/barathrum-teste; D=${0:A:h}
# Felipe jogando: nenhum teste abre junto (28/12: o jogo dele caiu para 7 a 9 FPS com testes rodando). Espera ele fechar
jogando(){ pgrep -f "^/Applications/Barathrum.app/Contents/MacOS/Barathrum" >/dev/null; }
jogando && echo ">> ESPERANDO: o Barathrum de Felipe está aberto"
for i in {1..${ESPERA:-900}}; do jogando || break; sleep 2; done; jogando && { echo ">> SEM VEZ: o Barathrum de Felipe continua aberto"; exit 1; }
OK=; for i in {1..${ESPERA:-900}}; do mkdir $T 2>/dev/null && { OK=1; break; }; [ -n "$(find $T -maxdepth 0 -mmin +3 2>/dev/null)" ] && ! pgrep -f "^[^ ]*Teste[A-Za-z]*\.app/Contents/MacOS/Barathrum|^[^ ]*electron .*ferramentas/foto" >/dev/null && { [ -f $T ] && [ ! -s $T ] && rm $T || rmdir $T; }; sleep 2; done
[ -z "$OK" ] && { echo ">> SEM VEZ"; exit 1; }
# o ^ é o programa em si: sem ele, o comando que chama a fila também conta como jogo aberto e ela trava
# a vez pode ter sido solta cedo por outra pasta: com jogo de teste aberto, espera ele fechar
for i in {1..400}; do pgrep -f "^[^ ]*Teste[A-Za-z]*\.app/Contents/MacOS/Barathrum" >/dev/null || break; touch $T 2>/dev/null; sleep 2; done
jogando && { rmdir $T 2>/dev/null; echo ">> SEM VEZ: Felipe abriu o jogo"; exit 1; }
export TAM=${TAM:-1920x1080x1} PERFIL=$1 PAGINA=$2 ROTEIRO=$3 DEST=$4 BUSCA=$5
if [ -n "$APP" ]; then "$APP"; else npx electron "$D"; fi 2>/dev/null | grep --line-buffered '^>>'; rmdir $T 2>/dev/null
