/* ---------- TREZE CASAS (pedido de Felipe, 31/12/2026) ----------
   A ficha (C) mostra 13 casas no lugar do boneco 3D. Das peças que você escolhe, só duas regras mudam:
     Cabeça = elmo ou diadema (antes os dois juntos) · dois anéis em vez de quatro.
   Pescoço, ombros, braços, antebraços, calça, joelheira e bolsa continuam se vestindo sozinhos por baixo
   (89zt-encaixes, "por baixo"): a melhor peça que se tem entra sem ocupar casa, como antes.
   As chaves de V8.eq continuam as de antes, então o que a armadura cobre, o calor, a proteção e o peso de cada
   peça seguem iguais. Vestir uma peça tira a outra da mesma casa, que continua na mochila. Um jogo salvo com
   elmo e diadema fica com o elmo, e com os dois primeiros anéis; o resto só sai do corpo, nunca da mochila. */
treze:{
  const PE=V8.PECAS,ENC=V8.encaixes;
  if(!PE||!ENC||!V8.vestePeca){console.warn('treze casas: sem mochila');break treze;}
  /* casa: encaixes de hoje que ela reúne, na ordem em que valem num jogo salvo */
  const CASA={cabeca:['cabeca','diadema'],anel:['anel1','anel2']};
  const DE={};for(const c in CASA)for(const e of CASA[c])DE[e]=c;
  V8.casasFicha={CASA,DE};/* V8.casas é a lista de casas da cidade (77-rotina): não gravar por cima */

  /* deixa só uma peça por casa; o que sai continua na mochila */
  const arruma=()=>{const eq=V8.eq;if(!eq)return false;let mudou=false;
    for(const e of['anel3','anel4'])if(eq[e]){const v=eq[e];delete eq[e];if(!eq.anel1)eq.anel1=v;else if(!eq.anel2)eq.anel2=v;mudou=true;}
    for(const c in CASA){if(c==='anel')continue;const tem=CASA[c].filter(e=>eq[e]);for(const e of tem.slice(1)){delete eq[e];mudou=true;}}
    return mudou;};
  V8.normalizaEq=arruma;

  const _veste=V8.vestePeca;
  V8.vestePeca=function(id){const p=PE[id];if(!p)return _veste.apply(this,arguments);const s=p[1],eq=V8.eq||{};
    if(s==='anel'){/* só duas casas de anel: a 3 e a 4 contam como ocupadas enquanto a escolha acontece */
      if(!['anel1','anel2'].includes(V8.anelAlvo))V8.anelAlvo='anel1';
      const finge=['anel3','anel4'].filter(e=>!eq[e]);for(const e of finge)eq[e]='__fora';
      try{return _veste.apply(this,arguments);}finally{for(const e of finge)if(eq[e]==='__fora')delete eq[e];arruma();}}
    const vestia=eq[s]===id,r=_veste.apply(this,arguments);
    if(!vestia&&V8.eq[s]===id){const c=DE[s];if(c)for(const e of CASA[c])if(e!==s)delete V8.eq[e];}
    return r;};

  /* jogo salvo antigo: arruma assim que o jogo começa e depois de cada carga */
  setInterval(()=>{if(typeof started!=='undefined'&&started&&arruma()&&typeof renderEquip==='function')try{renderEquip();}catch(e){}},1000);
  console.log('treze casas: elmo ou diadema, dois anéis');
}
