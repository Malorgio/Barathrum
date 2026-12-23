# Arredores de Ukhumar, no jogo

Branch `arredores/ukhumar-no-jogo`, com a `main` de 23/12 (Hrafnvik) dentro. **Não** está na `main`: espera ordem de Felipe.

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

## Testes

Em andamento em 23/12: Continuar, corrida pelas trilhas, som e tempo de quadro. Já passaram: fotos dos quinze lugares de dia, seis à noite, salas, chegada por teleporte e salvar dentro do mausoléu, Hrafnvik aberta na mesma partida; nenhum erro de JavaScript.
