# Teropolitata, Elysum e Morviel: plantas cotadas

Fase 1 das três cidades novas, feita em 27/12/2026. **Teropolitata está em obra** ([prévia](../teropolitata/LEIA.md)) e **Elysum também** ([prévia](../elysum/LEIA.md)). **Morviel passou para outra frente**, com planta própria ([ficha](../../docs/MORVIEL.md)): a daqui fica só como registro e não deve ser construída. Nomes definitivos de Felipe. `plantas.json` manda na construção; não modelar nada fora dela.

| Cidade | Centro (x, z) | Tamanho | Casas | Chão | Por que ali |
|---|---|---|---|---|---|
| Teropolitata | 3800, −900 | 450 × 335 m | 132 | quase plano, perto do nível do mar | planície seca a 400 m da estrada Aurelia–Ukhumar, com praia a leste |
| Elysum | −2160, 3090 | 405 × 355 m, mais o morro | 293 | vila de 25 a 38 m; castelo a 80 m | planalto do sudoeste, a 1 km das Antas e da estrada do brejo |
| Morviel | 6380, −330 | 640 × 415 m | 350 | de 1 a 40 m | dentro da Ilha da Caldeira, entre a cratera e o mar do leste |

- **Teropolitata:** sem muro. A borda é fosso raso e doze marcos. Praça da Formatura vazia no centro, Casa de Banhos, pórtico, mesas comuns e casernas.
- **Elysum:** muro torto, Praça Maior com arcadas, igreja de tijolo com torre solta, praça de torneio fora do muro. O castelo e a Sala da Mesa ficam no morro.
- **Morviel:** muralha tripla virada para o vulcão, Via do Meio de 16 m, Igreja da Cúpula, cisterna, hipódromo em ruína, dois portos e a vala que desvia a lava.

## Conferido pelo próprio script

Nenhuma casa sobre rua, praça, marco ou outra casa; nenhuma fora do limite; nenhuma em terreno com mais de 5 m de desnível. As ruas foram medidas no relevo do jogo.

## O que a obra terá de resolver

- **Elysum:** a Subida do Castelo passava de 40% em alguns trechos no chão natural. Virou ziguezague com corte na encosta, medido em 12 a 13%.
- **Morviel:** a Igreja da Cúpula pega 11 m de desnível e pede plataforma. A Via do Meio, a Marginal e a Via da Cinza passam de 20% em trechos e pedem corte. Os dois portos são escavados na praia.
- **Ligações:** traçadas em `estradas.json`, ainda fora do jogo (tabela abaixo).
- **O evento do vulcão** está só previsto: Casa do Fogo, sino e vala da lava.

## As estradas até elas

| Até | Sai de | Comprimento | Rampa | Maior corte | Matéria |
|---|---|---|---|---|---|
| Teropolitata | estrada Aurelia–Ukhumar | 0,14 km | 11% | 1 m | terra batida, 7 m |
| Elysum | estrada Derradeira–Salmoura | 0,7 km | 13% | menos de 1 m | seixo rolado, 5 m |
| Morviel | Ponte da Caldeira | 2,7 km | 15% | 26 m | basalto, 8 m |

A de Morviel sobe em ziguezague até a borda da cratera, a uns 180 m, e desce com a cidade à vista. Pelo caminho curto o corte seria de 81 m. O traçado termina a 115 m da Porta do Fogo; dali segue a Via do Meio.

## Mexer

`python3 estradas.py` refaz `estradas.json`, no formato de `assets/ilha/trilhas.json`.

`python3 planta.py` refaz `plantas.json` e os SVG e avisa o que ficou sobreposto. `python3 ver.py` refaz os JPG, só no Mac.
