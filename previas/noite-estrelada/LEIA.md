# Noite estrelada (prévia aprovada em 25/12)

Fases 5 e 6 de `docs/CEUS.md`. Felipe aprovou em 25/12, e o céu entrou no jogo.

**Ver:** `python3 previas/noite-estrelada/servidor.py` e abrir `http://localhost:8798/previas/noite-estrelada/`. Arrastar olha em volta; há controles de hora e dia do ano. A serra da página é só apoio.

## Pedido de Felipe em 25/12
As estrelas estavam lineares e homogêneas, como um céu plano. Pediu noites de luar que passem solidão e o gigantismo do mundo, em clima mais fantástico.

Na segunda volta achou exagerado: quer espetacular, mas natural, dark fantasy medieval, com harmonia de cor e fotografia em cada cena, nada encaixado à força, e que o que não for condizente seja descartado.

## Regra tirada das referências
O céu e o chão têm quase a mesma cor média, um azul-ardósia escuro. As estrelas aparecem entre as nuvens. A cor viva fica para a fogueira.

## O que o céu tem
- **Uma noite só:** céu, névoa e luz do chão puxados para o mesmo azul-ardósia.
- **Lua** de uns quatro graus, cor de osso, com relevo e fase. Clareia o ar conforme a fase. Ciclo de doze dias.
- **26 mil estrelas** miúdas, quase brancas, com vazios e aglomerados discretos.
- **Via Láctea** feita de grão de estrela, neutra; quase some com lua cheia.
- **Nuvens da noite** na frente das estrelas e da lua, com a cor do horizonte.
- **Seis constelações** sem luz própria; só o olho do Dragão e a chama do Lampião têm cor.
- **Estrela cadente** fina, de menos de um segundo.

## Descartado
Lua gigante, véus de gás colorido, estrelas com brilho de lente, luz atrás das constelações, brasa na cauda da estrela cadente. Das referências: aurora magenta, segunda lua ou planeta, estrela em cruz. Uma aurora contida só caberia no norte, com motivo, e em outra prévia.

## Arquivos
- `src/v8/89zj-ceu-noite.js`: o céu inteiro, sem depender do jogo (a página usa este mesmo arquivo).
- `src/v8/89zk-noite.js`: a ligação com o jogo.
- `index.html`, `servidor.py`: a página e o servidor que grava as fotos em `imagens/`.

## Teste em cópia do jogo, 25/12
Fotos `imagens/jogo-*.jpg` (`jogo-antes.jpg` é o céu atual). Sem erros. Fluidez com o Mac livre, 4 medidas alternadas de 3 s, 1440x900: céu novo 48,2 quadros por segundo em média; céu atual 50,0. Medido antes de dois ajustes finais de conta única (clarão da lua pela fase).
`jogo-nuvens`, `jogo-anoitecer`, `jogo-fogueira` e `jogo-afogado` são de voltas anteriores a esses ajustes.
A ver: a relva ainda puxa um pouco para o verde longe da lua; as constelações ficaram mais difíceis de achar.
