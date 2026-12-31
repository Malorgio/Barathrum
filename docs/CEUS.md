# Céus: nuvens, nublado, noite estrelada e constelações

Pedido recebido em 20/12/2026, ainda não começado. Este arquivo resume o pedido e serve de roteiro; a lista marcável está em `PENDENCIAS.md`, seção Céus.

## O que se quer

O céu como sistema vivo: relógio, mapa, presságio e teto da prisão. Ele muda com a hora, o clima, a estação, o bioma e o estado do pacto. Inclui nuvem com volume e sombra, nublado e tempestade, entardecer, noite com Via Láctea e constelações próprias, e um céu estranho, no espírito de Shivering Isles, em noites de pacto. Tudo a 30 FPS sustentados no MacBook Air M1.

Critério final: o jogador sai da taverna, olha para cima e sabe a hora, a estação, o tempo que vem e a direção de casa, só pelo céu. Numa noite de pacto, a constelação errada olha de volta.

## Regras do pedido

- Transição contínua: a nuvem nasce, engorda, escurece, chove e abre; as estrelas aparecem uma a uma. Céu que troca de foto é defeito alto.
- Nuvem em camadas (baixa, média, alta e de tempestade), cada uma com velocidade, cor e sombra próprias. A sombra anda sobre vila, campo, lago e montanha.
- Constelações do Barathrum, desenhadas, nomeadas e contadas por moradores: o Sino Partido, o Dragão da Montanha, o Afogado, a Conta, o Lampião e o Rosto, para começar. Cada uma nasce, culmina e se põe na sua estação, e serve para se orientar, sem GPS.
- Lua com fase, halo e eclipse como evento do mundo, com reação de gente, sino e criatura. Estrela cadente rara e com significado.
- O arco solar do HUD usa o sol e a lua do mundo, sem número e sem mira.
- Trovão com atraso honesto depois do clarão. Som do céu gravado e licenciado, com crédito em `CREDITOS.md`.
- O céu pode ser a exceção de cor do jogo quando a cor significa algo (entardecer, aurora contida, noite de pacto). Carmesim só como assinatura.
- Prévia em tamanho real de tela de cada hora, clima, estação e bioma antes de implementar.
- Proibido: céu como foto de fundo, gradiente azul genérico, estrela sorteada sem constelação, nuvem de algodão repetida e sem sombra, Via Láctea como faixa branca pintada, lua sem fase, noite que é o dia com filtro escuro, saturação infantil ou cinza triste o jogo inteiro, som de vento e trovão procedural fingindo ser gravado.
- Referências: Demon's Souls vence os conflitos; Morrowind e Shivering Isles para o céu exótico e vivo; The Witcher 3 para lugar que trabalha sob esse céu. Nada copiado de nenhum deles.

## O que já existe (antes da auditoria)

- **Ciclo do dia** com sol, lua (malha e halo) e estrelas em pontos (`game-source.html`), além da luz e da névoa por hora (`src/v8/10-luz.js`, `src/v8/12-ar.js`).
- **Arco solar e bússola** no HUD (`src/v8/82-tela.js`), com o aviso de clima ("céu limpo estrelado, inverno").
- **Clima** com chuva, tempestade e névoa, que já muda luz e rotina.
- **Ainda não existem**: nuvem com volume ou sombra, Via Láctea, constelações, fase da lua visível, estrela cadente, eclipse, céu por bioma e céu de pacto.

A auditoria da fase 1 vai conferir e medir cada item acima.

## Fases

1. Auditoria do céu atual por hora, clima, estação e bioma.
2. Ciclo do dia e luz casados com o arco solar, o lampião e a névoa.
3. Nuvem com corpo: camada, volume, borda, sombra que anda e tempestade.
4. Nublado, chuva e trovão, com som real e atraso honesto.
5. Noite estrelada: Via Láctea, poeira estelar, lua com fase e estrela cadente.
6. Constelações do Barathrum, nomeadas, com história e navegação.
7. Céu estranho de pacto, contido e errado.
8. Céu por bioma e cidade, com assinatura própria.
9. Som do céu gravado, por clima, hora e lugar.
10. Auditorias, ciclo completo e desempenho no M1.

