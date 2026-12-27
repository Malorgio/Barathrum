# Morviel

Cidade bizantina ao pé de um vulcão ativo, na Ilha da Caldeira. **Fase 1, planta cotada: feita em 27/12, ainda não vista por Felipe.** Nada no jogo ainda.

Desenho em [`previas/morviel/planta.jpg`](../previas/morviel/planta.jpg). A planta (`previas/morviel/planta.js`) manda na obra. Os nomes de ruas e prédios são provisórios; só "Morviel" é definitivo.

## O lugar

- **Onde:** o fundo da caldeira, x 5880 a 6404, z −386 a 90. Hoje é mata sobre cinza, sem construção.
- **O Braço:** o mar entra na caldeira por um corte na costa leste e faz o porto. Tem 62 m de largura na boca e 96 m diante do arsenal. O corte tira no máximo 15 m de altura.
- **O vulcão:** o pico que já existe em (5500, −10) sobe para 330 m e ganha cratera. A cratera fica a 380 m do muro.
- **Chegada:** pela ponte da Caldeira e pela subida que já existe, mais 1.643 m de estrada nova. Desce pela serra norte e entra pela Ponte das Sete Luzes, vendo a cidade inteira do outro lado da água.

## Medidas

| O quê | Medida |
|---|---|
| Muro | 1.663 m, 28 torres, 524 × 476 m, 18,6 ha |
| Casas | 368, de um a três andares |
| Rua Coberta | 12 m de pista e 4 m de pórtico de cada lado, 521 m |
| Rua da Ponte | 10 m |
| Ruas comuns / travessas | 5 a 7 m / 4 m |
| Cais | 12 m de largura, cota −3,8 m |
| Ladeira dos Carros | 7 m, 568 m, pior rampa 17%: carroça e cavalo chegam ao alto sem degrau |
| Estrada nova | 5,5 m, pior rampa 16,1%, corte e aterro de até 5 m |
| Basílica | 64 × 34 m, piso a 73,5 m, topo a 119 m |

## O que faz dela Morviel

- **Cinza.** Os pórticos da Rua Coberta existem para andar sem cinza na cabeça. Cinza acumulada em beiral, degrau e canto; gente varrendo telhado.
- **Cúpulas e mosaico.** Tijolo em fiadas, pedra clara, cúpula de chumbo gasto, ouro só por dentro e pouco. Os mosaicos contam a história da cidade sem texto.
- **Vidro e pedra-pomes.** O ofício é o vidro, com a areia e o calor da ilha. Fornos na Rua do Vidro.
- **Água.** Não há rio. O aqueduto traz a nascente da encosta à Cisterna, com colunas dentro d'água, onde se entra.
- **Praça que não é plana.** A Praça da Coluna tem 6 m de desnível no chão natural: resolve-se em dois patamares, com degraus e rampa.
- **O vulcão acorda.** De tempos em tempos: tremor, sino, cinza caindo, gente correndo para os pórticos, luz vermelha na cratera à noite. É do mundo, sem missão nem aviso na tela.

Inspiração, não cópia: nenhum prédio repete monumento real.

## Fases

1. Planta cotada — feita.
2. Prévia: relevo, Braço, vulcão, ponte e volumes da cidade.
3. Materiais e prédios: casas, Rua Coberta, Basílica, Palácio, Hipódromo.
4. Gente, barcos, fornos, cinza e o vulcão acordando.
5. Interiores: Basílica, Cisterna, banhos, uma oficina de vidro, uma taverna.
6. Sons, colisão, câmera e desempenho.

## Conferido na planta, e o que falta

`MORVIEL.confere()`, sem erro: ruas ligadas entre si, rampas, cortes, prédios que não se tocam nem invadem rua e que dão para uma rua. O relevo é o do jogo, medido em 27/12 a cada 10 m. **Nada foi medido em FPS**: só dá para medir com a prévia. Meta: 30 FPS estáveis no M1.

Ao construir:

- O chão novo muda `groundH`: conferir mar, mata, bichos e mapa na caldeira.
- A subida atual vai até (5665, −639) e a estrada nova sai dali. A placa e "Os Plantados" ficam onde estão.
- A frente das estradas (`teste/estradas`) precisa saber desta estrada antes de assentar o leito na ilha.
