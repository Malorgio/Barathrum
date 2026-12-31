/* ---------- FILA DE MENSAGENS (telas, fase 3) ----------
   Um texto de cada vez. Fala > aviso > nome do lugar > dica > objetivo: quem tem menos pressa espera.
   O convite de interação (#prompt) não entra na fila: é a mão no objeto, e nenhum aviso o apaga mais. */
{
  const css=document.createElement('style');css.textContent=`
  #fila{position:fixed;left:0;right:0;bottom:16.5vh;z-index:7;text-align:center;pointer-events:none;opacity:0;transition:opacity .28s;font:400 calc(var(--v8esc,1)*2.15vh)/1.35 Alegreya,serif;color:#ece5d4;text-shadow:0 .15vh .5vh #000,0 0 1.8vh rgba(0,0,0,.9)}
  #fila.on{opacity:1}body.v8chefe #fila{bottom:19.5vh}
  /* no afogamento o centro baixo é da tecla; na luta de chefe a fala fica logo acima da barra, fora do meio */
  body[data-ab="0"] #fila{bottom:27vh}
  body.v8chefe #dialogue{bottom:18.6vh!important;padding:0 18%!important}body.v8chefe #prompt{bottom:30vh!important}body.v8eco #dialogue b{display:none!important}
  #lugar{position:fixed;left:0;right:0;top:19vh;z-index:6;text-align:center;pointer-events:none;opacity:0;transition:opacity .9s;text-shadow:0 .2vh 1.6vh rgba(0,0,0,.95),0 0 .4vh #000}
  #lugar.on{opacity:1}#lugar b{display:block;font:400 5vh/1.1 Cinzel,serif;letter-spacing:.06em;color:#ece4d1}
  #lugar i{display:block;margin:1vh auto 0;width:26vh;height:1px;background:linear-gradient(90deg,transparent,rgba(226,208,172,.55),transparent)}
  #lugar span{display:block;margin-top:.9vh;font:italic 400 2vh/1 Alegreya,serif;color:#cfc3aa}
  #loc,#areaTitle{display:none!important}
  body #tip{top:auto!important;bottom:14vh!important;transition:opacity .3s!important}body #tip{background:none!important}body #tip span{text-shadow:0 .15vh .5vh #000,0 0 1.8vh rgba(0,0,0,.9)}body #tip b{display:none!important}body #tip span{font:400 calc(var(--v8esc,1)*2.05vh)/1.35 Alegreya,serif!important}
  body #tipSkip{top:auto!important;bottom:10.6vh!important;font-size:1.45vh!important}
  body.v8msg #tip,body.v8msg #tipSkip{opacity:0!important}
  body.v8tela #fila,body.v8tela #lugar,body.v8pag #fila,body.v8pag #lugar,body.v8frase #fila,body.v8frase #lugar,body.dlg #lugar,body:not(.playing) #fila,body:not(.playing) #lugar,body[data-ab="0"] #lugar,body[data-ab="1"] #lugar{opacity:0!important;visibility:hidden}
  `;document.head.appendChild(css);
  const mk=(id,h)=>{const e=document.createElement('div');e.id=id;e.innerHTML=h;document.body.appendChild(e);return e;};
  const FE=mk('fila',''),LE=mk('lugar','<b></b><i></i><span></span>');FE.setAttribute('role','status');
  const CIDS=new Set(['Aldermere','Ferrugal','Aurelia','Derradeira','Ukhumar','Salmoura','Vila do Nevoeiro','Hrafnvik']);
  const Q=[];let at=null,t=0,lug=null,luT=0,luNo=false,esp=0;
  /* a conta do dado fica fora da tela: "1+6=7 vs CA 12" não é coisa que se veja num golpe */
  const semConta=x=>x.replace(/\s*[—·-]\s*\d+[+-]-?\d+=-?\d+ vs CA[^·]*(·.*)?$/,'').replace(/\s+\d+[+-]-?\d+=-?\d+.*$/,'').trim();
  const aviso=x=>{x=semConta(String(x));if(!x||/^\+\d+ Lume$/.test(x))return;/* as almas já contam sozinhas no canto */
    if(/^(Ele|.+) errou$|^Errou$|^Errou feio$|^O tiro errou$/.test(x))x+='.';
    if(at===x){t=Math.max(t,1.6);return;}if(Q.includes(x))return;Q.push(x);if(Q.length>3)Q.shift();};
  const lugar=(n,s)=>{if(!n||lug&&lug[0]===n)return;lug=[n,s||''];esp=0;/* só o último lugar interessa: dois teleportes seguidos não empilham nomes */if(luNo){luT=Math.min(luT,.15);}};
  const tick=dt=>{const fala=dlgTimer>0,cena=!!V8.cena;
    if(at){t-=dt;if(fala)t=Math.min(t,.3);if(t<=0||Q.length&&t<1.1){at=null;t=-.3;FE.classList.remove('on');}}
    else if(t<0)t=Math.min(0,t+dt);
    else if(Q.length&&!fala){at=Q.shift();FE.textContent=at;FE.classList.add('on');t=Math.min(4.2,1.7+at.length*.035);}
    if(luNo){luT-=dt;if(luT<=0){luNo=false;LE.classList.remove('on');luT=-.95;}}
    else if(luT<0)luT=Math.min(0,luT+dt);
    else if(lug&&!cena&&V8.destino&&(player.zone==='vila'||player.zone==='lumia')&&CIDS.has(lug[0])&&currentArea().name!==lug[0])lug=null;/* nome de cidade só vale dentro dela */
    else if(lug&&!cena){esp+=dt;if(!fala&&!at&&!Q.length){LE.querySelector('b').textContent=lug[0];LE.querySelector('span').textContent=lug[1];LE.classList.add('on');luNo=true;luT=4;if(!lug[1]&&V8.descoberta&&V8.descoberta.entra)V8.descoberta.entra(lug[0]);/* o som da terra nova (89zz3e) nasce com o nome; quem tem título embaixo é gente */lug=null;}else if(esp>14)lug=null;}
    document.body.classList.toggle('v8msg',fala||!!at||luNo);
    /* o chefe já tem o nome na barra: a fala dele não repete */{const b=fala&&document.querySelector('#dialogue b'),n=document.getElementById('bossName');document.body.classList.toggle('v8eco',!!(b&&n&&document.body.classList.contains('v8chefe')&&b.textContent.trim()===n.textContent.trim()));}};
  /* quem pergunta se há texto na tela: o objetivo, que é o último da fila */
  V8.fila={aviso,lugar,tick,/* quem viajou não quer ouvir o nome de onde estava */esquece(){lug=null;esp=0;if(luNo){luNo=false;luT=-.4;LE.classList.remove('on');}},limpa(){Q.length=0;if(at)t=0;},get livre(){return !at&&!Q.length&&!luNo&&!lug&&!(dlgTimer>0)&&!onboarding.active;},get estado(){return{at,q:[...Q],lugar:luNo?LE.querySelector('b').textContent:null};}};
  let u=performance.now();const anda=()=>{const n=performance.now();if(started&&!V8.pausa)tick(Math.min(.1,(n-u)/1000));u=n;requestAnimationFrame(anda);};requestAnimationFrame(anda);
}
