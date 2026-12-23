# Aurelia, a Imperial (antiga Sete Selos)

Nome novo por ordem de Felipe, 22/12/2026, repassada pela sessão principal. O prédio é a **Basílica de Aurelia**; os sete selos de bronze continuam dentro dela.
Pastas, branch e nome deste arquivo ainda usam o nome antigo.

**Situação: fase 1 aprovada por Felipe em 22/12/2026; fase 2 aprovada no mesmo dia, na segunda versão; fase 3 aprovada; fase 4 aprovada no mesmo dia. No jogo desde 22/12/2026: estado e pendências em `CONTINUAR.md`, fotos em `previas/aurelia-no-jogo/`.**
O código de estúdio está em `previas/sete-selos-roma/concept/` e o trecho jogável em `previas/sete-selos-roma/trecho/`.

A ideia numa frase: uma cidade que cresceu em torno de um contrato, em três degraus de poder. Quem chega sobe do
mercado aos escribas e dos escribas aos selos, com a cúpula à vista desde a estrada.

## Pranchas

| Arquivo em `previas/sete-selos-roma/` | O que mostra |
|---|---|
| `planta.jpg` | planta com cotas e níveis, sobre a cidade de hoje, a estrada e as curvas do terreno do jogo |
| `corte-forum.jpg` | corte do portão à abside e o fórum ampliado |
| `portao.jpg`, `forum.jpg`, `nave.jpg`, `atrio.jpg` | as quatro vistas pedidas |
| `via.jpg`, `ninfeu.jpg`, `abside.jpg`, `estrada.jpg`, `aerea.jpg` | vistas de apoio |

São imagens de three.js, com a cidade modelada inteira. As pessoas são os moradores de hoje, exportados do jogo com
cerca de 2,1 m. **A luz é de estúdio:** cada foto soma dezenas de quadros. Em tempo real, sombra e rebatida ficam mais simples.
Defeito conhecido das pranchas: nas empenas da via, o tijolo ainda mostra faixas inclinadas; é do material do concept e se resolve na fase 2.

## Níveis e medidas

Alturas sobre o chão de hoje (H0 = 80 m). O eixo `u` vai do portão para dentro; `v` cresce para a direita de quem chega.

| Lugar | Nível | Medida |
|---|---|---|
| Portão | 0,00 | no lugar de hoje; duas torres redondas de 7,8 m de diâmetro |
| Via triunfal | 0,00 a +2,40 | 9 m de largura, 57 m até o fórum, curva suave; 5 grupos de 4 degraus de 12 × 80 cm |
| Terraço 1, mercado | +2,40 | 44 × 62 m, pórtico e lojas dos dois lados |
| Escadaria E1 | | 20 m de largura, 2 lances de 7 degraus, patamar de 2 m |
| Terraço 2, escribas e cambistas | +4,80 | 30 × 76 m |
| Escadaria E2 | | 18 m de largura, 2 lances de 10 degraus, patamar de 2 m |
| Terraço 3, selos | +8,20 | 94 × 86 m, com basílica, átrio e as duas torres |
| Basílica | +8,71 | 11 vãos de 4,40 m; nave de 12,4 m entre eixos; 24,4 m com as laterais |
| Cúpula | topo a +47,6 | tambor de 12 janelas, lanternim e o selo maior em bronze |
| Átrio | +8,34 | 36 × 34 m |
| Torre do Sino e Torre do Cofre | | 31 m e 19 m |
| Aqueduto | canal a +12,4 | entra pela muralha norte e desce no ninfeu |
| Muralha | 9 m | contorno de 14 lados, 238 × 160 m |

A E2 não fica em frente à E1: o eixo desloca 13 m para a esquerda. A basílica aparece de lado e só fica de frente no terceiro terraço.

## O que sai, o que muda, o que fica