## Fase 1: auditoria (21/12/2026)

Folha de contato: `previas/92-auditoria-ceu.jpg`, com 12 vistas da praça da vila: amanhecer e entardecer para os dois lados, meio-dia, 21h, madrugada limpa, chuva, tempestade, névoa, neve e noite de chuva.

**O que existe na cena:** um domo com shader (624 triângulos), estrelas e uma faixa difusa em duas nuvens de pontos (1.667 pontos), sol e lua em discos chapados, dois halos e as duas camadas de nuvem do `89v-ceu` dentro do shader do céu, com a cobertura vinda de `V8.cover`. Ao todo, uns 2,3 mil triângulos e 7 desenhos. O FPS não foi medido, pelo mesmo motivo das águas.

**Por hora**

- **Amanhecer e entardecer:** céu rosado e enevoado, com a serra recortada. É o melhor momento do céu hoje.
- **Meio-dia:** azul pálido com uma nuvem só, borrada. Lê como "nuvem de algodão", que o pedido proíbe.
- **21h:** lua grande, sempre cheia, sem fase visível.
- **Madrugada limpa:** estrelas espalhadas por igual, sem constelação.

**Por clima**

- Chuva, tempestade, névoa e neve saem quase iguais ao meio-dia: o mesmo cinza liso. Não há nuvem de tempestade, a tempestade não escurece mais que a chuva, e a troca de clima é só de cor. É o defeito mais alto do céu.
- A cobertura medida é 0,74 na chuva, 1 na tempestade e 0,49 na névoa.

**Corrigido nesta fase:** o disco da lua atravessava a nuvem de chuva. Ele só perdia 78% da opacidade com o céu fechado. Agora some entre as coberturas 0,40 e 0,76, e fica só o clarão do halo (`89v-ceu`). Medido: na chuva o disco some, na tempestade some, na névoa fica a 62% e com céu limpo fica inteiro.

**Fora do céu, visto nas fotos:** uma casa antiga de tijolo na praça fica vermelho-saturado com o filtro de cor de dia. É assunto da paleta, não do céu.

## Fase 3: nuvem com corpo (22/12/2026)

Módulo `src/v8/89x-nuvens.js`. Prévias: `previas/93-ceu-nuvens-por-clima.jpg` e `previas/94-ceu-sombra-de-nuvem.jpg`.

O céu agora sai dos números contínuos do tempo (`weather.cur`: escuridão, chuva, neve, tempestade, névoa, vento e céu limpo), e não do nome do clima. Quando o tempo muda devagar, a nuvem muda junto, sem trocar de foto.

- **Quatro camadas, cada uma com sua velocidade:** cirro alto em riscos, que pega a cor da hora com o sol baixo; escama média, com um lado claro em cada célula; cúmulo baixo, com o lado do sol aceso e a base escura; e o lençol que fecha o céu, ondulando devagar.
- **Chuva:** escurece o lençol e traz pedaços baixos e escuros correndo por baixo dele.
- **Tempestade:** ergue massas pesadas e deixa uma fresta clara rasgada no horizonte.
- **Neve e névoa:** a neve clareia o lençol; a névoa o empalidece.
- **Ar grosso:** com o céu fechado, a névoa do tempo fica perto do horizonte e, no alto, manda a nuvem.
- **Relâmpago:** o clarão que o jogo já dispara acende a nuvem por dentro, mais forte do lado em que cai.
- **Sombra de nuvem:** anda no chão com o vento, só quando o sol aparece entre os cúmulos. É injetada na luz direcional de todo material com névoa, e escurece até uns 25% sob a nuvem em calmaria.

