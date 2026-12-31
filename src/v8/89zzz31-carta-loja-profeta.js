/* ---------- CARTA DISPENSÁVEL + LOJA DO PROFETA (31/12, branch Muse) ----------
   Falha real na tela: a carta Traje de couro verde resistiu a
   E/clique/Enter/Espaço e só saiu com Esc + espera + montagem.
   Causa: o vigia antigo só marcava pulou=true; a passagem continuava
   visível até o mundo montar e o tempo mínimo passar, sem retorno
   visual. Aqui a dispensa é imediata e registrada: some a carta,
   V8.lendo() passa a responder false até a próxima passagem, e a
   montagem continua atrás sem prender o jogador na leitura.
   Loja do Profeta: E/hold não abriu e teleporte por coordenadas
   desmontou Lumia. A abertura não pode depender da cena montada nem
   de distância a coordenada fixa: perto do ponto do Profeta em
   Lumia, E abre a banca direto, com log de zona/distância/estado. */
cartaLojaProfeta:{
  const instala=()=>{
  const PS=document.getElementById('pas');
  if(!PS||typeof V8==='undefined'||!V8.lePassagem||!V8.lendo||!V8.abreLoja)return false;
  let dispensada=false,ultimoLog=0;
  const _le=V8.lePassagem;
  if(_le&&!_le.__carta31){
    V8.lePassagem=function(nome){
      dispensada=false;PS.style.opacity='';
      const r=_le.apply(this,arguments);
      console.log('carta31: passagem aberta nome='+(nome||'')+
        ' item='+PS.classList.contains('item')+' hist='+PS.classList.contains('hist'));
      return r;
    };
    V8.lePassagem.__carta31=true;
  }
  const _lendo=V8.lendo;
  V8.lendo=function(){
    if(dispensada)return false;
    return _lendo?_lendo.apply(this,arguments):false;
  };
  const dispensa=origem=>{
    if(!PS.classList.contains('on'))return false;
    if(dispensada)return false;
    dispensada=true;
    const sg=PS.querySelector('.segue');
    if(sg)sg.classList.remove('ve');
    PS.classList.remove('item','hist','cena');PS.style.opacity='0';
    console.log('carta31: dispensada por '+origem+' zona='+(typeof player!=='undefined'?player.zone:'?'));
    return true;
  };
  V8.dispensaCarta=dispensa;
  const teclaCarta=e=>{
    if(!PS.classList.contains('on')||e.repeat)return;
    if(!/^(KeyE|Enter|NumpadEnter|Escape|Space)$/.test(e.code||''))return;
    if(dispensa(e.code)){
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  };
  addEventListener('keydown',teclaCarta,true);
  document.addEventListener('keydown',teclaCarta,true);
  const cliqueCarta=e=>{
    if(!PS.classList.contains('on'))return;
    if(dispensa('clique')){
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  };
  PS.addEventListener('pointerdown',cliqueCarta,true);
  document.addEventListener('pointerdown',cliqueCarta,true);
  /* estado da tecla interagir, para quando o keydown não chega ao vigia */
  setInterval(()=>{
    if(!PS.classList.contains('on')||dispensada)return;
    if(V8.segurando&&V8.segurando('interagir'))dispensa('interagir-segurando');
  },90);

  /* ---- Loja do Profeta ---- */
  const LU=V8.lumia;
  const pontoProfeta=()=>{
    const it=(typeof interactables!=='undefined'?interactables:[]).find(i=>/Ver o que o Profeta tem/.test(String(i.label||'')));
    if(it&&typeof it.x==='number'&&typeof it.z==='number')return{x:it.x,z:it.z,fonte:'interactable'};
    if(LU)return{x:LU.cx,z:LU.cz+37.1,fonte:'fixo'};
    return{x:-8000,z:8037.1,fonte:'padrao'};
  };
  let ultimoE=-9999,ultimoAviso=0;
  const tentaAbrir=origem=>{
    if(typeof marketOpen!=='undefined'&&marketOpen)return true;
    if(typeof player==='undefined'||player.dead)return false;
    const p=pontoProfeta();
    const d=Math.hypot(player.pos.x-p.x,player.pos.z-p.z);
    const emLumia=player.zone==='lumia'||d<80;
    const agora=performance.now();
    if(agora-ultimoLog>1200){
      ultimoLog=agora;
      console.log('loja31: E origem='+origem+' zona='+player.zone+
        ' distProfeta='+d.toFixed(1)+' fonte='+p.fonte+
        ' emLumia='+emLumia+' marketOpen='+!!(typeof marketOpen!=='undefined'&&marketOpen));
    }
    const promptProfeta=/Profeta/.test((document.getElementById('prompt')||{}).textContent||'');
    if(!emLumia||(!promptProfeta&&d>7))return false;
    if(agora-ultimoE<1200)return false;
    ultimoE=agora;
    /* perigo/lock não calam a banca do Profeta em Lumia */
    if(V8.perigo>0)V8.perigo=0;
    try{
      V8.abreLoja('profeta');
    }catch(err){
      console.warn('loja31: abreLoja falhou',err);
    }
    console.log('loja31: apos abreLoja marketOpen='+!!(typeof marketOpen!=='undefined'&&marketOpen)+
      ' dist='+d.toFixed(1)+' zona='+player.zone);
    if(!window.marketOpen&&agora-ultimoAviso>3000){
      ultimoAviso=agora;
      if(typeof flashPrompt==='function')flashPrompt('A banca do Profeta não abriu. Tenta de novo.');
    }
    return !!(typeof marketOpen!=='undefined'&&marketOpen);
  };
  V8.abreProfeta31=tentaAbrir;
  addEventListener('keydown',e=>{
    if(e.repeat||e.code!=='KeyE')return;
    if(PS.classList.contains('on')&&!dispensada)return; /* carta tem prioridade */
    if(tentaAbrir('keydown')){e.preventDefault();e.stopImmediatePropagation();}
  },true);
  setInterval(()=>{
    if((typeof marketOpen!=='undefined'&&marketOpen)||(PS.classList.contains('on')&&!dispensada))return;
    if(V8.segurando&&V8.segurando('interagir'))tentaAbrir('segurando');
  },120);
  console.log('carta31: dispensa imediata ativa; loja31: E perto do Profeta abre banca');
  return true;
  };
  if(!instala()){const t=setInterval(()=>{if(instala())clearInterval(t);},250);setTimeout(()=>clearInterval(t),120000);}
}
