/* ---------- V8.32 — AS CRIANÇAS DE SALMOURA: ONDE BRINCAM ----------
   Mesma regra das crianças da vila: rua só com sol e céu limpo. De dia, trocam de
   lugar pela praça e pelo píer, sempre por cima das tábuas; ao fim da tarde, com
   tempestade ou névoa fechada, vão para a porta de casa e entram. */
{
  const G=V8.GENTE,S=V8.salmoura,OX=S.OX;
  /* casa de cada uma, pelo índice em S.casas (o mesmo da rotina): fumeiro do Severo, Domitila, velas da Ifigênia */
  const CASA={dico:1,tilde:13,ivo:10};
  const LUGAR=[[-34,60],[-19,68],[4,74],[-33,77],[-40,64],[-3,85],[-45,67]].map(([u,v])=>{const p=S.pisa(u,v);return[OX+p[0],S.OZ+p[1]];});
  const VEZ={dico:0,tilde:2,ivo:4};
  const _vs=villagerSchedule;villagerSchedule=function(v){if(!v.salKid)return _vs(v);
    const h=dayCycle.hour,nevoa=weather.kind==='nevoa'&&weather.cur.fog>.0105,q=S.portas[CASA[v.p]];
    if(h>=18||h<7||weather.cur.storm>.5||nevoa&&(h>16||h<9))return{x:q.x,z:q.z,mode:'recolhido',porta:q};
    const [x,z]=LUGAR[(Math.floor(h*60/40)+VEZ[v.p])%LUGAR.length];return{x,z,mode:'posto'};};
  V8.salCriancas={CASA,LUGAR};
}
