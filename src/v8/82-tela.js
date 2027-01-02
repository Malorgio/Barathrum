/* ---------- V8.16 — AJUSTES, MENU E PAUSA ----------
   Pedra escura, linha fina de bronze, brasa só no foco e no perigo.
   A HUD mora em 89j-hud.js; aqui ficam os ajustes, o menu e a pausa. */
{
  const css=document.createElement('style');css.textContent=`
   :root{--osso:#e9e1d0;--texto:#c9c0ae;--nota:#a59b88;--bronze:#8f7a55;--ferro:#4a4038;--brasa:#c4512f;--perigo:#e8a27c;--v8esc:1;--v8op:1;--pedra:url(${V8_TEX['rock_wall_08_diff']})}
   /* foco: brasa presa numa cunha de ferro. Vale para menu, pausa e ajustes */
   .v8f{position:relative;isolation:isolate;color:var(--texto)}
   .v8f::before{content:'';position:absolute;inset:0;left:-18px;z-index:-1;opacity:0;transition:opacity .14s;background:linear-gradient(90deg,rgba(150,52,30,.62),rgba(120,36,24,.20) 46%,transparent 86%);-webkit-mask:linear-gradient(transparent,#000 14%,#000 86%,transparent);mask:linear-gradient(transparent,#000 14%,#000 86%,transparent)}
   .v8f::after{content:'';position:absolute;left:-24px;top:12%;bottom:12%;width:7px;opacity:0;transition:opacity .14s;background:linear-gradient(#f2b36b,#c4512f);clip-path:polygon(0 0,100% 50%,0 100%)}
   .v8f:hover,.v8f:focus-visible,.v8f:focus-within{color:var(--osso);outline:none}.v8f:hover::before{opacity:.45}.v8f:focus::before,.v8f:focus-within::before,.v8f:focus::after,.v8f:focus-within::after{opacity:1!important}
   .v8fio{height:1px;border:0;margin:0;background:linear-gradient(90deg,var(--bronze),var(--ferro) 55%,transparent);opacity:.8}

   body.v8pag #prompt{visibility:hidden}
   #bossBar .bar::after,#targetHud .tbar::after{content:'';position:absolute;right:-8px;top:50%;width:6px;height:10px;margin-top:-5px;background:var(--bronze);clip-path:polygon(0 0,100% 50%,0 100%)}
   body #prompt{font-size:calc(20px*var(--v8esc))!important;color:var(--osso)!important}#prompt kbd{border-color:var(--bronze)!important;border-bottom-width:2px!important}
   body.v8cal *{animation-duration:.01ms!important;animation-iteration-count:1!important}
   @media(max-height:620px){body #title .logo{font-size:52px!important}body #title .rule{margin:12px 0 10px!important}body #title #menuNav{margin-top:16px!important}body #title .menuBtn.v8f{min-height:38px!important;font-size:20px!important;padding:6px 60px 6px 0!important}body #title .menuBtn small{margin-top:3px;font-size:15px}#v8pe{bottom:10px}body #v8pausa .guarda{margin:8px 0 12px}body #v8pausa .o{min-height:40px;font-size:20px}}

   /* ---- menu principal ---- */
   body #title{justify-content:center!important;background:linear-gradient(90deg,rgba(5,4,3,.97) 4%,rgba(5,4,3,.86) 27%,rgba(5,4,3,.32) 54%,transparent 74%),linear-gradient(0deg,rgba(5,4,3,.9),transparent 30%)!important;padding:0 0 4vh clamp(34px,7.6vw,128px)!important}
   body #title .logo{font:400 clamp(44px,7.2vw,104px)/1 Cinzel,serif!important;letter-spacing:.05em!important;color:transparent!important;background:linear-gradient(176deg,#efe7d6 20%,#b3a68d 58%,#6d604d 92%);-webkit-background-clip:text;background-clip:text;text-shadow:none!important;filter:drop-shadow(0 -1px 0 #000) drop-shadow(0 3px 10px #000)}
   body #title .rule{display:block!important;order:0;width:min(600px,60vw)!important;height:1px!important;margin:22px 0 16px!important;background:linear-gradient(90deg,var(--bronze),var(--ferro) 55%,transparent)!important;opacity:.8}body #title .rule::before,body #title .rule::after{display:none!important}
   body #title .sub{font-size:21px!important;color:#b9ad97!important;margin:0!important}body #title .sub::first-letter{text-transform:uppercase}
   body #title #menuNav{margin-top:38px!important;gap:3px!important;padding-left:4px}
   body #title .menuBtn.v8f,body #title #saveTools .saveBtn.v8f{transition:color .14s!important;font:400 25px/1.1 Alegreya,serif!important;letter-spacing:0!important;text-indent:0!important;text-transform:none!important;text-align:left!important;min-width:min(380px,80vw)!important;min-height:48px!important;padding:9px 60px 9px 0!important;margin:0!important;color:var(--texto)!important;background:none!important;border:0!important;box-shadow:none!important;text-shadow:0 1px 4px #000!important;transform:none!important;width:auto!important}
   body #title .v8f:hover,body #title .v8f:focus{color:var(--osso)!important}body #title .menuBtn.v8f::before{display:block!important;content:''!important;left:-18px!important}body #title .menuBtn.v8f::after{display:block!important;content:''!important;right:auto!important;left:-24px!important}
   body #title .menuBtn small{display:block;font-size:17px;color:#b9ad97;margin-top:8px}
   body #title.pn{background:linear-gradient(90deg,rgba(6,5,4,.97) 40%,rgba(6,5,4,.80) 66%,rgba(6,5,4,.30)),var(--pedra) center/760px!important;background-blend-mode:normal!important}body #title.pn .logo,body #title.pn .sub,body #title.pn .rule{display:none!important}
   body #title .menuPanel{background:none!important;border:0!important;box-shadow:none!important;width:min(680px,86vw)!important;max-width:none!important;max-height:84vh;overflow:auto;padding:0 26px 0 28px!important;margin:0 0 0 -28px!important;font:400 19px/1.5 Alegreya,serif!important;color:var(--texto)!important;text-align:left!important;letter-spacing:0!important}
   body #title .menuPanel h3{font:400 34px/1.1 Cinzel,serif!important;color:var(--osso)!important;margin:0 0 20px!important;text-align:left!important;letter-spacing:.02em!important}body #title .menuPanel li,body #title .menuPanel p{font:inherit!important;letter-spacing:0!important;color:var(--texto)!important}body #title .menuPanel li{list-style:none;padding:5px 0}body #title .menuPanel ul{padding:0;margin:14px 0}body #title .menuPanel b{font-weight:400;color:var(--osso)}
   body #title #saveTools{margin:0!important;display:flex;flex-direction:column;align-items:flex-start;gap:3px}body #title #saveMsg{font:400 18px/1.4 Alegreya,serif!important;letter-spacing:0!important;text-align:left!important;color:#d8b98a!important;max-width:560px;min-height:24px;margin-top:14px}
   #v8pe{position:absolute;right:clamp(20px,4vw,60px);bottom:22px;display:flex;gap:28px;font:400 17px Alegreya,serif;color:var(--nota);text-shadow:0 1px 3px #000}body.touch #v8pe{display:none}
   .v8t{font:500 15px Alegreya Sans,sans-serif;color:var(--osso);min-width:26px;display:inline-block;text-align:center;padding:2px 7px;border:1px solid var(--bronze);border-bottom-width:2px;background:rgba(12,9,8,.8)}

   /* ---- pausa ---- */
   body #v8pausa{align-items:center;justify-content:flex-start;background:linear-gradient(90deg,rgba(5,4,3,.96) 8%,rgba(5,4,3,.84) 34%,rgba(5,4,3,.50) 70%,rgba(5,4,3,.42))}body #v8pausa[data-sub]{justify-content:center;background:radial-gradient(120% 90% at 50% 38%,rgba(16,13,11,.80),rgba(6,5,4,.975) 72%),var(--pedra) center/760px}
   body #v8pausa .cx{width:min(460px,86vw);margin-left:clamp(34px,7.6vw,128px);gap:3px}body #v8pausa[data-sub] .cx{width:min(900px,92vw);margin:0;max-height:88vh}
   body #v8pausa h2{font:400 40px/1.1 Cinzel,serif;color:var(--osso);margin:0}body #v8pausa .guarda{font-size:19px;color:#b9ad97;margin:14px 0 26px}
   body #v8pausa .o{border:0;font-size:24px;min-height:48px;padding:9px 0;width:max-content;padding-right:90px}body #v8pausa .o:hover,body #v8pausa .o:focus-visible{background:none;border:0}
   #v8cl h3{font:400 19px Cinzel,serif!important;color:#b9a67f!important;background:#0c0a08!important;z-index:1}#v8cl .v8r.s{grid-template-columns:1fr 320px;padding-left:24px;border-top:1px solid rgba(143,122,85,.18);min-height:52px;font-size:19px}#v8cl .v8r.s.v8f::before{left:0}#v8cl .v8r.s.v8f::after{left:0}.v8r small{font-size:15.5px!important;color:var(--nota)!important}
   .v8aj{display:flex;align-items:center;gap:18px;justify-content:flex-end}.v8aj output{width:118px;text-align:left;font:400 17px Alegreya Sans,sans-serif;color:var(--osso)}
   input.v8g{-webkit-appearance:none;appearance:none;width:168px!important;height:26px;background:linear-gradient(90deg,#b7a27a var(--p,50%),rgba(120,104,78,.34) var(--p,50%)) center/100% 2px no-repeat;outline:none;cursor:pointer;margin:0}input.v8g::-webkit-slider-thumb{-webkit-appearance:none;width:13px;height:22px;background:linear-gradient(#e6d9b8,#8f7a55);clip-path:polygon(0 0,100% 0,100% 66%,50% 100%,0 66%)}input.v8g:focus::-webkit-slider-thumb{background:linear-gradient(#f7c78b,#c4512f)}
   body .v8k{border-radius:0!important;background:rgba(12,9,8,.8)!important;border:1px solid var(--ferro)!important;border-bottom-width:2px!important;font-size:16px!important}body .v8k:hover,body .v8k:focus{border-color:var(--bronze)!important}body .v8k:focus{box-shadow:0 0 0 1px #e0935a,0 0 14px rgba(196,81,47,.5)}
   #v8cl::-webkit-scrollbar,.menuPanel::-webkit-scrollbar{width:5px}#v8cl::-webkit-scrollbar-thumb,.menuPanel::-webkit-scrollbar-thumb{background:var(--ferro)}`;document.head.appendChild(css);

  /* ================= LUGARES: desenho de cada um; as estradas acrescentam os seus ================= */
  const TIPO={fogueira:'fogo',poco:'agua',capela:'igreja',igreja:'igreja',cripta:'cruz',catedral:'torre',mina:'pico',plantacao:'casa',lago:'agua',celeiro:'casa',ferreiro:'bigorna',bosque:'arvore',campos:'casa',castelo:'torre',floresta:'arvore',montanha:'pico',vale:'agua',covil:'pico',circulo:'pedras',taverna:'taverna',mercado:'balanca',cemiterio:'cruz',cabana:'casa',vila:null};V8.lugarTipo=TIPO;
  const lug=[...COMPASS_POIS.map(([id,,x,z])=>({id,x,z})),...PLACES.filter(p=>!COMPASS_POIS.some(c=>c[0]===p.id))];V8.lugaresBussola=lug;

  /* ================= AJUSTES: valem na hora ================= */
  const aplica=()=>{const r=document.documentElement.style,b=document.body.classList;r.setProperty('--v8esc',settings.uiScale||1);r.setProperty('--v8op',settings.hudOpacity??1);b.toggle('v8con',!!settings.contrast);b.toggle('v8cal',!!settings.reduceMotion);const G=document.getElementById('grainFx');if(G)G.style.display=settings.reduceMotion?'none':'';if(ambMaster)ambMaster.gain.value=settings.volume;};V8.aplicaHud=aplica;aplica();
  let pag=false;
  /* aberta a página, o relógio do jogo pode parar: o HUD some mesmo assim */
  setInterval(()=>{if(!started)return;const p=!!V8.tela()||narration.active||player.dead;if(p!==pag){pag=p;document.body.classList.toggle('v8pag',p);}},120);

  const QL=['auto','m1','baixa','media','alta'],QN=['automática','para o M1','baixa','média','alta'],MD=['imersivo','padrao','expandido'],MN=['Imersivo','Padrão','Expandido'];
  const AJ=[['h','Imagem'],
    ['Qualidade','automática ajusta sozinha para o M1 não esquentar',()=>QL.indexOf(settings.quality),v=>{settings.quality=QL[v];applyQuality();},0,4,1,v=>QN[v]],
    ['Campo de visão','mais largo mostra mais e aproxima menos',()=>V8.cmd.fov,v=>{V8.cmd.fov=v;},50,80,1,v=>v+' graus'],
    ['Câmera','a tecla '+(V8.tecla?V8.tecla('pessoa'):'F')+' também troca durante o jogo',()=>V8.fpOn?0:V8.cmd.vista==='ave'?2:1,v=>V8.poeVista([1,3,'ave'][v]),0,2,1,v=>['Primeira pessoa','Terceira pessoa','Vista de cima'][v]],
    ['h','Som'],
    ['Volume','tudo o que se ouve no vale',()=>settings.volume,v=>{settings.volume=v;},0,1,.05,v=>v?Math.round(v*100)+' em 100':'mudo'],
    ['Música','baixa ou muda, sem mexer no vento nem no golpe',()=>settings.musica??.8,v=>{settings.musica=v;},0,1,.05,v=>v?Math.round(v*100)+' em 100':'muda'],
    ['Som por escrito','uivos, passos e direção viram palavra',()=>settings.soundCaptions!==false?1:0,v=>{settings.soundCaptions=!!v;},0,1,1],
    ['h','Interface'],
    ['Quanto aparece','imersivo só mostra o que pede socorro',()=>Math.max(0,MD.indexOf(settings.hudMode)),v=>{settings.hudMode=MD[v];},0,2,1,v=>MN[v]],
    ['Tamanho','letras e desenhos durante o jogo',()=>settings.uiScale||1,v=>{settings.uiScale=v;},.8,1.5,.05,v=>Math.round(v*100)+' em 100'],
    ['Força','mais baixa deixa o mundo na frente',()=>settings.hudOpacity??1,v=>{settings.hudOpacity=v;},.3,1,.05,v=>Math.round(v*100)+' em 100'],
    ['Números de dano','o valor do golpe sobe do corpo',()=>settings.dmgNum?1:0,v=>{settings.dmgNum=!!v;},0,1,1],
    ['h','Conforto'],
    ['Contraste alto','fundo preto atrás das letras',()=>settings.contrast?1:0,v=>{settings.contrast=!!v;},0,1,1],
    ['Reduzir movimento','menos tremor, sem ondas nem pulsos',()=>settings.reduceMotion?1:0,v=>{settings.reduceMotion=!!v;},0,1,1]];
  function ajustes(onde){onde.innerHTML='';for(const a of AJ){if(a[0]==='h'){const h=document.createElement('h3');h.textContent=a[1];onde.appendChild(h);continue;}const[n,s,le,por,mi,ma,st,txt]=a,r=document.createElement('label'),f=txt||(v=>v?'sim':'não');r.className='v8r s v8f';r.innerHTML='<span>'+n+'<small>'+s+'</small></span><span class="v8aj"><input class="v8g" type="range" min="'+mi+'" max="'+ma+'" step="'+st+'"><output></output></span>';const i=r.querySelector('input'),o=r.querySelector('output'),pin=()=>{const v=+i.value;o.textContent=f(v);i.setAttribute('aria-valuetext',f(v));i.style.setProperty('--p',(v-mi)/(ma-mi)*100+'%');};i.setAttribute('aria-label',n);i.value=le();pin();i.oninput=()=>{por(+i.value);pin();persistSettings();V8.cmdGrava&&V8.cmdGrava();aplica();};if(mi===0&&ma===1&&st===1){/* sim ou não: a linha inteira troca */i.classList.add('sn');const vira=()=>{i.value=+i.value?0:1;i.dispatchEvent(new Event('input',{bubbles:true}));i.focus({preventScroll:true});};r.addEventListener('click',e=>{e.preventDefault();vira();});i.addEventListener('keydown',e=>{if(e.code==='Enter'||e.code==='Space'){e.preventDefault();e.stopPropagation();vira();}});}onde.appendChild(r);}}
  V8.ajustes=ajustes;V8.AJ=AJ;

  /* ================= MENU PRINCIPAL ================= */
  const $=id=>document.getElementById(id),tit=$('title'),nav=$('menuNav');
  {const sp=document.createElement('div');sp.className='menuPanel';sp.id='savePanel';sp.innerHTML='<h3>Seu save</h3><p>O jogo guarda sozinho neste Mac. Leve uma cópia para outro lugar, ou traga uma.</p>';nav.after(sp);sp.appendChild($('saveTools'));const v=document.createElement('button');v.className='menuBtn panelBack';v.textContent='Voltar';v.onclick=()=>showPanel(null);sp.appendChild(v);menuPanels.save='savePanel';
    const b=document.createElement('button');b.className='menuBtn';b.id='saveBtn';b.textContent='Guardar ou trazer um save';b.onclick=()=>showPanel('savePanel');nav.insertBefore(b,$('creditsBtn'));$('creditsBtn').textContent='Quem fez';$('howBtn').textContent='Como jogar';nav.insertBefore($('cfgBtn'),$('howBtn'));
    const cp=$('cfgPanel');cp.innerHTML='<h3>Configurações</h3><div id="v8cl" class="tl"></div>';const v2=v.cloneNode(true);v2.onclick=()=>showPanel(null);cp.appendChild(v2);cp.querySelector('#v8cl').removeAttribute('id');
    const cr=$('creditsPanel').querySelector('h3');if(cr)cr.textContent='Quem fez';const s=tit.querySelector('.sub');tit.insertBefore(tit.querySelector('.rule'),s);
    tit.querySelectorAll('.menuBtn,.saveBtn').forEach(b=>b.classList.add('v8f'));const pe=document.createElement('div');pe.id='v8pe';pe.innerHTML='<span><span class="v8t">↑</span> <span class="v8t">↓</span>&ensp;escolher</span><span><span class="v8t">Enter</span>&ensp;confirmar</span><span class="es" hidden><span class="v8t">Esc</span>&ensp;voltar</span>';tit.appendChild(pe);
    const _sp=showPanel;showPanel=function(id){_sp(id);tit.classList.toggle('pn',!!id);pe.querySelector('.es').hidden=!id;$('saveTools').style.display='';if(id==='cfgPanel'){ajustes(cp.querySelector('.tl'));setTimeout(()=>cp.querySelector('input').focus(),40);}if(!id)showSaveMsg('');};}
  /* a lista de ajustes do título usa o mesmo desenho da pausa */
  css.textContent+=`body #title .menuPanel .tl h3{font:400 19px Cinzel,serif!important;color:#b9a67f!important;margin:20px 0 6px!important}.tl .v8r.s{display:grid;grid-template-columns:1fr 310px;align-items:center;min-height:50px;border-top:1px solid rgba(143,122,85,.18);font-size:19px;gap:10px;padding-left:4px}.tl .v8r small{display:block}`;
  const quando=d=>{const w=d.world||{},h=w.dayHour??d.dayHour??12,f=h<5?'de madrugada':h<8?'ao amanhecer':h<12?'de manhã':h<17?'à tarde':h<19.5?'ao anoitecer':'à noite',z=d.player.zone;let l='';if(z!=='vila')l=ZONES[z].name;else{let m=1e9;for(const p of PLACES){const D=Math.hypot(p.x-d.player.x,p.z-d.player.z);if(D<m){m=D;l=p.name;}}if(m>34)l='a estrada, longe de tudo';{const H=V8.hrafnvik,q=H&&H.P.local(d.player.x,d.player.z);if(q&&q[0]>-168&&q[0]<272&&q[1]>-204&&q[1]<60)l='Hrafnvik';}if(V8.emNevoeiro&&V8.emNevoeiro(d.player.x,d.player.z))l='Vila do Nevoeiro';}l=l.charAt(0).toUpperCase()+l.slice(1);return'Dia '+(w.gameDay||1)+', '+f+'. '+l+'.';};V8.quandoSave=quando;
  const _rt=refreshTitleSaveUI;refreshTitleSaveUI=function(){_rt();const d=readSave(),c=$('continueBtn');if(d){let t='';try{t=quando(d);}catch(e){}c.innerHTML='Continuar<small>'+t+'</small>';}if(!newGameArmed)$('startBtn').textContent='Novo jogo';};refreshTitleSaveUI();
  const pri=()=>{if(!started&&!document.querySelector('.menuPanel.open')&&!V8.tela()){const b=nav.querySelector('.menuBtn:not([hidden])');if(b&&b.offsetParent)b.focus({preventScroll:true});}};setTimeout(pri,60);setTimeout(pri,900);
  tit.addEventListener('pointerover',e=>{const b=e.target.closest&&e.target.closest('.v8f');if(b&&e.pointerType==='mouse'&&b.focus&&b.tagName==='BUTTON')b.focus({preventScroll:true});});

  /* ================= PAUSA: diz a verdade sobre o que está guardado ================= */
  let guardado=0;const _sg=saveGame;saveGame=function(){const ok=_sg();if(ok)guardado=performance.now();return ok;};
  const desde=()=>{if(!guardado)return'';const s=(performance.now()-guardado)/1000;return s<8?'agora há pouco':s<90?'há '+Math.round(s)+' segundos':'há '+Math.round(s/60)+' minutos';};
  V8.desdeSave=desde;
  V8.montaPausa=(pa,{fecha,comandos,sons})=>{const pode=saveGame()!==false;pa.innerHTML='<div class="cx"><h2>O vale espera</h2><div class="v8fio" style="margin-top:16px"></div><div class="guarda" role="status"></div></div>';const c=pa.firstChild,gd=c.querySelector('.guarda');gd.textContent=pode?'Tudo guardado até este instante.':'Aqui o jogo não guarda. '+(guardado?'O último save foi '+desde()+'.':'Ainda não há nada guardado.');
    const op=(t,f)=>{const b=document.createElement('button');b.className='o v8f';b.textContent=t;b.onclick=f;c.appendChild(b);return b;};op('Continuar',fecha).focus();if(V8.pausaMais)V8.pausaMais(op);op('Configurações',sons);op('Comandos',comandos);let certo=false;const s=op('Voltar ao título',()=>{if(saveGame()!==false){location.reload();return;}if(certo){location.reload();return;}certo=true;s.textContent=guardado?'Sair e perder o que fez desde então':'Sair e perder este começo';gd.textContent=guardado?'O que você fez depois do último save, '+desde()+', se perde. Aperte de novo para sair.':'Nada disto foi guardado. O começo terá de ser refeito. Aperte de novo para sair.';});c.addEventListener('pointerover',e=>{const b=e.target.closest('.o');if(b)b.focus({preventScroll:true});});};
  V8.montaAjustes=(pa,volta)=>{pa.innerHTML='<div class="cx l"><h2>Configurações</h2><div class="v8fio"></div><div id="v8cl"></div><button class="o v8f" id="v8volta">Voltar</button></div>';ajustes(pa.querySelector('#v8cl'));pa.querySelector('#v8volta').onclick=volta;pa.querySelector('input').focus();};
}