| Hoje | Na proposta |
|---|---|
| Praça plana com arcadas iguais dos dois lados | **sai**; viram os três terraços |
| Muralha retangular de 150 × 130 m | **sai**; contorno irregular que cresce para o fundo e para os lados |
| Casa dos Selos no meio da praça | **vira** a Basílica dos Sete Selos, 70 m mais ao fundo |
| Chafariz de sete bicas no centro | **vira** o ninfeu, encostado no arrimo do terraço 2 |
| Torre do Sino e Torre do Cofre | **mudam** para o terraço 3; o relógio só de horas continua |
| Três armazéns | **viram** as lojas do pórtico do mercado |
| Casa de câmbio | **muda** para o terraço 2 |
| Porta do porão | **muda** para a abside; o porão em si não muda |
| Portão, horário de fechar, estrada e banco dos devedores | **ficam** |
| Casas `ra-1, ra1, rc-1, rc1, rf-1, rf1, cambio, selos` | **ficam** com o mesmo nome interno, em endereço novo, para rotina e save continuarem valendo |

## Encaixe no terreno

- O terreno foi medido no jogo. No eixo da cidade ele é plano até uns 185 m além do portão e só depois sobe; por isso a cidade cresce para o fundo sem cortar morro.
- O portão não sai do lugar, então a estrada não precisa mudar.
- Precisa mudar o platô da própria cidade em `16e-selos.js`, que hoje tem uma altura só, e os raios presos ao tamanho antigo (`emSelos`, `selosLivre`, `selosVis`, `selosBate`, `cidadeNE`).
- **Terreno compartilhado:** o platô encosta no vale que a sessão da ilha também usa. As fases 2 e 3 não tocam nele; levar a cidade para o jogo exige combinar a ordem.

## Limite do motor que a planta respeita

O jogo guarda **uma altura de chão por ponto**. Ninguém pode andar por cima e por baixo do mesmo lugar. Por isso:

- aqueduto, arco do portão e pórticos são só para passar por baixo;
- o caminho de ronda existe e se vê, mas não é andável nesta proposta;
- o porão continua numa zona própria.

## Uma decisão de história

Hoje o chafariz é seco: "É contrato". A água só volta quando o jogador quebra o Sétimo Selo. O pedido traz um aqueduto que alimenta a fonte.

**Decidido por Felipe em 22/12/2026:** seis bicas correm e **a sétima é seca**. A inscrição diz "AQVA SEPTEM SIGILLORVM · SEX FLVVNT · SEPTIMA DEBET"
(a água dos sete selos: seis correm, a sétima deve). Quebrar o selo faz correr a sétima. O final continua valendo, mas é preciso
reescrever as falas que citam o chafariz seco. O mesmo sinal se repete na sétima estátua, sem cabeça, na cadeira coberta de pano e no selo liso.

## Custo

### Medido no concept, sem nenhum corte

Um quadro, sem o passe de sombra, com a cidade inteira na memória. **É peso demais para o jogo** e não é o que se propõe levar.

| Vista | Triângulos | Desenhos |
|---|---:|---:|
| Portão | 6,94 mi | 947 |
| Via | 6,89 mi | 812 |
| Fórum | 6,64 mi | 710 |
| Basílica por dentro | 6,03 mi | 258 |
| Átrio | 6,08 mi | 282 |

De 6,95 milhões no total, as telhas soltas somam 3,18 milhões (46%) e os 125 capitéis coríntios, 0,92 milhão (13%). São os dois primeiros cortes.

### Orçamento para o jogo: **estimativa, não medido**

Só a cidade, por vista, sem contar gente, terreno e passe de sombra.

| Vista | Triângulos (estimativa) | Desenhos (estimativa) |
|---|---:|---:|
| Portão | até 160 mil | até 80 |
| Via | até 260 mil | até 130 |
| Fórum em terraços | até 320 mil | até 160 |
| Basílica por dentro | até 220 mil | até 70 |
| Átrio | até 200 mil | até 90 |

Como chegar lá:

- telha solta só no beiral e perto da câmera; de longe, água de telhado com relevo;
- capitel em três versões, de 7,3 mil, 1,5 mil e 300 triângulos;
- peças iguais juntas por quarteirão, para o que está atrás da câmera não ser desenhado;
- de dentro da basílica, a cidade não é desenhada;
- casas de fundo em versão simples a partir de 60 m.

A última medição de Sete Selos no Mac deu **27 FPS**, já abaixo do alvo de 30. A fase 2 existe para medir um trecho antes de construir o resto.
Se a via não chegar a 30 com a janela visível e o jogo recém-aberto, o orçamento cai.

## Fase 2: o trecho em tempo real

`previas/sete-selos-roma/trecho/`: do meio da via ao arrimo do terceiro terraço, para andar com teclado e mouse. Tem pórtico,
mosaico, fonte, duas escadarias, casas e gente. A basílica e o resto da cidade ficam de fora, por isso o fundo aparece vazio.

