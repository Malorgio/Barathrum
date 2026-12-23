# Arredores de Ferrugal

Prévia 3D fora do jogo, feita em 23/12/2026. Fotos em `fotos/`. O relevo é o do jogo, medido em volta da cidade (`previas/ferrugal/`), e não o do mapa plano dos arredores: os dois diferem em centenas de metros. As construções usam as peças e os materiais da cidade.

## O que há

Os 14 lugares da ficha estão montados:

- **Estrada:** A Conta Aberta, com salão de 38 × 16 m, camas na galeria, balcão e banho pago; estábulo e ferraria; jaula do condenado; forca com corda nova e marco do cruzamento; torre de sinal com fogo aceso.
- **Trabalho:** depósito com a balança que pende para a casa; carvoarias com três medas; corte de lenha com o círculo de árvores sem marca; escória com telhados da cidade velha saindo do refugo.
- **Serra:** ponte do degelo com o martelo emparedado; caçadores com couros esticados; túmulos Rugal, alguns só com o martelo; caverna do urso; mina de onde as pegadas só saem.
- **Em volta:** rio com gelo nas margens, 12 mil abetos, estrada do jogo e a cidade ao fundo, simplificada.

Arquivos: `lugar.js` (alturas, rio, estradas), `campo.js` (chão, água, árvores), `obra.js` (construções e gente), `index.html` (luz, vistas, andar).

## Contagem

De 0,3 a 6,4 milhões de triângulos e de 86 a 2.259 desenhos por vista. As mais pesadas são a chegada, a vista geral e a forca, por causa da cidade ao fundo. **FPS não medido.** Leva cerca de 12 s para montar.

## Defeitos conhecidos

- Na cabeceira da ponte, a terra da estrada cobre um pedaço da calçada.
- As duas bocas de caverna ainda se destacam da encosta, como rocha posta na frente dela.
- As mulas são simples, e a gente é a mesma da cidade, parada; quase todos com pá, até na taverna.
- Uma pessoa por vista tem a roupa em blocos lisos, visível de perto no balcão.
- De perto, a neve nos galhos dos abetos aparece em placas.
- O fundo do vale é marrom e tem pouco capim.

## Falta

- Andar por toda a prévia e conferir colisão, nome do lugar e lista na tela.
- Som. Medir FPS no M1 e aliviar a cidade ao fundo.
- Pôr no jogo.

## Para abrir

`python3 previas/arredores-aurelia/servidor.py 8893 /tmp/fotos` na raiz e `http://127.0.0.1:8893/previas/arredores-ferrugal/`. W A S D anda, Shift corre, mouse olha, L abre a lista, N troca dia e noite. No console: `await foto('taverna')`, `await custo('taverna')`.
