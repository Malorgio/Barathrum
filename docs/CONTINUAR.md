# Continuar daqui

Atualizado em 27/12/2026, começo da tarde. Leia este arquivo primeiro. **Todas as fases que faltam, frente por frente, estão em [FASES.md](FASES.md).** O detalhe miúdo está em [PENDENCIAS.md](PENDENCIAS.md).

## Passagem para a outra conta (26/12, 22h50): comece por aqui

**A frente de agora é a ilha: Aldermere nova e o que a liga às outras cidades.** O pedido inteiro de Felipe está no repositório particular, em `PEDIDO-26-12-ALDERMERE-E-CIDADES-NOVAS.md`. Nele, Felipe manda trabalhar sem pedir aprovação a cada etapa, com o GitHub sempre em dia e o app atualizado no fim da sessão.

### O que mudou

- **Aldermere é outra cidade.** Rio no meio, ilha com St. Cuthbert, seis pontes, cais, porto, muralha e 431 casas, em 629 × 386 m. É a que abre no jogo normal. Para comparar: `?aldermere=torres` (a de antes) e `?aldermere=antiga` (a vila velha). Planta, arquivos e provas: [LEIA](../previas/aldermere-rio-e-ilha/LEIA.md).
- **Coordenada velha de Aldermere não vale mais.** `V8.muda(x,z)` leva um ponto da cidade antiga ao lugar novo; a forja, por exemplo, se acha por `forjaEm()`. Colisão, água e muro: `V8.planta` (`sdMuro` > 0 é dentro, `sdAgua` > 0 é terra, `naVia` > 0 é rua).
- **Fogueira azul de Aldermere** na Praça da Fonte (-151, -40). As outras fogueiras do mapa acompanham as do chão.
- **Piso limpo (27/12).** A ponte velha do Rio Frio e a passarela da lagoa antiga tinham sumido da vista, mas o piso delas seguia no ar, no Cais do Sul, na Rua dos Copistas e na ilha. Saíram (`89sx-ruinas.js`, só com a cidade nova). Provado com a regra de queda de `2bde17f6`: ruas, pontes, cais e as cinco estradas, sem queda falsa. O app instalado já tem esta correção.
- **Save antigo** feito na Aldermere de antes acorda na rua mais próxima do mesmo lugar.
- **Bichos** (`62-ecologia.js`): as tocas saíram para fora dos muros.
- **Desenho:** as casas são escolhidas com a câmera final, e o que não se vê sai da placa e da sombra (`poda`, em `89zh3-aldermere-cidade.js`). `V8.cidadeRio.semPoda=1` desliga, para comparar.
- **Progressão** (níveis, nove classes, mochila, fogueiras azuis): já estava na `main` e está junta com a cidade.

### Continue nesta ordem

1. **Feito, só para saber:** bichos fora dos muros, provado em 26/12, 22h41, de dia e de noite. A lista é `V8.bandosFora`; `V8.tocas` é outra coisa, as tocas dos mortos (`88yq`), e trocar esse nome impede o jogo de abrir.
2. **Feito, só para saber:** o app instalado está na versão `b8fe76c0` desde 27/12, 21h46, por ordem de Felipe: arquivos iguais aos da `main`, assinatura certa e saves intactos. Traz os dois desertos, o Frio, os itens de status e os 291 ícones, além de Teropolitata, Elysum e a Mata sem Fundo; Morviel vai junto, desligada. Cópias dos saves e do app de antes da cidade nova estão neste Mac, nas pastas `copia-app-*`, ao lado das cópias do projeto. Atualizar de novo só por ordem de Felipe e com o Barathrum fechado.
3. **Por último, por ordem de Felipe (27/12: "vamos concluir os itens, depois os testes"):** FPS com o Mac na tomada, com o Barathrum dele fechado, na rua, na ilha, na Praça da Feira e em Salmoura, contra `?aldermere=torres`, na mesma hora. Roteiro pronto: `ferramentas/foto/fps/aldermere-tomada.json`. Medir também Hrafnvik e uma estrada com o calçamento novo. A última medida válida tem picos de 35 ms na rua e 36 na praça, para um teto de 33.
4. **Estradas (27/12):** cada uma das dez entre cidades tem foto de pedra, largura e desgaste próprios (`89zzh-calcadas.js`, tabela `FEITIO`). Onze pousos com telhado, camas e fogueira nas cinco que não tinham parada (`89zzi-pousos.js`). A primeira versão, com pedras em volume, foi reprovada nas fotos.
5. **Canal do Sal (27/12):** liga o lago de Salmoura ao mar por 200 m de terra baixa; os dois têm a mesma altura (`16zh-canal-do-sal.js` é o corte, `89zzj-canal.js` a obra). Tem cais, caminho de sirga, ponte de um arco e comporta de maré. O barco de Hrafnvik agora vai a Salmoura por ele. O traçado passa a 70 m da Capela do Barco Virado.
6. **Três cidades novas.** Teropolitata (3800, -900) e Elysum (-2160, 3090) têm planta cotada em [`previas/cidades-novas/`](../previas/cidades-novas/LEIA.md); Teropolitata está em construção (`16zi`, `16zj`, `89zzk`): terreno ondulado, 132 casas, lugares de todos, roçados, pinheiros e colisão da região inteira feitos em 27/12 ([o que existe e o que falta](../previas/teropolitata/LEIA.md)). **Elysum** está erguida (`16zk`, `16zl`, `89zzl`): vila murada, praça, igreja, castelo, liça e moinhos ([o que existe e o que falta](../previas/elysum/LEIA.md)). As duas usam o mesmo ofício (`16zh2`, `89zzj9`), estão na `main` desde 27/12 e foram vistas no jogo sem erro (portas passam, muros barram). Muralhas de Elysum refeitas em 27/12 a pedido de Felipe (alvenaria sem repetição, pedra na cor do chão) e moinhos quase no dobro do tamanho; **em muralha nova, usar o material `muralha` e a malha `casca`, nunca foto repetida em parede lisa** ([como é feita](../previas/elysum/LEIA.md)); falta gente, sons e FPS. **Morviel é de outra frente** ([ficha](MORVIEL.md), `cidades/morviel`): não mexer daqui.
7. Adiada por Felipe: a noite na rua de Ukhumar.
8. **Itens de status, tecla E e espera entre usos (27/12).** Receitas de Felipe revistas (uma erva, um mal), quatro venenos com antídoto próprio, sujeira e sabão, 86 pontos de galho na beira das matas, onze lojas novas fora de Aldermere, saque por bioma e por tipo de inimigo. A tecla E mostra a ação mais urgente e, segurada, as outras. Fórmula, tabelas e limites: [STATUS-E-CINTO.md](STATUS-E-CINTO.md). Código: `89zzm` a `89zzp`. **Todo item novo passa por `tabela` no console**: ela acusa função, ícone, raridade, preço ou lugar que falte. Os 291 têm ícone pintado (recorte das folhas: `ferramentas/icones/mapa.json`). Falta: Felipe sentir os números jogando.
9. **Deserto de areia e deserto rochoso (27/12), direção aprovada por Felipe em fotos.** Saem o pinheiral e a areia amarela; entram nove formações de pedra com colisão, espinheiras, arbustos, capim seco, onda do vento na duna e bosque dourado nas baixas. `89yd-deserto.js`, notas em [DESERTO.md](DESERTO.md). Falta FPS. **Os recantos da mata (menires, muros, árvores mortas) não nascem em nenhuma terra nova da ilha por uma regra antiga: perguntar a Felipe antes de ligar.**
10. **Biomas:** Frio, deserto, charco e submerso estão na `main`. **Ordem de Felipe (27/12):** quando o submerso entrar, atualizar o app instalado, com o Barathrum fechado e cópia dos saves antes.
11. **Sem moradores, por ordem de Felipe (27/12: "remova todos os npcs do jogo por enquanto, serão reconstruídos depois").** `89zzy-sem-gente.js` tira os 147 corpos da cena no fim da carga; os arquivos `*-gente.js` seguem montando elenco, casas e lojas. `?gente=1` mostra o elenco antigo. Cada loja virou uma caixa no posto do dono. Ficaram inimigos, bichos, chefes, encontros de luta na estrada e os condenados. Recado, trabalho, aula e cura paga dependiam de conversa e estão fora até a reconstrução. Medido em 27/12: 16 corpos custavam 9,5 ms por quadro em Salmoura.
12. **Vila do Nevoeiro, estrada do lago e corpo do jogador: na `main` desde 28/12** (`89zzr-nevoeiro-muros.js`, `89zzq-corpo-vivo.js`). Muros com espessura, pilares e portões, arrimo e escada da horta, estrada do lago calçada, com soleiras, marcos e placa. A linha dos muros está em `previas/nevoeiro-mosteiro/planta.js`; depois de mexer nela, rodar `python3 ferramentas/nevoeiro.py` e `build.py`. Prova a pé: `ferramentas/foto/nevoeiro/estrada-lago.py`. Falta: barranco bruto acima da horta. A outra frente da noite é Hrafnvik e Salmoura, com portas, paredões e vista de longe (`cidades/portas-e-paredoes`).

8. **Capela da Espera (27/12):** a ruína da Lagoa da Revelação foi reformulada por ordem de Felipe: rocha, acessos, torre com piso alto, fogueira azul que acende a dez metros, nado e planícies ([ficha](../previas/capela-da-espera/LEIA.md)). **A textura da alvenaria da ruína não se muda.**
13. **Mergulho como bioma (27/12):** a baía de Seixo, no sul, tem fundo para explorar: Rochedo Vivo, Gruta da Luz, Claustro Afogado, Nau do Seixo e O Escuro, com sete baús, ar preso e cardumes; as outras águas ganharam cor, planta e bicho próprios, e dois barcos afundados. Ficha, regras, arquivos e provas em [SUBMERSO.md](SUBMERSO.md); fotos em [previas/fundo-do-seixo](../previas/fundo-do-seixo/LEIA.md). `?mergulho=velho` compara com o de antes.

**Não mexer:** a Lagoa da Revelação além do que a ficha da Capela da Espera descreve (`previas/lago-da-revelacao/` e `previas/lagoa-no-vale/`), O que Anda na Névoa e a fonte de Aurelia. `16zf-aldermere-planta.js` é gerado por `python3 ferramentas/aldermere-rio.py`: não editar à mão.

## Gente: cabeça, cabelo, barba, rosto e porte (26/12, noite)

Pedidos de Felipe na mesma noite: corpo sem cabeça na mochila, capuz aberto torto, barbas iguais, cabelos ruins, corpos atléticos, poses heroicas, rostos jovens e velhos com marcas e cicatrizes.

- **Cabeça e capuz** (`40-corpo.js`): o retrato da mochila copiava a cabeça encolhida da primeira pessoa; agora não. O capuz é o de pano, e a coifa ganhou só uma gola curta.
- **Barba:** onze cortes na tabela `V8.CB`, por pessoa ou por escolha. Felipe achou aceitáveis: não refazer.
- **Cabelo:** cortes de fio em `FC`, dentro de `40-corpo.js`, mais os prontos. Coroa e entradas ficaram só com o couro pintado (`rente:1`), porque os fios espetavam; `short04` saiu dos sorteios. O fio segue o crânio medido de cada pessoa e o couro é pintado por baixo. O cacheado foi retirado por não ter ficado bom.
- **Rosto:** idade e cicatriz são desenhadas no material da pele (`rug` e `cicf`), não na malha. `sp.old` de 0 a 1; cicatrizes em `V8.CIC`; quem é guarda, caçador, mercenário ou ferreiro tem `sp.vida` e mais marcas. Na criação há Idade e Cicatriz.
- **Porte:** `V8.H.pessoa` abre peito e costas e firma a cintura pela medida `mus`, então roupa e armadura acompanham. Parado, o herói fica de peito aberto; com a arma na mão, base mais larga (`50-andar.js`, `89r-anima.js`).
- **Esquiva em primeira pessoa:** só o deslocamento, sem mostrar o corpo rolando. **Tela de carga:** o emblema esfria do rubro ao aço no canto, no lugar da chama.
- **Escudo na mão** (`src/v8/89zze-escudo-na-mao.js`): Felipe disse que os escudos eram pequenos e não estavam na mão. Agora o punho fecha numa empunhadura atrás do centro e a tábua corre por fora do antebraço. Alturas em `V8.escudoAlt`: broquel 0,42 m, tampa de barril 0,72, redondo 0,84, pavês 1,24. Vale para o herói e para os inimigos com escudo. Em primeira pessoa ele desce para a borda da vista.
- **Funda** (`89zzf-funda.js`): era um aro do protótipo. Agora são dois cordões torcidos, bolsa costurada e pedra; pende da mão, gira sobre a cabeça ao carregar e solta um cordão no disparo.
- **Salto, queda e pouso** (`89zzg-salto.js`): quem passa de uma borda cai, em vez de aparecer lá embaixo. O joelho dobra conforme a velocidade. Dano em parte da vida: altura acima da segura (cerca de 3,4 m), vezes a carga vestida, menos Agilidade e Vigor. No console: `cair <metros>`. Degrau não derruba: só é queda se, 45 cm adiante, o chão estiver mais de 60 cm abaixo. Provas: `salto` e `penhasco`.
- **A cavalo**, só o cavalo gasta fôlego; antes o galope contava como corrida do jogador.
- **Escudo largado por inimigo morto** quebrava a queda do item: corrigido em `89lh-escudos.js`.
- **Mão trocada: consertada em 28/12** (`89zzq-corpo-vivo.js`). O osso `wristR`, onde fica a arma, está em +x com o corpo virado para +z, e isso é a mão esquerda da pessoa. O corpo do jogador agora é desenhado espelhado (`P.g.scale.x` negativo): arma na direita, escudo e tocha na esquerda, como no HUD. A tocha passa à direita com o arco e ao cinto com arma de duas mãos em uso. A chama e a luz saem da ponta (`V8.poeTocha`, em `79-fogo.js`) e o desenho dela é refeito depois do braço (`V8.chamaMao`, em `86-fogo.js`). O polegar do punho dobra na montagem (`39-humano.js`). Fotos por `ferramentas/foto/corpo/gera.py`. Quem mexer nos outros corpos: eles seguem sem espelho.
- **Espada guardada: presa à bainha desde 28/12** (`V8.arma.assenta`, em `89zz4-gestos.js`). A arma pende do pulso mesmo guardada; por isso `89zzq` chama `assenta` por último, depois da inércia e do peso do braço. Quem mexer no braço depois disso tem de chamá-la de novo. Beber, comer e curar guardam a arma com a mão, e só então a mão pega a coisa. Prova: `python3 ferramentas/foto/corpo/gera.py roteiro.json usar`
- **Roteiros de foto:** `salto`, `funda`, `escudos`, `ficha-montaria`, `capuzes`, `barbas`, `cabelos`, `rosto-corpo` e `rola-primeira`, em `ferramentas/foto/nuvem/`.
- **Falta:** sobrancelha serrilhada muito de perto; medir FPS na tomada numa praça cheia.