### Segunda versão: materiais fotográficos e arquitetura

Felipe pediu mudança em materiais e arquitetura.

- **Materiais:** 12 fotografias do Poly Haven (CC0) no lugar das texturas geradas por código, com cor, relevo e brilho. A via é basalto
  poligonal; as paredes, tijolo fino; os telhados, telha de barro. Tijolo e reboco levam remendo de uma segunda alvenaria. O mármore, o granito e o
  pórfiro misturam a foto com veios gerados. Os mosaicos continuam desenhados, com grão de pedra fotografada.
- **Casas:** embasamento de pedra bruta, cunhais, cornijas, mísulas sob o beiral, janelas com frontão, loggias no último andar e insígnias de guilda.
- **Mercado:** pilastras entre as lojas, impostas, entablamento em faixas e piso nobre com frontões alternados.
- **Correções:** uma janela flutuava na ponta do mercado; o terreno acabava num paredão além da via.
- **Colisão:** via, duas escadarias, tanque, casa e mercado testados por caminhada automática.
- **Memória:** 393 MB de texturas, contra 263 MB na primeira versão. Precisa cair antes de somar o resto da cidade.
- **Triângulos:** até 678 mil por vista. **O FPS desta versão não foi medido**, conforme a ordem de trabalho nova.

### Medido na primeira versão (não vale para a segunda)

Mac M1 de 16 GB, 22/12/2026, janela visível, 1800 × 1125 pontos, processo novo; dois processos, pior valor de cada vista.
O app Claude estava aberto. "Custo" é o tempo real de um quadro, sem o teto de 60 da tela; a última coluna refaz a sombra em todo quadro.

| Vista | Triângulos | Desenhos | Custo | Custo com sombra |
|---|---:|---:|---:|---:|
| Via | 624 mil | 211 | 9,3 ms | 11,0 ms |
| Pórtico | 448 mil | 132 | 8,7 ms | 9,6 ms |
| Mosaico | 469 mil | 139 | 7,9 ms | 9,5 ms |
| Fonte | 300 mil | 81 | 6,0 ms | 9,1 ms |
| Escadaria | 387 mil | 115 | 8,0 ms | 9,4 ms |
| Do terraço 2 para a via | 543 mil | 191 | 9,0 ms | 9,7 ms |

- **60 FPS** na via e no terraço 2, com a sombra refeita a cada quadro.
- Memória: 263 MB de texturas e 46 MB de malha.
- Montagem ao abrir: cerca de 4 s.

**O que isso não prova:** o jogo soma céu, clima, bichos, falas e interface. Um quadro de 30 FPS tem 33 ms, e a cidade de hoje
já gasta uns 37. O FPS dentro do jogo só se sabe na fase 3. A via também passou da estimativa: 624 mil triângulos contra 260 mil.
A conta de cima inclui gente e morro, que a estimativa deixava de fora. Medido, o tempo ficou bom mesmo assim.

### Como ficou leve

- Cada material vira uma textura, assada na placa ao abrir; o concept calculava a pedra ponto a ponto em todo quadro.
- As peças são fundidas por material e quarteirão.
- A luz do céu é calculada uma vez, por vértice. Por isso o pórtico escurece para dentro sem custo por quadro.
- Capitéis e estátuas têm versões menores; a telha solta fica só nas duas fiadas do beiral.
- Os pisos têm no máximo 9 milhões de pontos por imagem.

## Fase 3: o fórum completo

Mesma página da fase 2, `previas/sete-selos-roma/trecho/index.html`, agora até o fundo da basílica (`?trecho` volta ao recorte antigo).
Fotos em `previas/sete-selos-roma/forum/`. As peças novas estão em `concept/escribas.js`.

- **Primeiro terraço, mercado:** o da fase 2, inteiro.
- **Segundo terraço, escribas:** dez bancas com toldo encostadas no arrimo, armários de rolos nos dois pórticos, a balança pública com um prato
  mais baixo que o outro e quatro tábuas de pedra com os devedores. A última não tem nomes.
- **Terceiro terraço, selos:** seis matrizes de bronze em pedestais de pórfiro ao redor dos sete discos do chão. A sétima é de mármore liso,
  fica afastada das outras e tem um pano cinza por cima.
