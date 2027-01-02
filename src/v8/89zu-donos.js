/* ---------- V8.89zu — DE QUEM FOI ----------
   Cada arma e armadura teve dono. Três linhas: de onde veio, de quem foi, o que ficou por resolver. */
{
  const W={
   adaga:'Ferro de Aldermere, amolado até afinar.|Foi de uma cozinheira que nunca a usou fora da cozinha, menos uma vez.|Ela confessou a carne que faltou, não a faca.',
   espada:'Distribuída em Aldermere antes de cada inverno, nunca devolvida igual.|O último dono pediu para ficar na retaguarda, e ficou.|Foi o único da fila a voltar, e ninguém lhe perguntou nada.',
   machado:'Barba longa de Ferrugal, feita para enganchar escudo.|Dois irmãos dividiam o cabo, um turno cada.|O mais novo desceu no turno do outro.',
   maca:'Sete asas de Ferrugal, uma mais gasta.|O capataz batia sempre com a mesma, para poder jurar que as outras estavam limpas.|Jurou.',
   lanca:'A travessa é para o javali não subir pela haste.|O miliciano a fincou na porta da própria casa e mandou a família não sair.|Obedeceram até a primavera.',
   arco:'Teixo de Aldermere, com casca de um lado.|A caçadora prometeu ao pai nunca atirar em nada com cria.|A flecha que falta na conta é a da promessa.',
   besta:'Guincho, paciência e um buraco. Ferrugal.|Montada para que um homem fraco matasse um forte.|O homem fraco virou forte, e dormia de costas para a parede.',
   funda:'Couro de cabra e dois cordões.|O pastor acertava lobo a cinquenta passos.|A pedra que lhe pesou acertou o que ele achou que era lobo.',
   foice:'Dente miúdo, corta puxando.|A dona segou o campo do vizinho na noite em que ele adoeceu, e disse que foi favor.|Ele sarou e não teve o que colher.',
   forcado:'Dois dentes, um mais novo.|O antigo ficou na coxa do cobrador.|A aldeia toda disse que foi o feno.',
   machadoLenha:'Derrubou casa, galinha e uma porta.|A porta era da igreja, e havia gente dos dois lados.|O lenhador pagou a porta.',
   martelo:'A cabeça já trocou de cabo seis vezes.|Cada ferreiro jurou ao anterior não fazer corrente.|O quinto fez.',
   pa:'Derradeira. A única ferramenta que nunca perde trabalho.|O coveiro cobrava dos ricos e enterrava os pobres de graça.|Os de graça ele enterrava mais raso.',
   enxada:'A terra afiou, o dono não.|Trabalhou trinta anos num campo que julgava herdado.|O papel dizia outro nome, e ele sabia ler.',
   bordao:'Cabaça e concha de um mar distante.|O peregrino andou para pagar a pena de outro, por dinheiro.|O outro morreu perdoado; ele ainda anda.',
   mangual:'Bateu trigo por quarenta anos em Aldermere.|Na fome, o dono trancou o celeiro e ficou do lado de dentro.|Os vizinhos perdoaram. As crianças deles, não.',
   alabarda:'Guarda de portão em Aurelia: estoca, corta e puxa.|O guarda tinha ordem de não abrir, e a mulher dele estava do lado de fora.|Cumpriu a ordem.',
   facao:'Peso na ponta, para cipó e osso.|O caçador guiava fugidos pela mata de Ferrugal e nunca aceitou moeda deles.|Aceitou dos outros.',
   bispoEspada:'O nome está gravado, e o fio gasto de um lado só: nunca virou a mão.|O bispo absolvia antes do golpe, para não carregar o morto.|Quem o absolveu não apareceu.',
   casteloMachado:'Abre placa como abre lenha. Ferrugal.|O carcereiro-mor tinha a chave de todas as celas e uma lista de quem era inocente.|A lista foi achada no cabo.',
   montanhaLanca:'Folha estreita, de fila longa.|A fila subiu a serra com cem homens que juraram não largar uns aos outros.|A corda que os prendia foi cortada por dentro.',
   flambergue:'Lâmina em ondas, forjada em Aurelia para duas mãos.|Um guarda-costas a comprou para nunca mais ter medo, e pagou com o nome do patrão.|Deixou de ter medo na mesma noite.',
   machadoLenhador:'Quarenta riscos, de cinco em cinco. Não são árvores.|Ambrósio riscava um a cada vez que prometia parar.|O último está pela metade.'};
  const A={
   couro:'Fervido em cera, seco no corpo do dono. Aurelia.|O dono engordou, e a couraça passou ao filho.|O filho não voltou, e o pai a vestiu para o enterro, aberta nas costas.',
   malha:'Quinze quilos até o joelho. Ferrugal.|Cada anel fechado por uma criança da oficina, que tinha os dedos do tamanho certo.|Há um anel menor, no lugar do coração, que não segura nada.',
   placa:'Da cabeça à canela, com viseira em bico para a lança escorregar.|O cavaleiro jurou não a tirar até vingar o irmão.|Morreu de velho, dentro dela.',
   mantoPele:'Cheiro de caça e fumaça.|O dono matou a loba e criou os filhotes.|O manto é da loba. O rasgão é dos filhotes.',
   couroRef:'Hrafnvik. Tira por tira, amarrado molhado e seco ao vento.|A esposa deu os nós, um por ano fora.|Há doze nós, e ele ficou fora nove.',
   malhaSineiro:'St. Cuthbert. Tine baixo ao andar.|O sineiro fundiu o bronze rachado para não ter de contar quem o rachou.|Dormia com ela, para lembrar.',
   placaEnferrujada:'Ficou anos num cofre úmido. Ainda fecha.|Foi escondida para não ser vendida, e a família passou fome ao lado dela.|O cofre tinha a chave na porta.',
   armaduraBispo:'Filete de latão e capa cor de vinho.|O bispo a mandou fazer com o dinheiro do poço.|A aldeia bebeu da vala. Ele não pediu a armadura de volta.',
   couracaOgro:'Pesada como o dono era.|Quem o abateu contou três golpes na taverna e onze no confessionário.|Ele estava dormindo.',
   cacador:'Verde de mata fechada.|O caçador a tingiu para o filho não o ver partir.|O filho viu, e não chamou.',
   mantoNeve:'Pele branca da montanha.|O dono deu metade ao companheiro na primeira noite.|Na segunda, tomou de volta.'};
  const poe=(T,L)=>{for(const k in L)if(T[k]){T[k].desc=L[k].split('|').join(' ');T[k].dono=1;}};poe(WEAPONS,W);poe(ARMORS,A);
}