## Uma versão só: a `main` (ordem de Felipe, 23/12)

Palavras dele: "levando todas as branchs para o main e trabalhando aqui como na outra conta do claude sempre na mesma versao tendo o md sempre atualizado" e "trabalhe sempre no github nao deixando nada local". Vale para todas as contas e conversas, e substitui a regra antiga de só juntar com ordem.

1. **Antes de começar:** `git fetch origin` e partir da `origin/main`. Nunca de uma branch antiga nem da cópia que estiver no Mac.
2. **A cada avanço que abre sem erro:** trazer a `origin/main`, refazer com `python3 build.py`, conferir que o jogo abre, e enviar para a `main`. Sem forçar; se o envio for recusado, trazer de novo e repetir.
3. **No mesmo envio:** este arquivo e o `FASES.md`.
4. **Nada fica só no Mac.** Trabalho pela metade, ou que quebra o jogo, vai no mesmo dia para uma branch própria no GitHub e sai dela em poucas horas.
5. **Juntar não é aprovar.** Prévia continua fora do jogo até a aprovação (automática, menos nos chefes).
6. **Antes de pegar uma frente,** ver em "Em andamento agora" se outra conversa já está nela.
7. **Testes em Aldermere nascem numa rua**, como `-91,-70`. Nunca em `cena=0,9`: esse ponto era da vila antiga.

**Se Felipe escreveu só "leia os md e continue", a ordem é esta:** dizer a ele em poucas linhas o que espera decisão e trabalhar, com prévia mostrada a cada etapa, em:

