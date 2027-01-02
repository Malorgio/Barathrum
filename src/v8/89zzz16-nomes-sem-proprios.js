/* ---------- NOMES SEM NOME PRÓPRIO (Felipe, 30/12, branch Muse) ----------
   Revisão de todos os nomes de armas e armaduras raras/mágicas
   (raro, épico e único), mais as incomuns que carregavam nome de
   lugar, grupo ou dono. Agora o nome é o tipo da peça e do que ela
   é feita ou para o que serve: Armadura de Placas de..., Cota de
   Malha de..., Espada de..., Machado de... Sem nome próprio de
   pessoa, cidade ou ordem por enquanto.
   Quem já estava nesse formato fica como está: Espada de armar,
   Sabre de cavalaria leve, Maça de guerra, Martelo de guerra,
   Lamelar de couro cru, Cota de escamas, Armadura de talas e
   Cota de malha longa.
   Só o nome muda: id, dano, proteção, raridade, modelo e save
   seguem os mesmos. Mochila, loja e ficha leem WEAPONS/ARMORS,
   então a troca vale em todo lugar de uma vez. */
nomesSemProprios: {
  const ARMAS = {
    estilete: 'Adaga de estilete fino',
    espadaLonga: 'Espada de lâmina longa',
    khopesh: 'Espada curva de gancho',
    machadoDanes: 'Machado de folha larga',
    estrela: 'Maça de estrela da manhã',
    badalo: 'Maça de bronze rachado',
    sabre: 'Sabre de cavalaria leve',
    espadaArmar: 'Espada de armar numerada',
    maca: 'Maça de flange de sete asas',
    marteloGuerra: 'Martelo de guerra',
    macaGuerra: 'Maça de guerra de bronze',
    machado: 'Machado de guerra de barba longa',
    besta: 'Besta pesada de guincho',
    machadoLenhador: 'Machado de lenhador de quarenta riscos',
    glaive: 'Haste de lâmina larga',
    partasana: 'Lança alada de guarda',
    bicoCorvo: 'Martelo de bico de corvo',
    arcoLongo: 'Arco longo de guerra',
    arcoComposto: 'Arco composto de chifre',
    mangual: 'Mangual de corrente',
    alabarda: 'Alabarda de guarda',
    bispoEspada: 'Espada de lâmina gravada',
    casteloMachado: 'Machado grande de duas mãos',
    montanhaLanca: 'Lança de guerra de folha estreita',
    dragaoGarra: 'Espada montante de duas mãos',
    gladio: 'Espada curta de gládio',
    machadinha: 'Machadinha de arremesso',
    arpao: 'Arpão de farpa e corda',
  };
  const ARMADURAS = {
    malhaSineiro: 'Cota de malha de bronze rachado',
    couroRef: 'Lamelar de couro cru',
    escamas: 'Cota de escamas',
    talas: 'Armadura de talas',
    cacador: 'Traje de couro verde de mata',
    couroBatido: 'Gibão de brigantina de placas',
    peitoral: 'Couraça de peitoral de ferro',
    placaEnferrujada: 'Armadura de placas enferrujadas',
    couracaOgro: 'Couraça grande de couro curtido',
    mantoNeve: 'Manto de pele branca de neve',
    bandas: 'Armadura de faixas de latão',
    meiaArmadura: 'Meia-armadura de placas',
    armaduraBispo: 'Armadura de placas de latão e vinho',
    completa: 'Armadura completa de placas',
    lamelar: 'Armadura lamelar de ferro',
    linotorax: 'Linotórax de escamas de bronze',
    vigilia: 'Hábito de placas de pano preto',
    placa: 'Armadura de placas de cavaleiro',
  };
  let n = 0;
  for (const [id, nome] of Object.entries(ARMAS))
    if (WEAPONS[id]) { WEAPONS[id].name = nome; n++; }
  for (const [id, nome] of Object.entries(ARMADURAS))
    if (ARMORS[id]) { ARMORS[id].name = nome; n++; }
  const esc = window.__barathrum71 && window.__barathrum71.SHIELDS;
  if (esc && esc.redondo) { esc.redondo.name = 'Escudo redondo de umbo'; n++; }
  console.log('nomes sem proprios: ' + n + ' pecas renomeadas');
}
