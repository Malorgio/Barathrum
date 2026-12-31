/* ---------- JOGAR FORA E FLAVOUR EM PARÁGRAFO (Felipe, 29/12) ----------
   Código apenas: reusa a mochila, as fontes e os botões que já existem.
   Jogar fora some com a coisa (não larga no chão); flavour vira um parágrafo
   inteiro para todo item, a partir da fala que o item já tinha. */
jogarFora:{
  if(!V8.bolsa||!V8.tiraItem){console.warn('jogar fora sem mochila');break jogarFora;}
  const limpa=t=>String(t||'').replace(/\s+/g,' ').trim();
  const fecha=t=>{t=limpa(t);return t&&!/[.!?…]$/.test(t)?t+'.':t;};
  /* um parágrafo só, sempre: a fala antiga abre, e o resto conta de onde a
     coisa veio, o que o vale faz dela e o que ela cobra de quem a carrega */
  const MEIO={
   armas:'Foi feita para a mão de alguém que esperava voltar para casa, e as marcas no cabo dizem que nem sempre voltou; nas estradas da ilha, uma arma assim vale menos pelo fio do que pela coragem de quem a ergue quando a névoa fecha o caminho e o sino cala.',
   vestes:'Passou por invernos, fogueiras e chuvas que apagaram nomes melhores, e ainda guarda no tecido o cheiro de fumaça, couro e estrada; quem a veste não compra glória, compra mais uma noite inteira entre o frio do vale e a pele, que é a moeda mais antiga desta terra.',
   cura:'Quem preparou isto aprendeu com quem já tinha perdido alguém por demora, e por isso nada aqui é enfeite: é o que se faz enquanto se espera, com a mão firme e a reza curta, sabendo que na ilha a ferida fecha devagar e a pressa costuma abrir outra.',
   comida:'Veio de uma mesa onde ninguém comia sozinho sem culpa, e carrega o trabalho de mãos que plantaram, caçaram ou guardaram contra o inverno; comido na estrada, com o vento cortando e a fogueira longe, sabe menos a banquete e mais a promessa de continuar andando.',
   'munição':'Cada peça foi contada por alguém que sabia o preço de errar, porque no vale o segundo tiro nem sempre existe e o primeiro ecoa longe demais; guardadas juntas, pesam pouco na bolsa e muito na consciência de quem decide quando gastá-las.',
   'ofício':'É coisa de trabalho honesto, do tipo que passa de mão em mão sem perder o valor, porque sempre haverá cerca quebrada, rede rasgada ou inverno chegando; os velhos dizem que ferramenta boa conhece o dono pelo calo, e esta já conheceu mais de um.',
   mercadoria:'Já foi moeda antes de ser coisa, e voltará a ser moeda nas mãos certas, pois nos mercados da ilha tudo se pesa duas vezes: uma na balança e outra na história que o vendedor conta; quem compra sem ouvir a história paga o dobro sem saber.',
   'missão':'Não é seu, ainda que esteja na sua bolsa, e é exatamente por isso que pesa: há lugares na ilha que emprestam as suas coisas aos vivos só para ver se eles devolvem, e a névoa, que não esquece nada, anota cada nome que passa carregando o que não lhe pertence.'};
  const FIM=' Carregá-lo é aceitar um pedaço dessa história; largá-lo, também.';
  V8.flavour=function(it,lore){
    let base=fecha(lore||it.d||'');
    const nome=limpa(it.nome).split(', ')[0];
    if(!base)base='Dizem que '+nome.charAt(0).toLowerCase()+nome.slice(1)+' já teve dono, e que o dono teve motivos.';
    if(base.split(' ').length>=42)return base;
    return base+' '+(MEIO[it.cat]||MEIO.mercadoria)+FIM;
  };
  /* a ficha antiga (V8.ficha) ganha o mesmo parágrafo */
  const _fi=V8.ficha;
  if(_fi)V8.ficha=function(it){
    const h=_fi(it);
    return h.replace(/<p class="fl">([\s\S]*?)<\/p>/,(m,g)=>'<p class="fl">'+V8.flavour(it,g.replace(/<[^>]+>/g,''))+'</p>');
  };
  /* ---- jogar fora: some, não pousa no chão ---- */
  V8.jogaFora=function(it,n){
    if(!it)return false;
    if(it.cat==='missão'){flashPrompt('Isso fica com você.');return false;}
    n=Math.min(n||it.n,it.n);
    if(!V8.tiraItem(Object.assign({},it),n))return false;
    if(V8.cinto)for(const c of V8.cinto)if(c.k===it.k&&!(V8.ITENS[it.k]&&V8.conta(it.k)>0))Object.assign(c,V8.slotCinto(null));
    flashPrompt('Jogou fora: '+it.nome+(n>1?', '+n:'')+'.');
    return true;
  };
  /* ---- na mochila nova: botão no rodapé existente, flavour na ficha ---- */
  let conf=null;
  const arranja=()=>{
    const mz=document.querySelector('.mz');if(!mz)return;
    const se=mz.querySelector('.gr .c.se'),key=se&&se.dataset.k;
    const it=key&&V8.bolsa().find(i=>i.key===key);
    const lo=mz.querySelector('.fi .lo');
    if(it&&lo&&lo.dataset.fl!==it.key){
      lo.dataset.fl=it.key;
      lo.textContent=V8.flavour(it,lo.textContent);
      lo.classList.toggle('mi',lo.textContent.length>240);
    }
    let fo=mz.querySelector('.fo');
    if(!fo){fo=document.createElement('div');fo.className='fo';mz.appendChild(fo);}
    let b=fo.querySelector('[data-joga]');
    if(!it||it.cat==='missão'){if(b)b.remove();conf=null;return;}
    if(!b){b=document.createElement('button');b.dataset.joga='1';fo.appendChild(b);}
    const rot=conf===it.key?'Confirmar jogar fora':(it.n>1?'Jogar fora ('+it.n+')':'Jogar fora');
    if(b.textContent!==rot)b.textContent=rot;
    b.onclick=()=>{
      if(conf!==it.key){conf=it.key;b.textContent='Confirmar jogar fora';return;}
      conf=null;V8.jogaFora(it,it.n);renderEquip();
    };
    let b1=fo.querySelector('[data-joga1]');
    if(it.n>1){
      if(!b1){b1=document.createElement('button');b1.dataset.joga1='1';b1.textContent='Jogar um fora';fo.appendChild(b1);}
      b1.onclick=()=>{conf=null;V8.jogaFora(it,1);renderEquip();};
    }else if(b1)b1.remove();
  };
  const _re=renderEquip;
  renderEquip=function(){_re.apply(this,arguments);try{arranja();}catch(e){console.warn('jogar fora',e);}};
  /* a ficha troca ao passar o olho: acompanha sem redesenhar a tela */
  new MutationObserver(()=>{try{arranja();}catch(e){}}).observe(document.body,{childList:true,subtree:true});
}
