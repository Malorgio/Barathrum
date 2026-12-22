# Arredores de Aldermere

Prévia 3D fora do jogo, **feita de novo em 22/12/2026 e ainda não aprovada por Felipe**. Fotos em `fotos/`. Relevo do mapa aprovado da ilha; lotes, rio e lugares de `previas/arredores-mapa/arredores.json`; casas, igreja e materiais da vila aprovada (`previas/vila-nevoeiro/`).

## O que há

Os 14 lugares da ficha estão montados:

- **Lavoura:** trigal com parte já ceifada, medas e carroça; cevada; pomar com 79 macieiras; horta com cerca de vime.
- **Rio:** moinho com roda que gira, celeiro, forno comunal, ponte partida que se atravessa por tábuas, margem dos sapos com junco, trapiche e canoa.
- **Criação:** pasto cercado, curral, vacas, ovelhas, montes de feno e ossos pendurados na cerca do fundo.
- **O que inquieta:** árvore com altar e fitas, espantalhos com roupa de morto, cemitério com mausoléu, lampião sozinho no trigo alto, acampamento de caça.
- **Gente:** 64 pessoas, entre trabalho parado no lugar e caminhada pelas estradas.

Arquivos: `lugar.js` (alturas, rio, estradas, lotes), `campo.js` (chão, plantas, água), `obra.js` (construções, bichos, gente), `index.html` (luz, vistas, andar).

## Contagem

Abre em cerca de 7 s depois de carregada a página. De 0,3 a 2,4 milhões de triângulos e de 65 a 689 desenhos por vista, a 1200×750. **FPS não medido.** As medidas antigas valiam para o esboço e saíram daqui.

## Defeitos conhecidos

- O capim ainda mostra manchas nas ladeiras vistas de cima.
- As árvores ao longe são placas; de lado e contra a luz ficam claras demais.
- Os canteiros da horta parecem troncos riscados.
- O rio, ao descer a serra a oeste, vira uma faixa branca lisa.
- As pessoas são as mesmas de Aurelia, com roupa que não é da vila.
- Vacas e ovelhas são modeladas aqui e paradas; de perto são simples.

## Falta

- Andar por toda a prévia e conferir colisão, nome do lugar e lista na tela.
- Som, noite e clima.
- Medir FPS no M1 e cortar peças onde passar do limite.
- Pôr no jogo.

## Para abrir

`python3 previas/arredores-aurelia/servidor.py 8893 /tmp/fotos` na raiz e `http://127.0.0.1:8893/previas/arredores-aldermere/`. W A S D anda, Shift corre, mouse olha, L abre a lista. No console: `await foto('trigal')`, `await custo('trigal')`.