- **Sombra desenhada:** um obelisco serve de ponteiro de relógio de sol, com as horas em bronze no chão. As linhas são desenho; não foram calculadas para o sol do jogo.
- **Frente da basílica:** pórtico, portas de bronze fechadas, torre do Sino, torre do Cofre, cúpula e muro do claustro.
- **Níveis de detalhe:** peça miúda some a uns 50 m, pequena a uns 95 m; capitéis e estátuas trocam por versão simples a 42 m (`trecho/dados/longe.bin`).
- **Colisão:** tirada da própria geometria, em células de 20 cm. Uma varredura a partir da via chegou aos 24 pontos previstos e a nenhum dos 8 que
  devem ficar fechados (nave, claustro, torres, tanque, pedestais). Oito caminhadas automáticas passaram.
- **Peso:** 368 MB de texturas e 143 MB de malha. No chão, até 926 mil triângulos e 501 desenhos por vista, no mercado olhando o fórum inteiro; do alto passa de
  1 milhão. **FPS não medido.** É mais pesado que a fase 2 e precisa cair antes de entrar no jogo.

Fica para a fase 4: o interior da basílica e do claustro, o chão entre as casas, vegetação, morros e as ruas de trás.

## Fase 4: a cidade inteira

Mesma página, `previas/sete-selos-roma/trecho/index.html`, agora da estrada ao muro do fundo. Fotos em `previas/sete-selos-roma/cidade/`.

- **Interiores:** a Basílica de Aurelia tem a porta do meio aberta, com nave, naves laterais, abside e os sete selos lá dentro. O claustro tem entrada pela praça.
- **Bairros:** muralha com torres e portão, quatro ruas, duas travessas, 74 casas, aqueduto, quatro bicas de rua e o pátio dos fundos com poço. Onze casas têm interior no jogo (ver "Interiores das casas"); as outras são só fachada.
- **Vegetação (`concept/verde.js`):** ciprestes na estrada, oliveiras, pinheiros-mansos, hera, capim, parreiras e vasos. A folha é desenhada por código, sem modelo baixado, e balança ao vento.
- **Morros:** pasto, manchas de mata e rocha nas encostas íngremes. O relevo é o de antes; o terreno compartilhado não mudou.
- **Luz:** fim de tarde fixo. O sol entra pelas janelas e pela porta da basílica; a vista se ajusta ao entrar na nave e nas ruas sombreadas.
- **Interiores e detalhes pequenos** só são desenhados de perto.
- **Colisão:** varredura a partir da estrada chegou aos 28 pontos previstos. Torres, fontes e o lado de fora do muro continuam fechados; nenhuma das 74 casas é atravessável. Cinco caminhadas automáticas passaram.
- **Peso:** 374 MB de texturas e 300 MB de malha. De 0,5 a 1,6 milhão de triângulos por vista no chão e até 766 desenhos; do alto, 1,9 milhão e 821. **FPS não medido.** Está pesado para o jogo.

### O que falta para o jogo

- Ligar a luz por vértice ao sol, ao clima e à noite do jogo; aqui a hora é fixa.
- Trocar as chamas simples pelo fogo do jogo.
- Baixar a memória de textura antes de somar o resto da cidade.
- Fazer versão simples das casas de fundo.

### Para andar

Servir a raiz do repositório e abrir `previas/sete-selos-roma/trecho/index.html`. W A S D anda, Shift corre.

## Interiores das casas

Onze casas de Aurelia abrem: as dez dos moradores e a Taverna dos Fiados. Estão **na branch `cidades/aurelia-interiores`, fora da `main`**. Fotos em `previas/aurelia-interiores/`.

| Casa | O que conta quem mora ali |
| --- | --- |
| Eufêmia | escritório de balança: mesa comprida, sete mãos de pau na parede, braseiro, cama de dossel |
| Vasco | casa de soldado, capas e escudo na parede, a cama que ninguém desfaz |
| Bartolomeu | relógio sem ponteiro de minutos, sinos, ferramentas |
| Honório | pedra bruta, cinco trancas, painel de fechaduras |
| Genoveva | câmbio: armário de gavetas, balança de prata, pilhas de catorze, tabela de juros |
| Rufino | tear, panos tingidos, novelos |
| Clarisse | forno de vidro aceso, vidros contra a janela |
| Anselmo | nichos de rolos do chão ao teto, tabelas |
| Tobias | casa penhorada: quase vazia de propósito, com a marca dos móveis no chão |
| Íris | sete escaninhos de bilhetes, desenhos de criança na parede |
| Taverna | mesas, balcão, lareira, a parede das dívidas; abre às dez |

