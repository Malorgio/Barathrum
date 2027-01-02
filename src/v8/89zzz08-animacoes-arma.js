/* ---------- ANIMAÇÃO POR ARMA DO PROTAGONISTA (30/12, branch Muse) ----------
   Auditoria: os inimigos já tinham família própria no rig (adaga, haste/estocada,
   machado de cima, mangual girando, arco, besta) e clipes desenhados (lanceiro dos
   guardas, duelista, mercenários). O protagonista em terceira pessoa herdava a
   família, mas em primeira pessoa machado/maça/mangual caíam no corte diagonal de
   espada (jeitoGolpe só mandava de cima no combo 3 ou no pesado) e a velocidade
   do golpe variava pouco entre armas. Sem animação nova: reusar jeitos existentes
   (0 diagonal, 1 volta, 2 diagonal uma mão, 3 volta uma mão, 4 de cima, 5 estocada)
   e diferenciar a duração por família e por lugar no combo. */
animArma:{
  const FATOR={dagger:.80,sword:1,polearm:.90,axe:1.22,flail:1.30,bow:1.35,crossbow:1.20,aim:1.10,slash:1,thrust:.90,overhead:1.22};
  const familia=()=>{const M=V8.ARMAS&&V8.ARMAS[player.weapon];
    return (M&&M[4])||(WEAPONS[player.weapon]&&WEAPONS[player.weapon].family)||'slash';};
  const BORDAO=new Set(['bordao','cajado','remo','pa','enxada']);
  V8.animArma={FATOR,familia,
    jeito:()=>{const fam=familia(),n=((player.combo||1)-1)%3,
      pes=player.atkHeavy||player.charging,um=V8.tochaL||!V8.duasMaos(player.weapon);
      if(fam==='dagger')return n===1?3:5;              /* estocada curta, volta, estocada */
      if(fam==='polearm'&&!BORDAO.has(player.weapon))return pes&&!V8.tochaL?4:5; /* lança estoca */
      if(fam==='axe'||fam==='flail')return 4;          /* machado/maça/mangual sempre de cima */
      if(pes||n===2)return 4;                          /* pesado e fecho do combo de cima */
      return um?2+n:n;},                               /* espada alterna diagonal/volta */
    fator:()=>FATOR[familia()]||1};
  V8.jeitoGolpe=V8.animArma.jeito;
  const _ta=tryAttack;
  tryAttack=function(h,c){const antes=player.atkT;_ta.apply(this,arguments);
    if(antes<=0&&player.atkT>0){
      /* família certa no rig (terceira pessoa): arco/besta/mangual/haste não viram espada */
      const fam=familia();P.atkFamily=fam==='sword'?'slash':fam;
      /* velocidade por arma: duração e relógio do golpe escalam juntos,
         para o instante do dano (atkT < dur*.62) acompanhar a animação */
      const combo=player.combo===2?.94:1; /* segundo golpe encadeia mais rápido */
      const f=V8.animArma.fator()*combo;
      player.atkDur*=f;player.atkT*=f;}};
}
