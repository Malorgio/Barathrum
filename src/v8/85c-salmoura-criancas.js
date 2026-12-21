/* ---------- V8.32 — AS CRIANÇAS DE SALMOURA: ONDE BRINCAM ----------
   Mesma regra das crianças da vila: rua só com sol e céu limpo. De dia, trocam de
   lugar pela praça e pelo píer, sempre por cima das tábuas; ao fim da tarde, com
   tempestade ou névoa fechada, vão para a porta de casa e entram. */
{
  const G=V8.GENTE,S=V8.salmoura,OX=S.OX;
  /* casa de cada uma, pelo índice em S.casas (o mesmo da rotina): fumeiro do Severo, Domitila, velas da Ifigênia */
  const CASA={lino:1,tilde:13,ivo:10};
  const LUGAR=[[OX+1.6,2250.5],[OX+8.2,2268],[OX+6.6,2284],[OX-4,2242.2],[OX+10.4,2245],[OX+5.4,2258.5],[OX+5.9,2290]];
  const VEZ={lino:0,tilde:2,ivo:4};
  const _vs=villagerSchedule;villagerSchedule=function(v){if(!v.salKid)return _vs(v);
    const h=dayCycle.hour,nevoa=weather.kind==='nevoa'&&weather.cur.fog>.0105,q=S.portas[CASA[v.p]];
    if(h>=18||h<7||weather.cur.storm>.5||nevoa&&(h>16||h<9))return{x:q.x,z:q.z,mode:'recolhido',porta:q};
    const [x,z]=LUGAR[(Math.floor(h*60/40)+VEZ[v.p])%LUGAR.length];return{x,z,mode:'posto'};};
  V8.salCriancas={CASA,LUGAR};
}
