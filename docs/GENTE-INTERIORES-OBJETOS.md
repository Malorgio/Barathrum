# Gente, interiores e objetos: auditoria e proposta

Três pedidos, um problema só: forma feita por conta matemática, sem mão de escultor. Corpo, casa e copo saem do mesmo tipo de construtor, e é por isso que parecem parentes. A proposta troca a base dos três.

## 1. Gente, hoje

Prévias: [protagonista](../previas/12-protagonista-hoje.jpg), [rostos](../previas/13-rostos-hoje.jpg).

| Item | Medido |
|---|---|
| Corpo do protagonista | 14.152 triângulos, 17 ossos |
| Morador típico | 7.358 triângulos |
| Pessoas com nome e corpo | 43 |
| Ossos no rosto | 0: só a pálpebra se move, no piscar |
| Dedos articulados | 0 |

O que está errado, por gravidade:

1. **Rosto é um ovo com relevo.** Testa alta demais, olhos pequenos e redondos, nariz em bico, quase sem boca nem queixo. Todos saem do mesmo molde; mudam cor de pele, cabelo e chapéu.
2. **Não há expressão.** O rosto no diálogo é o mesmo do rosto no golpe.
3. **Mão sem dedos que fecham.** A arma fica encostada, não segurada.
4. **Criança é adulto reduzido** a 62%. O anão tem medidas próprias de perna e tronco, mas o mesmo rosto.
5. **Primeira pessoa mostra quase nada do corpo:** ao olhar para baixo aparece a borda do ombro.
6. **Cabelo é capacete** com mechas; barba é uma placa.

O que fica: ossos, andar com pé plantado, as doze armaduras com geometria própria, roupa por ofício.

## 2. Interiores, hoje

Prévia: [dez interiores](../previas/14-interiores-hoje.jpg).

| Lugar | O que há |
|---|---|
| 4 casas | a mesma sala de 11 × 9 m, com a mesma mesa, cama, fogão e baú no mesmo lugar |
| Cabana, taverna | salas únicas; a taverna tem balcão e mesas, sem porão nem quarto |
| Cripta, mina, masmorra, catedral, prisão | câmaras ligadas, quase sem luz que leia a forma |

1. **A casa é maior por dentro que por fora:** 11 × 9 m dentro, perto de 5 × 4,6 m fora.
2. **Porta não abre.** Toda entrada é um corte de 0,76 s para tela preta com nome e frase. Não há folha, dobradiça, fresta nem som de porta.
3. **Ninguém usa porta.** Morador e criatura não atravessam nenhuma.
4. **Não há escada, sótão, porão nem passagem secreta** em casa alguma.
5. **Mesmo texto em três casas:** "Um prato a mais, sempre."
6. **Arrombar é um sorteio**, com dinheiro na saída, sem tranca nem objeto levado à vista.

O desempenho não é o limite: todos marcaram perto de 60 FPS. A catedral é a mais pesada, com 559 mil triângulos.

## 3. Objetos, hoje

1. **As 19 armas empunhadas são peças básicas coladas.** A espada é uma caixa com outra caixa de guarda, sem fio, pomo nem cabo. A maça é uma esfera num cabo.
2. **Cinco ferramentas para 43 pessoas:** foice, forcado, martelo, pá e o cabo liso. O taverneiro e a feirante seguram uma pá.
3. **Livro, frasco e cadeira são blocos coloridos.** Não há copo na taverna, nem talher, tapeçaria, vidro, mármore ou marfim.
4. **Pobre e rico são iguais**, porque só existe um móvel de cada.
5. **O estado some:** arma gasta muda o número, não a lâmina.

## 4. Proposta

### Gente
- **Base nova:** o corpo humano do MakeHuman, em domínio público, com dedos, pálpebras, boca e 102 expressões prontas para combinar. Reduzido para cerca de 9 mil triângulos no protagonista e 4 mil nos moradores, com os ossos atuais por dentro para que andar, golpe e armadura continuem valendo.
- **Protagonista:** 7,5 cabeças, ombro largo sem inchaço, marca de corrente no pulso, cicatriz, sujeira que sai na água.
- **43 rostos**, cada um com uma ficha de osso, idade e assimetria, reconhecível de frente e de perfil.
- **Expressão** por 14 controles no rosto: só os quatro mais próximos se movem por completo; de longe, o rosto congela sem custo.
- **Criança e anão** com proporção própria, não reduzida.

