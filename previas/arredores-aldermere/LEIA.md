# Arredores de Aldermere: primeiro pedaço

Prévia 3D fora do jogo, **em construção e ainda não aprovada**. Fotos em `fotos/`. Relevo do mapa aprovado da ilha; lotes e rio de `previas/arredores-mapa/arredores.json`.

**Tem:** trigal e cevada com vento (121.750 touceiras), rio, moinho com roda que gira, celeiro, ponte velha, vila em volumes.

## Medidas

MacBook Air M1, 1440×900 com nitidez 1,25, só a prévia, sem o jogo. Mediana de 20 quadros, sem contar o quadro que refaz a sombra.

| Vista | ms | Triângulos | Desenhos |
|---|---|---|---|
| trigal | 9,3 | 243.318 | 193 |
| moinho | 10,4 | 194.594 | 41 |
| ponte | 11,9 | 228.782 | 131 |
| alto | 10,5 | 315.478 | 353 |

## Falta

- Gente ceifando, moleiro, viajantes: hoje não há ninguém, e produção sem gente é veto.
- Estrada, pomar, horta, curral e feno, forno, árvore com altar, espantalhos com roupa de morto, ossos na cerca, cemitério, caçadores, margem dos sapos.
- Rio sem correnteza nem margem; céu liso; chão com repetição; vila sem textura.
- Andar com colisão. A câmera só tem as quatro vistas; a página parada não desenha sozinha.
- Som, noite e medida dentro do jogo.

## Para abrir

`python3 previas/arredores-aurelia/servidor.py 8893 /tmp/fotos` na raiz. No console: `await foto('trigal')`, `await custo('trigal')`.
