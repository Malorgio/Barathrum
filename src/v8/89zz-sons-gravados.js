/* ---------- V8.89zz — SÓ SOM GRAVADO ----------
   Ordem de Felipe, 25/12/2026: "sons mais realistas, alguns parecem 8bit". O jogo antigo fazia golpe, bloqueio, tombo e aviso com chiado
   e tom de oscilador (noiseBurst, bellTone, dryThud). Aqui cada um vira gravação, escolhida pelo que acontece na cena.
   Quem não tem gravação que sirva fica calado: silêncio é melhor que apito. */
{
  const S=V8.som,px=()=>player.pos.x,pz=()=>player.pos.z,sorte=L=>L[Math.random()*L.length|0];
  const t=(n,v,rate=1,o={})=>S(n,o.x??px(),o.z??pz(),{v,rate,ref:9,max:60,prio:1.5,...o});
  /* o ar que a arma desloca: lâmina de verdade, oito golpes gravados */
  const vento=(v,r)=>t('espadaAr',v,r);
  const tomba=(v,r=1)=>t('queda1',v,r,{de:.33,dur:.5}),ferro=(v,r,dur=.7)=>t('chapa',v,r,{dur}),lamina=(v,r=1)=>t('espada',v,r),bate=(v,r=1)=>t('escudo',v,r),madeira=(v,r=1)=>t(sorte(['tabua1','tabua2']),v,r),osso=(v,r=1)=>t('galho1',v,r,{de:.4,dur:.3}),corte=(v,r=1)=>t('rasga1',v,r,{dur:.4});
  /* de que é feito quem levou o golpe */
  const alvo=()=>{let m=null,b=7;for(const e of enemies){if(e.zone!==player.zone)continue;const d=Math.hypot(e.pos.x-px(),e.pos.z-pz())-(e.hurtT>0?2:0);if(d<b){b=d;m=e;}}return m;};
  const feito=e=>{const n=e?[e.name,e.especie,e.kind,e.bossId].join(' ').toLowerCase():'';return/esquelet|ossad|ossos|osseo/.test(n)?'osso':/guarda|cavaleir|soldad|paladin|sentinela|bispo|armad|errante|gundar/.test(n)?'ferro':/tentac|raiz|árvore|arvore|tronco/.test(n)?'madeira':'carne';};
  const acerta=()=>{const e=alvo(),q=feito(e),o=w=>w;if(q==='osso'){osso(1,.85);madeira(.45,1.25);}else if(q==='ferro'){bate(.8,.95);t('malha',.35);}else if(q==='madeira'){madeira(.9,.8);osso(.6,.7);}else{corte(.85,.95);tomba(.55,1.35);}};
  const escudo=()=>{const m=/broquel|torre/.test(player.shieldType);if(m)bate(.95,.9);else bate(.3,.8);madeira(m?.35:1,m?.8:.9);tomba(.4,1.2);};
  /* [duração, frequência] dizem de que lugar do jogo antigo veio o chiado */
  const M={'0.14|1900':escudo,'0.18|2400':()=>{lamina(1);bate(.4,1.1);},'0.1|1800':()=>vento(.5,1.35),'0.1|1500':()=>vento(.55,1.2),'0.1|1700':()=>vento(.55,1.1),
    '0.13|520':()=>vento(1,.72),'0.13|950':()=>vento(.85,1.05),'0.16|300':acerta,'0.14|240':()=>{corte(.6,.85);tomba(.85,1);},'0.2|1400':()=>{osso(1,.7);ferro(.6,.7,1);},
    '0.12|500':()=>{t('arco',1,.85);madeira(.6,1.3);},'0.12|1500':v=>v<.17?t('splash1',.45,1.1,{dur:.8}):(t('arco',1),vento(.4,1.6)),
    '0.25|2600':()=>{lamina(1,.9);corte(.8,1);},'0.4|180':()=>{t('queda',1,.55);t('rochedo1',.8,.8,{de:30.4,dur:1.6});},'0.35|170':()=>{t('queda',1,.6);t('rochedo1',.6,.9,{de:30.4,dur:1.1});},
    '0.9|140':()=>{t('fole1',1,.45);t('urso1',1,.5);},'0.7|110':()=>{t('asas1',1,.4);t('urso2',.9,.5);},'0.3|200':()=>t('urso1',.9,.65,{de:1.2,dur:1}),
    '0.35|700':()=>{madeira(.8,.9);osso(.6,1.1);},'0.4|300':()=>t('rosnado1',.8),'0.5|1800':()=>t('corvos1',.6,1,{dur:3}),'0.5|2400':()=>t('asas1',.5,1),'0.4|2100':()=>{},'0.2|2400':()=>{ferro(.9,.9,.8);t('corrente2',.8);},
    '0.3|300':()=>madeira(.35,.7),'0.06|1300':()=>t('bigorna1',.35,1,{x:25,z:-6,dur:.5}),'0.09|900':()=>{},'0.16|1350':()=>t('corvo1',.35),'0.1|1600':()=>{},'0.05|2400':()=>{},'0.04|2800':()=>{},'1.2|90':()=>t('splash2',.9,.55),'0.35|180':()=>vento(1,.5)};
  const _n=noiseBurst;noiseBurst=function(dur=.18,freq=900,vol=.2){if(!realAudio.ready)return;if(freq<=110&&dur>1&&!M[dur+'|'+freq])return _n(dur,freq,vol);/* trovão: já é gravado */const f=M[dur+'|'+freq];if(f)return f(vol);if(freq<450)tomba(Math.min(1,vol*2.4),.8);else if(freq<1500)madeira(Math.min(1,vol*2));else ferro(Math.min(1,vol*2),1.1,.5);};
  /* o sino só toca onde há sino. O resto era sino por falta de outro som */
  const B={'196|0.25':()=>{madeira(.8,.75);t('torce1',.4,1,{de:.1,dur:.8});},'196|1.1':()=>{ferro(.9,.8,1);tomba(.9,.8);},'147|0.9':()=>t('correnteTensa',.7,.8),'55|1.6':()=>t('fole1',1,.4),'110|0.7':()=>t('corrente1',.6,.9),'58|2.2':()=>t('ferroFundo1',.9,.8,{dur:2.4}),'73|2.2':()=>t('ferroFundo1',.9,.9,{dur:2.4}),'62|0.9':()=>t('corrente1',.9,.6),
    '73|2.6':()=>t('ferroFundo2',.5,.7),'55|2.4':()=>t('ferroFundo3',.45,.7),'70|1.6':()=>{t('corrente1',.7,.8);t('ferroFundo3',.6,1);},'392|0.8':()=>{},'262|1.4':()=>{},'220|1.6':()=>{},'110|1.4':()=>{}};
  const _b=bellTone;bellTone=function(freq=98,dur=2.2,vol=.32){const f=B[freq+'|'+dur];return f?f(vol):realAudio.ready?_b(freq,dur,vol):undefined;};
  dryThud=function(){tomba(1,.6);t('rochedo1',.5,.7,{de:30.4,dur:1});};drip=function(){t('gotaMina1',.3,1,{de:Math.random()*10,dur:1.6});};crowCaw=function(){t('corvo1',.35);};cricketChirp=dogBark=voiceBlip=function(){};
  /* 'metal' era um ronco de chapa de quatro segundos, igual para tudo. Forte e agudo é lâmina com lâmina; forte e grave, pancada em escudo ou placa;
     fraco é a armadura que mexe com quem a veste. O chamado (prio 3) continua o ronco */
  V8.som=function(n,x,z,o){if(n!=='metal'||!o||o.prio===3)return S.apply(this,arguments);const v=o.v??.5,r=o.rate||1;
    if(v>=.7)return r>=1.2?S('espada',x,z,{...o,rate:r/1.35}):S('escudo',x,z,{...o,rate:Math.min(1.1,.25+r*.75)});return r<1?S('chapa',x,z,{...o,rate:.35+r*.7}):S('malha',x,z,{...o,rate:Math.min(1.2,r)});};
  V8.sonsGravados={M,B,feito};
}