**Resultado nas fotos (meio-dia na praça, olhando a 30 graus):** calmaria azul com cúmulos; vento com riscos; chuva cinza-médio; tempestade em ardósia escura com massas; névoa lavada; neve cinza-claro. Os seis climas se distinguem, o que resolve o defeito mais alto da auditoria.

**Custo:** o shader do céu lê umas 15 amostras de ruído por pixel do céu (antes eram 8), e cada material com névoa ganha duas leituras de ruído na luz do sol. Não há malha nova nem desenho novo. O FPS não foi medido.

**Testado no app copiado:** os seis climas fotografados; sombra com e sem, na mesma vista; console sem erros.

**Ainda falta:**
- volume de verdade (a nuvem continua pintada no domo);
- a sombra seguir exatamente a nuvem que se vê no céu (hoje usa o mesmo vento, mas não a mesma forma);
- a chuva com mais textura;
- estação e bioma.

## Fases 5 e 6: noite estrelada e constelações (25/12/2026)

Aprovada por Felipe em 25/12, depois de duas voltas de prévia (`previas/noite-estrelada/LEIA.md`: a regra tirada das referências e o que foi descartado). Código: `src/v8/89zj-ceu-noite.js` (o céu) e `src/v8/89zk-noite.js` (a ligação com o jogo).

- Céu, névoa e luz do chão seguem o mesmo azul-ardósia; a cor viva fica para o fogo.
- 26 mil estrelas que giram em volta do polo, Via Láctea de grão de estrela, nuvens da noite na frente das estrelas e da lua.
- Lua com fase num ciclo de doze dias; a luz do chão acompanha.
- As seis constelações nascem e se põem na sua estação, e o rumo que o jogo informa é o que está no céu.
- Estrela cadente rara, a cada 5 a 15 minutos de noite limpa.

**Testado no app copiado (25/12):** luar, noite de lua fina, meio-dia, crepúsculo, chuva, praça de Aldermere, cripta, save e volta, sem erros. O céu não salta à meia-noite. Fluidez na lagoa, 1440x900, medidas alternadas: 51,8 quadros por segundo com o céu novo e 50,8 com o antigo. Criar o céu custa 0,17 s na abertura com o Mac livre (0,5 s com ele ocupado).

**Ainda falta:** eclipse; serras velhas de Aldermere, chapadas e meio transparentes (já eram assim); significado da estrela cadente na história; morador que aponta a constelação; relva menos verde longe da lua; nuvem baixa que às vezes parece mancha.

## Fase 2: ciclo de dia e noite de 90 minutos (31/12/2026)

Pedido de Felipe em 31/12. Código: `src/v8/05b-ciclo-dia-noite.js` (o relógio, a curva do sol, a tabela das oito fases e os eventos) e `src/v8/89x2-ceu-domo.js` (o começo do shader do céu e a régua de teste). Fotos de cada fase, antes e depois: `previas/ciclo-90-minutos/`.

**O dia inteiro passa em 90 minutos reais** (antes, 12). A hora do jogo (`dayCycle.hour`) continua sendo o relógio de tudo: rotina dos moradores, sino, save, constelações e lua seguem lendo a hora. O que muda é a velocidade dela em cada fase:

| Fase | Duração | Hora do jogo | Sol |
|---|---:|---|---|
| Dia pleno | 40 min | 7h12 a 17h00 | 15° → 75° → 15° |
| Hora dourada | 9 min | 17h00 a 18h00 | 15° → 4° |
| Poente | 5 min | 18h00 a 18h36 | 4° → -2° |
| Hora azul | 6 min | 18h36 a 19h30 | -2° → -12°; janelas e lampiões acendem |
| Noite plena | 15 min | 19h30 a 4h54 | lua (luz) de 15° a 55° |
| Hora azul da manhã | 5 min | 4h54 a 5h42 | -12° → -2°; luzes apagam aos poucos |
| Nascer do sol | 4 min | 5h42 a 6h24 | -2° → 4° |
| Hora dourada da manhã | 6 min | 6h24 a 7h12 | 4° → 15° |

