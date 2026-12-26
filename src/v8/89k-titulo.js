/* ---------- TÍTULO, TELAS DO TÍTULO E PASSAGEM (telas, fase 2; prévia aprovada em 22/12/2026) ----------
   Uma cena só: a introdução (src/telas/intro.js) termina no lago, com o nome já dentro do vídeo, e o
   menu surge embaixo. Sem caixa: o foco é uma faixa de luz. A tela velha (#title) continua no documento, escondida: os
   botões dela ainda guardam o save, a criação e o começo do jogo, e o menu novo aperta esses botões. */
{
  const $=id=>document.getElementById(id),css=document.createElement('style');css.textContent=`
  :root{--fio:rgba(226,208,172,.42);--luz:rgba(236,205,150,.20)}
  body #title{display:none!important}
  #tt{position:fixed;inset:0;z-index:20;font:400 2.05vh/1.5 Alegreya,serif;color:#e6ddcb;-webkit-font-smoothing:antialiased;cursor:default;visibility:hidden;opacity:0;overflow:hidden;user-select:none;-webkit-user-select:none}
  body.v8tit #tt{visibility:visible;opacity:1}body.v8cria #tt{visibility:hidden}body.v8cria #tt *{visibility:hidden!important}
  /* o menu em linha, na metade de baixo, como na introdução aprovada em 24/12/2026 */
  #tt .menu{position:absolute;left:7vw;right:7vw;bottom:7vh;display:flex;justify-content:space-between;align-items:flex-start;opacity:0;visibility:hidden;transition:opacity 1s,visibility 0s 1s}#tt[data-t=titulo] .menu{opacity:1;visibility:visible;transition:opacity 1s}#tt.ja .menu{transition-duration:.45s!important}body.v8parte #tt .menu{opacity:0!important;pointer-events:none;transition:opacity .35s!important}
  #tt .i{position:relative;isolation:isolate;display:block;width:100%;border:0;background:none;color:#cbc2b0;text-align:left;font:400 2.75vh/1 Alegreya,serif;padding:1.35vh 0;cursor:pointer;outline:0;text-shadow:0 .1vh .3vh #000,0 0 .9vh rgba(0,0,0,.85),0 0 2vh rgba(0,0,0,.6);transition:color .18s}
  #tt .i::before{content:'';position:absolute;inset:0 -3vw 0 -5vw;pointer-events:none;background:linear-gradient(90deg,transparent,var(--luz) 24%,rgba(236,205,150,.09) 62%,transparent);opacity:0;transition:opacity .22s;z-index:-1}
  #tt .i::after{content:'';position:absolute;left:-5vw;right:-3vw;bottom:0;height:1px;background:linear-gradient(90deg,transparent,var(--fio) 26%,transparent 88%);opacity:0;transition:opacity .22s}
  #tt .menu .i{width:auto;text-align:center;white-space:nowrap;font-size:3.5vh;padding:1.3vh 1.2vw;color:#d6cdbc;text-shadow:0 .1vh .5vh #000,0 0 1.6vh rgba(0,0,0,.8)}#tt .menu .i::before,#tt .menu .i::after{left:-1.4vw;right:-1.4vw}
  #tt .menu .i::before{background:radial-gradient(ellipse 50% 60% at 50% 55%,rgba(236,205,150,.26),transparent)}#tt .menu .i::after{background:linear-gradient(90deg,transparent,rgba(226,208,172,.45) 50%,transparent)}#tt .menu .i small{display:block;margin:.7vh 0 0;font-size:1.9vh}
  @media (max-height:500px){#tt .menu{left:4vw;right:4vw}#tt .menu .i{font-size:max(3.5vh,15px)}#tt .menu .i small{font-size:max(1.9vh,10px)}}
  #tt .i.f{color:#fff6e2}#tt .i.f::before,#tt .i.f::after{opacity:1}
  #tt .i small{font:italic 400 1.95vh/1 Alegreya,serif;color:#b7ab95;margin-left:1.4vh;white-space:nowrap}
  #tt .tela{position:absolute;left:7vw;right:7vw;top:11vh;bottom:8vh;opacity:0;visibility:hidden;transition:opacity .45s,visibility 0s .45s;display:flex;flex-direction:column}
  #tt[data-t=comandos] .comandos,#tt[data-t=config] .config,#tt[data-t=creditos] .creditos{opacity:1;visibility:visible;transition:opacity .45s}
  #tt h1.h{font:400 4.6vh/1 Cinzel,serif;color:#e6ddcb;margin:0 0 1.6vh}#tt h1.h+*{border-top:1px solid transparent;border-image:linear-gradient(90deg,var(--fio),transparent 78%) 1;padding-top:2.4vh}
  #tt .pe{margin-top:auto;padding-top:1.6vh;font-size:1.9vh;color:#aaa08e}#tt .pe b{font-weight:400;color:#e6ddcb}#tt .pe i{color:#d9b98a;margin-left:2vw}
  #tt .cols{flex:1;min-height:0;columns:3;column-gap:5vw;column-fill:auto}#tt .gr{font:400 2.1vh/1 Cinzel,serif;color:#c9b98f;margin:0 0 1vh;break-after:avoid}
  #tt .li{display:flex;justify-content:space-between;gap:1.4vw;padding:.62vh 0;font-size:2vh;line-height:1.25;break-inside:avoid;color:#d5cbb8}#tt .li span:last-child{color:#e6ddcb;white-space:nowrap}#tt .li em{color:#a2967f;font-size:1.75vh;display:block}#tt .ul{margin-bottom:2.6vh}
  #tt .op{flex:0 1 auto;min-height:0;width:calc(min(56vw,100vh) + 8vw);margin-left:-5vw;padding-left:5vw;padding-right:3vw;overflow:auto;scrollbar-width:none}#tt .op::-webkit-scrollbar{display:none}
  #tt .op .i{display:flex;justify-content:space-between;align-items:center;font-size:2.5vh;padding:1.12vh 0}#tt .op .v{color:#e6ddcb;display:flex;align-items:center;gap:1.4vh;font-size:2.2vh}#tt .op .v u{text-decoration:none;min-width:11vh;text-align:right}
  #tt .tr{width:22vh;height:1px;background:rgba(226,208,172,.35);position:relative}#tt .tr::before{content:'';position:absolute;inset:-1.4vh 0}#tt .tr i{position:absolute;left:0;top:-1px;height:3px;background:linear-gradient(90deg,transparent,#e6cf9d)}
  #tt .rolo{flex:1;min-height:0;overflow:hidden;-webkit-mask:linear-gradient(transparent,#000 12%,#000 86%,transparent);mask:linear-gradient(transparent,#000 12%,#000 86%,transparent)}
  #tt .cr{display:grid;grid-template-columns:1.35fr 1fr .5fr;gap:.5vh 3vw;font-size:2.05vh;width:min(76vw,140vh);will-change:transform}#tt .cr h2{grid-column:1/-1;font:400 2.7vh/1 Cinzel,serif;color:#c9b98f;margin:5vh 0 1.2vh}#tt .cr p{grid-column:1/-1;max-width:70ch;color:#d5cbb8;margin:0}
  /* ---- passagem entre lugares ---- */
  body #loading{display:none!important}
  #pas{position:fixed;inset:0;z-index:60;opacity:0;visibility:hidden;transition:opacity .7s,visibility 0s .7s;background:#050404;cursor:default;overflow:hidden}#pas.on{opacity:1;visibility:visible;transition:opacity .4s}
  #pas .foto{position:absolute;inset:-1.5%;background:center/cover;filter:saturate(.72) contrast(1.08) brightness(.70)}#pas.on .foto{animation:pasChega 14s linear both}@keyframes pasChega{from{transform:scale(1)}to{transform:scale(1.035)}}
  #pas .som{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,5,6,.62),transparent 42%),linear-gradient(0deg,rgba(5,4,5,.72),transparent 36%)}
  #pas h1{position:absolute;left:7vw;top:10vh;margin:0;font:400 7.6vh/1 Cinzel,serif;color:#efe6d4;text-shadow:0 .3vh 1.4vh rgba(0,0,0,.6)}
  #pas h2{position:absolute;left:7vw;top:19.6vh;margin:0;padding-top:1.7vh;width:44vw;font:italic 400 2.7vh/1 Alegreya,serif;color:#cfc3aa;border-top:1px solid transparent;border-image:linear-gradient(90deg,var(--fio),transparent) 1;text-shadow:0 .2vh .8vh #000}
  #pas p{position:absolute;left:7vw;bottom:9.4vh;margin:0;max-width:52vw;font:400 2.9vh/1.35 Alegreya,serif;color:#e6ddcb;text-shadow:0 .2vh 1vh #000}
  #pas canvas{position:absolute;right:6vw;bottom:7.6vh;height:17vh;width:auto;mix-blend-mode:screen;-webkit-mask:linear-gradient(#000 66%,rgba(0,0,0,.55) 80%,transparent 93%);mask:linear-gradient(#000 66%,rgba(0,0,0,.55) 80%,transparent 93%)}
  #pas .lz{position:absolute;right:-6vw;bottom:-14vh;width:44vw;height:58vh;background:radial-gradient(ellipse at 54% 62%,rgba(255,150,70,.20),transparent 62%);mix-blend-mode:screen}
  body.v8cal #pas .foto{animation:none!important}
  `;document.head.appendChild(css);

  /* ================= A TELA ================= */
  const TT=document.createElement('div');TT.id='tt';TT.innerHTML='<nav class="menu" aria-label="Menu principal"></nav>'+
    '<section class="tela comandos"><h1 class="h">Comandos</h1><div class="cols"></div><div class="pe"><b>Esc</b> volta</div></section>'+
    '<section class="tela config"><h1 class="h">Configurações</h1><div class="op"></div><div class="pe"><b>↑ ↓</b> escolhe &nbsp; <b>← →</b> muda &nbsp; <b>Esc</b> volta<i role="status"></i></div></section>'+
    '<section class="tela creditos"><h1 class="h">Quem fez</h1><div class="rolo"><div class="cr"></div></div><div class="pe"><b>Esc</b> volta</div></section>';
  document.body.appendChild(TT);const q=s=>TT.querySelector(s),velho=$('title'),est=q('.config .pe i');
  let tela='',ultimo=0,itens=[];
  let indo=false;const naTela=()=>!indo&&document.body.classList.contains('v8tit')&&!document.body.classList.contains('v8cria');
  const foca=(i,rola=true)=>{if(!itens.length)return;i=(i+itens.length)%itens.length;itens.forEach((e,j)=>e.classList.toggle('f',j===i));itens[i].focus({preventScroll:true});if(rola)itens[i].scrollIntoView({block:'nearest'});if(tela==='titulo'){ultimo=i;if(newGameArmed&&itens[i].dataset.k!=='novo'){newGameArmed=false;refreshTitleSaveUI();}}};
  /* foco mudado por quem joga, e não pela tela: soa */const move=(i,rola)=>{const a=qual();foca(i,rola);if(qual()!==a)INTRO.ui.foco();};
  let mx=null,my=0,moveu=false;addEventListener('pointermove',e=>{moveu=mx!==null&&(e.screenX!==mx||e.screenY!==my);mx=e.screenX;my=e.screenY;},true);/* menu que nasce sob o mouse parado não rouba o foco */
  const qual=()=>itens.findIndex(e=>e.classList.contains('f'));
  const botao=(pai,html,f,k='')=>{const e=document.createElement('button');e.className='i';e.dataset.k=k;e.tabIndex=-1;e.innerHTML=html;e.onpointermove=ev=>{if(ev.pointerType==='mouse'&&moveu&&!indo&&!e.classList.contains('f'))move(itens.indexOf(e),false);};e.onclick=ev=>{if(indo)return;foca(itens.indexOf(e),false);f(e,ev);};pai.append(e);return e;};

  function menu(){const m=q('.menu'),d=readSave();let i=qual();m.innerHTML='';itens=[];
    if(d){let t='';try{t=V8.quandoSave(d);}catch(e){}const lugar=t.split('. ').pop().replace(/\.$/,''),dia=(t.match(/^Dia (\d+)/)||[])[1];itens.push(botao(m,'Continuar<small>'+lugar+(dia?', dia '+dia:'')+'</small>',()=>V8.parte(()=>$('continueBtn').click()),'cont'));}
    itens.push(botao(m,newGameArmed?'Apagar o save e recomeçar?':'Novo jogo',()=>{INTRO.ui.confirma();$('startBtn').click();if(!started&&!document.body.classList.contains('v8cria')){menu();foca(itens.findIndex(e=>e.dataset.k==='novo'));}},'novo'));
    itens.push(botao(m,'Comandos',()=>abre('comandos')),botao(m,'Configurações',()=>abre('config')),botao(m,'Quem fez',()=>abre('creditos')));
    if(/Electron/.test(navigator.userAgent))itens.push(botao(m,'Sair',()=>V8.parte(()=>window.close(),true),'sair'));return i;}
  /* a imagem se desfaz em pedra; a cena troca por trás dela e a pedra abre quando houver o que mostrar */
  V8.parte=(f,fica)=>{if(indo)return;indo=true;document.body.classList.add('v8parte');INTRO.sai().then(()=>{f();if(fica)return;const cg=$('cg');if(cg)cg.classList.add('ja');const t0=performance.now(),ve=()=>{const c=$('cg');if(performance.now()-t0<9000&&!PS.classList.contains('on')&&c&&!c.classList.contains('some')){setTimeout(ve,60);return;}INTRO.chega();document.body.classList.remove('v8parte');};setTimeout(ve,60);});};
  const _rt=refreshTitleSaveUI;refreshTitleSaveUI=function(){_rt();if(tela==='titulo'){const i=menu();if(naTela())foca(i<0?0:Math.min(i,itens.length-1));}};

  const NCMD=['Movimento','Combate','Mundo','Câmera','Telas'];
  function comandos(){const G={};for(const c of V8.cmdLista())(G[c[0]]=G[c[0]]||[]).push('<div class="li"><span>'+c[1]+(c[2]?'<em>'+c[2]+'</em>':'')+'</span><span>'+c[3]+(c[4]?' ou '+c[4]:'')+'</span></div>');
    q('.cols').innerHTML=Object.keys(G).sort((a,b)=>(NCMD.indexOf(a)+9)%99-(NCMD.indexOf(b)+9)%99).map(g=>'<div class="ul"><div class="gr">'+g+'</div>'+G[g].join('')+'</div>').join('');}

  /* as mesmas opções da pausa (V8.AJ, em 82-tela), numa lista só */
  function config(){const op=q('.op');op.innerHTML='';itens=[];est.textContent='';
    const L=V8.AJ.filter(a=>a[0]!=='h'),acha=n=>L.find(a=>a[0]===n),sn=v=>v?'sim':'não';
    const ord=[acha('Volume'),acha('Qualidade'),['Sensibilidade da câmera','',()=>settings.sens,v=>applySettings({sens:v}),.4,1.8,.05,v=>Math.round(v*100)+' em 100'],['Inverter o eixo vertical','',()=>settings.invertY?1:0,v=>applySettings({invertY:!!v}),0,1,1],acha('Números de dano')];
    for(const a of L)if(!ord.includes(a))ord.push(a);
    for(const[n,,le,por,mi,ma,st,txt]of ord){const cont=(ma-mi)/st>5,f=txt||sn;const pinta=e=>{const v=+le();e.querySelector('.v').innerHTML=(cont?'<span class="tr"><i style="width:'+(v-mi)/(ma-mi)*100+'%"></i></span>':'')+'<u>'+f(v)+'</u>';};
      const poe=(e,v)=>{por(+Math.min(ma,Math.max(mi,v)).toFixed(4));persistSettings();V8.cmdGrava&&V8.cmdGrava();V8.aplicaHud();INTRO.volume(settings.volume);pinta(e);};
      const e=botao(op,'<span>'+n+'</span><span class="v"></span>',(e,ev)=>{const t=ev.target.closest&&ev.target.closest('.tr');if(t&&ev.clientX){const r=t.getBoundingClientRect();poe(e,mi+Math.round((ev.clientX-r.left)/r.width*(ma-mi)/st)*st);}else if(!cont)poe(e,le()>=ma?mi:+le()+st);});
      e._muda=d=>poe(e,cont?+le()+d*st*(st<.1&&ma-mi<=1?1:st===1?1:1):+le()+d*st>ma?mi:+le()+d*st<mi?ma:+le()+d*st);pinta(e);itens.push(e);}
    const diz=()=>setTimeout(()=>{est.textContent=$('saveMsg').textContent;},60);
    if(readSave())itens.push(botao(op,'Guardar o jogo num arquivo',()=>{$('exportBtn').click();diz();}));
    itens.push(botao(op,'Trazer um jogo guardado',()=>{$('importBtn').click();diz();}),botao(op,'Rever as dicas do começo',()=>{onboarding.replay=true;onboarding.done=false;est.textContent='As dicas voltam na próxima vez que você entrar.';}));}
  new MutationObserver(()=>{if(tela==='config')est.textContent=$('saveMsg').textContent;}).observe($('saveMsg'),{childList:true,characterData:true,subtree:true});

  {const C=V8_TELAS.creditos,s=(t,L)=>'<h2>'+t+'</h2>'+L.map(c=>'<span>'+c[0].replace(/</g,'&lt;')+'</span><span>'+c[1]+'</span><span>'+c[2]+'</span>').join('');
   q('.cr').innerHTML='<p>Direção, mundo e história: Felipe.<br>Construção: Sascha Vykos.</p>'+s('Modelos',C.filter(c=>c[3]!=='Sons'))+s('Sons gravados',C.filter(c=>c[3]==='Sons'))+'<h2>Texturas</h2><p>Fotografias do Poly Haven e do ambientCG, em domínio público (CC0).</p><h2>Licenças</h2><p>CC BY 4.0: creativecommons.org/licenses/by/4.0. Os modelos foram reduzidos e adaptados para o jogo.<br>CC0 1.0: creativecommons.org/publicdomain/zero/1.0.</p>';}
  let cy=0,ct=0,roda=0;const rola=t=>{if(tela!=='creditos'){roda=0;return;}const dt=Math.min(.05,(t-ct)/1000);ct=t;const e=q('.cr'),H=e.parentNode.clientHeight;cy+=dt*innerHeight*.045;if(cy>e.offsetHeight-H*.3)cy=-H*.6;if(cy<-H*.6)cy=-H*.6;e.style.transform='translateY('+-cy+'px)';requestAnimationFrame(rola);};
  q('.rolo').addEventListener('wheel',e=>{cy+=e.deltaY;},{passive:true});

  function abre(t){if(tela)t==='titulo'?INTRO.ui.volta():INTRO.ui.confirma();tela=TT.dataset.t=t;const sub=t!=='titulo';document.body.classList.toggle('v8sub',sub);if(t!=='titulo')TT.classList.add('ja');
    if(t==='titulo'){menu();foca(ultimo);}else if(t==='comandos'){itens=[];comandos();}else if(t==='config'){config();foca(0);}else{itens=[];cy=0;if(!roda){roda=1;ct=performance.now();requestAnimationFrame(rola);}}}
  V8.telaTitulo={abre,get tela(){return tela;}};

  addEventListener('keydown',e=>{if(started||!naTela())return;const k=e.code;let fez=true;
    if(k==='Escape'){if(tela!=='titulo')abre('titulo');}
    else if(k==='ArrowDown'||k==='ArrowUp'){const d=k==='ArrowDown'?1:-1;if(tela==='creditos')cy+=d*innerHeight*.08;else move(qual()+d);}
    else if((k==='ArrowLeft'||k==='ArrowRight')&&tela==='titulo')move(qual()+(k==='ArrowRight'?1:-1));
    else if((k==='ArrowLeft'||k==='ArrowRight')&&tela==='config'){const i=itens[qual()];if(i&&i._muda){i._muda(k==='ArrowRight'?1:-1);INTRO.ui.foco();}}
    else if((k==='Enter'||k==='NumpadEnter'||k==='Space')&&!e.repeat){const i=itens[qual()];if(i)i.click();}
    else if(!/^Arrow|^Tab$/.test(k))fez=false;
    if(fez){e.preventDefault();e.stopImmediatePropagation();}},true);
  /* controle: setas e A já chegam pelo foco; aqui, o que é próprio desta tela */
  V8.padTitulo=(s,volta)=>{if(!naTela())return false;if(volta){if(tela!=='titulo')abre('titulo');return true;}if(s[1]){if(tela==='creditos')cy+=s[1]*innerHeight*.08;else move(qual()+s[1]);}else if(s[0]&&tela==='titulo')move(qual()+s[0]);else{const i=itens[qual()];if(i&&i._muda){i._muda(s[0]);if(s[0])INTRO.ui.foco();}}return true;};

  /* ================= A CENA ATRÁS =================
     É o laço do lago (#cg, em src/telas/carga.html). O mundo não anda nem é desenhado
     enquanto o título está na tela: a vila do jogo ainda é a antiga, e assim ela não aparece aqui. */
  const cena=()=>!started&&!V8.foto&&__carga.fase==='pronto'&&!velho.classList.contains('hidden');
  const _us=updateSystems;updateSystems=function(dt){if(!cena())_us(dt);};const _rr=renderer.render;let volta=0;renderer.render=function(sc,c){if(c===camera&&cena())return;_rr.call(renderer,sc,c);if(volta&&c===camera&&!--volta)__carga.apaga();};
  /* a foto só sai depois de três quadros do mundo prontos: nada aparece pela metade */const devolve=()=>{if(!volta)volta=3;};
  __carga.fim.push(()=>{setTimeout(()=>{if(!__carga.fundo||started)return;const t=performance.now();__carga.prep=0;const p=renderer.compileAsync&&renderer.compileAsync(scene,camera);const fim=()=>{__carga.prep=performance.now()-t|0;ensaio();};if(p)p.then(fim,fim);else fim();},2500);});
  /* o ensaio: um exemplo de cada material é desenhado de verdade atrás da foto, poucos por vez, e o mapa de caminhos dos moradores é feito em fatias.
     Compilar não basta: a placa só monta o material e recebe as fotos no primeiro desenho, e isso travava o Novo jogo */
  function ensaio(){const CAM=31,vistos=new Set(),L=[],luz=[],c=camera.clone();c.layers.set(CAM);let i=0,lote=3;const t0=performance.now();
    scene.traverseVisible(o=>{if(o.isLight){luz.push(o);return;}if(!(o.isMesh||o.isPoints||o.isLine||o.isSprite)||!o.material)return;const g=o.geometry&&o.geometry.attributes||{};
      const k=[].concat(o.material).map(m=>m.uuid).join()+(o.isSkinnedMesh?'s':o.isInstancedMesh?'i':'')+(o.castShadow?1:0)+(g.color?'c':'')+(g.uv?'u':'');if(!vistos.has(k)){vistos.add(k);L.push(o);}});
    const passo=()=>{if(started||!cena())return;const a=performance.now();
      if(i<L.length){const l=L.slice(i,i+=lote),fc=l.map(o=>o.frustumCulled),at=scene.background;for(const o of l){o.layers.enable(CAM);o.frustumCulled=false;}for(const o of luz)o.layers.enable(CAM);
        try{renderer.shadowMap.needsUpdate=true;V8.renderCru.call(renderer,scene,c);}catch(e){console.warn('ensaio',e);}
        l.forEach((o,j)=>{o.layers.disable(CAM);o.frustumCulled=fc[j];});for(const o of luz)o.layers.disable(CAM);scene.background=at;
        const d=performance.now()-a;lote=d<25?Math.min(12,lote+1):d>60?1:lote;}
      else if(V8.rotina.mapeiaUm(12)){renderer.shadowMap.needsUpdate=true;__carga.ensaio=[performance.now()-t0|0,L.length];return;}
      setTimeout(passo,16);};passo();}
  const _as=applySave;applySave=function(...a){devolve();const r=_as(...a);/* o save acorda dentro de uma cidade que ainda não foi montada: entra pela passagem */if((V8.obras||[]).some(o=>(o.zona||'vila')===player.zone&&!o.pronta()&&o.perto(player.pos.x,player.pos.z)))teleport(player.zone,player.pos.x,player.pos.z,player.yaw,true);return r;};const _bg=beginGame;beginGame=function(...a){devolve();return _bg(...a);};
  const troca=()=>{const ha=!velho.classList.contains('hidden')&&!started&&__carga.fase==='pronto',on=ha&&INTRO.menu;document.body.classList.toggle('v8tit',on);if(ha)__carga.fundo=true;/* o jogo pode estar pronto antes de a introdução chegar ao menu */if(on&&!tela)abre('titulo');if(!on){document.body.classList.remove('v8sub');}};
  new MutationObserver(troca).observe(velho,{attributes:true,attributeFilter:['class']});__carga.fim.push(troca);INTRO.avisa(troca);if(/[?&](cena|foto|auto)=/.test(location.search))__carga.direto=true;
  /* a criação fechou sem começar: o foco volta para o menu */
  {let era=false;new MutationObserver(()=>{const c=document.body.classList.contains('v8cria');if(era&&!c&&naTela())setTimeout(()=>{if(naTela()){menu();foca(itens.findIndex(e=>e.dataset.k==='novo'));}},30);era=c;}).observe(document.body,{attributes:true,attributeFilter:['class']});}

  /* ================= PASSAGEM ================= */
  const PS=document.createElement('div');PS.id='pas';PS.innerHTML='<div class="foto"></div><div class="som"></div><h1></h1><h2></h2><div class="lz"></div><canvas width="320" height="430"></canvas><p></p>';document.body.appendChild(PS);const pq=s=>PS.querySelector(s);
  const CID=[['Ferrugal','a da Forja','ferrugal',()=>V8.noroeste.F],['Aurelia','a das Dívidas','aurelia',()=>V8.nordeste.F],['Derradeira','a da Fronteira','derradeira',()=>V8.oeste.F],['Ukhumar','a da Água Contada','ukhumar',()=>V8.sudeste.F],['Salmoura','a do Sal','salmoura',()=>({x:-300,z:2230})],['Lagoa da Revelação','onde a água devolve','lagoa',()=>V8.lagoa2||{x:1e9,z:1e9}],['Vila do Nevoeiro','a do Cruzamento','nevoeiro',()=>({x:-3980,z:350})],['Hrafnvik','a dos Corvos','hrafnvik',()=>({x:1640,z:-3100})]];
  function destino(zone,x,z){const F=V8_TELAS.fotos;if(zone!=='vila'){const Z=ZONES[zone]||{};const c=/^(casa|taverna|cabana)/.test(zone)?'casa':zone;return[Z.name||'Barathrum',Z.sub||'',F[c]||F.cripta||F.aldermere];}
    let b=null,m=420;for(const[n,s,f,p]of CID){const o=p(),d=Math.hypot((o.x??o.X??o[0])-x,(o.z??o.Z??o[1])-z);if(d<m){m=d;b=[n,s,F[f]||F.estrada];}}
    if(b)return b;if(Math.hypot(x,z)<170)return['Aldermere','a das Torres',F.aldermere];return['A província','longe de casa',F.estrada||F.aldermere];}
  V8.destino=destino;
  let CH=null,pk=0,cf=0,on=false,ult=-1;const quadros=()=>CH||(CH=V8_TELAS.chama.map(s=>{const i=new Image();i.src=s;return i;}));
  function chama(dt){const g=pq('canvas').getContext('2d'),N=CH.length*2-2,im=i=>CH[(i%=N)<CH.length?i:N-i];cf=(cf+dt*11)%N;const i=cf|0,f=cf-i,h=.34+.66*pk,w=.62+.38*pk;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#000';g.fillRect(0,0,320,430);g.setTransform(w,0,0,h,160*(1-w),412*(1-h));if(im(i).complete)g.drawImage(im(i),0,0);g.globalAlpha=f;if(im(i+1).complete)g.drawImage(im(i+1),0,0);}
  __carga.fim.push(()=>setTimeout(quadros,3000));
  /* o chão fino do lugar está pronto? cada estrada monta o seu em fila */
  const FILAS=()=>[V8.celulas,V8.celulasNO,V8.celulasNE,V8.celulasW,V8.celulasU];const falta=()=>FILAS().reduce((s,e)=>s+(e?(e.fila||0)+(e.pend?1:0):0),0);
  V8.faltaChao=falta;const _tp=teleport;teleport=function(zone,x,z,yaw=Math.PI,quiet=false){if(transitioning||on)return;const era=!!V8.pausa,t0=performance.now();on=true;quadros();const ob=(V8.obras||[]).filter(o=>(o.zona||'vila')===zone&&!o.pronta()&&o.perto(x,z));
    const[n,s,f]=destino(zone,x,z),D=V8_TELAS.dicas;let d;do d=Math.random()*D.length|0;while(d===ult);ult=d;pq('.foto').style.backgroundImage=f?'url('+f+')':'none';pq('h1').textContent=n;pq('h2').textContent=s;pq('p').textContent=D[d];if(V8.lePassagem)V8.lePassagem(zone==='vila'?n:'');pk=.12;chama(0);PS.classList.add('on');
    let pos=0,maior=1,ant=t0,meio=0;const passo=()=>{const a=performance.now(),dt=Math.min(.05,(a-ant)/1000);ant=a;if(transitioning)pos=0;else if(!pos)pos=a;
      let alvo=.35;if(pos){if(!meio&&!era){meio=1;V8.pausa=true;V8.montaChao=1;}for(const o of ob)o.monta();const nob=ob.filter(o=>!o.pronta()).length,r=falta()+nob*6;maior=Math.max(maior,r);const u=(a-pos)/900;alvo=Math.min(u,1-r/maior*.8);if(a-t0>1900&&(r===0&&u>1||a-t0>(nob?120000:9000))&&!(V8.lendo&&V8.lendo())){pk=1;chama(dt);on=false;V8.montaChao=0;if(meio)V8.pausa=false;PS.classList.remove('on');return;}}
      pk+=(Math.max(.12,Math.min(1,.12+.88*alvo))-pk)*Math.min(1,dt*4);chama(dt);requestAnimationFrame(passo);};requestAnimationFrame(passo);
    _tp(zone,x,z,yaw,true);V8.fila&&V8.fila.esquece();};
}
