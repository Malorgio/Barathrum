/* ---------- ITENS ÚNICOS (docs/ITENS-UNICOS.md) ----------
   Existe um de cada. Não saem de sorteio nem de loja, ninguém compra, e perdido não volta.
   A Espada do fundador já vive na cripta (bispoEspada). Aqui entram o machado, que cai do
   Ambrósio, e a chave, que cai do Tomás. O escudo espera escudo virar item; a adaga, o túmulo dela. */
unicos:{
  const CO=V8.coisas,IT=V8.ITENS,LO=V8.LOJAS,fe=t=>flashPrompt(t),MA='Machado do lenhador',CH='Chave da casa que não existe';
  if(!CO||!CO.LV||!CO.LV[MA]||!CO.LV[CH]||!IT||!V8.ARMAS){console.warn('únicos sem desenho');break unicos;}
  const E=V8.unicos={machado:0,chave:0};
  /* ---- o machado: um pouco melhor que a machadinha na lenha, igual na briga ---- */
  V8.ARMAS.machadoLenhador=[CO.LV[MA],-21,[-6,6],'baixo','axe'];
  const W=WEAPONS.machadoLenhador={name:MA,dmg:41,dice:'1d10',dur:.58,stam:26,range:2.35,arc:1,rarity:'lendario',family:'axe',crit:'5%',speed:'média',desc:'Aldermere. Quarenta riscos, de cinco em cinco. Não são árvores.'};
  W.dps=Math.round(W.dmg/W.dur*10)/10;ITEM_SIZE.machadoLenhador=[2,3];
  /* ---- a chave ---- */
  const K='uni_chave',KK='k:'+K;player.kit[K]=player.kit[K]||0;KIT_KG[K]=.3;KIT_NAME[K]=CH;
  IT[KK]=[[()=>player.kit[K]||0,v=>{player.kit[K]=Math.min(1,v);}],CH,'mercadoria',[1,1],1,0,1,'A porta veio junto. A casa, não.'];
  CO.de[KK]=CH;
  const F=V8.estudio&&V8.estudio.FAB;
  if(F){F[KK]=g=>{const o=CO.malha(CH,.5);o.geometry=o.geometry.clone();o.castShadow=false;g.add(o);};
    F['w:machadoLenhador']=g=>{const q=new THREE.Group(),m=V8.armaMalha('machadoLenhador');m.geometry=m.geometry.clone();m.castShadow=false;q.add(m);q.rotation.set(Math.PI,Math.PI/2,0);g.add(q);};}
  /* mostrada a alguém: cada um aponta um lado, e é sempre o mesmo lado para a mesma pessoa */
  const RUMO=['norte','sul','leste','oeste','rio','mar','lado da serra'],DIZ=['Azul? Tinha uma assim. Para o %.','Minha avó morou numa casa dessa cor. No %, acho.','Essa eu conheço. Vai pelo %. Não, espera.','Porta azul, aldrava de ferro. Era no %. Derrubaram. Não derrubaram?'];
  const mostra=()=>{let q=null,md=3.6;for(const v of villagers){if(v.dead||v.dentro||v.zone!==player.zone)continue;const d=Math.hypot(v.pos.x-player.pos.x,v.pos.z-player.pos.z);if(d<md){md=d;q=v;}}
    if(!q)return showDialogue(CH,'O latão está limpo onde o dedo passa. A tábua é azul do lado de fora, e o lado de fora é este.');
    let h=0;for(const c of q.name||'?')h=(h*31+c.charCodeAt(0))>>>0;showDialogue(q.name,DIZ[h%DIZ.length].replace('%',RUMO[(h>>>5)%RUMO.length]));};
  const _ue=V8.usoExtra;V8.usoExtra=k=>k===KK?['Mostrar',()=>{if(player.kit[K]>0)mostra();}]:_ue(k);
  const _fi=V8.ficha;V8.ficha=it=>{const h=_fi(it);return it.k===KK?h.replace('</dl>','<dt>Faz</dt><dd>Não abre porta nenhuma. Mostre a alguém.</dd></dl>'):h;};
  /* ---- ninguém compra ---- */
  if(LO)for(const id in LO)if(typeof LO[id][2]==='function'){const f=LO[id][2];LO[id][2]=k=>k!==KK&&k!=='w:machadoLenhador'&&k!=='w:bispoEspada'&&f(k);}
  /* ---- quem os larga: o dono, uma vez ---- */
  const _rd=rollDrop;rollDrop=function(e){_rd(e);const n=e&&!e.isVillager&&e.name||'';
    if(!E.machado&&!ownedWeapons.has('machadoLenhador')&&n.startsWith('Ambrósio, o lenhador')){const it=dropLoot(e.zone,e.pos.x+.7,e.pos.z-.5,'machado do lenhador',()=>{E.machado=1;gainWeapon('machadoLenhador');});if(it&&it.mesh){it.mesh.clear();it.mesh.add(CO.malha(MA,.22));it.mesh.scale.setScalar(1);}}
    if(!E.chave&&n.startsWith('Tomás, o que tentou sair'))V8.caiItem(e.zone,e.pos.x+.7,e.pos.z-.5,KK,CH,CH,()=>{E.chave=1;});};
  /* ---- guardar ---- */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),unicos:{...E,tem:player.kit[K]?1:0}});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{const u=v&&v.unicos||{};E.machado=u.machado?1:0;E.chave=u.chave?1:0;player.kit[K]=u.tem?1:0;_ax(v);};
}
