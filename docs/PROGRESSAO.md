# Progressão do Barathrum — balanceamento de 30/12/2026

Números fechados em `89m0-atributos.js`, `89zz9-ficha.js`, `89zzz05-casa-fogo.js` e
`89zzz07-balanceamento.js`. Documento e código dizem o mesmo; divergência é bug.

## Lume e nível
- Comum paga fixo por faixa local: **40/110/320/950**. Elite ×3, chefe de região ×12,
  chefe grande **31.200 fixo**. Sem multiplicador sobre alma base.
- Achado: teto 2×F; baú/cofre único ×6.
- Custo nível **`arredondar(300 × 1,10^(n-1))`**. Total 1→20=15.346; 1→32=54.580;
  32→50=262.573; custo 98=3.106.073. Fontes não acompanham a curva.
- 5 pontos/nível, custo do ponto: até30=1, 31–50=2, 51–70=3, 71–99=5.
  Fechar 10→99 custa 265. Sobra vira ponto guardado.
- Anti-farm local: patamar faixa 10/20/32/45; +10 paga ×0,5, +20 ×0,25 (só comum/elite).
  Mundo aberto, sem trava nem nível mínimo.

## Ganhos
- Vida `70+4×ef` (110/190/250/289 em Vigor 10/30/60/99).
- Nota arma A2,2/B1,6/C1,1/D0,6% por ponto efetivo, base 0,85.
- Crítico `3%+0,16%×ef`, teto ~11,8%. Requisito rara35/épica50/lendária65.

## Combate
- Jogador 3,4/5,5 m/s; perseguição 4,2–4,8 (urso ≥5,2); avanço golpe 1,2m, alcance 1,9m.
- Empurrão só pesado/impacto; postura 240/300/360/420, quebra 2,0s, próximo ×2,4.
- Fôlego golpe 18/22/28, rolamento 25, bloqueio = dano bruto, regen combate 12/s após 1s.
- Preparo 0,45s, cooldown 1,1–1,6s, combo 45%, finta 30%, token 2 atacantes, cerco 2,5–3,5m.
- Vida comum 130/270/370/470, elite ×2, chefe nomeado vida própria.
  Dano bruto 28/45/70/95, elite ×1,4, chefe ×1,8, teto multiplicador jogador ×3,0.
- Bloqueio frontal 120° passa 20%; aparo 0,15s trava 2,0s; armadura 10/25/40%.
- Percepção 0,5s/12m, perseguição 35m/40m, fuga 25% só humano covarde.
- Meta: Nevoeiro 4–6 golpes matar, 4–5 cair; faixa3 7–9 matar, 3–4 cair.

## Lume sem luta
F=40/110/320/950. Único uma vez (marca save), teto 6×F/evento, repetível satura 10%→zero,
teto metade do Lume/hora de combate da faixa. Meta 30–45% campanha mista. Sem missões.

## Marcos de verbo
Vigor35 frio tier, 50 doença; Fôlego35 cancel rolamento, 50 pesado→médio;
Força35 quebra escudo, 50 empurrão escudo; Agilidade35 queda, 50 saque silencioso;
Percepção35 ponto fraco, 50 armadilha longe; Inteligência35/50 receitas tier;
Carisma20/35/50 conversa; Sorte35 achado raro.

## Migração
Nível/Lume intactos; respec gratuito único na fogueira azul: atributos à base da classe,
pontos ganhos redistribuíveis sob custo crescente. Marca `bal30` no save.
