/* ---------- CICLO DE DIA E NOITE DE 90 MINUTOS (DayNightCycleManager) ----------
   Pedido de Felipe em 31/12/2026. Um dia inteiro passa em 90 minutos reais, em oito fases:
   dia pleno 40 min, hora dourada 9, poente 5, hora azul 6, noite plena 15, hora azul da manhã 5,
   nascer do sol 4 e hora dourada da manhã 6.

   O relógio lógico continua sendo dayCycle.hour: rotina dos moradores, sino, janelas, save e
   constelações seguem lendo a hora como sempre. O que muda:
   - a hora anda em velocidade diferente em cada fase (o dia de 9,8 h passa em 40 min, a noite de
     9,4 h em 15 min, o poente de 0,6 h em 5 min);
   - a altura do sol sai de uma curva cúbica monótona sobre os quadros-chave, e não do seno da hora:
     o sol desacelera perto do horizonte e acelera no meio do dia, sem parar e sem dente;
   - a cor da luz, do céu, do hemisfério e da névoa sai de uma tabela de oito fases (aqui embaixo),
     que 10-luz.js lê no lugar da tabela por hora; clima, bioma e noite estrelada continuam por cima;
   - o sol apaga na hora azul e a lua acende depois, com a troca de direção no ponto em que as duas
     forças são zero (sem estalo);
   - a sombra do sol nunca fica abaixo de 8 graus, mesmo com o disco a -2;
   - janelas e lampiões acendem na hora azul e apagam na hora azul da manhã.
   Nada aqui aloca memória por quadro.
   Controle de teste: F8 abre a régua do tempo; console: "ciclo 60", "ciclo t 0.4", "ciclo fase poente";
   endereço: ?ciclo=60&cicloT=0.4. ?ciclo=antes volta ao relógio antigo de 12 minutos. */
{
  const {ss,mix}=V8,clamp=V8.clamp,C=h=>new THREE.Color(h),RAD=Math.PI/180;
  const DUR=5400;
  /* id, nome, duração (s), hora em que começa (horas corridas a partir das 7h12; passam de 24 de madrugada) */
  const FASES=[
    ['dia','Dia pleno',2400,7.2],
    ['douradaTarde','Hora dourada',540,17.0],
    ['poente','Poente',300,18.0],
    ['azulTarde','Hora azul',360,18.6],
    ['noite','Noite plena',900,19.5],
    ['azulManha','Hora azul da manhã',300,28.9],
    ['nascente','Nascer do sol',240,29.7],
    ['douradaManha','Hora dourada da manhã',360,30.4]
  ].map(([id,nome,dur,h0],i)=>({id,nome,dur,h0,i}));
  {let t=0;for(let i=0;i<FASES.length;i++){const f=FASES[i];f.t0=t;t+=f.dur;f.t1=t;f.h1=i<FASES.length-1?FASES[i+1].h0:FASES[0].h0+24;}}

  /* altura do sol em graus, por tempo do ciclo. Na noite o sol desce até -38 (ninguém vê) e volta */
  const EL=[[0,15],[1200,75],[2400,15],[2940,4],[3240,-2],[3600,-12],[4050,-38],[4500,-12],[4800,-2],[5040,4],[5400,15]];
  /* curva cúbica de Hermite monótona (Fritsch-Butland), periódica: sem ultrapassar os quadros-chave */
  const nE=EL.length,tE=new Float64Array(nE),yE=new Float64Array(nE),mE=new Float64Array(nE);
  for(let i=0;i<nE;i++){tE[i]=EL[i][0];yE[i]=EL[i][1];}
  {const d=i=>(yE[i+1]-yE[i])/(tE[i+1]-tE[i]),h=i=>tE[i+1]-tE[i];
   const tan=(d0,d1,h0,h1)=>d0*d1<=0?0:(3*(h0+h1))/((2*h1+h0)/d0+(h1+2*h0)/d1);
   for(let i=1;i<nE-1;i++)mE[i]=tan(d(i-1),d(i),h(i-1),h(i));
   mE[0]=mE[nE-1]=tan(d(nE-2),d(0),h(nE-2),h(0));}
  function elevacao(t){t=((t%DUR)+DUR)%DUR;let i=0;while(i<nE-2&&t>tE[i+1])i++;
    const h=tE[i+1]-tE[i],u=(t-tE[i])/h,u2=u*u,u3=u2*u;
    return (2*u3-3*u2+1)*yE[i]+(u3-2*u2+u)*h*mE[i]+(-2*u3+3*u2)*yE[i+1]+(u3-u2)*h*mE[i+1];}

  /* ---- paleta das oito fases (cores em sRGB, como o resto do jogo escreve) ----
     t: segundo do ciclo · dir/dirI: cor e força do sol ou da lua · ceu/chao/hemiI: hemisfério ·
     top/mid/hor: zênite, meio e horizonte do céu · glow: halo do sol no horizonte · exp: exposição · dens: névoa
     Direção de arte: fantasia sombria dos anos 80. Terra, ocre, ouro velho, sombra funda e azul de noite de cinema.
     A noite é a aprovada em 25/12 (89zj/89zk mexem por cima); o meio-dia é o de antes, um pouco mais quente. */
  const PAL=[
    /* t     dir      dirI  ceu      chao     hemiI top      mid      hor      glow     exp   dens   — fase que começa aqui */
    [   0, 0xffd2a0,2.85,0xaab8c4,0x4e3f2e,1.02,0x3e5c7a,0x8e9ca6,0xcab494,0x4a3420,1.03,0.0066],/* dia pleno: sol a 15°, manhã */
    [1200, 0xfff0d6,3.90,0xbccad2,0x64543e,1.26,0x55758f,0xa0aeb4,0xbdbfb6,0x2c2a26,0.96,0.0044],/* meio-dia, 75°: Kodak 5247, névoa azul-cinza ao longe */
    [2400, 0xffcf98,3.05,0xaab2b8,0x56432e,1.08,0x44607c,0x939a9e,0xccae88,0x5a3a1e,1.04,0.0054],/* fim do dia, 15° */
    [2940, 0xffa458,2.45,0x9c9aa0,0x4a3624,0.98,0x304a66,0x857c78,0xd69458,0xa0561e,1.16,0.0064],/* hora dourada → poente: âmbar, poeira quente */
    [3240, 0xd8683a,1.15,0x7a7890,0x3a2a22,1.16,0x1e2a46,0x5a4854,0xa45436,0xc04a24,1.46,0.0074],/* poente → hora azul: laranja queimado, ocre e vermelho escuro */
    [3600, 0x8ba4cc,1.50,0x5e7298,0x262226,1.35,0x081026,0x1a2442,0x483648,0x3a1a2c,1.50,0.0074],/* hora azul → noite: cobalto e violeta, resto magenta baixo */
    [4050, 0x8fabd6,1.90,0x5f7699,0x262226,1.35,0x04070f,0x0c1626,0x1d2a3c,0x000000,1.48,0.0064],/* meia-noite (a aprovada) */
    [4500, 0x92add4,1.80,0x63789a,0x282326,1.35,0x060b16,0x122036,0x2b3646,0x0c0a12,1.46,0.0072],/* noite → hora azul da manhã */
    [4800, 0xff9a78,1.00,0x7c86a0,0x2c231e,0.86,0x1b2c48,0x5a6078,0xae8a8e,0x6a3a40,1.20,0.0090],/* hora azul → nascer: ardósia, horizonte rosa-lavanda */
    [5040, 0xffb48c,2.00,0x98a4b8,0x3e3226,0.94,0x2c4a6a,0x7c8a9a,0xd4a088,0x7a4430,1.08,0.0084] /* nascer → hora dourada da manhã: luz rasante rosada, névoa fria */
  ].map(k=>({t:k[0],dir:C(k[1]),dirI:k[2],sky:C(k[3]),gnd:C(k[4]),hemiI:k[5],top:C(k[6]),mid:C(k[7]),hor:C(k[8]),glow:C(k[9]),exp:k[10],dens:k[11]}));
  PAL.push(Object.assign({},PAL[0],{t:DUR}));
  const CORES=['dir','sky','gnd','top','mid','hor','glow']/* glow sempre por último */,NUMS=['dirI','hemiI','exp','dens'];

  /* a lua e o sol trocam de direção onde as duas forças são zero */
  const TROCA=-4.5;
  /* quando a lua é a luz: do primeiro ao último instante abaixo de TROCA (achado na curva, uma vez) */
  let luaT0=0,luaT1=0;{let a=false;for(let t=0;t<DUR;t+=1){const b=elevacao(t)<TROCA;if(b&&!a)luaT0=t;if(!b&&a)luaT1=t;a=b;}if(luaT1<luaT0)luaT1+=DUR;}
  /* janelas e lampiões: sobem no começo da hora azul, descem durante a hora azul da manhã */
  const AZ=FASES[3],AM=FASES[5];

  class DayNightCycleManager{
    constructor(){
      this.ativo=!/[?&]ciclo=antes/.test(location.search);
      this.duracao=DUR;this.fases=FASES;this.paleta=PAL;
      this.timeScale=1;this.t=0;this.fase=FASES[0];this.luzes=0;this.luzesOn=false;
      this.elev=15;this.azim=0;this.pesoSol=1;this.pesoLua=0;
      this.estado={glow:new THREE.Color(),solDir:new THREE.Vector3(0,.26,-1)};
      this._fase=[];this._luz=[];this._dirLuz=new THREE.Vector3();
      this._ultFase=null;this._ultLuz=null;
    }
    /* hora (0-24) → segundo do ciclo, e o contrário: reta dentro de cada fase */
    tDaHora(h){h=((h%24)+24)%24;if(h<FASES[0].h0)h+=24;
      for(let i=0;i<FASES.length;i++){const f=FASES[i];if(h<f.h1)return f.t0+(h-f.h0)/(f.h1-f.h0)*f.dur;}return 0;}
    horaDoT(t){t=((t%DUR)+DUR)%DUR;for(let i=0;i<FASES.length;i++){const f=FASES[i];if(t<f.t1)return (f.h0+(t-f.t0)/f.dur*(f.h1-f.h0))%24;}return FASES[0].h0;}
    faseDoT(t){t=((t%DUR)+DUR)%DUR;for(let i=0;i<FASES.length;i++)if(t<FASES[i].t1)return FASES[i];return FASES[0];}
    elevacao(t){return elevacao(t);}
    /* rumo do sol: nasce a leste, passa pelo sul e se põe a oeste; de noite volta por baixo */
    azimute(t){const a=FASES[6].t0-(FASES[6].t0-FASES[5].t0)*.5;/* ~ -6°, no meio da hora azul da manhã */
      const dia=FASES[3].t0+(FASES[3].t1-FASES[3].t0)*.5+DUR-a;/* até o meio da hora azul da tarde */
      let u=((t-a)%DUR+DUR)%DUR;return u<dia?u/dia*Math.PI:Math.PI+(u-dia)/(DUR-dia)*Math.PI;}
    /* direção de um astro com altura el (graus) e rumo az, no mesmo desenho do jogo antigo (leste = +x, sul = -z) */
    direcao(el,az,out){const hx=Math.cos(az),hz=-.38-.20*Math.sin(az),m=Math.hypot(hx,hz)||1,ce=Math.cos(el*RAD);
      return out.set(hx/m*ce,Math.sin(el*RAD),hz/m*ce);}
    /* chamado depois do sampleDay antigo: sol, luz do dia e fase saem do ciclo */
    aplica(dc){if(!this.ativo)return;
      const t=this.t=this.tDaHora(dc.hour);this.fase=this.faseDoT(t);
      const el=this.elev=elevacao(t),az=this.azim=this.azimute(t);
      this.direcao(el,az,dc.sunDir);this.estado.solDir.copy(dc.sunDir);
      dc.sunElev=dc.sunDir.y;dc.daylight=ss(-.06,.28,dc.sunElev);
      this.pesoSol=ss(TROCA,1,el);this.pesoLua=ss(TROCA,-11,el);
      dc.fase8=this.fase.id;
      const l=t>=AZ.t0&&t<AM.t0?ss(AZ.t0,AZ.t0+AZ.dur*.6,t):t>=AM.t0&&t<AM.t1?1-ss(AM.t0,AM.t1,t):0;
      this.luzes=l;V8.luzesArtificiais=l;}
    /* a luz direcional: o sol, com a sombra presa a 8 graus; ou a lua, de 15 a 55 graus ao longo da noite */
    luzDe(dc){const o=this._dirLuz;
      if(this.elev>TROCA)return this.direcao(Math.max(8,this.elev),this.azim,o);
      let u=this.t;if(u<luaT0)u+=DUR;u=clamp((u-luaT0)/(luaT1-luaT0),0,1);
      const el=15+40*Math.sin(u*Math.PI),md=dc.moonDir;let hx=md.x,hz=md.z;const m=Math.hypot(hx,hz);
      if(m<1e-4){hx=-1;hz=.38;}const k=Math.cos(el*RAD)/(Math.hypot(hx,hz));return o.set(hx*k,Math.sin(el*RAD),hz*k);}
    /* a tabela das oito fases no estado da luz (V8.S de 10-luz.js); força do astro já com a troca */
    amostra(S){const t=this.t;let i=0;while(i<PAL.length-2&&t>PAL[i+1].t)i++;
      const a=PAL[i],b=PAL[i+1],f=ss(0,1,(t-a.t)/(b.t-a.t));
      for(let j=0;j<CORES.length-1;j++){const k=CORES[j];S[k].copy(a[k]).lerp(b[k],f);}/* glow é o último: fica no estado do ciclo */
      this.estado.glow.copy(a.glow).lerp(b.glow,f);
      S.dirI=mix(a.dirI,b.dirI,f)*(this.elev>TROCA?this.pesoSol:this.pesoLua);S.hemiI=mix(a.hemiI,b.hemiI,f);
      S.exp=mix(a.exp,b.exp,f);S.dens=mix(a.dens,b.dens,f);}
    /* eventos: só disparam no quadro em que algo muda */
    tick(){if(!this.ativo)return;
      if(this.fase!==this._ultFase){const de=this._ultFase;this._ultFase=this.fase;if(de)for(let i=0;i<this._fase.length;i++)try{this._fase[i](this.fase,de);}catch(e){console.warn(e);}}
      const on=this.luzes>.5;if(on!==this._ultLuz){const ini=this._ultLuz===null;this._ultLuz=on;this.luzesOn=on;if(!ini)for(let i=0;i<this._luz.length;i++)try{this._luz[i](on);}catch(e){console.warn(e);}}}
    /* ---- controle público ---- */
    setTimeNormalized(x){setDayHour(this.horaDoT(clamp(+x||0,0,1)*DUR));return this;}
    getTimeNormalized(){return this.t/DUR;}
    setTimeScale(k){this.timeScale=clamp(+k||0,0,3600);return this;}
    setPhase(id){const f=FASES.find(f=>f.id===id||f.nome.toLowerCase()===String(id).toLowerCase());if(f)setDayHour(this.horaDoT(f.t0+1));return f||null;}
    onPhaseChange(fn){this._fase.push(fn);return this;}
    onArtificialLightsToggle(fn){this._luz.push(fn);fn(this.luzes>.5);return this;}
  }
  const ciclo=V8.ciclo=new DayNightCycleManager();
  V8.DayNightCycleManager=DayNightCycleManager;
  {const q=new URLSearchParams(location.search),v=q.get('ciclo');if(v&&isFinite(+v))ciclo.setTimeScale(+v);}

  if(ciclo.ativo){
    /* o sol do ciclo entra logo depois do sampleDay antigo (89zk põe a lua por cima, depois) */
    const _sd=sampleDay;sampleDay=function(){const r=_sd();ciclo.aplica(dayCycle);return r;};
    dayCycle.luzDe=()=>ciclo.luzDe(dayCycle);
    /* o relógio: a hora anda o que o ciclo andou. O advanceDay antigo continua tocando o sino e virando o dia */
    const _ad=advanceDay;advanceDay=function(dt){if(dt<=0)return;
      const t0=ciclo.tDaHora(dayCycle.hour),t1=t0+Math.min(dt*ciclo.timeScale,DUR*.45);
      let dh=ciclo.horaDoT(t1)-dayCycle.hour;dh=((dh%24)+24)%24;if(dh>12&&ciclo.timeScale<=0)dh=0;
      _ad(dh*DAY_LENGTH/24);ciclo.tick();};
    sampleDay();
  }

  /* ---- RITMO: o relógio das esperas ----
     O dia ficou 7,5 vezes mais longo, mas fome, sede e cansaço já contam segundos de verdade. As esperas
     que contavam dias (inimigo que volta, bicho que repovoa, loja que repõe, doença, osso quebrado, toxina,
     comida que estraga, brasa, lenha, fogueira, frio) foram afinadas com o dia de 12 minutos. Elas passam a
     ler este relógio, que anda um dia a cada 12 minutos reais, como antes; dormir e esperar somam as horas
     puladas, como antes. O calendário (gameDay, hora, estação, lua, caravana, conversa do dia) não muda.
     V8.agoraR(): dias, com fração · V8.diaR(): dia inteiro · com ?ciclo=antes os dois são o calendário. */
  {const DIA_VELHO=720;let R=null,ultDia=gameDay,proprio=false;
   const cal=()=>gameDay+dayCycle.hour/24;
   if(ciclo.ativo){
     V8.agoraR=()=>{if(R===null)R=cal();if(gameDay<ultDia)R=cal();ultDia=gameDay;return R;};
     V8.diaR=()=>Math.floor(V8.agoraR());
     /* o tempo que corre, na velocidade da régua de teste também */
     const _ad=advanceDay;advanceDay=function(dt){if(dt>0){V8.agoraR();R+=Math.min(dt*ciclo.timeScale,DUR*.45)/DIA_VELHO;}return _ad(dt);};
     /* as horas puladas (dormir, descansar, esperar) contam como antes; a régua e o console de teste não */
     const _sh=setDayHour;setDayHour=function(h){V8.agoraR();const de=dayCycle.hour,r=_sh(h);if(!proprio&&typeof started!=='undefined'&&started){R+=(((dayCycle.hour-de)%24)+24)%24/24;}return r;};
     const _tn=ciclo.setTimeNormalized,_tp=ciclo.setPhase;
     ciclo.setTimeNormalized=function(x){proprio=true;try{return _tn.call(this,x);}finally{proprio=false;}};
     ciclo.setPhase=function(id){proprio=true;try{return _tp.call(this,id);}finally{proprio=false;}};
   }else{V8.agoraR=cal;V8.diaR=()=>gameDay;}
   const _se=V8.saveExtra;V8.saveExtra=()=>({...(_se?_se():{}),ritmo:+V8.agoraR().toFixed(4)});
   const _ax=V8.applyExtra;V8.applyExtra=v=>{if(_ax)_ax(v);if(!ciclo.ativo)return;const q=+(v&&v.ritmo);ultDia=gameDay;R=Number.isFinite(q)&&q>=cal()-1e-6?q:cal();};}
}
