/* ---------- V8.89zzg — SALTO, QUEDA E POUSO (Felipe, 26/12) ----------
   Antes o corpo descia grudado no chão: passar de um muro era aparecer lá embaixo, e queda não machucava.
   Agora quem pisa fora cai. O pouso dobra o joelho conforme a velocidade; de muito alto, a mão vai ao chão.
   Dano, em parte da vida máxima: o que passa da altura segura, pela carga que se veste, menos o que a Agilidade e o Vigor aparam. */
{
  const {clamp,mix,ss}=V8,G=13.5,S=V8.salto={ar:0,vy:0,dobra:0,mao:0,solta:0,prep:0,am:0,ult:null};
  let voa=false,pico=0,fy0=null,x0=0,z0=0,zona='',imp=0,A=0,t=9,D=.3,tar=0;
  const folga=()=>{return player.dead||player.swimming||V8.montado&&V8.montado()||V8.cena||V8.escala&&V8.escala.on||V8.capturado&&V8.capturado()||(V8.trapaca&&V8.trapaca.fly);};
  const carga=()=>clamp(V8.peso?V8.peso.kg()/V8.peso.cap():.4,0,1.3);
  const at=k=>V8.prog&&player.at?V8.prog.ef(player.at[k]||10):10;
  /* altura que não machuca, em metros, e o dano em vida */
  S.segura=()=>{const ag=at('agi');return Math.max(1.8,3.4+.030*(ag-10)-1.1*Math.max(0,carga()-.40));};
  S.dano=h=>{const e=h-S.segura();if(e<=0)return 0;const ag=at('agi'),vi=at('vig'),c=carga();return Math.round(player.maxHp*.052*Math.pow(e,1.32)*(.72+.80*c)*(1-clamp((ag-10)*.0060,0,.36))*(1-clamp((vi-10)*.0035,0,.20)));};
  S.sobe=v=>{S.prep=.085;imp=v;};
  const fala=(n,o)=>V8.som&&V8.som(n,player.pos.x,player.pos.z,o);
  const pousa=(h,v)=>{const p=player.pos,c=carga(),agua=player.swimming,k=ss(2.2,11,v)*(.80+.35*Math.min(1,c));voa=false;V8.pulo=0;S.vy=0;tar=0;
    A=clamp(.09+.30*k,0,.38);t=0;D=mix(.26,.95,ss(4.5,12,v))*(.88+.30*Math.min(1,c));S.mao=ss(7.2,10,v);
    const d=agua?0:S.dano(h);S.ult={h:+h.toFixed(2),v:+v.toFixed(2),dano:d,segura:+S.segura().toFixed(2),carga:+c.toFixed(2)};
    fala('queda',{v:mix(.22,.95,k),rate:mix(1.35,.78,k),prio:1});if(c>.40)fala('metal',{v:.10+.22*k*c,rate:.8});V8.poeira(p.x,p.z,Math.round(4+12*k));camShake=Math.max(camShake,mix(.05,.38,k));
    const f=mix(.62,.12,k);player.vel.x*=f;player.vel.z*=f;
    if(d>0&&!player.god&&!(V8.trapaca&&V8.trapaca.god)){player.hp-=d;player.hurtT=Math.max(player.hurtT||0,.25);player.pain=Math.min(100,(player.pain||0)+d*.6);player.healT=0;if(player.hp<=0){player.hp=0;die();return;}}
    if(d>player.maxHp*.12)flashPrompt(c>.7?'O peso caiu junto com você.':'O chão cobrou a altura.');};
  /* degrau não é queda: meio passo adiante o chão tem de estar mais de 60 cm abaixo de onde se pisava */
  const fundo=(p,z,mv)=>fy0-floorYAt(z,p.x+(p.x-x0)/mv*.45,p.z+(p.z-z0)/mv*.45)>.60;
  S.tick=dt=>{if(!(dt>0))return;const pu0=V8.pulo,p=player.pos,z=player.zone,fy=floorYAt(z,p.x,p.z),mv=Math.hypot(p.x-x0,p.z-z0),pulou=z!==zona||fy0===null||mv>1.6;const df=pulou?0:fy0-fy;
    if(folga()){voa=false;S.prep=0;S.vy=0;}
    else{
      if(S.prep>0&&(S.prep-=dt)<=0){S.prep=0;voa=true;S.vy=imp;V8.pulo=Math.max(.01,V8.pulo);pico=fy+V8.pulo;fy0=fy;}
      else if(voa){if(pulou){voa=false;V8.pulo=0;S.vy=0;}else{V8.pulo+=df;S.vy-=G*dt;V8.pulo+=S.vy*dt;tar+=dt;pico=Math.max(pico,fy+V8.pulo);if(V8.pulo<=0)pousa(Math.max(0,pico-fy),Math.max(0,-S.vy));}}
      /* o chão fugiu mais depressa do que uma pessoa desce andando: é queda */
      else if(!pulou&&!(V8.degrau&&V8.degrau.w>.3&&df<.62)/* descer escada depressa é descer, não cair */&&!(V8.pulo>.01)/* no alto por outra mão: o Ogro */&&mv>.004&&df>mv*1.25&&(df>.42||df/dt>7.5&&df>.06)&&fundo(p,z,mv)){voa=true;player.rollT=0;V8.pulo=df;S.vy=0;pico=fy0;tar=0;V8.agachado=false;}}
    /* o corpo já foi posto neste quadro com a altura de antes: acerta aqui, senão pisca lá embaixo */
    if(P.g&&V8.pulo!==pu0)P.g.position.y+=V8.pulo-pu0;
    fy0=fy;x0=p.x;z0=p.z;zona=z;
    S.ar+=((voa?1:0)-S.ar)*(1-Math.exp(-dt*(voa?13:26)));if(S.ar<.004)S.ar=0;S.solta=voa?ss(.55,1.0,tar)*ss(-5,-8,S.vy):0;
    /* o joelho cede em sete centésimos e volta devagar */
    t+=dt;const am=t<.07?ss(0,.07,t):1-ss(.07+D*.22,.07+D,t);S.am=A*am/.38;S.dobra=S.prep>0?.13*ss(.085,.02,S.prep):A*am;
    /* enquanto amortece, o corpo quase não anda */
    if(!voa&&t<D){const f=.75*S.am;p.x-=player.vel.x*dt*f;p.z-=player.vel.z*dt*f;x0=p.x;z0=p.z;fy0=floorYAt(z,p.x,p.z);}};
  S.voa=()=>voa;S.carga=carga;
  /* teste: solta o corpo de uma altura */
  S.cai=h=>{const p=player.pos;fy0=floorYAt(player.zone,p.x,p.z);x0=p.x;z0=p.z;zona=player.zone;voa=true;V8.pulo=h;pico=fy0+h;S.vy=0;tar=0;};
}
