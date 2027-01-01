/* ---------- V8.89zp — PLAYTEST DE 25/12 ----------
   Pedido de Felipe depois de jogar no Mac: a câmera nasce atrás do ombro, o nome da região espera o jogador andar,
   o menu principal não responde durante a partida, e a bolsa é uma só: Lume. */
{
  /* V8.lume já era função: a luz da voz que chama, em 58-marcas. Fica sendo ela, com a moeda pendurada */const LUME=V8.lume=Object.assign(V8.lume||(()=>{}),{andou:0,preso:null});
  /* ---- câmera: quem volta vê o mundo, não o próprio rosto ---- */
  const atras=()=>{camYaw=player.yaw;camPitch=.20;camVel=0;LUME.andou=0;};
  const _as=applySave;applySave=function(d){const r=_as.apply(this,arguments),p=d&&d.player;
    /* save de antes do Lume: as duas bolsas antigas viram uma */
    if(p&&!d.lume&&LUME.velho){player.souls=(+p.souls||0)+(+p.coins||0);}
    atras();return r;};
  const _bg=beginGame;beginGame=function(){const r=_bg.apply(this,arguments);atras();return r;};
  /* ---- nome da região: só depois de dois segundos andando ---- */
  if(V8.fila){const _l=V8.fila.lugar;V8.fila.lugar=(n,s)=>{if(LUME.andou<2)LUME.preso=[n,s];else _l(n,s);};
    LUME.passo=dt=>{if(started&&player.vel&&Math.hypot(player.vel.x,player.vel.z)>.6)LUME.andou+=dt;if(LUME.preso&&LUME.andou>=2){const p=LUME.preso;LUME.preso=null;_l(...p);}};}
  /* ---- menu principal: fora do título, nem foco nem clique ---- */
  let tM=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if(LUME.passo)LUME.passo(dt);if((tM-=dt)>0)return;tM=.4;const tt=document.getElementById('tt'),m=tt&&tt.querySelector('.menu'),v=document.getElementById('title');
    if(m)m.inert=started;if(v)v.inert=started;const f=document.activeElement;if(started&&f&&f!==document.body&&(m&&m.contains(f)||v&&v.contains(f)))f.blur();};
  /* ---- Lume: a única moeda. O cobre e a alma eram duas contas; agora são o mesmo número ---- */
  {const c=+player.coins||0;player.souls=(+player.souls||0)+c;Object.defineProperty(player,'coins',{configurable:true,enumerable:true,get(){return player.souls;},set(v){player.souls=v;}});LUME.velho=true;}
}
