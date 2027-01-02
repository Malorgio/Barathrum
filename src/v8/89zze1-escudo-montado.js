/* ---------- V8.89zze1 — ESCUDO NAS COSTAS DE QUEM MONTA (Felipe, 28/12) ----------
   No cavalo, no drake e na quimera, o escudo vai sempre às costas, e volta ao braço quando os pés tocam o chão.
   A troca é feita antes da pose do quadro: assim o nado, que também guarda o escudo, sempre o encontra no braço. */
escudoMontado:{
  if(!P||!P.shield||!P.torso){console.warn('escudo montado sem corpo');break escudoMontado;}
  const e=P.shield,A=V8.escudoAlt||{},CIMA={grande:-.20,torre:-.19,pequeno:-.06};let casa=null;
  const solta=()=>{if(!casa)return;casa.p.add(e);e.position.copy(casa.v);e.quaternion.copy(casa.q);casa=null;};
  const poe=()=>{const id=player.shieldType,h=A[id]||.8,c=CIMA[id]||0;/* a borda de baixo passa por cima da patilha da sela */e.position.set(.01,Math.min(.36,Math.max(.10,h/2-.21))-c,-.075);e.rotation.set(0,-Math.PI/2,0);};
  const _pa=V8.poseAll;V8.poseAll=function(dt){if(dt>0){const nada=V8.nado&&(V8.nado.on||V8.nado.w>.01),m=!!(V8.montado&&V8.montado(1))&&!player.dead&&!nada;
      if(!m)solta();else{if(!casa&&e.parent&&e.parent!==P.torso){if(e.userData.fora){e.position.copy(e.userData.casa);e.quaternion.copy(e.userData.giro);e.userData.fora=0;}casa={p:e.parent,v:e.position.clone(),q:e.quaternion.clone()};P.torso.add(e);}if(casa)poe();}}
    _pa(dt);};
  V8.escudoMontado={get on(){return!!casa;}};
}
