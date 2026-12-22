# Lago da Revelação

Pedido de Felipe, 22/12/2026: redesenhar o lago onde o afogado acorda e fazer dele a tela de início. O lago Ness é referência de atmosfera e geografia; nenhum lugar real nem criatura famosa é copiado. Prévia em `previas/lago-da-revelacao/`. **Nada disto está no jogo.**

## Estado

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Concept da tela de início em 16:9: lago, título e menu na mesma imagem | Pronta na prévia em 22/12: `imagens/tela-de-inicio.jpg` |
| 2 | Lago jogável: margem, água, ruína, píer e trilha, a pé e em primeira pessoa | Em prévia desde 22/12: anda, colide e foi medida; faltas listadas abaixo |
| 3 | Hora e clima: madrugada, dia, entardecer, noite, tempestade e névoa, em vídeo com som | Por fazer |
| 4 | O afogado acorda: tutorial sem texto | Por fazer |
| 5 | Auditoria com veto e encaixe no jogo | Por fazer |

## Fase 1: a imagem

Madrugada cinzenta, vista da praia de cascalho negro. Lago longo e estreito entre encostas de pinheiro. À direita, sobre a rocha, a torre partida e a empena da capela com a janela vazia; uma luz acesa na torre, sem explicação. Píer podre com corvo no poste e lamparina apagada, barco virado com uma tábua arrombada, e a pedra de nome dentro da água. Ilhota de pinheiros ao fundo.

O que se move: câmera em deriva quase imperceptível, onda, névoa, nuvem, a luz da torre e um corvo que cruza a cada 46 s. O menu segue o estilo aprovado, sem painel e sem o escurecimento que a tela de hoje põe atrás do texto.

**Medido** em 22/12 no MacBook Air M1, 1920×1080, na bateria, janela visível, máquina sem outra cópia do jogo: **59 FPS** de média em 600 quadros (95% dos quadros em até 17,4 ms); custo de 19,3 ms por quadro com a placa esvaziada a cada quadro. 106 desenhos e 1,98 milhão de triângulos por quadro, contando o reflexo. É a prévia sozinha: dentro do jogo o custo será outro. Não foi medida sessão longa com a máquina quente.

**Falta na fase 1:** no menu da prévia só Novo jogo funciona, e leva ao modo de andar; o som entra na fase 3; as copas do carvalho e da encosta não têm folha caída nem casca de perto.

## Fase 2: lago jogável

Abra a prévia com `?modo=andar`, ou escolha Novo jogo no menu. W A S D anda, Shift corre, mouse olha (clique antes), E acende a fogueira, F mostra os números.

**O que há:** praia de cascalho; píer andável; trilha de 170 m pela margem direita até a ruína; pátio com a fogueira de contemplação (espada cravada, fagulha azul que cresce quando acesa); torre com porta, aberta por dentro; trilha de 87 m que sobe para o lado de Aldermere, com poste e pedra de marco; pegadas da água ao píer; rede com peixe seco; marca do nível antigo da água nas pedras. A vista se acostuma ao escuro de costas para a claridade e debaixo da mata.

**Provado** em 22/12, com o piso e a colisão da prévia (603 obstáculos): praia à ruína, pátio, dentro da torre, trilha da vila e píer, todos até o fim. As trilhas foram percorridas nos dois sentidos só no terreno, sem obstáculos (`prova.mjs`). Rampa máxima de 30%.

**Medido** no M1, 1920×1080, na bateria, janela visível, câmera parada, 5 s por ponto:

| Ponto | FPS médio | 95% dos quadros até | Desenhos | Triângulos |
|---|---|---|---|---|
| Praia | 53,2 | 33,3 ms | 328 | 3,1 milhões |
| Píer | 60 | 17,5 ms | 343 | 2,9 milhões |
| Trilha da ruína | 48,8 | 33,6 ms | 187 | 1,9 milhão |
| Pátio | 45,6 | 33,9 ms | 161 | 2,7 milhões |
| Ruína, olhando a praia | 43,6 | 34,0 ms | 132 | 2,8 milhões |
| Trilha da vila | 56,6 | 32,5 ms | 23 | 1,0 milhão |

**Falta:** FPS andando e com a máquina quente; terceira pessoa, que depende do corpo do jogo; enseada escondida, raiz exposta, prego e corda desfiada de perto; carvalho com folha na encosta; barco virado ainda simples de perto. Triângulos ainda altos para somar ao mundo do jogo: reduzir antes do encaixe.

## Fase 3: hora e clima

- Madrugada, meio-dia legível, entardecer com a lamparina da ruína, noite de constelação com uma estrela na água que não está no céu, tempestade com onda na pedra e trovão atrasado, névoa que encurta a vista.
- Gelo fino na borda em manhã de inverno.
- Perturbação alta: algo se move longe na água, uma vez.
- Som em camadas. Já há no repositório margem, vento, corvo, sino de igreja e madeira; conferir quais servem. O que faltar só se baixa com o sim de Felipe.
- Garça, lontra e peixe subindo; CC BY ou CC0.

## Fase 4: o afogado acorda

Levantar, andar, olhar o lago, seguir a luz, acender o fogo, beber sem adoecer, comer o que a margem dá, ouvir o corvo calar. Primeira noite com o nome ouvido na água. Sem texto de tutorial e sem seta. Conferir com [ABERTURA.md](ABERTURA.md) e [RECRIACAO.md](RECRIACAO.md): sino é objeto de igreja, névoa é clima.

## Fase 5: auditoria e encaixe

- Veto para margem lisa, água de plástico, ruína genérica, menu com painel e som em volta que se percebe.
- O trabalho de tempo de abertura entrou na `main` em 22/12 (ab43750) e já está nesta branch. O título agora prepara os materiais do jogo atrás da foto (`ensaio`, em `src/v8/89k-titulo.js`): se o lago for cena viva no título, esse preparo precisa continuar funcionando.
- A tela de início troca a foto da praça de Aldermere, por ordem de Felipe. O carregamento usa uma foto do lago, e o lago vivo assume quando estiver pronto. Continuar mostra o nome do lugar do save; Novo jogo escurece e acorda na praia.

## Decisões abertas

| Ponto | Recomendado |
|---|---|
| O lago de hoje tem 25 m de raio, em (−62, 142); o novo tem 1,5 km | Só a margem de perto vira chão de andar; o resto é vista. O lugar e a direção precisam ser conferidos contra Aldermere e a estrada, na fase 5 |
| Carregar a cena inteira só para o título pesa na abertura | Foto primeiro, cena depois; medir antes de decidir |
| Não há carvalho com folha no repositório | Procurar um CC BY ou CC0 na fase 2; até lá, carvalho nu feito por código |