**O sol** sai de uma curva cúbica monótona sobre os quadros-chave (não do seno da hora): anda uns 4° por minuto no meio da manhã e 1,1 a 1,4° por minuto perto do horizonte, sem parar e sem dente na troca de fase. Nasce a leste, passa pelo sul e se põe a oeste.

**A luz em três camadas**, da tabela das oito fases (cores em sRGB, as mesmas que o jogo escreve):

| Começa em | Fase | Sol/lua | Força | Hemisfério céu | Chão | Zênite | Meio | Horizonte | Halo do sol | Exposição | Névoa |
|---|---|---|---:|---|---|---|---|---|---|---:|---:|
| 0 s | dia, 15° | #ffd2a0 | 2,85 | #aab8c4 | #4e3f2e | #3e5c7a | #8e9ca6 | #cab494 | #4a3420 | 1,03 | 0,0066 |
| 1200 s | meio-dia, 75° | #fff0d6 | 3,90 | #bccad2 | #64543e | #55758f | #a0aeb4 | #bdbfb6 | #2c2a26 | 0,96 | 0,0044 |
| 2400 s | fim do dia, 15° | #ffcf98 | 3,05 | #aab2b8 | #56432e | #44607c | #939a9e | #ccae88 | #5a3a1e | 1,04 | 0,0054 |
| 2940 s | fim da hora dourada, 4° | #ffa458 | 2,45 | #9c9aa0 | #4a3624 | #304a66 | #857c78 | #d69458 | #a0561e | 1,16 | 0,0064 |
| 3240 s | fim do poente, -2° | #d8683a | 1,15 | #7a7890 | #3a2a22 | #1e2a46 | #5a4854 | #a45436 | #c04a24 | 1,46 | 0,0074 |
| 3600 s | fim da hora azul, -12° | #8ba4cc | 1,50 | #5e7298 | #262226 | #081026 | #1a2442 | #483648 | #3a1a2c | 1,50 | 0,0074 |
| 4050 s | meia-noite | #8fabd6 | 1,90 | #5f7699 | #262226 | #04070f | #0c1626 | #1d2a3c | — | 1,48 | 0,0064 |
| 4500 s | fim da noite, -12° | #92add4 | 1,80 | #63789a | #282326 | #060b16 | #122036 | #2b3646 | #0c0a12 | 1,46 | 0,0072 |
| 4800 s | fim da hora azul da manhã, -2° | #ff9a78 | 1,00 | #7c86a0 | #2c231e | #1b2c48 | #5a6078 | #ae8a8e | #6a3a40 | 1,20 | 0,0090 |
| 5040 s | fim do nascer, 4° | #ffb48c | 2,00 | #98a4b8 | #3e3226 | #2c4a6a | #7c8a9a | #d4a088 | #7a4430 | 1,08 | 0,0084 |

A noite é a aprovada em 25/12 (mesmos valores da tabela antiga às 19h36, 0h e 4h36); o 89zk continua puxando céu, névoa e luz para o azul-ardósia por cima, e a lua continua sendo a do 89zj, com fase. Clima (10-luz), bioma (12-ar) e nuvens (89x) continuam por cima da tabela, como antes.

