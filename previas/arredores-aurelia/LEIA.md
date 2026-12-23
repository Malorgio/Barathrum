# Prova da vinha de Aurelia

Prévia 3D em que se anda, fora do jogo: não toca em `src/v8` nem em `build.py`. **Aprovada por Felipe em 22/12/2026.** Ainda não está no jogo. Fotos em `fotos/`, 1440×900.

## O que tem

Estrada de basalto, 7.716 videiras em cova de pedra, 156 oliveiras, degraus com muro de arrimo, casa Aûre com ala trancada, lagar com pisa e prensa de viga, adega escavada em que se entra, moinho de azeite que gira, carroças, poço, aqueduto sobre a Vinha de Baixo, tanque e canal, marco do selo, forca com altar, mausoléu, Oliveira da Primeira Dívida, estábulo, mercado de gente, guarita com vigia e 76 pessoas, 13 delas andando na estrada ou na mó.

## Medidas

MacBook M1, 1440×900 com nitidez 1,25, na tomada, carga do sistema perto de 1,9. Tempo de quadro com a placa obrigada a terminar (mediana de 24 quadros). **É a prévia sozinha, sem o jogo em volta.**

| Vista | ms | p95 | Triângulos | Desenhos |
|---|---|---|---|---|
| chegada | 14,9 | 16,4 | 1.234.619 | 413 |
| colheita | 16,6 | 18,0 | 883.473 | 358 |
| degraus | 13,9 | 15,4 | 823.773 | 97 |
| vinícola | 12,4 | 14,6 | 341.728 | 95 |
| pisa | 11,4 | 13,1 | 332.455 | 59 |
| adega | 13,6 | 17,6 | 378.737 | 272 |
| aqueduto | 12,7 | 14,0 | 386.144 | 86 |
| olival | 12,3 | 13,4 | 252.241 | 160 |
| pátio | 14,4 | 16,7 | 407.595 | 117 |

- O quadro que refaz a sombra, um a cada 7 m andados, custa 30 a 34 ms: passa da meta de 33 ms no pior caso.
- Memória calculada: 325 MB de textura e 84 MB de malha. É muito para entrar no jogo assim; dá para dividir as fotos com a cidade.
- Passo conferido por código, com colisão: estrada, portão, pátio, descida até o fundo da adega, volta e lagar. O resto não foi andado.

## Defeitos conhecidos

- A cidade ao fundo é só volume, sem textura.
- Folha da videira grande e clara demais de perto; pedra da cova com faceta visível.
- Gente com o corpo dos moradores atuais, com duas poses cada; a pose dobra o corpo sem esqueleto.
- Não há cavalo nem boi com licença: as carroças estão paradas ou vão à mão.
- O morro distante mostra repetição de textura.
- Beira da calçada muito recortada. Sem som.

## Decisões

- Aurelia fica na Planície da Cinza: vinha em cova de cinza vulcânica, com meia-lua de pedra contra o vento.
- O aqueduto vira para o lado da estrada ao sair da cidade; aprovado por Felipe em 22/12/2026. A prévia da cidade já segue o mesmo caminho (`fotos/aqueduto-cidade.jpg`).
- `lugar.js` é a fonte única das alturas; `campo.js` faz chão e plantas; `obra.js`, as construções; `gente.js`, as pessoas.

## Para abrir

`python3 previas/arredores-aurelia/servidor.py 8893 /tmp/fotos` na raiz e, num navegador com WebGL, `http://localhost:8893/previas/arredores-aurelia/index.html`. O navegador embutido do Claude não tem WebGL.
