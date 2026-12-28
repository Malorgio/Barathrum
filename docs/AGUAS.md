# Águas: mar, lago, lagoa e arredores

Pedido recebido em 20/12/2026, ainda não começado. Este arquivo resume o pedido e serve de roteiro; a lista marcável está em `PENDENCIAS.md`, seção Águas.

## O que se quer

Um sistema de águas próprio do Barathrum: mar, lago, lagoa, rio, brejo, poça, cachoeira e as margens. Precisa ter gráfico bom, física legível no corpo, natação completa, fôlego como sobrevivência e som gravado de verdade. Tudo isso a 30 FPS sustentados no MacBook Air M1.

Critério final: o jogador acorda afogado, se solta, sobe buscando ar e nada até o píer ouvindo água de verdade. Meses depois, atravessa o lago de Salmoura à noite, com fôlego curto, armadura pesada e alguma coisa se mexendo sob a superfície.

## Regras do pedido

- Cada corpo d'água tem cor, transparência, onda, som, criatura, recurso e perigo próprios. Água igual com outro filtro de cor é defeito alto.
- Fôlego e oxigênio sem número na tela: lidos numa barra visual, no som e no corpo. Afogamento sempre com aviso legível e chance de salvamento.
- Natação com animação completa, em primeira e terceira pessoa.
- Som de água gravado e licenciado, com crédito em `CREDITOS.md`. Nada de procedural disfarçado.
- Texturas fotográficas CC0 ou pintadas com licença confirmada.
- Prévia em tamanho real de tela (dia, entardecer, noite com névoa e debaixo d'água) antes de cada corpo d'água.
- Proibido: água azul de piscina, espelho perfeito, a mesma onda no mar, no lago e no brejo, nadar como quem voa devagar, armadura pesada boiando, chuva sem som na água, margem que é só borda de textura, píer e barco sem balanço nem colisão.
- Referências que mandam: Demon's Souls vence os conflitos; Diablo IV só para materialidade; Morrowind para o exótico antigo; The Witcher 3 para lugar vivo. Nada copiado de nenhum deles.

## O que já existe (antes da auditoria)

- **Lagoa da Revelação, antiga: fora do jogo desde 24/12** (`src/v8/79-lagoa.js`, `src/v8/80-abertura.js`): bacia no relevo, água, píer com fogo e a abertura jogável, com afogamento, correntes, subida e nado até o píer.
- **Natação**: existe um estado de nado no jogo base (`game-source.html`), que a abertura usa. Não tem animação completa, barra de fôlego, peso de equipamento nem mergulho livre. **A nova, com tudo isso, foi aprovada em 26/12 e vale na Lagoa da Revelação e no mar: [previas/natacao](../previas/natacao/LEIA.md).** Rio, lago da vila e Salmoura seguem com a antiga.
- **Salmoura** (`src/v8/85-salmoura.js` a `88e`): o lago ao sul, com palafitas, píeres, barcos parados, a capela meio afundada e o barco de travessia (que hoje é uma passagem de tempo, sem viagem jogável).
- **Som**: há sons de lago, rio e água entre as 80 gravações CC0 embutidas. Falta assinatura por corpo d'água, som debaixo d'água, remo e casco.
- **Ainda não existem**: mar, maré, rio com correnteza jogável, brejo com lama, cachoeira, poça que reflete, criatura aquática, pesca jogável e mergulho para coleta.

A auditoria da fase 1 vai conferir e medir cada item acima.

## Fases

1. Auditoria das águas atuais, com prévia e custo medido no M1.
2. Superfície e física base: onda, espuma, transparência, empuxo, arrasto e correnteza.
3. Natação e mergulho com animação completa, em primeira e terceira pessoa.
4. Fôlego e oxigênio: barra visual, som e corpo, sem número.
5. Lagoa da Revelação e o tutorial do afogado, sem texto.
6. Lago da vila e Salmoura: palafita, píer, barco, pesca e noite.
7. Rio, corredeira, brejo e cachoeira, cada um com travessia e perigo próprios.
8. Mar, maré e tempestade: onda, correnteza e margem viva.
9. Som real das águas por corpo d'água, hora, clima e profundidade.
10. Auditorias, travessia completa e desempenho no M1.

## Fase 1: auditoria (21/12/2026)

Folha de contato: `previas/91-auditoria-aguas.jpg` (Lagoa de dia, ao entardecer e à noite com névoa; lago da vila; Salmoura de dia e de noite). Medido no app copiado, com câmera fixa renderizada pelo próprio script.

**O que existe na cena**

| Água | Malha | Material | Custo |
|---|---|---|---|
| Lagoa da Revelação (`79-lagoa`) | bacia própria, 59 m | shader próprio, com efeito submerso (névoa, luz e lodo presos ao olho do jogador) | 4.224 triângulos, 1 desenho |
| Lago da vila (34, 40) | disco de 13 m de raio | padrão: cor #0f1a1e, rugosidade 0,10, relevo de onda, opacidade 0,93 | 30 triângulos |
| Rio do vale (z ≈ 122) | plano de 300 x 15 m | o mesmo do lago da vila | 2 triângulos |
| Lago de Salmoura (`84-estrada`) | plano de 2.576 x 941 m | padrão: cor #10191b, rugosidade 0,14, relevo de onda | 72 triângulos |
| Tanques de Aurelia | 4 bacias | cinza #545b5f, metal 0,3, sem relevo | 68 triângulos |
| Poças da vila (`89w-lama`, fase 5 do kit) | 27 poças | reflexo, relevo que corre com o vento e encrespa com a chuva | parte de 22 mil |

Tudo somado: uns 4,4 mil triângulos e 8 desenhos. O FPS não foi medido: a janela de teste fica atrás das outras e o Mac não desenha a 60 quadros.

**Onde se nada hoje** (`terrainAt` devolve `water`): na Lagoa, no lago da vila (raso até 7,5 m do centro, fundo dentro disso) e no rio (fundo a 3 m do eixo). Em Salmoura não foi conferido.

**Defeitos, do mais alto ao mais baixo**

1. **Água igual com outro filtro (defeito alto pelo pedido).** O lago da vila, o rio e Salmoura usam quase o mesmo material: cor quase preta, rugosidade de 0,10 a 0,14 e o mesmo tipo de relevo. Só a Lagoa tem água própria.
2. **Rio sem correnteza.** São dois triângulos parados. O corpo anda a 55% e cansa, mas nada empurra, e a margem é só a borda do plano.
3. **Lago da vila chapado.** De dia lê como um cinza liso, sem céu refletido legível nem margem molhada.
4. **Salmoura sem onda.** Um plano liso de quase três quilômetros. À noite as luzes da vila e do farol refletem, e isso está bom.
5. **Ainda não existem:** mar, maré, brejo, cachoeira, criatura aquática, pesca jogável, mergulho para coleta, fôlego na tela e som por corpo d'água.

**A conferir na fase 2:** o efeito submerso fora da Lagoa. Ele só liga quando o olho do jogador está dentro do raio da Lagoa; no lago da vila e no rio, a câmera debaixo d'água vê o céu de cima.

## O mar da ilha (22/12/2026)

`16j-ilha.js` faz a conta e `84f-costa.js` desenha. Nível do mar: −6, o mesmo do lago de Salmoura.

- A onda do shader e a que levanta o corpo são a mesma conta (`onda`); quem nada boia nela.
- Fundo: no seixo do sul desce devagar; no resto do litoral, mais depressa. Até 1,35 m de água se anda; depois se nada.
- Limite: a partir de 760 m da costa vem um aviso, de 850 m em diante uma corrente empurra para a terra mais próxima e a névoa engrossa. Nadando contra ela o jogador para perto de 960 m.
- Som: quatro gravações CC0 do Freesound (praia, rochedo, maraberto, gaivota), cada uma no seu lugar e com o vento.
- Falta: mergulho, maré, fôlego e barco (fases 3, 4 e 8).
- **27/12/2026:** o mergulho virou bioma, com lugares, baús e ar preso no Fundo do Seixo e caráter próprio em cada água ([ficha](SUBMERSO.md)).

## Publicação

Decidido em 20/12/2026: cada etapa das águas, depois de testada, vai para o GitHub (branch `v8/corpo-luz-territorio`), e o app do Mac instalado é atualizado em seguida, como nas outras frentes. Isso substitui a frase da fase 10 do pedido, que pedia para esperar a ordem a cada vez.
