/* ---------- DEVOLVIDO (telas, fase 8) ----------
   A tela "De volta" existia e nada a chamava. Agora quem insiste em sair da ilha a nado é devolvido:
   passa dos 870 m da costa, o mar avisa; seis segundos além dos 900 m, contra a corrente, e a névoa fecha.
   A perda é a que a função já previa (as almas). A tela só abre quando o chão da vila está pronto. */
{
  const S=V8.trapaca||{},espera=ms=>new Promise(r=>setTimeout(r,ms));let fora=0,avisou=false;
  capture=async function(){
    if(capturing||player.dead)return;capturing=true;fora=0;avisou=false;dryThud();
    const el=document.getElementById('capture'),t0=performance.now(),era=!!V8.pausa;el.classList.remove('hidden');
    await espera(650);
    try{
      V8.pausa=true;V8.montaChao=1;player.souls=0;soulEl.textContent='0';
      player.zone='vila';player.pos.set(0,0,7);player.yaw=camYaw=Math.PI;player.area=currentArea().id;
      player.hp=player.maxHp;player.st=player.maxSt;player.pain=20;player.bleed=0;player.wet=0;spawnEnemies();spawnZoneEnemies();
      /* o chão fino da vila monta por trás da tela */
      while(performance.now()-t0<3200||(V8.faltaChao&&V8.faltaChao()>0&&performance.now()-t0<9000))await espera(100);
    }finally{V8.montaChao=0;V8.pausa=era;el.classList.add('hidden');capturing=false;}
    flashPrompt('Você acorda junto à fogueira.');saveGame();
  };
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos;
    if(!started||capturing||player.dead||player.zone!=='vila'||S.fly||S.god||V8.cena||p.x*p.x+p.z*p.z<2.2e6){fora=0;return;}
    const s=V8.ilha.costa(p.x,p.z);if(s>-820){avisou=false;fora=0;return;}
    if(s<-870&&!avisou){avisou=true;flashPrompt('A corrente vira. O mar está te devolvendo.');}
    if(s<-900){if((fora+=dt)>6)capture();}else fora=Math.max(0,fora-dt);};
  V8.devolvido={get fora(){return fora;}};
  /* longe do vale, o lugar é a cidade em que se está; entre elas, nenhum nome aparece */
  const _ca=currentArea;currentArea=function(){const p=player.pos;if(player.zone!=='vila'||p.x*p.x+p.z*p.z<176400)return _ca();const d=V8.destino(player.zone,p.x,p.z);return d[0]==='A província'?{id:'fora',name:''}:{id:'cidade-'+d[0],name:d[0]};};
  /* a tela de passagem já disse o nome: o lugar não se anuncia de novo */
  const _ua=updateArea;updateArea=function(dt){const P=document.getElementById('pas');if(P&&P.classList.contains('on')){player.area=currentArea().id;return;}_ua(dt);};
}
