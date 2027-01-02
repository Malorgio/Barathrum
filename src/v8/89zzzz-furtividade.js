/* ---------- V8.89zzzz — FURTIVIDADE: O QUE O JOGADOR MOSTRA ----------
   Pedido de Felipe em 31/12: ser ouvido ou não pelos inimigos conforme os atributos e a carga. SEM indicador na tela, por escolha dele
   no mesmo dia: quem joga percebe pelo próprio inimigo. Não volte a desenhar olho, barra ou aviso aqui.
   Regras e tabela em docs/FURTIVIDADE.md. Não é um segundo sistema de percepção: cada luta continua com o alcance dela
   (percebe, sente), e aqui mora só o que o JOGADOR mostra, igual para todas:
     p      passo ouvido, em m/s do ritmo antigo (andar 3, correr 6,4): velocidade real × K
     vista  quanto dele se vê: agachado, mato alto, capa de névoa, armadura de caçador
   sente() junta os dois com os números da espécie e anota no inimigo o quanto falta para ele notar; só o comando de teste do console lê essa anotação.
   Custo: K e a vista são refeitos 5 vezes por segundo, o obstáculo no meio 4 vezes por segundo e só para quem já alcançaria. */
furtividade:{
  const H=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
  const F=V8.furtivo={p:0,K:1,vista:1,partes:{}};

  /* ================= O QUE O JOGADOR MOSTRA ================= */
  const RUIDO=[.85,1,1.2,1.4],PESO=[1,1.1,1.25],AGACHA=.40;
  /* a mesma conta da perícia Furtividade que o jogo usa para arrombar: Agilidade conta dois, Percepção conta um */
  const nota=(a=player.at)=>{const ef=V8.prog.ef;return(2*ef(a.agi)+ef(a.per))/3;},porAtributo=F.porAtributo=a=>clamp(1-.018*(nota(a)-10),.40,1.08);
  const cobre=s=>((V8.COB||{})[player.armor]||'').split(' ').includes(s);
  const montado=()=>!!(V8.montado&&V8.montado());
  F.conta=()=>{const t=player.terrain||{},ag=!!V8.agachado&&!montado(),E=V8.eq||{};
    const P={postura:ag?AGACHA:1,atributo:porAtributo(),carga:clamp(.9+.4*encumbrance(),.9,1.5),peso:PESO[V8.peso?V8.peso.agora().i:0],roupa:RUIDO[V8.camada?V8.camada.ruido():1]*(E.pes==='botasMato'&&!cobre('pes')?.82:1),chao:t.noise||1,chuva:1-.3*clamp(weather.cur&&weather.cur.rainAmt||0,0,1)};
    F.partes=P;F.K=P.postura*P.atributo*P.carga*P.peso*P.roupa*P.chao*P.chuva;
    F.vista=(ag?.55:1)*(t.hide?.5:1)*(E.costas==='capaNevoa'&&!cobre('costas')?.88:1)*(player.armor==='cacador'||player.armor==='vigilia'?.85:1);return P;};

  /* ================= QUEM NOTA ================= */
  /* o que esconde: morro, casa e pedra grande no meio; agachado, também pedra na altura do peito */
  const tapa=e=>{const q=e._fu,n=performance.now();if(q&&n-q.tv<250)return q.tapa;const x=e.pos.x,z=e.pos.z,px=player.pos.x,pz=player.pos.z,dx=x-px,dz=z-pz,d=H(dx,dz);let r=false;
    if(d>2.5){if(V8.visada&&!V8.visada(e))r=true;else if(player.zone==='vila'){const y0=groundH(px,pz)+(V8.agachado?.9:1.5),y1=groundH(x,z)+1.6;
      for(let i=1;i<9&&!r;i++){const u=i/9,X=px+dx*u,Z=pz+dz*u,Y=y0+(y1-y0)*u;if(groundH(X,Z)>Y+.1||V8.casasBatem&&V8.casasBatem(X,Y,Z))r=true;}
      if(!r&&V8.agachado)for(const o of obstacles){if(o.r<.8||o.r>=1.8)continue;const k=((o.x-px)*dx+(o.z-pz)*dz)/(d*d);if(k>.02&&k<.95&&H(px+dx*k-o.x,pz+dz*k-o.z)<o.r*.85){r=true;break;}}}}
    const c=e._fu||(e._fu={r:0,olho:0,ouve:0,lim:0,t:0});c.tv=n;c.tapa=r;return r;};
  const anota=F.anota=(e,r,lim,olho,ouve)=>{const c=e._fu||(e._fu={tv:0,tapa:false});c.r=r;c.lim=lim;c.olho=olho||0;c.ouve=ouve||0;c.t=performance.now();return r;};
  /* d: distância. olho: alcance da vista de quem está virado para ele (0 de costas). O ouvido alcança a·min(1,p)+b·p metros, até cap.
     k: o que a espécie soma por conta dela (sangue, luz, noite). nariz: alcance do faro, que passo leve não engana.
     Devolve 0 nada, 1 ouviu, 2 viu, 3 os dois */
  F.sente=(e,d,olho,a,b,cap,k=1,nariz=0)=>{const p=F.p;let v=olho*F.vista*k;if(v>=d*.9&&tapa(e))v=0;const o=Math.max(Math.min(cap,a*Math.min(1,p)+b*p)*k,nariz*k),D=d/k;
    anota(e,Math.max(v,o)/Math.max(.1,d),D>cap?99:D<=a+b?D/(a+b||1):(D-a)/b,v/Math.max(.1,d),o/Math.max(.1,d));return(v>=d?2:0)|(o>=d?1:0);};
  /* os bichos do vale e as criaturas da névoa medem por V8.faro(alcance): a mesma conta, com um alcance só */
  const FA=.8,FB=.078;F.passo=()=>Math.min(1.5,FA+FB*F.p);
  F.faro=(e,v,d)=>{const C=v/F.passo();anota(e,v/Math.max(.1,d),C>0?(d/C-FA)/FB:99,0,v/Math.max(.1,d));return d<v;};
  /* inimigo antigo, de zona e masmorra (game-source): vê, ouve e demora a perceber */
  F.antigo=(e,al,d)=>{const m=Math.max(F.vista,Math.min(1.2,.3*Math.min(1,F.p)+.12*F.p)),q=al*m;anota(e,q/Math.max(.1,d),d>al*1.2?99:(d/al-.3)/.12,0,0);return d<q;};

  /* ================= TEMPO ================= */
  let ax=null,az=0,tK=0,tC=0,vj=0,rel=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){if(dt>0&&started){rel+=dt;const x=player.pos.x,z=player.pos.z;
      if(ax!==null){const d=H(x-ax,z-az);if(d<3)vj=mix(vj,Math.min(12,d/dt),Math.min(1,dt*6));}ax=x;az=z;
      if((tK-=dt)<0){tK=.2;F.conta();}if(V8.agachado&&(tC-=dt)<0){tC=.1;for(const e of enemies)if(!e.dead&&H(e.pos.x-x,e.pos.z-z)<6&&F.distraido(e))e._cego=rel;}F.p=vj<.05?0:vj*(player.fatorV||1)*F.K;}
    return _tw.apply(this,arguments);};

  /* ================= O GOLPE FURTIVO ================= agachado, o primeiro golpe em quem ainda não notou fere mais; soma por cima do golpe pelas costas, que já existia.
     Arma curta ganha mais que arma grande; Agilidade aumenta. Quem notou há menos de quatro décimos ainda conta: o corpo não teve tempo.
     Nada aparece na tela: o golpe soa mais fundo e a câmera treme um pouco */
  const FERE={dagger:2,sword:1.6,bow:1.8,crossbow:1.8,aim:1.5};
  const fere=F.fere=(w,a=player.at)=>{const q=WEAPONS[w]||{},b=FERE[q.type==='ranged'&&!FERE[q.family]?'aim':q.family]||1.4;return Math.min(3,b*clamp(1+.01*(V8.prog.ef(a.agi)-10),.95,1.5));};
  const CALMO=new Set(['posto','paz','vaga','deita','ilha','calmo','caido']),dono=e=>e.eq||e.vz||e.og||e.mc||e.ca||e.gd||e.mt||e.nv||e.me||e.as||e.par||e.fan||e.cr||e.ng;
  /* não notou. Mercenário e guarda que param você para falar já o viram: não medem o passo, e por isso não têm anotação */
  F.distraido=e=>{if(!e||e.dead||e.gone||e.isVillager||e.state==='chase'||e.hurtT>0||e.atkT>0)return false;const c=e._fu,agora=c&&c.t&&performance.now()-c.t<1500;
    if(e.eq)return CALMO.has(e.eq.est);if(e.nv)return!!agora&&c.r<1;const o=dono(e);if(o)return!!agora&&CALMO.has(o.est);
    if(e.pack)return/^(ronda|come|caca)$/.test(e.pack.modo||'ronda');if(e.especie)return!e.m||e.m==='habita';if(e.prey||e.animal)return!e.m;return true;};
  /* o que a luta de cada um já dava a mais no golpe em quem dormia ou não esperava: vale o maior dos dois, sem multiplicar um pelo outro */
  const DELE=e=>e.vz||e.mt?1.5:e.eq&&e.eq.fam==='fera'?1.8:e.eq&&e.eq.fam==='cao'&&e.eq.modo==='deitado'?2:1;
  const alvos=R=>{const S=new Map(),x=player.pos.x,z=player.pos.z;for(const e of enemies){if(e.dead||e.zone!==player.zone||H(e.pos.x-x,e.pos.z-z)>R)continue;if(F.distraido(e)||e._cego&&rel-e._cego<.4&&!(e.hurtT>0))S.set(e,DELE(e));}return S;};
  let mao=null;
  F.golpe=(e,p)=>{e._cego=0;const S=p?p.furto:mao;if(!S||!S.has(e))return 1;const d=S.get(e);S.delete(e);let g=p?p.fere:fere(player.weapon);if(e.boss)g=Math.min(g,1.25);g=Math.max(1,g/d);F.ultimo={nome:e.name,x:g,dele:d};
    V8.som('rasga',e.pos.x,e.pos.z,{v:1,rate:.7,ref:6,prio:3});camShake=Math.max(camShake,.3);return g;};
  /* a vantagem é tirada no começo do golpe, no miolo de tryAttack: o passo à frente que ele dá já não conta, e o golpe que saca a arma antes também vale */
  F.comeca=w=>{mao=V8.agachado&&!montado()&&!player.swimming?alvos(WEAPONS[w].type==='ranged'?70:6):null;};
  const _sp=shootProjectile;shootProjectile=function(w){const n=projectiles.length,r=_sp.apply(this,arguments);if(mao)for(let i=n;i<projectiles.length;i++){projectiles[i].furto=mao;projectiles[i].fere=fere(player.weapon);}return r;};

  /* ================= O CONSOLE: furtivo ================= */
  const C=V8.console;if(C&&C.C)C.C.furtivo={g:'Teste',d:'mostra a conta do barulho e quem está para notar',u:'furtivo',f:()=>{const P=F.conta(),N=v=>v.toFixed(2).replace('.',',');C.diz('Barulho × '+N(F.K)+': '+Object.entries(P).map(([k,v])=>k+' '+N(v)).join(' · ')+'. Passo ouvido '+N(F.p)+'. Vista × '+N(F.vista)+'.');
    const L=enemies.filter(e=>!e.dead&&e.zone===player.zone&&e._fu&&performance.now()-e._fu.t<800).map(e=>[H(e.pos.x-player.pos.x,e.pos.z-player.pos.z),e]).sort((x,y)=>x[0]-y[0]).slice(0,8);for(const[d,e]of L)C.diz(e.name+' a '+Math.round(d)+' m: '+Math.round(e._fu.r*100)+'% ('+(e._fu.tapa?'algo no meio, ':'')+'olho '+Math.round(e._fu.olho*100)+', ouvido '+Math.round(e._fu.ouve*100)+')','m');if(!L.length)C.diz('Ninguém por perto escutando.','m');}};
}
