/* ---------- V8.89zz3b — DIREÇÃO DE ÁUDIO ----------
   Ordem de Felipe, 28/12/2026: som gravado, ambiente que manda, música rara, corpo que respira. Regras em docs/DIRECAO-DE-AUDIO.md.
   1. Ambiente: cada terreno tem o próprio vento, em camadas que entram e saem devagar, e de tempos em tempos o lugar quase cala.
   2. Corpo: um cansaço só manda na respiração. Fôlego curto, gasto e exaustão são três camadas; uma boca só, e a dor passa na frente.
      Camada sem gravação aprovada fica muda: nunca um substituto.
   3. Saem o tinido de espada em todo golpe, o sino e o trovão lentos dos chefes, a segunda leva de passos e a trilha de orquestra. */
direcao:{
  const W=V8.direcaoSom={log:[],leitos:{},falta:{},respiro:1};if(SOM_ANTIGO)break direcao;
  const R=Math.random,{ss,mix}=V8,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),tem=n=>!!(realAudio.ready&&(realAudio.buffers[n]||realAudio.buffers[n+'1']));

  /* ---- 3: o que sai ---- */
  playReal=(n,vol=.4,rate=1)=>{if(!n||n==='sword'||n==='crow'||n==='dog'||n==='steps')return false;const p=player.pos,o={v:vol*1.6,rate,ref:9,livre:1};
    if(n==='thunder'){const a=R()*6.283,d=60+R()*50;return V8.som('trovao',p.x+Math.cos(a)*d,p.z+Math.sin(a)*d,{v:1,ref:70,max:200,prio:1,livre:1});}
    return V8.som(n,p.x,p.z,o);};
  if(V8.tickTrilha)V8.tickTrilha=()=>{};/* a orquestra não toca mais; as peças ficam no disco só para ?som=antigo */

  /* ---- 1: ambiente ---- */
  const L={},P=(k,x,z)=>V8.relevo&&V8.relevo.peso?V8.relevo.peso(k,x,z)||0:0;
  const leito=(id,n,alvo,rate=1,corte=0)=>{W.leitos[id]=+alvo.toFixed(3);let q=L[id];if(!q){if(alvo<=.002||!ambMaster)return;const b=realAudio.buffers[n]||realAudio.buffers[n+'1'];if(!b)return;const g=audioCtx.createGain(),f=audioCtx.createBiquadFilter();g.gain.value=0;f.type='lowpass';f.frequency.value=corte||16000;f.connect(g);g.connect(ambMaster);q=L[id]={g,f,fio:V8.fio(b,f,rate,g.gain)};}
    const t=audioCtx.currentTime;q.g.gain.setTargetAtTime(alvo,t,alvo>q.g.gain.value?2.2:3.2);if(corte)q.f.frequency.setTargetAtTime(corte,t,1.6);};
  /* rajada: chega, fica e passa; nunca no mesmo intervalo */
  let raj=0,rajA=.3,rajT=0,calmaT=150+R()*160,calma=0;
  const ambiente=q=>{if((rajT-=q)<=0){rajT=3+R()*11;rajA=Math.pow(R(),1.6);}raj+=(rajA-raj)*Math.min(1,q*.45);
    const x=player.pos.x,z=player.pos.z,fora=player.zone==='vila',w=clamp(weather.cur.wind||0,0,1.4),casa=V8.abrigo;
    /* o lugar cala: a cada 3 a 6 minutos de calma, meio minuto quase sem nada. Perigo ou temporal desfaz */
    if(V8.duck>.1||(weather.cur.storm||0)>.4){calma=0;calmaT=Math.max(calmaT,90);}else if(calma>0){calma-=q;}else if((calmaT-=q)<=0){calma=22+R()*20;calmaT=180+R()*180;}
    W.respiro+=((calma>0?.28:1)-W.respiro)*Math.min(1,q*.22);
    if(!fora){for(const id in L)leito(id,'',0);return;}
    const T=V8.terras?V8.terras(x,z):{},gelo=T.gelo||0,areia=T.areia||0,brejo=T.brejo||0,arv=clamp(P('pinho',x,z)+.7*P('mata',x,z),0,1)*(1-gelo*.4)*(1-areia),alto=ss(60,190,groundH(x,z)),k=W.respiro,f=(.62+.6*w)*(.7+.6*raj);
    leito('campo','wind',k*f*(1-arv*.65)*(1-areia*.75)*(1-gelo*.5)*(1-brejo*.45)*(.75+.5*alto),1,900+3800*raj*(.4+.6*w));
    leito('pinho','pinho1',k*arv*(.26+.5*w)*(.6+.6*raj),1,2600+6500*raj);
    leito('gelo','wind',k*Math.max(gelo,alto*.6)*(.30+.55*w)*(.5+.8*raj)*(tem('ventoNeve')?.5:1),.68,520+1500*raj);
    /* neve: o vento que assobia, a nevasca que enche e a chuva que gela ao cair; na casa, o vento da fresta */
    if(tem('ventoNeve')){const n=clamp(weather.cur.snow||0,0,1),ch=clamp(weather.cur.rain||0,0,1),fr=Math.max(gelo,alto*.5);leito('assobio','ventoNeve',k*fr*(.10+.34*w)*(.3+raj),1,1800+5200*raj);leito('nevasca','nevasca',Math.max(n,fr*(weather.cur.storm||0))*(.15+.33*w)*(.6+.6*raj)*(casa?.3:1),1,casa?700:9000);
      leito('gelada','chuvaGelo',fr*ch*.32*(casa?.3:1),1,casa?900:12000);leito('fresta','ventoFresta',casa?(.05+.3*w)*(.3+raj):0);leito('largo','ventoLargo',k*alto*(1-arv)*(.06+.3*w)*(.3+.9*raj),1,1500+4500*raj);}
    leito('deserto','ventodeserto',k*areia*(.4+.45*w)*(.6+.6*raj));
    leito('rajada','rajadadeserto',k*areia*ss(.45,.95,raj)*(.25+.4*w));};

  /* ---- 2: corpo ---- */
  const C=V8.corpoSom={esf:0,fase:0,periodo:3.8,camada:'',boca:0,frio:0,n:{resp:0,voz:0}};
  const nota=(n,ok)=>{W.log.push([+(audioCtx?audioCtx.currentTime:0).toFixed(2),n,ok?1:0,+C.esf.toFixed(2)]);if(W.log.length>120)W.log.shift();if(!ok)W.falta[n]=(W.falta[n]||0)+1;};
  /* uma boca só: voz de peso maior corta a menor em quatro centésimos; a de peso menor espera calada */
  let fonte=null,peso=0,ditas=-9;const EMPRESTA={vozEsquiva:'vozLeve',vozPulo:'vozLeve',vozPouso:'vozLeve'};/* o mesmo sopro de esforço serve, enquanto não há um próprio */
  const diz=(n,v,p,rate=1)=>{const t=audioCtx.currentTime;if(t<C.boca&&p<=peso)return false;if(!tem(n)&&EMPRESTA[n])n=EMPRESTA[n];if(n.startsWith('voz')){/* o grito aberto desce um tom e meio: esforço contido, de adulto */rate*=.91;if(p<4&&t-ditas<1.6)return false;}const ok=tem(n);nota(n,ok);if(!ok)return false;if(fonte&&t<C.boca)try{fonte.g.gain.cancelScheduledValues(t);fonte.g.gain.setTargetAtTime(0,t,.012);fonte.s.stop(t+.07);}catch(e){}
    if(!V8.som(n,player.pos.x,player.pos.z,{v:clamp(v,.03,1),rate,ref:9,prio:p>3?1.9:1,bus:'corpo'}))return false;fonte=V8.ultimaFonte;peso=p;C.boca=t+fonte.dur;if(p>1){C.n.voz++;ditas=t;}return true;};
  C.diz=diz;
  /* o jogo antigo punha um fôlego só, igual e alto, no protagonista sufocado: agora é a boca dele que respira, e baixo enquanto não há gravação própria */
  {const _s=V8.som;V8.som=function(n,x,z,o){if(n==='folego'&&Math.hypot(x-player.pos.x,z-player.pos.z)<.3&&(!o||!(o.rate>2))){if(tem('respExausta')){C.esf=Math.max(C.esf,.8);return true;}return _s.call(this,n,x,z,{...o,v:(o&&o.v||.5)*.35,bus:'corpo'});}return _s.apply(this,arguments);};}
  const cabe=ch=>R()<ch;/* nem todo gesto tem voz: gemido em todo golpe vira boneco */
  let ant={atk:0,hurt:0,roll:0,pulo:0,hp:null,dead:false,sub:0,swim:false},tFrio=0,tDor=6,tTosse=0,tCinza=50,chao='',tChao=0,calmo=0,braco=0;
  const corpo=dt=>{const p=player,t=audioCtx.currentTime,vivo=!p.dead,st=p.maxSt?clamp(p.st/p.maxSt,0,1):1,hp=p.maxHp?p.hp/p.maxHp:1,vel=Math.hypot(p.vel.x,p.vel.z),carga=encumbrance(),sub=V8.nado&&V8.nado.sub>.5,mont=V8.montaria&&V8.montaria.montado;
    /* quanto o corpo pede de ar */
    const pede=clamp(Math.pow(1-st,.85)*.9+(!mont&&vel>4.4?.22:!mont&&vel>1?.05:0)+(p.swimming?.16:0)+Math.max(0,carga-.8)*.35*(vel>1?1:.3)+(1-hp)*.18+braco,0,1);
    braco=Math.max(0,braco-dt*.05);C.esf+=(pede-C.esf)*Math.min(1,dt*(pede>C.esf?.55:.13));const e=C.esf;C.periodo=mix(4.2,1.05,Math.pow(e,.75));
    /* gestos */
    if(vivo){const f=.35+.45*e;
      if(p.atkT>ant.atk+.05){braco=Math.min(.35,braco+(p.atkHeavy?.09:.04));if(cabe(p.atkHeavy?.6:.16+.3*e))diz(p.atkHeavy?'vozPesado':'vozLeve',(p.atkHeavy?.55:.32)+.25*e,2);}
      if(ant.hp!==null&&ant.hp-p.hp>.8&&p.hurtT>ant.hurt){const d=(ant.hp-p.hp)/(p.maxHp||100);diz(d>.18?'vozDorForte':'vozDor',clamp(.4+d*2.2,.4,1),4);calmo=0;}
      if(p.rollT>0&&ant.roll<=0&&cabe(.45+.3*carga))diz('vozEsquiva',f*.8,2);
      if(V8.pulo>.02&&ant.pulo<=.02&&!sub&&cabe(.6))diz('vozPulo',f*.8,2);
      if(V8.pulo<=.02&&ant.pulo>.9)diz('vozPouso',f,2);
      const ar=V8.nado?V8.nado.ar:1;if(sub)C.arMin=Math.min(C.arMin===undefined?1:C.arMin,ar);
      if(!sub&&ant.sub){diz('vozArFora',.45+.35*(1-C.arMin),3);if(C.arMin<.3)tTosse=1.1;C.arMin=1;}
      /* água engolida: uma ou duas tosses depois do ar. Cinza no fôlego de quem se cansa: uma, de longe em longe */
      if(tTosse>0&&!sub&&(tTosse-=dt)<=0){if(tem('vozTosse')&&!diz('vozTosse',.55,3))tTosse=.3;/* a boca estava ocupada: espera */else if(R()<.5)tTosse=1.7+R();}
      if((tChao-=dt)<=0){tChao=2;chao=V8.somVivo&&V8.somVivo.chao||'';}if(chao==='cinza'&&e>.2&&(tCinza-=dt)<=0){tCinza=60+R()*80;diz('vozTosse',.35,2);}}
    else if(!ant.dead)diz('vozQueda',.9,9);
    /* frio: o queixo bate mais junto quanto maior o frio */
    const quieto=vel<1&&p.atkT<=0,fr=C.frio=vivo?ss(45,90,p.cold||0):0;if(fr>.05&&(tFrio-=dt)<=0){tFrio=mix(16,5,fr)*(.75+R()*.5);if(!sub&&quieto)diz('vozFrio',.18+.35*fr,2);}
    /* dor que não passa */
    const dor=vivo?Math.max(ss(.38,.12,hp),(p.bleed>0?.45:0),ss(35,85,p.pain||0)):0;if(dor>.1&&(tDor-=dt)<=0){tDor=mix(17,6.5,dor)*(.7+R()*.6);if(!sub)diz('vozDorContinua',.2+.35*dor,2);}
    /* a respiração anda na fase do corpo; cada volta é um fôlego inteiro, escolhido pelo tamanho mais perto do ritmo */
    C.fase+=clamp(t-(C.t||t),0,.5)/C.periodo;C.t=t;/* pelo relógio do áudio: com poucos quadros, o jogo atrasa e o fôlego não */if(C.fase>=1){C.fase=t<C.boca?.999:C.fase%1;if(t>=C.boca&&vivo&&!sub&&!V8.pausa){const n=e>.66?'respExausta':e>.34?'respGasta':e>.12?'respCurta':'';C.camada=n;if(n){const ok=tem(n);if(ok){let k=null,m=9;for(let i=0;i<3;i++){const a=V8.saco(n),b=Math.abs(realAudio.buffers[a].duration-C.periodo*.85);if(a!==C.ultimo&&b<m){m=b;k=a;}}k=k||V8.saco(n);C.ultimo=k;const d=realAudio.buffers[k].duration;if(diz(k,.09+.41*Math.pow(e,1.2),1,clamp(d/(C.periodo*.92),.92,1.12)))C.n.resp++;}else nota(n,false);}}}
    ant={atk:p.atkT,hurt:p.hurtT,roll:p.rollT,pulo:V8.pulo||0,hp:p.hp,dead:!!p.dead,sub,swim:p.swimming};};
  /* sentar ao fogo: o ar que sai quando o corpo larga */
  const _r=restAt;restAt=function(){const r=_r.apply(this,arguments);if(audioCtx&&realAudio.ready)setTimeout(()=>diz('vozSuspiro',.45,3),900);return r;};

  let tq=0;const _ua=updateAmbient;updateAmbient=function(dt){_ua(dt);if(!audioCtx||!realAudio.ready||!started)return;if((tq+=dt)>=.25){const q=tq;tq=0;V8.abrigo=player.zone==='vila'&&V8.dentroDeCasa&&V8.dentroDeCasa()?1:0;ambiente(q);}if(dt>0)corpo(Math.min(dt,.1));};
  W.tem=tem;W.SLOTS=['respCurta','respGasta','respExausta','vozLeve','vozPesado','vozDor','vozDorForte','vozDorContinua','vozEsquiva','vozPulo','vozPouso','vozArFora','vozTosse','vozFrio','vozSuspiro','vozQueda'];
}
