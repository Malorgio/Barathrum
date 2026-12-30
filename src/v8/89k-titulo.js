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
  /* a árvore: uma coluna no eixo do nome, na metade de baixo. Sem caixa: atrás dela a água só escurece um pouco */
  #tt .marca{display:none}/* o emblema saiu do título (Felipe, 28/12); a imagem ainda serve ao emblema da passagem */
  #tt .menu{position:absolute;left:0;right:0;top:51vh;bottom:3vh;display:flex;flex-direction:column;align-items:center;gap:.5vh;opacity:0;visibility:hidden;transition:opacity 1s,visibility 0s 1s}
  #tt::before{content:'';position:absolute;inset:38vh 0 0;opacity:0;transition:opacity .8s;background:radial-gradient(ellipse 26vw 29vh at 50% 55%,rgba(5,8,12,.46),rgba(5,8,12,.24) 50%,transparent)}#tt:is([data-t=titulo],[data-t=opcoes])::before{opacity:1}body.v8parte #tt::before{opacity:0}
  #tt:is([data-t=titulo],[data-t=opcoes]) .menu{opacity:1;visibility:visible;transition:opacity 1s}#tt.ja .menu{transition-duration:.45s!important}body.v8parte #tt :is(.menu,.marca){opacity:0!important;pointer-events:none;transition:opacity .35s!important}
  #tt .i{position:relative;isolation:isolate;display:block;width:100%;border:0;background:none;color:#cbc2b0;text-align:left;font:400 2.75vh/1 Alegreya,serif;padding:1.35vh 0;cursor:pointer;outline:0;text-shadow:0 .1vh .3vh #000,0 0 .9vh rgba(0,0,0,.85),0 0 2vh rgba(0,0,0,.6);transition:color .18s}
  #tt .i::before{content:'';position:absolute;inset:0 -3vw 0 -5vw;pointer-events:none;background:linear-gradient(90deg,transparent,var(--luz) 24%,rgba(236,205,150,.09) 62%,transparent);opacity:0;transition:opacity .22s;z-index:-1}
  #tt .i::after{content:'';position:absolute;left:-5vw;right:-3vw;bottom:0;height:1px;background:linear-gradient(90deg,transparent,var(--fio) 26%,transparent 88%);opacity:0;transition:opacity .22s}
  #tt .menu .i{width:auto;text-align:center;white-space:nowrap;font-size:3.3vh;padding:1.05vh 2vw;color:#d6cdbc;text-shadow:0 .1vh .5vh #000,0 0 1.6vh rgba(0,0,0,.8)}#tt .menu .i::before,#tt .menu .i::after{left:-3vw;right:-3vw}
  #tt .menu .i::before{background:radial-gradient(ellipse 50% 60% at 50% 55%,rgba(236,205,150,.24),transparent)}#tt .menu .i::after{background:linear-gradient(90deg,transparent,rgba(226,208,172,.45) 50%,transparent)}#tt .menu .i small{display:block;margin:.8vh 0 0;font-size:2vh;color:#c9beaa}
  #tt .menu::-webkit-scrollbar{display:none}
  /* ---- Carregar: os saves. Sem caixa: retrato, nome e lugar à esquerda; nível, tempo e data à direita; o corpo inteiro ao lado ---- */
  #tt[data-t=carregar] .saves{opacity:1;visibility:visible;transition:opacity .45s}
  #tt .saves h1.h{width:min(56vw,112vh)}#tt .saves .ls{position:relative;flex:0 1 auto;min-height:0;width:calc(min(56vw,112vh) + 8vw);margin-left:-5vw;padding:1.6vh 3vw 1.6vh 5vw!important;overflow:auto;scrollbar-width:none;border:0!important;-webkit-mask:linear-gradient(transparent,#000 1.6vh,#000 calc(100% - 1.6vh),transparent);mask:linear-gradient(transparent,#000 1.6vh,#000 calc(100% - 1.6vh),transparent)}#tt .saves .ls::-webkit-scrollbar{display:none}
  #tt .sv{display:grid;grid-template-columns:10vh 1fr auto;column-gap:2.4vh;align-items:center;padding:.4vh 0;height:10.8vh;flex:none;box-sizing:border-box}
  #tt .sv canvas,#tt .sv .vz{width:10vh;height:10vh;display:block;-webkit-mask:radial-gradient(ellipse 52% 56% at 50% 46%,#000 62%,transparent);mask:radial-gradient(ellipse 52% 56% at 50% 46%,#000 62%,transparent);opacity:.82;transition:opacity .2s}#tt .sv.f canvas{opacity:1}
  #tt .sv b{display:block;font:400 3.1vh/1.15 Alegreya,serif}#tt .sv.i small,#tt .sv.i .dd{margin:.7vh 0 0;display:block;font:italic 400 2vh/1.2 Alegreya,serif;color:#b7ab95;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#tt .sv .nn{text-align:right}#tt .sv .nn b{font-size:2.3vh;color:#d9ceb8}#tt .sv .dd{font-style:normal;font-size:1.85vh}
  #tt .sv.f :is(small,.dd){color:#d8ccb4}#tt .saves .so{font-size:2.35vh;padding:1.3vh 0}#tt .saves{top:8vh;bottom:6vh}
  #tt .cp{position:absolute;right:-2vw;top:-9vh;bottom:-6vh;width:38vw;pointer-events:none}#tt .cp canvas{position:absolute;left:50%;top:0;height:100%;transform:translateX(-50%);-webkit-mask:linear-gradient(#000 62%,rgba(0,0,0,.5) 78%,transparent 92%);mask:linear-gradient(#000 62%,rgba(0,0,0,.5) 78%,transparent 92%);animation:svE .35s both}@keyframes svE{from{opacity:0}}
  #tt .saves .av{min-height:2.7vh;margin-top:1.6vh;font:italic 400 2.1vh/1.3 Alegreya,serif;color:#e0c08c}
  #tt .saves .ac{display:flex;gap:2.6vw;margin-top:.6vh;min-height:5vh}#tt .saves .ac .i{width:auto;font-size:2.35vh;padding:1.2vh 0;white-space:nowrap}#tt .saves .ac .i::before,#tt .saves .ac .i::after{left:-1.3vw;right:-1.3vw}#tt .saves .pe{margin-top:auto}
  #tt .rod{display:flex;gap:2.4vw;margin-top:auto}#tt .menu .rod .i{font-size:2.05vh;padding:.8vh .6vw;color:#b7ab95}#tt .menu .rod .i.f{color:#fff6e2}#tt .menu .rod .i::before,#tt .menu .rod .i::after{left:0;right:0}#tt .diz{min-height:2.6vh;font:italic 400 1.95vh/1.3 Alegreya,serif;color:#d9b98a;text-align:center;max-width:70vw}
  @media (max-height:500px){#tt .menu .i{font-size:max(3.3vh,14px)}#tt .menu .i small{font-size:max(2vh,10px)}}
  #tt .i.f{color:#fff6e2}#tt .i.f::before,#tt .i.f::after{opacity:1}
  #tt .i small{font:italic 400 1.95vh/1 Alegreya,serif;color:#b7ab95;margin-left:1.4vh;white-space:nowrap}
  #tt .tela{position:absolute;left:7vw;right:7vw;top:11vh;bottom:8vh;opacity:0;visibility:hidden;transition:opacity .45s,visibility 0s .45s;display:flex;flex-direction:column}
  #tt[data-pg] .config,#tt[data-t=creditos] .creditos{opacity:1;visibility:visible;transition:opacity .45s}
  #tt h1.h{font:400 4.6vh/1 Cinzel,serif;color:#e6ddcb;margin:0 0 1.6vh}#tt h1.h+*{border-top:1px solid transparent;border-image:linear-gradient(90deg,var(--fio),transparent 78%) 1;padding-top:2.4vh}
  #tt .pe{margin-top:auto;padding-top:1.6vh;font-size:1.9vh;color:#aaa08e}#tt .pe b{font-weight:400;color:#e6ddcb}#tt .pe i{color:#d9b98a;margin-left:2vw}
  #tt .config .cols{display:none}#tt[data-t=controles] .config .cols{display:block;margin-top:3vh;columns:4;column-gap:2.6vw}#tt .config .li{font-size:1.8vh;gap:.8vw;padding:.5vh 0}#tt .config .li em{font-size:1.6vh}#tt .config .ul{margin-bottom:2vh}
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
  #pas canvas{position:absolute;right:3.6vw;bottom:3.4vh;height:27vh;width:auto}
  #pas .lz{position:absolute;right:-6vw;bottom:-14vh;width:44vw;height:58vh;background:radial-gradient(ellipse at 54% 62%,rgba(255,150,70,.20),transparent 62%);mix-blend-mode:screen}
  body.v8cal #pas .foto{animation:none!important}
  `;document.head.appendChild(css);

  /* ================= A TELA ================= */
  const TT=document.createElement('div');TT.id='tt';TT.innerHTML='<img class="marca" alt=""><nav class="menu" aria-label="Menu principal"></nav>'+
    '<section class="tela config"><h1 class="h"></h1><div class="op"></div><div class="cols"></div><div class="pe"><b>↑ ↓</b> escolhe &nbsp; <b>← →</b> muda &nbsp; <b>Esc</b> volta<i role="status"></i></div></section>'+
    '<section class="tela saves"><h1 class="h">Carregar</h1><div class="ls"></div><div class="av" role="status"></div><div class="ac"></div><div class="cp"></div><div class="pe"><b>↑ ↓</b> escolhe o save &nbsp; <b>← →</b> escolhe o que fazer &nbsp; <b>Enter</b> confirma &nbsp; <b>Esc</b> volta</div><input type="file" accept=".json,.txt,application/json" hidden></section>'+
    '<section class="tela creditos"><h1 class="h">Quem fez</h1><div class="rolo"><div class="cr"></div></div><div class="pe"><b>Esc</b> volta</div></section>';
  document.body.appendChild(TT);const q=s=>TT.querySelector(s),velho=$('title'),est=q('.config .pe i');
  let tela='',itens=[],indo=false;const ultimo={};{const m=window.__INTRO&&window.__INTRO.marca;if(m){q('.marca').src='data:image/png;base64,'+m;delete window.__INTRO.marca;}}
const naTela=()=>!indo&&document.body.classList.contains('v8tit')&&!document.body.classList.contains('v8cria');
  const foca=(i,rola=true)=>{if(!itens.length)return;i=(i+itens.length)%itens.length;itens.forEach((e,j)=>e.classList.toggle('f',j===i));itens[i].focus({preventScroll:true});if(rola)itens[i].scrollIntoView({block:'nearest'});ultimo[tela]=i;if(tela==='titulo'){if(newGameArmed&&itens[i].dataset.k!=='novo'){newGameArmed=false;refreshTitleSaveUI();}}};
  /* foco mudado por quem joga, e não pela tela: soa */const move=(i,rola)=>{const a=qual();foca(i,rola);if(qual()!==a){INTRO.ui.foco();if(tela==='carregar'){ac=0;conf=null;acoes();}}};
  let mx=null,my=0,moveu=false;addEventListener('pointermove',e=>{moveu=mx!==null&&(e.screenX!==mx||e.screenY!==my);mx=e.screenX;my=e.screenY;},true);/* menu que nasce sob o mouse parado não rouba o foco */
  const qual=()=>itens.findIndex(e=>e.classList.contains('f'));
  const botao=(pai,html,f,k='')=>{const e=document.createElement('button');e.className='i';e.dataset.k=k;e.tabIndex=-1;e.innerHTML=html;e.onpointermove=ev=>{if(ev.pointerType==='mouse'&&moveu&&!indo&&!e.classList.contains('f'))move(itens.indexOf(e),false);};e.onclick=ev=>{if(indo)return;foca(itens.indexOf(e),false);f(e,ev);};pai.append(e);return e;};

  const semSave=()=>{newGameArmed=false;refreshTitleSaveUI();};
  function menu(){/* desistiu no meio da criação: a vida mais recente volta a ser a de agora */if(!started&&!indo&&!readSave()){const V=V8.personagens.todas();if(V.length)V8.personagens.troca(V[0].id);}const m=q('.menu'),d=readSave(),D=d&&V8.personagens.diz(d),V=V8.personagens.todas();let i=qual();m.innerHTML='';itens=[];
    if(d)itens.push(botao(m,'Continuar<small></small>',()=>V8.parte(()=>$('continueBtn').click()),'cont')),itens[0].lastChild.textContent=D.nome+', '+D.onde;
    itens.push(botao(m,newGameArmed?'Começar outra vida?<small></small>':'Novo Jogo',()=>{INTRO.ui.confirma();if(newGameArmed&&!V8.personagens.guarda()){itens[qual()].innerHTML='Novo Jogo<small>Não há espaço para outra vida.</small>';return;}$('startBtn').click();if(!started&&!document.body.classList.contains('v8cria')){menu();foca(itens.findIndex(e=>e.dataset.k==='novo'));}},'novo'));
    if(newGameArmed)itens[itens.length-1].lastChild.textContent=D.nome+' continua em Carregar.';
    itens.push(botao(m,'Carregar',()=>abre('carregar'),'carregar'));
    itens.push(botao(m,'Opções',()=>abre('opcoes'),'opcoes'));
    /* aqui nada se perde ao sair: a partida já está guardada, ou não começou */
    if(/Electron/.test(navigator.userAgent))itens.push(botao(m,'Sair',()=>V8.parte(()=>window.close(),true),'sair'));return i;}
  /* ================= CARREGAR: O GESTOR DE SAVES (28/12) =================
     ↑↓ anda pelos saves, ←→ pelo que fazer com o escolhido. Com o mouse: um toque escolhe, dois continuam a partida.
     Apagar pergunta antes e pode ser desfeito até o jogo fechar. Os retratos são tirados um por vez, já com a tela aberta. */
  const FT=new Map();let ac=0,conf=null,fila=0;const ls=q('.ls'),av=q('.av'),acs=q('.ac'),cp=q('.cp'),arq=q('.saves input'),PG=V8.personagens;
  const cv_=(v)=>v.id+':'+v.at,daVez=()=>{const e=itens[qual()];return e&&e._v||null;},data=at=>{if(!at)return'';const D=new Date(at),h=new Date(),z=n=>String(n).padStart(2,'0'),o=new Date(h-864e5),hr=z(D.getHours())+':'+z(D.getMinutes());return(D.toDateString()===h.toDateString()?'hoje':D.toDateString()===o.toDateString()?'ontem':z(D.getDate())+'/'+z(D.getMonth()+1)+(D.getFullYear()!==h.getFullYear()?'/'+D.getFullYear():''))+', '+hr;};
  function carregar(foco){ls.innerHTML='';itens=[];conf=null;for(const v of PG.todas()){const D=PG.diz(v.d),e=botao(ls,'<span class="vz"></span><span><b></b><small></small></span><span class="nn"><b></b><span class="dd"></span></span>',()=>{},v.id);e.classList.add('sv');e._v=v;e._n=D.nome;
      const[n,l]=e.children[1].children,[nv,dd]=e.children[2].children;n.textContent=D.nome;l.textContent=D.lugar;nv.textContent='Nível '+D.nivel+(D.horas?', '+D.horas:'');dd.textContent=D.dia.replace(/^d/,'D')+', salvo '+data(v.at);
      e.onpointermove=null;e.onclick=ev=>{if(indo)return;if(ev.detail===0){faz();return;}const j=itens.indexOf(e);if(ev.detail>1&&j===qual()&&!conf){ac=0;faz();}else if(j!==qual()){ac=0;move(j,false);}};itens.push(e);}
    const u=PG.ultima;if(u){const e=botao(ls,'',()=>{const id=PG.desfaz();carregar(id);av.textContent=id?'O save voltou.':'Não há espaço para trazer o save de volta.';},'desfaz');e.classList.add('so');e.textContent='Desfazer: trazer '+PG.diz(u).nome+' de volta';itens.push(e);}
    const e=botao(ls,'Trazer um save de um arquivo',()=>arq.click(),'traz');e.classList.add('so');itens.push(e);
    let i=foco?itens.findIndex(x=>x.dataset.k===foco):0;foca(i<0?0:i);acoes();retratos();}
  const ACO=[['Continuar',v=>{if(!v.agora&&!PG.troca(v.id)){av.textContent='Este save não abriu. Nada foi trocado.';return;}V8.parte(()=>$('continueBtn').click());}],
    ['Duplicar',v=>{const id=PG.duplica(v.id);carregar(id||v.id);av.textContent=id?'Cópia guardada.':'Não há espaço para mais um save.';}],
    ['Copiar para um arquivo',v=>{const D=new Date(),z=n=>String(n).padStart(2,'0'),u=URL.createObjectURL(new Blob([JSON.stringify({jogo:'barathrum',versaoSave:1,exportadoEm:D.toISOString(),save:v.d},null,2)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='barathrum-save-'+D.getFullYear()+'-'+z(D.getMonth()+1)+'-'+z(D.getDate())+'-'+z(D.getHours())+z(D.getMinutes())+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);av.textContent='O save continua aqui. O arquivo é uma cópia.';}],
    ['Apagar',v=>{conf=v;ac=0;acoes();}]],
   CONF=[['Não apagar',()=>{conf=null;ac=3;acoes();}],['Apagar',v=>{const i=qual(),n=itens[i]._n,ok=PG.apaga(v.id);carregar();foca(Math.min(i,itens.length-1));ac=0;acoes();av.textContent=ok?n+' foi apagado.':'Não foi possível apagar. Nada mudou.';}]];
  const lac=()=>conf?CONF:ACO;
  function acoes(){const v=daVez();if(conf&&(!v||v.id!==conf.id))conf=null;acs.innerHTML='';av.textContent=conf?'Apagar '+itens[qual()]._n+', nível '+(v.d.player.level||1)+'? Os outros saves não mudam.':'';
    if(v)lac().forEach(([n],i)=>{const b=document.createElement('button');b.className='i'+(i===ac?' f':'');b.tabIndex=-1;b.textContent=n;b.onpointermove=ev=>{if(ev.pointerType==='mouse'&&moveu&&ac!==i){ac=i;pintaAc();INTRO.ui.foco();}};b.onclick=()=>{if(indo)return;ac=i;faz();};acs.append(b);});corpo();}
  const pintaAc=()=>[...acs.children].forEach((b,j)=>b.classList.toggle('f',j===ac)),mudaAc=d=>{if(!daVez())return;const n=lac().length;ac=(ac+d+n)%n;pintaAc();INTRO.ui.foco();};
  function faz(){const e=itens[qual()],v=daVez();if(!e)return;INTRO.ui.confirma();if(!v){e.click();return;}lac()[ac][1](v);if(tela==='carregar'&&!indo){const i=itens[qual()];if(i)i.focus({preventScroll:true});}}
  function corpo(){const v=daVez(),f=v&&FT.get(cv_(v)),c=f&&f[1];if(cp.firstChild===c)return;cp.innerHTML='';if(c)cp.append(c);}
  function retratos(){const eu=++fila;let mexeu=false;const poe=e=>{const f=FT.get(cv_(e._v));if(f&&e.firstChild!==f[0])e.firstChild.replaceWith(f[0]);};for(const e of itens)if(e._v)poe(e);corpo();
    const um=()=>{const fim=eu!==fila||tela!=='carregar'||indo||started,e=!fim&&itens.find(x=>x._v&&!FT.has(cv_(x._v)));if(!e){if(mexeu&&!started&&eu===fila)V8.fotoVidaFim();return;}mexeu=true;FT.set(cv_(e._v),V8.fotoVida(e._v.d,e._v.escudo));poe(e);corpo();setTimeout(um,30);};setTimeout(um,260);}
  arq.onchange=()=>{const f=arq.files&&arq.files[0];arq.value='';if(!f)return;if(f.size>4e6){av.textContent='O arquivo é grande demais para ser um save.';return;}f.text().then(t=>{let r;try{r=validateSaveData(JSON.parse(t));}catch(e){r={erro:1};}if(!r.save){av.textContent='Este arquivo não é um save do Barathrum. Nada mudou.';return;}const id=PG.recebe(r.save);carregar(id);av.textContent=id?'O save chegou. Os outros continuam aqui.':'Não há espaço para mais um save.';},()=>{av.textContent='Não foi possível ler o arquivo. Nada mudou.';});};
  /* árvore curta. A autoria fica no pé, pequena: a licença dos modelos pede o crédito à vista. Os saves se copiam em Carregar */
  const GRUPO={video:'Vídeo',audio:'Áudio',controles:'Controles',acesso:'Acessibilidade'},DE_={Qualidade:'video','Campo de visão':'video','Câmera':'video',Volume:'audio','Música':'audio'};
  function opcoes(){const m=q('.menu');m.innerHTML='';itens=[];for(const g in GRUPO)itens.push(botao(m,GRUPO[g],()=>abre(g),g));
const p=document.createElement('div');p.className='rod';m.append(p);itens.push(botao(p,'Quem fez',()=>abre('creditos')));}
  /* a névoa do lago fecha; a cena troca por trás dela e ela abre sobre a passagem, com o lugar ou a peça e a história */
  V8.parte=(f,fica)=>{if(indo)return;indo=true;document.body.classList.add('v8parte');INTRO.sai().then(()=>{f();if(fica)return;const cg=$('cg');if(cg)cg.classList.add('ja');const t0=performance.now(),ve=()=>{const c=$('cg');if(performance.now()-t0<9000&&!PS.classList.contains('on')&&c&&!c.classList.contains('some')){setTimeout(ve,60);return;}INTRO.chega();document.body.classList.remove('v8parte');indo=false;};setTimeout(ve,60);});};
  const _rt=refreshTitleSaveUI;refreshTitleSaveUI=function(){_rt();if(tela==='titulo'){const i=menu();if(naTela())foca(i<0?0:Math.min(i,itens.length-1));}};

  const NCMD=['Movimento','Combate','Mundo','Câmera','Telas'];
  function comandos(){const G={};for(const c of V8.cmdLista())(G[c[0]]=G[c[0]]||[]).push('<div class="li"><span>'+c[1]+(c[2]?'<em>'+c[2]+'</em>':'')+'</span><span>'+c[3]+(c[4]?' ou '+c[4]:'')+'</span></div>');
    q('.cols').innerHTML=Object.keys(G).sort((a,b)=>(NCMD.indexOf(a)+9)%99-(NCMD.indexOf(b)+9)%99).map(g=>'<div class="ul"><div class="gr">'+g+'</div>'+G[g].join('')+'</div>').join('');}

  /* as mesmas opções da pausa (V8.AJ, em 82-tela), repartidas em quatro */
  function config(g){const op=q('.op');op.innerHTML='';itens=[];est.textContent='';q('.config h1').textContent=GRUPO[g];q('.cols').innerHTML='';
    const sn=v=>v?'sim':'não',ord=V8.AJ.filter(a=>a[0]!=='h'&&(DE_[a[0]]||'acesso')===g);
    if(g==='controles'){ord.push(['Sensibilidade da câmera','',()=>settings.sens,v=>applySettings({sens:v}),.4,1.8,.05,v=>Math.round(v*100)+' em 100'],['Inverter o eixo vertical','',()=>settings.invertY?1:0,v=>applySettings({invertY:!!v}),0,1,1]);comandos();}
    for(const[n,,le,por,mi,ma,st,txt]of ord){const cont=(ma-mi)/st>5,f=txt||sn;const pinta=e=>{const v=+le();e.querySelector('.v').innerHTML=(cont?'<span class="tr"><i style="width:'+(v-mi)/(ma-mi)*100+'%"></i></span>':'')+'<u>'+f(v)+'</u>';};
      const poe=(e,v)=>{por(+Math.min(ma,Math.max(mi,v)).toFixed(4));persistSettings();V8.cmdGrava&&V8.cmdGrava();V8.aplicaHud();INTRO.volume(settings.volume);pinta(e);};
      const e=botao(op,'<span>'+n+'</span><span class="v"></span>',(e,ev)=>{const t=ev.target.closest&&ev.target.closest('.tr');if(t&&ev.clientX){const r=t.getBoundingClientRect();poe(e,mi+Math.round((ev.clientX-r.left)/r.width*(ma-mi)/st)*st);}else if(!cont)poe(e,le()>=ma?mi:+le()+st);});
      e._muda=d=>poe(e,cont?+le()+d*st*(st<.1&&ma-mi<=1?1:st===1?1:1):+le()+d*st>ma?mi:+le()+d*st<mi?ma:+le()+d*st);pinta(e);itens.push(e);}
    if(g==='acesso')itens.push(botao(op,'Rever as dicas do começo',()=>{onboarding.replay=true;onboarding.done=false;est.textContent='As dicas voltam na próxima vez que você entrar.';}));}

  {const AUSENTES=new Set(['Owl Hoot','Cypress tree','Egyptian papyrus column','Lamassu','Winged Lion statue','Ishtar Gate','Ziggurat','Roman Legionary Avatar, Second Life 3D scan','Pine Tree [Game-ready]','Menhirs','Men Marz Menhir','Menhir of Béisenerbierg']);const C=V8_TELAS.creditos.filter(c=>!AUSENTES.has(c[0])),s=(t,L)=>'<h2>'+t+'</h2>'+L.map(c=>'<span>'+c[0].replace(/</g,'&lt;')+'</span><span>'+c[1]+'</span><span>'+c[2]+'</span>').join('');
   q('.cr').innerHTML='<p>Roteiro, Criação e Direção por Felipe Malorgio.</p>'+s('Modelos',C.filter(c=>c[3]!=='Sons'))+s('Sons gravados',C.filter(c=>c[3]==='Sons'))+'<h2>Texturas</h2><p>Fotografias do Poly Haven e do ambientCG, em domínio público (CC0).</p><h2>Licenças</h2><p>CC BY 4.0: creativecommons.org/licenses/by/4.0. Os modelos foram reduzidos e adaptados para o jogo.<br>CC0 1.0: creativecommons.org/publicdomain/zero/1.0.</p>';}
  let cy=0,ct=0,roda=0;const rola=t=>{if(tela!=='creditos'){roda=0;return;}const dt=Math.min(.05,(t-ct)/1000);ct=t;const e=q('.cr'),H=e.parentNode.clientHeight;cy+=dt*innerHeight*.045;if(cy>e.offsetHeight-H*.3)cy=-H*.6;if(cy<-H*.6)cy=-H*.6;e.style.transform='translateY('+-cy+'px)';requestAnimationFrame(rola);};
  q('.rolo').addEventListener('wheel',e=>{cy+=e.deltaY;},{passive:true});

  const PAI={opcoes:'titulo',carregar:'titulo',creditos:'opcoes',video:'opcoes',audio:'opcoes',controles:'opcoes',acesso:'opcoes'},volta_=()=>{if(tela==='carregar'&&conf){conf=null;ac=3;acoes();return;}if(PAI[tela])abre(PAI[tela]);},coluna=()=>/^(titulo|opcoes)$/.test(tela);
  function abre(t){if(tela)PAI[tela]===t?INTRO.ui.volta():INTRO.ui.confirma();tela=TT.dataset.t=t;if(GRUPO[t])TT.dataset.pg=1;else delete TT.dataset.pg;document.body.classList.toggle('v8sub',!coluna());if(t!=='titulo')TT.classList.add('ja');q('.menu').scrollTop=0;
    if(t==='titulo'){menu();foca(ultimo.titulo||0);}else if(t==='opcoes'){opcoes();foca(ultimo.opcoes||0);}else if(t==='carregar'){ac=0;carregar();}else if(GRUPO[t]){config(t);foca(0);}else{itens=[];cy=0;if(!roda){roda=1;ct=performance.now();requestAnimationFrame(rola);}}}
  V8.telaTitulo={abre,get tela(){return tela;}};

  addEventListener('keydown',e=>{if(started||!naTela())return;const k=e.code;let fez=true;
    if(k==='Escape')volta_();
    else if(tela==='carregar'&&(k==='ArrowLeft'||k==='ArrowRight'))mudaAc(k==='ArrowRight'?1:-1);
    else if(tela==='carregar'&&(k==='Delete'||k==='Backspace')&&!e.repeat){if(daVez()&&!conf){ac=3;faz();}}
    else if(k==='ArrowDown'||k==='ArrowUp'){const d=k==='ArrowDown'?1:-1;if(tela==='creditos')cy+=d*innerHeight*.08;else move(qual()+d);}
    else if((k==='ArrowLeft'||k==='ArrowRight')&&coluna())move(qual()+(k==='ArrowRight'?1:-1));
    else if((k==='ArrowLeft'||k==='ArrowRight')&&GRUPO[tela]){const i=itens[qual()];if(i&&i._muda){i._muda(k==='ArrowRight'?1:-1);INTRO.ui.foco();}}
    else if((k==='Enter'||k==='NumpadEnter'||k==='Space')&&!e.repeat){const i=itens[qual()];if(i)i.click();}
    else if(!/^Arrow|^Tab$/.test(k))fez=false;
    if(fez){e.preventDefault();e.stopImmediatePropagation();}},true);
  /* controle: setas e A já chegam pelo foco; aqui, o que é próprio desta tela */
  V8.padTitulo=(s,volta)=>{if(!naTela())return false;if(volta){volta_();return true;}if(s[1]){if(tela==='creditos')cy+=s[1]*innerHeight*.08;else move(qual()+s[1]);}else if(s[0]&&tela==='carregar')mudaAc(s[0]);else if(s[0]&&coluna())move(qual()+s[0]);else{const i=itens[qual()];if(i&&i._muda){i._muda(s[0]);if(s[0])INTRO.ui.foco();}}return true;};

  /* ================= A CENA ATRÁS =================
     É o laço do lago (#cg, em src/telas/carga.html). O mundo não anda nem é desenhado
     enquanto o título está na tela: a vila do jogo ainda é a antiga, e assim ela não aparece aqui. */
  const cena=()=>!started&&!V8.foto&&__carga.fase==='pronto'&&!velho.classList.contains('hidden');
  const _us=updateSystems;updateSystems=function(dt){if(!cena())_us(dt);};const _rr=renderer.render;let volta=0;let atras=0;renderer.render=function(sc,c){if(c===camera&&cena())return;/* a tela de passagem é opaca: atrás dela só um quadro em oito é desenhado, e a montagem fica com o tempo */if(V8.tapado&&sc===scene&&c===camera&&!renderer.getRenderTarget()&&(atras=(atras+1)%8))return;_rr.call(renderer,sc,c);if(volta&&c===camera&&!--volta)__carga.apaga();};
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
  const _as=applySave;applySave=function(...a){devolve();const r=_as(...a);/* o save acorda dentro de uma cidade que ainda não foi montada: entra pela passagem */if(indo||(V8.obras||[]).some(o=>(o.zona||'vila')===player.zone&&!o.pronta()&&o.perto(player.pos.x,player.pos.z)))teleport(player.zone,player.pos.x,player.pos.z,player.yaw,true);return r;};const _bg=beginGame;beginGame=function(...a){devolve();const r=_bg(...a);/* vida nova também entra pela passagem: a névoa abre sobre ela, e ela sobre o mundo */if(!a[0]&&indo)teleport('vila',player.pos.x,player.pos.z,player.yaw,true);return r;};
  const troca=()=>{const ha=!velho.classList.contains('hidden')&&!started&&__carga.fase==='pronto',on=ha&&INTRO.menu;document.body.classList.toggle('v8tit',on);if(ha)__carga.fundo=true;/* o jogo pode estar pronto antes de a introdução chegar ao menu */if(on&&!tela)abre('titulo');if(!on){document.body.classList.remove('v8sub');}};
  new MutationObserver(troca).observe(velho,{attributes:true,attributeFilter:['class']});__carga.fim.push(troca);INTRO.avisa(troca);if(/[?&](cena|foto|auto)=/.test(location.search))__carga.direto=true;
  /* a criação fechou sem começar: o foco volta para o menu */
  {let era=false;new MutationObserver(()=>{const c=document.body.classList.contains('v8cria');if(era&&!c&&naTela())setTimeout(()=>{if(naTela()&&!indo&&!started){/* desistiu: a próxima vez pergunta de novo e passa pela criação inteira */creatorDone=false;semSave();menu();foca(itens.findIndex(e=>e.dataset.k==='novo'));}},30);era=c;}).observe(document.body,{attributes:true,attributeFilter:['class']});}

  /* ================= PASSAGEM ================= */
  const PS=document.createElement('div');PS.id='pas';PS.innerHTML='<div class="foto"></div><div class="som"></div><h1></h1><h2></h2><div class="lz"></div><canvas width="400" height="640"></canvas><p></p>';document.body.appendChild(PS);const pq=s=>PS.querySelector(s);
  const CID=[['Ferrugal','a da Forja','ferrugal',()=>V8.noroeste.F],['Aurelia','a das Dívidas','aurelia',()=>V8.nordeste.F],['Derradeira','a da Fronteira','derradeira',()=>V8.oeste.F],['Ukhumar','a da Água Contada','ukhumar',()=>V8.sudeste.F],['Salmoura','a do Sal','salmoura',()=>({x:-300,z:2230})],['Lagoa da Revelação','onde a água devolve','lagoa',()=>V8.lagoa2||{x:1e9,z:1e9}],['Vila do Nevoeiro','a do Cruzamento','nevoeiro',()=>({x:-3980,z:350})],['Hrafnvik','a dos Corvos','hrafnvik',()=>({x:1640,z:-3100})]];
  function destino(zone,x,z){const F=V8_TELAS.fotos;if(zone!=='vila'){const Z=ZONES[zone]||{};const c=/^(casa|taverna|cabana)/.test(zone)?'casa':zone;return[Z.name||'Barathrum',Z.sub||'',F[c]||F.cripta||F.aldermere];}
    let b=null,m=420;for(const[n,s,f,p]of CID){const o=p(),d=Math.hypot((o.x??o.X??o[0])-x,(o.z??o.Z??o[1])-z);if(d<m){m=d;b=[n,s,F[f]||F.estrada];}}
    if(b)return b;if(V8.ALDRIO?Math.hypot(x,z)<460&&V8.planta.sdMuro(x,z)>-30:Math.hypot(x,z)<170)return['Aldermere','a das Torres',F.aldermere];return['A província','longe de casa',F.estrada||F.aldermere];}
  V8.destino=destino;
  let pk=0,on=false,ult=-1;
  /* ---- o emblema no canto: entra incandescente e esfria conforme o lugar fica pronto (Felipe, 26/12) ----
     As cores do calor, a carepa e o clarão são as do logo da abertura (src/telas/logo.js: aco, ac, fb, loc, bri). Mudou lá, mude aqui.
     Roda num processo à parte: a página trava enquanto o mundo monta, e o ferro tem de seguir esfriando. */
  const FORJA=()=>{const FS=`#version 300 es
precision highp float;out vec4 o;uniform sampler2D F;uniform vec2 R;uniform float T,Q,A;
float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 q){return n(q)*.52+n(q*2.03+7.1)*.27+n(q*4.1+3.7)*.14+n(q*8.3+1.3)*.07;}
float re(vec2 u){return dot(textureLod(F,u,.6).rgb,vec3(0.,.25,.77));}float ma(vec2 u,float l){return textureLod(F,clamp(u,0.,1.),l).a;}
vec3 aco(float k){vec3 c=vec3(.10,.004,0.)*smoothstep(.16,.36,k);c=mix(c,vec3(.52,.030,.003),smoothstep(.30,.52,k));c=mix(c,vec3(1.25,.17,.012),smoothstep(.50,.74,k));c=mix(c,vec3(2.0,.44,.035),smoothstep(.72,.96,k));c=mix(c,vec3(3.2,1.30,.22),smoothstep(.96,1.22,k));c=mix(c,vec3(4.4,2.9,1.1),smoothstep(1.20,1.42,k));return c;}
vec3 ac(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 u=vec2(gl_FragCoord.x/R.x,1.-gl_FragCoord.y/R.y),p=vec2(u.x*R.x/R.y,u.y)*1.25;float m=smoothstep(.55,.92,ma(u,.8))*smoothstep(.2,.7,ma(u,0.));
 float vivo=.5+.5*sin(T*1.3+p.x*2.1+4.*n(vec2(p.x*.9,T*.2)));vec3 r=vec3(0.);
 if(m>.002){float l=re(u),e=.0022;vec2 gr=vec2(re(u+vec2(e*1.6,0.))-re(u-vec2(e*1.6,0.)),re(u+vec2(0.,e))-re(u-vec2(0.,e)));vec3 N=normalize(vec3(-gr*2.6,1.));
  /* as rachas e os sulcos guardam o calor; em cima e na borda esfria primeiro */
  float q=smoothstep(.16,.03,l)*smoothstep(.05,.0,abs(gr.x)+abs(gr.y))*.35;
  float man=fb(p*vec2(2.1,2.7)*1.6+vec2(0.,-T*.05)),loc=Q*1.28-.34*(1.-q)*(1.-Q*.75)-.40*(1.-u.y)*(1.-Q*.72)+(man-.5)*(.42+.26*Q)-.02;loc*=smoothstep(0.,.10,Q);loc+=(.05*vivo+.30*q)*smoothstep(.1,.6,Q);
  vec3 forja=vec3(1.,.96,.92)*(.80+.25*N.y);vec3 metal=pow(l,1.55)*forja*1.15;
  float cr=smoothstep(.50,.66,fb(p*vec2(9.,11.)+3.))*(1.-smoothstep(1.05,1.35,loc))*.72;float bri=.16+1.55*pow(l,1.35)+.50*q;vec3 em=aco(loc)*bri*(1.-cr);
  float borda=1.-smoothstep(.55,.98,ma(u,3.6));em*=1.-.45*borda;
  r=ac((metal*(1.-smoothstep(.45,1.05,loc)*.60)+em)*1.05);
  vec3 c=texture(F,u).rgb;vec3 frio=pow(c,vec3(.90))*vec3(1.03,1.,.95)*1.12;r=mix(r,frio,1.-smoothstep(.10,.55,loc));}
 float qh=smoothstep(.28,1.05,Q);vec3 ha=aco(.50+.30*Q)*(ma(u,4.6)*.20+ma(u,6.)*.22)*qh*(1.-m)*(.86+.14*vivo);ha.g*=1.25;vec2 b=min(u,1.-u);ha*=smoothstep(0.,.13,min(b.x*R.x/R.y,b.y));
 float so=ma(u+vec2(0.,-.012),3.2)*.55*(1.-m)*(1.-qh)*smoothstep(0.,.10,min(b.x*R.x/R.y,b.y));r=r*m+ha;float al=max(m,max(so,clamp(dot(ha,vec3(.62)),0.,.72)));o=vec4(max(r,0.)*A,al*A);}`;
    let gl,U,W,H,Q=1,alvo=1,ligado=0,t0=0,ant=0,A=0,ult=0;const S=Math;
    const gira=()=>{requestAnimationFrame(gira);const a=performance.now();if(!ligado||a-ult<30)return;ult=a;const dt=S.min(.1,(a-ant)/1000);ant=a;/* nunca reaquece */Q=S.max(alvo,Q-dt*S.min(.30,(Q-alvo)*2.2+.02));A=S.min(1,A+dt/.25);
      gl.viewport(0,0,W,H);gl.uniform2f(U.R,W,H);gl.uniform1f(U.T,(a-t0)/1000);gl.uniform1f(U.Q,Q);gl.uniform1f(U.A,A);gl.drawArrays(gl.TRIANGLES,0,3);};
    onmessage=e=>{const m=e.data;if(m.cv){try{W=m.cv.width;H=m.cv.height;gl=m.cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false});const pr=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,'#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));gl.attachShader(pr,o);}gl.linkProgram(pr);gl.useProgram(pr);
          gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
          const c=new OffscreenCanvas(W,H),g=c.getContext('2d'),hh=H*.76,w=hh*m.im.width/m.im.height;g.imageSmoothingQuality='high';g.drawImage(m.im,(W-w)/2,(H-hh)/2,w,hh);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);
          U={};for(const k of['R','T','Q','A'])U[k]=gl.getUniformLocation(pr,k);postMessage({ok:1});requestAnimationFrame(gira);}catch(x){postMessage({erro:String(x.message||x)});}return;}
      if(m.acende){Q=1;alvo=1;A=0;t0=ant=performance.now()-.05;ligado=1;return;}if(m.apaga){ligado=0;return;}if(m.q!==undefined)alvo=S.min(alvo,m.q);};};
  let forja=null;V8.emblema={viva:false,erro:null};
  const acende=async()=>{const src=q('.marca').src;if(forja||!src)return;const cv=pq('canvas');try{const im=new Image();im.src=src;await im.decode();const bm=await createImageBitmap(im),o=cv.transferControlToOffscreen();const u=URL.createObjectURL(new Blob(['('+FORJA+')()'],{type:'text/javascript'}));forja=new Worker(u);forja.onmessage=e=>{if(e.data.ok)V8.emblema.viva=true;else parado(e.data.erro);};forja.onerror=e=>parado(e.message);forja.postMessage({cv:o,im:bm},[o,bm]);if(on)forja.postMessage({acende:1});}catch(x){parado(x.message);}
    /* sem placa de vídeo: o emblema frio, parado */function parado(m){V8.emblema.erro=m;console.warn('emblema: '+m);const c=PS.querySelector('canvas');if(!c)return;const i=new Image();i.src=src;i.className='embl';i.style.cssText='position:absolute;right:6vw;bottom:6.6vh;height:20vh';c.replaceWith(i);}};
  let frio=-1;const quadros=()=>{frio=-1;if(forja)forja.postMessage({acende:1});else acende();};
  function chama(){/* pk vai de .12 a 1 enquanto o lugar se monta */const v=Math.pow(Math.max(0,Math.min(1,1-(pk-.12)/.80)),.7);if(Math.abs(v-frio)<.004)return;frio=v;if(forja)forja.postMessage({q:v});pq('.lz').style.opacity=v.toFixed(2);}
  __carga.fim.push(()=>setTimeout(acende,1500));
  /* o chão fino do lugar está pronto? cada estrada monta o seu em fila */
  const FILAS=()=>[V8.celulas,V8.celulasNO,V8.celulasNE,V8.celulasW,V8.celulasU];const falta=()=>FILAS().reduce((s,e)=>s+(e?(e.fila||0)+(e.pend?1:0):0),0);
  V8.faltaChao=falta;V8.viajando=()=>on||transitioning;const _tp=teleport;teleport=function(zone,x,z,yaw=Math.PI,quiet=false){if(transitioning||on)return;const era=!!V8.pausa,t0=performance.now();on=true;quadros();const ob=(V8.obras||[]).filter(o=>(o.zona||'vila')===zone&&!o.pronta()&&o.perto(x,z));
    const[n,s,f]=destino(zone,x,z),D=V8_TELAS.dicas;let d;do d=Math.random()*D.length|0;while(d===ult);ult=d;pq('.foto').style.backgroundImage=f?'url('+f+')':'none';pq('h1').textContent=n;pq('h2').textContent=s;pq('p').textContent=D[d];if(V8.lePassagem)V8.lePassagem(zone==='vila'&&!(V8.porta&&V8.porta.curta)/* porta de casa não para para leitura */?n:'');pk=.12;chama(0);PS.classList.add('on');
    let pos=0,maior=1,ant=t0,meio=0,limpos=0,perto=0,assenta=0;V8.tapado=0;const passo=()=>{const a=performance.now(),dt=Math.min(.05,(a-ant)/1000);ant=a;if(transitioning)pos=0;else if(!pos)pos=a;
      let alvo=.35;if(pos){if(!meio&&!era){meio=1;V8.pausa=true;V8.montaChao=1;}for(const o of ob)o.monta();const nob=ob.filter(o=>!o.pronta()).length;/* o horizonte também se monta aqui dentro, e não na cara de quem chega */let lg=0;if(zone==='vila'&&Math.hypot(x,z)>700&&V8.andaLonge&&!(V8.porta&&V8.porta.curta)/* pela porta o horizonte é o mesmo */&&a-t0<15000){V8.andaLonge(x,z,24);lg=V8.faltaLonge();}const cu=V8.porta&&V8.porta.curta&&!nob,r=cu?0:falta()+nob*6+lg;/* pela porta o chão já é o de antes */maior=Math.max(maior,r);const u=(a-pos)/900;alvo=Math.min(u,1-r/maior*.8);if(a-t0>1900&&(r===0&&u>1||a-t0>(nob?120000:lg?16000:9000))&&!(V8.lendo&&V8.lendo())){/* com o mundo parado, a câmera e a escolha do que aparece ficavam no lugar de onde se saiu, e o lugar novo surgia inteiro no primeiro quadro solto. Doze quadros soltos aqui dentro, já com a câmera atrás de quem chega */
      if(meio&&assenta<12){if(!assenta){V8.regLuzes&&V8.regLuzes();const y=camYaw;V8.pausa=false;camera.position.set(player.pos.x-Math.sin(y)*5,player.pos.y+3,player.pos.z-Math.cos(y)*5);}V8.tapado=0;if(++assenta===12)V8.pausa=true;chama(dt);requestAnimationFrame(passo);return;}
      /* o que está à volta sobe e compila aqui dentro */if(!perto&&V8.aquecePerto&&!(V8.porta&&V8.porta.curta)){perto=1;V8.aquecePerto(x,z).catch(e=>console.warn('perto',e)).then(()=>{perto=2;});}if(perto===1&&V8.montaChao){pk+=(1-pk)*Math.min(1,dt*2);chama(dt);requestAnimationFrame(passo);return;}/* antes de abrir, seis quadros inteiros já com tudo no lugar */V8.tapado=0;if(limpos++<6||V8.placaPronta&&!V8.placaPronta(V8.porta&&V8.porta.curta?2500:6000)){chama(dt);requestAnimationFrame(passo);return;}pk=1;chama(dt);on=false;if(forja)setTimeout(()=>{if(!on)forja.postMessage({apaga:1});},900);V8.montaChao=0;if(meio)V8.pausa=false;PS.classList.remove('on');return;}}
      pk+=(Math.max(.12,Math.min(1,.12+.88*alvo))-pk)*Math.min(1,dt*4);chama(dt);if(meio&&!limpos&&a-pos>600)V8.tapado=1;requestAnimationFrame(passo);};requestAnimationFrame(passo);
    _tp(zone,x,z,yaw,true);V8.fila&&V8.fila.esquece();};
}
