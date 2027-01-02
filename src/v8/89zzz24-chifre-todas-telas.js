/* ---------- CHIFRE DO CHAMADO DA QUIMERA EM TODAS AS TELAS (30/12, branch Muse) ----------
   O 89zzz11 renomeou e desenhou o chifre, mas "Apito da quimera" ainda
   aparecia (cinto da mochila) e o ícone quebrava. Causa: o mapa de desenho
   dos consumíveis (89ld, V8.coisas.de) foi montado ANTES do 89zzz11 e
   guardou o nome velho; o 89zzz11 apagou o desenho velho do LV, então o
   retrato do item procurava um desenho que não existe mais, falhava e o
   slot caía no rótulo de texto. Este módulo tardio reaponta tudo:
   desenho, nome na ficha/mochila/cinto/loja/aviso e qualquer texto velho
   já pintado na tela. Mecânica igual: tocar chama, tocar de novo manda. */
chifreTodasTelas:{
  const NOME='Chifre do Chamado da Quimera',VELHO='Apito da quimera',K='k:con_apQuimera';
  const aplica=()=>{
    if(typeof KIT_NAME!=='undefined')KIT_NAME.con_apQuimera=NOME;
    const IT=(typeof V8!=='undefined'&&V8.ITENS)||(typeof IT!=='undefined'?IT:null);
    if(IT&&IT[K]){
      IT[K][1]=NOME;
      IT[K][7]='Chifre curvo de carneiro, faixas de bronze e cordão de couro. Três vozes respondem quando ele toca.';
    }
    if(typeof V8!=='undefined'&&V8.coisas){
      /* desenho: o mapa dos consumíveis passa a apontar para o chifre novo;
         o nome velho vira apelido do mesmo desenho (chão/drop antigos) */
      if(V8.coisas.de)V8.coisas.de[K]=NOME;
      const LV=V8.coisas.LV;
      if(LV&&LV[NOME])LV[VELHO]=LV[NOME];
    }
    if(typeof V8!=='undefined'&&V8.nomeDe&&!V8.nomeDe.__chifre){
      const o=V8.nomeDe;
      V8.nomeDe=function(k){return k===K?NOME:o.apply(this,arguments);};
      V8.nomeDe.__chifre=true;
    }
  };
  aplica();
  /* texto velho já pintado em qualquer tela (cinto, ficha, loja, aviso) */
  const varre=()=>{
    if(!document.body)return;
    const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    let n;while((n=w.nextNode())){if(n.nodeValue&&n.nodeValue.includes(VELHO))n.nodeValue=n.nodeValue.split(VELHO).join(NOME);}
    document.querySelectorAll('[aria-label],[title]').forEach(e=>{
      for(const a of['aria-label','title']){const v=e.getAttribute(a);if(v&&v.includes(VELHO))e.setAttribute(a,v.split(VELHO).join(NOME));}
    });
  };
  if(typeof MutationObserver!=='undefined'&&document.body){
    let pendente=false;
    new MutationObserver(()=>{if(pendente)return;pendente=true;setTimeout(()=>{pendente=false;aplica();varre();},120);})
      .observe(document.body,{childList:true,subtree:true,characterData:true});
  }
  setInterval(()=>{aplica();varre();},4000);
  console.log('chifre: nome e desenho reapontados em todas as telas');
}
