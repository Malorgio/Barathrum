# Bestiário: diagnóstico, decisão e custo

Custo medido no jogo: chamadas de desenho (peças separadas) e triângulos de um indivíduo.

A tabela conta a primeira reforma. A fauna foi refeita em 31/12: veja [Fauna esculpida](#fauna-esculpida-3112).

| Criatura | Antes | Agora | Decisão |
|---|---|---|---|
| Lobo do vale | 12 peças, 312 tri | 1 peça, 1.832 tri | Refeito: corpo contínuo com esqueleto. Matilha que cerca, finge e conta as perdas |
| Javali | 14 / 348 | 1 / 2.312 | Refeito. Raspa a terra, corre reto e fica tonto em pedra e tronco |
| Cervo | 14 / 352 | 1 / 1.952 | Refeito. Congela, depois salta. Sente vento e luz |
| Coelho | 12 / 312 | 1 / 1.832 | Refeito. Foge em zigue-zague |
| Urso | não existia | 1 peça | Novo. Ergue-se antes da patada |
| O Conta-Olhos | corpo genérico de tentáculo | 2 / 4.786 | Recriado em 28/12: cego, costelas de ábaco, conta os olhares ([CRIATURAS.md](CRIATURAS.md)) |
| O Que Puxa | corpo genérico | 1 / 2.084 | Recriado em 28/12: sirgador de costas, corda feita de braços ([CRIATURAS.md](CRIATURAS.md)) |
| O de Fora, preso | corpo genérico de tentáculo | · | Recriado em 28/12: preso à porta da própria cela, na masmorra do castelo ([CRIATURAS.md](CRIATURAS.md)) |
| A Que Contou os Sinos | corpo genérico | 3 / 6.020 | Refeita. Imita voz, apaga chama, engrossa o ar |
| O Enterrado sem Sino | corpo genérico | 1 / 2.838 | Refeito. Não anda; prende quem chega perto |
| O Cão que Voltou | corpo genérico | 1 / 1.676 | Refeito. Segue sangue e não cruza a luz |
| Condenados | 82 / 4.729 | 10 / 9.320 a 12.500 | Corpo refeito. Nome e caminho mantidos |
| Guardião da Cripta | 82 / 4.612 | 10 / 12.576 | Corpo refeito, golpes mantidos |
| Capataz Cego | 80 / 4.558 | 10 / 13.632 | Corpo refeito, golpes mantidos |
| O Bispo Oco | 79 / 4.814 | 8 / 10.580 | Corpo refeito, golpes mantidos |
| Ogros (Torga, Gorg), Carcereiro-Mor | 31 / 1.468 | o do Ogro da pedreira | Corpo novo em 31/12; vida, dano e prêmio mantidos |
| Líder dos ogros (Ogro da Passagem) e o Rei Afogado | 51 / 2.774 | o do Ogro da pedreira, 20% maior | Corpo novo em 31/12; vida, dano e prêmio mantidos |
| Orbelkampaxis, o dragão | modelo antigo | fora do jogo | Saiu em 26/12, quando entrou o Carmesim ([CRIATURAS.md](CRIATURAS.md)) |

Há mais triângulos e muito menos chamadas. No M1 o gargalo deste jogo é a quantidade de chamadas, por isso o saldo é positivo.
Em 31/12 os ogros antigos passaram a vestir o corpo do Ogro da pedreira.

## Fauna esculpida (31/12)

Quatorze bichos saíram do molde único de tubo e ganharam corpo próprio, esculpido em código (`previas/fauna/`, `ferramentas/fauna.mjs`). Nada foi baixado.
Cada um é uma malha só, com três versões que trocam pela distância: uma chamada de desenho, mais a da sombra. Triângulos:

| Bicho | Antes | Perto | Meio | Longe |
|---|---|---|---|---|
| Lobo | 6.464 | 23.920 | 5.915 | 892 |
| Cervo | 6.656 | 25.040 | 6.251 | 1.004 |
| Cerva | 6.656 | 22.736 | 5.560 | 772 |
| Cachorro | 6.464 | 19.799 | 4.799 | 740 |
| Javali | 7.232 | 24.024 | 5.906 | 801 |
| Porco | 6.464 | 14.356 | 3.486 | 714 |
| Cabra | 6.608 | 20.424 | 5.066 | 781 |
| Ovelha | 14.624 | 26.936 | 6.760 | 932 |
| Mula | 7.200 | 19.208 | 4.722 | 700 |
| Coelho | 6.464 | 16.160 | 3.648 | 476 |
| Gato | 6.464 | 17.696 | 4.228 | 668 |
| O Cão que Voltou | 6.000 | 18.807 | 4.662 | 940 |
| Galinha | 1.120 | 15.500 | 4.199 | 940 |
| Corvo | 848 | 12.952 | 3.475 | 805 |

"Perto" vai até umas 16 alturas do bicho, "meio" até umas 52.

**Comportamento novo** (vida, dano e alcance de percepção não mudaram):

- **Cervos:** bando com um vigia que se reveza, batem a pata quando desconfiam, fogem juntos aos saltos; o ferido fica para trás e deita.
- **Lobos:** uivam um depois do outro, olham para trás ao fugir, e o muito ferido larga a luta e volta à toca.
- **Coelho:** congela, ergue-se para olhar, lava o focinho e foge em zigue-zague.
- **Javali:** fuça e raspa a terra. **Gato:** arqueia o dorso. **Mula:** dá coice, que empurra e não fere.
- **Vila:** o rebanho se assusta junto; a galinha cisca e toma banho de poeira; o corvo bica, sacode e plana.

O urso não entrou: já tinha corpo próprio.
