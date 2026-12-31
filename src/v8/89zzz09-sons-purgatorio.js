/* ---------- SONS DO PURGATÓRIO (30/12, branch Muse) ----------
   Auditoria do banco CC0 já no jogo (432 amostras): o problema não era falta
   de som, era escolha. 'splash' (mergulho) tocava em golpe de chefe e queda
   de corpo fora d'água; 'metal' é uma amostra só (metal1) repetida em todo
   golpe, a tampa de panela; mortos-vivos não tinham voz própria e os
   fantasmas (Memória/Eco/Remorso) eram silenciosos. Sem amostra nova, sem
   robô: só reuso do banco real com rate/volume/posição.
   Direção: Barathrum é purgatório lúgubre. O ambiente pesa por espaçamento,
   não por volume: sino longe que não responde, sussurro sem boca, corrente
   arrastada, tosse de quem não está lá, vento em fresta. Nada de loop alegre. */
sonsPurgatorio:{
  const _som=V8.som;
  const naAgua=()=>!!(player.swimming||player.inWater||(weather&&weather.cur&&weather.cur.rainAmt>.55));
  /* golpe: carne e osso, não panela. metal vira família armaMetal com
     variantes e rate grave; bloqueio de escudo usa escudo. */
  V8.som=function(n,x,z,o={}){
    if(n==='splash'&&!naAgua()){ /* mergulho fora d'água = corpo caindo */
      return _som.call(this,'quedaCorpo',x,z,{...o,v:(o.v??.5)*.8,rate:(o.rate||1)*.72});
    }
    if(n==='metal'){
      const esc=player.blocking;
      return _som.call(this,esc?'escudo':'armaMetal',x,z,
        {...o,v:(o.v??.5)*(esc?.9:.62),rate:(o.rate||1)*(esc?.78:.84)});
    }
    if(n==='impact')return _som.call(this,'armaMetalGrave',x,z,{...o,rate:(o.rate||1)*.8});
    return _som.call(this,n,x,z,o);
  };
  /* vozes por espécie ao apanhar/morrer, com trava por inimigo para não virar
     coro. Morto-vivo: gargarejo e voz dor arrastada em rate baixo, osso seco.
     Fantasma: sussurro e sineta desafinada, nunca grito. */
  const MORTO=/condenado|esqueleto|morto|revenant|carni|ghoul|wight/i;
  const FANT=/memoria|eco|remorso|fantasma|espectro|apari/i;
  const voz=(e,morte)=>{
    if(!e||!e.pos)return;
    const id=(e.kind||'')+' '+(e.especie||'')+' '+(e.name||'');
    const agora=performance.now()/1000;
    if(e._vozT&&agora-e._vozT<(morte?0:2.8))return;
    e._vozT=agora;
    if(FANT.test(id)){
      _som('sussurro',e.pos.x,e.pos.z,{v:morte?.85:.55,rate:morte?.52:.62,ref:9,prio:2});
      if(morte)_som('sineta',e.pos.x,e.pos.z,{v:.5,rate:.58,ref:12,prio:2});
    }else if(MORTO.test(id)||!e.isVillager&&!e.animal){
      _som(morte?'gargarejo':'vozDorContinua',e.pos.x,e.pos.z,
        {v:morte?.9:.5,rate:.5+Math.random()*.14,ref:8,prio:2});
      if(morte)_som('quebraOsso',e.pos.x,e.pos.z,{v:.65,rate:.7,ref:7,prio:2});
    }
  };
  if(typeof damageEnemy==='function'){
    const _de=damageEnemy;
    damageEnemy=function(e,d,k){const vivo=e&&!e.dead;_de(e,d,k);
      if(vivo&&e)voz(e,!!e.dead);};
  }
  /* presença fantasma: sussurro raro quando um deles está perto, mesmo sem
     combate. Varredura barata a cada 2s sobre enemies. */
  let tVarre=0,tAmb=14;
  const _tw=V8.tickWorld;
  V8.tickWorld=function(dt){
    _tw(dt);
    if(!started)return;
    tVarre-=dt;tAmb-=dt;
    if(tVarre<0){tVarre=2;
      try{for(const e of enemies){if(!e||e.dead||!e.pos)continue;
        const id=(e.kind||'')+' '+(e.especie||'')+' '+(e.name||'');
        if(!FANT.test(id))continue;
        const d=Math.hypot(e.pos.x-player.pos.x,e.pos.z-player.pos.z);
        if(d<26&&Math.random()<.5)voz(e,false);
      }}catch(_){/* enemies fora de alcance neste módulo: presença fica no dano */}
    }
    /* ambiente purgatório: um evento distante por vez, 25-60s de silêncio
       entre eles. Dentro de casa quase some; noite e névoa pesam mais. */
    if(tAmb<0){
      const noite=dayCycle&&dayCycle.isNight,nevoa=weather&&weather.cur&&weather.cur.fog>.02;
      tAmb=(noite||nevoa?22:34)+Math.random()*30;
      if(player.zone!=='vila'&&Math.random()<.75)return; /* interior: silêncio */
      const a=Math.random()*Math.PI*2,dist=42+Math.random()*30;
      const x=player.pos.x+Math.sin(a)*dist,z=player.pos.z+Math.cos(a)*dist;
      const mesa=noite||nevoa?
        [['sinoIgreja',.16,.72],['sussurro',.3,.55],['corrente',.22,.6],
         ['tosse',.2,.7],['ventoFresta',.35,.8],['corvo',.18,.8]]:
        [['ventoFresta',.3,.9],['corvo',.16,.9],['tabua',.14,.6],
         ['sinoIgreja',.1,.8],['corrente',.14,.7]];
      const[n,v,r]=mesa[Math.random()*mesa.length|0];
      _som(n,x,z,{v,rate:r,ref:26,max:110,prio:0});
    }
  };
  V8.sonsPurgatorio={voz,naAgua};
}
