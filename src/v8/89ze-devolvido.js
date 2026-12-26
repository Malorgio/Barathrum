/* ---------- DEVOLVIDO (telas, fase 8) ----------
   A tela da devolução existia e nada a chamava. Agora quem insiste em sair da ilha a nado é devolvido:
   passa dos 870 m da costa, o mar avisa; além dos 900 m, contra a corrente, a névoa clareia a tela por oito segundos
   até fechar. Quem vira a tempo sai dela.
   A perda é a que a função já previa (as almas). A tela só abre quando o chão da vila está pronto. */
{
  const S=V8.trapaca||{},espera=ms=>new Promise(r=>setTimeout(r,ms));let fora=0,avisou=false,veu=0;const TEMPO=8;
  const NV=document.createElement('div');NV.id='nevoaF';document.body.appendChild(NV);
  {const c=document.createElement('style');c.textContent=`#nevoaF{position:fixed;inset:0;z-index:5;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 62% at 50% 56%,rgba(168,172,172,.72),#a3a8a9 88%)}
  body #capture{background:linear-gradient(180deg,rgba(8,9,11,.60),rgba(8,9,11,.42) 45%,rgba(8,9,11,.78)),url(${V8_TELAS.fotos.estrada}) center/cover!important}body #capture:not(.hidden){animation:devolve 1.5s ease-out backwards}@keyframes devolve{from{opacity:0}to{opacity:1}}
  body #capture .logo{font-size:7.6vh!important;letter-spacing:.06em!important;text-indent:.06em!important;color:#efe6d4!important;text-shadow:0 0 .5vh rgba(0,0,0,.9),0 .3vh 2vh rgba(0,0,0,.85)}body #capture .sub{color:#ddd2bc!important;text-shadow:0 .2vh 1vh #000}body.v8cal #capture:not(.hidden){animation:none}`;document.head.appendChild(c);}
  const poe=v=>{veu=v;NV.style.opacity=v.toFixed(3);};
  capture=async function(){
    if(capturing||player.dead)return;capturing=true;fora=0;avisou=false;poe(1);dryThud();
    const el=document.getElementById('capture'),t0=performance.now(),era=!!V8.pausa;el.classList.remove('hidden');
    await espera(1600);
    try{
      V8.pausa=true;V8.montaChao=1;player.souls=0;soulEl.textContent='0';
      player.zone='vila';player.pos.set(respawnPoint.x,0,respawnPoint.z);player.yaw=camYaw=respawnPoint.yaw;player.area=currentArea().id;
      player.hp=player.maxHp;player.st=player.maxSt;player.pain=20;player.bleed=0;player.wet=0;spawnEnemies();spawnZoneEnemies();
      /* o chão fino da vila monta por trás da tela */
      while(performance.now()-t0<4600||(V8.faltaChao&&V8.faltaChao()>0&&performance.now()-t0<9000))await espera(100);
    }finally{V8.montaChao=0;V8.pausa=era;el.classList.add('hidden');capturing=false;}
    /* acorda saindo da névoa */
    V8.fila.limpa();flashPrompt(V8.comeco&&respawnPoint.x===V8.comeco.x?'Você acorda na praia da lagoa.':'Você acorda junto à fogueira.');saveGame();
  };
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos;
    if(!started||capturing||player.dead||player.zone!=='vila'||S.fly||S.god||V8.cena||p.x*p.x+p.z*p.z<2.2e6){fora=0;if(veu>0&&!capturing)poe(Math.max(0,veu-dt*.55));return;}
    const s=V8.ilha.costa(p.x,p.z);if(s>-820){avisou=false;fora=0;if(veu>0)poe(Math.max(0,veu-dt*.4));return;}
    if(s<-870&&!avisou){avisou=true;flashPrompt('A corrente vira. O mar está te devolvendo.');}
    if(s<-900){if((fora+=dt)>TEMPO)return capture();}else fora=Math.max(0,fora-dt*1.5);
    poe(Math.pow(Math.min(1,fora/TEMPO),1.35));};
  V8.devolvido={get fora(){return fora;}};
  /* longe do vale, o lugar é a cidade em que se está; entre elas, nenhum nome aparece */
  const _ca=currentArea;currentArea=function(){const p=player.pos;if(player.zone!=='vila'||p.x*p.x+p.z*p.z<176400)return _ca();const d=V8.destino(player.zone,p.x,p.z);return d[0]==='A província'?{id:'fora',name:''}:{id:'cidade-'+d[0],name:d[0]};};
  /* a tela de passagem já disse o nome: o lugar não se anuncia de novo */
  const _ua=updateArea;updateArea=function(dt){const P=document.getElementById('pas');if(P&&P.classList.contains('on')){player.area=currentArea().id;V8.fila&&V8.fila.esquece();return;}_ua(dt);};
}
