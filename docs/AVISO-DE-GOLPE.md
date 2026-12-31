# Aviso de golpe do inimigo (telegraph)

Proposta de 31/12/2026, **aprovada por Felipe em 31/12** ("Aprovo"). Código em `src/v8/89zzzz-aviso-de-golpe.js`. Fotos em `previas/aviso-de-golpe/`.

## Ideia

O corpo continua sendo o aviso de todo golpe (regra 1 de [INIMIGOS-COMBATE](INIMIGOS-COMBATE.md): aviso mínimo de 0,45 s, sempre visível no corpo). O sinal extra só aparece quando **a resposta certa não é bloquear**. Golpe comum, que o escudo segura, fica sem sinal: o jogador lê a postura, como sempre.

Cada sinal dura exatamente o preparo do golpe (da tabela de golpes que cada luta já tem) e chega ao máximo no instante em que a arma passa a ferir. Por isso também ensina o golpe atrasado: quem rola quando o sinal ainda está crescendo, rola cedo.

| Sinal | O que se vê | O que pede | Quando aparece |
|---|---|---|---|
| **Lampejo** | um ponto de luz fria, quase branco, na ponta da arma; abre em quatro raios no instante do golpe | aparar (ou bloquear) | golpe com `apara` |
| **Brasa** | o gume (ou a mão, a boca) esquenta em vermelho e a fresta do elmo acende numa linha fina | não bloquear: esquivar ou sair do eixo | golpe que prende, quebra a guarda (`abre`), derruba (`joga` ≥ 1), atrasado, ou com dano de 24% ou mais |
| **Chão** | cinza escura com brasa nas rachaduras, que se enche do pé de quem ataca até a borda | sair de cima | investida, salto, agarrão, sopro, golpe que cai num ponto, golpe de área |
| **Borda** | arco fino na beira da tela, do lado de quem ataca, na cor do sinal | virar ou rolar | quem ataca está fora da tela; soma ao som de 0,5 s que a ficha já pede |

Investida de escudo: quem esquenta é a face do escudo, não o gume. Bicho grande (dragões, Gundar) não tem fresta de elmo. Bando: só o atacante mais perto acende.

**Por que essas cores:** o jogo já usa brasa e cinza (fogueira, Estação das Cinzas). O lampejo é a única luz fria em luta: lê-se de longe, de noite, na névoa. Nada de barra, texto, ícone ou símbolo na HUD: segue a [auditoria da interface](AUDITORIA-INTERFACE.md) ("o mundo vem primeiro").

## Onde está ligado

O módulo lê a tabela de golpes de cada luta (`GOLPES` nos moldes, `avisos` nos chefes, `golpe` nos clipes de Gundar). Nenhum tempo novo foi inventado. Para isso, nove lutas passaram a mostrar a tabela que já tinham: emboscada e mercenários (`golpes`), ogro, mãe, Carmesim, Dragão Negro, fantasmas, o par e o preso (`avisos`, com os mesmos números das constantes).

| Luta | Lampejo | Brasa | Chão |
|---|---|---|---|
| Cavaleiro Errante | corte, 1º dos três tempos | 3º (atrasado), pesado, chute, avanço (escudo) | pesado (disco onde a espada cai), avanço (faixa) |
| Vazios | desce | agarra, investe, tornozelo | agarra, investe, cospe (faixa) |
| Guardas do posto | curta, estocada | empurrão | — |
| Assassinos da emboscada | corte, dois, machadinha | salto, golpe nas costas | salto (faixa) |
| Mercenários | estocada, finta, maça | pesado, varre, cabo | pesado (disco) |
| Esqueletos | curta, largo, fura, corte, 1º dos três | empurrão, 3º dos três (atrasado) | — |
| Cães | — | — | bote, queima (faixa) |
| Feras | — | patada, abraço | — |
| Mortos | — | martelo, varre, desce, enlaça, tornozelo | martelo (disco), golfa (faixa) |
| Ogro | — | de cima, varre, agarra | de cima (disco à frente), varre (disco em volta), agarra (faixa) |
| Mãe do Charco | — | puxa | puxa (faixa) |
| Carmesim | — | morde, pancada, cauda, sopro | morde e sopro (faixa), pancada (disco), cauda (disco atrás) |
| Dragão Negro | — | cabeça, cauda, sopro | cabeça e sopro (faixa), cauda (disco atrás), ameaça (disco grande, só chão) |
| Gundar | — | golpe de 24% ou mais | martelo (disco onde cai), cabo (disco em volta) |
| Fantasmas | Eco (espada) | Memória (névoa: o escudo não segura), Remorso (pedra na corrente) | Remorso (disco onde a pedra cai) |
| Conta-olhos e o que puxa | — | pinça, coice | — |
| O de Fora, preso | — | prensa | prensa (disco), chicote (disco grande em volta, só chão) |
| Tormento | — | coice, empinar | coice (disco atrás), empinar (disco à frente) |

Fantasmas, o par e o preso passaram a expor os tempos que o corpo já tinha (`fases` de cada movimento) com o dano de cada golpe; o Tormento é lido direto (`V8.tormento.A`), com os mesmos números de 88zm. A investida em linha reta do preso (`toma`) e o Tormento correndo não têm fase no clipe e ficam sem sinal.

Outra luta entra com `V8.avisoGolpe.liga(fonte)`; `SINAIS` no módulo corrige a regra automática golpe a golpe. No console, `V8.avisoGolpe.lista()` mostra quem está golpeando agora.

## Opção do jogador

`localStorage['b-aviso']`: `forte` (padrão), `sutil` (menor e mais fraco) ou `nao`. No console: `aviso forte|sutil|nao`. Proposta: virar linha nas opções de interface.

## Falta

- Testar no Mac, em movimento e no FPS: visto só no SwiftShader, a 0,4 quadro por segundo, com o jogo parado no meio do golpe. Custo esperado: até 11 sprites e 1 plano, só durante um preparo.
- Conferido em foto: Cavaleiro (lampejo, brasa com a fresta, investida com o escudo, chão) e Ogro (golpe de cima). As outras lutas foram ligadas pela tabela e não foram fotografadas. O arco da borda ficava fora da tela (o centro do círculo estava na beira); corrigido em 31/12, com o centro para dentro. O preso foi reconhecido no meio da prensa, mas a foto não saiu; fantasmas, par e Tormento foram ligados pela tabela, sem teste no jogo.
