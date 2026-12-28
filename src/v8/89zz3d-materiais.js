/* ---------- V8.89zz3d — MATERIAL, BICHO E MENU ----------
   Ordem de Felipe, 28/12/2026: arma com material e peso, corpo de criatura antes do rugido, interface de papel, madeira e metal gasto. Só gravação (docs/DIRECAO-DE-AUDIO.md, leva 4).
   1. Golpe: o que a arma é e o que ela encontra escolhem o som. Errar e bater na parede ou no tronco também soa.
   2. Corpo que cai: quem morre sem som de queda ganha um. A luta da névoa fica como está.
   3. Porco e urso respiram perto de quem os encontra, no compasso do próprio corpo.
   4. Menus: pergaminho, papel, couro, gaveta e moeda. Nenhum toque eletrônico. */
materiais:{
  const G=V8.sonsGravados,W=V8.materiais={log:[]};if(SOM_ANTIGO||!G)break materiais;
  const R=Math.random,H=Math.hypot,px=()=>player.pos.x,pz=()=>player.pos.z,tem=n=>!!(realAudio.ready&&realAudio.buffers[n+'1']);
  const t=(n,v,rate=1,o={})=>{W.log.push([+audioCtx.currentTime.toFixed(2),n]);if(W.log.length>80)W.log.shift();return V8.som(n,o.x??px(),o.z??pz(),{v:Math.min(1,o.bus?v:v*.7)/* duas ou três camadas somam: 0,7 deixa folga */,rate,ref:9,max:60,prio:1.5,...o});};

  /* ================= 1: ARMA ================= de que é feita e quanto pesa (0 leve, 1 pesada) */
  const ARMA=[[/bord[aã]o|cajado|tocha|vara|porrete|clava/,'pau',.4],[/pedra|funda/,'pedra',.3],[/garrafa/,'pedra',.1],[/martelo|marreta|ma[cç]a|mangual|corrente/,'ferro',.9],[/\bp[aá]\b|enxada/,'ferro',.6],[/machado|alabarda|montante/,'lamina',.85],[/adaga|faca|punhal/,'lamina',.05],[/lan[cç]a|forcado/,'lamina',.45]];
  const arma=W.arma=()=>{const w=WEAPONS[player.weapon]||{},s=(player.weapon+' '+(w.name||'')).toLowerCase();for(const[r,m,p]of ARMA)if(r.test(s))return[m,p];return['lamina',.4];};
  let acertou=-9;const alvo=()=>{let m=null,b=7;for(const e of enemies){if(e.zone!==player.zone)continue;const d=H(e.pos.x-px(),e.pos.z-pz())-(e.hurtT>0?2:0);if(d<b){b=d;m=e;}}return m;};
  const troca=(k,f)=>{const v=G.M[k];G.M[k]=function(a){return tem('armaMetal')?f(a):v&&v(a);};};
  /* o ar: lâmina corta fino, pau e ferro empurram; quanto mais pesado, mais grave */
  const ar=k=>{const[m,p]=arma();if(m==='lamina')t('espadaAr',.55+.35*k,1.18-.42*p-.1*k);else t('golpeAr',.55+.35*k,1.15-.4*p-.1*k);if(p>.55&&k)t('golpeArPeso',.5,1.05-.2*p);};
  troca('0.13|950',()=>ar(0));troca('0.13|520',()=>ar(1));
  /* o encontro */
  troca('0.16|300',()=>{acertou=audioCtx.currentTime;const e=alvo(),q=G.feito(e),[m,p]=arma(),o=e?{x:e.pos.x,z:e.pos.z}:{},r=1.12-.28*p;
    if(q==='osso'){t('quebraOsso',.85,r,o);if(m!=='lamina')t('armaMadeira',.35,1.2,o);}
    else if(q==='ferro'){if(m==='pau')t('armaMadeira',.8,r,o);else if(m==='lamina'&&p<.6)t('armaMetal',.6,.98-.1*p,o);t('armaMetalGrave',.55+.3*p,1.05-.3*p,o);}
    else if(q==='madeira'){t('armaMadeira',.95,r,o);if(m==='lamina'&&R()<.4)t('galhoParte',.45,1,o);}
    else{if(m==='lamina')t('corteCarne',.7,1.08-.3*p+R()*.1,o);t('quedaCorpo',m==='lamina'?.3+.3*p:.75,1.4-.3*p,{...o,dur:.32});if(m!=='lamina'&&p>.5&&R()<.4)t('quebraOsso',.4,.95,o);}});
  /* escudo e aparar: o do escudo e o da arma que chega */
  troca('0.14|1900',()=>{if(/broquel|torre/.test(player.shieldType)){t('armaMetalGrave',.9,.85);t('armaMadeira',.35,.8);}else{t('armaMadeira',.95,.82);t('armaMetalGrave',.25,1.1);}});
  troca('0.18|2400',()=>{const[m]=arma();if(m==='pau')t('armaMadeira',.9,1.1);else t('armaMetal',.8,1.04);});
  /* quebrou na mão */
  troca('0.2|1400',()=>{const[m]=arma();t('galhoParte',.9,.85);if(m!=='pau'&&m!=='pedra')t('armaMetal',.5,.8);});
  /* golpe sofrido: a armadura recebe antes da carne */
  {const v=G.M['0.14|240'];G.M['0.14|240']=a=>{if(!tem('armaMetalGrave'))return v(a);if(/malha|placa/.test(player.armor||'')){t('armaMetalGrave',.6,player.armor==='placa'?.8:1);t('quedaCorpo',.4,1.2,{dur:.35});}else{t('corteCarne',.4,.85);t('quedaCorpo',.7,1.15,{dur:.4});}};}

  /* errou o corpo e achou a parede: apalpa à frente com a mesma colisão que segura o passo */
  const pr={x:0,y:0,z:0},bate=()=>{const w=WEAPONS[player.weapon];if(!w||w.type==='ranged')return;const L=Math.min(2,(w.range||2)*.7),s=Math.sin(player.yaw??camYaw),c=Math.cos(player.yaw??camYaw);let h=0;
    try{for(const k of[.6,1]){const X=px()+s*L*k,Z=pz()+c*L*k;pr.x=X;pr.y=player.pos.y;pr.z=Z;collide(pr,.06,player.zone);if(Math.abs(pr.x-X)+Math.abs(pr.z-Z)>.03){h=1;break;}}}catch(e){return;}if(!h)return;
    /* o jogo não diz de que é a parede: o chão em volta diz o mais provável */const ch=V8.somVivo&&V8.somVivo.chao||'',[m,p]=arma(),o={x:px()+s*L,z:pz()+c*L};
    if(/mata|relva|tabua|lama/.test(ch))t('armaMadeira',.7,1.1-.25*p,o);else{t('pedra',.5,1.25-.3*p,o);if(m==='lamina'||m==='ferro'){t('armaPedra',.6,1-.2*p,o);t('armaMetalGrave',.3,1.3,o);}}W.parede=(W.parede||0)+1;};

  /* ================= 2: CORPO QUE CAI ================= */
  const quedas=[],mortos=new WeakSet(),cai=[];const _s=V8.som;V8.som=function(n,x,z,o){if(n==='queda'||n==='queda1'){quedas.push([audioCtx?audioCtx.currentTime:0,x,z]);if(quedas.length>8)quedas.shift();}return _s.apply(this,arguments);};
  const nevoa=e=>/n[eé]voa/i.test([e.name,e.especie,e.kind].join(' '));

  /* ================= 3: FÔLEGO DE BICHO ================= */
  const BI=[[/javali|porco/,'folegoPorco','bufoPorco',1.9,.86],[/urso/,'folegoVaca','gemidoVaca',2.9,.74]],fol=new WeakMap();
  const bicho=e=>{const s=[e.name,e.especie,e.kind].join(' ').toLowerCase();for(const b of BI)if(b[0].test(s))return b;return null;};
  const respira=(e,q)=>{let f=fol.get(e);if(!f){f={b:bicho(e),t:R()*2,ira:false};fol.set(e,f);}if(!f.b)return;const d=H(e.pos.x-px(),e.pos.z-pz());if(d>16)return;const[,fo,bu,per,alt]=f.b,ira=e.state==='chase'||e.hurtT>0||e.atkT>0,o={x:e.pos.x,z:e.pos.z,ref:4,max:18,prio:ira?1.9:1,bus:ira?'perigo':'efeito'};
    /* o corpo avisa antes da voz: o bufo sai na virada para a briga */if(ira&&!f.ira){t(bu,.6,alt,o);f.t=.9;}f.ira=ira;if((f.t-=q)>0)return;const fo1=ira?.55:1;f.t=per*fo1*(.85+R()*.3);t(fo,ira?.55:.34,alt*(ira?1.08:1),o);if(!ira&&R()<.07)t(bu,.3,alt,{...o,atraso:.7});};

  /* ================= 4: MENUS ================= quem abre e quem fecha */
  const T=(n,v,r=1,o)=>started&&audioCtx&&tem(n)&&t(n,v*.5,r,{bus:'tela',livre:1,prio:1,...o});
  const MENU={map:['pagina',.4,.9],journal:['papel',.35,1],bestiary:['pagina',.35,1],bestiario:['pagina',.35,1],recipes:['papel',.35,1.1],special:['papel',.25,.95],skillTree:['pagina',.3,1.1],equip:['couro',.45,.8],chest:['gaveta',.45,1],market:['moeda',.25,.85]};
  for(const id in MENU){const el=document.getElementById(id);if(!el)continue;let on=el.classList.contains('open');new MutationObserver(()=>{const a=el.classList.contains('open');if(a===on)return;on=a;const[n,v,r]=MENU[id];if(a)T(n,v,r);else T(n==='gaveta'?'armaMadeira':n==='moeda'?'couro':n,n==='gaveta'?.2:v*.5,r*1.12);}).observe(el,{attributes:true,attributeFilter:['class']});}
  /* arma na mão: a lâmina sai da bainha, o resto sai do couro */let naMao=null,coins=null;

  let tq=0,atk=0,bateu=true;const _ua=updateAmbient;updateAmbient=function(dt){_ua(dt);if(!audioCtx||!realAudio.ready||!started||!tem('armaMetal'))return;
    /* o golpe que não achou corpo, no meio do gesto */const a=player.atkT||0;if(a>atk+.05){bateu=false;W.ini=a;}if(!bateu&&a<W.ini*.45){bateu=true;if(audioCtx.currentTime-acertou>.35)bate();}atk=a;
    if((tq+=dt)<.12)return;const q=tq;tq=0;
    if(player.weapon!==naMao&&!V8.armaD&&!(player.atkT>0)/* o golpe da esquerda troca a arma por um instante */){if(naMao!==null&&!player.dead){const[m,p]=arma();if(m==='lamina')t('sacaLamina',.4,1.08-.25*p,{bus:'corpo'});else t('couro',.5,.85,{bus:'corpo'});}naMao=player.weapon;}
    if(player.coins!==coins){if(coins!==null)T('moeda',Math.min(.5,.25+Math.abs(player.coins-coins)*.004),player.coins>coins?1:.92);coins=player.coins;}
    for(const e of enemies){if(e.zone!==player.zone)continue;if(!e.dead){respira(e,q);continue;}if(mortos.has(e))continue;mortos.add(e);if(W.visto&&!nevoa(e)&&H(e.pos.x-px(),e.pos.z-pz())<40)cai.push([audioCtx.currentTime,e]);}
    W.visto=1;/* quem já estava morto na abertura não cai de novo */
    for(let i=cai.length-1;i>=0;i--){const[t0,e]=cai[i];if(audioCtx.currentTime-t0<1.1)continue;cai.splice(i,1);if(!quedas.some(s=>s[0]>=t0-.1&&H(s[1]-e.pos.x,s[2]-e.pos.z)<5))t('quedaCorpo',.7,.95,{x:e.pos.x,z:e.pos.z});}};
  Object.assign(W,{bicho,tem,quedas});
}
