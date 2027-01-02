/* ---------- CARTA DE ITEM: TEXTO VIVO, OLHO ALINHADO (Felipe, 30/12, branch Muse) ----------
   A carta de loading mostrava a história e, embaixo, uma linha de
   estatística: raridade, peso, efeito e preço em Lume. Texto ruim.
   Agora a linha de baixo descreve a peça com um pouco de flavour e
   diz a vantagem e a desvantagem sem ser literal: nada de número,
   nada de raridade, nada de peso, nada de custo. O emblema do olho
   sai do canto solto e alinha com o bloco de texto: mesma altura do
   conjunto história + descrição, encostado na margem esquerda dele.
   HUD não muda. Nome, efeito, save e ficha da mochila não mudam. */
{
  const PS = document.getElementById('pas');
  if (PS) {
    const css = document.createElement('style');
    css.textContent = `
      /* olho alinhado ao texto: centro vertical do bloco (história em
         bottom:12.5vh + descrição em bottom:6.6vh), à esquerda da
         coluna de texto, menor que antes */
      #pas.item .embl,#pas.item canvas{
        height:9.5vh!important;width:auto!important;
        left:max(2vw,calc(50% - min(31vw,52vh) - 10.5vh))!important;
        right:auto!important;bottom:6.2vh!important;opacity:.92}
      /* descrição: mesma coluna da história, serifada, sem cara de ficha */
      #pas.item .fx{
        width:min(62vw,104vh)!important;
        font:italic 400 2.05vh/1.5 Alegreya,serif!important;
        letter-spacing:0!important;color:#b7a888!important}
      #pas.item .fx b{font-weight:400;color:#b7a888}`;
    document.head.appendChild(css);

    /* ---- a peça dita em prosa: o que ela dá, o que ela cobra ---- */
    const PECA = {
      'a:couroRef': 'Couro fervido amarrado tira a tira, com osso costurado onde o golpe costuma entrar. Verga com o corpo, deixa correr, rolar e respirar; em troca, não para lâmina como ferro e, molhado, pede secagem antes de endurecer no corpo.',
      'a:placa': 'Aço da cabeça à canela, com viseira em bico para a ponta escorregar em vez de entrar. Quem veste aguenta o que derrubaria outro; em troca, cada passo vira negociação com o próprio peso e o fôlego acaba antes da coragem.',
      'a:completa': 'A armadura inteira, sem fresta honesta para a lâmina procurar. Dentro dela o mundo fica longe e abafado; fora, quem olha pensa duas vezes. O preço é o corpo: cansa depressa, esquenta cedo e pede ajuda para vestir e tirar.',
      'a:meiaArmadura': 'Placa onde o golpe mata, malha onde o corpo precisa dobrar. Protege como cavaleiro e anda como quem desceu do cavalo para ficar; em troca, perna e passo seguem mais expostos que o peito.',
      'a:placaEnferrujada': 'Ferro comido pela umidade, ainda teimoso o bastante para fechar e segurar golpe. A ferrugem cobra em peso, barulho e vergonha; a proteção, essa, continua quase inteira.',
      'a:peitoral': 'Uma concha de aço para peito e costas, braços livres para trabalhar e lutar. Guarda o que é vital e deixa o resto por conta da sorte e da distância.',
      'a:talas': 'Tiras de ferro em pé sobre o couro, rangendo a cada passo. Segura o gume que cortaria couro e malha; anuncia a chegada antes do dono e cansa quem precisa fugir.',
      'a:bandas': 'Faixas de ferro fechadas em latão, peça de guarda que se ouve antes de se ver. De frente é parede; de lado, é peso e barulho procurando onde tropeçar.',
      'a:armaduraBispo': 'Placa com filete de latão e pano cor de vinho, feita para ser reconhecida de longe. Segura quase tudo o que vem; em troca, ninguém finge não saber quem chegou.',
      'a:escamas': 'Escama de ferro escuro cosida em couro, uma mordendo a outra como peixe de guerra. Acompanha o golpe sem travar o corpo; na água, afunda com a mesma convicção.',
      'a:lamelar': 'Lâminas pequenas amarradas umas às outras: corta-se uma, as vizinhas seguram. Aguenta estrago e conserto de estrada; pede paciência de quem veste e de quem remenda.',
      'a:linotorax': 'Linho colado em camadas com escama de bronze, leve para o que protege e fresco onde o ferro cozinha. Não é parede: é a segunda chance de quem prefere continuar andando.',
      'a:couroBatido': 'Placas escondidas sob o couro, só os rebites aparecendo. Parece roupa de pobre e segura como ferro; quem conhece o truque mira onde a placa não está.',
      'a:cacador': 'Couro tingido de verde de mata fechada, feito para sumir entre folha e sombra. Quem caça percebe tarde; quem luta de frente sente falta de ferro.',
      'a:vigilia': 'Placas sob pano preto remendado, para guardar a noite sem mostrar o rosto. Passa despercebido onde há sombra; ao meio-dia, o preto entrega o dono.',
      'a:malhaSineiro': 'Anéis de bronze reaproveitado, tine baixinho a cada passo. Protege sem prender o corpo; em troca, ensina a andar devagar ou avisa todo mundo.',
      'a:mantoNeve': 'Pele branca e grossa da montanha, o maior calor que se pode vestir. O frio perde a discussão; a chuva e o peso ganham a deles.',
      'w:mangual': 'Corrente e bola de ferro que passa por cima do escudo e morde em arco largo. Quebra guarda de quem se esconde atrás da madeira; em espaço apertado, a corrente cobra o dono também.',
      'w:espadaLonga': 'Lâmina longa de fio gasto de um lado só, feita para a mão que não vira. Alcança antes da espada curta e aceita as duas mãos quando aperta; em troca, pede espaço e fôlego para cada golpe.',
      'w:machadoLenhador': 'Machado de trabalho virado arma, cabo riscado de promessa. Pesa na mão e fere fundo, do jeito que derruba árvore e fileira; lento para quem erra, e erro com ele custa caro.',
      'w:foiceGuerra': 'Foice de colheita posta em haste longa, para ceifar gente à distância do braço. Corta onde a espada não chega; perto demais, vira só um cabo comprido na mão.',
      'w:espadaArmar': 'Aço numerado de Ferrugal, equilibrado para lutar com escudo e aceitar o golpe pesado sem torcer. Não é a mais rápida nem a mais funda: é a que não trai a mão.',
      'w:maca': 'Sete asas de ferro em volta da cabeça, uma sempre gasta de tanto bater. Não corta: amassa, quebra guarda e convence armadura; em troca, cada golpe é compromisso de corpo inteiro.',
      'w:besta': 'Guincho, corda e paciência, para o fraco matar o forte de longe. Um tiro só, o mais fundo que um braço consegue mandar; armar de novo leva o tempo que o inimigo precisa para chegar.',
      'w:marteloGuerra': 'Face que amassa de um lado, bico que entra do outro. Pergunta e resposta contra placa e elmo; lento, curto e sem nenhuma elegância para quem precisa recuar.',
      'w:machado': 'Folha larga com barba que engancha o escudo e puxa a guarda para baixo. Fere fundo e desequilibra; o golpe largo deixa o peito aberto para quem souber esperar.',
      'w:casteloMachado': 'Machado grande de duas mãos, feito para abrir placa como abre lenha. Contra ferro é sentença; contra gente rápida, é uma aposta que se paga em fôlego.',
      'w:espadaBastarda': 'Lâmina de uma mão e meia, entre a espada de armar e a longa. Alcança um pouco mais e ainda aceita escudo no outro braço; não tem a rapidez de uma nem o alcance da outra.',
      'w:estrela': 'Cabeça de pontas com nome bonito para coisa feia. Lenta, pesada e feita para quebrar guarda e osso; quem erra o tempo fica vendido com ela na mão.',
      'w:macaGuerra': 'Bronze sobre ferro, peça de quem manda e de quem segura a linha. Quebra guarda sem pedir licença; o peso cobra em cada golpe repetido.',
      'w:alabarda': 'Estoca, corta e puxa, tudo na mesma haste de guarda de portão. Manda na distância e no vão da porta; dentro de casa ou no meio da turba, a haste vira estorvo.',
      'w:bispoEspada': 'Lâmina gravada com contas de quem devia, rápida para o tamanho e teimosa no fio. Corta antes de a outra mão decidir; o tamanho pede espaço que nem todo corredor oferece.',
      'w:khopesh': 'Espada curva de gancho, feita para puxar o escudo antes de cortar. Desequilibra quem apara e abre o caminho da lâmina; contra quem não se esconde, o gancho ajuda menos.',
      'w:sabre': 'Corta passando, sem parar, feita para o golpe em movimento. Sai mais depressa que outra espada e perdoa pouco quem fica parado trocando força.',
      'w:arcoComposto': 'Chifre, tendão e um ano secando: arco curto que puxa como arco grande. Tiro forte de longe e fácil de carregar na mata; a corda e as lâminas pedem cuidado que madeira simples não pede.',
      'w:arcoLongo': 'Arco de guerra que se puxa como quem ara a terra. O tiro mais longo e firme de um arco; em troca, é comprido, pesado de puxar e inútil quando o inimigo já chegou.',
      'w:badalo': 'Ferro pesado de fundição antiga, gasto de um lado só. Quebra guarda e tine baixinho ao andar; o barulho entrega quem preferia chegar quieto.',
      'w:pa': 'Pá de coveiro com fio gasto de terra e de outra coisa. Serve para cavar, empurrar e bater sem cerimônia; contra armadura, é só uma pá com pretensão.',
      'w:bordao': 'Bordão de estrada, madeira dura e ponta ferrada. Mantém bicho e gente à distância e ajuda a andar; não resolve sozinho quem vem de ferro.',
      'w:arpao': 'Farpão com corda, feito para fisgar e não soltar. Traz para perto o que fugiria e segura o que nada; errar significa recolher corda enquanto o outro decide.',
      'w:partasana': 'Lança alada de guarda, estoca e corta a meia distância sem deixar passar. Na porta é lei; no campo aberto, pede fileira e paciência.',
      'w:machadoDanes': 'Folha fina e larga de lenhador de guerra, golpe que derruba árvore e fileira com o mesmo gesto. Dos que mais ferem; também dos que mais cansam e mais expõem quem erra.',
      'w:machadoGuerra': 'Duas luas de ferro em cabo comprido, para as duas mãos. Quebra a guarda e fere fundo; cada golpe custa fôlego, e errar deixa o peito aberto.',
      'w:montanhaLanca': 'Folha estreita em haste longa, estocada rápida de longe, feita para fila em serra e passagem estreita. Perto demais, a haste trabalha contra o dono.',
      'w:glaive': 'Lâmina de sabre posta em haste, para cortar de longe sem entrar no alcance do outro. Manda no espaço à frente; nas costas e no aperto, fica cega.',
      'w:flambergue': 'Espada de duas mãos com a lâmina em ondas, o golpe mais fundo que um homem consegue dar. Resolve a conversa em um gesto; cobra espaço, fôlego e a certeza de acertar.',
      'w:tocha': 'Tocha de pinho e resina, luz que afasta bicho e mostra caminho. Na mão que segura fogo não cabe escudo, e a chama denuncia quem queria passar despercebido.',
      'p:mascara': 'Bico de erva que segura o cheiro da cova e abafa a fala. Febre e podridão passam menos por ele; a voz sai estranha e o mundo, cheirando a erva amarga.',
      'p:elmoF': 'Elmo fechado que cobre tudo e estreita a vista. Flecha e golpe perdem o alvo; quem usa também perde parte do campo, do som e do ar.',
      'p:celada': 'Elmo aberto que protege a cabeça sem fechar a vista nem a respiração. Vê e ouve o campo inteiro; o rosto continua sendo o preço.',
      'p:grevasPlaca': 'Joelho e canela em aço, para a perna não ser o ponto fraco da armadura. Na lama e na subida, cada passo cobra o peso de volta.',
      'p:manopPlaca': 'Manoplas de placa: o soco vira arma e a mão esquece a agulha. Protege dedo e pulso; serviço fino, com elas, ninguém faz.',
      'p:sininho': 'Sininho de cobre costurado na gola, tine com o movimento de quem usa. Avisa a presença de quem carrega e ajuda a achar gente no mato; quieto, ele não serve para nada.',
      'p:anFerreiro': 'Anel de ferreiro, grosso e marcado de faísca. A mão aguenta mais calor e mais pancada; o dedo, em troca, nunca mais fecha direito em volta de coisa fina.',
      'p:anGuarda': 'Anel de guarda de portão, pesado e sem enfeite. Parte do golpe morre nele antes de chegar ao corpo; o resto continua sendo problema de quem usa.',
      'p:diLuto': 'Diadema de estanho com furos onde havia pedra. Quem cai perto de quem usa deixa mais para trás; todo mundo que vê entende o luto e cobra o preço social dele.',
      'p:diRainha': 'Coroa que não serviu, com o preço gravado por dentro. Atrai olho, respeito e cobiça na mesma medida; discreta, ela nunca foi.',
      'p:peCinza': 'Periapto de cinza fria em couro gasto. O corpo aguenta o que devia derrubar; a cinza pesa no peito de um jeito que não é só peso.',
      'p:peSal': 'Pedra de sal em couro, guardada para a sede dos outros. A sede demora mais a chegar; a pedra, um dia, acaba.',
      'p:peCulpa': 'Ponta virada para dentro, contra a pele. Ferido, quem usa aguenta mais golpe; a dor passa devagar, cobrando cada dia.',
      'g:palida': 'Flor sem cor do Círculo, seca e curada no sal. Quem a usa enxerga longe através da bruma; o que está longe, dizem, também enxerga de volta.'
    };

    /* fora da lista: a prosa nasce do que a peça é, sem número nenhum */
    const generica = k => {
      const [a, b] = k.split(':');
      if (a === 'w' && WEAPONS[b]) {
        const w = WEAPONS[b];
        if (w.type === 'ranged') return 'Arma de distância, feita para resolver antes de o outro chegar. Longe ela manda; perto, com a corda frouxa ou a recarga pela metade, quem manda é o inimigo.';
        if ((w.range || 0) >= 3) return 'Haste longa que mantém o inimigo onde a lâmina alcança e a mão dele não. Manda no espaço à frente; no aperto e nas costas, o comprimento vira estorvo.';
        if ((w.poise || 1) >= 1.5) return 'Peça pesada de impacto, feita para quebrar guarda e não para fatiar. Cada golpe é compromisso de corpo inteiro: acerta como sentença, erra como dívida.';
        if ((w.dur || 1) <= 0.45) return 'Lâmina rápida, de golpe curto e decisão depressa. Perdoa quem se move e pune quem fica; contra ferro grosso, precisa achar a fresta.';
        return 'Arma honesta de estrada, sem truque e sem vergonha. Faz o serviço de quem sabe usá-la e cobra o de sempre: espaço, fôlego e não errar a hora.';
      }
      if (a === 'a' && ARMORS[b]) {
        const r = ARMORS[b];
        if ((r.prot || 0) >= 0.5) return 'Ferro de verdade sobre o corpo, do tipo que faz o golpe pensar duas vezes. Em troca, o peso cobra em passo, fôlego e barulho, e fugir vira decisão difícil.';
        if ((r.move || 1) >= 0.95) return 'Peça leve que verga com o corpo e deixa correr, rolar e respirar. Protege do golpe torto e da raspada; contra lâmina decidida, quem protege é a distância.';
        return 'Proteção de estrada, meio-termo entre ferro e passo solto. Segura o que precisa segurar sem prender quem veste; o resto é sorte, distância e não estar onde o golpe cai.';
      }
      if (a === 'p' && V8.PECAS && V8.PECAS[b]) return 'Peça pequena de uso contínuo, dessas que trabalham quietas o dia inteiro. O ganho é discreto e constante; o custo aparece no detalhe: peso, barulho, olhar dos outros ou a mão que perde o jeito.';
      return 'Coisa de estrada com dono anterior e marcas de uso. Serve bem a quem entende para que foi feita; na mão errada, vira só peso bem guardado.';
    };

    const GUERRA = { 'A Guerra das Medidas': 'w:alabarda', 'O Cerco dos Afilhados': 'w:lanca',
      'A Guerra que Ninguém Declarou': 'w:besta', 'A Trégua dos Coveiros': 'w:pa' };
    const chaveDe = () => {
      const titulo = (PS.querySelector('h1') || {}).textContent || '';
      if (GUERRA[titulo]) return GUERRA[titulo];
      const img = PS.querySelector('img.peca');
      const m = ((img && img.getAttribute('src')) || '').match(/dados\/itens\/([a-z]+)_(.+?)\.png/);
      return m ? m[1] + ':' + m[2] : null;
    };
    /* linha de estatística = tem Lume, kg ou raridade; só ela é trocada */
    const ehEstatistica = t => /Lume|\bkg\b|^(Comum|Incomum|Raro|Épico|Único)\b/.test(t || '');
    let ultimo = '';
    const arruma = () => {
      if (!PS.classList.contains('item')) return;
      const fx = PS.querySelector('.fx');
      if (!fx) return;
      const t = (fx.textContent || '').trim();
      if (!t || !ehEstatistica(t)) return;
      const k = chaveDe();
      const texto = (k && PECA[k]) || generica(k || '');
      if (fx.textContent !== texto) {
        fx.textContent = texto;
        if (ultimo !== k) { ultimo = k; console.log('carta item: texto vivo sem estatistica ' + (k || '?')); }
      }
    };
    new MutationObserver(arruma).observe(PS, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'src'] });
    arruma();
    console.log('carta item: olho alinhado ao texto, vantagem e desvantagem em prosa, sem custo');
  }
}
