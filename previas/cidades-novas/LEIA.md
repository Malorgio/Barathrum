# Teropolitata, Elysum e Morviel: plantas cotadas

Fase 1 das três cidades novas, feita em 27/12/2026. **Só planta: nada disto está no jogo.** Nomes definitivos de Felipe. `plantas.json` manda na construção; não modelar nada fora dela.

| Cidade | Centro (x, z) | Tamanho | Casas | Chão | Por que ali |
|---|---|---|---|---|---|
| Teropolitata | 3800, −900 | 450 × 335 m | 132 | quase plano, perto do nível do mar | planície seca a 400 m da estrada Aurelia–Ukhumar, com praia a leste |
| Elysum | −2160, 3090 | 405 × 355 m, mais o morro | 293 | vila de 25 a 38 m; castelo a 80 m | planalto do sudoeste, a 1 km das Antas e da estrada do brejo |
| Morviel | 6380, −330 | 640 × 415 m | 348 | de 1 a 40 m | dentro da Ilha da Caldeira, entre a cratera e o mar do leste |

- **Teropolitata:** sem muro. A borda é fosso raso e doze marcos. Praça da Formatura vazia no centro, Casa de Banhos, pórtico, mesas comuns e casernas.
- **Elysum:** muro torto, Praça Maior com arcadas, igreja de tijolo com torre solta, praça de torneio fora do muro. O castelo e a Sala da Mesa ficam no morro.
- **Morviel:** muralha tripla virada para o vulcão, Via do Meio de 16 m, Igreja da Cúpula, cisterna, hipódromo em ruína, dois portos e a vala que desvia a lava.

## Conferido pelo próprio script

Nenhuma casa sobre rua, praça, marco ou outra casa; nenhuma fora do limite; nenhuma em terreno com mais de 5 m de desnível. As ruas foram medidas no relevo do jogo.

## O que a obra terá de resolver

- **Elysum:** a Subida do Castelo passa de 40% em alguns trechos no chão natural. Precisa de corte e muro de arrimo, até cerca de 12%.
- **Morviel:** a Igreja da Cúpula pega 11 m de desnível e pede plataforma. A Via do Meio, a Marginal e a Via da Cinza passam de 20% em trechos e pedem corte. Os dois portos são escavados na praia.
- **Ligações:** as três estradas (material e largura em `plantas.json`, `liga`) ainda não têm traçado.
- **O evento do vulcão** está só previsto: Casa do Fogo, sino e vala da lava.

## Mexer

`python3 planta.py` refaz `plantas.json` e os SVG e avisa o que ficou sobreposto. `python3 ver.py` refaz os JPG, só no Mac.
