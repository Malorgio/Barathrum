/* HUD 38: massa, numeros inteiros, vazias translucidas.
   Revisao 31/12 (captura hud38-ainda-massa): casas 6-9 do cinto
   seguiam opacas e os numeros 9/0/-/ = sumiam sob a massa no
   canto inferior direito. Cinto vazio e .nada direto na barra12 e
   cinto com item zerado e .fim: os dois entram na translucidez.
   A barra ganha camada propria acima dos vazamentos de tela
   fechada e os numeros vao por cima de tudo na barra. #pas fora
   de carta de item some inteiro em jogo, emblema incluso. */
(function(){
 if(window.__hud38)return;window.__hud38=true;
 var st=document.createElement('style');st.id='hud-massa-numeros-38';
 st.textContent=
  'html body #hx .barra12{bottom:calc(var(--u)*4.2)!important;overflow:visible!important;z-index:40!important;isolation:isolate}'+
  'html body #hx .barra12>.nada,html body #hx .barra12>.fim,html body #hx .barra12>.casa-vazia,html body #hx .barra12>*:has(>.sl.nada){background:rgba(8,7,6,.34)!important;box-shadow:inset 0 0 0 1px rgba(226,212,178,.34),0 0 0 1px rgba(0,0,0,.42)!important}'+
  'html body #hx .barra12 .sl.nada{background:transparent!important;box-shadow:none!important}'+
  'html body #hx .barra12 kbd{color:rgba(243,234,214,.96)!important;text-shadow:0 1px 2px #000,0 0 6px #000,0 0 3px #000!important;opacity:1!important;z-index:9!important;pointer-events:none}'+
  'body.playing #pas:not(.item.on){display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}'+
  'body.playing #pas canvas,body.playing #pas .lz,body.playing .embl{display:none!important}'+
  '#hx .barra12 .alm,#hx .barra12 .mt{overflow:hidden!important}#hx .barra12 .alm .lz,#hx .barra12 .alm small{display:none!important}';
 (document.head||document.documentElement).appendChild(st);
 if(window.V8ui)V8ui.porUltimo(st);else setInterval(function(){if(st.parentNode&&st.parentNode.lastElementChild!==st)st.parentNode.appendChild(st);},1200);
 console.log('hud38: massa fora, numeros 9/0/-/= por cima, cinto vazio/fim translucido');
})();
