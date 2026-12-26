/* ---------- HUD: UMA SÓ, LIMPA ----------
   Como em Demon's Souls, cada informação num lugar só, nada por cima de nada:
   · topo esquerdo: vida, fôlego e (se acesa) a tocha; embaixo, os estados em pictograma
   · topo direito: almas (e cobres); embaixo, o objetivo, que acende quando muda e some
   · baixo esquerdo: a cruz de losangos de Demon's Souls (munição/tocha, escudo, arma, cinto),
     com o próximo item do cinto no losango pequeno e o nome embaixo
   O aviso de interação fica no centro baixo e a barra do chefe acima da borda.
   Fora de luta, com vida e fôlego cheios, as barras se recolhem. */
{
  const css=document.createElement('style');css.textContent=`
  /* o objetivo e a conta das almas são lidos destes dois; na tela, quem mostra é #hx */
  #souls,#quest{display:none!important}
  #hx{position:fixed;inset:0;z-index:7;pointer-events:none;color:#e9e1cf;font:400 15px/1.3 Alegreya,serif;text-shadow:0 1px 2px rgba(0,0,0,.9);opacity:0;transition:opacity .4s}
  body.playing #hx{opacity:var(--v8op,1)}body.v8pag #hx,body.dlg #hx{opacity:0}
  /* a passagem do título para o jogo é limpa: a HUD só entra quando a foto acabou de sair */body.v8entra :is(#hx,#prompt,#fila,#lugar){opacity:0!important}
  #hx .rec{transition:opacity .8s}#hx .rec.fora{opacity:0}
  body.v8con #hx{color:#fff}body.v8con #hx .sl,body.v8con #hx .prox{background:rgba(0,0,0,.92)}body.v8con #hx .b{background:#000;box-shadow:0 0 0 2px #000}body.v8con #hx :is(.nome .it,.alm b,.obj2 p,.est){background:rgba(0,0,0,.8);box-shadow:0 0 0 .5vh rgba(0,0,0,.8)}body.v8con #hx .sl kbd{color:#fff}
  /* vitais */
  #hx .vit{position:absolute;left:34px;top:30px}
  /* barras finas: cor chapada, 1 px de contorno escuro, nada de material */
  #hx .b{position:relative;height:5px;margin:0 0 5px;background:rgba(10,9,8,.55);box-shadow:0 0 0 1px rgba(0,0,0,.75)}
  #hx .b i,#hx .b u{position:absolute;left:0;top:0;bottom:0;width:100%;transform-origin:0 50%}
  #hx .b u{background:rgba(232,214,180,.55)}
  #hx .hp{height:6px}#hx .hp i{background:#9c2f26}
  #hx .st{height:4px}#hx .st i{background:#7d8f55}
  #hx .to{height:3px}#hx .to i{background:#c48a42}#hx .to.off{display:none}
  #hx .hp.bate{animation:hxBate .3s}@keyframes hxBate{0%{filter:brightness(2.2)}100%{filter:none}}
  #hx .hp.pouco i{animation:hxPulso 1.1s infinite}@keyframes hxPulso{50%{filter:brightness(1.6)}}
  #hx .st.vazio{animation:hxVazio .5s}@keyframes hxVazio{30%{box-shadow:0 0 0 1px #c8b070}}
  #hx .est{display:flex;gap:7px;margin-top:4px;height:22px;align-items:center}
  #hx .est span{display:flex;align-items:center;gap:5px;font-size:14px;color:#d9cfb7}
  #hx .est svg{width:17px;height:17px;fill:none;stroke:#e2d6b8;stroke-width:1.6;filter:drop-shadow(0 1px 1.5px #000)}
  #hx .est em{font-style:normal;max-width:0;overflow:hidden;white-space:nowrap;transition:max-width .6s}
  #hx .est span.novo em{max-width:120px}
  /* objetivo */
  #hx .obj2{position:absolute;right:34px;top:30px;max-width:300px;text-align:right;transition:opacity 1.2s}
  #hx .obj2 small{display:block;font:600 10.5px Cinzel,serif;letter-spacing:.22em;color:#c7ad78;margin-bottom:4px}
  #hx .obj2 p{margin:0;font-size:15px;line-height:1.35;color:#ece4d1}
  #hx .obj2.calmo{opacity:0}#hx .obj2.vazio{opacity:0}
  /* cruz das mãos */
  #hx .cruz{position:absolute;left:58px;bottom:70px;width:124px;height:124px;transform:rotate(45deg)}
  #hx .sl{position:absolute;width:56px;height:56px;background:rgba(8,7,6,.5);box-shadow:inset 0 0 0 1px rgba(226,212,178,.5),0 0 0 1px rgba(0,0,0,.5)}
  #hx .sl.c{left:0;top:0}#hx .sl.d{left:68px;top:0}#hx .sl.e{left:0;top:68px}#hx .sl.b{left:68px;top:68px}
  #hx .sl .in{position:absolute;inset:0;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center}
  #hx .sl img,#hx .sl svg{width:50px;height:50px;object-fit:contain;filter:drop-shadow(0 1px 2px rgba(0,0,0,.7))}
  #hx .sl svg{width:26px;height:26px;fill:none;stroke:#e2d6b8;stroke-width:1.5}
  #hx .sl em{position:absolute;left:60%;top:60%;font:600 13px Alegreya Sans,sans-serif;font-style:normal;color:#efe7d4;text-shadow:0 1px 2px #000,0 0 4px #000}
  #hx .sl kbd{position:absolute;font:600 10px Alegreya Sans,sans-serif;color:#d8ccae;text-shadow:0 1px 2px #000,0 0 3px #000}
  #hx .sl.c kbd{top:9%;left:50%;transform:translateX(-50%)}#hx .sl.e kbd{left:9%;top:50%;transform:translateY(-50%)}
  #hx .sl.d kbd{right:9%;top:50%;transform:translateY(-50%)}#hx .sl.b kbd{bottom:9%;left:50%;transform:translateX(-50%)}
  #hx .sl.b em{left:64%;top:26%}
  #hx .sl.vz img,#hx .sl.vz svg{opacity:.3}
  #hx .sl.aceso{box-shadow:inset 0 0 0 1px rgba(214,160,90,.8),0 0 0 1px rgba(0,0,0,.45)}
  #hx .prox{position:absolute;left:40px;bottom:44px;width:24px;height:24px;transform:rotate(45deg);background:rgba(8,7,6,.42);box-shadow:inset 0 0 0 1px rgba(226,212,178,.26)}
  #hx .prox .in{position:absolute;inset:0;transform:rotate(-45deg);display:flex;align-items:center;justify-content:center}
  #hx .prox img{width:24px;height:24px;object-fit:contain}
  #hx .nome{position:absolute;left:32px;width:176px;bottom:16px;white-space:nowrap;text-align:center}
  #hx .nome .it{font-size:15px;color:#e8e0cc}#hx .nome .it small{font-size:12px;color:#cfc3a6;margin-left:8px}
  #hx .nome .ar{display:none;position:absolute;left:0;right:0;bottom:100%;margin-bottom:180px;font-size:13.5px;color:#cdbf9f;transition:opacity 1.2s}#hx .nome .ar.calmo{opacity:0}
  /* cada barra tem o seu sinal ao lado */
  #hx .b{margin-left:calc(var(--u)*2.7)!important}#hx .b svg{position:absolute;right:calc(100% + var(--u)*.7);top:50%;width:calc(var(--u)*1.7);height:calc(var(--u)*1.7);transform:translateY(-50%);fill:none;stroke:#d9cba8;stroke-width:1.9;filter:drop-shadow(0 1px 1px #000)}#hx .b{margin-bottom:calc(var(--u)*1.25)!important}
  #hx .alm svg{width:1.05em;height:1.05em;margin-right:.42em;vertical-align:-.12em;fill:none;stroke:#d8c79c;stroke-width:1.5}#hx .alm svg .ch{fill:#e6c987;stroke:none}
  /* almas */
  #hx .alm{position:absolute;right:36px;bottom:36px;text-align:right;padding:6px 0 6px 70px;background:linear-gradient(90deg,transparent,rgba(4,3,3,.45))}
  #hx .alm b{display:block;font:400 22px/1 Cinzel,serif;letter-spacing:.04em;color:#ece4d1;text-shadow:0 1px 3px #000}
  #hx .alm small{display:block;font:400 12.5px Alegreya Sans,sans-serif;letter-spacing:.06em;color:#aea493;margin-top:4px}
  #hx .alm.ganha b{animation:hxGanha .9s}@keyframes hxGanha{0%{color:#fff3c8;text-shadow:0 0 14px #e8c878}100%{}}
  /* aviso, chefe, legendas: um lugar para cada */
  #prompt,body #prompt{bottom:24%!important}
  #bossBar,body #bossBar{left:50%!important;right:auto!important;transform:translateX(-50%)!important;bottom:118px!important;width:min(620px,48vw)!important;top:auto!important}
  #bossBar .bar{height:14px!important;padding:2px!important;box-sizing:border-box!important;background:linear-gradient(#0b0908,#120e0d) content-box,linear-gradient(#a7b2b7,#5c6b74 45%,#38434a) border-box!important;box-shadow:0 0 0 1px #060504,0 2px 5px rgba(0,0,0,.85),inset 0 1px 0 rgba(234,226,210,.35)!important;border:0!important}
  #bossBar #bossHp{background:linear-gradient(rgba(234,226,210,.28),transparent 50%),linear-gradient(#a8352c,#7a1d1f 50%,#43100f)!important}
  #bossName{font:500 16px Cinzel,serif!important;letter-spacing:.06em!important;text-transform:none!important;color:#ece4d1!important;text-shadow:0 1px 3px #000!important}
  #v8ouve{bottom:36%!important}
  /* ---- fase 3: medidas em proporção da tela; arma em cima, escudo à esquerda, munição à direita, cinto embaixo ---- */
  #hx{--u:calc(var(--v8esc,1)*1vh);font-size:calc(var(--u)*1.6)}
  #hx .vit{left:3vw;top:4.4vh}#hx .b{margin:0 0 calc(var(--u)*.55)}#hx .hp{height:calc(var(--u)*.62)}#hx .st{height:calc(var(--u)*.46)}#hx .to,#hx .arm{height:calc(var(--u)*.3)}
  #hx .arm i{background:#a98755}#hx .arm.meio i{background:#d0963a}#hx .arm.fim i{background:#a8322a}
  #hx .est{gap:calc(var(--u)*.9);margin-top:calc(var(--u)*.7);height:calc(var(--u)*2.4)}#hx .est svg{width:calc(var(--u)*2);height:calc(var(--u)*2)}#hx .est span{font-size:calc(var(--u)*1.7);gap:0}#hx .est em{padding-left:0}#hx .est span.novo em{padding-left:.4em}
  #hx .cruz{--c:calc(var(--u)*5.2);--p:calc(var(--u)*6.5);left:calc(3vw + var(--u)*2.6);bottom:8.6vh;width:calc(var(--c) + var(--p));height:calc(var(--c) + var(--p))}
  #hx .sl{width:var(--c);height:var(--c);background:rgba(8,7,6,.62);box-shadow:inset 0 0 0 1px rgba(226,212,178,.5),0 0 0 1px rgba(0,0,0,.45)}
  #hx .sl.d{left:var(--p)}#hx .sl.e{top:var(--p)}#hx .sl.b{left:var(--p);top:var(--p)}
  #hx .sl img{width:88%;height:88%;filter:brightness(1.35) drop-shadow(0 1px 2px rgba(0,0,0,.7))}#hx .sl svg{width:46%;height:46%}#hx .sl em{font-size:calc(var(--u)*1.55)}#hx .sl kbd{font-size:calc(var(--u)*1.12);color:#b9ad92}
  #hx .sl.c kbd{top:-1%}#hx .sl.e kbd{left:-1%}#hx .sl.d kbd{right:-1%}#hx .sl.b kbd{bottom:-1%}
  #hx .sl.nada{background:rgba(8,7,6,.2);box-shadow:inset 0 0 0 1px rgba(226,212,178,.16)}#hx .sl.nada .in{display:none}
  /* gasto de cada coisa: fio na beira de baixo do losango */
  #hx .sl .du{position:absolute;left:0;right:0;bottom:calc(var(--u)*-.62);height:max(2px,calc(var(--u)*.24));background:rgba(8,7,6,.7)}#hx .sl .du i{position:absolute;inset:0;transform-origin:0 50%;background:#a98755}#hx .sl .du.meio i{background:#d0963a}#hx .sl .du.fim i{background:#b8382c}
  #hx .prox{left:calc(3vw - var(--u)*.2);bottom:6.6vh;width:calc(var(--u)*2.2);height:calc(var(--u)*2.2)}#hx .prox img{width:calc(var(--u)*2.2);height:calc(var(--u)*2.2)}
  #hx .nome{left:3vw;width:calc(var(--u)*16.9);bottom:3.2vh}#hx .nome .it{font-size:calc(var(--u)*1.75)}#hx .nome .it small{font-size:calc(var(--u)*1.4)}
  #hx .alm{right:3vw;top:3.9vh;bottom:auto;padding:0;background:none}#hx .alm b{font-size:calc(var(--u)*2.5)}#hx .alm small{display:none}
  #hx .obj2{right:3vw;top:8.4vh;max-width:36vh}#hx .obj2 small{display:none}#hx .obj2 p{font-size:calc(var(--u)*1.85)}
  #prompt,body #prompt{background:none!important;padding:0 0 .7vh!important;bottom:23vh!important}
  #prompt::after{content:'';position:absolute;left:-3vh;right:-3vh;bottom:0;height:1px;background:linear-gradient(90deg,transparent,rgba(226,208,172,.5),transparent)}
  #bossBar,body #bossBar{width:40vw!important;bottom:13vh!important;text-align:left!important}
  #bossBar .bar{height:max(5px,.62vh)!important;padding:0!important;background:rgba(10,9,8,.6)!important;box-shadow:0 0 0 1px rgba(0,0,0,.8)!important}#bossBar #bossHp{background:#9c2f26!important}
  #bossName{font:400 2vh/1 Cinzel,serif!important;text-align:left!important;margin:0 0 .9vh!important}
  `;document.head.appendChild(css);

  /* pictogramas desenhados a traço: nada de emoji */
  const IC={
    molhado:'<path d="M12 3c3 4.5 6 8 6 11a6 6 0 0 1-12 0c0-3 3-6.5 6-11z"/>',
    gelando:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2"/>',
    sangrando:'<path d="M12 4c2.5 4 5 6.8 5 9.5a5 5 0 0 1-10 0C7 10.8 9.5 8 12 4z"/><path d="M12 17v3"/>',
    faminto:'<path d="M5 13c0-4 3-7 7-7s7 3 7 7v2H5z"/><path d="M8 15v4M16 15v4"/>',
    sede:'<path d="M7 4h10l-1.5 16h-7z"/><path d="M7.6 10h8.8"/>',
    furtivo:'<path d="M2 12s4-6 10-6 10 6 10 6"/><path d="M5 15l-2 2M19 15l2 2M12 16v3M8.5 15.5l-1 2.5M15.5 15.5l1 2.5"/>',
    aquecido:'<path d="M12 3c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-2 1-3 1.8-4 .3 1.6 1.2 2 2.2 2-1-2 0-4.5 0-6.5z"/>',
    ferido:'<path d="M5 19L19 5M14 5h5v5"/>',
    tocha:'<path d="M10 22l1-10h2l1 10"/><path d="M12 3c1.6 2 3 3.2 3 5.3a3 3 0 0 1-6 0C9 6.5 10.4 5 12 3z"/>',
    vazio:'<path d="M7 7l10 10M17 7L7 17"/>'};
  const svg=k=>'<svg viewBox="0 0 24 24">'+(IC[k]||IC.vazio)+'</svg>';

  const hx=document.createElement('div');hx.id='hx';
  hx.innerHTML='<div class="vit rec"><div class="b hp" aria-label="Vida"><svg viewBox="0 0 24 24"><path d="M12 4c2.5 4 5 6.8 5 9.5a5 5 0 0 1-10 0C7 10.8 9.5 8 12 4z"/></svg><u></u><i></i></div><div class="b st" aria-label="Fôlego"><svg viewBox="0 0 24 24"><path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3"/></svg><u></u><i></i></div><div class="b arm" aria-label="Armadura"><svg viewBox="0 0 24 24"><path d="M6 4l6 2 6-2v8c0 4-3 6.500-6 8-3-1.500-6-4-6-8z"/></svg><i></i></div><div class="b to off" aria-label="Chama da tocha"><svg viewBox="0 0 24 24"><path d="M10 22l1-10h2l1 10"/><path d="M12 3c1.600 2 3 3.200 3 5.300a3 3 0 0 1-6 0C9 6.500 10.400 5 12 3z"/></svg><i></i></div><div class="est"></div></div>'+
    '<div class="obj2 vazio"><small>Objetivo</small><p></p></div>'+
    '<div class="cruz"><div class="sl c"></div><div class="sl d"></div><div class="sl e"></div><div class="sl b"></div></div><div class="prox"><div class="in"></div></div>'+
    '<div class="nome"><div class="it"></div><div class="ar"></div></div>'+
    '<div class="alm" aria-label="Lume"><b><svg viewBox="0 0 24 24"><path class="ch" d="M12 5.200c1.700 2.100 3.100 3.600 3.100 5.700a3.100 3.100 0 0 1-6.200 0c0-1.300.7-2.200 1.400-3 .2 1 .7 1.400 1.200 1.400-.4-1.500 0-2.900.5-4.100z"/><circle cx="12" cy="11.500" r="9.300"/><path d="M7.500 17.200h9"/></svg><span>0</span></b><span class="fio"></span><small>Lume</small></div>';
  document.body.appendChild(hx);
  const $=s=>hx.querySelector(s),B={vit:$('.vit'),hp:$('.hp'),st:$('.st'),to:$('.to'),am:$('.arm'),est:$('.est'),ob:$('.obj2'),obp:$('.obj2 p'),it:$('.nome .it'),ar:$('.nome .ar'),al:$('.alm'),alb:$('.alm b span'),als:$('.alm small')};
  const SL={c:$('.sl.c'),e:$('.sl.e'),d:$('.sl.d'),b:$('.sl.b')};
  const barra=el=>({el,v:el.querySelector('i'),r:el.querySelector('u'),f:1,rv:1,t:0,w:0});
  const hp=barra(B.hp),st=barra(B.st),to=barra(B.to),arm=barra(B.am);const gasto=(el,f)=>{el.classList.toggle('meio',f<.5&&f>=.25);el.classList.toggle('fim',f<.25);};
  const larg=(o,w)=>{w=Math.round(w);if(o.w!==w){o.el.style.width=w+'px';o.w=w;}};
  const enche=(o,f,dt)=>{f=Math.max(0,Math.min(1,f));if(f<o.f-.002)o.t=.6;o.f=f;o.v.style.transform='scaleX('+f.toFixed(4)+')';
    if(!o.r)return;if(o.rv<f)o.rv=f;else if((o.t-=dt)<=0)o.rv=Math.max(f,o.rv-dt*.45);o.r.style.transform='scaleX('+o.rv.toFixed(4)+')';};

  const tec=id=>V8.tecla?(V8.tecla(id)||'').replace(/^Seta /,'').replace(/^Clique do meio$/,'M3'):'';
  const slot=(el,k)=>{if(el.k===k.key)return;el.k=k.key;
    el.innerHTML='<div class="in">'+(k.img&&V8.img?V8.img(k.img):svg(k.ic))+(k.n!=null?'<em>'+k.n+'</em>':'')+(k.kbd?'<kbd>'+k.kbd+'</kbd>':'')+'</div>'+(k.du!=null?'<div class="du'+(k.du<.25?' fim':k.du<.5?' meio':'')+'"><i style="transform:scaleX('+k.du+')"></i></div>':'');
    el.classList.toggle('vz',!!k.vz);el.classList.toggle('aceso',!!k.aceso);};
  const ESC={pequeno:'Escudo pequeno',broquel:'Broquel',grande:'Escudo grande',torre:'Pavês'};
  let almas=-1,hpA=1,bateT=0,ultSt=1,calmoT=0,estAnt='',objAnt='',objT=0,armaAnt='',armaT=0;
  let maoAnt='',maoT=4,maoF=false;const MAOS=[...hx.querySelectorAll('.cruz,.prox,.nome,.alm')];for(const e of MAOS)e.classList.add('rec');
  const estados=new Map();

  function tick(dt){if(!started||typeof player==='undefined')return;const p=player;
    /* vitais: crescem com o corpo */
    const U=innerHeight/900*(settings.uiScale||1);larg(hp,U*Math.min(270,100+p.maxHp*.85));larg(st,U*Math.min(240,84+p.maxSt*.75));
    const af=typeof armorDur!=='undefined'&&ARMORS[p.armor]?(armorDur[p.armor]??armorMaxDur(p.armor))/armorMaxDur(p.armor):1;larg(arm,U*112);enche(arm,af,dt);gasto(B.am,af);
    const f=p.hp/p.maxHp;if(f<hpA-.004){bateT=.3;B.hp.classList.remove('bate');void B.hp.offsetWidth;B.hp.classList.add('bate');}hpA=f;enche(hp,f,dt);B.hp.classList.toggle('pouco',f<.25&&!p.dead);
    const sf=p.st/p.maxSt;enche(st,sf,dt);if(sf<.05&&ultSt>=.05){B.st.classList.remove('vazio');void B.st.offsetWidth;B.st.classList.add('vazio');}ultSt=sf;
    const acesa=p.torchOn||p.weapon==='tochaArma';B.to.classList.toggle('off',!acesa);if(acesa){larg(to,U*112);enche(to,(p.torch||0)/240,dt);}
    /* estados: pictograma sempre, palavra só quando acabou de aparecer */
    const L=[];if(p.wet>40)L.push('molhado');if(p.cold>60)L.push('gelando');if(p.bleed>0)L.push('sangrando');if(p.hunger<25)L.push('faminto');if(p.thirst<25)L.push('sede');if(V8.agachado)L.push('furtivo');
    const now=performance.now();for(const k of L)if(!estados.has(k))estados.set(k,now);for(const k of[...estados.keys()])if(!L.includes(k))estados.delete(k);
    const chave=L.map(k=>k+(now-estados.get(k)<2000?'+':'')).join();if(chave!==estAnt){estAnt=chave;
      B.est.innerHTML=L.map(k=>'<span class="'+(now-estados.get(k)<2000?'novo':'')+'">'+svg(k)+'<em>'+({sede:'com sede'}[k]||k)+'</em></span>').join('');}
    /* fora de luta e inteiro, as barras se recolhem */
    const luta=(typeof lockTarget!=='undefined'&&lockTarget&&!lockTarget.dead)||p.atkT>0||p.blocking||(V8.perigo&&V8.perigo>0);
    if(luta||f<.999||sf<.98||acesa||L.length)calmoT=0;else calmoT+=dt;const md=settings.hudMode||'padrao';B.vit.classList.toggle('fora',calmoT>({imersivo:2,expandido:1/0}[md]||5));
    /* imersivo: as mãos também se recolhem; voltam na luta, no perigo e quando o que se leva muda */
    const mao=p.weapon+(V8.cintoI|0)+(p.shieldType||'')+(p.torchOn?1:0);if(mao!==maoAnt){maoAnt=mao;maoT=4;}else maoT-=dt;const fm=md==='imersivo'&&maoT<=0&&calmoT>2;if(fm!==maoF){maoF=fm;for(const e of MAOS)e.classList.toggle('fora',fm);}
    /* objetivo: acende quando muda, esmaece depois */
    const qt=document.getElementById('questTxt'),ot=(qt&&qt.textContent||'').trim();if(ot!==objAnt){objAnt=ot;objT=5;B.obp.textContent=ot;}/* o objetivo é o último da fila: espera a tela calar */const vez=!V8.fila||V8.fila.livre;if(vez)objT-=dt;B.ob.classList.toggle('vazio',!ot);B.ob.classList.toggle('calmo',objT<=0||!vez);
    /* losango: ↑ arma · ← escudo · → munição · ↓ cinto (a tocha é uma coisa do cinto) */
    const w=WEAPONS[p.weapon]||{},am=w.ammo?(p[w.ammo]|0):null;
    SL.d.classList.toggle('nada',!w.ammo);if(w.ammo)slot(SL.d,{key:'c'+w.ammo+am+tec('municao'),ic:'vazio',img:w.ammo==='bolts'?'c:bolts':w.ammo==='arrows'?'c:arrows':'c:stones',n:am,vz:am===0,kbd:tec('municao')});
    const sh=p.shieldType||'pequeno';slot(SL.e,{key:'e'+sh+tec('escudo'),ic:'vazio',img:sh==='nenhum'?null:'s:'+sh,kbd:tec('escudo')});
    const du=typeof durability!=='undefined'&&durability[p.weapon]!=null&&typeof weaponMaxDur==='function'?Math.max(0,Math.min(1,durability[p.weapon]/weaponMaxDur(p.weapon))).toFixed(2):null;
    slot(SL.c,{key:'d'+p.weapon+du+tec('arma'),ic:'vazio',img:'w:'+p.weapon,kbd:tec('arma'),du});
    const CT=V8.cinto,ci=CT&&CT[V8.cintoI|0];
    if(ci){const n=ci.n(),nome=typeof ci.nome==='function'?ci.nome():ci.nome;const toc=ci.k==='w:tochaArma';slot(SL.b,{key:'b'+(ci.k||ci.id)+n+tec('usar')+(toc&&p.torchOn?1:0),ic:'vazio',img:ci.k,n:null/* a quantidade já está no nome, embaixo */,vz:n<=0,aceso:toc&&p.torchOn,kbd:tec('usar'),du:toc?Math.min(1,(p.torch||0)/240).toFixed(2):null});
      const px=CT[((V8.cintoI|0)+1)%CT.length],pk=px&&px!==ci?px.k:'';const PX_=document.querySelector('#hx .prox .in');if(PX_.k!==pk){PX_.k=pk;PX_.innerHTML=pk&&V8.img?V8.img(pk):'';}
      const t=nome+(toc?'':'<small>×'+n+'</small>');if(B.it.t!==t)B.it.innerHTML=B.it.t=t;}
    /* o nome da arma aparece ao trocar, depois some */
    const an=(w.name||'')+(ESC[sh]?' · '+ESC[sh]:'');if(an!==armaAnt){armaAnt=an;armaT=5;B.ar.textContent=an;}armaT-=dt;B.ar.classList.toggle('calmo',armaT<=0&&!luta);
    /* almas */
    if(p.souls!==almas){if(almas>=0&&p.souls>almas){B.al.classList.remove('ganha');void B.al.offsetWidth;B.al.classList.add('ganha');}almas=p.souls;B.alb.textContent=(p.souls|0).toLocaleString('pt-BR');}
    }
  let t0=performance.now();const loop=()=>{const n=performance.now();try{tick(Math.min(.1,(n-t0)/1000));}catch(e){if(!V8.hxErr){V8.hxErr=e;console.error('hud',e);}}t0=n;requestAnimationFrame(loop);};requestAnimationFrame(loop);
  V8.hud={tick};
}
