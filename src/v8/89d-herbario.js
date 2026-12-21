/* ---------- V8.29 — HERBÁRIO (botânica, fase 5) ----------
   As doze espécies do chão entram no bestiário, em três degraus:
   1 forma (olhou ou colheu) · 2 nome (colheu três vezes) · 3 efeito e perigo (alguém ensinou).
   O que se sabe muda o jogo: sem o nome, a planta é só a forma; sem o perigo,
   a salsa-do-afogado e a orelha-fria passam pelas irmãs, no chão, na mochila e na banca.
   Ensinam: Dona Quitéria, Mestra Iria e Ymra, cada uma o que conhece, com a planta na mão. */
herbario:{
  const FL=V8.flora,eco=V8.eco;if(!FL||!eco){console.warn('herbário sem flora');break herbario;}
  const SP=Object.fromEntries(FL.SP.map(s=>[s[0],s])),IDS=FL.SP.map(s=>s[0]);
  /* [rótulo da forma, forma, efeito, perigo, hora] */
  const H={
    fechaCedo:['Flor amarela rente ao chão','Flor amarela de cinco pétalas, rente ao chão. Abre com o dia e fecha antes de escurecer.','Crua, não faz nada no corpo, mas avisa o tempo: se fechou de dia, vem tempestade. Em chá, acalma a tosse.','Nenhum que se conheça. Quem confia demais nela já tomou chuva.','de dia; fecha à noite e antes da tempestade'],
    melDeSino:['Campânula roxa','Campânula roxa pendendo como sino, numa haste comprida. A abelha entra e sai cheia.','Doce. Mastigada, engana a fome por um tempo. Com mel e cera, fecha ferida.','Engana a fome, não alimenta. Quem vive dela emagrece contente.','de dia'],
    brancaDeCova:['Flor branca entre as covas','Flor branca de pétala grossa. De dia é um botão cinzento; só abre de madrugada.','Crua, dá sono leve. Fervida, faz dormir fundo e acordar devagar.','Dobrada, o sono não solta. Não se dá a quem já está fraco.','só de madrugada'],
    amarga:['Folha serrilhada escura','Folha serrilhada, verde-escura, em tufo baixo. O cheiro fecha a garganta.','Crua, dá náusea. Fervida, baixa a febre.','Em estômago vazio, a febre baixa e o resto vai junto. E a plantação tem dono.','a qualquer hora'],
    panoVerde:['Folha larga e macia','Folha larga e macia como pano molhado, rente à água.','Posta na ferida, estanca pouco, mas o corte não apodrece debaixo dela.','Nenhum. Só não pare de procurar quem costure.','a qualquer hora'],
    salsaAgua:['Talo oco de folha recortada','Talo oco, verde por inteiro, folha recortada. Cheira a água limpa.','Boa de comer. Mastigada, limpa a sede ruim de água parada.','Ela mesma, nenhum. O perigo é a irmã que cresce do lado: talo manchado, cheiro de lodo.','a qualquer hora'],
    salsaAfogado:['Talo oco de folha recortada','Talo oco com manchas escuras, folha recortada. Cheira a lodo, não a água.','Veneno. Na boca, trava a língua; na barriga, para o peito. Fervida em gordura, vira veneno de lâmina.','Cresce ao lado da salsa-d\'água e engana quem colhe com pressa. Olhe o talo e cheire antes.','a qualquer hora'],
    orelhaViuva:['Cogumelo pardo em leque','Cogumelo pardo em leque, preso ao tronco morto, com anel no pé.','Comida. Em sopa, rende.','Ela não. A irmã sem anel, que nasce junto, sim.','no dia depois da chuva'],
    orelhaFria:['Cogumelo pardo em leque','Cogumelo pardo em leque, sem anel no pé. A seiva escurece no corte. Prefere a sombra.','Veneno lento. Não mata no dia; mata no terceiro. Fera que come, deita.','Por cima, é igual à orelha-de-viúva. Vire e procure o anel.','no dia depois da chuva'],
    raizFerro:['Raiz cinzenta e dura','Raiz cinzenta e dura que racha a pedra da encosta, com poucas folhas por cima.','Amarga crua. Ralada e fervida, dá fôlego para subir e correr.','Cobra do coração. Duas no mesmo dia e o peito bate fora do compasso.','a qualquer hora'],
    resina:['Lágrima âmbar no pinho','Gota âmbar escorrida na casca do pinho velho. Gruda nos dedos.','Cola, acende e perfuma. Com cera e pano, vira vela, tocha ou incenso.','Nenhum, fora o fogo, que ela pega fácil demais.','a qualquer hora'],
    palida:['Flor sem cor entre as pedras','Flor quase transparente entre as pedras do círculo. Só três por estação.','Dizem que quem a usa vê através da névoa.','A névoa vê de volta. Ymra não diz o resto.','de madrugada; três por estação']};
  /* as parecidas: até saber o perigo, a venenosa se passa pela irmã */
  const GEMEA={salsaAfogado:'salsaAgua',orelhaFria:'orelhaViuva'},PAR={...GEMEA,salsaAgua:'salsaAfogado',orelhaViuva:'orelhaFria'};
  const grau=id=>{const v=(V8.floraVista||{})[id]||0;return Math.max(eco.know['h:'+id]||0,v>=1?1:0,v>=3?2:0);};
  const verdadeiro=id=>SP[id][1];
  const nome=id=>{const g=grau(id),t=GEMEA[id];if(t&&g<3)return g>=2?verdadeiro(t):H[t][0];return g>=2?verdadeiro(id):H[id][0];};
  const forma=id=>{const t=GEMEA[id];return t&&grau(id)<3?H[t][1]:H[id][1];};
  V8.floraNome=nome;V8.floraForma=forma;V8.herbGrau=grau;
  const aprende=(id,n,aviso)=>{const k='h:'+id,a=grau(id);V8.saber(k,n);const b=grau(id);if(b>a&&aviso&&started)flashPrompt(aviso(b));return b>a;};
  V8.floraOlhou=id=>aprende(id,1,()=>'Herbário: uma forma nova anotada — '+V8.tecla('bestiario')+'.');
  /* a colheita devolve um pedaço da mensagem: o que o herbário ganhou */
  V8.floraColheu=(id,vis)=>{const k=(eco.know['h:'+id]||0);if(vis===1&&k<1){V8.saber('h:'+id,1);return' Anotada no herbário ('+V8.tecla('bestiario')+').';}if(vis===3&&grau(id)===2&&k<2)return'. Agora você a reconhece de longe.';return'';};
  /* a mochila, a banca e o chão usam o nome que você sabe */
  for(const id of IDS){const it=V8.ITENS['g:'+id];if(it)Object.defineProperty(it,1,{get:()=>nome(id),configurable:true});if(GOODS[id])Object.defineProperty(GOODS[id],'name',{get:()=>nome(id),configurable:true});}

  /* ---- quem ensina ---- */
  const MESTRAS={
    quiteria:{sabe:['fechaCedo','melDeSino','brancaDeCova','amarga','panoVerde','salsaAgua','salsaAfogado'],preco:0,gesto:'(Esfrega entre os dedos e cheira.) ',nao:'Isso é coisa de pedra e de tronco podre. Pergunta à moça de verde, lá nas pedras.',fica:'Essa fica comigo. É o preço.'},
    iria:{sabe:['amarga','panoVerde','salsaAgua','salsaAfogado','melDeSino','resina','raizFerro'],preco:10,gesto:'(Corta com a unha e olha o talo contra a luz.) ',nao:'Isso não entra na minha bancada. A Quitéria sabe, se estiver de boa vontade.',fica:'Dez cobres. Saber custa menos que enterrar.'},
    ymra:{sabe:['orelhaViuva','orelhaFria','raizFerro','resina','palida','fechaCedo','brancaDeCova'],preco:0,gesto:'(Espera o vento terminar antes de falar.) ',nao:'Essa nasce perto demais das casas. Quem sabe é a velha da capela.',fica:'Deixa na pedra. A pedra também aprende.'}};
  const ensina=(q,id)=>{const M=MESTRAS[q],g=grau(id);if(g>=3)return'Você já sabe o que ela é. Vai ficar me ouvindo repetir?';
    if(!M.sabe.includes(id))return M.nao;if(M.preco&&player.coins<M.preco)return'Dez cobres. Volta quando tiver.';
    if(M.preco)player.coins-=M.preco;else player.goods[id]=Math.max(0,(player.goods[id]||0)-1);
    V8.saber('h:'+id,3);if(PAR[id]&&M.sabe.includes(PAR[id]))V8.saber('h:'+PAR[id],3);V8.lembra(q,'mostrou uma erva',.3);gainXp(12);
    const t=GEMEA[id],antes=t?'Não é '+verdadeiro(t).toLowerCase()+'. ':'';
    flashPrompt('Herbário: '+verdadeiro(id)+' — efeito e perigo anotados.');
    return M.gesto+antes+'Isso é '+verdadeiro(id).toLowerCase()+'. '+H[id][2]+' '+H[id][3]+(M.preco?'':' '+M.fica);};
  V8.falaExtra.push((q,m,v,C,de)=>{if(!MESTRAS[q])return;const tem=IDS.filter(id=>(player.goods[id]||0)>0);if(!tem.length)return;
    C.splice(Math.max(0,C.length-1),0,['Mostrar uma erva',()=>{if(m.a<=-3)return de('Não ensino a quem eu não quero ver.');
      const L=tem.map(id=>[nome(id)+' ('+player.goods[id]+')'+(grau(id)>=3?' — já sabe':''),()=>de(ensina(q,id))]);L.push(['Deixa para depois',()=>de('Quando quiser.')]);
      openChoice({quiteria:'Dona Quitéria',iria:'Mestra Iria',ymra:'Ymra'}[q],'Estende a mão e espera.',L,{social:true});}]);});

  /* ---- a página do herbário dentro do bestiário ---- */
  const ROT=['Você ainda não reparou nela.','forma · grau 1 de 3','nome · grau 2 de 3','efeito e perigo · grau 3 de 3'];
  const EST={degelo:'degelo',colheita:'colheita',cinzas:'cinzas',inverno:'inverno'};
  const modelo=k=>{const e=FL.ESP.find(e=>e.id===k.slice(2)),g=new THREE.Group(),geo=e.im.geometry;geo.computeBoundingBox();const b=geo.boundingBox,m=new THREE.Mesh(geo);
    const s=1/Math.max(.05,b.max.y-b.min.y);m.scale.setScalar(s);m.position.y=-b.min.y*s;m.position.x=-(b.min.x+b.max.x)/2*s;m.position.z=-(b.min.z+b.max.z)/2*s;g.add(m);return[g,1,1.05];};
  const quem=id=>Object.entries(MESTRAS).filter(([,M])=>M.sabe.includes(id)).map(([q])=>({quiteria:'Dona Quitéria',iria:'Mestra Iria',ymra:'Ymra'})[q]);
  V8.bestExtra=k=>{if(!/^h:/.test(k))return null;const id=k.slice(2),g=grau(id),s=SP[id];
    return{grau:g,oculto:!g&&!!GEMEA[id],nome:g?nome(id):'—',rot:g?['','forma','nome','efeito'][g]:'',ficha:el=>{
      const L=(t,ok,txt,fal)=>'<dt>'+t+'</dt><dd'+(ok?'>'+txt:' class="x">'+fal)+'</dd>';
      const est=s[3]?s[3].map(x=>EST[x]||x).join(', '):'o ano todo',dur=id==='resina'||id==='raizFerro'?12:2;
      el.innerHTML='<img alt="" '+(g?'':'class="v" ')+'src="'+V8.gravura(k,modelo)+'"><div><h3>'+(g?nome(id):'Sem nome ainda')+'</h3><div class="g">'+ROT[g]+'</div><dl>'+
        L('Forma',g>=1,forma(id),'Olhe de perto, ou colha uma.')+
        L('Onde e quando',g>=2,s[10][0].toUpperCase()+s[10].slice(1)+'. Estação: '+est+'. Colhe-se '+H[id][4]+'.','Colha mais vezes para reconhecer de longe.')+
        L('O que vale',g>=2,'Perto de '+s[7]+' cobres na feira. Fresca, dura '+dur+' dias.','Ainda não sabe o que pedir por ela.')+
        L('Efeito',g>=3,H[GEMEA[id]&&g<3?GEMEA[id]:id][2],'Mostre a quem sabe: '+quem(id).join(', ')+'.')+
        L('Perigo',g>=3,H[id][3],'Ninguém lhe disse. Isso também é um aviso.')+'</dl></div>';}};};
  V8.BEST_LIS.push(['Plantas',IDS.map(id=>'h:'+id)]);
}
