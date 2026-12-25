# vez.sh pasta pagina roteiro.json "busca": espera o Mac sossegar e a vez, roda e solta
S=${0:A:h}; for i in {1..200}; do l=$(sysctl -n vm.loadavg | awk '{print int($2)}'); [ $l -lt 9 ] && break; sleep 5; done; echo ">> carga $l"
APP=$S/Teste.app/Contents/MacOS/Barathrum zsh "$FILA" "$1" "$2" "$S/$3" "$S/f-$1" "$4"