- **Sol e lua sem estalo:** o sol apaga na hora azul e a lua acende depois; a direção troca a -4,5°, onde as duas forças são zero.
- **Sombra:** a luz do sol nunca desce abaixo de 8°, mesmo com o disco a -2°. A da lua fica entre 15° e 55°.
- **Céu (89x2):** gradiente de três pontos (horizonte, meio, zênite), Rayleigh barato (mais claro do lado do sol), Mie barato (halo para a frente do sol) e uma faixa no horizonte na cor da fase, que segue o sol mesmo abaixo da linha do horizonte. É ela que faz o pico do poente e o resto magenta da hora azul; o jogo continua sem bloom (COR.md). O disco do sol passou para o shader, com borda macia, e as nuvens passam na frente dele; o disco chapado antigo sumiu.
- **Luzes:** janelas da vila e lampiões do 89-vila acendem no começo da hora azul (meio aceso aos 2 minutos dela) e apagam ao longo da hora azul da manhã. As luzes de Aldermere seguem a escuridão da hora (89zh3), que cai na mesma faixa; o arquivo não foi mexido.
- **Névoa:** a densidade da tabela sobe no poente e na hora azul e é mais densa no nascer; a névoa baixa da manhã nos vales continua a do 12-ar (4h36 a 9h36), que agora cai na hora azul da manhã, no nascer e no começo do dia.

**Testar:** F8 abre a régua do tempo (arrastar para qualquer ponto do ciclo; botões parado, 1×, 60× = ciclo em 90 s, 300×, 1200×). No console (crase): `ciclo 60`, `ciclo t 0.57`, `ciclo fase poente`. No endereço: `?ciclo=60&cicloT=0.57`. `?ciclo=antes` volta ao relógio de 12 minutos e à tabela por hora, para comparar.

**Para o código:** `V8.ciclo` é o `DayNightCycleManager`: `setTimeNormalized(0..1)`, `setTimeScale(k)`, `setPhase(id)`, `onPhaseChange(fn)`, `onArtificialLightsToggle(fn)`, `luzes` (0 a 1). Nada aloca memória por quadro.

**Efeito no jogo (revisado em 31/12).** O dia ficou 7,5 vezes mais longo. O que conta segundos não mudou: fome, sede, cansaço, frio do corpo, sangramento e a troca de clima (4 a 8 minutos reais). O que contava dias foi separado em dois relógios:

- **Esperas, no ritmo de antes** (`V8.agoraR()` e `V8.diaR()`, em 05b: um dia a cada 12 minutos reais; dormir e esperar somam as horas puladas, a régua de teste não). Continuam com a mesma duração real de antes:

| O quê | Arquivo | Antes, em tempo real | Sem o ritmo seria |
|---|---|---|---|
| Inimigo morto volta (4 a 8 dias) | 62-ecologia | 48 a 96 min | 6 a 12 h |
| Bicho repovoa (cervo 3, lobo 5, urso 12 dias), fome da matilha, carcaça fresca/passada/podre | 62-ecologia | 36 min a 2,4 h | 4,5 a 18 h |
| Território limpo fica vazio, bando muda de lugar a cada 4 dias, cavaleiro errante se cura | 89zyb | dias × 12 min | dias × 90 min |
| Ferreiro troca o estoque (2 dias), mascate vem a cada 3 e fica 1, mercado oscila por dia, lojas repõem por dia, escudos por semana, estoque das praças | game-source, 74-mercado, 89lh, 89h, 89zzm | 24 min a 84 min | 3 a 10,5 h |
| Doença dura N dias (a infecção tira vida por segundo) | game-source | N × 12 min | N × 90 min |
| Osso quebrado (8 dias), toxina (cai 15 por dia), curativo, isca, vela, pálida, incenso | 89ln, 89f, 89ld, 89le, 89h, 89zzm, 89zz5 | 96 min o osso | 12 h o osso |
| Comida que estraga, brasa da caixa (1 dia), lenha molhada (12 h), fogueira que queima, frio que conta horas, galho e erva que rebrotam | 72-inventario, 89lm, 86-fogo, 89ll, 89zzm, 89c | dias × 12 min | dias × 90 min |

