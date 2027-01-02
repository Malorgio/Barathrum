/* ---------- DROPS COERENTES + LOJA DO PROFETA (30/12, branch Muse) ----------
   Drops: o roll antigo pagava 71,5% das mortes comuns, munição dos três
   tipos de uma vez e arma/armadura rara qualquer do catálogo em 3,5% —
   drop estranho e economia furada. Agora comum quase sempre não deixa nada;
   o que deixa faz sentido no corpo: curativo/comida em gente, erva/osso em
   morto-vivo, flecha só em quem atira. Raro só chefe e 0,8% comum.
   Loja do Profeta: o fechamento apagava V8.lojas.profeta e o estoque era
   refeito por categoria a cada render, com preço que podia quebrar em item
   sem ficha. Aqui o estoque é o catálogo inteiro, preço com piso e try, e
   fechar não apaga a loja. */
dropsLojaProfeta:{
  if(typeof rollDrop==='function'&&typeof dropLoot==='function'){
    rollDrop=function(e){
      if(!e||e.isVillager||e.animal)return;
      const r=Math.random(),x=e.pos.x,z=e.pos.z,zn=e.zone;
      const raro=()=>{const pool=[...Object.keys(WEAPONS).filter(id=>!ownedWeapons.has(id)&&!WEAPONS[id].improv&&WEAPONS[id].rarity!=='lendario'),
        ...Object.keys(ARMORS).filter(id=>!ownedArmors.has(id)&&ARMORS[id].rarity!=='lendario')];
        if(!pool.length){player.souls+=500;soulEl.textContent=player.souls;flashPrompt('+500 Lume do espólio');return;}
        const id=pool[Math.random()*pool.length|0];
        if(WEAPONS[id])gainWeapon(id);else gainArmor(id);};
      if(e.boss){dropLoot(zn,x,z,'espólio raro',raro,0xc8a24a,600);return;}
      const id=((e.kind||'')+' '+(e.especie||'')).toLowerCase();
      if(/arqueiro|besta|atirador|cacador/.test(id)&&r<.35)
        return dropLoot(zn,x,z,'flechas',()=>{player.arrows+=4;flashPrompt('+4 flechas');});
      if(/condenado|morto|esqueleto|revenant/.test(id)){
        if(r<.10)return dropLoot(zn,x,z,'erva',()=>{player.herb++;flashPrompt('+1 erva');},0x7d9b6a);
        if(r<.13)return dropLoot(zn,x,z,'curativo',()=>{player.bandage++;flashPrompt('+1 curativo');});
        return;
      }
      if(r<.08)return dropLoot(zn,x,z,'curativo',()=>{player.bandage++;flashPrompt('+1 curativo');});
      if(r<.14)return dropLoot(zn,x,z,'comida',()=>{player.food++;flashPrompt('+1 comida');});
      if(r<.148)return dropLoot(zn,x,z,'item raro',raro,0x6a86a8);
    };
  }
  if(V8.LOJAS&&V8.abreLoja){
    const LO=V8.LOJAS;
    if(!LO.profeta)LO.profeta=['O Profeta','O que você deve, e a quem, e desde quando?',()=>true,[],0,[0,24]];
    else LO.profeta[2]=()=>true; /* Profeta compra de volta: testing hall */
    const _al=V8.abreLoja;
    V8.abreLoja=function(id){
      if(id==='profeta'){
        try{
          const lista=V8.catalogo&&V8.catalogo.lista?V8.catalogo.lista():[];
          const L=V8.loja('profeta');
          L.st=Object.fromEntries(lista.map(k=>[k,99]));
          L.bolso=Math.max(L.bolso||0,999999);
        }catch(err){console.warn('Loja do Profeta',err);}
      }
      return _al.apply(this,arguments);
    };
    /* preço seguro: item sem ficha não quebra a banca */
    if(V8.preco){const _pr=V8.preco;
      V8.preco=function(k,vende,e){try{const q=_pr(k,vende,e);
        if(!q||!isFinite(q.p)||q.p<1)return{p:Math.max(1,Math.round(V8.valor?V8.valor(k)||10:10)),why:'',t:0};
        return q;}catch(_){return{p:10,why:'',t:0};}};}
  }
}
