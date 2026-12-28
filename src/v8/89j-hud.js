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
  body.v8con #hx{color:#fff}body.v8con #hx .sl,body.v8con #hx .prox{background:rgba(0,0,0,.92)}body.v8con #hx .vit .b{background:#000;box-shadow:0 0 0 2px #000}body.v8con #hx :is(.nome .it,.alm b,.obj2 p,.est){background:rgba(0,0,0,.8);box-shadow:0 0 0 .5vh rgba(0,0,0,.8)}body.v8con #hx .sl kbd{color:#fff}
  /* vitais */
  #hx .vit{position:absolute;left:34px;top:30px}
  /* barras finas: cor chapada, 1 px de contorno escuro, nada de material */
  #hx .vit .b{position:relative;height:5px;margin:0 0 5px;background:rgba(10,9,8,.55);box-shadow:0 0 0 1px rgba(0,0,0,.75)}
  #hx .vit .b i,#hx .vit .b u{position:absolute;left:0;top:0;bottom:0;width:100%;transform-origin:0 50%}
  #hx .vit .b u{background:rgba(232,214,180,.55)}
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
  #hx .vit .b{margin-left:calc(var(--u)*2.7)!important}#hx .vit .b svg{position:absolute;right:calc(100% + var(--u)*.7);top:50%;width:calc(var(--u)*1.7);height:calc(var(--u)*1.7);transform:translateY(-50%);fill:none;stroke:#d9cba8;stroke-width:1.9;filter:drop-shadow(0 1px 1px #000)}#hx .vit .b{margin-bottom:calc(var(--u)*1.25)!important}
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
  #hx .vit{left:3vw;top:4.4vh}#hx .vit .b{margin:0 0 calc(var(--u)*.55)}#hx .hp{height:calc(var(--u)*.62)}#hx .st{height:calc(var(--u)*.46)}#hx .to,#hx .arm{height:calc(var(--u)*.3)}
  #hx .arm i{background:#a98755}#hx .arm.meio i{background:#d0963a}#hx .arm.fim i{background:#a8322a}
  #hx .est{gap:calc(var(--u)*.9);margin-top:calc(var(--u)*.7);height:calc(var(--u)*2.4)}#hx .est svg{width:calc(var(--u)*2);height:calc(var(--u)*2)}#hx .est span{font-size:calc(var(--u)*1.7);gap:0}#hx .est em{padding-left:0}#hx .est span.novo em{padding-left:.4em}
  #hx .cruz{--c:calc(var(--u)*5.2);--p:calc(var(--u)*6.5);left:calc(3vw + var(--u)*2.6);bottom:8.6vh;width:calc(var(--c) + var(--p));height:calc(var(--c) + var(--p))}
  #hx .sl{width:var(--c);height:var(--c);background:rgba(8,7,6,.62);box-shadow:inset 0 0 0 1px rgba(226,212,178,.5),0 0 0 1px rgba(0,0,0,.45)}
  #hx .sl.d{left:var(--p)}#hx .sl.e{top:var(--p)}#hx .sl.b{left:var(--p);top:var(--p)}
  #hx .sl img{width:88%;height:88%;filter:brightness(1.35) drop-shadow(0 1px 2px rgba(0,0,0,.7))}#hx .sl svg{width:46%;height:46%}#hx .sl em{font-size:calc(var(--u)*1.55)}#hx .sl kbd{font-size:calc(var(--u)*1.12);color:#b9ad92}
  #hx .sl.c kbd{top:-1%}#hx .sl.e kbd{left:-1%}#hx .sl.d kbd{right:-1%}#hx .sl.b kbd{bottom:-1%}
  /* os quatro losangos sempre no lugar; vazio é só mais escuro */#hx .sl.nada{background:rgba(8,7,6,.45);box-shadow:inset 0 0 0 1px rgba(226,212,178,.3),0 0 0 1px rgba(0,0,0,.45)}#hx .sl.nada .in{display:none}
  /* gasto de cada coisa: fio na beira de baixo do losango */
  #hx .sl .du{position:absolute;left:0;right:0;bottom:calc(var(--u)*-.62);height:max(2px,calc(var(--u)*.24));background:rgba(8,7,6,.7)}#hx .sl .du i{position:absolute;inset:0;transform-origin:0 50%;background:#a98755}#hx .sl .du.meio i{background:#d0963a}#hx .sl .du.fim i{background:#b8382c}
  #hx .prox{left:calc(3vw + var(--u)*2.75);bottom:calc(8.6vh + var(--u)*.15);width:calc(var(--u)*2.2);height:calc(var(--u)*2.2)}#hx .prox img{width:calc(var(--u)*2.2);height:calc(var(--u)*2.2)}
  #hx .nome{left:3vw;width:calc(var(--u)*16.9);bottom:3.2vh}#hx .nome .it{font-size:calc(var(--u)*1.75)}#hx .nome .it small{font-size:calc(var(--u)*1.4)}
  #hx .alm{right:3vw;top:3.9vh;bottom:auto;padding:0;background:none}#hx .alm b{font-size:calc(var(--u)*2.5)}#hx .alm small{display:none}
  #hx .obj2{right:3vw;top:8.4vh;max-width:36vh}#hx .obj2 small{display:none}#hx .obj2 p{font-size:calc(var(--u)*1.85)}
  #prompt,body #prompt{background:none!important;padding:0 0 .7vh!important;bottom:23vh!important}
  #prompt::after{content:'';position:absolute;left:-3vh;right:-3vh;bottom:0;height:1px;background:linear-gradient(90deg,transparent,rgba(226,208,172,.5),transparent)}
  #bossBar,body #bossBar{width:40vw!important;bottom:13vh!important;text-align:left!important}
  #bossBar .bar{height:max(5px,.62vh)!important;padding:0!important;background:rgba(10,9,8,.6)!important;box-shadow:0 0 0 1px rgba(0,0,0,.8)!important}#bossBar #bossHp{background:#9c2f26!important}
  #bossName{font:400 2vh/1 Cinzel,serif!important;text-align:left!important;margin:0 0 .9vh!important}
  /* ---- topo aprovado em 26/12: coração que ancora as barras, calha de ferro com bico, líquido com volume ---- */
  #hx .vit{top:3.8vh;height:calc(var(--u)*16)}#hx .vit .b{position:absolute;margin:0!important;background:none!important;box-shadow:none!important;filter:drop-shadow(0 2px 3px rgba(0,0,0,.85))}
  #hx .vit .b.hp{left:calc(var(--u)*6.2);top:calc(var(--u)*1.55);height:calc(var(--u)*1.45)}#hx .vit .b.st{left:calc(var(--u)*7.2);top:calc(var(--u)*3.67);height:calc(var(--u)*1)}#hx .vit .b.arm{left:calc(var(--u)*6.2);top:calc(var(--u)*5.33);height:calc(var(--u)*.74)}#hx .vit .b.to{left:calc(var(--u)*5.2);top:calc(var(--u)*6.67);height:calc(var(--u)*.6)}
  #hx .vit .b,#hx .vit .ca{--b:calc(var(--u)*.8);clip-path:none}#hx .vit .b::before{content:'';position:absolute;inset:0;background:linear-gradient(#e9cf94,#86683a 30%,#3a2c19 75%,#9c7c45);clip-path:polygon(0 0,calc(100% - var(--b)) 0,100% 50%,calc(100% - var(--b)) 100%,0 100%)}
  #hx .vit .ca{position:absolute;inset:max(1px,calc(var(--u)*.2));overflow:hidden;background:linear-gradient(#000,#0e0b0a 60%,#241d18);clip-path:polygon(0 0,calc(100% - var(--b)) 0,100% 50%,calc(100% - var(--b)) 100%,0 100%)}#hx .vit .b.arm .ca,#hx .vit .b.to .ca{inset:max(1px,calc(var(--u)*.13))}
  #hx .vit .ca u{background:rgba(217,189,132,.5)}#hx .vit .ca i{background:linear-gradient(var(--c2),var(--c1) 22%,var(--c3) 55%,var(--c4));box-shadow:none}
  #hx .vit .ca i::before{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='14'%3E%3Cfilter id='a' x='0' y='0' width='1' height='1'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.035 .2' numOctaves='3' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.9 0 0 0 -.72'/%3E%3C/filter%3E%3Crect width='300' height='14' filter='url(%23a)'/%3E%3C/svg%3E") 0 0/auto 100%;opacity:.55}
  #hx .vit .ca i::after{content:'';position:absolute;left:0;right:0;top:0;height:28%;background:linear-gradient(rgba(255,255,255,.45),transparent)}
  #hx .vit .ca i s{position:absolute;right:0;top:0;bottom:0;width:calc(var(--u)*1.2);background:linear-gradient(90deg,transparent,var(--c2));opacity:.55;border-right:max(1px,calc(var(--u)*.14)) solid #fff0d0}
  #hx .hp{--c1:#b5302a;--c2:#e8705c;--c3:#7d1716;--c4:#3a0808}#hx .st{--c1:#8a9b52;--c2:#c3d08a;--c3:#56662f;--c4:#232b12}#hx .arm{--c1:#9a9284;--c2:#d8d0bf;--c3:#5d574d;--c4:#26231f}#hx .to{--c1:#d08a3a;--c2:#f6c878;--c3:#8a4d18;--c4:#3a1c07}#hx .arm.meio{--c1:#b98a45;--c2:#e6c07c;--c3:#75521f;--c4:#30200b}#hx .arm.fim{--c1:#a8322a;--c2:#dd7060;--c3:#6d1a17;--c4:#300a09}
  #hx .lz{--q:calc(var(--u)*4.4);flex:none;position:relative;width:var(--q);height:var(--q);filter:drop-shadow(0 2px 3px rgba(0,0,0,.8)) drop-shadow(0 0 calc(var(--q)*.07) rgba(var(--g),.35))}#hx .lz b{position:absolute;display:block;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
  #hx .lz>b{inset:0;background:linear-gradient(135deg,#f0d9a0,#8c6d3a 35%,#4d3a1f 60%,#c9a562)}#hx .lz>b>b{inset:max(1.5px,calc(var(--q)*.036));background:#0b0a09}#hx .lz>b>b>b{inset:1px;background-size:100% 100%;filter:brightness(1.55) contrast(1.05) saturate(1.12);-webkit-mask:radial-gradient(closest-side,#fff 74%,transparent 90%);mask:radial-gradient(closest-side,#fff 74%,transparent 90%)}
  #hx .lz.cor{--q:calc(var(--u)*8);position:absolute;left:0;top:0;z-index:1}
  #hx .vit .est{position:absolute;left:0;top:calc(var(--u)*8.8);margin:0;height:auto;gap:calc(var(--u)*.6);align-items:flex-start}#hx .est span{position:relative;display:block}#hx .est em{position:absolute;left:50%;top:100%;max-width:none;overflow:visible;transform:translateX(-50%);padding:0!important;font-size:calc(var(--u)*1.4);color:#d9cfb7;opacity:0;transition:opacity .7s;text-shadow:0 1px 3px #000,0 0 6px #000}#hx .est span.novo em{opacity:1;max-width:none}
  #hx .est .grave .lz{filter:drop-shadow(0 2px 3px rgba(0,0,0,.8)) drop-shadow(0 0 calc(var(--q)*.16) rgba(var(--g),.8))}#hx .est .grave em{color:#f4ecd9}
  #hx .alm{display:flex;align-items:center;gap:calc(var(--u)*.6);top:3.8vh}#hx .alm .lz{--q:calc(var(--u)*3.2);--g:0,0,0!important;opacity:.85}#hx .alm .lz>b>b>b{filter:brightness(1.15) saturate(.85)}#hx .alm b.n{font:400 calc(var(--u)*2.1)/1 Alegreya,serif;letter-spacing:0;color:#cbbb95}
  body.v8con #hx .vit .b{background:none!important}
  /* ---- embaixo, aprovado em 26/12: ↑ luz · ← mão esquerda · → mão direita · ↓ cura; os quatro do cinto em quadrados, 1 a 4 ---- */
  #hx .cruz{--c:calc(var(--u)*7.16);--p:calc(var(--u)*8.7);left:calc(var(--u)*10.57);bottom:calc(var(--u)*18.5)}
  #hx .sl,#hx .c4>div{background:rgba(8,7,6,.66);box-shadow:inset 0 0 0 1px rgba(226,212,178,.5),0 0 0 1px rgba(0,0,0,.5)}
  #hx .sl em,#hx .c4 em{position:absolute;font:500 calc(var(--u)*1.35)/1 "Avenir Next",Alegreya Sans,sans-serif;color:rgba(243,234,214,.82);text-shadow:0 1px 2px #000,0 0 4px #000}
  #hx .sl em,#hx .sl.b em{left:auto;right:-4%;top:56%}#hx .sl kbd{display:none}#hx .sl .du{bottom:calc(var(--u)*.16);left:calc(var(--u)*.3);right:calc(var(--u)*.3)}
  #hx .sl.aceso{box-shadow:inset 0 0 0 max(1px,calc(var(--u)*.17)) #d6a05a,0 0 calc(var(--u)*1.9) rgba(214,140,60,.45)}
  #hx .c4{position:absolute;left:calc(var(--u)*7.72);bottom:calc(var(--u)*8.75);display:flex;gap:calc(var(--u)*.5)}#hx .c4>div{position:relative;width:calc(var(--u)*5);height:calc(var(--u)*5);transition:box-shadow .5s}
  #hx .c4 img{position:absolute;inset:9%;width:82%;height:82%;object-fit:contain;filter:brightness(1.3) drop-shadow(0 1px 2px rgba(0,0,0,.8))}#hx .c4 em{right:8%;bottom:7%;font-size:calc(var(--u)*1.2)}
  #hx .c4 kbd{position:absolute;left:0;right:0;top:calc(100% + var(--u)*.45);text-align:center;font:500 calc(var(--u)*1.05)/1 "Avenir Next",Alegreya Sans,sans-serif;color:rgba(220,207,174,.55);text-shadow:0 1px 2px #000,0 0 4px #000}
  #hx .c4 .fim img{opacity:.3}#hx .c4 .nada{background:rgba(8,7,6,.42);box-shadow:inset 0 0 0 1px rgba(226,212,178,.28),0 0 0 1px rgba(0,0,0,.4)}#hx .c4 .on{box-shadow:inset 0 0 0 1px rgba(236,217,172,.95),0 0 0 1px rgba(0,0,0,.5)}
  body.v8con #hx .c4>div{background:rgba(0,0,0,.92)}
  /* ---- pedidos de 28/12: três barras iguais e enxutas, no mesmo quadro fino do cinto; só passam de 100% com nível ou item. Embaixo à esquerda, as duas mãos, cada uma com a principal e a segunda; à direita, tocha, cura, cinto de 1 a 4, montaria e Lume. O minimapa mora em 89zzv ---- */
  #hx{--qf:rgba(8,7,6,.66);--ql:rgba(226,212,178,.5);--qs:inset 0 0 0 1px var(--ql),0 0 0 1px rgba(0,0,0,.5);--kt:500 calc(var(--u)*1.05)/1 "Avenir Next",Alegreya Sans,sans-serif}
  #hx .vit{left:3vw;top:3.6vh;height:auto;--h:calc(var(--u)*2.7);--v:calc(var(--u)*.55)}
  #hx .vit .b.hp,#hx .vit .b.st,#hx .vit .b.arm,#hx .vit .b.to{left:calc(var(--h) + var(--u)*.5);height:calc(var(--u)*1.3);transition:width .7s;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}
  #hx .vit .b.hp{top:calc(var(--h)*.5 - var(--u)*.65)}#hx .vit .b.st{top:calc(var(--h)*1.5 + var(--v) - var(--u)*.65)}#hx .vit .b.arm{top:calc(var(--h)*2.5 + var(--v)*2 - var(--u)*.65)}
  #hx .vit .b.to{top:calc(var(--h)*3 + var(--v)*3 + var(--u)*.35);height:calc(var(--u)*.8)}
  #hx .vit .b{--k:calc(var(--u)*.65);--p:polygon(0 0,calc(100% - var(--k)) 0,100% 50%,calc(100% - var(--k)) 100%,0 100%)}#hx .vit .b.to{--k:calc(var(--u)*.4)}
  #hx .vit .b::before{background:#8f866f;clip-path:var(--p)}
  #hx .vit .ca,#hx .vit .b.arm .ca,#hx .vit .b.to .ca{inset:1px;background:#0d0b0a;clip-path:var(--p)}
  #hx .vit .ca i::before{opacity:.12}#hx .vit .ca i::after{height:36%;background:linear-gradient(rgba(255,255,255,.16),transparent)}#hx .vit .ca i s{border-right:1px solid rgba(255,240,215,.6);opacity:.35}
  #hx .vit .oc{position:absolute;left:0;width:var(--h);height:var(--h);background:var(--qf);box-shadow:var(--qs)}
  #hx .vit .oc svg{position:absolute;inset:17%;width:66%;height:66%;overflow:visible;filter:drop-shadow(0 1px 1px #000)}
  #hx .vit .oc.o1{top:0}#hx .vit .oc.o2{top:calc(var(--h) + var(--v))}#hx .vit .oc.o3{top:calc(var(--h)*2 + var(--v)*2)}
  #hx .vit .tz{position:absolute;left:calc(var(--u)*.6);top:calc(var(--h)*3 + var(--v)*3 - var(--u)*.05);width:calc(var(--u)*1.6);height:calc(var(--u)*1.6)}#hx .vit .b.to.off+.tz{display:none}
  #hx .hp{--c1:#a3261f;--c2:#c2453a;--c3:#811713;--c4:#560c0b}#hx .st{--c1:#4d8445;--c2:#74a566;--c3:#386632;--c4:#20411e}#hx .arm,#hx .arm.meio{--c1:#83878a;--c2:#abafb1;--c3:#63676a;--c4:#404447}
  #hx .vit .est{top:calc(var(--h)*3 + var(--v)*3 + var(--u)*.6)}#hx .vit .b.to:not(.off)~.est{top:calc(var(--h)*3 + var(--v)*3 + var(--u)*2.6)}
  /* as mãos: a principal grande, a segunda pequena ao lado, no pé */
  #hx .cruz{--c:calc(var(--u)*7);--c2:calc(var(--u)*3.4);left:3vw;bottom:calc(var(--u)*5.4);width:auto;height:auto;transform:none;display:flex;gap:calc(var(--u)*1.5)}
  #hx .mao{position:relative;width:calc(var(--c) + var(--c2) + var(--u)*.45);height:var(--c)}
  #hx .cruz .sl.d,#hx .cruz .sl.e{left:0;top:0;width:var(--c);height:var(--c)}#hx .cruz .sl.s2{left:auto;right:0;top:auto;bottom:0;width:var(--c2);height:var(--c2)}
  #hx .sl .in{transform:none}#hx .sl img{width:84%;height:84%}#hx .sl.s2 img{filter:brightness(1.1) drop-shadow(0 1px 1px rgba(0,0,0,.8));opacity:.8}
  #hx .cruz .sl em{right:7%;top:auto;bottom:6%;left:auto}#hx .sl.cede .in{opacity:.32}
  #hx .cruz kbd,#hx .c2 kbd{display:block!important;position:absolute;left:0!important;right:0!important;bottom:auto!important;top:calc(100% + var(--u)*.45)!important;transform:none!important;text-align:center;font:var(--kt)!important;color:rgba(220,207,174,.55)!important;text-shadow:0 1px 2px #000,0 0 4px #000}#hx .cruz kbd{width:var(--c)}#hx kbd.seta{font-size:calc(var(--u)*1.55)!important;margin-top:calc(var(--u)*-.25)}
  /* tocha e cura, com a tecla escolhida nas configurações; depois 1 a 4 e a montaria */
  #hx .c2{position:absolute;right:calc(3vw + var(--u)*29.1);bottom:calc(var(--u)*5.4);display:flex;gap:calc(var(--u)*.5)}#hx .c2 .cx{position:relative;width:calc(var(--u)*5);height:calc(var(--u)*5)}#hx .c2 .sl{inset:0;left:0;top:0;width:100%;height:100%}#hx .c2 .sl em{right:8%;left:auto;top:auto;bottom:7%;font-size:calc(var(--u)*1.2)}
  #hx .c4{left:auto;right:calc(3vw + var(--u)*6.4);bottom:calc(var(--u)*5.4)}
  #hx .mt{position:absolute;right:3vw;bottom:calc(var(--u)*5.4);width:calc(var(--u)*5);height:calc(var(--u)*5);background:var(--qf);box-shadow:var(--qs);transition:box-shadow .5s,opacity .8s}
  #hx .mt i{position:absolute;inset:6%;background:url(@DADOS@hud/montaria.jpg) 42% 40%/118% auto no-repeat;mix-blend-mode:screen;filter:brightness(3.2) contrast(1.1)}
  #hx .mt em{position:absolute;right:8%;bottom:7%;font:500 calc(var(--u)*1.2)/1 "Avenir Next",Alegreya Sans,sans-serif;color:rgba(243,234,214,.82);text-shadow:0 1px 2px #000,0 0 4px #000}
  #hx .mt kbd{position:absolute;left:0;right:0;top:calc(100% + var(--u)*.45);text-align:center;font:var(--kt);color:rgba(220,207,174,.55);text-shadow:0 1px 2px #000,0 0 4px #000}
  #hx .mt.nada{background:rgba(8,7,6,.42);box-shadow:inset 0 0 0 1px rgba(226,212,178,.28),0 0 0 1px rgba(0,0,0,.4)}#hx .mt.nada i{opacity:.5;filter:brightness(2.6) grayscale(1)}#hx .mt.on{box-shadow:inset 0 0 0 max(1px,calc(var(--u)*.17)) #d6a05a,0 0 calc(var(--u)*1.6) rgba(214,140,60,.35)}
  #hx .alm{top:auto;bottom:calc(var(--u)*11.5);right:3vw}
  /* 28/12, à tarde: as duas mãos e a munição são três casas iguais às do cinto, translúcidas quando vazias; a arma de reserva é só um desenho miúdo no canto */
  #hx .cruz{--c:calc(var(--u)*5);gap:calc(var(--u)*.5)}#hx .mao{width:var(--c)}#hx .cruz .sl.mu{left:0;top:0;width:var(--c);height:var(--c)}
  #hx .cruz .sl.s2,#hx .cruz .sl.s2.nada{width:calc(var(--u)*2.3);height:calc(var(--u)*2.3);right:0;top:0;bottom:auto;background:none;box-shadow:none}#hx .sl.s2 img{width:100%;height:100%;opacity:.72}
  #hx .cruz .sl em{right:8%;bottom:7%;font-size:calc(var(--u)*1.2)}
  #hx :is(.cruz,.c2) .sl:not(.s2).nada{background:rgba(8,7,6,.42);box-shadow:inset 0 0 0 1px rgba(226,212,178,.28),0 0 0 1px rgba(0,0,0,.4)}#hx :is(.cruz,.c2) .sl.vz .in{opacity:.3}#hx :is(.cruz,.c2) .sl.vz img{opacity:1}#hx .sl.vz .in em{opacity:1}
  /* a tocha acesa: só o contorno, e ele encurta com o que resta */
  #hx .c2 .sl.aceso{box-shadow:var(--qs)}#hx .arde{position:absolute;inset:0;width:100%;height:100%;overflow:visible;opacity:0;transition:opacity .4s;z-index:2;pointer-events:none}#hx .arde path{fill:none;stroke:#e2ac5c;stroke-width:max(2px,calc(var(--u)*.26));vector-effect:non-scaling-stroke;stroke-dasharray:100 100;filter:drop-shadow(0 0 3px rgba(226,150,60,.55))}#hx .arde.on{opacity:1}#hx .arde.fim path{stroke:#cf5a34}
  #hx .vit .est{top:calc((var(--h) + var(--v))*3 + var(--u)*.4)!important}
  /* Lume (28/12, à noite): uma casa igual às outras, acima da montaria, com o saco de moedas. O botão redondo na lateral recolhe e mostra */
  #hx .alm{display:block;top:auto;right:3vw;bottom:calc(var(--u)*11.2);width:calc(var(--u)*5);height:calc(var(--u)*5);padding:0;background:var(--qf);box-shadow:var(--qs);transition:opacity .8s,background .25s}
  #hx .alm img{position:absolute;inset:4%;width:92%;height:92%;object-fit:contain;filter:brightness(1.25);transition:opacity .25s}
  #hx .alm b.n{position:absolute;right:7%;bottom:6%;font:600 calc(var(--u)*1.25)/1 "Avenir Next",Alegreya Sans,sans-serif;letter-spacing:0;color:#f3e6c4;text-shadow:0 1px 2px #000,0 0 4px #000,0 0 7px #000}
  #hx .alm button{all:unset;pointer-events:auto;cursor:pointer;position:absolute;left:0;top:50%;width:calc(var(--u)*2.1);height:calc(var(--u)*2.1);transform:translate(-50%,-50%);border-radius:50%;background:#14110e;box-shadow:0 0 0 1px rgba(226,212,178,.62),0 0 0 2px rgba(0,0,0,.55)}
  #hx .alm button:hover{box-shadow:0 0 0 1px #ecd9ac,0 0 0 2px rgba(0,0,0,.55),0 0 calc(var(--u)*.9) rgba(214,140,60,.5)}#hx .alm button svg{position:absolute;left:22%;top:22%;margin:0;width:56%;height:56%;fill:none;stroke:#e0d2ae;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
  #hx .alm button kbd{position:absolute;right:calc(100% + var(--u)*.45);top:50%;transform:translateY(-50%);font:var(--kt);color:rgba(220,207,174,.55);text-shadow:0 1px 2px #000,0 0 4px #000}
  #hx .alm.rl{background:none;box-shadow:none}#hx .alm.rl :is(img,b.n){opacity:0}#hx .alm.rl button{left:auto;right:0;transform:translateY(-50%)}
  body.v8con #hx :is(.mt,.sl,.alm,.vit .oc){background:#000}
  /* ---- desenho das barras escolhido por Felipe em 28/12: casa comprida, no mesmo quadro do cinto ---- */
  #hx .vit .oc svg{fill:#d6c9a8!important;filter:drop-shadow(0 1px 1px #000)}#hx .vit .ca i::after{display:none}
  #hx .vit .ca i::before{opacity:.2;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='24'%3E%3Cfilter id='a' x='0' y='0' width='1' height='1'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.03 .11' numOctaves='3' seed='5' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.2 0 0 0 -.85'/%3E%3C/filter%3E%3Crect width='420' height='24' filter='url(%23a)'/%3E%3C/svg%3E") 0 0/auto 100%}
  #hx .vit .ca i{background:linear-gradient(var(--c1),var(--c2) 18%,var(--c1) 45%,var(--c3) 80%,var(--c4))}#hx .vit .ca i s{width:calc(var(--u)*.9);border-right:1px solid rgba(255,232,200,.75);opacity:.5}
  #hx .hp{--c1:#8e1b17;--c2:#b03a2f;--c3:#6b100f;--c4:#3d0707}#hx .st{--c1:#5c7040;--c2:#83975c;--c3:#43552d;--c4:#253217}#hx .arm,#hx .arm.meio{--c1:#75736d;--c2:#9c9a92;--c3:#565450;--c4:#33322f}
  #hx .vit.dA{--h:calc(var(--u)*2.15);--v:calc(var(--u)*.5)}#hx .vit.dA .oc{background:none;box-shadow:none;border-right:1px solid rgba(226,212,178,.28);box-sizing:border-box;z-index:1}
  #hx .vit.dA .b:is(.hp,.st,.arm){left:0;height:var(--h)}#hx .vit.dA .b.hp{top:0}#hx .vit.dA .b.st{top:calc(var(--h) + var(--v))}#hx .vit.dA .b.arm{top:calc((var(--h) + var(--v))*2)}
  #hx .vit.dA .b::before{background:var(--qf);box-shadow:var(--qs);clip-path:none}#hx .vit.dA .b:is(.hp,.st,.arm) .ca{inset:calc(var(--u)*.4) calc(var(--u)*.4) calc(var(--u)*.4) calc(var(--h) + var(--u)*.4);clip-path:none;background:rgba(0,0,0,.6);box-shadow:0 0 0 1px rgba(0,0,0,.6)}
  #hx .vit.dA .b.to{left:var(--h);height:calc(var(--u)*.9)}#hx .vit.dA .b.to .ca{clip-path:none;inset:2px}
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

  /* losango pintado: aro de latão gasto e a pintura dentro, sem a moldura oval dela */
  const los=(k,cor,c)=>'<div class="lz '+(c||'')+'" style="--g:'+cor+'"><b><b><b style="background-image:url(@DADOS@hud/'+k+'.jpg)"></b></b></b></div>';
  const EST={molhado:['molhado','90,150,220'],gelando:['frio','130,190,235'],sangrando:['sangue','200,40,30'],faminto:['fome','205,150,80'],sede:['sede','90,150,220'],doente:['doente','150,170,70'],furtivo:['furtivo','190,190,190'],envenenado:['envenenado','120,190,70'],imundo:['imundo','150,115,70'],calor:['calor','235,150,60'],quebrado:['quebrado','205,195,170'],exausto:['exausto','170,140,90']};
  const OCT={o1:'<path d="M12 21.6C5.2 16.2 1.8 12.6 1.8 8.300A5.5 5.5 0 0 1 12 5.4a5.5 5.5 0 0 1 10.2 2.9c0 4.300-3.4 7.900-10.2 13.300z"/><path d="M12 8.2c-2 2.600-2.9 4-2.9 5.5a2.9 2.9 0 0 0 5.8 0c0-1.500-.9-2.900-2.900-5.500z" fill="#15110e" opacity=".8"/>',
    o2:'<path d="M15.200.8L5 13.200h5.600L8.4 23.4 19.2 9.800h-6z"/>',
    o3:'<path d="M7.4 2.600L1.6 4.800.9 10.400l3.7 1.100.5 5.300.9 4.6c4 1.9 8 1.9 12 0l.9-4.600.5-5.3 3.700-1.100-.7-5.600-5.800-2.200C15.4 5 13.9 6.3 12 6.300S8.6 5 7.4 2.600z"/><path d="M12 7v15M5.2 16.6c4.3 1.7 9.3 1.7 13.6 0M7 12.4c1.8 1.3 3.7 1.1 5-.4 1.3 1.5 3.2 1.7 5 .4" fill="none" stroke="#15110e" stroke-width="1.1" opacity=".85"/>'};
  const oct=k=>'<div class="oc '+k+'"><svg viewBox="0 0 24 24">'+OCT[k]+'</svg></div>';
  const hx=document.createElement('div');hx.id='hx';
  hx.innerHTML='<div class="vit rec dA">'+['o1','o2','o3'].map(oct).join('')+[['hp','Vida'],['st','Fôlego'],['arm','Armadura']].map(([c,n])=>'<div class="b '+c+'" aria-label="'+n+'"><div class="ca"><u></u><i><s></s></i></div></div>').join('')+'<div class="est"></div></div>'+
    '<div class="obj2 vazio"><small>Objetivo</small><p></p></div>'+
    '<div class="cruz"><div class="mao" aria-label="Mão esquerda"><div class="sl e"></div><div class="sl s2 e2"></div><kbd></kbd></div><div class="mao" aria-label="Mão direita"><div class="sl d"></div><div class="sl s2 d2"></div><kbd></kbd></div><div class="mao" aria-label="Munição"><div class="sl mu"></div></div></div><div class="c2"><div class="cx" aria-label="Luz"><div class="sl c"></div><svg class="arde" viewBox="0 0 100 100" preserveAspectRatio="none"><path pathLength="100" d="M50 1H99V99H1V1H50"/></svg><kbd></kbd></div><div class="cx" aria-label="Cura"><div class="sl b"></div><kbd></kbd></div></div><div class="c4">'+'<div></div>'.repeat(4)+'</div><div class="mt" aria-label="Montaria"></div>'+
    '<div class="alm" aria-label="Lume"><img src="@DADOS@hud/saco.png" alt="" draggable="false"><b class="n"><span>0</span></b><button></button><small>Lume</small></div>';
  document.body.appendChild(hx);
  const $=s=>hx.querySelector(s),B={vit:$('.vit'),hp:$('.hp'),st:$('.st'),am:$('.arm'),est:$('.est'),ob:$('.obj2'),obp:$('.obj2 p'),c4:[...hx.querySelectorAll('.c4>div')],mt:$('.mt'),al:$('.alm'),alb:$('.alm b.n span'),als:$('.alm small')};
  const SL={mu:$('.sl.mu'),ar:$('.arde'),arp:$('.arde path'),c:$('.sl.c'),e:$('.sl.e'),d:$('.sl.d'),b:$('.sl.b'),e2:$('.e2'),d2:$('.d2')},KB=[...hx.querySelectorAll('.cruz kbd,.c2 kbd')],KI=['escudo','arma','tocha','curar'];
  /* recolher o Lume: fica guardado nas configurações */
  const bL=$('.alm button');let lmA='';const lumeCasa=()=>{const r=settings.lumeHud==='nada',k=(V8.tecla?V8.tecla('lumeRec'):'')||'',v=r+k;if(v===lmA)return;lmA=v;B.al.classList.toggle('rl',r);bL.innerHTML='<svg viewBox="0 0 24 24"><path d="'+(r?'M15 5l-7 7 7 7':'M9 5l7 7-7 7')+'"/></svg><kbd>'+k+'</kbd>';bL.setAttribute('aria-label',r?'Mostrar o Lume':'Recolher o Lume');};
  const lumeTroca=()=>{settings.lumeHud=settings.lumeHud==='nada'?'normal':'nada';persistSettings();lumeCasa();};bL.onclick=e=>{e.stopPropagation();lumeTroca();bL.blur();};bL.onmousedown=bL.onpointerdown=e=>e.stopPropagation();
  const barra=el=>({el,v:el.querySelector('i'),r:el.querySelector('u'),f:1,rv:1,t:0,w:0});
  const hp=barra(B.hp),st=barra(B.st),arm=barra(B.am);const gasto=(el,f)=>{el.classList.toggle('meio',f<.5&&f>=.25);el.classList.toggle('fim',f<.25);};
  const larg=(o,w)=>{w=Math.round(w);if(o.w!==w){o.el.style.width=w+'px';o.w=w;}};
  const enche=(o,f,dt)=>{f=Math.max(0,Math.min(1,f));if(f<o.f-.002)o.t=.6;o.f=f;o.v.style.transform='translateX('+(f*100-100).toFixed(2)+'%)';
    if(!o.r)return;if(o.rv<f)o.rv=f;else if((o.t-=dt)<=0)o.rv=Math.max(f,o.rv-dt*.45);o.r.style.transform='translateX('+(o.rv*100-100).toFixed(2)+'%)';};

  const tec=id=>V8.tecla?(V8.tecla(id)||'').replace(/^Seta /,'').replace(/^Clique do meio$/,'M3'):'';
  const slot=(el,k)=>{if(el.k===k.key)return;el.k=k.key;
    el.innerHTML='<div class="in">'+(k.img&&V8.img?V8.img(k.img):svg(k.ic))+(k.n!=null?'<em>'+k.n+'</em>':'')+(k.kbd?'<kbd>'+k.kbd+'</kbd>':'')+'</div>'+(k.du!=null?'<div class="du'+(k.du<.25?' fim':k.du<.5?' meio':'')+'"><i style="transform:scaleX('+k.du+')"></i></div>':'');
    el.classList.toggle('vz',!!k.vz);el.classList.toggle('aceso',!!k.aceso);};
  const ESC={pequeno:'Escudo pequeno',broquel:'Broquel',grande:'Escudo grande',torre:'Pavês'};
  let arV='',mtV='',c4V=[],almas=-1,hpA=1,bateT=0,ultSt=1,calmoT=0,estAnt='',objAnt='',objT=0,armaAnt='',armaT=0;
  let maoAnt='',maoT=4,maoF=false;const MAOS=[...hx.querySelectorAll('.cruz,.c2,.c4,.mt,.alm')];for(const e of MAOS)e.classList.add('rec');
  const estados=new Map();

  function tick(dt){if(!started||typeof player==='undefined')return;const p=player;
    /* vitais: crescem com o corpo */
    const U=innerHeight/900*(settings.uiScale||1);/* 100% é o corpo com que a pessoa nasceu: as três começam iguais, e só nível e item esticam cada uma */const c0=CLASSES[p.classe]&&CLASSES[p.classe].at,A0=c0&&V8.prog?V8.prog.doze(c0):null,B0=265,cem=(v,b)=>U*B0*Math.max(.7,Math.min(1.9,v/(b||v)));larg(hp,cem(p.maxHp,A0?V8.prog.vida(A0):110));larg(st,cem(p.maxSt,A0?V8.prog.folego(A0):100));
    const af=typeof armorDur!=='undefined'&&ARMORS[p.armor]?(armorDur[p.armor]??armorMaxDur(p.armor))/armorMaxDur(p.armor):1;larg(arm,cem(typeof armorMaxDur!=='undefined'&&ARMORS[p.armor]?armorMaxDur(p.armor):150,150));enche(arm,af,dt);gasto(B.am,af);
    const f=p.hp/p.maxHp;if(f<hpA-.004){bateT=.3;B.hp.classList.remove('bate');void B.hp.offsetWidth;B.hp.classList.add('bate');}hpA=f;enche(hp,f,dt);B.hp.classList.toggle('pouco',f<.25&&!p.dead);
    const sf=p.st/p.maxSt;enche(st,sf,dt);if(sf<.05&&ultSt>=.05){B.st.classList.remove('vazio');void B.st.offsetWidth;B.st.classList.add('vazio');}ultSt=sf;
    const acesa=p.torchOn||(V8.armaD||p.weapon)==='tochaArma';
    /* estados: pictograma sempre, palavra só quando acabou de aparecer */
    /* a lista, os limites e os efeitos moram em 89zzz-estados */const ES=V8.estados?V8.estados.agora():[],L=[...new Set(ES.map(e=>e.k))],nm=k=>ES.find(e=>e.k===k).nome.toLowerCase(),grave=k=>ES.some(e=>e.k===k&&e.grave);
    const now=performance.now();for(const k of L)if(!estados.has(k))estados.set(k,now);for(const k of[...estados.keys()])if(!L.includes(k))estados.delete(k);
    const chave=L.map(k=>k+(now-estados.get(k)<2600?'+':'')+(grave(k)?'!':'')).join();if(chave!==estAnt){estAnt=chave;
      B.est.innerHTML=L.map(k=>'<span class="'+(now-estados.get(k)<2600?'novo':'')+(grave(k)?' grave':'')+'" aria-label="'+k+'">'+los(...EST[k])+'<em>'+nm(k)+'</em></span>').join('');}
    /* fora de luta e inteiro, as barras se recolhem */
    const luta=(typeof lockTarget!=='undefined'&&lockTarget&&!lockTarget.dead)||p.atkT>0||p.blocking||(V8.perigo&&V8.perigo>0);
    if(luta||f<.999||sf<.98||acesa||L.length)calmoT=0;else calmoT+=dt;const md=settings.hudMode||'padrao';B.vit.classList.toggle('fora',calmoT>({imersivo:2,expandido:1/0}[md]||5));
    /* imersivo: as mãos também se recolhem; voltam na luta, no perigo e quando o que se leva muda */
    const m4=V8.maos4,lz=m4&&m4.luz(),cu=m4&&m4.cura();const mao=(V8.armaD||p.weapon)+(V8.cintoI|0)+(p.shieldType||'')+(V8.maoE||'')+(lz?lz.k+lz.on:'')+(cu?cu.k:'');if(mao!==maoAnt){maoAnt=mao;maoT=4;}else maoT-=dt;const fm=md==='imersivo'&&maoT<=0&&calmoT>2;if(fm!==maoF){maoF=fm;for(const e of MAOS)e.classList.toggle('fora',fm);}
    /* objetivo: acende quando muda, esmaece depois */
    const qt=document.getElementById('questTxt'),ot=(qt&&qt.textContent||'').trim();if(ot!==objAnt){objAnt=ot;objT=5;B.obp.textContent=ot;}/* o objetivo é o último da fila: espera a tela calar */const vez=!V8.fila||V8.fila.livre;if(vez)objT-=dt;B.ob.classList.toggle('vazio',!ot);B.ob.classList.toggle('calmo',objT<=0||!vez);
    /* losangos por função; o gasto só aparece quando preocupa */
    const wd=V8.armaD||p.weapon,w=WEAPONS[wd]||{},am=w.ammo?(p[w.ammo]|0):null,gas=id=>{if(typeof durability==='undefined'||durability[id]==null||typeof weaponMaxDur!=='function')return null;const f=Math.max(0,Math.min(1,durability[id]/weaponMaxDur(id)));return f<.5?f.toFixed(2):null;};
    const du=gas(wd);slot(SL.d,{key:'d'+wd+du,ic:'vazio',img:'w:'+wd,du});
    /* munição: só tem o que mostrar com arma que atira */const mk=w.ammo&&{arrows:'c:arrows',bolts:'c:bolts',stones:'c:stones'}[w.ammo]||null;SL.mu.classList.toggle('nada',!mk);slot(SL.mu,{key:'m'+mk+am,ic:'vazio',img:mk,n:mk?am:null,vz:!!mk&&am<=0});
    const s2=(el,k)=>{const n=!k;if(el.nd!==n){el.nd=n;el.classList.toggle('nada',n);}slot(el,{key:'2'+(k||''),ic:'vazio',img:k||null});},re=V8.eq&&V8.eq.reserva,mE=V8.maoEsq?V8.maoEsq():{};s2(SL.d2,re&&re!==wd&&ownedWeapons.has(re)?'w:'+re:null);s2(SL.e2,mE.outra);
    /* arma de duas mãos: a esquerda mostra a mesma arma, apagada, porque está ocupada */
    const sh=p.shieldType||'pequeno',me=V8.maoE,cede=!!mE.duas,de=me&&!cede?gas(me):null;SL.e.classList.toggle('nada',!me&&!cede&&sh==='nenhum');slot(SL.e,{key:'e'+(cede?'2'+wd:me||sh)+de,ic:'vazio',img:cede?'w:'+wd:me?'w:'+me:sh==='nenhum'?null:V8.escudos?'k:esc_'+sh:'s:'+sh,du:de});SL.e.classList.toggle('cede',cede);
    KB.forEach((b,i)=>{const t=tec(KI[i]);if(b.t!==t){b.textContent=b.t=t;b.classList.toggle('seta',/^[↑↓←→]$/.test(t));}});
    if(lz)slot(SL.c,{key:'l'+lz.k+lz.n+lz.on,ic:'tocha',img:lz.k,vz:lz.n<=0&&!lz.on,aceso:lz.on});
    {const cl=V8.consumo&&V8.consumo.luz,on=!!(lz&&lz.on)||wd==='tochaArma'&&p.torch>0,t=on?lz&&lz.k!=='w:tochaArma'&&cl&&V8.consumo.luzOn&&cl.s>0&&!p.torchOn?(cl.m0=Math.max(cl.m0||0,cl.s),cl.s/cl.m0):Math.min(1,(p.torch||0)/240):0,q=on?t.toFixed(3):'';if(arV!==q){arV=q;SL.ar.classList.toggle('on',on);SL.ar.classList.toggle('fim',on&&t<.15);if(on)SL.arp.style.strokeDashoffset=(100-t*100).toFixed(1);}}
    if(cu)slot(SL.b,{key:'c'+cu.k+cu.n,ic:'vazio',img:cu.k,n:cu.n,vz:cu.n<=0});
    const CT=V8.cinto;if(CT)B.c4.forEach((el,i)=>{const c=CT[i],n=c&&c.k?c.n():0,on=(V8.cintoT||0)>0&&(V8.cintoI|0)===i,q=(c&&c.k||'')+'|'+n+'|'+on;if(c4V[i]===q)return;c4V[i]=q;
      el.className=(c&&c.k?n>0?'':'fim':'nada')+(on?' on':'');el.innerHTML=(c&&c.k&&V8.img?V8.img(c.k)+'<em>'+n+'</em>':'')+'<kbd>'+(i+1)+'</kbd>';});
    /* montaria: apagada sem cavalo, metros quando ele está longe, acesa na sela */
    const M=V8.montaria,tem=M&&M.ok&&M.tipo&&!M.morto,dm=tem&&!M.montado?Math.round(Math.hypot(M.x-p.pos.x,M.z-p.pos.z)/5)*5:0,mv=(tem?1:0)+'|'+(tem&&M.montado?1:0)+'|'+(dm>10?dm:0);if(mv!==mtV){mtV=mv;B.mt.className='mt rec'+(tem?M.montado?' on':'':' nada')+(maoF?' fora':'');B.mt.innerHTML='<i></i>'+(dm>10?'<em>'+(dm>995?'longe':dm+' m')+'</em>':'')+'<kbd>O</kbd>';}
    /* almas */lumeCasa();
    if(p.souls!==almas){if(almas>=0&&p.souls>almas){B.al.classList.remove('ganha');void B.al.offsetWidth;B.al.classList.add('ganha');}almas=p.souls;B.alb.textContent=(p.souls|0).toLocaleString('pt-BR');}
    }
  let t0=performance.now();const loop=()=>{const n=performance.now();try{tick(Math.min(.1,(n-t0)/1000));}catch(e){if(!V8.hxErr){V8.hxErr=e;console.error('hud',e);}}t0=n;requestAnimationFrame(loop);};requestAnimationFrame(loop);
  V8.hud={tick,lume:lumeTroca,los:(k,c)=>EST[k]?los(...EST[k],c):''};
}
