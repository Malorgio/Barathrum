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
| 3 | Escudos: broquel, redondo, amêndoa, triangular, pavês, tampa de barril; brasão de família ou cidade | Seis no jogo em 23/12 (`41b-armadura.js`). **Viraram item em 24/12** (`89lh-escudos.js`), [abaixo](#escudo-é-item) |
| 4 | Armadura e roupa em camadas; peça saqueada fica folgada e barulhenta até ajustar | 26 armaduras no jogo em 23/12, cinco novas (lamelar, linotórax, avental do Quinto, colete de cordame, traje da vigília). Fichas de 60 peças em [ITENS-ROUPAS.md](ITENS-ROUPAS.md) (24/12). Falta: camadas no jogo; peça saqueada folgada e barulhenta |
| 5 | Consumíveis: comida, bebida, remédio, fogo e luz, manutenção | Pranchas 15 a 19 e 63 fichas em [ITENS-CONSUMIVEIS.md](ITENS-CONSUMIVEIS.md). **48 no jogo em 24/12** (39 novos, 9 que já existiam e ganharam o desenho). Faltam 15, com o motivo, [abaixo](#consumíveis-no-jogo) |
| 6 | Diversos: ferramenta, casa, escrita, chave, mercadoria, religioso e funerário, pessoal, estranho sem ser mágico | Pranchas 20 a 28 e 100 fichas em [ITENS-DIVERSOS.md](ITENS-DIVERSOS.md) (24/12). Falta entrar no jogo |
| 7 | Itens únicos, poucos, com ficha; nunca em saque sorteado | Regra no jogo em 23/12: lendários fora das lojas e do saque sorteado. As cinco fichas estão em [ITENS-UNICOS.md](ITENS-UNICOS.md) (24/12). No jogo: espada, escudo, machado e chave. Falta a adaga, até haver o túmulo |
| 8 | Desenhos e inventário: mesma luz e escala, comparar, ampliar, ordenar, buscar, estado no desenho | Desenhos de armas, escudos e armaduras vêm do modelo do jogo desde 23/12 (`89lb-icones-armas.js`). Falta o resto |
| 9 | Som e animação | Por fazer |
| 10 | Economia: preço que oscila, tabela de preços, encomenda, conserto, item roubado reconhecido, desmonte | Por fazer |

Cada cidade tem identidade própria nos itens; há também mercadoria importada e falsificada.

## Escudo é item

Desde 24/12, em `src/v8/89lh-escudos.js`. Antes a tecla trocava entre seis escudos que ninguém tinha, de graça.

- **Ter:** a tecla só troca entre os que estão na mochila. Quem começa tem a tampa de barril; save antigo fica com o de aquecedor e com o que levava no braço.
- **Aparar:** passa entre 17% (pavês) e 30% (broquel) do golpe, e o fôlego gasto segue a mesma régua. Antes era 22% para todos. Sem escudo, com a arma, passam 36%.
- **Gastar:** cada golpe aparado conta; golpe forte conta dois. Abaixo de 15% apara pior, e no fim parte. O ferreiro conserta junto com o resto.
- **Conseguir:** o ferreiro vende um por semana, em rodízio, e a tampa de barril; quem lutava com escudo às vezes o larga, já gasto.
- **Escudo que segurou a porta:** único, encostado por dentro na porta da igreja da Derradeira. Ninguém compra nem conserta.
- **Testado em 24/12:** trocar, aparar, partir, salvar e carregar, save antigo, loja e o escudo na igreja. A viagem de Aurelia à Derradeira levou 24 s, com o Mac ocupado. Falta jogar uma luta de verdade.
- **Farda, marca e ruído** (`89lk-sinais.js`): a Loriga da Coorte à vista faz Vasco Capa-Cinza perguntar de quem é (entregar, pagar 60 cobres ou mentir, e ele lembra); capa por cima esconde, menos de perto. O ferreiro não vende mais a loriga nem o Hábito da vigília: vêm do receptador e do comerciante da névoa. O povo reage à marca do escudo, a tábua faz barulho, e o pavês cansa quem anda.
- **Falta:** flecha parada pelo escudo, que espera inimigo que atire na `main`, e a luta de Gundar, que faz a própria conta de aparo.

## Diversos no jogo

24/12. Código em `src/v8/89le-diversos.js`; desenhos e fichas entram por `ferramentas/coisas_no_jogo.py`. 95 dos 100: 88 novos e 7 que o jogo já tinha e ganharam o desenho da prancha (minério, osso, pena, dente, pedras, sal, armadilha).

- **Com uso:** ler livro, diário, carta e lista; mapa à mão marca um lugar; tesoura corta linho em curativos; incenso esconde o cheiro por umas horas; vela votiva e rosário, uma vez por dia; pente baixa um pouco o preço por um dia; gazuas ajudam no arrombamento; balança com pesos melhora a troca; anzol traz mais peixe raro.
- **O resto é mercadoria:** tem peso, preço, desenho e comprador certo. A ficha mostra "Faz" só no que faz.
- **De onde vêm:** bancas de Aldermere e Salmoura, casa arrombada (com dono) e bolso de inimigo humano (16%).
- **Prata falsa e chave de ferro (25/12):** a prata falsa vale quatro cobres para quem não escuta, e uma em quatro é descoberta e fecha a banca por três dias; a chave, achada em casa arrombada, abre uma porta de noite sem barulho, uma vez. Roteiro: `ferramentas/foto/itens/falsa.json`.
- **Falta:** chave de cofre e contrato de guilda, que pedem missão própria. A moeda de prata é o próprio dinheiro. Martelo, serrote, plaina e as outras ferramentas ainda não constroem nada.

## Roupas em camadas no jogo

24/12. Código em `src/v8/89lf-camadas.js`. 24 peças novas e cinco encaixes novos: sob o elmo, camisa, túnica, acolchoado e joia. Fotos em `previas/itens/no-jogo/roupas-*.jpg`.

- **Metal pede acolchoado:** sem ele a armadura protege 30% menos e correr cansa mais. Elmo sem coifa também protege menos.
- **Barulho:** vale a peça mais ruidosa; o inimigo ouve de mais longe ou de mais perto. **Água:** capa encerada segura a chuva; peça encharcada esquenta metade.
- **Tirada de morto:** vem folgada, gasta e mais barulhenta, até o ferreiro consertar.
- **Save antigo** com armadura de metal ganha gibão de armar e coifa, para ninguém ficar mais fraco de um dia para o outro.
- **Ainda não é como a ficha:** a armadura do tronco continua inteira, com os números antigos; uniforme de guarda não é reconhecido (roupa de outro povo já é notada). Desde 24/12, roupa molhada pesa até 60% a mais (o encerado não), e roupa quente sob o sol do deserto gasta água e, correndo, fôlego. Medido em Ukhumar, às 13h: a sede cai três vezes mais rápido; encharcado, o traje de inverno foi de 18,6 para 24,1 kg. O fôlego correndo não foi medido. No corpo, camisa, gibão, calça de lã, grevas de couro, sandálias e joias ainda não aparecem.
- **Testado:** vestir, ficha, bancas, save e volta, save antigo, faro, furto, preço e ajuste, sem erro no console. **Não testado:** luta, partida longa, equilíbrio e tempo de quadro.

## Consumíveis no jogo

24/12. Código em `src/v8/89ld-consumiveis.js`; os desenhos das pranchas entram por `ferramentas/coisas_no_jogo.py`, que gera `src/v8/41c-coisas.js` (não editar à mão). Fotos em `previas/itens/no-jogo/consumiveis-*.jpg`.

- **Como funciona:** comida e bebida mexem em fome, sede, frio e sono; álcool balança a vista; remédio estanca ou limpa, e a ferida fecha aos poucos; vela, lamparina e lanterna iluminam de verdade; pedra, linha, remendo e cola consertam até três quartos. Valor em cobres: prata da ficha vezes 4.
- **Quem vende:** as bancas que existem hoje, em Aldermere e Salmoura, mais o receptador e o comerciante da névoa. As outras cidades ainda não têm banca.
- **Quem larga:** um em cada quatro inimigos humanos, conforme o ofício.
- **Testado:** os 39 usados um a um, save e volta iguais, bancas, mochila, ficha e chão, sem erro no console. **Não testado:** partida longa, equilíbrio de preço e tempo de quadro.
- **Ofício e presente (24/12):** pregos consertam escudo de tábua e o martelo se ouve a 22 m; arame conserta malha, escama e lamelar, e corta a mão sem luva; carvão alimenta o fogo por quase o dobro da lenha; vinho de Aurelia dado a alguém é lembrado. Roteiro: `ferramentas/foto/itens/oficio.json`.
- **Fogo na mão (25/12, `src/v8/89lm-fogo-mao.js`):** acender sem nada continua como era. O isqueiro corta a demora da tocha para menos da metade, seco; a caixa de fogo a tira, enquanto alguém soprar a brasa uma vez por dia. Lenha cortada na chuva vem molhada, seca em doze horas ao pé do fogo e, acesa, faz fumaça que atrai a 60 m. Roteiro: `ferramentas/foto/itens/fogo-mao.json`.
- **Apuro (25/12, `src/v8/89ln-apuro.js`):** golpe que leva mais de um terço da vida pode quebrar osso: anda-se à metade, oito dias; com tala, sem correr, três. Veneno no próprio corpo (passar veneno de lâmina sem luva) tira vida até quase o fim e o antídoto o corta, com dois dias de fôlego curto. Veneno de rato em comida mata devagar quem estiver por perto e distraído, e Marta lembra de quem comprou. A corda desce de 2,2 a 10 m, fica amarrada, serve para subir e é recolhida lá em cima segurando correr. Roteiro: `ferramentas/foto/itens/apuro.json`.
- **Ervas dos biomas:** já eram a flora de 12 espécies (`89c-flora.js`, `89f-efeitos.js`); não viraram item repetido.
- **Curativo de linho e erva:** Felipe decidiu em 24/12 que fecham aos poucos. O gesto estanca e alivia a dor na hora; a mesma quantidade de vida de antes (34) volta em cerca de um minuto. Falta sentir isso numa luta de verdade.

### Água

24/12. Código em `src/v8/89li-agua.js`. Antes só o poço da vila antiga enchia o cantil, e sem limite.

- **Vasilha:** o cantil leva três goles; cada odre, mais quatro. Cada gole pesa 0,3 kg.
- **Água crua:** rio, canal de Ukhumar, oásis e lagoa. Uma em cada quatro faz mal; no charco, uma em cada duas. Misturada à limpa, estraga tudo.
- **Água limpa:** poço da vila antiga e poço de Derradeira, taverna e feira. Junto do fogo, "Ferver a água" limpa a crua; com a caneca, na metade do tempo.
- **Sal:** o mar não se bebe.
- **Testado em 24/12:** encher no rio e no poço de Derradeira, ferver, beber (50 de 200 goles crus fizeram mal), peso, limite, bancas, guardar e voltar, sem erro no console. **Não testado:** charco, mar, oásis e partida longa. Fotos: `previas/itens/no-jogo/agua-*.jpg`; roteiro: `ferramentas/foto/itens/agua.json`.
- **Nas cidades** (`89lj-fontes.js`): Aurelia, Ferrugal, Hrafnvik e Vila do Nevoeiro já tinham água construída, sem uso. Agora enche-se no chafariz de Ferrugal, em quatro bicas e no poço do pátio de Aurelia, no poço do largo do Nevoeiro e no canal do degelo de Hrafnvik, que esfria. Salmoura fica sobre água salgada: ganhou dois tonéis de chuva no mercado, com oito goles, que só voltam a encher quando chove. A Fonte dos Selos, em Aurelia, continua seca por ordem de Felipe. O poço do claustro não se usa: o claustro é fechado.
- **Na serra branca** (`89ll-gelo.js`): a céu aberto e longe do fogo, a água gela em três horas e pode rachar um odre cheio; com capa de pele não gela. O fogo descongela e derrete neve, dois goles com a caneca e um sem ela. Correndo, a caneca bate no cinto.

| Falta | Por quê |
|---|---|
| Tala de madeira | o corpo ainda não quebra osso |
| Antídoto amargo | o jogador ainda não é envenenado; o remédio atual cobre as doenças |
| Veneno de rato, vinho de Aurelia | só servem com gente que lembra e aceita presente |
| Isqueiro, caixa de fogo, carvão, lenha molhada | dependem de acender e alimentar fogo com material |
| Pregos, corda, arame, cera | dependem de construir, descer e vedar |