### Interiores
- **A casa passa a caber na casa:** por dentro do tamanho de fora, montada no próprio lugar, sem corte.
- **Porta de verdade:** folha, dobradiça, peso, tempo (0,9 s na despensa, 4 s na catedral), som gravado por material. A fresta mostra o lado de dentro antes de entrar.
- **Quatro casas, quatro plantas:** a da viúva com tear e o lugar dele posto; a do moleiro com sótão de sacos; a da filha do ferreiro com a oficina embaixo; a vazia com alçapão.
- Depois: taverna com porão e quartos, igreja com torre e cripta ligadas por escada, dungeon, câmara antiga.

### Objetos
- **Base de modelos esculpidos**, com textura fotográfica, reduzidos e recoloridos para o Barathrum: pobre, remediado e rico.
- **Um modelo em três estados:** mochila, mão e chão.
- **Cada ofício com a sua ferramenta**, e a feirante com a balança.

### Limites propostos, ainda não medidos

| Item | Limite |
|---|---|
| Arma na mão | 3 mil triângulos |
| Móvel | 1.500 de perto, 300 de longe |
| Miudeza | 400, repetida por instância |
| Interior inteiro | 150 mil triângulos, 120 chamadas de desenho |
| Textura por objeto | 512 px; 1.024 só na mão e no altar |
| Arquivo do jogo | hoje 7,3 MB; até 14 MB com gente e objetos |

## 5. De onde vêm os modelos

Conferido nas páginas e nos dados públicos de cada site. Baixados com o seu ok em 20/12/2026: MakeHuman, 37 modelos do Poly Haven e o pacote do SOI. Do Sketchfab, nada.

| Fonte | Licença | Decisão |
|---|---|---|
| **MakeHuman**, corpo e expressões | CC0, declarada no repositório | **Usar.** Base de toda a gente. Cerca de 2 MB, mais os ajustes escolhidos |
| **Poly Haven**, 522 modelos | CC0 | **Usar como base dos objetos.** Já é a fonte das texturas do jogo. Tem estoque, adaga, maça e martelo medievais, escudo, portão de castelo, cama e armário góticos, estátua gótica, busto de mármore, taças, castiçais, barris, baldes, ferramentas |
| **Medieval Interior Asset Pack**, de SOI | preço livre; o autor escreveu nos comentários que é "free to use for any purpose" | **Usar.** 38 peças de taverna, de 92 a 4.700 vértices. São 307 MB, quase tudo textura, que seria reduzida |
| **Coleção Medieval** do Sketchfab | 288 modelos: 233 pedem só crédito; 26 proíbem uso comercial; 21 não declaram licença ou são pagos ou editoriais; 8 têm outras condições | **Usar peça a peça**, só as que pedem crédito. Baixar exige entrar na sua conta |
| **Armor**, de ESobolev | CC Atribuição | **Boa opção.** 10.962 triângulos, já serve para o M1. Baixar exige entrar na sua conta |
| **BSP Colossal Gothic Cathedral**, de NeoKg | CC Atribuição-CompartilhaIgual | **Não usar.** 2,49 milhões de triângulos, e as texturas vêm de um pacote da Epic Games Store, cuja licença o autor não esclarece. Serve como referência de escala |
| **Gothic Stone Statues**, de antonbelyaev | nenhuma; o download é fechado e a venda é em outro site | **Não usar.** A estátua gótica do Poly Haven cobre o lugar |
| **Medieval Helmets**, de adamnsexyname | paga (a página marca 4900, provavelmente US$ 49) | **Não usar**, a menos que você compre |
| **Medieval weapons with weapon rack**, de PaulCarstens | paga (a página marca 2000, provavelmente US$ 20) | **Não usar**, a menos que você compre |
| **Coleção Fantasy**, de jakobzaborowski | 720 modelos: 312 pedem só crédito, 6 são CC0; o resto é fechado, pago ou proíbe uso comercial | **Usar peça a peça** (lista abaixo). Fora: o que deriva de outros jogos, como o pilar de Darksiders |
| **Coleção mdvl_props**, de ESobolev | 255 modelos: 125 pedem só crédito, 3 são CC0 | **A melhor das três** para interiores |
| **Coleção Material Medieval**, de javietxebarria | 134 modelos: 52 pedem só crédito | **Usar peça a peça**; repete parte da anterior |
| **Magic Viking Shield**, de sergeilihandristov | nenhuma licença na página; o arquivo é entregue por Telegram | **Não usar.** O escudo do Poly Haven cobre o lugar |