- **Calendário, em dias de 90 minutos.** Felipe escolheu encurtar (31/12): cada estação dura 1 dia (antes 6), o mês das constelações 1 dia e o ano do céu 12 (antes 72), a lua dá a volta em 4 dias (antes 12: agora cada noite mostra outra fase), e a caravana e o barco do mar saem todo dia, um dia de cada lado (antes descansavam um dia em três). O barco do rio já saía todo dia. Ficam como estavam: conversa e favor "uma vez por dia", pagamento do dia, luto, boato, prisão e ritual, Tormento (a cada 3 e 9 noites) e fantasmas que voltam "na outra noite". Com `?ciclo=antes` tudo volta aos números antigos.
- **Carmesim e Dragão Negro** (ainda não estão no jogo, só no projeto): quando entrarem, depois de fugir voltam em meio dia do ritmo antigo (6 a 7 minutos reais, como antes), não em meio dia de 90 minutos. Entrou depois do merge do PR #33.

**Ainda falta:** medir o FPS no M1 (a conta nova é pequena: umas 25 operações por pixel do céu e nenhuma malha ou passo novo); conferir no Mac o Dragão Negro e Aldermere à noite e na hora azul.

## Fase 3: sol e lua dentro do céu (31/12/2026)

Pedido de Felipe em 31/12: "O sol e a lua parecem artificiais e não contribuem para a paisagem imersiva". Código: `src/v8/89zk2-sol-e-lua.js`, mais uma correção em `luaDe` (`89zj-ceu-noite.js`). Fotos no mesmo ponto e na mesma hora: `previas/sol-e-lua/`.

**O que estava errado**

- O sol era um círculo de 4° de borda dura, branco e igual a qualquer hora, sem clarão em volta.
- A lua era desenhada por cima das nuvens do domo. Atrás da nuvem da noite ela ficava marrom.
- O domo e o céu da noite seguiam o personagem, presos à altura zero, e não a câmera. No alto da serra o sol e a lua desciam no céu (a 580 m de altura, a lua aparecia 22° abaixo do lugar), e a luz do chão vinha de outro ponto.
- Ao pôr do sol a lua já aparecia no leste e sumia de repente às 18h24, para nascer de novo.

**O que mudou**

- **Sol alto:** miolo que estoura e clarão que cai com a distância, sem borda.
- **Sol baixo:** disco maior, um pouco achatado, mais quente embaixo (a luz atravessa mais ar) e faixas finas de bruma na frente.
- **Nuvens:** o que passa na frente filtra o disco e o clarão, e a borda fina acende.
- **Lua:** a parte acesa brilha, a nuvem passa na frente, e o clarão no céu segue a fase. Baixa, ela fica cor de mel e um pouco maior. Com o céu ainda claro, soma com ele e fica pálida.
- **Altura:** o céu acompanha a câmera, e o sol e a lua ficam no rumo da luz que bate no chão.

**O que não mudou:** a tabela das oito fases, a força da luz no chão, a névoa e a exposição. Continua sem bloom (COR.md). O céu perto do sol baixo ganha um pouco mais de âmbar (`V8.astros.solT`, força 0,40). A versão mais forte, `(.55,.30,.12,1)`, muda o poente aprovado e está desligada.

**Custo:** nenhuma malha, textura ou passo novo. As contas do sol só rodam a até 37° dele e as da lua a até 45° dela. Na nuvem, o céu sozinho a 1280×720 deu o mesmo tempo antes e depois, dentro da variação da medida (uns 15%). O FPS no M1 não foi medido.

**Placa de vídeo:** a lua e a Via Láctea são assadas uma vez na placa e voltavam vazias (lua preta) quando ela reiniciava. O 89zk agora assa de novo.

**Comparar:** `?astros=antes` no endereço volta ao sol e à lua de antes. F8 abre a régua do tempo.

## Publicação

Segue a mesma regra decidida para as águas em 20/12/2026: cada etapa testada vai para o GitHub (branch `v8/corpo-luz-territorio`), e o app do Mac instalado é atualizado em seguida. Isso substitui a frase da fase 10 do pedido, que pedia para esperar a ordem a cada vez.
