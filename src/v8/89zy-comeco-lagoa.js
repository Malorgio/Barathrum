/* ---------- V8.89zy — O COMEÇO NA PRAIA DA LAGOA ----------
   Ordem de Felipe, 26/12/2026: a Vila do Nevoeiro e o Lago são as cidades do início. Desde 24/12 o jogo novo nascia na praça do centro,
   onde hoje é Aldermere. Agora nasce na praia da Lagoa da Revelação, ao amanhecer, com a vila logo acima.
   É também para lá que volta quem morre, ou é devolvido pelo mar, sem nunca ter descansado numa fogueira. */
if(V8.lagoa2){
  const L=V8.lagoa2,[x,z]=L.mapa(0,5),C=V8.comeco={x,z,yaw:Math.PI/2,lugar:'lagoaRevelacao',em:()=>({x,z,yaw:C.yaw})};
  const velho=q=>!q||Math.abs(q.x)<.01&&Math.abs(q.z-7)<.01;
  respawnPoint=C.em();
  /* save de quem nunca descansou: a volta dele era a praça */
  const _as=applySave;applySave=function(d){const r=_as.apply(this,arguments);if(velho(d&&d.respawn)||velho(respawnPoint))respawnPoint=C.em();return r;};
  /* a praia monta atrás da tela de passagem */
  C.vai=()=>teleport('vila',x,z,C.yaw,true);
  const _bg=beginGame;beginGame=function(continuando){if(!continuando)respawnPoint=C.em();const r=_bg.apply(this,arguments);if(!continuando&&!/[?&](cena|foto)=/.test(location.search))C.vai();return r;};
}