### Peças do Sketchfab que valem o download

Todas CC Atribuição e leves para o M1. A licença foi lida na listagem; a origem de cada peça ainda será conferida antes de entrar.

| Peça | Autor | Triângulos | Para quê |
|---|---|---|---|
| Medieval Arched Wooden Door | Kigha | 1.466 | porta da igreja |
| Medieval aged doors | reddification | 3.084 | portas de casa |
| Church bench | dwelfster | 408 | igreja |
| Wooden Bed | FlukierJupiter | 3.618 | cama pobre |
| Scales | FlukierJupiter | 2.068 | a feirante |
| Medieval Tools Set | thangzy | 2.530 | ofícios |
| Medieval Grindstone | thangzy | 2.542 | forja |
| Medieval Anvil | thangzy | 5.384 | forja |
| Medieval Bellow | thangzy | 7.206 | forja |
| Medieval Open Book 1 | lloydrostek | 514 | casas e igreja |
| Old / Ancient Scroll | Kigha | 1.280 | mapas e cartas |
| Stone Altar | TheoClarke | 3.132 | igreja e cripta |
| Norman Helmet | Johnpaul.boyle | 1.342 | guarda |
| Barbuta Helmet | Multipainkiller_Studio | 2.848 | cavaleiro |
| Armor | ESobolev | 10.962 | armadura pesada |

## 6. Ordem

1. Corpo e rosto do protagonista e de três moradores, com prévia.
2. Uma casa inteira, a da viúva: porta, planta e objetos, com prévia.
3. Armas na mão e ferramentas por ofício.
4. O resto do elenco, as outras casas e a taverna.
5. Igreja, catedral, dungeon e câmara antiga.

Cada etapa é medida no M1 antes da seguinte.

## 8. Etapa 1 pronta para aprovação (20/12/2026)

Prévias `16-protagonista-novo.jpg` e `17-moradores-novos.jpg`, fotografadas dentro do jogo.

- Uma base anatômica única, com 11 formas de idade, sexo e peso, alimenta protagonista, moradores e crianças.
- 12 expressões e 3 formas de boca para a fala; olhos que piscam e acompanham; mão que fecha no cabo.
- Versão leve do corpo além de 12 m e sem sombra além de 20 m.

Duas medições da mesma cena, em momentos diferentes (a primeira com a máquina mais ocupada):

| Cena, M1 | FPS médio | 1% mais lento |
|---|---|---|
| Praça, 11 h | 48 e 60 | 28 e 41 |
| Mercado, 11 h | 60 e 60 | 45 e 51 |
| Praça, noite de névoa | 46 e 54 | 28 e 35 |

Não medi os corpos antigos na mesma cena, então não há comparação de antes e depois.

Ainda falta: cabelo em mechas (a franja termina reta), anões com rosto próprio, ferramentas por ofício, rosto de perto em combate.

## 9. Casa da viúva e fogo: medição

20/12/2026, MacBook Air M1, 1600×956, 10 segundos por leitura, máquina descansada.

| Cena | FPS médio |
|---|---:|
| Praça, 21 h, sombra do fogo desligada | 59 a 60 |
| Praça, 21 h, sombra do fogo ligada | 56 |
| Praça, tempestade, 20 h | 56 |
| Praça, 11 h | 51 |
| Fora da casa, 20 h | 48 |
| Dentro da casa, 20 h | 47 a 57 |

O jogo para em 60, então o custo real da sombra pode ser maior que a diferença vista. Nos primeiros segundos de uma cena surgem quadros isolados de 200 a 400 ms, enquanto texturas e sombreadores carregam; em regime, nenhum acima de 70 ms em 60 segundos, em duas cenas. Abrir a porta da casa causava um de 167 ms e agora não causa.

Depois da medição a luz do acampamento e da tocha foi reduzida; isso muda intensidade, não custo. Falta medir uma sessão longa, com a máquina quente.

