/* ---------- V8.37 — SISTEMAS SEM GRÁFICO NOVO ----------
   Praças e preços por cidade, moedas locais, barco de rio, noite e névoa na
   rotina, isca/vela/pálida, fôlego debaixo d'água, constelações como dado e
   regra, gamepad/toque completando o que faltava e freio de lógica longe do
   olho. Nenhum visual, modelo, textura ou HUD novo: só regra, texto e input. */
sistemas:{
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),hyp=Math.hypot,R=Math.random;
  const hoje=()=>V8.agoraR()/* esperas no ritmo do dia antigo (05b) */;
  const det=(a,b)=>{let x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x);};

  /* ================= 1. PRAÇAS: SOBRA, FALTA, ESTAÇÃO, REPUTAÇÃO =================
     Cada cidade tem o que produz (sobra: barato) e o que lhe falta (caro).
     Ferrugal, Aurelia, Derradeira e Ukhumar ainda não existem no chão:
     a tabela já vale como regra e entra em vigor quando a cidade existir. */
  const PRACAS={
    vila:{nome:'Aldermere',sobra:/^(g:)?(pele|pena|osso|melDeSino|resina)/,falta:/^(g:)?(sal|peixe|ferro|gema)/,base:1},
    salmoura:{nome:'Salmoura',sobra:/^(g:)?(peixe|sal|salsaAgua|palida)/,falta:/^(g:)?(ferro|madeira|grao|pele)/,base:1.02},
    ferrugal:{nome:'Ferrugal',sobra:/^(g:)?(ferro|carvao|pedra)/,falta:/^(g:)?(peixe|sal|grao|melDeSino)/,base:1.05},
    aurelia:{nome:'Aurelia',sobra:/^(g:)?(tecido|vinho|gema|especiaria)/,falta:/^(g:)?(residuo|sinoPartido)/,base:1.12},
    derradeira:{nome:'Derradeira',sobra:/^(g:)?(osso|pena|residuo)/,falta:/^(g:)?(sal|ferro|grao|remedio|peixe)/,base:1.18},
    ukhumar:{nome:'Ukhumar',sobra:/^(g:)?(pedra|pigmento|palida)/,falta:/^(g:)?(peixe|grao|madeira)/,base:1.08}};
  const ESTACAO_FATOR={inverno:{comida:1.35,peixe:1.2,sal:1.15},colheita:{comida:.8,grao:.7},degelo:{peixe:.9,sal:.9},cinzas:{erva:1.1}};
  const categoria=k=>/peixe/.test(k)?'peixe':/sal/.test(k)?'sal':/grao|farinha|pao/.test(k)?'comida':/^(k:)?(sec_|prep_)/.test(k)?'erva':null;
  /* estoque da praça anda com o dia, determinístico: mesma praça, mesmo dia, mesmo preço */
  const estoquePraca=(cidade,k)=>{const p=PRACAS[cidade];if(!p)return 6;let e=4+Math.floor(det(V8.diaR(),k.length*7+k.charCodeAt(2))*8);
    if(p.sobra.test(k))e+=6;if(p.falta.test(k))e-=4;return clamp(e,0,16);};
  const precoPraca=(cidade,k,vende,e)=>{
    const p=PRACAS[cidade]||PRACAS.vila;const q=V8.preco(k,vende,e);let m=p.base;const motivos=[];
    const est=estoquePraca(cidade,k);
    if(p.sobra.test(k)){m*=.72;motivos.push('aqui sobra');}
    if(p.falta.test(k)){m*=1.55;motivos.push('aqui faz falta');}
    if(est<=2){m*=1.25;motivos.push('quase não tem na praça');}
    if(est>=13){m*=.82;motivos.push('a praça está cheia disso');}
    const cat=categoria(k),ef=cat&&ESTACAO_FATOR[season().id]&&ESTACAO_FATOR[season().id][cat];
    if(ef){m*=ef;motivos.push(season().name.toLowerCase()+(ef>1?': faz falta':': sobra'));}
    /* reputação: karma e confiança mexem no preço de compra */
    if(!vende){if(player.karma<-25){m*=1.2;motivos.push('sua fama chegou antes');}
      else if(player.karma>35||(player.trust||0)>=5){m*=.92;motivos.push('preço de conhecido');}}
    else if(player.karma>35)m*=1.05;
    q.p=Math.max(1,Math.round(q.p*m));if(motivos.length)q.why=motivos[0]+' em '+p.nome;
    q.praca=cidade;q.estoque=est;return q;};
  /* a praça onde o jogador está, pelo chão que já existe */
  const pracaAtual=()=>player.pos.z>1900?'salmoura':'vila';

  /* ================= 2. MOEDAS LOCAIS =================
     Alma em Derradeira, crédito em Aurelia, presente em Ukhumar.
     Cobre continua a moeda da vila e de Salmoura. Câmbio com ágio, no save. */
  player.moedas=player.moedas||{alma:0,credito:0,presente:0};
  const MOEDAS={alma:{nome:'almas',cidade:'derradeira',cobre:9.5},credito:{nome:'créditos de Aurelia',cidade:'aurelia',cobre:14},presente:{nome:'presentes de Ukhumar',cidade:'ukhumar',cobre:22}};
  const cambio=(moeda,comprar)=>{const c=MOEDAS[moeda].cobre;return comprar?Math.ceil(c*1.1):Math.floor(c*.9);};
  const trocarMoeda=(moeda,n,comprar)=>{n=Math.max(0,Math.floor(n));if(!n||!MOEDAS[moeda])return'Nada a trocar.';
    const taxa=cambio(moeda,comprar);
    if(comprar){const custo=taxa*n;if(player.coins<custo)return'Falta Lume: são '+custo+'.';
      player.coins-=custo;player.moedas[moeda]+=n;return n+' '+MOEDAS[moeda].nome+' por '+custo+' Lume.';}
    if(player.moedas[moeda]<n)return'Você não tem '+n+' '+MOEDAS[moeda].nome+'.';
    player.moedas[moeda]-=n;player.coins+=taxa*n;return n+' '+MOEDAS[moeda].nome+' viraram '+taxa*n+' Lume.';};
  /* pagar numa cidade: moeda local primeiro, cobre cobre o resto pelo câmbio */
  const pagarPraca=(cidade,preco)=>{const moeda=Object.keys(MOEDAS).find(m=>MOEDAS[m].cidade===cidade);
    if(!moeda){if(player.coins<preco)return false;player.coins-=preco;return true;}
    let falta=preco;const usa=Math.min(player.moedas[moeda],Math.ceil(falta/MOEDAS[moeda].cobre));
    falta-=usa*MOEDAS[moeda].cobre;
    if(falta>0&&player.coins<falta)return false;
    player.moedas[moeda]-=usa;if(falta>0)player.coins-=Math.ceil(falta);return true;};

  /* ================= 3+4. CARAVANA (completar) E BARCO DE RIO ================= */
  if(V8.caravana)V8.caravana.previsao=()=>{const[d,q]=V8.caravana.proxima();
    return'A caravana sai '+q+(d===0?' hoje':d===1?' amanhã':' em '+d+' dias')+', da manhã até as dez. Frete de hoje: '+V8.caravana.frete()+' Lume com a sua carga.';};
  /* barco: sobe o rio entre a vila e Salmoura; rotas futuras na tabela */
  const ROTAS_BARCO=[
    {de:'vila',para:'salmoura',horas:7,base:9,ativo:true},
    {de:'salmoura',para:'vila',horas:8,base:9,ativo:true},
    {de:'salmoura',para:'derradeira',horas:11,base:16,ativo:false},
    {de:'salmoura',para:'aurelia',horas:14,base:24,ativo:false}];
  /* 88c3 põe a água de Salmoura na altura desta mesma hora */const mare=()=>V8.salmoura&&V8.salmoura.mare?V8.salmoura.mare.diz(dayCycle.hour):'parada';
  const barcoAqui=lado=>mare()!=='parada'&&((gameDay%2===0)===(lado==='vila'));
  const freteBarco=r=>r.base+Math.ceil((typeof carryWeight==='function'?carryWeight():0)*.6);
  const viajaBarco=r=>{const f=freteBarco(r);if(player.coins<f){showDialogue('O barqueiro','São '+f+' Lume. O rio não fia.');return;}
    player.coins-=f;const atraso=weather.cur.storm>.4?3+Math.floor(R()*4):0;
    const destino=r.para==='salmoura'?{x:V8.salmoura.OX+4.6,z:2213.2}:{x:1,z:113.5};
    teleport('vila',destino.x,destino.z,0);
    setTimeout(()=>{const h=dayCycle.hour+r.horas+atraso;if(h>=24)lastHourSeen=23.9;setDayHour(h%24);
      player.fatigue=Math.min(100,player.fatigue+8);player.hunger=Math.max(0,player.hunger-10);player.thirst=Math.max(0,player.thirst-10);
      showDialogue('O barco',[atraso?'A tempestade segurou o barco '+atraso+' horas numa curva.':'',
        r.para==='salmoura'?'Salmoura pelo rio. O farol primeiro, depois o cheiro.':'O rio da vila, abaixo do portão sul. Daqui se sobe a pé.'].filter(Boolean).join(' '));
      saveGame();},900);};
  const embarcaBarco=lado=>{const r=ROTAS_BARCO.find(x=>x.ativo&&x.de===lado);if(!r)return;
    openChoice('O barco do rio','Maré '+mare()+'. A viagem leva umas '+r.horas+' horas e o frete pesa com a carga: '+freteBarco(r)+' Lume.',
      [['Embarcar, '+freteBarco(r)+' Lume',()=>setTimeout(()=>viajaBarco(r),0)],['Deixar para outra maré',null]]);};
  if(V8.salmoura&&typeof addInteract==='function'){
    addInteract('vila',V8.salmoura.OX+5.6,2213.2,2.4,'Embarcar no barco do rio',()=>embarcaBarco('salmoura'),{cond:()=>barcoAqui('salmoura')});
    addInteract('vila',1,114.5,3,'Embarcar no barco do rio',()=>embarcaBarco('vila'),{cond:()=>barcoAqui('vila')});}

  /* ================= 5+6. ROTINA: ANTI-TRAVA EXTRA E NOITE/NÉVOA =================
     O anti-trava de rota já existe em 77-rotina. Aqui: quem ficou parado fora
     de casa à noite ou na névoa fechada recolhe mais cedo, e cada cidade tem
     sua hora de medo. Regra pura, sem mexer em modelo. */
  const MEDO={vila:{recolhe:20.5,nevoa:18.5},salmoura:{recolhe:21,nevoa:19},ferrugal:{recolhe:21.5,nevoa:19.5},
    aurelia:{recolhe:22.5,nevoa:20.5},derradeira:{recolhe:19,nevoa:17},ukhumar:{recolhe:21,nevoa:18},hrafnvik:{recolhe:20,nevoa:17.5},nevoeiro:{recolhe:20.5,nevoa:19}};
  const nevoaFechada=()=>weather.kind==='nevoa'&&weather.cur.fog>.0105||weather.cur.storm>.5;
  const horaRecolher=cidade=>{const m=MEDO[cidade]||MEDO.vila;return nevoaFechada()?m.nevoa:m.recolhe;};
  const deveRecolher=(cidade,hora)=>{const r=horaRecolher(cidade);return hora>=r||hora<4.5;};
  /* a cidade é a do morador, não a da praça onde o jogador está; a regra entra na agenda
     (que a rotina relê a cada segundo), senão a rotina desfaz o recolher logo em seguida.
     Depois da hora de medo, ou na névoa fechada, vale a agenda da noite de cada um:
     quem é da ronda ou da taverna continua no seu posto da noite. */
  const cidadeDe=v=>v.sal||v.salKid?'salmoura':v.fer?'ferrugal':v.sel?'aurelia':v.der?'derradeira':v.ukh?'ukhumar':v.hra?'hrafnvik':v.nev?'nevoeiro':'vila';
  const _vsN=villagerSchedule;villagerSchedule=function(v){const h=dayCycle.hour;
    if(v.isKid||v.salKid||h<12||h>=23.5||!deveRecolher(cidadeDe(v),h))return _vsN(v);
    const s=_vsN(v);if(!s||s.mode==='recolhido')return s;
    dayCycle.hour=23.5;try{return _vsN(v)||s;}finally{dayCycle.hour=h;}};
  const tickNoite=()=>{};
  /* ================= 7. BOTÂNICA: ISCA, VELA E PÁLIDA ================= */
  const _uso=V8.usoExtra;
  V8.usoExtra=k=>{const antes=_uso?_uso(k):null;if(antes)return antes;
    const id=k.startsWith('k:')?k.slice(2):null;if(!id)return null;
    const gasta=f=>it=>{if((player.kit[id]||0)<=0)return;V8.faz('usando',1.6,()=>{
      if((player.kit[id]||0)<=0)return;player.kit[id]--;if(V8.acertaLevas)V8.acertaLevas();f();});};
    if(id==='prep_isca')return['Armar isca',gasta(()=>{
      const x=player.pos.x+Math.sin(player.yaw)*3,z=player.pos.z+Math.cos(player.yaw)*3;
      V8.isca={x,z,ate:hoje()+.25};let atraidas=0;
      for(const e of enemies){if(e.dead||e.zone!==player.zone)continue;
        if(hyp(e.pos.x-x,e.pos.z-z)<26&&(e.animal||e.prey)){e.pos.x+=(x-e.pos.x)*.55;e.pos.z+=(z-e.pos.z)*.55;
          e.sleepT=Math.max(e.sleepT||0,45);atraidas++;}}
      flashPrompt(atraidas?'A isca cheira longe. Alguma coisa vem, come e deita.':'Isca armada. O cheiro trabalha sozinho.');})];
    if(id==='prep_vela')return['Acender',gasta(()=>{
      V8.velaAte=hoje()+.35;flashPrompt('Vela de resina acesa. Chama alta, fumaça cheirosa. Eles olham de longe.');})];
    if(id==='prep_palida')return['Mastigar',gasta(()=>{
      V8.palidaAte=hoje()+.2;player.hp=Math.max(1,player.hp-5);
      if(V8.tox)V8.tox.v=(V8.tox.v||0)+14;
      flashPrompt('A flor sem cor desce fria. A névoa, por um tempo, tem contorno.');})];
    return null;};
  /* vela e pálida mudam o quanto a névoa te alcança, pela regra do faro que já existe */
  const _faro=V8.faro;if(_faro)V8.faro=(b,e)=>_faro(b,e)*(V8.velaAte&&hoje()<V8.velaAte?.55:1)*(V8.palidaAte&&hoje()<V8.palidaAte?.7:1);

  /* ================= 8. FÔLEGO DEBAIXO D'ÁGUA =================
     Sem HUD novo: o ar cai, o som avisa, o corpo cobra. */
  const AR={v:100,aviso:0};
  const tickAr=dt=>{/* V8.submerso virou, em 27/12, o nome do bioma do fundo do mar: perguntar por ele aqui afogava quem estava em terra */const embaixo=(player.swimming&&camera.position.y<(V8.lagoaY??-1e9));
    if(embaixo){AR.v=Math.max(0,AR.v-dt*(100/28)*(player.st<20?1.5:1));
      if(AR.v<35&&(AR.aviso-=dt)<=0){AR.aviso=2.2;V8.som&&V8.som('folego',player.pos.x,player.pos.z,{v:.6,rate:.8,prio:1});
        if(AR.v<18)flashPrompt('O peito pede ar. Sobe.');}
      if(AR.v<=0){player.hp=Math.max(0,player.hp-dt*4);player.st=0;}}
    else AR.v=Math.min(100,AR.v+dt*45);};

  /* ================= 9. CONSTELAÇÕES: DADO, HISTÓRIA E RUMO ================= */
  const CONSTELACOES=[
    {id:'sino',nome:'O Sino Partido',rumo:0,meses:[0,1,2,3],historia:'O sineiro conta as badaladas por ela. Quando falta uma estrela, falta alguém na vila.'},
    {id:'dragao',nome:'O Dragão da Montanha',rumo:315,meses:[3,4,5,6],historia:'O olho vermelho no meio dele é a chama do lampião, dizem. Ninguém olha muito tempo.'},
    {id:'afogado',nome:'O Afogado',rumo:180,meses:[6,7,8,9],historia:'Deitado sobre o lago, de braços abertos. Pescador de Salmoura volta para casa por ele.'},
    {id:'conta',nome:'A Conta',rumo:90,meses:[9,10,11,0],historia:'Fileira certa demais de estrelas iguais. A benzedeira não fala dela. O padre finge que não vê.'},
    {id:'lampiao',nome:'O Lampião',rumo:45,meses:[1,2,3,4],historia:'Quem se perde na estrada procura o Lampião e anda na direção contrária à dele.'},
    {id:'rosto',nome:'O Rosto',rumo:135,meses:[5,6,7,8],historia:'Os guardiões de Ukhumar dizem que o céu copiou a pedra, não o contrário.'}];
  const constelacoesVisiveis=()=>{const mes=Math.floor((gameDay-1)/(V8.ciclo&&V8.ciclo.ativo?1:6))%12,/* mês de 1 dia com o ciclo de 90 min (05b) */h=dayCycle.hour;
    if(h>5.5&&h<19.5)return[];
    return CONSTELACOES.filter(c=>c.meses.includes(mes)).map(c=>({...c,
      altura:Math.round(20+55*Math.abs(Math.sin((h-0)/24*Math.PI)))}));};
  const rumoPorConstelacao=id=>{const c=CONSTELACOES.find(x=>x.id===id);return c?c.rumo:null;};

  /* ================= 10. GAMEPAD E TOQUE: O QUE FALTAVA =================
     O pad já move, ataca, trava e navega telas. Faltavam: cinto anterior,
     mapa, diário, bestiário e correr no analógico. Toque já tem joystick e
     botões; faltava arrastar para olhar e toque duplo para rolar. */
  let padAnt=[],padT=0;
  const tickPadExtra=dt=>{padT-=dt;if(padT>0)return;padT=.016;
    const gp=navigator.getGamepads&&[...navigator.getGamepads()].find(Boolean);if(!gp||!started)return;
    const b=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed),sol=i=>b(i)&&!padAnt[i];
    if(!V8.tela||!V8.tela()){
      if(sol(13)&&b(8))V8.acao&&V8.acao('mapa');           /* Select + baixo: mapa */
      if(sol(12)&&b(8))V8.acao&&V8.acao('diario');         /* Select + cima: diário */
      if(sol(14)&&b(8))V8.acao&&V8.acao('bestiario');      /* Select + esquerda */
      if(sol(15)&&b(8))V8.acao&&V8.acao('cintoAnt');       /* Select + direita */
      const ly=gp.axes[1]||0;keys.ShiftLeft=keys.ShiftLeft||ly<-.92; /* analógico no fundo corre */
    }
    padAnt=gp.buttons.map(x=>x.pressed);};
  {let ultimoToque=0,tx=0,ty=0,arrastando=false;
   addEventListener('touchstart',e=>{if(!started||e.target!==canvas)return;
     const t=e.changedTouches[0];tx=t.clientX;ty=t.clientY;arrastando=true;
     const n=performance.now();if(n-ultimoToque<320&&V8.rola)V8.rola(null);ultimoToque=n;},{passive:true});
   addEventListener('touchmove',e=>{if(!arrastando||!started)return;
     const t=e.changedTouches[0];camYaw-=(t.clientX-tx)*.005;camPitch=clamp(camPitch+(t.clientY-ty)*.004,-.42,1.1);
     tx=t.clientX;ty=t.clientY;},{passive:true});
   addEventListener('touchend',()=>{arrastando=false;},{passive:true});}

  /* ================= 11. DESEMPENHO SEM MUDAR O VISUAL =================
     Morador longe do olho atualiza a lógica em 1 de cada 3 quadros, com o
     tempo acumulado. Perto, nada muda. Contador honesto para medir no Mac. */
  const PERF=V8.perfSis={quadros:0,poupados:0,ms:0};
  const _uv=updateVillagers;let quadro=0,acum=0;
  updateVillagers=function(dt){quadro++;PERF.quadros++;
    const t0=performance.now();
    /* longe: só a cada 3 quadros, e só se ninguém perto está em conversa ou luta */
    const longe=villagers.every(v=>v.dead||v.dentro||hyp(v.pos.x-player.pos.x,v.pos.z-player.pos.z)>70);
    if(longe&&quadro%3!==0){acum+=dt;PERF.poupados++;return;}
    _uv(dt+acum);acum=0;PERF.ms=PERF.ms*.95+(performance.now()-t0)*.05;};

  /* ================= LIGAÇÃO E SAVE ================= */
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){if(_tw)_tw(dt);tickNoite(dt);tickAr(dt);tickPadExtra(dt);};
  const _se=V8.saveExtra;V8.saveExtra=()=>({...(_se?_se():{}),
    moedas:{...player.moedas},ar:Math.round(AR.v),velaAte:V8.velaAte||0,palidaAte:V8.palidaAte||0});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{if(_ax)_ax(v);const m=v&&v.moedas||{};
    for(const k in MOEDAS)player.moedas[k]=clamp(parseInt(m[k])||0,0,99999);
    AR.v=clamp(+v.ar||100,0,100);V8.velaAte=+v.velaAte||0;V8.palidaAte=+v.palidaAte||0;};

  V8.sis={PRACAS,precoPraca,estoquePraca,pracaAtual,MOEDAS,cambio,trocarMoeda,pagarPraca,
    ROTAS_BARCO,mare,barcoAqui,freteBarco,MEDO,horaRecolher,deveRecolher,nevoaFechada,cidadeDe,
    AR,CONSTELACOES,constelacoesVisiveis,rumoPorConstelacao};
}
