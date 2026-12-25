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

## Publicação

Segue a mesma regra decidida para as águas em 20/12/2026: cada etapa testada vai para o GitHub (branch `v8/corpo-luz-territorio`), e o app do Mac instalado é atualizado em seguida. Isso substitui a frase da fase 10 do pedido, que pedia para esperar a ordem a cada vez.
