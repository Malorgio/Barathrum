# Lago da Revelação

Pedido de Felipe, 22/12/2026: redesenhar o lago onde o afogado acorda e fazer dele a tela de início. O lago Ness é referência de atmosfera e geografia; nenhum lugar real nem criatura famosa é copiado. Prévia em `previas/lago-da-revelacao/`. **Nada disto está no jogo.**

## Estado

| Fase | O que entra | Estado |
|---|---|---|
| 1 | Concept da tela de início em 16:9: lago, título e menu na mesma imagem | Pronta na prévia em 22/12: `imagens/tela-de-inicio.jpg` |
| 2 | Lago jogável: margem, água, ruína, píer e trilha, a pé e em primeira pessoa | Por fazer |
| 3 | Hora e clima: madrugada, dia, entardecer, noite, tempestade e névoa, em vídeo com som | Por fazer |
| 4 | O afogado acorda: tutorial sem texto | Por fazer |
| 5 | Auditoria com veto e encaixe no jogo | Por fazer |

## Fase 1: a imagem

Madrugada cinzenta, vista da praia de cascalho negro. Lago longo e estreito entre encostas de pinheiro. À direita, sobre a rocha, a torre partida e a empena da capela com a janela vazia; uma luz acesa na torre, sem explicação. Píer podre com corvo no poste e lamparina apagada, barco virado com uma tábua arrombada, e a pedra de nome dentro da água. Ilhota de pinheiros ao fundo.

O que se move: câmera em deriva quase imperceptível, onda, névoa, nuvem, a luz da torre e um corvo que cruza a cada 46 s. O menu segue o estilo aprovado, sem painel e sem o escurecimento que a tela de hoje põe atrás do texto.

**Medido** em 22/12 no MacBook Air M1, 1920×1080, na bateria, janela visível, máquina sem outra cópia do jogo: **59 FPS** de média em 600 quadros (95% dos quadros em até 17,4 ms); custo de 19,3 ms por quadro com a placa esvaziada a cada quadro. 106 desenhos e 1,98 milhão de triângulos por quadro, contando o reflexo. É a prévia sozinha: dentro do jogo o custo será outro. Não foi medida sessão longa com a máquina quente.

**Falta na fase 1:** o menu da prévia só troca o foco; o som entra na fase 3; as copas do carvalho e da encosta não têm folha caída nem casca de perto.

## Fase 2: lago jogável

- Chão fino onde se anda: praia, píer, trilha até o promontório e ruína por dentro. Piso e colisão em arquivo sem gráficos, como em `previas/hrafnvik/trecho/colisao.js`.
- Primeira e terceira pessoa. O corpo realista é o do jogo; na prévia, a terceira pessoa entra com marcador se o corpo não puder ser usado fora dele.
- Ruína com fogueira de contemplação: espada cravada e fagulha azul.
- Enseada escondida, raiz exposta, marca do nível antigo da água, limo, prego, corda desfiada, rede com peixe seco, pegada na lama.
- Trilha para Aldermere do lado esquerdo, marcada por pedra e poste.
- Prova: caminhar da praia à ruína, ao píer e à trilha sem atravessar nem prender; fotos em primeira pessoa; FPS em cada ponto.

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
- **Só começa** quando o trabalho de tempo de abertura em `00-base`, `10-luz`, `20-territorio` e `79-lagoa` estiver na `main`.
- A tela de início troca a foto da praça de Aldermere, por ordem de Felipe. O carregamento usa uma foto do lago, e o lago vivo assume quando estiver pronto. Continuar mostra o nome do lugar do save; Novo jogo escurece e acorda na praia.

## Decisões abertas

| Ponto | Recomendado |
|---|---|
| O lago de hoje tem 25 m de raio, em (−62, 142); o novo tem 1,5 km | Só a margem de perto vira chão de andar; o resto é vista. O lugar e a direção precisam ser conferidos contra Aldermere e a estrada, na fase 5 |
| Carregar a cena inteira só para o título pesa na abertura | Foto primeiro, cena depois; medir antes de decidir |
| Não há carvalho com folha no repositório | Procurar um CC BY ou CC0 na fase 2; até lá, carvalho nu feito por código |
