# Derradeira, a da Fronteira: fase 2, trecho com material final

Prévia isolada em `previas/derradeira/fase2/`. **Nada entrou no jogo.** Trecho avaliado: poço e estalagem, u −128 a −72 (56 m). O resto da cidade está na cena com os mesmos materiais, para o custo de cada vista ser honesto.

## O que mudou da fase 1

| Parte | Agora |
|---|---|
| Parede | Reboco em foto, caiado. A cal cai em placas e mostra pedra ou tijolo; pé úmido e escorrido |
| Telhado | Telha plana em foto, cor por peça, musgo. De perto cada fiada tem espessura; de longe é um plano |
| Rua | Lama em foto (cor, relevo e aspereza), sulcos, poças que refletem lamparina |
| Pedra solta e cunhal | Material de pedra única, sem junta de muro |
| Lápide | Pedra lisa com líquen |
| Pessoas | Pé no barro e sombra de contato |

## Custo medido

Apple M1, 1600 × 900, sombra de 2048 refeita em todo quadro, mediana de 7 quadros, contexto gráfico válido em todas. **Cena sozinha; não é o FPS do jogo.** Havia outras sessões usando a máquina. "Calma" é a rodada com carga 29 a 39, feita antes da última troca de material das pedras. "Carregada" é a versão final, com carga 135 a 157.

| Vista | Triângulos: fase 1 → 2 | Desenhos: fase 1 → 2 | Calma | Carregada |
|---|---|---|---|---|
| Chegada | 3,49 mi → 368 mil | 472 → 157 | 22,9 ms | 25,7 ms |
| Portão da névoa | 3,42 mi → 471 mil | 434 → 179 | 20,3 ms | 28,6 ms |
| Rua | 3,22 mi → 483 mil | 304 → 146 | 19,5 ms | 24,7 ms |
| Poço | 3,19 mi → 415 mil | 254 → 130 | 16,4 ms | 25,1 ms |
| Rua, descendo | 1,78 mi → 381 mil | 323 → 111 | 16,4 ms | 23,2 ms |
| Largo e igreja | 2,32 mi → 264 mil | 141 → 99 | 15,6 ms | 22,6 ms |
| Cemitério | 2,34 mi → 306 mil | 166 → 146 | 19,7 ms | 31,8 ms |
| Pátio | 3,22 mi → 388 mil | 461 → 208 | 20,2 ms | 23,0 ms |
| Ronda | 2,56 mi → 363 mil | 410 → 152 | 23,6 ms | 31,2 ms |
| Vista do alto | 3,39 mi → 319 mil | 398 → 196 | 26,0 ms | 35,5 ms |
| Noite no portão | 1,03 mi → 264 mil | 148 → 66 | 18,6 ms | 21,3 ms |
| Noite no poço | vista nova → 415 mil | 130 | não medida | 17,5 ms (carga 81) |

A sombra soma de 173 a 303 mil triângulos e 48 a 175 desenhos por quadro.

### Contra o teto proposto na fase 1

| Vista | Triângulos (teto) | Desenhos (teto) |
|---|---|---|
| Portão | 471 mil (500): cabe | 179 (130): **passa** |
| Rua | 483 mil (500): cabe | 146 (140): **passa por 6** |
| Igreja, do largo | 264 mil (600): cabe | 99 (150): cabe |
| Igreja, do pátio | 388 mil (600): cabe | 208 (150): **passa** |
| Cemitério | 306 mil (350): cabe | 146 (90): **passa** |

O teto de desenhos não foi cumprido em quatro das cinco vistas. Com um quarto dos pixels e sem refazer a sombra, a rua foi de 18 para 16 ms, a descida de 18 para 12 e o largo de 19 para 11. Na rua pesam mais as peças; nas outras duas, os pixels também contam. A fase 3 deve cortar desenhos no portão, no pátio e no cemitério.

## Níveis de detalhe e oclusão

- Telha solta, ferragem e tábua fina: só até 26 m. Pedra: redonda até 18 m, simples até 58 m. Capim até 30 m.
- Rua em pedaços de 26 m, com malha fina até 22 m.
- Da rua somem cemitério, pátio, quintais e paliçada de trás; de fora somem os celeiros.
- Cinco luzes pontuais, sempre as mais próximas.

## Pendências

1. **Contorno serrilhado intermitente.** Em algumas fotos as bordas saem com um pixel claro ou escuro. Apareceu mais com a máquina sobrecarregada e não se repetiu nos testes feitos para isolá-lo. Causa não provada; conferir no desenhista do jogo no começo da fase 3.
2. Fio vertical fino em alguns contrafortes do pátio, na emenda das manchas.
3. A troca de nível foi vista em fotos paradas, não andando. Pode haver salto visível.
4. Colisão, som, rotina e interior não fazem parte desta fase.
5. Os morros ao fundo são provisórios: a cidade muda de lugar na ilha nova.
6. As texturas novas somam 4,7 MB; para o jogo, reduzir para 512 px como as outras.
