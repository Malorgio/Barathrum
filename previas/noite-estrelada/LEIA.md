# Noite estrelada (prévia, fora do jogo)

Fases 5 e 6 de `docs/CEUS.md`. Nada daqui entra no jogo sem o sim de Felipe.

**Ver:** `python3 previas/noite-estrelada/servidor.py` e abrir `http://localhost:8798/previas/noite-estrelada/`. Arrastar olha em volta; há controles de hora e dia do ano. A serra da página é só apoio.

## Pedido de Felipe em 25/12
As estrelas estavam lineares e homogêneas, como um céu plano. Pediu noites de luar que passem solidão e o gigantismo do mundo, em clima mais fantástico.

## O que o céu tem
- **Estrelas com fundo:** 17 mil, com vazios negros, nuvens, aglomerados e poucas gigantes de cor própria.
- **Via Láctea e véus de gás**, assados uma vez na placa de vídeo.
- **Seis constelações** dos textos do jogo, separadas por mais de 20 graus e cada uma com um véu de luz. Os traços só aparecem nas fotos.
- **Lua enorme**, com mares e crateras em relevo acesos pela fase. Nasce ao anoitecer; o ciclo leva doze dias, com uma noite escura.
- **Estrela cadente** de pouco mais de um segundo, com brasa na cauda.

## Arquivos
- `ceu-noite.js`: o céu inteiro, sem depender do jogo.
- `no-jogo.js`: a ligação com o jogo, usada só na cópia de teste.
- `index.html`, `servidor.py`: a página e o servidor que grava as fotos em `imagens/`.

## Teste em cópia do jogo, 25/12
Fotos `imagens/jogo-*.jpg`, na praia da Lagoa da Revelação (`jogo-antes.jpg` é o céu atual). Sem erros. Fluidez, 4 medidas de 3 s de cada, alternadas, em 1440x900: céu novo 15,0 quadros por segundo em média; céu atual 14,9. As medidas variam de 11 a 17, com o Mac dividido com outras sessões.
A acertar: a lua fica oval perto da borda da tela.
