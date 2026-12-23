# Arredores de Ukhumar, no jogo

Na `main` desde 23/12, a pedido de Felipe (regra nova: todas as frentes trabalham na `main`). A branch de origem é `arredores/ukhumar-no-jogo`.

## Onde fica cada coisa

| Arquivo | O que tem |
|---|---|
| `src/v8/16m-ukhumar-arredores.js` | planta, altura do chão, trilhas, colisão, salas (`AR.SALAS`), ar seco (`AR.ar`) |
| `src/v8/88p2-ukhumar-arredores.js` | obra, plantas, gente, o que se lê, câmera nas salas |
| `src/v8/88p3-ukhumar-arredores-som.js` | som, só com gravação que já estava no jogo |
| `src/v8/12-ar.js` | arquivo comum: uma linha nova, para o ar do deserto valer nos quinze lugares |
| `ferramentas/arredores-ukhumar/` | como a obra é assada e conferida ([LEIA.md](../ferramentas/arredores-ukhumar/LEIA.md)) |

## Os quinze lugares e o que mudou de posição

Metros a partir do centro da cidade: leste (+) ou oeste (−), depois sul (+) ou norte (−). A ilha nova pôs serra onde vários estavam na prévia aprovada.

| Lugar | Prévia | No jogo | Por dentro |
|---|---|---|---|
| Oásis e casa do poço | −240, 292 | −590, −420 | **casa aberta**, um cômodo |
| Cova de pigmento | −396, 180 | −385, −165 | três bocas desabadas, fechadas com prancha |
| Horta do zigurate | −168, −14 | −176, −12 (quase igual) | sem prédio |
| Comporta e canal | com a horta | −209, 14 | sem prédio |
| Jaulas sob o pano | −545, 84 | −645, −338 | sem prédio |
| Fila dos peregrinos | −187, −293 | −187, −293 (igual) | sem prédio |
| Caçadores | −60, 545 | −95, 165 | tendas |
| Fosso, a cidade de baixo | 392, −40 | 225, −25 | anda-se nas ruas; casa com mesa posta; arco murado |
| Canal seco | com o templo | 150 a 276, −64 a −85 | sem prédio |
| Templo caído | 520, −150 | 255, 52 | a céu aberto |
| Mausoléu | 560, 70 | 222, 108 | **aberto**, corredor e câmara |
| Relógio de sol | 300, 130 | 172, 66 | sem prédio |
| Campo dos nomes | 60, 330 | 25, 238 | sem prédio |
| Saqueadores | 668, −180 | −690, −480 | tendas |
| Ossada e caravana | 190, −470 | −380, −425 | sem prédio |
| Porta da duna | 469, 288 | 172, 168 | porta para lugar nenhum, de propósito |

São dezesseis linhas porque a horta e a comporta dela, um lugar só na ficha, aparecem separadas. Mudaram treze; ficaram a horta e a fila.

## Testes de 23/12

- **Foto:** os quinze lugares de dia, seis de noite, a casa do poço e o mausoléu por dentro. Nenhum erro de JavaScript em nenhuma partida.
- **Hrafnvik junto:** aberta na mesma partida, por teleporte, sem erro.
- **Chegada:** teleporte até o mausoléu em 25,6 s, com o Mac ocupado (teto de 120 s).
- **Salvar e Continuar:** salvo dentro do mausoléu; o Continuar volta ao mesmo ponto, em 43 s com o Mac ocupado. O save aparece no título como "A estrada, longe de tudo", porque a marca de Ukhumar só vai até 140 m do centro.
- **Colisão, sem tela** (`conferir.js`): 13 trilhas, rampa máxima 0,69, nenhum empurrão, 609 caixas, as duas salas se atravessam a pé e nenhuma parede fura.
- **A pé:** as treze trilhas corridas até o fim com a colisão do jogo, a 7 m/s, sem prender. A 1280×720, média de 17 a 19 ms por quadro correndo.
- **Som:** as 15 gravações usadas carregam; vento, areia, água, margem, rola e silêncio do mausoléu sobem no lugar certo; sons soltos tocam; eco de 1,1 no mausoléu. Conferido por contador, com a cópia muda: **ninguém ouviu ainda**, falta acertar volume de ouvido.

## Tempo de quadro

23/12, 17h, M1, uma cópia do jogo aberta, janela de 1920×1080 desenhada a 1152×648 (resolução travada em 0,6), personagem parada. Média de quadros em 1,6 s, versões alternadas; `nada` é o controle.

| Lugar | Inteiro | Controle | Sem os arredores |
|---|---|---|---|
| Horta (o mais pesado) | 22,6 ms | 22,7 ms | 21,1 ms |
| Fosso | 21,9 ms | 22,1 ms | 22,3 ms |
| Oásis | 24,0 ms | 24,1 ms | 23,0 ms |

Abaixo da meta de 33 ms. Na horta, tirar a lavoura não muda nada (22,6), nem trocar o material dela (22,8) ou tirar a sombra (23,0). O que pesa é o chão, comum à ilha: sem ele, 18,2 ms. Os 74 a 87 ms de antes não valem mais: a suspeita é de Mac ocupado, porque nada foi aliviado na lavoura desde então. Não foi medido em luta nem de noite.

## O que se corrigiu nesta passagem

- Névoa azul do vale sobre o oásis, as jaulas, os saqueadores e a ossada: agora vale o ar seco do deserto.
- Fio de estrada solto no céu, visto de cinco lugares: a fita some além de 420 m enquanto se está nos arredores.
- Bocas de pigmento soltas no meio do degrau: agora entram no pé da encosta, com o escuro escondido.
- Jarros na frente da porta da casa do poço; montes de areia que entravam na câmara do mausoléu.

## Falta

- Ouvir o som e acertar os volumes.
- Felipe ver as posições novas dos treze lugares.
- O save feito longe do centro ainda diz "A estrada, longe de tudo".
