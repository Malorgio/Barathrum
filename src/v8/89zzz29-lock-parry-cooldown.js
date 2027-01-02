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
    if(player.st>=14&&player.atkT<=0&&player.rollT<=0&&!player.dead&&!noMergulho()){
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
  let cargaT=0,guardava=false;
  {const o=V8.tickPoderes;V8.tickPoderes=function(dt){o(dt);
    if(player.charging&&player.atkT<=0)cargaT+=dt;else cargaT=0;
    /* input real nao passa por V8.acao: vigia a subida da guarda */
    if(player.blocking&&!guardava&&WEAPONS[player.weapon]&&WEAPONS[player.weapon].type!=='ranged')abreParry();
    if(!player.blocking)parrySegurado=false;
    guardava=!!player.blocking;
    encara();
    /* vista de cima: a guarda encara a camera como na 1a/3a pessoa.
       Sem isto o movimento base virava o corpo para o passo e, andando
       para tras de escudo erguido, o personagem dava as costas (31/12) */
    if(!alvo()&&(player.blocking||player.charging||parryT>0)&&V8.ave>.5&&player.rollT<=0&&player.atkT<=0&&!player.dead)
      player.yaw+=wrap(camYaw-player.yaw)*Math.min(1,dt*16);
  };}

  /* ---- poses: Parry cruza à frente; carregado puxa para trás/acima ---- */
  const V=()=>new THREE.Vector3();
  /* escudo fechado de frente, guarda cheia, sem esperar o suavizado:
     mesma conta de poe() em 89zze com g=1,b=1, olho=0 (3a pessoa e
     vista de cima; na 1a quem manda e olhos(), que ja esta otima) */
  const escudoFecha=()=>{
    const e=P.shield,w=P.J&&P.J.wristL;if(!e||!w||!e.parent||e.parent===P.torso||e.userData.fora)return;
    const v=V(),el=V(),d=V(),qA=new THREE.Quaternion(),qB=new THREE.Quaternion(),mi=new THREE.Matrix4();
    w.updateWorldMatrix(true,false);e.parent.updateWorldMatrix(true,false);
    v.set(0,-.082,.018).applyMatrix4(w.matrixWorld);
    e.position.copy(v.applyMatrix4(mi.copy(e.parent.matrixWorld).invert()));
    P.g.getWorldQuaternion(qA);
    let yw=1.2;
    if(P.J.elbowL){P.J.elbowL.getWorldPosition(el);w.getWorldPosition(d);
      d.sub(el).applyQuaternion(qB.copy(qA).invert());
      const h=Math.hypot(d.x,d.z);
      if(h>.02)yw=(1.2)*(1-ss(.05,.14,h))+clamp(Math.atan2(d.x,d.z)+.24,-.25,1.95)*ss(.05,.14,h);}
    qA.multiply(qB.setFromEuler(new THREE.Euler(-.06,yw,0,'YXZ')));
    e.parent.getWorldQuaternion(qB).invert();
    e.quaternion.copy(qB.multiply(qA));
  };
  const poseCombate=dt=>{
    if(player.dead||!P||!P.J||!V8.alcanca||!V8.mira)return;
    const w=WEAPONS[player.weapon]||{};if(w.type==='ranged')return;
    const aparando=parryT>0,guardando=player.blocking&&player.atkT<=0,carregando=player.charging&&player.atkT<=0;
    if(!aparando&&!guardando&&!carregando)return;
    /* a pose anterior (89zzq) termina com o corpo espelhado; resolver o
       parry nesse espelho punha as maos atras do peito em 3a pessoa e na
       vista de cima. Na 1a pessoa olhos() refaz sem espelho e fica otimo:
       aqui igual, desespelha, resolve, reespelha (31/12) */
    const espelhado=!V8.fpOn&&P.g.scale.x<0;
    if(espelhado){P.g.scale.x=Math.abs(P.g.scale.x);}
    try{poseCombateCrua(aparando,guardando,carregando);}
    finally{if(espelhado){P.g.scale.x=-Math.abs(P.g.scale.x);P.g.updateMatrixWorld(true);}}
  };
  const poseCombateCrua=(aparando,guardando,carregando)=>{
    const w=WEAPONS[player.weapon]||{};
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
      if(V8.fpOn){if(V8.escudoPoe)V8.escudoPoe();}else escudoFecha();
    }
    if(P.torso)P.torso.rotation.y-=.22*k;
    if(P.waist)P.waist.rotation.y-=.10*k;
  };
  {const o=V8.poseAll;V8.poseAll=function(dt){o(dt);if(!(dt>0))return;encara();poseCombate(Math.min(dt,.05));};}
  V8.parryEstado=()=>({segurado:parrySegurado,parryT,blocking:player.blocking,cargaT,
    alvo:alvo()?alvo().name:null,angulo:alvo()?+anguloPara(alvo()).toFixed(4):null});
  console.log('lock/parry/cooldown: frontal sempre, parry 0.15s no botao direito, poses distintas, cooldown do jogador; telegraph cancelado por Felipe');
}
