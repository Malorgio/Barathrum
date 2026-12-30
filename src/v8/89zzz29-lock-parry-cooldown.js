/* ---------- LOCK-ON FRONTAL, PARRY E COOLDOWN DO JOGADOR (30/12, branch Muse) ----------
   Auditoria: a orientação para o alvo travado desligava ao correr (Shift),
   atacar e rolar; o movimento base ainda girava o corpo para a direção do
   passo. O botão direito já levantava a guarda e abria o aparo no aperto,
   mas com janela de 0,20 s e sem garantia de frente. Parry e ataque
   carregado liam quase igual: guarda comum contra braço levantado.
   Aqui: com mira travada o corpo fica exatamente de frente para o alvo em
   todo quadro (mover, strafar, correr, atacar, rolar, aparar); segurar o
   botão direito abre o aparo de 0,15 s e mantém a guarda, soltar encerra;
   aparo/bloqueio só valem de frente; Parry cruza arma/escudo à frente do
   peito e volta, carregado puxa a arma para trás/acima com tensão; e o
   jogador tem recuperação mínima entre ataques conforme a duração já
   escalada por família de arma. Inimigos não usam este cooldown. */
lockParryCooldown:{
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ss=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u);};
  const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
  const alvo=()=> (typeof lockTarget!=='undefined'&&lockTarget&&!lockTarget.dead&&lockTarget.zone===player.zone)?lockTarget:null;
  const encara=()=>{
    const e=alvo();if(!e||player.dead)return false;
    if(V8.fpOn){lockTarget=null;return false;} /* 1ª pessoa: mira solta, decisão de 28/12 */
    player.yaw=Math.atan2(e.pos.x-player.pos.x,e.pos.z-player.pos.z);
    if(P&&P.g)P.g.rotation.y=player.yaw;
    return true;
  };
  const anguloPara=e=>Math.abs(wrap(Math.atan2(e.pos.x-player.pos.x,e.pos.z-player.pos.z)-player.yaw));
  V8.lockFrontal={encara,angulo:()=>{const e=alvo();return e?anguloPara(e):null;}};

  /* ---- botão direito: aperta = aparo, segura = guarda, solta = encerra ---- */
  let parrySegurado=false;
  const abreParry=()=>{
    encara();
    if(player.st>=14&&parryT<=0&&player.atkT<=0&&player.rollT<=0&&!player.dead){
      parryT=.15;parrySegurado=true;
      console.log('parry: botao direito apertado, janela 0.15s, guarda segurada'+(alvo()?', de frente para '+alvo().name:''));
    }
  };
  if(V8.acao&&!V8.acao.__parryDireito){
    const o=V8.acao;
    V8.acao=function(id,up){
      if(id==='bloquear'&&!up){
        const r=o.apply(this,arguments);
        if(player.blocking&&WEAPONS[player.weapon]&&WEAPONS[player.weapon].type!=='ranged')abreParry();
        return r;
      }
      if(id==='bloquear'&&up){
        const r=o.apply(this,arguments);
        if(WEAPONS[player.weapon]&&WEAPONS[player.weapon].type!=='ranged'){
          player.blocking=false;parrySegurado=false;
          console.log('parry: botao direito solto, guarda encerrada');
        }
        return r;
      }
      return o.apply(this,arguments);
    };
    V8.acao.__parryDireito=true;
  }
  {const o=tryParry;tryParry=function(){encara();o.apply(this,arguments);if(parryT>0)parryT=Math.min(parryT,.15);};}
  addEventListener('blur',()=>{parrySegurado=false;});

  /* ---- aparo e bloqueio só de frente (fonte identificada) ---- */
  {const o=damagePlayer;damagePlayer=function(a,o2={}){
    if(o2&&!o2.trueDmg&&(parryT>0||player.blocking)&&player.rollT<=0&&!player.dead){
      encara();
      let src=o2.from||o2.src||o2.enemy||null;
      if(!src&&o2.attackerName){
        let bd=1e9;
        for(const e of [...enemies,...villagers]){
          if(e.dead||e.zone!==player.zone||e.name!==o2.attackerName)continue;
          const d=e.pos.distanceTo(player.pos);if(d<bd){bd=d;src=e;}
        }
      }
      if(src&&src.pos&&anguloPara(src)>Math.PI/3){
        const p=parryT,b=player.blocking;parryT=0;player.blocking=false;
        try{return o.call(this,a,o2);}finally{parryT=p;player.blocking=b;}
      }
    }
    return o.apply(this,arguments);
  };}

  /* ---- cooldown entre ataques do jogador (nunca dos inimigos) ---- */
  let proximoAtaque=0,ultimoAtaque=0,cooldownAtual=0;
  const familia=()=>V8.animArma&&V8.animArma.familia?V8.animArma.familia():'slash';
  {const o=tryAttack;tryAttack=function(h,c){
    const agora=performance.now()/1000;
    /* clique durante o golpe ou na recuperação não enfileira outro golpe */
    if(player.atkT>0||agora<proximoAtaque){
      console.log('cooldown ataque: clique bloqueado, libera em '+Math.max(0,proximoAtaque-agora).toFixed(2)+'s');
      return;
    }
    encara();
    o.apply(this,arguments);
    if(player.atkT>0){
      const w=WEAPONS[player.weapon]||{},tiro=w.type==='ranged';
      const recuperacao=tiro?.08:clamp(player.atkDur*.35,.12,.30);
      cooldownAtual=Math.max(player.atkDur,player.reloadT||0)+recuperacao;
      ultimoAtaque=agora;proximoAtaque=agora+cooldownAtual;
      console.log('cooldown ataque: '+player.weapon+'/'+familia()+' dur='+player.atkDur.toFixed(2)+'s recuperacao='+recuperacao.toFixed(2)+'s proximo em '+cooldownAtual.toFixed(2)+'s');
    }
  };}
  V8.cooldownAtaque=()=>({ultimo:ultimoAtaque,proximo:proximoAtaque,total:cooldownAtual,
    resta:Math.max(0,proximoAtaque-performance.now()/1000),familia:familia()});

  /* ---- tempo de carga e orientação contínua ---- */
  let cargaT=0;
  {const o=V8.tickPoderes;V8.tickPoderes=function(dt){o(dt);
    if(player.charging&&player.atkT<=0)cargaT+=dt;else cargaT=0;
    encara();
  };}

  /* ---- poses: Parry cruza à frente; carregado puxa para trás/acima ---- */
  const V=()=>new THREE.Vector3();
  const poseCombate=dt=>{
    if(player.dead||!P||!P.J||!V8.alcanca||!V8.mira)return;
    const w=WEAPONS[player.weapon]||{};if(w.type==='ranged')return;
    const aparando=parryT>0,guardando=player.blocking&&player.atkT<=0,carregando=player.charging&&player.atkT<=0;
    if(!aparando&&!guardando&&!carregando)return;
    P.g.updateMatrixWorld(true);
    const q=new THREE.Quaternion();P.g.getWorldQuaternion(q);
    const f=V().set(0,0,1).applyQuaternion(q),dir=V().set(1,0,0).applyQuaternion(q),cima=V().set(0,1,0);
    const ombroD=V(),ombroE=V();
    P.armR.getWorldPosition(ombroD);P.armL.getWorldPosition(ombroE);
    const centro=ombroD.clone().add(ombroE).multiplyScalar(.5);
    const fam=familia();
    if(carregando){
      /* preparação legível: mão recua para trás/acima conforme a família,
         tronco abre e treme de tensão; nada cruza à frente do peito */
      const k=ss(0,.30,cargaT),treme=Math.sin(performance.now()*.045)*.012*k;
      const recuo=fam==='dagger'||fam==='polearm'?.34:.46;
      const altura=fam==='axe'||fam==='flail'?.52:fam==='dagger'||fam==='polearm'?.02:.34;
      const mao=centro.clone().addScaledVector(f,-recuo).addScaledVector(dir,.34).addScaledVector(cima,altura+treme);
      V8.alcanca(P,0,mao,k);
      if(P.sword&&P.sword.visible){
        const ponta=f.clone().multiplyScalar(fam==='dagger'||fam==='polearm'?-.25:-.55)
          .addScaledVector(cima,fam==='dagger'||fam==='polearm'?.25:1).addScaledVector(dir,.30).normalize();
        const fio=dir.clone().cross(ponta).normalize();
        P.sword.quaternion.copy(V8.mira(P.sword,ponta,fio,new THREE.Quaternion()));
      }
      if(P.torso)P.torso.rotation.y+=.38*k;
      if(P.waist)P.waist.rotation.y+=.20*k;
      return;
    }
    /* Parry: varredura curta da direita para a esquerda, arma diagonal
       cruzando o peito; guarda segurada mantém a cruz menor e estável */
    const u=aparando?clamp(1-parryT/.15,0,1):.55;
    const k=aparando?Math.sin(Math.PI*u):.62;
    const x=.30-.48*u;
    const mao=centro.clone().addScaledVector(f,.50).addScaledVector(dir,x).addScaledVector(cima,.02+.10*k);
    V8.alcanca(P,0,mao,Math.max(k,.35));
    if(P.sword&&P.sword.visible){
      const ponta=dir.clone().multiplyScalar(-.88).addScaledVector(cima,.48).addScaledVector(f,.28).normalize();
      const fio=f.clone().cross(ponta).normalize();
      P.sword.quaternion.copy(V8.mira(P.sword,ponta,fio,new THREE.Quaternion()));
    }
    /* escudo fecha junto, sem cobrir a leitura da arma cruzada */
    if(P.shield&&P.shield.visible&&player.shieldType!=='nenhum'){
      const maoE=centro.clone().addScaledVector(f,.46).addScaledVector(dir,-.10).addScaledVector(cima,-.04);
      V8.alcanca(P,1,maoE,Math.max(k,.40));
      if(V8.escudoPoe)V8.escudoPoe();
    }
    if(P.torso)P.torso.rotation.y-=.22*k;
    if(P.waist)P.waist.rotation.y-=.10*k;
  };
  {const o=V8.poseAll;V8.poseAll=function(dt){o(dt);if(!(dt>0))return;encara();poseCombate(Math.min(dt,.05));};}
  V8.parryEstado=()=>({segurado:parrySegurado,parryT,blocking:player.blocking,cargaT,
    alvo:alvo()?alvo().name:null,angulo:alvo()?+anguloPara(alvo()).toFixed(4):null});
  /* ---- telegraph inimigo: estado e preparacao corporal ----
     O indicador visual de "agindo" e conteudo visual e aguarda preview e
     aprovacao de Felipe; aqui fica so a leitura de estado/timing e o corpo.
     Perseguir/parado nao entra como preparacao. */
  const donos=e=>[e.gd,e.ca,e.as,e.me,e.eq,e.mt,e.mc,e.og,e.fan,e.par,e.cr,e.ng,e.vz].filter(Boolean);
  const CLIP_ATAQUE=/golpe|ataque|estocada|faca|besta|arco|tiro|laco|carga|esmaga|pisa|varre|morde|garra|invest|salto|chicote|enlaca|jorro|prende|puxa/i;
  const estadoTelegraph=new WeakMap();
  const leituraAtaque=e=>{
    if(!e||e.dead||e.gone||e.zone!==player.zone)return null;
    if(e.slamT>0)return{tipo:'pesado',u:clamp(1-e.slamT/(e.slamDur||.9),0,1)};
    if(e.grabT>0)return{tipo:'pesado',u:clamp(1-e.grabT/.75,0,1)};
    if(e.breathT>0)return{tipo:'projetil',u:clamp(1-e.breathT/1.15,0,1)};
    if(e.m==='prep')return{tipo:'comum',u:clamp(1-Math.max(0,e.tm||0)/.85,0,1)};
    if(e.atkT>0){
      let s=estadoTelegraph.get(e);
      if(!s||e.atkT>s.max+.02){s={max:e.atkT};estadoTelegraph.set(e,s);}
      const golpeEm=e.kind==='dragao'?.40:.34;
      return{tipo:e.boss?'pesado':'comum',
        u:clamp((s.max-e.atkT)/Math.max(.01,s.max-golpeEm),0,1)};
    }
    for(const o of donos(e)){
      const clip=o.clip||o.clipAtual||'';
      if(clip&&CLIP_ATAQUE.test(clip)){
        const tipo=/besta|arco|tiro|laco|jorro/i.test(clip)?'projetil'
          :/carga|esmaga|pisa|pesado|salto/i.test(clip)?'pesado':'comum';
        const t=o.t||0;
        return{tipo,u:clamp(t/(tipo==='pesado'?1.15:tipo==='projetil'?.95:.75),0,1),clip};
      }
    }
    return null;
  };
  let telegraphAtivos=[];
  const atualizaTelegraph=()=>{
    telegraphAtivos=[];
    for(const e of [...enemies,...villagers]){
      if(e.isVillager&&e.state!=='hostile')continue;
      const l=leituraAtaque(e);if(!l)continue;
      const d=Math.hypot(e.pos.x-player.pos.x,e.pos.z-player.pos.z);
      if(d>42)continue;
      telegraphAtivos.push({nome:e.name,tipo:l.tipo,u:+l.u.toFixed(2),clip:l.clip||null});
    }
  };
  /* golpe comum: +0,12 s de preparacao antes do instante que ja acertava,
     braco recua e tronco torce; clipes desenhados dos chefes nao sao tocados */
  const atkAnterior=new WeakMap();
  const preparaCorpo=()=>{
    for(const e of enemies){
      if(e.dead||e.zone!==player.zone)continue;
      const antes=atkAnterior.get(e)||0;
      if(!e.brain&&e.atkT>antes+.05&&e.atkT>.45&&e.atkT<1.0)e.atkT+=.12;
      atkAnterior.set(e,e.atkT||0);
      if(e.brain||!(e.atkT>.34)||!e.k||!e.k.armR)continue;
      const u=clamp(1-(e.atkT-.34)/.48,0,1),k=Math.sin(Math.PI*Math.min(1,u));
      e.k.armR.rotation.x-=1.05*k;
      e.k.armR.rotation.z+=.38*k;
      if(e.k.torso)e.k.torso.rotation.y+=.34*k;
      if(e.k.waist)e.k.waist.rotation.y+=.16*k;
    }
  };
  {const o=V8.poseAll;V8.poseAll=function(dt){o(dt);if(!(dt>0))return;preparaCorpo();atualizaTelegraph();};}
  V8.telegraph=()=>telegraphAtivos.slice();
  console.log('lock/parry/cooldown: frontal sempre, parry 0.15s no botao direito, poses distintas, cooldown do jogador, telegraph corporal inimigo; indicador visual aguardando aprovacao');
}
