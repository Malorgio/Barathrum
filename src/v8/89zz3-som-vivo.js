/* ---------- V8.89zz3 — O SOM VIVO: NADA DE CHIADO, NADA DE LAÇO CURTO ----------
   Ordem de Felipe, 26/12/2026: "priorize os sons, remova sons simples, foque em imersão".
   1. O chiado feito por código, que tocava o jogo inteiro por baixo de tudo, saiu.
   2. O passo era um laço só, igual em qualquer chão. Agora cada pé que pousa toca um passo gravado, e o chão completa: pedra, tábua, neve, areia, água, folha.
   3. Vento, chuva, grilo, água e fogo tocavam dezesseis segundos e repetiam. Cada um virou duas leituras em alturas e durações que não se encontram, com rajada.
   4. Som de longe chega depois, e o morro no meio come o agudo. A mesma gravação não toca duas vezes seguidas.
   Só gravações que o jogo já tinha. */
{
  const R=Math.random,H=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),W=V8.somVivo={passos:0,chao:'',leitos:{},cala:0};
  /* ---- 1: sem chiado ---- */
  const nada={gain:{value:0,setTargetAtTime(){},setValueAtTime(){}},connect(){return this;}};
  ambNoise=()=>nada;startAmbience=function(){if(!windGain)windGain=nada;startAmbient();};

  /* ---- 3: leitos ---- [segunda leitura: altura, peso; rajada: quanto o volume e o brilho andam] */
  const LEITO={wind:[.71,.75,.55],rain:[.87,.7,.22],crickets:[.93,.6,.35],water:[.84,.7,.18],fire:[.88,.6,.15]},vivos=[];
  const monta=()=>{const Q=realAudio.loops;if(!Q||!Q.wind||W.pronto||!audioCtx)return;W.pronto=1;const ac=audioCtx;
    for(const n in LEITO){const L=Q[n];if(!L)continue;
      if(!SOM_ANTIGO){/* 28/12: trechos longos sorteados em vez de laço; chuva e fogo passam para as gravações longas; o vento é tocado por 89zz3b */try{L.src.stop();}catch(e){}L.src.disconnect();if(n==='wind'){L.g.disconnect();continue;}
        const t=ac.createGain();t.gain.value={rain:2.3,crickets:1,water:1.3,fire:.9}[n];if(n==='fire'){L.g.disconnect();L.g.connect(t);t.connect(ac.destination);}
        const B=realAudio.buffers,b=n==='rain'&&B.chuva1||n==='fire'&&B.fogo1||B[n],e=n==='fire'?L.g:t;if(n!=='fire')t.connect(L.g);V8.fio(b,e,1,L.g.gain);if(n!=='fire')V8.fio(b,e,LEITO[n][0],L.g.gain);W.leitos[n]=2;continue;}const[alt,peso,raj]=LEITO[n],b=V8.semEmenda(realAudio.buffers[n]);try{L.src.stop();}catch(e){}L.src.disconnect();const G=[];
      for(const[r,p]of[[1,1],[alt,peso]]){const s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();s.buffer=b;s.loop=true;s.playbackRate.value=r;f.type='lowpass';f.frequency.value=9000;g.gain.value=p*.7;s.connect(f);f.connect(g);g.connect(L.g);s.start(0,R()*b.duration*.9);G.push({s,g,f,p,a:R()*9});if(r===1)L.src=s;}
      vivos.push({n,G,raj});W.leitos[n]=G.length;}
    /* o laço de passos e o burburinho de bar saem de vez */for(const n of['steps','murmur'])if(Q[n]){try{Q[n].src.stop();}catch(e){}Q[n].g.disconnect();}
    /* as curtas que a chuva e o fogo longos aposentaram, e o burburinho, saem da memória */if(!SOM_ANTIGO)for(const[n,q]of[['rain','chuva1'],['fire','fogo1'],['murmur','wind']])if(realAudio.buffers[q])delete realAudio.buffers[n];};
  let tL=0;const sopra=dt=>{if((tL-=dt)>0)return;tL=.5;const t=audioCtx.currentTime,w=weather.cur?weather.cur.wind||0:0;
    for(const v of vivos)for(const[i,q]of v.G.entries()){/* duas ondas lentas que não se repetem juntas: a rajada chega e passa */const o=.5+.5*Math.sin(t*(.061+.017*i)+q.a)*Math.sin(t*(.023+.011*i)+q.a*1.7),k=1-v.raj+v.raj*2*o;q.g.gain.setTargetAtTime(q.p*.7*k,t,1.4);if(v.n==='wind')q.f.frequency.setTargetAtTime(700+3600*o*(.35+.65*clamp(w,0,1)),t,1.6);}};

  /* ---- 2: passos ---- início de cada passo dentro da gravação e quanto ele precisa de volume */
  const PASSO=[[.37,1.0],[1.82,.72],[2.38,1.25],[2.88,1.2],[3.22,.76],[3.83,1.5],[4.90,.73],[5.67,1.25],[6.48,1.1],[7.72,.78]];let ult=-1,ax=null,az=0,pe=0,tP=0;
  const chaoDe=()=>{const x=player.pos.x,z=player.pos.z;if(player.zone!=='vila')return naZona('mina')?'terra':/casa|taverna|cabana/.test(player.zone)?'tabua':'pedra';
    const t=terrainAt('vila',x,z)||{},n=t.name||'';if(t.water||/água/.test(n))return'agua';if(/charco|brejo|lama/.test(n))return'lama';if(t.wood||/tábua|madeira|assoalho/.test(n))return'tabua';if(/pedra|laje|calça|ponte|piso/.test(n))return'pedra';if(/caminho|estrada/.test(n))return'terra';
    const P=V8.relevo?V8.relevo.peso:()=>0,y=groundH(x,z);if(P('gelo',x,z)>.45||y>185)return'neve';if(P('areia',x,z)>.45)return'areia';if(P('cinza',x,z)>.45)return'cinza';if(P('brejo',x,z)>.5)return'lama';if(P('pinho',x,z)+P('mata',x,z)>.5)return'mata';if(V8.destino&&V8.destino('vila',x,z)[0]!=='A província')return'terra';return'relva';};
  const CH={pedra:[1.10,1.0],terra:[.98,.8],tabua:[.90,.75],mata:[.88,.6],relva:[.84,.5],neve:[.70,.35],areia:[.76,.35],cinza:[.80,.45],lama:[.72,.5],agua:[.8,0]};
  /* saco: todos saem uma vez, em ordem sorteada, antes de alguém voltar; e quem fechou um saco não abre o próximo */
  const sacos={},fim={};const saco=V8.saco=n=>{let s=sacos[n];if(!s||!s.length){s=sacos[n]=Object.keys(realAudio.buffers).filter(k=>k===n||k.replace(/\d+$/,'')===n);for(let i=s.length-1;i>0;i--){const j=R()*(i+1)|0;[s[i],s[j]]=[s[j],s[i]];}if(s.length>1&&s[s.length-1]===fim[n])s.unshift(s.pop());}return fim[n]=s.pop();};
  const pisa=v=>{const x=player.pos.x,z=player.pos.z,q=W.chao=chaoDe(),[alt,vol]=CH[q],f=clamp(.30+v*.085,.3,.85)*(V8.agachado&&(typeof V8.agachado==='function'?V8.agachado():V8.agachado)?.4:1)*(encumbrance()>1?1.2:1),S=(n,o)=>V8.som(n,x,z,{ref:9,max:20,prio:-1,bus:'corpo',g:n==='steps'?9:n==='areia1'?8:1,...o});/* g: as duas gravações baixas demais sobem até o tamanho das outras */
    let i;do i=R()*PASSO.length|0;while(i===ult);ult=i;pe^=1;const[de,g]=PASSO[i],B=realAudio.buffers;
    /* um pé gravado para cada chão, com andar e correr separados. Chuva: capim molhado, e poça por cima da pedra e da terra */
    const chuva=weather.cur.rain||0,corre=v>4.6,pe1=(n,vol,r=1)=>{const n1=saco(n),m=V8.medSom[n1]||[0,-20];S(n1,{v:Math.min(1,f*vol*Math.pow(10,(-20-Math.max(m[1],-28))/20)),rate:r*(pe?1:.965)});},
      novo=SOM_ANTIGO?0:q==='tabua'?['passoTabua',.5,corre?1.06:1]:q==='neve'?[corre?'correNeve':'passoNeve',.5,.95]:q==='mata'?[corre?'correMata':'passoMata',.5]:q==='lama'?['passoLama',.42,.95]:q==='relva'&&chuva>.3?['passoCapim',.4]:0,tem=novo&&B[novo[0]+'1'];
    if(!SOM_ANTIGO){if(chuva>.3&&(q==='pedra'||q==='terra')&&B.passoPoca1)pe1('passoPoca',.3*Math.min(1,chuva+.2));
      /* o que se carrega também anda: a bolsa cheia bate, o couro range */const kg=encumbrance();if(kg>.8&&B.carga1&&R()<.75)pe1('carga',Math.min(.34,.12+.3*(kg-.8)),.92);if(B.couro1&&player.armor&&!/trapos|malha|placa/.test(player.armor)&&R()<(corre?.3:.16))pe1('couro',.13,.95);}
    if(tem){pe1(...novo);if(q==='tabua'&&R()<.05&&B.tabuaRange1)pe1('tabuaRange',.3);}
    /* pedra, terra e cinza: bota de caminhada gravada no cascalho, um pé por vez; correndo, a bota que corre */else if(!SOM_ANTIGO&&B.passo1&&(q==='pedra'||q==='terra'||q==='cinza')){const n=saco(v>4.6?'corre':'passo'),m=V8.medSom[n];S(n,{v:Math.min(1,f*(.55+.3*Math.max(0,encumbrance()-.5))*Math.pow(10,(-20-Math.max(m[1],-28))/20)),rate:(q==='pedra'?1.06:q==='cinza'?.86:.95)*(pe?1:.965)});}else if(vol)S('steps',{v:Math.min(1,f*g*vol),rate:alt*(pe?1:.96),de,dur:.34});
    const areia=(vv,r,d)=>S('areia1',{v:f*vv,rate:r*(.92+R()*.16),de:R()*30,dur:d,sobe:.22});
    if(tem){if(q==='mata'&&R()<.05)S('galho1',{v:f*.3,rate:1.3,de:.4,dur:.25});}else if(q==='tabua')S(R()<.5?'tabua1':'tabua2',{v:f*.22,rate:.62+R()*.1,dur:.3});else if(q==='neve')areia(.75,.62,.30);else if(q==='areia'||q==='cinza')areia(.6,.95,.28);else if(q==='relva')areia(.13,1.7,.24);
    else if(q==='mata'){areia(.18,1.5,.26);if(R()<.07)S('galho1',{v:f*.3,rate:1.3,de:.4,dur:.25});}else if(q==='lama')S('splash1',{v:f*.35,rate:.62,dur:.3,sobe:.1});else if(q==='agua')S(R()<.5?'splash1':'nado1',{v:f*.55,rate:1.25+R()*.3,dur:.5,sobe:.08});
    /* cota e placa falam a cada passo */const m=player.armor==='placa'?1:player.armor==='malha'?.8:0;if(m&&R()<.8)S('malha',{v:f*.22*m,rate:(player.armor==='placa'?.8:1)*(.92+R()*.16)});
    W.passos++;};
  /* o som cai junto com o pé: a perna pousa a cada meia volta da passada (o mesmo compasso que firma o pé no chão) */
  let meia=null,anda_=0;const anda=dt=>{const x=player.pos.x,z=player.pos.z;if(ax===null){ax=x;az=z;}const d=H(x-ax,z-az),v=H(player.vel.x,player.vel.z),m=P.gs?Math.floor(P.gs.ph*2+.06):Math.floor(player.walkPh/Math.PI+.5);/* o pé que se vê pousar é o que soa (50-andar): antes o som tinha compasso próprio e batia fora do passo */ax=x;az=z;tP-=dt;
    if(d>3||v<.6||player.dead||player.swimming||player.rollT>0||V8.montaria&&V8.montaria.montado){meia=m;return;}
    /* empurrar parede não é andar */anda_+=(d/Math.max(dt,.001)-anda_)*Math.min(1,dt*8);if(anda_<v*.25){meia=m;return;}
    if(m!==meia&&tP<=0){meia=m;tP=.2;pisa(v);}};

  /* ---- 4: distância e repetição ---- */
  const _s=V8.som,fam={},ultima={};V8.som=function(n,x,z,o){if(!realAudio.ready||!audioCtx)return _s.apply(this,arguments);let nome=n;const q={...o};
    const L=fam[n]||(fam[n]=Object.keys(realAudio.buffers).filter(k=>k===n||k.replace(/\d+$/,'')===n));if(L.length>1&&!SOM_ANTIGO)nome=saco(n);else if(L.length>1){let k;do k=L[R()*L.length|0];while(k===ultima[n]);ultima[n]=nome=k;}
    const px=player.pos.x,pz=player.pos.z,d=H(x-px,z-pz);if(d>25){q.atraso=(q.atraso||0)+Math.min(1.2,d/340);
      /* morro no meio: perde corpo e fica de longe */if(player.zone==='vila'&&d>45){const a=groundH(px,pz)+1.7,b=groundH(x,z)+1.5;let m=0;for(let i=1;i<6;i++){const u=i/6;m=Math.max(m,groundH(px+(x-px)*u,pz+(z-pz)*u)-(a+(b-a)*u));}if(m>1.5)q.v=(q.v||.5)*clamp(1-m*.045,.35,1);}}
    return _s.call(this,nome,x,z,q);};

  const _ua=updateAmbient;updateAmbient=function(dt){_ua(dt);if(!realAudio.ready||!started)return;monta();if(vivos.length)sopra(dt);if(dt>0)anda(Math.min(dt,.1));};
  W.pisa=pisa;W.chaoDe=chaoDe;
}
