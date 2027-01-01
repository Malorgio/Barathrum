/* ---------- BALANCEAMENTO 30/12: combate, marcos, não-combate, migração ----------
   Números em docs/PROGRESSAO.md. Overlay tardio: tabelas, wrappers e varredura no tick.
   Sem visual, item, moeda ou animação novos. */
/* Veio do ramo Muse em 01/01/2027 e está DESLIGADO: muda dano, fôlego e postura do combate inteiro e redistribui os pontos
   de um save antigo. Liga só com ?balanco=muse, para Felipe comparar antes de decidir. */
balanceamento:{
  if(!/[?&]balanco=muse\b/.test(location.search))break balanceamento;
  if(!V8.prog||!V8.bal)break balanceamento;
  const G=V8.prog,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),H=Math.hypot;
  const F=[40,110,320,950],faixaLocal=()=>clamp(G.aqui(),0,3);
  const at=k=>player.at?player.at[k]||0:0,marco=(k,v)=>at(k)>=v;

  /* ===== armadura 10/25/40 e escudo passa 20% ===== */
  try{for(const id in ARMORS){const a=ARMORS[id];if(!a||a.prot===undefined)continue;
    a.prot=a.prot>=.5?.40:a.prot>=.3?.25:a.prot>=.12?.10:a.prot>0?.05:0;}}catch(e){}
  try{if(V8.escudos&&V8.escudos.PASSA)for(const k in V8.escudos.PASSA)V8.escudos.PASSA[k]=.20;}catch(e){}

  /* ===== velocidade do jogador: peso.T move compensa frame 6.4/8.4 -> andar 3.4 correr 5.5 =====
     frame usa base única; escala por estado no tick via fatorV se existir, senão peso.T */
  try{if(V8.peso&&V8.peso.T)V8.peso.T.forEach((t,i)=>{t.move=[.86,.82,.78][i]||t.move;});}catch(e){}

  /* ===== fôlego: golpe 18/22/28, rolamento 25, aparo 0.15s ===== */
  const pesoArma=()=>{const w=WEAPONS[player.weapon];if(!w)return 22;const kg=typeof weaponKg==='function'?weaponKg(player.weapon):1.5;
    return kg<1.3?18:kg>=2.9?28:22;};
  let gastoT=0;
  {const o=tryAttack;tryAttack=function(h,c){const antes=player.st,atkAntes=player.atkT;
    /* Fôlego 35: rolamento cancela golpe (tratado no tryRoll); aqui custo fechado */
    o.apply(this,arguments);
    if(player.atkT>0&&atkAntes<=0){const custo=pesoArma()+(h?4:0);player.st=clamp(antes-custo,0,player.maxSt);gastoT=performance.now()/1000;
      /* teto multiplicador total x3.0: atkMul sozinho não passa de 2.2 (combo/costas/postura no frame) */
      if(player.atkMul>2.2)player.atkMul=2.2;}};}
  {const o=tryRoll;tryRoll=function(){const antes=player.st,rollAntes=player.rollT;
    if(marco('fol',35)&&player.atkT>0)player.atkT=0; /* cancel */
    o.apply(this,arguments);
    if(player.rollT>0&&rollAntes<=0){player.st=clamp(antes-25,0,player.maxSt);gastoT=performance.now()/1000;
      const E=V8.esquiva;if(E&&E.c){E.c.custo=25;
        if(marco('fol',50)&&E.c.W>=.74){E.c.T=Math.min(E.c.T,.92);E.c.D=Math.max(E.c.D,3.8);}}}};}
  {const o=tryParry;tryParry=function(){o.apply(this,arguments);
    if(typeof parryT!=='undefined'&&parryT>0)parryT=Math.min(parryT,.15);};}

  /* ===== dano ao jogador: bloqueio frontal 120°, custo = dano bruto, guarda quebra ===== */
  {const o=damagePlayer;damagePlayer=function(a,o2={}){
    const bruto=a;
    if(player.blocking&&player.rollT<=0&&!player.dead&&o2&&!o2.trueDmg){
      /* direção do atacante se houver; sem atacante, assume frente */
      let frente=true;
      const src=o2.from||o2.src||o2.enemy;
      if(src&&src.pos){const ang=Math.atan2(src.pos.x-player.pos.x,src.pos.z-player.pos.z);
        let d=Math.abs(((ang-player.yaw)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI);frente=d<Math.PI/3;}
      if(!frente){player.blocking=false;try{return o.call(this,a,o2);}finally{player.blocking=true;}}
      if(player.st<bruto){player.st=0;player.blocking=false;flashPrompt('Guarda quebrada.');
        try{return o.call(this,a,o2);}finally{player.blocking=true;}}
      player.st-=bruto;gastoT=performance.now()/1000;
    }
    return o.apply(this,arguments);};}

  /* ===== dano ao inimigo: empurrão só pesado/impacto, postura por faixa, Força 35/50 ===== */
  const IMPACTO=/maca|martelo|mangual|clava|pa$|machado/i;
  {const o=damageEnemy;damageEnemy=function(e,d,k){
    const pesado=player.atkHeavy||IMPACTO.test(player.weapon||'');
    if(!pesado)k=0;else k=Math.min(k||.9,.9);
    /* postura: inicial por faixa na primeira vez */
    if(e&&!e._balPost){e._balPost=1;const[c,f]=V8.bal.classeE(e);
      const base=[240,300,360,420][clamp(f,0,3)]*(c==='elite'?1.5:c==='chefe'||c==='grande'?3:1);
      if(!(e.posture>1e5))e.posture=Math.max(e.posture||0,base);e._balPostMax=base;}
    if(e&&e.postureBroken>2)e.postureBroken=2;
    /* Força 35: pesado quebra postura de escudo; 50: empurrão com escudo no bloqueio */
    if(e&&pesado&&marco('for',35)&&e.blocking)e.posture=Math.min(e.posture||0,1);
    return o.call(this,e,d,k);};}

  /* ===== marcos e não-combate: estado persistente ===== */
  const estado={fontes:{},rep:{},bal30:false,pendente:false};
  V8.bal.estado=estado;
  const umaVez=(chave,mult)=>{if(estado.fontes[chave])return 0;estado.fontes[chave]=1;
    const v=Math.round(F[faixaLocal()]*clamp(mult,0,6));if(v>0)grantSouls(v);return v;};
  const repetivel=(chave,mult)=>{const n=estado.rep[chave]||0;estado.rep[chave]=n+1;
    const v=Math.round(F[faixaLocal()]*mult*(n===0?1:n===1?.1:0));if(v>0)grantSouls(v);return v;};
  V8.bal.umaVez=umaVez;V8.bal.repetivel=repetivel;
  V8.bal.marco=marco;
  /* achado de exploração: teto 2xF (baú único x6 via umaVez) */
  try{if(V8.achados&&V8.achados.saque){const _sq=V8.achados.saque;V8.achados.saque=q=>{const o=_sq(q);
    if(o&&o.lume)o.lume=Math.min(o.lume,2*F[faixaLocal()]);return o;};}}catch(e){}

  /* ===== migração + save ===== */
  {const s=V8.saveExtra;V8.saveExtra=()=>({...(s?s():{}),bal30:{fontes:estado.fontes,rep:estado.rep,migrado:estado.bal30,pendente:estado.pendente}});}
  {const a=V8.applyExtra;V8.applyExtra=v=>{if(a)a(v);
    const b=v&&v.bal30;
    if(b){estado.fontes=b.fontes||{};estado.rep=b.rep||{};estado.bal30=!!b.migrado;estado.pendente=!!b.pendente;return;}
    /* save antigo sem marca: respec gratuito único na primeira fogueira azul, nível/Lume intactos */
    if(v&&v.prog&&v.prog.at&&player.level>1)estado.pendente=true;
    else estado.bal30=true;};}
  {const o=resetNewGameState;resetNewGameState=function(){estado.fontes={};estado.rep={};estado.bal30=true;estado.pendente=false;o.apply(this,arguments);};}

  if(V8.fogoAzul&&V8.fogoAzul.abre){const o=V8.fogoAzul.abre;V8.fogoAzul.abre=function(){
    if(estado.pendente){const c=CLASSES[player.classe];if(c&&c.at)player.at=G.doze(c.at);
      player.pontos=5*(player.level-1);estado.pendente=false;estado.bal30=true;
      recalcEndurance();player.hp=player.maxHp;player.st=player.maxSt;
      setTimeout(()=>flashPrompt('O fogo azul devolve o que você aprendeu. Redistribua.'),600);}
    return o.apply(this,arguments);};}

  /* ===== varredura por quadro: IA, token, regen, marcos passivos ===== */
  let tAcc=0,ultimoSt=null;
  const tick=dt=>{tAcc+=dt;if(tAcc<.12)return;const passo=tAcc;tAcc=0;
    /* regen combate 12/s após 1s sem gastar: compensa excesso do frame (26/s) */
    const agora=performance.now()/1000,emCombate=enemies.some(e=>e&&!e.dead&&e.state==='chase'&&H(e.pos.x-player.pos.x,e.pos.z-player.pos.z)<14);
    if(emCombate&&agora-gastoT<1&&ultimoSt!==null&&player.st>ultimoSt)player.st=ultimoSt;
    else if(emCombate&&ultimoSt!==null&&player.st>ultimoSt)player.st=Math.min(player.st,ultimoSt+12*passo);
    ultimoSt=player.st;
    /* Vigor 35/50: frio e doença */
    if(marco('vig',35)&&player.cold>60)player.cold=60;
    if(marco('vig',50)&&player.sick&&Math.random()<.02)player.sick=Math.max(0,player.sick-1);
    /* token: no máximo 2 atacando; resto segura cooldown e cerca */
    const vivos=enemies.filter(e=>e&&!e.dead&&e.pos&&H(e.pos.x-player.pos.x,e.pos.z-player.pos.z)<16);
    let atacando=0;
    for(const e of vivos){
      /* velocidade perseguição por tipo (genérico; brain usa clip, speed é teto) */
      const nome=((e.kind||'')+' '+(e.name||'')).toLowerCase();
      const alvo=/urso/.test(nome)?5.2:/lobo|cao|cão|fera/.test(nome)?4.8:/ogro|pesado|brutamontes/.test(nome)?4.2:4.4;
      if(e.speed!==undefined&&e.speed<alvo&&!e.boss)e.speed=alvo;
      if(e.aggro!==undefined&&e.aggro<12)e.aggro=12;
      if(e.postureBroken>2)e.postureBroken=2;
      /* fuga só humano covarde */
      if(e.state==='flee'&&!/bandido|saqueador|ladrao|ladrão/.test(nome)&&!e.isVillager)e.state='chase';
      const emAtaque=(e.atkT>0)||(e.at&&e.at.t>0);
      if(emAtaque){atacando++;if(atacando>2){if(e.cool!==undefined)e.cool=Math.max(e.cool,1.1);if(e.atkT>0)e.atkT=Math.max(e.atkT,.45);}}
      /* avanço do golpe: fecha 1.2m durante preparo, direção trava ao sair */
      if(e.atkT>0&&e.atkT<.45&&!e._balAvanco){e._balAvanco=1;const dx=player.pos.x-e.pos.x,dz=player.pos.z-e.pos.z,d=H(dx,dz);
        if(d>1.9&&d<4){const m=Math.min(1.2,d-1.9);e.pos.x+=dx/d*m;e.pos.z+=dz/d*m;
          const ator=e.eq||e.gd||e.ca||e.as||e.me||e.vz||e.mt||e.og||e.cr;if(ator&&ator.x!==undefined){ator.x=e.pos.x;ator.z=e.pos.z;}}}
      if(!(e.atkT>0))e._balAvanco=0;
      /* cooldown/preparo genérico */
      if(e.cool>1.6&&!e.boss)e.cool=1.6;
    }
    /* Sorte 35 / Percepção 35-50 / Agilidade 35-50 / Inteligência / Carisma:
       ganchos de leitura para os sistemas existentes */
    V8.bal.achadoRaro=marco('sor',35);V8.bal.pontoFraco=marco('per',35);
    V8.bal.armadilhaLonge=marco('per',50);V8.bal.quedaSegura=marco('agi',35)?2:1;
    V8.bal.saqueSilencioso=marco('agi',50);V8.bal.receitaTier=marco('int',50)?2:marco('int',35)?1:0;
    V8.bal.conversa=marco('car',50)?3:marco('car',35)?2:marco('car',20)?1:0;
  };
  {const o=V8.tickWorld;V8.tickWorld=function(dt){if(o)o(dt);try{tick(dt||.016);}catch(e){}};}
}
