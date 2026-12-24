/* ---------- V8.16 — O COMEÇO, POR ENQUANTO SEM CENA ----------
   A abertura do afogado (correntes, subida, píer, Seu Tomé) saiu do jogo em 24/12/2026
   com a lagoa antiga: volta readequada, no lago novo (docs/COMECO-NO-VALE.md).
   Novo jogo nasce na praça, ao amanhecer (beginGame, na base). */
{
  /* o save guarda objeto usado pelo número de ordem: os oito da cena seguem ocupando o lugar */
  for(let i=0;i<8;i++)addInteract('vila',0,-9999,0,'',()=>{},{cond:()=>false});
  /* quem salvou no meio da abertura recebe o que estava na trouxa e segue da praça */
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);const a=d.abertura,p=player.pos,noVale=q=>Math.hypot(q.x+62,q.z-142)<46;
    if(noVale(respawnPoint))respawnPoint={x:0,z:7,yaw:Math.PI};
    if(!a||typeof a!=='object')return;
    const g=a.guarda;if(g&&typeof g==='object'&&Array.isArray(g.w)&&Array.isArray(g.a)){
      for(const w of g.w)if(WEAPONS[w]){ownedWeapons.add(w);durability[w]??=weaponMaxDur(w);}for(const k of g.a)if(ARMORS[k])ownedArmors.add(k);
      for(const k of['food','water','bandage','herb','arrows','bolts','stones','coins'])player[k]+=svNum(g.n&&g.n[k],0,0,99999);if(WEAPONS[g.wq])equipWeapon(g.wq);}
    if(['nado','margem','estrada'].includes(a.f)&&player.zone==='vila'){p.set(0,0,7);player.yaw=camYaw=Math.PI;player.wet=0;player.cold=Math.min(player.cold,20);}};
}