- **Onde está:** `src/v8/88l2-aurelia-lares.js` é a oficina (paredes, móveis, luz, moradores) e `src/v8/88l3-aurelia-moradas.js` são as casas. Zona `laresaurelia`, embaixo da cidade; cada casa se monta na primeira visita, em 0,2 a 2,6 s.
- **Luz:** a sombra é calculada na montagem, por fogo, vela e janela; o sol da janela acompanha a hora. À noite sobram o fogo e as velas.
- **Moradores:** trabalham, sentam e dormem em casa conforme a hora; Rufino, Clarisse e Anselmo vão à taverna.
- **Texturas:** as mesmas da cidade, já registradas em `CREDITOS.md`. Nada novo foi baixado.
- **Para acrescentar objeto:** bloco "O que se usa todo dia", no fim de `88l3`: `mais('casa', c => { … })`.
- **Conferido em 23/12, no jogo:** nas onze casas, entrar pela porta da rua, andar por todo o chão livre, chegar a tudo que se usa e sair na mesma porta, sem erro de JS. Dormir, trabalhar e ir à taverna conferidos entre 19 h e 23 h. Salvar dentro da casa da Íris, Continuar e sair funciona. Entrar nas onze casas e salvar foram repetidos com a `main` das 17h45; a caminhada completa e a visita da noite são de antes dela. Com as costas na parede, a câmera fica do lado de dentro; em alguns cantos ela ainda pode encostar num móvel alto ao girar de repente.
- **Defeito do jogo achado e corrigido (`89zd-leve.js`):** com o jogador e a câmera parados, o quadro saía com a rotação da câmera antiga. Dentro das casas a vista virava para a parede. Causa: a economia de "matriz só de quem mudou" não percebia o `lookAt`. Medido ligado e desligado na mesma sessão: 38,6 e 39,0 ms, sem custo.
- **Medido no M1, 1920×1080, 11 h, média de 2 s:** Clarisse 22 a 24 ms, taverna 26 a 28 ms, rua ao lado 18 a 22 ms (meta 33). Outra medida, em 2880×1800 e com outros programas pesando no Mac, deu 31 a 82 ms nas casas e 78 a 101 ms na rua: serve só para comparar uma com a outra. Depois de trazer a `main` das 17h45, com o Mac carregado, a versão de antes e a nova empataram: 38 e 36 ms na rua, 36 e 38 ms na taverna. Falta repetir com o Mac livre. As outras nove casas não foram medidas com o Mac livre.

## Modelos baixados

Nove modelos do Sketchfab, CC BY 4.0 ou CC0. Nomes, autores e tamanhos em `REFERENCIAS-EDIFICIOS.md`. Todo o resto foi modelado por código.

## Fases

1. Concept e planta: **aprovada em 22/12/2026**.
2. Um trecho da via triunfal em teste separado, com FPS medido: **segunda versão aprovada em 22/12/2026**.
3. Fórum e escadarias: **aprovada em 22/12/2026**.
4. Cidade: arquitetura, vegetação, água e luz do lugar: **aprovada em 22/12/2026**.
5. Gente, rotinas, medição de FPS e auditoria: **em andamento, com a cidade no jogo desde 22/12/2026**. O que falta está em `FASES.md`.

Cada fase só começa com a anterior aprovada.

**Ordem de trabalho (22/12/2026, repassada pela sessão principal):** modelagem, texturas e ambiente primeiro. Nas fases 3 e 4 entram
materiais fotográficos, níveis de detalhe e teste de colisão; não se mede FPS nem se declara desempenho.

## Refazer as pranchas

Servir a raiz do repositório e abrir `previas/sete-selos-roma/concept/index.html`. No console, `await foto('forum', 40)` desenha a vista na página;
o envio para `/salva` depende de um servidor local que aceite POST. Os desenhos saem de `(await import('./desenhos.js')).default()`.
As fotos pesam na placa de vídeo: uma vista por carga da página.
