# Abertura: o afogamento, a lagoa e a estrada

> **⚠️ FORA DO JOGO desde 24/12/2026, por ordem de Felipe. Exige readequação geográfica da cena e dos textos da missão antes de voltar:** [COMECO-NO-VALE.md](COMECO-NO-VALE.md). O que segue descreve a versão antiga, só como registro.

Código antigo: `git show 98a3c42:src/v8/79-lagoa.js` (lugar) e `98a3c42:src/v8/80-abertura.js` (roteiro).

## Roteiro e tempos

Tempos de uma partida sem erro, jogada pelo robô de teste.

| Tempo | O que acontece | Comando ensinado |
|---|---|---|
| 0 a 10 s | Preto. Água abafada, corrente, coração. A luz chega devagar | nenhum |
| 10 a 16 s | Pulso direito | interagir, "puxar" |
| 16 a 21 s | Pulso esquerdo. A pele rasga | atacar, "golpear" |
| 21 a 27 s | Cintura. O peso cai, o corpo sobe, o pé segura | bloquear, "firmar" |
| 27 a 34 s | Tornozelo. Giro, silêncio, soltura | rolar, "girar" |
| 34 a 44 s | Subida. O fôlego é negado uma vez perto da superfície | saltar, "nadar" |
| 44 s | Emersão e nome do lugar | andar |
| depois | Píer, fogo, trouxa, caldo, roupa, tocha, estrada, vila | interagir, tocha |

## A luta com o ferro (refeita em 23/12)

- **Ferro:** `src/v8/79z-ferros.js`. Algema com dobradiça, rebites e argola; elos soltos que pendem, esticam e se partem. O pedaço quebrado fica preso à algema.
- **Corpo:** mãos, pés e pele em malha cheia, com o pulso em carne viva.
- **Gestos:** as duas mãos puxam a corrente; a esquerda bate com a pedra; as duas empurram a cintura; o corpo dobra e as mãos torcem a canela; braçada larga na subida. Errar causa engasgo.
- **Tempos, teclas e saves:** iguais aos de antes.
- **Cuidado:** na etapa do tornozelo, a posição da perna só vale depois de `P.g.updateMatrixWorld(true)`; antes disso é a de quem está de pé.

## Regras

- Errar custa ar e escurece a visão. Nunca mata e nunca recarrega. O ar para em 6%.
- O aviso mostra a tecla atual, inclusive remapeada.
- "Acordar no píer" só aparece na pausa, e só para quem já viu a abertura.
- Não se salva durante o afogamento. Do nado em diante, sim.
- Saves antigos abrem onde estavam, sem passar pela abertura.
- Acessibilidade (Comandos): folga da janela de 1 a 3 vezes, segurar em vez de acertar o tempo, menos movimento, legendas.

## Testado

| Teste | Resultado |
|---|---|
| Partida sem erro | 44 s, 52 a 60 fps, sem erro de código |
| 53 s só errando | vivo, ar em 6%, aviso visível |
| 61 s parado | vivo, ar em 23% |
| Segurar, com "interagir" remapeado para G | aviso mostra G; solta a corrente |
| Pausa | tempo e ar congelam |
| Salvar e continuar no píer e na estrada | mesma posição, itens e objetivo |
| Dois saves antigos | abrem, regravam e importam |

Não testado: controle, toque, e a escuta dos sons por uma pessoa.
