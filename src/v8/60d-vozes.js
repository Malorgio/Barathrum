/* ---------- V8.60d — VOZ DE CADA CRIATURA ----------
   Pedido de Felipe, 02/01/2027. Gravações da leva 5 (docs/DIRECAO-DE-AUDIO.md). Uma boca só: quem já está gritando não começa outro grito, e a morte corta o que vier antes.
   V8.vozCria(quem, família, x, z, {v, rate, ref, cala}) fala por uma criatura; `cala` interrompe a fala anterior.
   Gente armada, mortos e fantasmas perdem vida em muitas lutas diferentes: a dor e a morte deles saem daqui, olhando a vida de cada um. Bicho, ogro e Mãe do Charco falam nas próprias lutas.
   O que Anda na Névoa fica como está. */
vozes:{
  const B=new WeakMap(),W=V8.vozes={log:[]},R=Math.random,H=Math.hypot;
  V8.vozCria=(q,n,x,z,o={})=>{if(SOM_ANTIGO||!audioCtx)return false;const t=audioCtx.currentTime,b=B.get(q);if(b&&t<b.fim){if(!o.cala)return false;try{b.s.stop();}catch(e){}}
    const a=V8.ultimaFonte;if(!V8.som(n,x,z,{prio:1.5,...o}))return false;const u=V8.ultimaFonte;/* gravação que ainda está abrindo toca um instante depois: não há fonte para guardar */if(u&&u!==a)B.set(q,{s:u.s,fim:t+(u.dur||0)*.9});
    W.log.push([+t.toFixed(2),n,Math.round(H(x-player.pos.x,z-player.pos.z))]);if(W.log.length>120)W.log.shift();return true;};
  /* quem é: [família da dor, da morte, altura, chance de gemer, distância] */
  const gente=(r,f=.55)=>['homemDor','homemMorre',r,f],K=W.quem=e=>{
    const c=V8.cavaleiroErrante;if(c&&e===c.e)return gente(.80,.45);if(e.gd)return gente(e.gd.i?1.02:.92);if(e.ca)return gente(.96);if(e.as)return gente([1.06,.9,1.12][e.as.i]||1);if(e.me&&e.kind==='mercenario')return gente([.84,1.05,.95][e.me.i]||.95);
    if(e.vz)return['mortoEngasga','mortoEngasga',.72,.35];if(e.eq&&e.kind==='esqueleto')return['mortoSopro','mortoSopro',.66,.4];if(e.mt&&e.mt.fam==='morto')return[e.mt.q?'mortoSopro':'mortoEngasga',null,.62,.4];/* a morte deles fala na própria luta */if(e.fan)return['fantSuspiro','fantSuspiro',.8,.7];
    if(e.par){const k=e.par.T&&e.par.T.k;return k==='contaolhos'?['presoGuincha','presoSopro',.72,.4]:k==='puxa'?['presoGuincha','presoSopro',.58,.35]:k==='preso'?['presoGuincha','presoSopro',.5,.4]:null;}return null;};
  const V=new WeakMap();let tq=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if(!audioCtx||!started||(tq+=dt)<.05)return;const q=tq;tq=0;
    for(const e of enemies){if(e.zone!==player.zone)continue;const d=H(e.pos.x-player.pos.x,e.pos.z-player.pos.z);if(d>34){V.delete(e);continue;}let m=V.get(e);if(!m){const k=K(e);V.set(e,{k,hp:e.hp,dead:!!e.dead,cd:0,mu:6+R()*10});continue;}
      if(!m.k)continue;const[dor,morte,r,f]=m.k,o=(v,ra,x)=>({v,rate:ra*(.95+R()*.1),ref:7,...x});m.cd-=q;
      if(e.dead){if(!m.dead){m.dead=true;if(morte)V8.vozCria(e,morte,e.pos.x,e.pos.z,o(.85,r,{cala:1,prio:2,dur:morte==='presoSopro'||morte==='mortoSopro'?2.2:0}));}continue;}m.dead=false;
      const p=m.hp-e.hp;m.hp=e.hp;if(p>=(e.maxHp||100)*.03&&m.cd<=0&&R()<f+Math.min(.4,p/(e.maxHp||100))){m.cd=1.1+R()*.8;V8.vozCria(e,dor,e.pos.x,e.pos.z,o(.65,r,{dur:/^homem|Suspiro/.test(dor)?0:.9}));}
      /* o fantasma murmura sozinho, de longe em longe, e não se entende o que diz */if(e.fan&&d<16&&(m.mu-=q)<0){m.mu=16+R()*16;V8.vozCria(e,'fantMurmura',e.pos.x,e.pos.z,o(.34,.8,{ref:5,prio:1}));}}};
}