1. **Seguir a passagem acima.** A vila antiga foi trocada em 26/12 pela Aldermere do rio; o que vem a seguir neste item é o histórico. A Vila do Nevoeiro nova, no oeste, **está no jogo desde 23/12**, com cinco interiores e os 22 livros; onze moradores, som, placas e ponto no mapa entraram em 24/12 e foram testados em 25/12 ([VILA-MOSTEIRO.md](VILA-MOSTEIRO.md), "No jogo" e "Portas adentro"). Os interiores estão conferidos, menos com controle. Aldermere, na origem do mapa, já foi remodelada: cidade inteira remodelada em prévia (59 casas, praça, ruas e St. Cuthbert por fora e por dentro, `previas/vila-nevoeiro/`), com a Rua do Sal já no acabamento final (`rua/`). **Não refazer: partir dessa prévia**, levar o acabamento da rua ao resto e pôr no lugar da antiga ([VILA-NEVOEIRO.md](VILA-NEVOEIRO.md)). O começo do jogo muda para o Vale Afogado ([COMECO-NO-VALE.md](COMECO-NO-VALE.md)).
2. **Hrafnvik:** dez moradores com rotina, corvos, noite de Boca, nome e ponto no mapa entraram em 23/12 ([HRAFNVIK.md](HRAFNVIK.md), "Fase 5"). Felipe aprovou nomes e falas em 23/12. As portas abrem e fecham. Decidido por ele: barcos até Salmoura por canal e rampa de carroça entre os dois primeiros terraços; faltam as prévias das duas, e as gravações (sino de madeira, martelo, machado, fogo). Com gente, faz de 30 a 33 ms no M1, sem folga.
3. **Roupas:** os sete povos estão vestidos no jogo desde 24/12. Fase 3 feita em 24/12, menos montar, que espera o cavalo. Fase 4, auditoria com veto, quase fechada em 24/12: seis defeitos corrigidos. Próximo: medir os quadros por segundo em Hrafnvik, com os dez moradores de roupa nova; depois montar e nadar ([ROUPAS-DOS-POVOS.md](ROUPAS-DOS-POVOS.md#auditoria)).
4. **Itens:** fichas de armas, roupas, consumíveis e diversos prontas em 24/12. No jogo desde 24/12: os 63 consumíveis, 97 dos 100 diversos e as roupas em camadas. Fichas dos cinco itens únicos prontas em 24/12 ([ITENS-UNICOS.md](ITENS-UNICOS.md)): quatro no jogo; a adaga espera um túmulo. Escudo virou item em 24/12. A água ganhou vasilha com limite, água crua e fervura em 24/12; Aurelia, Ferrugal, Salmoura, Hrafnvik e a Vila do Nevoeiro têm ponto de água desde 24/12, testados um a um. Farda e escudo são reconhecidos pelos povos, testado. Pregos, arame, carvão e vinho de Aurelia testados em 25/12. Tala, antídoto, veneno de rato, corda, isqueiro, caixa de fogo, lenha molhada e prata falsa testados em 25/12. Gelo testado em chão plano e corda conferida em foto (`previas/itens/no-jogo/corda.jpg`). Chave de ferro testada numa porta. Próximo: jogar para acertar preço, peso e calor ([ITENS-REDESIGN.md](ITENS-REDESIGN.md)).
5. **Vinha de Aurelia:** no jogo desde 25/12, fora do portão: 7.759 videiras, 149 oliveiras, pátio, adega em que se entra, moinho, tanque, a oliveira velha e sete pontos de leitura. Fotos em `previas/arredores-aurelia/no-jogo/`; planta em `16s`, obra em `88j2`, assada por `ferramentas/arredores-aurelia.py`. Com som desde 25/12 (`89lp`), volumes por ouvir. Falta gente, a venda do vinho e o FPS na tomada.
6. **Arredores de Ukhumar:** no jogo desde 23/12, os quinze lugares, com som e dois interiores ([ARREDORES-UKHUMAR.md](ARREDORES-UKHUMAR.md)). Falta ouvir o som e acertar volumes; treze lugares mudaram de posição em relação à prévia aprovada.

**Conferido na versão única (23/12, 17h45):** as seis cidades novas abrem, carregam por inteiro e não dão erro ([fotos](../previas/versao-unica/seis-cidades.jpg)). Roteiro: `ferramentas/foto/cidades/visita.json`; Hrafnvik, `ferramentas/foto/hrafnvik/hc1.json`. A conferência das 16h20 não valia para Derradeira e Ukhumar: o jogo ignora uma viagem pedida enquanto a passagem anterior está aberta, e o roteiro velho não notava. **Não conferido aqui:** combate, salvar e Continuar, câmera da morte (trazida sem teste no jogo) e FPS com roupas e armaduras. Na chegada a Ferrugal e a Derradeira a câmera encosta na parede e tapa o personagem.

**Congelamento ao carregar cidades (24/12):** resolvido em boa parte na Vila do Nevoeiro (`V8.aquece`, `src/v8/87-fotos.js`): o quadro em que ela aparece caiu de 430 a 878 ms para 99 a 161 ms. Ferrugal (1261 a 1567 ms → 234 a 305) e Aurelia (638 a 668 → 143) têm o mesmo conserto, que agora envia também a geometria aos poucos. Ferrugal ainda passa da meta de 150 ms. Ukhumar, Salmoura e Hrafnvik travam mais, quase tudo não é textura, e não foram mudadas. Medidas em [VILA-MOSTEIRO.md](VILA-MOSTEIRO.md), "O congelamento ao aparecer".

## Junção de 24/12, por ordem de Felipe

Tudo o que as conversas tinham enviado foi juntado na `main`. O que falta provar nela:

- **Congelamento de Ferrugal e Aurelia** (`fb54404`): o quadro em que a cidade aparece caiu de 638 para até 143 ms em Aurelia e de 1567 para cerca de 300 em Ferrugal, em uma ou duas medidas. Na versão junta, em 25/12, as duas aparecem inteiras e sem erro (`ferramentas/foto/cidades/pronta.json`); as fotos de antes e depois batem, segundo a conversa do conserto. Entrando direto por `?cena=`, a cidade leva uns 18 s para surgir; em viagem, a tela de passagem cobre.
- **Lagoa nova:** em montagem, só com `?lagoa=nova`. Desligada no jogo normal até Felipe ver.
- **Escala dos inimigos** (25/12, tamanho aprovado por Felipe): medido no jogo em 25/12, o protagonista tem 2,05 m no topo da cabeça. Todo inimigo da prévia (corpo de 1,78 m) é multiplicado por `V8.REGUA`=1,15, um número só, em `src/v8/00b-regua.js`: corpo, arma, passada, raio e distâncias de decisão. Gundar fica fora (6,47 m). Fotos em `previas/inimigos/fotos/escala-*`. Névoa na luta: 52 a 56 FPS de dia (uma leitura de 24,7, com um tranco de 1,2 s) e 43 a 58 à noite, 1280x720.
- **Inimigos** (`c46cf42`): Cavaleiro Errante, Vazios, Escudeiro e lanceiro e Caçador ativos; o Caçador passou no teste das lutas, sem FPS medido. Assassinos de Emboscada ligados em 25/12, com o sim de Felipe. Prévia dos **Mercenários** (três corpos) feita em 25/12, em `previas/inimigos/mercenarios/`, prévia e luta aprovadas por Felipe em 25/12; ligados no jogo normal, na estrada de Aurelia (1.800 m), com o sim dele. Prévia de **O que Anda na Névoa** feita em 25/12, em `previas/inimigos/nevoa/`: prévia aprovada por Felipe em 25/12; luta aprovada e ligada no jogo normal em 25/12, com o sim dele, numa baixada a 970 m de Aldermere (-600, -760). Prévia do **Cavalo** (quatro tipos, 16 movimentos) feita em 25/12, em `previas/inimigos/cavalo/`, aprovada por Felipe em 25/12; montaria ligada no jogo normal em 25/12, com o sim dele (abrigo a 640 m da vila, na estrada de Ukhumar). **Esqueletos** (guarda, aldeão, cavaleiro e monge) feitos e ligados em 25/12, no cemitério da estrada de Derradeira (-1394, 24): desmontam e remontam uma vez (`previas/inimigos/esqueletos/LEIA.md`); `V8.esqueletos.acorda(x,z,yaw,tipo)` ergue um deles numa cova longe dali. **Matilha Pestilenta** (-1883, 127) e **Bocas de fogo** (1909, -1023) feitas e ligadas em 25/12 (`previas/inimigos/caes/LEIA.md`). **Urso Faminto** (-3936, -34) e **Javali atroz** (-4200, 420) feitos e ligados em 25/12 (`previas/inimigos/feras/LEIA.md`). **Afogado de margem** (-3576, 604, só à noite) e **Enforcado de estrada** (-3550, -53) feitos e ligados em 25/12, com a mordida infecciosa do Vazio (`previas/inimigos/mortos/LEIA.md`). **Mãe do Charco** (-2366, 2020) feita e ligada em 26/12, com a cria e a gordura que não apaga (`previas/inimigos/mae/LEIA.md`). **Carmesim** (-4010, -2400), o primeiro dragão, feito e ligado em 26/12 com o corpo da versão 3, aprovada por Felipe; 34 a 50 FPS em cena e 36 a 48 no sopro, 1280x720: chega 40 s depois do sinal, voa, risca o chão com fogo e não volta depois de morto (`previas/inimigos/carmesim/LEIA.md`); `V8.carmesimLuta.D.sinal()` chama-o num teste. **Urso pardo** comum com corpo esculpido desde 26/12 (`88yu2-urso-pardo.js`; a cabeça dele segue em `61-vida.js`). Próximas criaturas: [CRIATURAS.md](CRIATURAS.md); Felipe autorizou levar cada uma à `main` depois dos testes.
- **Roteiros por rodar** (`ferramentas/foto/`): `itens/gelo`, `nevoeiro/gente`, `nevoeiro/gente-b`, `nevoeiro/som` e `itens/roupas-peso`, com o Mac na tomada.
- **Branches que não entraram, de propósito:** `itens/concept` e `consertos/fonte-camera-chao` (mexem na fonte de Aurelia, parada por decisão dele), `combate/chefes-copia-2312`, `copia/aurelia-interiores-aberto`, `arquivo/hrafnvik-passagem-22-12` e `cidades/ferrugal-fase3` (cópias antigas, já superadas na `main`), `material/lago-video` (vídeo, sem história em comum).

## Lista de trabalho decidida por Felipe (25/12, 21h30; ideias novas somadas às 21h45): vale mais que as filas antigas

**Direção definitiva: não haverá missões.** Barathrum é um sandbox de sobrevivência e soulslike. Só o começo do afogado ensina; depois o mapa está aberto. A história é implícita: item a item, cidade por cidade, encontro por encontro. Nada de missão principal ou secundária, objetivo narrado, marcador de tarefa ou recompensa por cumprir ordem. O pedido inteiro e as imagens estão no repositório privado (`PEDIDO-25-12-UNICO-EXIGENCIAS.md` e `PEDIDO-25-12-ULTIMAS-IDEIAS-SANDBOX.md`).

Ordem de agora, palavras dele (26/12): "foquem em concluiro a ilha e npcs". A anterior, de 25/12: "continue com a criaçao de inimigos e graficos e fluidez".

**Fora da lista, não retomar sem ordem:** relatório final com notas; fotos novas de carga (Aurelia, Ukhumar, Derradeira, penas); três itens diversos e adaga única; céu, chuva, trovão e noite estrelada (o que já existe fica); recriação total de personagens e sistema (abandonada de novo em 26/12, para rever no futuro). **Missões e main quest: fora para sempre.** Onde os documentos ainda os citam como fila ou porcentagem, esta linha vale mais.

### Topo da fila: sons (Felipe, 26/12)
Pedido: priorizar os sons, tirar os simples, focar em imersão. Só gravação; onde faltar, silêncio.
- [ ] **Som vivo** (`89zz3-som-vivo.js`, na `main` em 26/12; prova em `nuvem/som-vivo.json`; falta Felipe ouvir): saiu o chiado de código que tocava por baixo de tudo e o laço único de passos. Cada pé toca um passo gravado e muda com o chão (pedra, tábua, terra, relva, mata, neve, areia, cinza, lama, água). Vento, chuva, grilo, água e fogo em duas leituras que não se encontram, com rajada. Som distante atrasa e perde força atrás do morro
- [ ] **Combate gravado** (Felipe autorizou as sete gravações CC0 em 26/12; na `main`): lâmina no ar, aço com aço, escudo, placa, cota e arco, 34 cortes em `assets/sons`. Falta ouvir
- [ ] Ouvir no jogo e acertar volumes

### A. Gráfico e fluidez (conversa principal)

- [x] **Escala dos inimigos**: feita e na `main` (`540da25`, 25/12). Régua única de 1,15; Gundar só medido (6,47 m).
- [ ] **EM ANDAMENTO no branch `itens/tabela`, fora da `main` até passar no teste (26/12, noite).** Três ordens de Felipe:
  1. **Portas não abrem mais no mundo (escrito em `89zzb-portas.js`, roteiro `nuvem/portas.json`):** `E`, tela de carregamento, e o interior só existe depois de entrar. A Vila do Nevoeiro e os lares de Aurelia já são assim. Faltam Salmoura (`88e`), Hrafnvik (`88v2`), Ferrugal, Derradeira e Ukhumar (`88s`). A vila antiga (`88f`) fica de fora: a Aldermere nova a substitui.
  2. **Salmoura sem capim:** o junco (até 110 m, folha da grossura de um fio) sai no carregamento, em `88c-salmoura.js`; `?junco` traz de volta para comparar.
  3. **Atmosfera no lugar dele:** a névoa baixa assenta na água do lago, com bolsões nos canais (`12-ar.js`, `89zya-ar-cidades.js`). Falta conferir em foto.
  - Medido no M1, ligando e desligando na mesma partida (`ferramentas/foto/fps/par-*.json`): o limite é a placa, não o processador (11 a 14 ms). A cidade custa 38 ms em Salmoura e 21 em Hrafnvik. O passe de profundidade fica: sem ele, 43 e 17 ms a mais. Tocha apagada custava de 3 a 4 ms (`86-fogo.js`). O ruído em tabela única em Salmoura **não mudou o FPS** (22 e 21 andando). Medir sempre em par: a placa muda de ritmo sozinha e deu 12 ms de ganho falso.
- [ ] FPS no M1 físico, lugar por lugar, e aliviar o que ficar abaixo de 30. **Medido de novo em 26/12, 20h25, com o Mac mais lento** (girando / andando): Nevoeiro 36/33, Aldermere 25/32, Salmoura **16/20**, Hrafnvik **27/23**, Ferrugal 31/31, Derradeira 40/37, Aurelia 34/35, Ukhumar 34/39. A versão anterior, medida alternada na mesma hora, deu o mesmo ou menos em Salmoura e Hrafnvik: a progressão não pesou. Comparar sempre duas versões na mesma hora, nunca com número de outra hora. Um roteiro que ficou na tela de título deu 60 em tudo: conferir a foto. **Medido em 26/12** (`ferramentas/foto/fps-lugares.json`, 1440×900, Mac carregando; girando / andando): campo 59/60, Nevoeiro 57/55, Aldermere 43/55, Salmoura **29/31**, Hrafnvik 45/46, Ferrugal 47/39, Derradeira 40/42, Aurelia 35/47, Ukhumar 40/47. Girando, passam dos 33 ms: Salmoura 30% dos quadros, Aurelia 20%, Aldermere 10%. Próximo alvo: Salmoura
- [x] **Auditoria de colisão** (26/12): nove pontos andados. Aldermere, Salmoura, Hrafnvik e Ferrugal não deixam atravessar. **Derradeira deixava**: a menos de 60 m de trilha a regra da ilha (`solto`, `16j-ilha.js`) ignorava a parede da cidade; corrigido e provado em 26/12: 6.615 pontos de parede em quatro cidades, 1 falha em Ferrugal (`ferramentas/foto/nuvem/paredes.json`)
  - **Primeira medida válida (25/12, 21h50, M1 na tomada, janela 1440×900, versão `cd837ca`, com outras conversas trabalhando no Mac).** Mediana em ms por quadro: gelo 31,1; capim 22,3; mata 20,6; cinza 22,6; areia 26,1; brejo 17,7; Santa Caução 21,0; noite 22,2; **Aldermere 34,8**; Aurelia 22,4; Ukhumar 23,0; Derradeira 19,9; **Salmoura (cais) 36,4**; Ferrugal 21,6; Hrafnvik 27,8; Nevoeiro 18,5.
  - **Esses números são com a imagem reduzida.** O jogo baixa a resolução sozinho para segurar o ritmo e estava em 0,67 a 0,83 do normal (cerca de 960×600). Aliviar serve também para a imagem voltar a 1600×1000.
  - Pior travada ao entrar, três cidades alternadas no M1, duas rodadas cada (25/12): sem fatias Salmoura 1,8 e 0,9 s, Ukhumar 0,5 e 0,7 s, Hrafnvik 0,2 e 0,2 s; com fatias de 7 ms Salmoura 3,2 e 3,0 s, Ukhumar 0,9 e 0,6 s, Hrafnvik 0,4 e 0,3 s. **As fatias saíram.** A versão com fatias também tinha as serras novas. Quase tudo acontece com a tela de carregamento aberta (`ferramentas/foto/fps/travadas-3.json`).
  - Corte do que está atrás da câmera (contagem na nuvem, média de quatro vistas): Hrafnvik 3,31 → 2,67 milhões de triângulos; Salmoura (cais) 2,43 → 2,17. Nada some ao girar. **No M1 empatou:** câmera girando, duas rodadas alternadas, mediana em ms, `main` × versão nova: gelo 30,0 e 40,3 × 30,1 e 37,1; Hrafnvik 28,6 e 32,3 × 30,3 e 28,5, imagem em 0,67 a 0,71. Triângulo não é o que segura o ritmo ali. Com as serras antigas, Hrafnvik deu 31,3 e 28,3: as serras novas não são a causa. No gelo os piores 5% ficam em 76 a 108 ms: é o próximo alvo (`ferramentas/foto/fps/foco-2.json`).
  - Contagem de desenho por peça: `ferramentas/foto/nuvem/peso-a.json` e `peso-b.json`. O passe de profundidade de Salmoura e Hrafnvik fica: já foi medido e ajuda.
- [ ] **Próximo alvo: tranco ao chegar no gelo.** Girando a câmera no M1: ao chegar, 44 quadros acima de 40 ms, pior 139; 8 s depois, 2; 28 s depois, nenhum, a 17,6 ms (`fps/gelo-volta.json`). Não é o desenho do lugar, é a montagem. Dos 5,2 s somados nos 72 quadros lentos de 10 s, a mata gasta 0,13 s, toda a lógica do mundo 0,33 s e a chamada de desenho 1,8 s; os outros 3 s ficam fora das duas. **Medido na placa** (`fps/gelo-placa.json`, nove segundos): ao chegar sobem **220 MB de malha nova**, contra nenhum quatro segundos depois, e aí não há mais quadro acima de 40 ms. As chamadas voltam na hora (2 ms), foto e material somam 0,18 s; o resto é espera sem conta em JavaScript, provavelmente a placa recebendo a malha (falta provar trocando a carga). Próximo passo: ver quem manda os 220 MB (chão da ilha, ou `InstancedMesh` da mata e das miudezas criadas com o teto cheio), mandar só o que se usa ou subir atrás da tela de carregamento, e medir de novo. Isso foi medido depois de um salto; falta medir andando. O mesmo teste serve para Salmoura (1 a 2 s ao entrar)
- [ ] **Auditoria de relevo, texturas, colisão e atmosfera** (pedido de 26/12, no repositório privado). Roteiro da colisão: `ferramentas/foto/nuvem/colisao.json`
- [ ] **Primeira entrada:** de 26,8 para 13,9 s no M1 (com o Mac ocupado, até 21 s). Quem demora é a Vila do Nevoeiro, não o horizonte. `88w`, `88g`, `87-fotos`, `89k`: mais trabalho por quadro com a tela de carga aberta, e a cena atrás dela só desenha um quadro em oito
- [ ] **Tranco ao abrir:** três causas corrigidas, falta medir. Programa que só terminava de compilar no primeiro olhar, corpo leve de morador feito andando, e câmera parada no lugar de saída enquanto a carga estava aberta (`V8.aquecePerto`, `V8.corposPerto`)
- [ ] Travadas ao entrar nas cidades; tranco do corpo detalhado
- [x] Noite, neve, chão e pedras (25/12, na `main`)
- [x] Câmera: passa por cima da pedra do campo, para no toldo das barracas (`nuvem/ald.json`, `nuvem/solido.json`)
- [x] Miolo da ilha: árvore, pedra, ruína e obra do campo agora seguram o passo. Testado no nordeste, noroeste, oeste e sul: nada se atravessa
- [ ] Serras de Aldermere (`introducao/previa`): falta FPS com a cidade nova, cripta e save

### B. Inimigos (conversa Inimigos)
- [x] **Catálogo de itens** (kit de Felipe, 26/12; `89zz5-catalogo.js`, tabela em [CATALOGO-ITENS.md](CATALOGO-ITENS.md)): 57 raros, épicos e únicos com nome, história, efeito e preço em Lume; todos os ícones pintados em `assets/itens`, o mesmo na bolsa, na carga, no chão, no saque e na loja; o que saiu da lista vira outro item ou Lume no save antigo. Bolsa em grade, abas só com o que há dentro, personagem de frente. **Falta:** ícone pintado de Carcath, Talarion, Nivath, Ferrath e Pedathil (não vieram no kit); modelo 3D de cada raro igual ao ícone
- [x] **Estrada à frente** (`89zz6-caminho.js`, 26/12): a cidade para onde se anda carrega antes. Pronta a 1.303 m em Hrafnvik (era 566), 1.187 m em Aurelia (era 331) e 1.242 m em Ferrugal (era 426). **Falta:** travadas de 1,7 a 8,8 s ao carregar, sem causa achada; silhueta de longe para toda cidade; anéis de distância com histerese; orçamento medido nos seis lugares (pedido de 26/12, no repositório privado)
- [ ] **Corpo, roupa, postura e rosto** (pedido de Felipe, 26/12, no repositório privado). Feito em `50-andar.js`: arma na mão é guarda (joelho dobrado, escudo à frente, passo curto, arma pesada nas duas mãos), guardada volta devagar ao repouso; ferida, frio, fome e sede mudam o corpo. Ombreira baixa e colada ao braço, cabelo sem brilho, cicatriz em um de cada três adultos. Roteiro: `ferramentas/foto/gestos/postura.json`. **Falta:** pano com caimento e movimento, cabelo que molha e balança, prova em cidade
- [x] **Território vivo** (`89zyb-territorio-vivo.js`, 26/12): a ilha em territórios de 480 m; cada um tem ou não um dono, conforme a terra e a hora. O bando ganha corpo a uns 170 m, fora da vista; morto, fica fora de 6 a 45 dias e outro tipo ocupa em outro ponto. Prova: `nuvem/territorio.json`, 60 dias simulados. O lugar com cenário próprio (`FIXOS`) fica reservado. `?semdono` desliga
- **Console de testes** (Felipe, 26/12: "sempre inclua o conteudo novo nele"): abre com a crase; `help` lista tudo. Base em `69-console.js`, comandos em `89zza-console.js`. Item, lugar, porta, morador, clima, classe e bando solto entram sozinhos, porque vêm das listas do jogo. **Criatura nova com luta própria: chamar `V8.console.criatura(...)`; sistema novo: `V8.console.C.<nome>={g,d,u,f}`.** Antes de publicar, rodar `conferir`: ele acusa o que ficou de fora.
- [ ] **Mochila, HUD, peso e progressão** (Felipe, 26/12). **No jogo:** mochila aprovada (`89zz7-mochila.js`): um clique põe na mão direita, dois na esquerda, arma na esquerda golpeia; cinto de 4 (`1` a `4`), save antigo convertido; topo do HUD pintado (`89j-hud.js`, `assets/hud/`) e losangos de baixo alinhados; peso das armaduras numa regra só (`89zz8-peso.js`): corrida 6,5 / 6,2 / 5,9 m/s em leve, média e pesada. Caminhos e Fama saíram da tela e do efeito; a memória da vila continua por dentro. **Progressão aprovada e no código:** oito atributos de 1 a 99 (`89m0-atributos.js`), nove classes com pacote inicial, nível só na fogueira azul (oito no mundo, lista em `89zz9-ficha.js`), 5 pontos por nível até 99, save antigo convertido em pontos e Lume, ficha de leitura, montaria ao lado do cinto (tecla `O`), dano da arma pelo atributo, reforço +1 a +5 na forja, sem sorteio de acerto, vida, dano e Lume do inimigo pela região. Criatura nova usa `V8.vidaRef()` no dano, nunca `player.maxHp`. **Só em imagem:** a função de cada losango do HUD. Regras e números em [PROGRESSAO.md](PROGRESSAO.md). **Falta na progressão:** escudo valer pelo que é contra as criaturas novas; montaria especial; ajuste dos números em luta. **Falta:** medir o FPS; franja cortada reta em três moradoras; movimento do pano por provar. **HUD de baixo aprovado e escrito (26/12, em teste):** `89zzc-maos4.js` e `89j-hud.js`: ↑ luz, ← mão esquerda, → mão direita, ↓ cura; toque usa, segurar troca; cinto em quatro quadrados, `1` a `4`. Roteiro `nuvem/hud-baixo.json`.
- [ ] **Mira de arco, besta e funda** (Felipe, 26/12: "clique direito faz zoom maior", disparo no esquerdo "rapido ou carregado", "reticulo discreto"). Escrita em `89zzd-mira.js`, em teste: câmera e lente mais perto, toque atira rápido, segurar puxa a corda, ponto e quatro riscos que fecham com a carga, tiro sai para o retículo e para em parede. Roteiro `nuvem/mira.json`.
- [ ] **Animações do protagonista** (pedido de Felipe, 26/12; `89zz4-gestos.js`, passada em `50-andar.js`): corrida e furtivo refeitos; a arma sai da bainha, da argola ou das costas e volta para lá (tecla `0` ou `\`; no controle, segurar →; atacar ou bloquear com ela guardada saca depressa); assobio para a montaria; gestos de colher, esfolar, beber, encher o cantil, cortar lenha, minerar, comer e curar. Colher, cortar lenha e minerar agora levam tempo (1,75 s, 4,3 s e 4,7 s) e param sem perda se o corpo andar. Nenhum clipe foi baixado: tudo é pose escrita em código. Provas: `ferramentas/foto/gestos/` (`gera.py`, `prova.json`, `prova2.json`); fotos em `previas/protagonista/`. **Falta** Felipe jogar, controle de verdade, primeira pessoa e FPS com o Mac livre
- [x] **Andar é o normal no teclado, Shift corre** (sim de Felipe, 26/12; uma linha em `game-source.html`, `running`): antes, qualquer tecla de direção já corria. No controle, analógico no fundo segue correndo. Quem não quiser segurar Shift desliga "Segurar para correr" nas opções. Prova: `ferramentas/foto/gestos/andar.json`. Inimigos foram calibrados com o jogador sempre a 6,5 m/s: conferir a perseguição
- [x] **Rolamento e passo atrás** (`89zz4-esquiva.js`, 26/12): com direção rola por cima do ombro, sem direção dá um passo atrás. Peso, agilidade e fôlego mandam em duração, distância, custo e proteção. Só o giro protege (leve 0,42 s de 0,70 s; placa 0,32 s de 1,09 s). Acima de 130% de carga só há o passo. A ficha mostra a classe. Prova: `nuvem/esquiva.json`. Falta Felipe sentir o tempo na mão e medir FPS
- [x] Emboscada e Caçador saíram do lugar fixo (26/12, provado em `nuvem/territorio.json`): a emboscada nasce em qualquer estrada com mato, o caçador em qualquer mata fechada com laços e sinos refeitos (`L.leva`/`L.devolve` em `88yd` e `88yb`). Paladinos e reis seguem sem corpo, luta nem gatilho
- [x] Ogro no jogo desde 26/12
- [ ] Dragão Negro: pronto, desligado no jogo normal (`?negro`); a luta à noite dá 15 a 27 FPS no M1 e precisa chegar a 30
- [ ] Matilha Pestilenta, Bocas de fogo e cova que acorda esqueleto (em teste)
- [ ] Urso Faminto e Javali atroz; depois pantera, aves, bestas abissais e andarilho
- [ ] Afogados de margem e enforcados de estrada; som dos esqueletos
- [ ] Os outros onze lovecraftianos. O Décimo Segundo é encontro raro, sem trama
- [ ] Cinco dragões. A chegada não usa mais sino
- [ ] Os doze chefes antigos de `CHEFES.md`, cada um com prévia e o sim dele

### C. Ideias novas de 25/12 (cada uma exige prova jogável)

**Paladinos e nove reis podem ir à `main` depois dos testes, sem o sim para cada um** (Felipe, 25/12: "Pode levar todos"). Prévia e ficha continuam sendo feitas e mostradas. Os doze chefes antigos de `CHEFES.md` e a aprovação de Gundar seguem dependendo dele.

- [ ] **Jura de vingança e os três paladinos:** Arthuria, o da Espada; Volfensang, o do Mangual; Eclesias, o Arqueiro. Matar aldeão ou inocente chama um deles: atravessa regiões, avisa por luz e som, luta como chefe, não negocia. Para com penitência, morte do jogador ou jura cumprida; matar de novo chama um mais forte. O que eles são nunca se explica em texto
- [ ] **Tirar do jogo a regra de prisão** por matar inocente (depende da jura)
- [x] **Memórias, Ecos e Remorso:** três tipos de fantasma translúcido, em lugar de morte, guerra e penitência. Repetem gesto e frase; atacam quem pega o item do lugar ou demora; somem ao amanhecer ou quando se devolve o que guardam. No jogo desde 26/12, com prova sem erro. No M1, à noite, 1280×720: em geral 30 a 55 FPS, com leituras isoladas de 19 (chegada) e 29
- [x] **Tormento, o cavalo em chamas:** raro, à noite; rastro de fogo e som de casco levam para perto de um mausoléu. Sem marcador; perder o rastro perde o evento. No jogo desde 26/12, com prova sem erro. No M1, à noite, 1280×720: 28 a 37 FPS (31 a 34 sem ele)
- [ ] **Nove reis e seus mausoléus:** manto, coroa e drake. Chefe raro; deixa drake, arma, armadura e manto com história. Inspiração, nunca cópia
- [ ] **Drake de voo como montaria:** rara, com custo de sobrevivência e medo nas cidades
- [ ] **Maldições:** o Penitente (morto-vivo) ou o Aceso (demônio), nunca os dois. Estágios mudam corpo e mundo; a cura custa nível, item único e penitência

### D. Sandbox e sistemas
- [x] Varrer o que sobrou de missão: pedidos da benzedeira, do sineiro, do velho do poço e do Borin nascem encerrados, também em save antigo (`89zr`); os três ferreiros de Aldermere viraram gente. A chave do sacristão fica: abre a grade da cripta
- [x] Lume como moeda única (25/12): conta, preços, falas, saque e cartaz; save novo e antigo voltam certos (`ferramentas/foto/nuvem/lume.json`). Ficam só os itens de coleção de prata
- [x] **Menu principal** (aprovado por Felipe em 26/12 e no jogo; falta testar com controle, ouvir os sons e a morte com vários personagens; notas em `previas/introducao/ROTEIRO.md`): Continuar, Novo Jogo, Carregar (só com mais de um personagem), Opções e Sair, sobre o Lago da Revelação vivo; save automático em fogueira, descanso e saída. Pedido inteiro no repositório privado, `PEDIDO-25-12-MENU-PRINCIPAL.md`
- [ ] Começo do afogado: Vale Afogado e Lago da Revelação. É o único tutorial
- [ ] Natação, mergulho e fôlego
- [x] **Som e trilha** (Felipe, 25/12; feito em 26/12; falta ele ouvir). `89zz-sons-gravados.js`: golpe, aparo, bloqueio, tombo, armadilha, dragão e aviso tocam gravação, escolhida pelo que acontece e pelo material de quem levou (carne, osso, ferro, madeira); quem não tem gravação que sirva fica calado. `89zz2-trilha.js`: cinco passagens curtas para o mundo, com 2 a 5 minutos só de som natural entre elas e sem repetir as duas últimas; na luta, três camadas em fase (ameaça, golpe, chefe) e uma batida que fecha. Volume próprio em Opções, Áudio, Música. Peças em `assets/trilha`, partitura e gravação em `previas/trilha` (`trilha.html`, `gravar.py`, `fechar.py`)
- [x] **Começo na Lagoa** (Felipe, 26/12): jogo novo, morte sem fogueira e devolução do mar vão para a praia da Lagoa da Revelação, com a Vila do Nevoeiro acima (`89zy-comeco-lagoa.js`). O centro se chama Aldermere, a das Torres
- [x] **Ar de cada terra** (Felipe, 26/12): gelo, areia, cinza, brejo, mata e campo com cor, poeira e luz próprias (`12-ar.js`, `V8.terras`); `?ar=antes` mostra o antigo
- [x] **Lago de Salmoura** (Felipe, 26/12): o fundo empurrava o jogador quase um metro por quadro. Agora ele nada ali, como no mar (`noLago` em `16j-ilha.js`); parado em quatro pontos, 0 m de deslize (`ferramentas/foto/nuvem/desliza.json`)
- [x] **Escudo e espada soltos do corpo** (26/12): no quadro sem sombra o three reaproveitava o esqueleto do quadro anterior; corrigido em `50-andar.js`, vale para todos os corpos
- [x] **Catálogo de itens em PDF** (26/12): `docs/Barathrum-catalogo-de-itens.pdf`, 393 fichas tiradas do jogo rodando (`ferramentas/catalogo`). Achado ao montar: isqueiro e caixa de fogo estavam sem imagem na bolsa, corrigido na `main`. Falta desenho próprio para onze preparos de erva, o remédio e as ervas secas
- [ ] **Bugs das 20 fotos de Felipe** (26/12; fotos no repositório privado, `bugs-26-12`). Marcado o que foi visto certo em foto do teste, no mesmo lugar:
  - [x] Vãos pretos, montes escuros e vitral azul liso na catedral; portas com tábua (`89zh`, molde `ferramentas/aldermere-obra.js`)
  - [x] Caixas pretas: eram as ruínas em rocha quase preta (`89sx`) e o pé dos muros, `megalito`
  - [x] Árvore laranja: tronco com foto de tábua; o material `madeira` reconhece tronco e porta sem coordenada
  - [x] Menires riscados e manto de Ymra (`89sy`, `39b`); velas do tamanho de poste
  - [x] Rochas e árvores da vila velha na cidade (`AL.limpa`); poças
  - [ ] Feito, sem foto própria: vultos de cone fora; ogro e Rei Afogado fora das zonas (`activateZone`); conversa na carcaça; "Pedido de…"; títulos velhos na cidade; pedra na mão; rochedo assentado e com corpo; paredão de longe; "Encher de água" longe da água; bichos nascendo na cidade; pinheiro verde demais
  - [ ] Urso em pé e carcaça (Inimigos, na fila de teste deles); ogro com corpo novo (Inimigos)
  - [ ] Corte reto na encosta da foto 26: não reproduzido na versão nova, falta achar o ponto exato
  - [ ] Rua contava como horta e lama: `terrainAt` dá calçamento em toda Aldermere
- [ ] **Textura do horizonte chegando atrasada** (Felipe, 26/12): a tela de carga espera as fotos das serras, as do chão da ilha e a malha distante (`89zl`, `89x`, `84f`, `89k`). Andando, a malha ainda se monta aos poucos
- [ ] Gravações novas de arma (corte no ar, lâmina contra lâmina, flecha), com o sim dele para baixar: hoje o ar da arma é batida de asa

### E. Playtest
- [ ] Os defeitos do playtest conferidos no app instalado
- [ ] Câmera na chegada a Ferrugal e Derradeira; controle de verdade

### F. Cidades e ilha
- [x] **Aldermere do rio** no jogo normal desde 26/12, por ordem de Felipe ([LEIA](../previas/aldermere-rio-e-ilha/LEIA.md)). `V8.muda(x,z)` leva um ponto da cidade antiga ao lugar novo: use em tudo que tiver coordenada velha de Aldermere
- [ ] Aldermere do rio: repetir o FPS com o Mac na tomada, depois do corte das sombras
- [ ] Aldermere: cripta e percurso. Santa Caução: luz, pinheiro e cripta
- [ ] Interiores e noite de Ukhumar: **seis casas de pátio no jogo desde 26/12**, com o sim de Felipe, e na `main` por ordem dele ([ficha](../previas/ukhumar-casas/LEIA.md)). Quarto da estalagem de Derradeira: **no jogo desde 26/12**, com o sim de Felipe, e na `main` por ordem dele ([ficha](../previas/derradeira/fase4/quarto/LEIA.md))
- [ ] Canal e rampa de Hrafnvik; remar em Salmoura; auditoria de Aurelia e gente na vinha
- [ ] Arredores de Aldermere, Ferrugal e Salmoura no jogo; de Derradeira e Hrafnvik em prévia
- [ ] Europa esquecida: gente nos dez lugares e prévia dos outros 33
- [ ] Gente nas terras novas; lugar para a obra do navio; masmorras

## Direção nova de Felipe (25/12, 16h20): vale mais do que a ordem antiga abaixo

Ordem de prioridade: **gráfico e fluidez no MacBook Air M1 de 2020; correções do playtest; cidades só como inspiração; sandbox sem história por enquanto; inimigos.** O texto completo está no repositório privado, com Felipe.

- **Piso de imagem:** Dark Souls Remastered. 30 FPS medidos no M1 físico. Nada de "otimizado" sem número.
- **Cidades:** inspiração, nunca reconstrução. Aurelia sem latim, estátua, águia, louro nem obelisco; Ukhumar sem zigurate famoso, portão azul nem jardim suspenso. **Exceção única: a catedral**, que lembra Notre Dame de propósito, alterada.
- **Sandbox:** missões e falas de história desligadas (`89zr-sandbox.js`), sem apagar o que existe.
- **Moeda única:** Lume. **Saque:** globo por raridade; carmim só o mais raro. A morte deixa um globo que se recupera.
- **Encaixes:** quinze. **Telas de carga:** item, criatura ou lugar no centro, nome em cima, texto curto embaixo.
- **Inimigos:** com a conversa dos Inimigos.

**Teste na nuvem:** `.github/workflows/teste-no-jogo.yml`. Escreva o roteiro em `ferramentas/foto/nuvem/`, ponha o nome em `lote.txt` e envie para um branch `teste/…`; as fotos saem como artefato. A placa de vídeo de lá é virtual: **serve para erro e imagem, não para FPS**. Enviar de novo ao mesmo branch cancela o que estiver rodando nele.

**Escrito em `itens/ambiente`, levado à `main` em 25/12, à noite; sem FPS medido:** Ukhumar e Aurelia refeitas; catedral de Derradeira (`previas/derradeira/fase2/vila.js`, `catedral`); céu com nuvem, ar limpo em tempo limpo e neve com vento; repouso do corpo e material de perto; busca nos comandos; recipientes de saque nas trilhas (`89zs`); quinze encaixes (`89zt`); dono de cada arma e armadura (`89zu`); tela de carga com item (`89zv`); terra seca sem poça, encosta com grão de perto (`89x-ilha-chao`) e pedra do deserto na cor da areia (`89y-ilha-mata`); capim em lâmina fora de Derradeira; Seu Tomé calado no sandbox; nome de lugar que não atrasa depois da viagem (`89za`). A catedral foi vista no jogo, por fora e no portal, e lê bem. Roteiro `telas-carga`: fotos sem personagem para as telas de Aurelia, Ukhumar e Derradeira. FPS: nada medido.

**Escrito em 25/12, fim da tarde (teste conjunto na nuvem: 0 erro em saque, quadros, ar, corpo e telas de carga):**
- Chão de perto (`89yb-miudo.js`): seixos, gravetos, urze, samambaia baixa e ossadas numa janela de 100 m; pedras em grupo no campo aberto (`89y`).
- Névoa sem violeta e noite mais clara (`12-ar.js`).
- Cinco lugares de pena novos (`89zo`): Os da Volta, Os Calados, Os Fiadores, A Porta do Perdão, A Balança. São 17 ao todo.
- Saque (`89zs`): urna só abre com golpe; metade dos baús e cofres trancada (chave, arma ou tempo); tampa que abre com som; cova aberta; até 22 esconderijos longe das trilhas.
- Obras grandes nos trechos vazios (`89zx-marcos.js`): escada, arcos, estacas, barco da serra, leitos, cais, moenda e muro, uma por pedaço de 1,3 km. Roteiro `marcos`, branch `teste/marcos`.
- **Igreja da primeira vila fora de Aldermere** (pedido de Felipe, 25/12): `89d` só limpa o terreno; o interior aprovado vive na **Santa Caução** (`89zwa-santa-caucao.js`), igreja-forte sobre terraço, em (3423, -1888). Fotos do teste em `previas/santa-caucao/`, de antes de clarear a pedra e tirar o pinheiro da escadaria. A cripta tem duas bocas, e quem desce sobe por onde entrou.
- **A Aldermere nova é a que abre.** A vila antiga ocupava o mesmo chão e saiu; só volta com `?aldermere=antiga`, para comparar. Faltam nela cripta própria, percurso e FPS.
- `I.cidade` não conhece todas as cidades: para saber se um ponto é de cidade, some `V8.destino('vila',x,z)[0]!=='A província'`.
- Três vidas em quinze objetos (`89zw-vidas.js`): sem lista e sem prêmio.
- Telas de carga (`89zv`): cartas de item, criatura, guerra e pena, sem repetir; a morte conta a pena mais próxima. As cartas de pena só aparecem quando existir `assets/telas/lugares/carta-p-<id>.jpg` (fotos do roteiro `penas-cartas`).
- **Falta:** cova que acorda esqueleto (os esqueletos da main só vivem no cemitério deles; a chamada já está em `89zs`, à espera de `V8.esqueletos.acorda(x,z,yaw,tipo)`, pedida à frente Inimigos); FPS no M1 físico de tudo isto; fotos novas de carga de Aurelia, Ukhumar e Derradeira.

## Pedido de 25/12, à tarde: foco total no ambiente

Palavras de Felipe: "foco total no envoirement completar o que falta e arrumar o que ja esta pronto mas precisa de ajustes [...] certifique-se que nenhum quadrante do mapa pareça procedual generico e linear garanta que a fotografia do jogador seja de um cenario natural interessante e vivo. inclua mais ambientes de horror [...] os enforcados, condenados enjaulados, escravos acorrentados o ambiente de barathrum é como um pugatorio de dante".

Em teste no branch `itens/ambiente`, fora da `main`: bétula e pinheiro na mata (`89y`), espiga e flor no campo (`89zn`), Os Sete Degraus, sete cenas de castigo na beira das estradas (`89zm`), e a auditoria por quadro de 1,5 km (`ferramentas/foto/ilha/quadrantes-*.json`). Só entram na `main` com fotos vistas e FPS medido.

## Em andamento agora (não pegar)

| Frente | Branch de trabalho | Estado em 23/12, 23h |
|---|---|---|
| **Bioma frio**: Serra da Geada Velha (ao norte de Aldermere), Dentes Brancos e Altos de Hrafnvik | `ambiente/frio` | **no jogo desde 27/12** ([ficha, provas e medidas](SERRA-DA-GEADA-VELHA.md), [fotos](../previas/bioma-frio/LEIA.md)). Relevo novo, 43 trilhas, rio e lago de gelo, geleira em que se entra, abrigos, altos com rota e 15 achados. `?frio=antigo` mostra o de antes. Pesa mais que o antigo e fica abaixo de 33 ms parado; falta medir correndo e em tela cheia, som próprio |
| **Mata sem Fundo**, floresta antiga no noroeste da ilha ("mata funda" no pedido de Felipe) | `ambiente/mata-funda` | **aprovada por Felipe e ligada no jogo em 27/12** ([ficha, medidas e limites](MATA-SEM-FUNDO.md), [fotos](../previas/mata-sem-fundo/LEIA.md)). `?mata=antiga` mostra a de antes. Não pesa mais que a antiga: correndo na trilha do Arco, 44,6 contra 44,9 ms (M1, tomada, 6 pares); o teto de 33 ms continua estourado ali com as duas. Falta: chão branco com neve, riacho e mirantes (combinar com a ilha), som e bichos |
| **Charco das Vigias e Mata Afogada**, charco e pântano refeitos para exploração (pedido de Felipe, 27/12) | `ambiente/charco` | no jogo; `?charco=antigo` mostra o terreno de antes ([ficha, medidas e limites](CHARCO-E-MATA-AFOGADA.md)). O Rio do Degelo agora acaba na mata |
| Gundar, primeiro chefe | `combate/chefes` | na `main` desde 23/12, golpe crítico provado; **espera Felipe jogar e aprovar o chefe.** Também na `main`, por ordem dele: conserto do engasgo da primeira cena e câmera nova junto à parede (`src/v8/88i7-gundar-camera.js`), medidos em `previas/chefes/LEIA.md`. Não começar outro chefe sem prévia e o sim dele |
| Europa esquecida: dez lugares da primeira leva | `itens/tabela` | aprovados por Felipe em 25/12 e no jogo desde 25/12, em versão leve ([EUROPA-ESQUECIDA.md](EUROPA-ESQUECIDA.md#no-jogo)). Com ovelhas, corvos, fogo e fumaça. Falta gente, o cavalo do Anel, ouvir os volumes do som, as recompensas que pedem gente e FPS na tomada. Os outros 33 lugares ainda não têm prévia nem aprovação |
| **Morviel**, cidade nova (Constantinopla ao pé do vulcão), na Ilha da Caldeira | `cidades/morviel`, já na `main` (27/12), desligada | planta feita; prévia no jogo atrás de `?morviel=1`, fotografada no branch `teste/morviel` ([ficha](MORVIEL.md)). Sem a chave, o jogo é o de antes. Felipe viu o vulcão e o canal e mandou desligar brasa e fumaça e levar o avermelhado a toda a região. Teropolitata e Elysum têm frente própria, abaixo |
| **Teropolitata** e **Elysum**, cidades novas; calçamento, pousos e Canal do Sal | `cidades/ilha-ligacoes`, já na `main` | plantas cotadas feitas em 27/12 (`previas/cidades-novas/`); **Teropolitata com arquitetura, paisagem e colisão feitas**, falta gente, sons e FPS; **Elysum com arquitetura, terreno e colisão feitas em 27/12**, falta o mesmo |
| Hrafnvik: rampa de carroça, canal até Salmoura e sons | `cidades/hrafnvik` | parada até a cota semanal renovar, em 27/12; o que está pronto já está na `main`. O traçado da rampa está medido no `HRAFNVIK.md`. Sino de madeira autorizado por Felipe em 23/12 (Freesound 669805, CC0); os outros sons, ainda não |
| Inimigos, combate, armaduras e cavalo | `inimigos/estudo` | estudo dos quatro vídeos aprovado por Felipe em 24/12, com desenho próprio; o Cavaleiro Errante teve a prévia aprovada em 24/12 e está no jogo e na `main` desde 24/12, com o sim dele (`previas/inimigos/LEIA.md`); Felipe aprovou a luta no jogo em 24/12. O segundo, **Vazios do charco** (três corpos, a pedido dele), foi refeito com anatomia de verdade depois que ele recusou a primeira versão; a segunda foi aprovada em 24/12 e está no jogo e na `main` desde 24/12, com o sim dele, num charco do Vale Afogado (`previas/inimigos/vazio/LEIA.md`); ele aprovou a luta em 24/12. O terceiro, **Escudeiro e lanceiro**, teve a prévia aprovada em 24/12 e está no jogo e na `main` desde 24/12, com o sim dele, num posto da estrada de Salmoura; ele aprovou a luta em 24/12 (`previas/inimigos/destacamento/LEIA.md`). O quarto, o **Caçador**, teve a prévia aprovada em 24/12 e está no jogo e na `main` desde 24/12, com o sim dele, num abetal junto da estrada de Ferrugal a Derradeira; ele aprovou a luta em 24/12 (`previas/inimigos/cacador/LEIA.md`). O quinto, **Assassinos de Emboscada** (três corpos), teve a prévia aprovada em 24/12 e está no jogo e na `main` desde 25/12, com o sim dele, na estrada de Salmoura, a 1.580 m da vila; ele aprovou a luta em 25/12 (`previas/inimigos/emboscada/LEIA.md`). No mesmo dia ele mandou enviar tudo: vai ao GitHub **nesta branch**. Na `main` e no jogo, só com o sim dele a cada prévia |

**O que não vai pelo GitHub, e só Felipe pode levar:** `PEDIDOS-DE-FELIPE.md` e os `PEDIDO-*.md`, que não podem ir para o repositório público, e a cópia dos saves. Peça esses arquivos a ele.

**Conferência das cópias (23/12, 23h):** todas as cópias do Mac foram comparadas com o GitHub. Tudo o que está pronto está na `main`; os sons de Ferrugal entraram às 23h10; fora dela só ficam os cinco branches de "Branches que ficaram de fora". Treze cópias antigas do Mac foram apagadas por ordem de Felipe em 23/12, depois de conferido que todo commit delas está na `main`. Para voltar a uma daquelas frentes, criar cópia nova a partir da `origin/main`.

**Em andamento: Aldermere nova no jogo.** **Na `main` desde 24/12**; seguir dela, não mais do branch `cidades/aldermere-no-jogo`. Sem o parâmetro ainda abre a vila antiga. Feito: fase 3 em prévia desde 23/12: as 11 ruas, a praça e St. Cuthbert no acabamento da Rua do Sal (`previas/vila-nevoeiro/cidade/`). **Assada em 23/12, 23h33**: a praça caiu de 2,51 milhões para 961 mil triângulos (pacote de 25,7 MB). **Já abre dentro do jogo**, com `?aldermere=nova`: cidade, chão, paredes, igreja aberta e as 20 casas com interior e morador; sem o parâmetro, o jogo segue com a vila antiga. **Regra de Felipe (24/12): a catedral dá de frente para uma praça grande, sem nada diante dela** (feito). Calçamento, portas, interações e missões feitos. Boca da mina aberta. Próximo passo: cripta, casa da viúva, percurso e FPS. **Assar de novo o mosteiro da Vila do Nevoeiro** (normais viradas, ver `docs/VILA-NEVOEIRO.md`). Lista no fim de [VILA-NEVOEIRO.md](VILA-NEVOEIRO.md), "Fase 3".

**A outra conta do Claude neste Mac (comparada em 23/12, 23h30):** ela complementa este projeto, e tudo o que fez está no GitHub. São nove cópias, em três repositórios locais: Hrafnvik na ilha, arredores, arredores de Ukhumar, Europa esquecida, interiores de Aurelia, itens, lago, masmorras e Salmoura (canal do sino).

- **Código:** nenhum commit falta. O único fora de branch, um "wip" de 22/12, existe arquivo por arquivo no GitHub. Os arquivos abertos dos interiores de Aurelia têm cópia em `copia/aurelia-interiores-aberto`, e a `main` tem versão mais nova.
- **Vídeo do lago** (hora e clima, 82 s, com som, 63 MB): só existia lá; agora está no branch `material/lago-video`. Não juntar à `main`, pelo tamanho.
- **Fora do repositório, por serem privados:** cinco `PEDIDO-*.md` (arredores, estradas e relevo, Europa esquecida, lago, recriação total) e a cópia dos saves. Os pedidos foram copiados para a pasta local desta conta; os saves ficaram onde estavam.

**Duas ordens em pé:** não mexer na fonte de Aurelia até ele tocar no assunto; o app instalado só muda por ordem dele (situação em "Passagem para a outra conta", no topo).

## Como começar

1. Atualize a sua cópia com `git fetch origin` (ou clone, se não houver) e guarde em commit o que estiver aberto antes de trocar de branch. A `main` tem tudo: jogo, prévias e documentos.
2. `python3 build.py` monta `index.html` e `mac/app/index.html` a partir de `game-source.html`, `src/v8/*.js` (em ordem alfabética) e `assets/`. Nunca edite os dois `index.html` à mão; em conflito de merge, refaça com o `build.py`.
3. Para ver e fotografar o jogo sem tocar no app instalado: `ferramentas/foto/LEIA.md`.
4. As prévias das cidades são páginas em `previas/`, fora do jogo. Abra por um servidor local (`python3 -m http.server`), não por duplo clique.

## Regras de Felipe

- **Aprovação automática (ordem de Felipe, 22/12, tarde; vale mais que as regras abaixo onde houver diferença):** executar sempre a opção recomendada, sem parar para pedir o sim, inclusive nas prévias que esperavam por ele. A prévia continua sendo feita e mostrada. **Corrigido por ele em 23/12: a passagem é aos 98% usados da sessão, não mais aos 95%.** Aos 98%, enviar tudo ao GitHub e atualizar este arquivo e o `FASES.md`. O app instalado continua fora disso.
- Responder em português. Felipe dirige e aprova; **nada entra no jogo sem prévia aprovada**, fase por fase.
- Enviar à `main` a cada avanço conferido, com os MD no mesmo envio (ver "Uma versão só"). Aos 98% usados da sessão de 5 horas, conferir que nada ficou só no Mac. No Claude do Mac, o uso se lê com `get_usage`.
- Muitos commits seguidos fazem o git reempacotar várias vezes ao mesmo tempo: em 23/12 isso travou o Mac e quase encheu o disco. Em sequências longas, usar `git -c gc.auto=0 -c maintenance.auto=false`.
- Nunca mexer em `/Applications/Barathrum.app` nem nos saves. Testar em cópia, com perfil separado.
- Alvo: MacBook Air M1 a 30 FPS. Não dizer "otimizado" sem medir.
- Texturas em foto CC0 ou pintura de qualidade, com licença registrada. Modelos do Sketchfab só CC BY ou CC0, com crédito em `CREDITOS.md` e `REFERENCIAS-EDIFICIOS.md`. Felipe deu permissão permanente para buscar e baixar lá sem perguntar caso a caso, relatando arquivo e tamanho; quem entra na conta do Sketchfab é ele. Prefira o GLB com textura de 1024. Depois de uns 16 pedidos seguidos o site bloqueia por um tempo.
- Som só gravado e licenciado, nunca gerado por código. Pedir antes de baixar.
- Interface: centro livre, sem caixa, sem painel preto, foco em faixa de luz, uma família de letra. Tela aprovada não se troca sem ordem.
- Não copiar jogo existente: Demon's Souls é referência de tratamento, não de conteúdo.
- Nomes oficiais em [NOMES.md](NOMES.md).
- Ordem de trabalho: primeiro a ilha e todas as cidades modeladas, com texturas certas e ambiente; depois gente e rotinas; FPS por último.

Os prompts-mestres de cada cidade, das telas e do som estão com Felipe, não no repositório. Ele tem todos num arquivo só, `PEDIDOS-DE-FELIPE.md`: peça esse arquivo antes de mudar o rumo de uma frente, e nunca o ponha no repositório, que é público.

## Espera decisão de Felipe

| Frente | O que decidir | Onde ver |
|---|---|---|
| Aldermere | nada: a remodelação está feita em prévia e a ordem de aprovação automática de 22/12 libera a fase 3. **No jogo, só com `?aldermere=nova`; sem ele é a vila antiga** | `VILA-NEVOEIRO.md`, `previas/vila-nevoeiro/rua/` |
| Vila do Nevoeiro e mosteiro | nada: exterior, interiores e livros estão no jogo desde 23/12; gente, rotina, som, placas e mapa desde 24/12, por testar | `VILA-MOSTEIRO.md`, `previas/nevoeiro-mosteiro/no-jogo/` |
| Começo no Vale Afogado (**exige readequar geografia e textos**; lagoa e abertura antigas fora do jogo desde 24/12, Novo jogo começa na praça) | as primeiras missões e o encontro das duas aberturas | `COMECO-NO-VALE.md`, `previas/lagoa-no-vale/` |
| Chefes | **jogar contra Gundar, que já está na `main`, e dizer se aprova o chefe no jogo (juntar não foi aprovar); autorizar, um a um, a busca de sons (goteira, corrente, ferro, trilha). A prévia dele foi aprovada em 23/12. Para os outros doze a aprovação automática não vale: cada um exige prévia e o sim de Felipe** | `CHEFES.md`, `previas/chefes/LEIA.md`, `previas/chefes/no-jogo/` |
| Arredores de Ferrugal e de Salmoura | as duas prévias | `previas/arredores-ferrugal/`, `previas/arredores-salmoura/` |
| Masmorras | nada agora; a próxima é a prévia 3D da cripta | `MASMORRAS.md`, `previas/masmorras/` |
| Ferrugal | nada: a cidade, a mina e quatro interiores estão no jogo; sem anões (ver `RECRIACAO.md`) | `FERRUGAL-MONTES.md`, `previas/ferrugal-no-jogo/` |
| Ukhumar | nada: está no jogo desde 22/12 | `UKHUMAR-BABILONIA.md`, `previas/ukhumar-no-jogo/` |
| Derradeira | nada: fase 4 em curso desde 25/12. Casas, estalagem, padre e noite de portão fechado feitos; ver em `DERRADEIRA-FASE3.md` o que já passou no teste | `DERRADEIRA-FASE3.md`, `DERRADEIRA-FORTIFICADA.md`, `previas/derradeira/` |
| Salmoura | farol baixo ou alto; uma capela ou duas | `SALMOURA-LACUSTRE.md`, `previas/salmoura/cidade/` |
| Hrafnvik | nada: cidade, interiores e dez moradores estão no jogo; prévias do canal e da rampa de carroça, já decididos; sons | `HRAFNVIK.md`, `previas/hrafnvik-no-jogo/` |
| Telas | testar com controle de verdade | `AUDITORIA-TELAS.md`, `previas/telas-fase8/` |
| Som | o mapa sonoro e o download de 14 gravações | `MAPA-SONORO.md` |

## Quanto falta para o jogo pronto (estimativa de 23/12, 23h)

O jogo inteiro está em torno de **42%**. Sem contar a recriação total, o mundo está em **61%** (41,6 de 68 pontos; às 17h20 eram 39). É estimativa: cada frente tem um peso pelo tamanho do trabalho, e a porcentagem vem das fases do `FASES.md`. Prévia aprovada fora do jogo conta em parte.

| Frente | Peso | Pronto | O que segura |
|---|---|---|---|
| Recriação total: personagens, sistema, 100 missões | 32 | 0% | não começou |
| Cidades | 25 | 74% | a média das sete; a Vila do Nevoeiro nova não entra nesta conta |
| – Aurelia | | 90% | fonte, auditoria |
| – Ferrugal | | 98% | o Felipe ouvir os sons |
| – Ukhumar | | 80% | mais vida na rua à noite |
| – Derradeira | | 80% | som gravado do portão, quarto da estalagem, medir FPS |
| – Salmoura | | 92% | quadro, remar |
| – Hrafnvik | | 85% | dez moradores, corvos e Boca no jogo; no limite dos 33 ms com gente; portas móveis; faltam canal, rampa e sons |
| – Aldermere | | 30% | cidade inteira remodelada em prévia (59 casas, praça, ruas e St. Cuthbert por fora e por dentro, `previas/vila-nevoeiro/`), fase 3 em prévia desde 23/12: as 11 ruas, a praça e St. Cuthbert no acabamento da Rua do Sal (`previas/vila-nevoeiro/cidade/`), já assada e aberta no jogo em teste, na `main`, com `?aldermere=nova`; faltam cripta, casa da viúva, percurso e FPS, que ainda abre a vila antiga |
| Ilha | 10 | 90% | gente nas terras novas, medir andando |
| Águas, céus, cor, kit e modelagem | 10 | 60% | natação, noite estrelada, bíblia de cor; armas, escudos, armaduras e mãos já no jogo |
| Arredores das cidades | 8 | 38% | Ukhumar e a vinha de Aurelia no jogo; Aldermere, Ferrugal e Salmoura em prévia |
| Telas | 5 | 95% | controle de verdade, desempenho |
| Montanhas | 5 | 30% | rocha, neve e degelo |
| Som | 5 | 10% | só o mapa sonoro |

## O que é prévia e o que é jogo

Tudo está na `main`, mas nem tudo aparece jogando.

| No jogo | Só em prévia |
|---|---|
| Gundar e a Câmara Esquecida (`src/v8/88i3` a `88i7`), **na `main` desde 23/12, a pedido de Felipe. Juntar não é aprovar: ele ainda não aprovou o chefe jogando.** Golpe crítico provado; o que falta está em `previas/chefes/LEIA.md` | Os outros doze chefes: só ficha (`CHEFES.md`) |
| Ilha, estradas, ponte da Caldeira; Vila do Nevoeiro e mosteiro, com igreja, scriptorium, Torre dos Livros, estalagem e os 22 livros | |
| Aurelia, Ferrugal, Ukhumar, Derradeira, Salmoura, Hrafnvik | Aldermere nova, cidade inteira no acabamento final (`previas/vila-nevoeiro/cidade/`); **no jogo só com `?aldermere=nova`** |
| Telas, abertura com o lago, afogamento | Começo no Vale Afogado (`previas/lagoa-no-vale/`) e Lago da Revelação em 3D (`previas/lago-da-revelacao/`) |
| Interiores de Aurelia; arredores de Ukhumar; roupas dos sete povos, armas, seis escudos, 26 armaduras | Arredores de Aldermere, Ferrugal e Salmoura (`previas/arredores-*/`) |
| Corpos e rostos em malha cheia | Travessia Aldermere a Aurelia (`previas/travessia-aurelia/`), masmorras (`previas/masmorras/`), Europa esquecida (`previas/europa-esquecida/`) |

Aldermere tem duas prévias de arredores: `previas/arredores-aldermere/`, com os 14 lugares, e `previas/arredores-aldermere-rio/`, com o rio que some na boca de pedra. As duas foram aprovadas em 22/12; ao pôr no jogo, juntar o rio à primeira.

### Branches que ficaram de fora, e por quê

| Branch | Motivo |
|---|---|
| `consertos/fonte-camera-chao`, `itens/concept`, `cidades/ferrugal-fase3` | trazem mudança na fonte de Aurelia, parada por ordem de Felipe. Da primeira já veio a câmera da morte; o resto dos itens já estava na `main`. O conserto do chão ao chegar de viagem rápida foi escrito antes da janela nova (`V8.janPoe`) e precisa ser refeito |
| `combate/chefes-copia-2312`, `copia/aurelia-interiores-aberto` | cópias de segurança, substituídas pelas branches em andamento |
| `salmoura/*`, `botanica/*`, `economia/caravana`, `v8/corpo-luz-territorio` | versões velhas ou paralelas; encerradas na `main` sem trazer nada (a caravana, a botânica e a chefe da capela já estavam) |

Nenhuma branch foi apagada. Não começar trabalho a partir delas.

Plantas baixas das sete cidades: `previas/plantas-baixas/` (imagens e um PDF com todas).

**Próximo nos arredores:** Derradeira e Hrafnvik em prévia; fichas em `docs/ARREDORES.md` e `previas/arredores-mapa/arredores.json`, modo de fazer em `previas/arredores-ukhumar/LEIA.md`. Medidas e defeitos de cada um no `LEIA.md` da pasta; FPS não medido nas prévias de Aldermere, Ukhumar e Ferrugal. Para a vinha de Aurelia entrar no jogo: dividir as fotos com a cidade (hoje 325 MB de textura) e aliviar o quadro que refaz a sombra. Sem resposta de Felipe: a maré do lago de Salmoura.

**Estradas e relevo** ([ESTRADAS-E-RELEVO.md](ESTRADAS-E-RELEVO.md)): fase 1 aprovada em 23/12; a travessia de prova Aldermere a Aurelia está em rascunho e não segura 30 FPS na mata. O traçado novo de Aurelia difere do que está no jogo.

**Masmorras** ([MASMORRAS.md](MASMORRAS.md)): quinze no mapa, com ficha; fase 2 começada pela cripta de Aldermere, a partir de `previas/masmorras/cripta.js`.

**Mapa da ilha com zoom**, relevo, biomas e todos os lugares: `previas/ilha-zoom/mapa.html`. Atualizado em 27/12 com Teropolitata, Elysum, Morviel (como prévia), Canal do Sal, estradas e pousos, separando o que está no jogo do que é previsto. As casas das três cidades vêm das plantas: se uma planta mudar, gerar de novo ([como](../previas/ilha-zoom/LEIA.md)).

## Fila de pedidos novos (23/12)

1. **Concluir a ilha: feito em 23/12**, na `main` (detalhes no item 3 de baixo). O próximo da fila é a roupa.
2. **Roupa dos povos:** [ROUPAS-DOS-POVOS.md](ROUPAS-DOS-POVOS.md), fase 1 feita em 23/12: as sete pranchas, na `main`. Fase 2: Alder vestido no jogo em 23/12 (36 moradores). Aûre vestido em 23/12 (os dez moradores), e malha cheia de corpo e rosto para até seis pessoas a 12 m, em todas as cidades. Rugl vestido em 23/12 (os dez de Ferrugal), com ombro, barra e manga corrigidos para todos. Ukhùr vestido em 23/12 (os oito de Ukhumar); crianças com corpo de criança e idade do elenco no rosto. Salmoura vestida em 23/12 (dezessete, com rede, remendo e sal). Próximo povo: Derradeira. **Antes dela, por ordem de Felipe em 23/12: itens** (curadoria de `itens/concept`, ajuste aos corpos e animações novos, mais armas e armaduras). Hrafir espera: Hrafnvik ainda não está no jogo. Medir Ferrugal com o Mac livre. Receita, medidas e defeitos em `previas/roupas/LEIA.md`.
3. **Armas e itens:** [ITENS-REDESIGN.md](ITENS-REDESIGN.md). Auditoria dos 149 itens, 30 pranchas (`previas/itens/`) e fichas de todos os itens prontas, menos os cinco únicos. **Não juntar a branch `itens/concept`:** ela traz o conserto da fonte de Aurelia, que Felipe mandou deixar para depois. Em 23/12, na branch `roupas/povos`: armas, seis escudos, aljava, ferramentas dos moradores e 26 armaduras (cinco novas) nos corpos novos; o inimigo pode largar a arma que usava; lendários fora de loja e sorteio; desenhos da mochila tirados do modelo. Fotos em `previas/itens/no-jogo/`. Golpe de duas mãos refeito em 23/12 (`89ra-empunha.js`, tabela `GOLPE`: um de cima e um de volta), no protagonista e no inimigo; visto em fotos paradas, não jogado. **A branch `roupas/povos` ainda não está na `main`: juntar só com ordem de Felipe.** **Estado das outras frentes em 23/12, 12h:** Vila do Nevoeiro e mosteiro na branch `cidades/nevoeiro-mosteiro` (roteiro em `docs/VILA-MOSTEIRO.md` da branch; o próximo é o relevo; nada no código do jogo ainda); chefes na branch `combate/chefes`, com o Gundar que entra no jogo ainda em andamento e guardado em `combate/chefes-copia-2312` (cópia de segurança não conferida; vale a `combate/chefes` se ela estiver mais nova). **Falta, nesta ordem:** malha da nuca dos elmos mais escura, trapos iniciais do protagonista, consumíveis e diversos (pranchas 15 a 28), FPS com a placa completa (33 mil triângulos no protagonista, não medido). Depois dos itens: roupa de Derradeira, Hrafnvik, missão principal um ato por vez.

**Corpos em malha cheia (23/12):** jogador sempre; moradores e inimigos humanos a menos de 5,8 m, e desfeitos além de 16 m (`52-rosto.js`). Cada corpo cheio tem cerca de 35 mil triângulos.
- Medido no M1 com outra cópia do jogo aberta, em 2880×1800: seis moradores cheios por perto, 22,9 ms por quadro (mediana); os mesmos na malha antiga, 21,4 ms.
- **Falta:** montar um corpo cheio leva de 24 a 74 ms de uma vez, o que dá um tranco ao chegar perto; dividir em fatias. Sob capuz, a linha do cabelo sai recortada. Não conferidos: montar a cavalo, sentar, outras armaduras, retrato do inventário e da criação.
- Refazer os dados: `python3 -I ferramentas/corpo.py PASTA_MAKEHUMAN assets/gente.bin PASTA_PELOS`.

**Main quest:** o roteiro está escrito e aprovado em `ROTEIRO.md` (parte 2). Falta torná-la jogável, um ato por vez.

## Prévias: como abrir a versão certa (23/12)

Usar `python3 ferramentas/servidor.py 8765` e abrir `http://localhost:8765/previas/`. A página separa o que vale do que já foi substituído, e a prévia antiga abre com uma faixa de aviso (`previas/substituidas.json`: acrescentar a pasta quando algo entra no jogo). **Não usar `python3 -m http.server`:** ele deixa o navegador guardar os dados pesados e mostra versão velha. O painel de navegador do app do Claude está sem WebGL: página 3D não abre nele, só no Safari ou no Chrome.

## TODO, na ordem

1. **Telas, fase 2: no jogo desde 22/12, já com as cidades redesenhadas.** Por ordem de Felipe, a vila antiga saiu da abertura.
   - **Logo do título (24/12, aprovado por Felipe):** os vídeos não trazem mais o logo Barathrum. `src/telas/logo.js` o desenha por cima, na resolução da tela, num processo à parte. A heráldica nova ficou fora da introdução, por escolha de Felipe. Como refazer: `ferramentas/lago/LEIA.md`.
  - **Introdução (na `main` desde 24/12, com a ordem de Felipe):** Malorgio Games, logo na forja e lago tocam enquanto o jogo monta (`src/telas/intro.js`). O lago segue em laço atrás do título e da criação, com o logo desenhado por cima, o menu em linha e música. O laço de seis climas e a brasa viva do logo saíram. Como funciona, medidas e o que falta: `previas/introducao/ROTEIRO.md`. Falta: controle e mouse na mão, ouvir no jogo, medir com o Mac livre.
  - **Seu Tomé (na `main` desde 25/12, por ordem de Felipe):** o fogo aceso na praia da lagoa, ele no largo da Vila do Nevoeiro, a conversa e a ida com ele a Aldermere (`89zi-tome-largo.js`, [COMECO-NO-VALE.md](COMECO-NO-VALE.md)). Falta o Novo jogo começar na praia.
   - **Teclas ao escrever, corrigido em 24/12:** no nome da criação e na busca da mochila, letras, números e espaço chegavam aos comandos antigos: "i" abria a mochila, "m" o mapa, e "i", "e" ou espaço podiam sumir do texto. Agora quem escreve num campo só escreve (`70-comandos.js`), e tecla nenhuma vira comando antes de a partida começar (`game-source.html`).
   - **Até 24/12:** carregamento, título e criação usavam o laço de seis climas do Lago da Revelação. As passagens usam as prévias novas de Aurelia, Ferrugal, Derradeira, Ukhumar e Salmoura.
   - **Lago na abertura (22/12, branch `interface/abertura-lago`):** fotos em `previas/abertura-lago/`.
     - Havia vídeo pronto (82 s, fora do repositório). Virou um laço de 59,5 s, com seis horas e climas que se fundem, sem relâmpago e sem som: `assets/telas/lago.mp4`, 23 MB. Como refazer: `ferramentas/lago/LEIA.md`.
     - Vídeo, e não a cena viva, porque toca enquanto o código monta e não disputa a placa com o preparo do jogo. O arquivo fica solto em `mac/app/dados/lago.mp4`; o HTML caiu de 9,0 para 4,8 MB. A foto `lago.jpg` aparece primeiro e fica se o vídeo faltar ou se o Mac pedir menos movimento. A tela clareia conforme o jogo monta.
     - Criação e origem refeitas a pedido de Felipe (`89ma-criacao.js`): sem painel escuro, nome como título, uma linha por escolha, câmera que se aproxima do rosto, corpo saindo da névoa em contraluz e sem arma, atributos em uma frase. O corpo em si ainda é o antigo; troca na recriação.
     - Conferido em cópia isolada, em 1920×1080 e 2880×1800: título nas várias horas, configurações, criação por teclado, Esc, origem e entrada no afogamento, sem erro. O vídeo é solto quando o jogo começa.
     - Menu a 47 quadros por segundo durante o preparo, com o Mac ocupado por outras conversas: não é medida limpa. O menu apareceu em 25 a 38 s, contra 35 s da versão anterior na mesma hora; só com o Mac livre dá para dizer se abriu mais rápido.
     - Continuar com save: conferido, volta ao mesmo lugar (`8-continuar.jpg`).
     - Prévias com o logo antigo, corrigidas em 23/12: a página `previas/telas-fase2/` e as fotos de `previas/abertura-lago/` usam o logo de ferro e brasa. Branch cortada antes de 23/12 mostra o logo antigo ao abrir o jogo inteiro: trazer a `main` antes de mostrar. A página do lago, na branch `lago/revelacao`, ainda tem o nome antigo.
     - Falta: controle, mouse, som do lago no título (o vídeo está mudo) e medir com o Mac livre.
   - **Atenção:** só as imagens são novas. Ao começar a jogar, o mundo 3D ainda é o antigo, até cada redesenho entrar no jogo.
   - **Onde está:** `src/telas/carga.html` (carregamento e foto de fundo), `src/v8/89k-titulo.js` (título, menus, passagem), `assets/telas/` (fotos, textos, créditos), `build.py`.
   - **Conferido em cópia isolada:** menus pelo teclado em 1920×1080 e 2880×1800; Novo jogo, criação, Voltar, classe e entrada; passagem para Aurelia com a foto nova. Antes da troca das fotos: Continuar com save, passagem para Ferrugal e para dentro e fora da cabana.
   - **Falta resolver, tempo de abertura:** com o Mac em uso, o menu apareceu em 41 a 43 s (com ele livre, versões anteriores abriram em 15 a 19 s). O primeiro quadro do mundo também trava de 17 a 29 s depois de "Novo jogo", com a foto na tela. Em medidas seguidas, a montagem em pedaços saiu mais lenta que a do jogo antigo (`307b87d`). Medir as duas com o Mac livre, na tomada e com a janela em primeiro plano; se confirmar, investigar a montagem em `<script>` separados e preparar geometria e texturas aos poucos durante o título.
   - **Abertura mais rápida (22/12, tarde).** Janela de teste em cópia separada, Mac sem outro uso pesado, uma medida de cada:

     | | Menu, antes | Menu, agora | Congela no "Novo jogo", antes | Agora |
     |---|---|---|---|---|
     | Primeira abertura (sem cache) | 20,9 s | 11,1 s | 8,8 s | 4,9 s |
     | Aberturas seguintes | 18,8 s | 11,9 s | 7,8 s | 4,3 s |

     Com o Mac ocupado, os mesmos arquivos levaram de 2 a 4 vezes mais: só compare medidas feitas em seguida. O relevo é idêntico (40 mil alturas, mesmo resultado bit a bit). O que mudou:
     - ruído com os cantos guardados (`00-base`); chão da vila desfocado uma vez só, com a borda da trilha um pouco diferente (`20-territorio`); seixo desenhado em fatias atrás do título; média de cor uma vez por foto (`10-luz`); `junta` com listas de tamanho certo (`79-lagoa`);
     - áudio ligado durante o carregamento (`carga.html`); corpo do inventário copiado sem malhas e fotos dentro de `userData` (`game-source.html`); reflexo de ambiente do jogo já no título, para o preparo servir (`10-luz`: eram 41 materiais refeitos).
   - **Trava do "Novo jogo" resolvida (22/12):** de 4,9 s para 0,4 s, com e sem cache. O título desenha um exemplo de cada material atrás da foto e faz o mapa de caminhos dos moradores em fatias (`ensaio`, em `89k-titulo`; `mapeiaUm`, em `77-rotina`). Leva uns 5 s, a partir de 2,5 s de menu, com trava máxima de 0,24 s na primeira abertura e 0,05 s nas seguintes. Quem entrar antes disso ainda pega parte da trava. O mapa é igual ao de antes.
   - **Conferido em 22/12:** salvar, fechar, abrir e Continuar voltam ao mesmo ponto; mochila e personagem abrem sem erro. Faltam controle, mouse, Guardar e Trazer, e save da versão de 21/12.
   - **App instalado no Mac de Felipe:** atualizado em 24/12, com a ordem dele, para a `main` em `98a3c42`. Provado antes, em cópia: um save de 21/12 abre na versão nova, no mesmo lugar e com os mesmos itens. Nova troca só com nova ordem.
   - **Falta conferir:** controle, mouse, Guardar e Trazer, Continuar com a foto nova, as outras passagens, FPS.
   - **Fotos a refazer:** mina, cripta e masmorra (ângulos fracos); os interiores ainda são os antigos.
   - **Frase proibida** ("eles não nos prendem…"): fora das telas e das duas falas da abertura, por ordem de Felipe em 22/12. Resta o título "Eles nos devolvem" de um texto do jogo (`game-source.html`, perto da linha 6204), o `README.md` e o `ROTEIRO.md`: só mexer se ele pedir.
2. **Telas, fase 3 (HUD): no jogo desde 22/12.** Fotos em `previas/telas-fase3/`. Losango com arma em cima, escudo à esquerda, munição à direita e cinto embaixo; a tocha é uma coisa do cinto (sexto espaço) e a tecla dela continua. Fio de gasto na arma e na tocha, barra fina da armadura abaixo do fôlego, almas em cima à direita, cobres só na mochila e no mercado, estado em ícone com a palavra por 2 s, barra do chefe fina. Fila única em `89za-fila.js`: fala, aviso, lugar, dica, objetivo, um texto por vez; o convite de interação não é mais apagado por aviso. A conta do dado saiu da luta. Falta: ver numa luta de chefe de verdade, controle, tutorial do começo, ícone no aviso de item recebido e desgaste do escudo (o jogo não tem esse dado).
   **Fase 4 (mochila, mapa, diálogo e as outras telas): no jogo desde 22/12.** Fotos em `previas/telas-fase4/`. `89zb-mapa-gravado.js` desenha a vila e o vale no traço da província, com o relevo do chão e as casas de verdade; clicar no papel marca o lugar certo (antes a conta errava na vila). `89zc-telas4.js` tem a régua comum: letra mínima de 1,9% da altura, foco em faixa de luz, grupos em capitais, sem caixa. Personagem em três grupos com sobrevivência em barra; caminhos um de cada vez; receitas com lista e detalhe; baú com dois lados; bestiário só com o que se conhece; sim ou não em palavra; comandos e configurações em vidro escuro. Conferido: teclas, controle simulado, mouse, save da versão anterior. Restos fechados em 22/12: criação e origem (`89ma-criacao.js`) em lista com setas finas, corpo à direita, atributos em barra, sem caixa, e agora com controle; gravura do bestiário maior; letra dos espaços do corpo; morte e devolução disparadas com o jogo aberto, sem aviso nem HUD por cima. A página Melhorar já estava em lista, sem botão de mais e menos: nada a trocar. FPS na praça, parado, comparado com a versão anterior no mesmo dia: iguais (28 a 36; a máquina estava ocupada). Falta: controle de verdade, morte por inimigo e devolução pela névoa jogando (foram disparadas por comando), e a câmera da morte, que pode parar dentro de uma parede (vista ao morrer junto da casa em (12, 14)). 
   **Fase 5 (limpeza): feita em 22/12.** Saíram as quatro HUDs velhas: a da base (globo, barras, bússola, relógio solar), a de `82-tela.js`, o cinto de `72` e `89i-interface-souls.js` inteiro. A HUD é uma só, `89j-hud.js`; `#quest` e `#souls` ficaram escondidos porque ela lê o objetivo e as almas dali. Página com menos 240 elementos; FPS igual (25 a 30 nas duas versões, máquina ocupada). Consertos que apareceram no caminho: a HUD não cobre mais o afogamento da abertura; "Quanto aparece", "Força" e "Contraste alto" voltaram a valer; teclas 1 a 6 usam o cinto direto (estavam mudas). Prévias vencidas em `previas/arquivo/`, com lista. Falta: conferir a HUD nos trechos do nado e da margem, luta de chefe e controle de verdade. 
   **Fase 6 (auditoria repetida e desempenho): feita em parte em 22/12.** Resultado no começo de `AUDITORIA-TELAS.md`. Quatro defeitos novos corrigidos; quadro 5% mais leve, medido na bateria. Falta: medir com o Mac na tomada e livre, refazer as fichas listadas lá e aliviar moradores, serra, troncos e sombra.
   **Fase 7 (logos e luta de chefe): feita em 23/12 e juntada na `main`.** Os dois logos aprovados por Felipe estão em `assets/telas/logo/` (como se refazem: `ferramentas/logo/LEIA.md`). O branco foi vetorizado (`branco.svg`) e recorta a brasa animada do título (`src/v8/89ka-brasa.js`). Decisões de Felipe: sem branco, ferro na cor do ambiente. A brasa desperta depois do ferro; tudo aprovado por ele em 23/12; amostra em `previas/telas-fase7/logo-brasa.mp4`. O logo já entra em ferro no carregamento e no título, só com a luz e a cor do lago; a brasa desperta depois. O branco não aparece em tela nenhuma (serve de molde das letras). Achados e o que falta em `AUDITORIA-TELAS.md`. O app instalado não foi tocado.
   **Fase 8 (2880×1800, devolução e viagem): feita em 23/12**, na `main` desde 23/12. A devolução pela névoa agora acontece (`src/v8/89ze-devolvido.js`), a gravura do bestiário cabe inteira e a passagem da província tem foto própria. Ajustada a pedido dele: quatro parágrafos de história por cidade (`89zf-historia.js`), morte legível, devolução com névoa e texto novo. Regra dos textos: sem nome de pessoa, sem explicar o além, nada dos finais. Só falta o controle de verdade, que depende de Felipe, e medir o desempenho.
3. **Ilha: o plano B está no jogo desde 22/12** (relevo, rios, cor dos biomas e as quatro cidades no lugar novo, ainda com os prédios antigos). Agora se edita direto em `src/v8` (`16a`, `16j`, `16k`, `84*`, `89x` a `89z`) e `assets/ilha/mapa.bin`; o `remenda.py` da prévia não vale mais. Fotos em `previas/ilha-no-jogo/`. O Rio do Maciço acaba na gruta (recomendada, aprovação automática). Save antigo: quem estava numa cidade acorda na mesma rua, no lugar novo.
   Consertado na entrada: relevo grosso que atravessava a gruta; árvores de longe pretas ou flutuando na névoa; abeto na cinza e na areia; troncos, tocos e samambaia conforme o bioma.
   **Feito em 23/12 (na `main`):**
   - Quatro estradas entre cidades (Ferrugal a Derradeira, Derradeira a Salmoura, Aurelia a Ukhumar, Salmoura a Ukhumar) e cinco trilhas (gelo, baía de seixo, farol, estrada da ponte, subida da caldeira): 35 km em `assets/ilha/trilhas.json`. Traçadas por `ferramentas/ilha/trilhas.js`. **Para retraçar, esvazie antes o `trilhas.json` e refaça o jogo**; senão o traçador lê o chão já escavado.
   - Placas nas pontas (`88t-placas-ilha.js`).
   - Ponte da Caldeira (`89zc-ponte-caldeira.js`): 714 m, dezoito arcos, casa de porta em ruína. O jogo só conhece x e z, então `V8.ponteCaldeira.baixo` guarda se o jogador está em cima ou nadando embaixo.
   - Areia: capim de duna, arbusto seco, planta rasteira e galhos. Gelo: abeto torto pelo vento, tronco seco, pedra e galho com neve (`89y-ilha-mata.js`, `ferramentas/ilha_plantas.py`).
   - Consertos: chão faltando nas divisas entre as cinco estradas antigas (a janela agora é a soma, `V8.janPoe`); mata e morro pretos a menos de 150 m; neve listrada no calçamento junto à vila; degraus da estrada de Ferrugal no pé da montanha e no Colo da Forja; neve na caldeira do vulcão.
   - As catorze estradas foram percorridas por programa, com os objetos carregados: nenhuma dentro d'água, nenhum trecho bloqueado fora da vila; três encostos de até 0,8 m em pedra ou parede junto à vila. Rampa máxima nas novas: 0,20 nas estradas e 0,44 nas trilhas. Nas antigas sobra uma rampa de 0,63 na de Ferrugal, em (−87, −63), dentro da vila.
   - Medido em 23/12 com uma cópia só do jogo, 2880×1800, máquina fria, resolução interna de 1,11 (o jogo ajusta sozinho), 5 s parado em cada lugar, mediana por quadro: ponte 16,6 ms, dunas 16,7, gelo 16,6, brejo 16,7, vila 23,7. Falta medir andando, sessão longa e tempo de carregar.
   **Feito em 25/12 (`89zg-ilha-viva.js`, `89n-mapa.js`):** nome de dez regiões e seis ruínas ao entrar; 101 grupos de bichos ao longo das estradas, conforme o bioma, guardados no save; barco do mar entre Hrafnvik e a Baía de Seixo, em ciclo de três dias; estradas, trilhas e ponte novas desenhadas no mapa da província. Roteiro: `ferramentas/foto/ilha/viva.json`. Testado: nomes, nascimento dos bichos, viagem, frete e colisão do casco. Fotos do mapa e do barco em `previas/ilha-viva/` (mapa, barco e cervos).
   **Estrada Aurelia–Hrafnvik (25/12):** 1,8 km, do planalto de Hrafnvik à estrada velha de Aurelia, com placas, corte de 29 m na serra e rampa de até 17% no traçado. Traçador: `ferramentas/ilha/trilha-hrafnvik.js`; teste: `ferramentas/foto/ilha/estrada-hrafnvik.json`; fotos em `previas/ilha-viva/`.
   **Falta:** gente nas terras novas, que nasce da Recriação total; medir andando, com o Mac na tomada. Os cortes de Ferrugal (74 m) e Ukhumar (58 m) ficaram: hoje se leem como garganta de serra.
4. **Cidades (foco pedido por Felipe em 22/12):** trocar os prédios antigos pelos das prévias aprovadas, uma cidade por vez, no terreno que já está no jogo. Lugares combinados com a ilha: Aurelia perto de (4500, −2700), Derradeira perto de (−6950, 420). Usar `V8.nordeste.F`, `V8.oeste.F` e equivalentes, nunca coordenada fixa.
   **Ordem de Felipe em 22/12: esquecer as cidades antigas.** Não ler, não consertar e não reaproveitar os prédios delas; saem conforme cada nova entra. Conferido no mesmo dia: não há versão mais nova das cidades em outra branch nem em outra conversa; as prévias da `main` são as últimas.
   **Ukhumar, a do Zigurate: no jogo desde 22/12.** Planta em `src/v8/16i-ukhumar.js`, obra em `88p-ukhumar.js`, assets em `assets/ukhumar-nova/`. A cidade antiga saiu inteira do código. Fotos em `previas/ukhumar-no-jogo/`.
   - `88p` é gerado por `ferramentas/ukhumar.py` a partir da prévia; mudar a prévia ou `ferramentas/ukhumar-*.js` e gerar de novo, nunca editar `88p` à mão.
   - Medido no M1, na tomada, 1920×1080, da entrada da praça: 25 ms por quadro frio e 29 a 30 ms quente (33 a 34 FPS); sem a cidade, 20 a 23 ms quente. O que pesava era a fuligem calculada por ponto (de 41,5 para 16 ms ao tirar); agora é por vértice.
   - Testado: estrada até o portão, via, mercado, oferendas e subida do zigurate a pé; rotas dos oito moradores; jogo novo; save antigo; salvar na cidade e continuar.
   - Feito em 22/12, noite: areia limpa, sem musgo nem abeto; falas sem as cabeças. Falta: casas da rua ainda não abrem (as quatro moradas e a oficina de antes não têm interior); outras vistas sem FPS medido.
   - Dados fora do HTML desde 22/12: o HTML tem 9 MB e `mac/app/dados/` guarda ilha, corpos, sons, telas e um arquivo por cidade. O de cidade só entra quando alguém chega perto (`__pacote`), e a tela de passagem espera a cidade ficar pronta (`V8.obras`), também em Continuar: 15 s medidos, com o Mac ocupado. O `index.html` da raiz usa a mesma pasta. O app instalado precisa receber `dados/` junto com o `index.html`.
   **Aurelia, a Imperial: no jogo desde 22/12.** A cidade romana inteira (74 casas, via, fórum, basílica, claustro, muralha, aqueduto) no lugar da antiga, que saiu do código. Fotos em `previas/aurelia-no-jogo/`.
   - **Como se refaz:** `python3 ferramentas/servidor.py`, abrir `/previas/sete-selos-roma/assar/index.html` (assa a prévia contra o relevo da ilha e grava `ferramentas/assados/`), depois `python3 ferramentas/aurelia.py` e `python3 build.py`. `16e` e `88j` são gerados: editar `ferramentas/aurelia-*.js`.
   - **Peso:** de 5,8 para 3,4 milhões de vértices; pacote de 30 MB em `mac/app/dados/aurelia.js`, carregado só perto da cidade. Vista mais pesada: a via vista do portão, 1,58 milhão de triângulos e 580 desenhos.
   - **Conferido:** 15 lugares e 10 moradas alcançáveis a pé; rotas dos dez moradores; estrada, escadas, nave, claustro e bairros andados; portão que fecha às 22h30 e abre para quem assina a dívida; câmbio; porão de ida e volta e a água voltando à fonte; personagem novo, salvar e Continuar dentro da cidade. Luta do porão até o fim (22/12, noite).
   - **Medido no M1 com o Mac livre, na bateria, 1920×1080:** 16 a 18 ms por quadro em cinco pontos (o teto da tela, perto de 60 FPS), 20 a 21 ms nos piores; carrega em 3,8 s; o jogo abre em 9,3 s.
   - **Interiores:** onze casas abertas, no jogo desde 23/12. Fotos em `previas/aurelia-interiores/`, estado e medidas em [SETE-SELOS-ROMA.md](SETE-SELOS-ROMA.md). Falta medir o quadro com o Mac livre.
   - **Falta:** `ferramentas/assados` precisa ser refeito se o relevo da ilha mudar; o musgo alaranjado da estrada na chegada; a fonte, que na prévia aprovada tem seis bicas correndo e no jogo está toda seca até o fim da missão.
   **Derradeira: no jogo desde 22/12.** Medido no M1 em três pontos (entrada, meio e praça), 1920×1080: 18 a 20 ms por quadro. Salvar lá e continuar funciona. **Fase 4 no jogo desde 25/12:** estalagem por dentro, Padre Remígio e a noite de portão fechado ([DERRADEIRA-FASE3.md](DERRADEIRA-FASE3.md)). Falta medir o FPS com a fase 4, o quarto de cima da estalagem e a gravação do portão.
   **Ferrugal, a da Forja: no jogo desde 22/12, noite.** Cidade inteira e a mina, com a missão do Turno Perdido. Fotos em `previas/ferrugal-no-jogo/`.
   - **Como se refaz:** `python3 ferramentas/servidor.py`, abrir `/previas/ferrugal/trecho/assar.html` (`?cena=fundo` para a mina, `?cena=salas` para os interiores), depois `python3 ferramentas/ferrugal.py` e `python3 build.py`. `16c` e `88g` são gerados: editar `ferramentas/ferrugal*.{py,js}`. Refazer se o relevo da ilha mudar.
   - **Medido no M1, na bateria, 11h, 1920×1080:** 21 a 28 ms por quadro em seis pontos (36 a 47 FPS); sem a cidade, 21 ms. A cidade carrega em 7 s. Noite e mina sem FPS medido.
   - **Conferido:** 25 lugares alcançáveis a pé; rota dos moradores; mina, luta em duas fases e o quinto risco; salvar dentro da mina e continuar.
   - **Salas (`88i2-ferrugal-salas.js`):** igreja, casa da guilda, cantina e Casa do Turno abrem pela rua, com horário e coisas para ler. 19 a 23 ms por quadro. Todas as leituras alcançáveis a pé; salvar na cantina e continuar funciona.
   - **Interiores aprovados por Felipe em 23/12.** Gente nas salas e três turnos desde 23/12: `88h` diz a hora, `89zg-ferrugal-dentro.js` mostra dentro ([FERRUGAL-MONTES.md](FERRUGAL-MONTES.md), "Gente e turnos").
   - **Auditoria feita em 23/12** ([FERRUGAL-MONTES.md](FERRUGAL-MONTES.md), "Fase 5"; roteiros em `ferramentas/foto/ferrugal/`). Na tomada, com o Mac livre: 21 a 34 ms na rua, 16,6 ms nas salas. O pátio da chegada fica no limite dos 30 FPS.
   - **Sons no jogo** (`88i8-ferrugal-som.js`): 13 gravações CC0; falta alguém ouvir e acertar volumes.
   - **Falta:** casas particulares fechadas; toldo do mercado muito preto por baixo à noite.
   Depois dela: as outras têm só trecho pronto e pedem a fase 3 antes. Salmoura já tem as fases 1 a 3 aprovadas e a 4 em prévia, no branch `cidades/salmoura-lacustre`; os arredores das sete cidades, em sessão própria (`arredores/mapa`).
5. **Aurelia, retoques:** interiores das casas no jogo desde 23/12; falta medir o quadro com o Mac livre (as falas já citam a fonte nova).
6. **Mapa da província:** feito em 22/12. Mostra a ilha nova com costa, biomas e cidades; fora do vale, o M abre nele. A imagem sai de `previas/ilha-mapa/provincia.html`.
   - **Save em porão, cripta ou mina:** a leitura antiga apagava o save quando a zona ainda não estava montada na abertura. Consertado em `readSave()`: agora espera e não apaga. O app instalado já tem a leitura nova desde 24/12.
7. **Som, fase 2:** travessia de prova mata, planície, Aldermere, lago e Salmoura, em vídeo com áudio.
   - **Lago da Revelação como tela de início (pedido em 22/12):** a cena 3D segue como prévia em `previas/lago-da-revelacao/`; o vídeo dela já é o fundo da abertura, na `main` (item 1).
8. **Recriação total ([RECRIACAO.md](RECRIACAO.md)), pedida em 22/12:** personagens do zero, sem anões, sistema novo no lugar do SPECIAL e 100 missões. Vem depois de modelar a ilha e as cidades; a fase 1 é só documento e pode ser adiantada. Gente e rotinas das terras novas nascem daqui, não do elenco antigo.
9. **Desempenho:** medir FPS e tempo de carregar no M1, com a máquina livre. O arquivo do jogo passou de 21 para 30 MB.
10. **Chão preto ao chegar de viagem rápida:** visto em Ferrugal em 22/12, com o Mac muito carregado. **Não se repetiu em 23/12:** na viagem de Aurelia a Ferrugal, medida a cada 0,2 s, o chão fino ficou 1 s por montar, sempre atrás da tela de passagem, e já estava pronto 14 s antes de ela abrir. Se voltar, a causa provável é a janela só abrir quando a fila de células acaba (`anda()` e `fecha()` em `84b-estrada-ferrugal.js`, código igual nas outras estradas).
11. **Título de lugar:** resolvido em 22/12 pela fila única (dois lugares seguidos, só o segundo aparece).
12. **App instalado:** na versão de 24/12 (`98a3c42`), sem o `icon.png` antigo. Reconstruir só com a ordem de Felipe.
13. **Lago da Revelação ([LAGO-DA-REVELACAO.md](LAGO-DA-REVELACAO.md)), pedido em 22/12:** será a tela de início, no lugar da foto da praça. Na `main`. Fases 1 a 4 em prévia (`previas/lago-da-revelacao/`, `?modo=andar` para caminhar, H muda a hora); a próxima é a 5, auditoria e encaixe. Nada no jogo ainda.

## O que não foi conferido

- FPS e tempo de carregar com a ilha nova.
- Nuvens com corpo (vieram do PR 29) dentro da ilha nova.
- A luta inteira, a abertura do afogamento e as missões depois da troca de nomes.

## Salmoura nova no jogo (23/12)

A cidade aprovada entrou no lugar da antiga. A antiga saiu inteira.

- **Como se gera:** `python3 ferramentas/servidor.py 8796`, abrir `/previas/salmoura/cidade/assar.html`, depois `python3 ferramentas/salmoura.py` e `python3 build.py`. `85-salmoura.js` e `88c-salmoura.js` são gerados; editar `ferramentas/salmoura-planta.js` e `ferramentas/salmoura-obra.js`.
- **Coordenadas:** x = u − 300, z = v + 2200, altura = h − 6.
- **Testado:** as 40 portas e as 20 salas se alcançam a pé; as leituras das salas ficam ao alcance; salvar dentro da casa dos barcos e continuar volta ao mesmo ponto; nenhum erro no console. O pacote abre em 3 a 14 s.
- **Quadro no M1, na bateria, 1920×1080:** 28 a 37 ms em nove pontos, de dia e às 21h30 (27 a 35 FPS). Numa segunda medida, com o Safari aberto e outra sessão testando, a chegada à noite deu 60 e 96 ms, contra 32 antes. **Repetir com o Mac livre**, e medir o entardecer (19h30), que só foi medido com o Safari aberto.
- **Sons (23/12):** água no píer, corda de amarra e sino de boia tocam no lugar certo e calam longe da cidade; abafam dentro de casa. O remo carrega, mas não foi visto disparando no teste. Níveis ainda não ouvidos por ninguém. Todas as rotas dos moradores passam.
- **23/12, meio-dia:** lampiões mais fortes e alaranjados; a câmera ignora esteio e balança; os 40 barcos balançam na placa de vídeo; a luta da capela foi testada do começo ao fim (surge, três fases, morre) e a câmera de lá foi baixada para não bater na viga, sem nova foto. Com a `main` nova, na bateria e em uso: 32 ms de dia no canal, 42 às 19h30 na praça (antes 65) e 42 na chegada à noite.
- **O que pesava:** ruído calculado por pixel (virou tabela 3D) e tábua pintada sobre tábua (agora a profundidade é desenhada antes).
- **Maré (23/12, noite; `88c3-salmoura-mare.js`):** 25 cm para cima e para baixo, só pela hora: sobe das 5h às 9h, cheia até as 15h, desce até as 19h. É a mesma hora que o barqueiro usa em `89h`. Água do lago, 40 barcos e som do píer acompanham. Testado no jogo às 12h e às 22h: as 40 portas continuam secas; na cheia só a Tábua que Afunda fica debaixo d'água.
- **Auditoria, primeira passada (23/12, noite):** água do lago refeita (onda em três tamanhos e reflexo de lampião); janela acesa voltou a ser âmbar, com caixilho de longe, e as casas apagadas voltaram a ficar apagadas; de dia a janela dá luz por dentro; a rede deixou de tapar o que está atrás. Fotos em `previas/salmoura/no-jogo/`. As tigelas viradas da Casa do Caldo são de propósito.
- **Quadro com a água nova, na tomada e com o Mac em uso, 1920×1080:** três pares alternados na chegada, medianas de 39 a 53 ms de dia (água antiga: 38 a 51) e 31 a 36 à noite (antiga: 30 a 34). A diferença some no ruído; o quadro de dia está acima dos 33 ms.
- **Auditoria, segunda passada (23/12, noite):** casa à noite com luz laranja que cai nos cantos e alcança as pessoas; capela clareada (as velinhas do altar tomavam a vez dos lampiões na lista de seis luzes); salmoura nos tanques, em três tons, que tinha ficado só na prévia. Farol, armazém B por dentro e armazéns por fora vistos, sem defeito. No jogo, 19 de 19 portas passadas a pé (a Capela Afogada não entra nesse teste).
- **Quadro, 1920×1080, com outra sessão usando o Mac:** salina às 11h, 34 a 37 ms sem a salmoura e 31 a 38 com ela. Casa do Caldo às 21h: 46 a 48 ms numa medida calma; em pares contra a versão anterior, as duas foram de 46 a 97 ms, sem diferença clara. **Casa à noite está acima dos 33 ms e precisa de medida com o Mac livre.**
- **Falta:** a caravana e o barco do rio chegando; remar; a água da canaleta da salina; aliviar o quadro de dia na chegada e dentro de casa à noite.
