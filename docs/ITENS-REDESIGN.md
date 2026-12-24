# Armas e itens: redesenho de tudo

Pedido de Felipe em 23/12/2026. Vem depois da roupa ([ROUPAS-DOS-POVOS.md](ROUPAS-DOS-POVOS.md)). Resumo de trabalho; o texto inteiro está no arquivo particular dele, `PEDIDOS-DE-FELIPE.md`.

Cada categoria tem prancha no tamanho real da tela: modelo 3D, desenho do inventário e vista em primeira pessoa. O pedido previa aprovação de cada uma; no mesmo dia, depois dele, Felipe mandou seguir sem pedir aprovação. A prancha continua sendo feita e mostrada.

## Regras

- Nenhum item mágico. Lumen é material: adaga cerimonial, corrente, joia. O brilho denuncia quem o leva, e ele não faz som.
- Moeda é prata; tilinta e atrapalha a furtividade.
- Todo item tem dono, origem e uso. Pobre e rico se distinguem por material e acabamento.
- Desgaste é sistema: barra da armadura abaixo do fôlego, barra ao lado da arma e do escudo no losango.
- Peso muda velocidade, fôlego, ruído e nado.
- O inimigo larga o que usava, no estado em que estava.
- Dois itens com a mesma função só com motivo escrito.
- 30 FPS no M1. Não dizer "otimizado" sem medir.

## Ficha de cada item

Nome e origem do nome; categoria; silhueta reconhecível a 10 m; materiais; construção visível; quatro estados de desgaste; sujeira de uso; peso, durabilidade, eficiência e ruído; valor em prata; região; descrição de duas linhas; desenho pintado; inspeção girando em 3D; som gravado e licenciado; animação própria; reação de quem vê.

## Ordem

| Etapa | O que entra | Estado |
|---|---|---|
| 1 | **Obrigatória antes de tudo:** tabela com todos os itens do jogo: onde está, quem usa, quem vende, estado visual, e o destino (manter, remodelar, trocar, tirar) | **Feita:** [AUDITORIA-ITENS.md](AUDITORIA-ITENS.md), 149 itens |
| 2 | Armas: lâminas curtas, espadas, machados, impacto, haste, distância com munição e aljava, ferramentas | No jogo em 23/12 (na `main`): `41-armaria.js` e `89ra-empunha.js`. Golpe de duas mãos refeito em 23/12: sobe ao ombro, passa pela frente, as duas mãos no cabo; o do inimigo chega junto com o dano. Fichas em [ITENS-ARMAS.md](ITENS-ARMAS.md) |
| 3 | Escudos: broquel, redondo, amêndoa, triangular, pavês, tampa de barril; brasão de família ou cidade | Seis no jogo em 23/12 (`41b-armadura.js`). Falta o escudo virar item |
| 4 | Armadura e roupa em camadas; peça saqueada fica folgada e barulhenta até ajustar | 26 armaduras no jogo em 23/12, cinco novas (lamelar, linotórax, avental do Quinto, colete de cordame, traje da vigília). Fichas de 60 peças em [ITENS-ROUPAS.md](ITENS-ROUPAS.md) (24/12). Falta: camadas no jogo; peça saqueada folgada e barulhenta |
| 5 | Consumíveis: comida, bebida, remédio, fogo e luz, manutenção | Pranchas 15 a 19 e 63 fichas em [ITENS-CONSUMIVEIS.md](ITENS-CONSUMIVEIS.md). **48 no jogo em 24/12** (39 novos, 9 que já existiam e ganharam o desenho). Faltam 15, com o motivo, [abaixo](#consumíveis-no-jogo) |
| 6 | Diversos: ferramenta, casa, escrita, chave, mercadoria, religioso e funerário, pessoal, estranho sem ser mágico | Pranchas 20 a 28 e 100 fichas em [ITENS-DIVERSOS.md](ITENS-DIVERSOS.md) (24/12). Falta entrar no jogo |
| 7 | Itens únicos, poucos, com ficha; nunca em saque sorteado | Regra no jogo em 23/12: lendários fora das lojas e do saque sorteado. Faltam as fichas |
| 8 | Desenhos e inventário: mesma luz e escala, comparar, ampliar, ordenar, buscar, estado no desenho | Desenhos de armas, escudos e armaduras vêm do modelo do jogo desde 23/12 (`89lb-icones-armas.js`). Falta o resto |
| 9 | Som e animação | Por fazer |
| 10 | Economia: preço que oscila, tabela de preços, encomenda, conserto, item roubado reconhecido, desmonte | Por fazer |

Cada cidade tem identidade própria nos itens; há também mercadoria importada e falsificada.

## Consumíveis no jogo

24/12. Código em `src/v8/89ld-consumiveis.js`; os desenhos das pranchas entram por `ferramentas/coisas_no_jogo.py`, que gera `src/v8/41c-coisas.js` (não editar à mão). Fotos em `previas/itens/no-jogo/consumiveis-*.jpg`.

- **Como funciona:** comida e bebida mexem em fome, sede, frio e sono; álcool balança a vista; remédio estanca ou limpa, e a ferida fecha aos poucos; vela, lamparina e lanterna iluminam de verdade; pedra, linha, remendo e cola consertam até três quartos. Valor em cobres: prata da ficha vezes 4.
- **Quem vende:** as bancas que existem hoje, em Aldermere e Salmoura, mais o receptador e o comerciante da névoa. As outras cidades ainda não têm banca.
- **Quem larga:** um em cada quatro inimigos humanos, conforme o ofício.
- **Testado:** os 39 usados um a um, save e volta iguais, bancas, mochila, ficha e chão, sem erro no console. **Não testado:** partida longa, equilíbrio de preço e tempo de quadro.
- **Curativo de linho e erva:** Felipe decidiu em 24/12 que fecham aos poucos. O gesto estanca e alivia a dor na hora; a mesma quantidade de vida de antes (34) volta em cerca de um minuto. Falta sentir isso numa luta de verdade.

| Falta | Por quê |
|---|---|
| Água em odre, água de rio, caneca de estanho | pedem recipiente que esvazia e volta a encher |
| Tala de madeira | o corpo ainda não quebra osso |
| Antídoto amargo | o jogador ainda não é envenenado; o remédio atual cobre as doenças |
| Veneno de rato, vinho de Aurelia | só servem com gente que lembra e aceita presente |
| Isqueiro, caixa de fogo, carvão, lenha molhada | dependem de acender e alimentar fogo com material |
| Pregos, corda, arame, cera | dependem de construir, descer e vedar |
