/* ---------- FLAVOUR HUMANO (Felipe, 30/12, branch Muse) ----------
   Parar sino, névoa, metafísica e teologia no flavour dos itens.
   No lugar: rotina, trabalho, família, dívida, conserto, fome,
   vergonha, promessa e história humana. Revisa todos: templates
   por categoria, falas conhecidas reescritas nas tabelas e filtro
   de sentença para qualquer descrição antiga que ainda carregue
   o tom velho. Nome, id, efeito e save não mudam. */
flavourHumano: {
  const BAN = /sino|sineiro|névoa|nevoa|reza|rezar|deus|alma|espírito|espirito|sagrado|missa|igreja|padre|bispo|fantasma|purgatório|purgatorio|céu|inferno|maldição|bênção|altar|absolv|culpa eterna|outro mundo/i;
  const limpa = t => String(t || '').replace(/\s+/g, ' ').trim();
  const fecha = t => { t = limpa(t); return t && !/[.!?…]$/.test(t) ? t + '.' : t; };
  /* sentença com tom velho sai; o resto da fala fica */
  const saneia = t => fecha(limpa(t).split(/(?<=[.!?])\s+/).filter(f => f && !BAN.test(f)).join(' '));

  /* falas reescritas: rotina e gente, sem o tom velho */
  const FALA = {
    'c:water': 'Água do poço, tirada cedo, antes da fila. A corda range, o balde bate na pedra e quem espera atrás finge não ter pressa.',
    'c:bandage': 'Pano fervido e dobrado ainda morno. Aperta, amarra e não olha muito, que olhar não fecha ferida.',
    'g:ervaMercado': 'Colhida de madrugada, com orvalho na barra da saia. Quem vende sabe o nome de cada folha e o preço de cada uma.',
    'g:presa': 'Presa limpa e furada para cordão. Criança usa no pescoço porque o pai caçou, e pai gosta de ser lembrado.',
    'g:pena': 'Pena de corvo, boa para remendar flecha e ruim para escrever carta. Quem acha guarda, porque pena inteira não se joga fora.',
    'g:residuo': 'Cinza fria recolhida do chão queimado, pesada para o tamanho. O comprador paga sem perguntar de onde veio, e quem vende não conta.',
    'g:sinoPartido': 'Bronze rachado, pesado e inútil para o que foi feito. Vale pelo metal: o fundidor pesa, desconta a rachadura e paga menos do que devia.',
    'k!:sac': 'Chave de ferro guardada no bolso de quem abre a porta antes de todo mundo e fecha depois. O turno é longo e a chave, mais ainda.',
    'k!:bad': 'Ferro pesado de fundição antiga, gasto de um lado só. Quem carregava subia a escada devagar, para não acordar a casa inteira.',
  };
  try {
    for (const k in FALA) if (V8.ITENS && V8.ITENS[k]) V8.ITENS[k][7] = FALA[k];
    if (WEAPONS.badalo) WEAPONS.badalo.desc = 'Ferro pesado de fundição antiga, gasto de um lado só. O fundidor não contou quem rachou a outra peça; dormia com esta ao lado da cama, para lembrar.';
    if (WEAPONS.bispoEspada) WEAPONS.bispoEspada.desc = 'Lâmina gravada com contas de quem devia. O dono perdoava dívida antes da briga, e cobrava depois, com juros.';
    if (ARMORS.malhaSineiro) ARMORS.malhaSineiro.desc = 'Anéis de bronze reaproveitado, fundidos de peças rachadas. Tine baixinho ao andar, e quem veste aprende a andar devagar.';
    if (ARMORS.vigilia) ARMORS.vigilia.desc = 'Placas sob pano preto, remendado nos cotovelos. Quem guarda a noite usa para não ser reconhecido de dia, e dorme de manhã com a roupa no corpo.';
    if (ARMORS.completa) ARMORS.completa.desc = 'Aço até o pé, fivelas que precisam de ajuda para fechar. Quem veste sozinho aprende a pedir ajuda sem parecer que pediu.';
    const pe = V8.PECAS || {};
    if (pe.joelheiras) pe.joelheiras[9] = 'Para quem trabalha ajoelhado ou cai muito. O couro guarda a marca dos dois.';
    if (pe.sininho) pe.sininho[9] = 'Sininho de cobre costurado na gola. Serve para achar criança, cabra e gente perdida no mato pelo barulho.';
  } catch (e) { console.warn('flavour humano tabelas', e); }

  const MEIO = {
    armas: [
      'O cabo guarda o formato de uma mão que trabalhou muito e descansou pouco. Quem a carregou antes afiava na pedra da soleira, comia com ela na cintura e dormia com ela ao alcance, porque na estrada o sono leve vale mais que a lâmina.',
      'Tem conserto de ferreiro apressado e remendo de quem não podia pagar outro. Já serviu para cortar corda, abrir lata, defender a porta e cavar terra dura, e cada uso deixou uma marca que o próximo dono vai herdar sem saber.',
      'Foi comprada com dinheiro juntado moeda a moeda, ou herdada de quem não voltou para buscar. Nas casas da ilha, arma assim não se empresta: emprestar é perder o amigo e a arma na mesma semana.'],
    vestes: [
      'O tecido guarda remendo sobre remendo, cada um de uma estação diferente. Quem costurou conhecia o corpo que vestia, media no olho e cobrava em comida, porque dinheiro na vila anda curto e fome, nunca.',
      'Cheira a fumaça de fogueira, couro molhado e estrada. Passou por invernos em que a família inteira dormia num quarto só, e a roupa de um servia de coberta para outro sem ninguém reclamar.',
      'As fivelas foram trocadas, o forro refeito e a barra baixada duas vezes. É peça de quem trabalha ao ar livre e volta para casa com o dia inteiro grudado no pano, para lavar no domingo se houver água.'],
    cura: [
      'Quem preparou aprendeu com a mãe, que aprendeu com a avó, errando em gente da família até acertar. Nada aqui é enfeite: é o que se faz enquanto se espera, com a mão firme e a conversa baixa para o ferido não se assustar.',
      'Guardado longe da umidade, embrulhado em pano limpo que só serve para isso. Na casa de quem cura, esse pano não lava louça, não seca mão e não vira trapo, porque uma vez faltou e alguém pagou caro.',
      'O cheiro é de erva amarga e pano fervido. Quem usa já viu ferida fechar devagar e pressa abrir outra, por isso trabalha sem correr e cobra depois, quando o doente já consegue discutir o preço.'],
    comida: [
      'Veio de uma mesa onde ninguém comia sozinho sem culpa. Carrega o trabalho de quem plantou, caçou ou guardou contra o inverno, contando os dias no dedo para a comida durar até a próxima colheita.',
      'Foi feito para viajar: dura, pesa pouco e não estraga fácil. Quem preparou provou um pedaço antes de embrulhar, como manda o costume, para ninguém dizer depois que a comida estava ruim.',
      'Na estrada, com o vento cortando e a fogueira longe, sabe menos a banquete e mais a promessa de continuar andando. Quem carrega comida assim já passou fome uma vez e não pretende passar de novo.'],
    'munição': [
      'Cada peça foi contada por quem sabia o preço de errar, porque o segundo tiro nem sempre existe e a flecha perdida não volta. Guardadas juntas, pesam pouco na bolsa e muito na hora de decidir gastá-las.',
      'Feitas à noite, depois do trabalho, com a família em volta da mesa aparando haste e amarrando pena. Criança ajuda, velho confere e quem vai caçar finge que não está com medo de errar.',
      'O ferreiro cobra por dúzia e entrega onze quando pode. Quem compra confere na frente dele, sem vergonha, porque amizade na vila não dispensa contagem.'],
    'ofício': [
      'É coisa de trabalho honesto, do tipo que passa de mão em mão sem perder o valor, porque sempre haverá cerca quebrada, rede rasgada ou inverno chegando. Ferramenta boa conhece o dono pelo calo, e esta já conheceu mais de um.',
      'O cabo foi trocado, a ponta refeita e o nome do primeiro dono ainda está riscado onde a mão não alcança. Quem herda ferramenta assim herda também a obrigação de não fazer serviço porco com ela.',
      'Comprada na feira depois de muita pechincha, ou feita em casa com sobra de outro serviço. Serve para o que foi feita e para mais três coisas que ninguém admite, até precisar.'],
    mercadoria: [
      'Já foi moeda antes de ser coisa, e voltará a ser moeda nas mãos certas. Nos mercados da ilha tudo se pesa duas vezes: uma na balança e outra na história que o vendedor conta para segurar o preço.',
      'Quem vendeu precisava do dinheiro naquela semana, não na outra, e o comprador sabia. Por isso o preço saiu menor, e os dois fingiram que foi amizade.',
      'Guardado em saco, caixa ou pano, longe de rato e de parente. Coisa de valor na vila não fica à vista: fica onde só o dono sabe, e o dono conta para uma pessoa só, geralmente tarde demais.'],
    'missão': [
      'Não é seu, ainda que esteja na sua bolsa, e é por isso que pesa. Alguém espera isto de volta, conta os dias e já ensaiou o que vai dizer se você demorar mais um pouco.',
      'Quem entregou isto olhou nos seus olhos antes de soltar. Não foi confiança cega: foi falta de opção, que na ilha é a forma mais comum de confiança.',
      'Carregar isto muda o caminho: tem porta que abre, gente que pergunta e gente que finge não ver. Devolver no prazo vale mais que o objeto, porque palavra cumprida ainda compra fiado.'],
  };
  const FIM = [
    ' Quem carrega, carrega também quem veio antes.',
    ' O próximo dono vai herdar as marcas junto.',
    ' Nada aqui foi feito para durar sozinho; durou porque cuidaram.'];
  const hash = t => { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return Math.abs(h); };
  V8.flavour = function (it, lore) {
    let base = saneia(lore || it.d || '');
    const nome = limpa(it.nome).split(', ')[0];
    if (!base) base = 'Já teve dono, e o dono teve motivos para guardar ' + nome.charAt(0).toLowerCase() + nome.slice(1) + ' até o fim.';
    if (base.split(' ').length >= 42) return base;
    const lista = MEIO[it.cat] || MEIO.mercadoria;
    const h = hash((it.key || it.k || nome) + '');
    return base + ' ' + lista[h % lista.length] + FIM[h % FIM.length];
  };
  /* ficha antiga: mesmo parágrafo, e o sininho perde o aviso velho */
  const _fi = V8.ficha;
  if (_fi) V8.ficha = function (it) {
    let h = _fi(it);
    h = h.replace(/tine perto do que não é gente/gi, 'tine quando quem usa se mexe no mato');
    return h.replace(/<p class="fl">([\s\S]*?)<\/p>/, (m, g) =>
      '<p class="fl">' + V8.flavour(it, g.replace(/<[^>]+>/g, '')) + '</p>');
  };
  console.log('flavour humano: rotina e historia, sem sino nem nevoa');
}
