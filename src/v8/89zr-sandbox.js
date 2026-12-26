/* ---------- V8.89zr — SANDBOX, SEM HISTÓRIA POR ENQUANTO ----------
   Pedido de Felipe em 25/12: explorar, lutar e coletar vêm antes da narrativa. Este arquivo cala missão, objetivo,
   recado, segredo e boato; ficam saudação, comércio, ofício, abrigo e o nome da região com a sua frase.
   Nada foi apagado: tirar este arquivo devolve a história. */
{
  const S=V8.sandbox={on:true};
  /* ---- objetivo e seta: nada mandam fazer ---- */
  questText=()=>'';questTarget=()=>null;compassTarget=()=>null;V8.pendente=()=>[];
  const cala=()=>{const q=document.getElementById('questTxt');if(q&&q.textContent)q.textContent='';};cala();
  /* ---- pontos de missão e casas de câmbio saem do chão ---- */
  const FORA=/^(Trabalho — |Pedido de |Deixar comida na porta|Pegar o badalo|Participar do funeral|Acalmar a praça|Trocar cobre por almas|Trocar as almas|Comprar 5 créditos|Vender os créditos|Comprar um presente de Ukhumar|Trocar os presentes)/;
  const varre=()=>{let n=0;for(let i=interactables.length-1;i>=0;i--){const it=interactables[i];if(!it.v8sb&&FORA.test(String(it.label||''))){it.v8sb=1;if(it.mesh)it.mesh.visible=false;interactables.splice(i,1);n++;}}return n;};
  S.tirou=varre();
  /* ---- conversa: o ofício fica, o enredo cala ---- */
  const ENREDO=/^(Sobre o que você me pediu|E os outros daqui|O que andam dizendo|Você queria me contar|\[Carisma\]|Levar um recado|Pagar por notícia|Conta de você|Quem é você)/;
  const _oc=openChoice;openChoice=function(n,t,c,o){return _oc.call(this,n,t,Array.isArray(c)?c.filter(q=>!ENREDO.test(String(q&&q[0]||''))):c,o);};
  V8.recado=null;
  /* ---- a vila antiga só fala com quem está nela: notícia, sino e comerciante não atravessam a ilha ---- */
  const longe=()=>player.zone!=='vila'||Math.hypot(player.pos.x,player.pos.z)>190,quieto=f=>function(){if(!longe())return f.apply(this,arguments);const d=showDialogue,p=flashPrompt,b=bellTone;showDialogue=flashPrompt=bellTone=()=>{};try{return f.apply(this,arguments);}finally{showDialogue=d;flashPrompt=p;bellTone=b;}};
  spawnMerchant=quieto(spawnMerchant);setWeather=quieto(setWeather);{const f=fireWorldEvent;fireWorldEvent=function(){if(longe()){worldEvent.timer=240;return;}return f.apply(this,arguments);};}
  /* ---- os pedidos velhos da benzedeira, do sineiro, do velho do poço e do Borin: nascem encerrados, e o save antigo também ----
     Com o pedido fechado, cada um cai na sua fala solta. A chave do sacristão fica: abre uma grade de verdade. */
  const encerra=()=>{quests.herb=quests.bell=quests.food=quests.candles=3;quests.qherb=quests.clapper=false;chain.sinoCastelo=chain.minerio=4;};encerra();
  for(const it of interactables)if(it.label==='Pegar o sino caído do castelo')it.label='Olhar o sino caído';else if(it.label==='Colher erva amarga')it.label='Colher erva';
  /* aqui não há anões: Borin é gente */
  {const b=typeof DIALOGUES!=='undefined'&&DIALOGUES.borin&&DIALOGUES.borin.nodes.raiz;if(b)b.choices=b.choices.filter(c=>c[1]!=='anoes');const d=typeof DEEP_DIALOGUES!=='undefined'&&DEEP_DIALOGUES.borin;if(d){d.title='Respeito de forja';d.text='“Você ajuda a vila sem cobrar tudo. Eu noto. Quando precisar de fio de verdade, vem. Eu faço preço de família.”';}}
  let tS=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if((tS-=dt)>0)return;tS=4;varre();cala();};
  /* save antigo: as moedas de cidade viram Lume, uma vez */
  const _as=applySave;applySave=function(d){const r=_as.apply(this,arguments),m=player.moedas;V8.recado=null;encerra();
    if(m){const v=Math.floor((+m.alma||0)*9.5+(+m.credito||0)*14+(+m.presente||0)*22);if(v>0&&v<1e7){player.souls+=v;soulEl.textContent=player.souls;}m.alma=m.credito=m.presente=0;}return r;};
}
