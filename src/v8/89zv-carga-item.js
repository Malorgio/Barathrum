/* ---------- V8.89zv — A PASSAGEM QUE MOSTRA UM ITEM ----------
   Às vezes, em vez da cidade, a passagem mostra uma coisa que saiu dela: a peça no centro, o nome no topo, de quem foi embaixo.
   A peça é a do próprio jogo, fotografada grande na hora. */
{
  const DE={Aldermere:['w:espada','w:lanca','w:arco','w:mangual','w:foice'],Ferrugal:['w:machado','w:maca','w:besta','w:facao','p:anFerreiro','w:casteloMachado'],Aurelia:['w:alabarda','w:bispoEspada','p:anGuarda','w:montanhaLanca'],Derradeira:['w:pa','p:anCoveiro','p:peCinza','p:diLuto'],Ukhumar:['p:peSal','p:diRainha','p:anMula'],Salmoura:['p:anRemo','p:peSal','p:anParteira'],Hrafnvik:['p:anNoiva','w:montanhaLanca','p:anVerdugo'],'Vila do Nevoeiro':['w:bordao','p:diPeregrino','p:anMula'],'A província':['w:bordao','p:diPeregrino','p:anMendigo','w:adaga','p:peCulpa']};
  const PS=document.getElementById('pas'),E=V8.estudio,css=document.createElement('style');css.textContent=`
  #pas .peca{display:none}#pas.item .foto{filter:brightness(.10) saturate(.4) blur(6px)}#pas.item .som{background:radial-gradient(ellipse at 50% 46%,rgba(70,56,40,.42),rgba(6,5,5,.90) 62%)}
  #pas.item .peca{display:block;position:absolute;left:50%;top:47%;height:52vh;width:52vh;transform:translate(-50%,-50%);object-fit:contain;filter:drop-shadow(0 2.4vh 2.6vh rgba(0,0,0,.85))}
  #pas.item h1{left:0;right:0;top:7.5vh;text-align:center;font-size:5.6vh}
  #pas.item h2,#pas.item.hist h2{left:50%;top:auto;bottom:11vh;transform:translateX(-50%);width:min(62vw,104vh);text-align:center;font:400 2.35vh/1.5 Alegreya,serif;border-top:0;padding-top:0}
  #pas.item .segue{left:0;right:0;text-align:center;bottom:5vh}`;document.head.appendChild(css);
  const im=new Image();im.className='peca';im.alt='';PS.insertBefore(im,PS.querySelector('h1'));
  const FO={},vez={};let n=0;const texto=k=>{const[a,b]=k.split(':');return a==='w'?WEAPONS[b]&&[WEAPONS[b].name,WEAPONS[b].desc]:V8.PECAS[b]&&[V8.PECAS[b][0],V8.PECAS[b][9]];};
  /* a leitura pede o texto antes: aqui só se troca o que ela mostra */
  const _l=V8.lePassagem;V8.lePassagem=function(nome){PS.classList.remove('item');_l.apply(this,arguments);const L=DE[nome];if(!L||!E||++n%3!==0)return;const k=L[vez[nome]=((vez[nome]??(Math.random()*L.length|0))+1)%L.length],t=texto(k);if(!t||!E.FAB[k])return;
    try{im.src=FO[k]||(FO[k]=E.fotografa(k,900));}catch(e){console.warn('carga item',k,e);return;}PS.classList.add('item','hist');PS.querySelector('h1').textContent=t[0];PS.querySelector('h2').textContent=t[1];};
  V8.cargaItem={DE,FO};
}
