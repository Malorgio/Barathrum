/* ---------- PALETA DO MUNDO DE FORA (fase 3 do ambiente) ----------
   Uma tabela só para o que cobre o chão e as paredes. Cores em linear (o que o
   shader recebe), sempre terrosas: o verde do capim puxa para oliva e palha,
   a cal é osso e não branco, a neve é azul-cinza. Quem pinta o mundo lê daqui.
   g(k) devolve o texto 'vec3(r,g,b)' para entrar num shader. */
{
  const P=V8.PALETA={
    /* capim em tufo: pé escuro, ponta viva e ponta seca */
    capimPe:     [0.030,0.034,0.020],
    capimPeSeco: [0.056,0.046,0.026],
    capimVivo:   [0.100,0.112,0.064],
    capimSeco:   [0.176,0.146,0.092],
    /* capim no chão (tinta sobre a textura) e quanto da cor da textura fica */
    chaoCapim:   [0.80,0.80,0.66],chaoCapimSat:0.72,
    /* vale: capim do fundo, do meio ao seco */
    valeCapimA:  [0.66,0.74,0.56],valeCapimB:[0.80,0.78,0.58],
    valeMata:    [0.34,0.42,0.32],
    /* cal das casas: fator sobre os tons de ocre de cada casa */
    calFator:    0.82,
    /* referência (já usadas assim no jogo; ficam na tabela para a fase 4 e 5) */
    terra:       [0.82,0.80,0.80],pedra:[1.75,1.68,1.50],tabua:[0.62,0.56,0.47],
    neve:        [0.62,0.66,0.72],agua:[0.018,0.020,0.022]};
  P.g=k=>'vec3('+P[k].map(v=>v.toFixed(3)).join(',')+')';
}
