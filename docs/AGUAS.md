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

- **Lagoa da Revelação** (`src/v8/79-lagoa.js`, `src/v8/80-abertura.js`): bacia no relevo, água, píer com fogo e a abertura jogável, com afogamento, correntes, subida e nado até o píer.
- **Natação**: existe um estado de nado no jogo base (`game-source.html`), que a abertura usa. Não tem animação completa, barra de fôlego, peso de equipamento nem mergulho livre.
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

## Ponto em aberto

A fase 10 do pedido diz que o GitHub e o app do Mac só devem ser atualizados quando o Felipe mandar. Hoje vale a autorização permanente de enviar cada etapa para a branch e atualizar o app instalado. Se as águas devem seguir a regra do pedido, é preciso avisar antes da fase 1.
