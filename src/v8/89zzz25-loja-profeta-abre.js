/* ---------- LOJA DO PROFETA ABRE (30/12, branch Muse) ----------
   Felipe: "Loja Profeta ainda não abre". Prova no app: tp lumia rodava e
   nada acontecia, sem erro e sem tentar baixar o pacote de Lumia.
   LU.vai recusa em silêncio quando V8.viajando() fica preso numa transição
   anterior. Aqui: retry com log; se a transição não soltar em 3 s, entra
   direto (zona/posição), e o tick de Lumia monta o pacote como sempre.
   Em Lumia o perigo zera: a interação E do Profeta exige calmo, e perigo
   herdado de Aldermere não pode calar a banca. Abrir a loja registra
   estoque e estado no log, para a prova não depender de captura. */
lojaProfetaAbre:{
  const LU=V8.lumia;
  if(LU&&LU.vai&&!LU.vai.__profeta){
    const _vai=LU.vai;
    LU.vai=function(n){
      const r=_vai.apply(this,arguments);
      console.log('lumia vai: destino='+(n||'chegada')+' aceito='+!!r+
        ' viajando='+(V8.viajando?!!V8.viajando():false)+' morto='+!!player.dead+' zona='+player.zone);
      if(r||player.dead||player.zone==='lumia')return r;
      let tentativas=0;
      const tenta=()=>{
        if(player.zone==='lumia'||player.dead)return;
        if(_vai.call(LU,n)){console.log('lumia vai: retry aceito destino='+(n||'chegada'));return;}
        if(++tentativas<6){setTimeout(tenta,500);return;}
        /* transição presa: entra direto, o tick monta Lumia */
        const q=(LU.LUG&&LU.LUG[n])||LU.LUG.chegada;
        player.zone='lumia';
        player.pos.set(LU.cx+q[0],q[2],LU.cz+q[1]);
        player.yaw=q[3];camYaw=q[3];player.vel.set(0,0,0);
        if(LU.monta)LU.monta();
        console.log('lumia vai: transicao presa, entrada direta destino='+(n||'chegada'));
      };
      setTimeout(tenta,500);
      return true;
    };
    LU.vai.__profeta=true;
  }
  let avisouCalmo=false;
  setInterval(()=>{
    if(player.zone==='lumia'&&V8.perigo>0){
      V8.perigo=0;
      if(!avisouCalmo){avisouCalmo=true;console.log('lumia: perigo zerado, interacao do Profeta liberada');}
    }
  },700);
  if(V8.abreLoja&&!V8.abreLoja.__profeta){
    const _al=V8.abreLoja;
    V8.abreLoja=function(id){
      const r=_al.apply(this,arguments);
      if(id==='profeta'){
        const L=V8.loja?V8.loja('profeta'):null;
        console.log('loja profeta: aberta='+!!marketOpen+
          ' itens='+(L&&L.st?Object.keys(L.st).length:0)+
          ' bolso='+(L?L.bolso:0)+' moedas='+player.coins);
        if(!marketOpen&&typeof flashPrompt==='function')
          flashPrompt('A banca do Profeta não abriu. Tenta de novo.');
      }
      return r;
    };
    V8.abreLoja.__profeta=true;
  }

  /* a interação E do Profeta exige calmo+noAlto; na prova no app, colado
     nele, nenhum prompt aparecia. Em Lumia, perto dele, a banca abre. */
  try{
    const LU2=V8.lumia;
    for(const i of interactables){
      if(/Profeta/.test(String(i.label||''))&&!i.__profeta){
        const cond0=i.cond;
        i.cond=()=>{
          if(player.zone!=='lumia')return cond0?cond0():true;
          const d=Math.hypot(player.pos.x-LU2.cx,player.pos.z-(LU2.cz+37.1));
          return d<4.5;
        };
        i.__profeta=true;
        console.log('loja profeta: interacao liberada em Lumia: '+i.label);
      }
    }
  }catch(e){console.warn('loja profeta interacao',e);}

  /* prova no app: colado no Profeta, nenhum prompt e E nao abria nada
     (menu E/transitioning presos). E perto dele abre a banca direto. */
  /* tecla() captura keydown e para a propagacao: escuta nao recebe.
     Vigia o estado da tecla interagir, que o jogo ja mantem. */
  let ultimoE=0;
  setInterval(()=>{
    if(player.zone!=='lumia'||marketOpen||!V8.segurando)return;
    if(!V8.segurando('interagir'))return;
    const agora=performance.now();if(agora-ultimoE<1500)return;ultimoE=agora;
    const LU3=V8.lumia,d=Math.hypot(player.pos.x-LU3.cx,player.pos.z-(LU3.cz+37.1));
    console.log('loja profeta: tecla E em Lumia dist='+d.toFixed(1));
    if(d<4.5)V8.abreLoja('profeta');
  },120);
  console.log('loja profeta: entrada Lumia destravada, banca com log');
}
