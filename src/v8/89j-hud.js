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
  #soulsHud,#hud,#souls,#v8hud,#compass,#quest{display:none!important}
  #hx{position:fixed;inset:0;z-index:7;pointer-events:none;color:#e9e1cf;font:400 15px/1.3 Alegreya,serif;text-shadow:0 1px 2px rgba(0,0,0,.9);opacity:0;transition:opacity .4s}
  body.playing #hx{opacity:1}body.v8pag #hx,body.dlg #hx{opacity:0}
  #hx .rec{transition:opacity .8s}#hx .rec.fora{opacity:0}
  /* vitais */
  #hx .vit{position:absolute;left:34px;top:30px}
  #hx .med{position:absolute;left:0;top:-2px;width:64px;height:64px}
  #hx .med svg{width:64px;height:64px;filter:drop-shadow(0 1px 3px rgba(0,0,0,.9))}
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
  /* bússola */
  #hx .bus{position:absolute;left:50%;top:22px;width:440px;margin-left:-220px;height:30px;
    -webkit-mask-image:linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent);mask-image:linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent)}
  #hx .bus .lin{position:absolute;left:0;right:0;top:15px;height:1px;background:rgba(226,212,178,.32)}
  #hx .bus .r{position:absolute;top:0;left:0;height:30px;will-change:transform}
  #hx .bus .r b{position:absolute;top:0;width:24px;margin-left:-12px;text-align:center;font:600 12px Cinzel,serif;letter-spacing:.06em;color:#e9e1cf}
  #hx .bus .r b.c{font-size:14px;color:#f1e6c8}
  #hx .bus .r i{position:absolute;top:12px;width:1px;height:7px;background:rgba(226,212,178,.5)}
  #hx .bus .obj{position:absolute;top:9px;width:9px;height:9px;margin-left:-4.5px;transform:rotate(45deg);background:#d8b46a;box-shadow:0 0 6px rgba(216,180,106,.7)}
  #hx .bus .obj.lado{opacity:.55}
  #hx .busD{position:absolute;left:50%;top:52px;width:220px;margin-left:-110px;text-align:center;font-size:13px;color:#d8cdb2;letter-spacing:.02em}
  #hx .bus,#hx .busD{display:none}
  #hx .busD .tp{opacity:0;transition:opacity 1s;display:block}#hx .busD .tp.ve{opacity:.9}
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
  /* almas */
  #hx .alm{position:absolute;right:36px;bottom:36px;text-align:right;padding:6px 0 6px 70px;background:linear-gradient(90deg,transparent,rgba(4,3,3,.45))}
  #hx .alm b{display:block;font:400 22px/1 Cinzel,serif;letter-spacing:.04em;color:#ece4d1;text-shadow:0 1px 3px #000}
  #hx .alm b svg,#hx .alm .fio{display:none}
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

  const NS='http://www.w3.org/2000/svg';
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

  /* medalhão: anel de ferro com a lâmina ao centro */
  const FORJA='<filter id="hxF" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="1.1" result="b"/><feSpecularLighting in="b" surfaceScale="2.6" specularConstant=".7" specularExponent="22" lighting-color="#f0e8d8" result="sp"><feDistantLight azimuth="235" elevation="40"/></feSpecularLighting><feComposite in="sp" in2="SourceAlpha" operator="in" result="li"/><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3" result="n"/><feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.6 -.85" result="w"/><feComposite in="w" in2="SourceAlpha" operator="in" result="wa"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="wa"/><feMergeNode in="li"/></feMerge></filter>';
  const MED='<svg viewBox="0 0 64 64"><defs>'+FORJA+'<linearGradient id="hxA" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#a9b3b8"/><stop offset=".3" stop-color="#5c6b74"/><stop offset=".65" stop-color="#2c353a"/><stop offset="1" stop-color="#14191c"/></linearGradient>'+
    '<radialGradient id="hxV" cx=".5" cy=".38" r=".62"><stop offset="0" stop-color="#7a1d1f"/><stop offset=".55" stop-color="#3a0c0e"/><stop offset="1" stop-color="#120405"/></radialGradient><linearGradient id="hxR" x1=".2" y1="0" x2=".8" y2="1"><stop stop-color="#d8c59c"/><stop offset=".5" stop-color="#8a7550"/><stop offset="1" stop-color="#3a3022"/></linearGradient></defs>'+
    '<circle cx="32" cy="32" r="31" fill="#030202"/><g filter="url(#hxF)"><circle cx="32" cy="32" r="26.5" fill="none" stroke="url(#hxA)" stroke-width="8"/>'+
    Array.from({length:16},(_,i)=>{const a=i/16*Math.PI*2,c=Math.cos(a),s2=Math.sin(a);return '<path d="M'+(32+c*23.2).toFixed(2)+' '+(32+s2*23.2).toFixed(2)+'L'+(32+c*29.8).toFixed(2)+' '+(32+s2*29.8).toFixed(2)+'" stroke="#11161a" stroke-width="'+(i%4?1:2.2)+'"/>';}).join('')+'</g>'+
    '<circle cx="32" cy="32" r="22" fill="url(#hxV)" stroke="#030202" stroke-width="1.5"/><ellipse cx="27" cy="22" rx="11" ry="5" fill="rgba(255,225,215,.14)"/>'+
    '<g filter="url(#hxF)"><path d="M32 13.5c1.6 0 2.6 1 2.6 2.4v1.2c5.2 1.3 7.4 5.8 7.4 11.4v6.2l3.4 4.6H18.6l3.4-4.6v-6.2c0-5.6 2.2-10.1 7.4-11.4v-1.2c0-1.4 1-2.4 2.6-2.4z" fill="url(#hxR)" stroke="#120d08" stroke-width=".9"/><circle cx="32" cy="43.6" r="3.2" fill="url(#hxR)" stroke="#120d08" stroke-width=".9"/></g>'+
    '<path d="M6 25a27 27 0 0 1 30-19.6" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1"/></svg>';
  /* moldura da cruz: aço forjado com volume, gasto pelo ruído, cravos de bronze nas pontas, poços de obsidiana */
  const dia=(x,y,r)=>'M'+x+' '+(y-r)+'L'+(x+r)+' '+y+'L'+x+' '+(y+r)+'L'+(x-r)+' '+y+'Z';
  const crav=(x,y)=>'<g transform="translate('+x+' '+y+')"><path d="M0 -5 5 0 0 5 -5 0Z" fill="url(#hxB)" stroke="#060504"/><path d="M0 -5 -5 0 0 0Z" fill="rgba(255,240,215,.45)"/></g>';
  const MOLD='<svg class="moldura" viewBox="0 0 184 184"><defs><linearGradient id="hxS" x1=".1" y1="0" x2=".9" y2="1"><stop stop-color="#e3e8ea"/><stop offset=".22" stop-color="#a7b2b7"/><stop offset=".55" stop-color="#5c6b74"/><stop offset="1" stop-color="#262d31"/></linearGradient>'+
    '<linearGradient id="hxB" x1=".2" y1="0" x2=".8" y2="1"><stop stop-color="#d8c59c"/><stop offset=".45" stop-color="#8a7550"/><stop offset="1" stop-color="#2a231b"/></linearGradient><radialGradient id="hxW" cx=".42" cy=".36" r=".72"><stop stop-color="#241c19"/><stop offset=".7" stop-color="#0e0b0a"/><stop offset="1" stop-color="#040303"/></radialGradient>'+
    '<filter id="hxG" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 2.2 -1"/><feComposite in2="SourceAlpha" operator="in" result="p"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="p"/></feMerge></filter></defs>'+
    '<path d="'+dia(92,92,89)+'" fill="#060504"/><path filter="url(#hxG)" d="'+dia(92,92,87)+'" fill="url(#hxS)"/>'+
    '<path d="M5 92 92 5 179 92" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/><path d="M5 92 92 179 179 92" fill="none" stroke="#0b0d0e" stroke-width="1.2"/>'+
    [[92,51],[51,92],[133,92],[92,133]].map(([x,y])=>'<path d="'+dia(x,y,37.5)+'" fill="#060504"/><path d="'+dia(x,y,36)+'" fill="url(#hxW)"/><path d="M'+(x-36)+' '+y+'L'+x+' '+(y-36)+'L'+(x+36)+' '+y+'" fill="none" stroke="#000" stroke-opacity=".8" stroke-width="2.2"/><path d="M'+(x-35)+' '+(y+1)+'L'+x+' '+(y+36)+'L'+(x+35)+' '+(y+1)+'" fill="none" stroke="rgba(234,226,210,.13)" stroke-width="1"/>').join('')+
    '<path class="duA" d="M179.5 92 92 179.5" fill="none" stroke="#060504" stroke-width="5"/><path class="duF" d="M179 92 92 179" fill="none" stroke="#b0402f" stroke-width="3" pathLength="1" stroke-dasharray="1 1"/>'+
    '<path d="M4.5 92 92 179.5" fill="none" stroke="#060504" stroke-width="5"/><path d="M5 92 92 179" fill="none" stroke="#7a1d1f" stroke-width="3"/>'+
    crav(92,6)+crav(178,92)+crav(92,178)+crav(6,92)+
    '<g transform="translate(92 92)"><path d="M0 -7 7 0 0 7 -7 0Z" fill="url(#hxB)" stroke="#060504"/><path d="M0 -4.2 4.2 0 0 4.2 -4.2 0Z" fill="#973029"/><path d="M0 -4.2 -4.2 0 0 0Z" fill="#d09a90"/></g></svg>';
  const hx=document.createElement('div');hx.id='hx';
  hx.innerHTML='<div class="vit rec"><div class="b hp"><u></u><i></i></div><div class="b st"><u></u><i></i></div><div class="b arm"><i></i></div><div class="b to off"><i></i></div><div class="est"></div></div>'+
    '<div class="bus"><div class="lin"></div><div class="r"></div><div class="obj"></div></div><div class="busD"><span class="dist"></span><span class="tp"></span></div>'+
    '<div class="obj2 vazio"><small>Objetivo</small><p></p></div>'+
    '<div class="cruz"><div class="sl c"></div><div class="sl d"></div><div class="sl e"></div><div class="sl b"></div></div><div class="prox"><div class="in"></div></div>'+
    '<div class="nome"><div class="it"></div><div class="ar"></div></div>'+
    '<div class="alm"><b><svg viewBox=\"0 0 40 40\"><defs><radialGradient id=\"hxL\" cx=\".45\" cy=\".4\" r=\".6\"><stop offset=\"0\" stop-color=\"#f6f1e6\"/><stop offset=\".5\" stop-color=\"#b9c2c7\"/><stop offset=\"1\" stop-color=\"#4b555b\"/></radialGradient></defs><circle cx=\"20\" cy=\"20\" r=\"18.5\" fill=\"#070606\" stroke=\"url(#hxA)\" stroke-width=\"3\" filter=\"url(#hxF)\"/><g filter=\"url(#hxF)\"><path d=\"M26.5 12.5c-3.2-3.4-9.8-3.2-12.6 1.2-2.7 4.4-.3 10 4.6 10.4 4 .3 6.2-3.6 4-6.2-1.7-2-5.1-1-4.6 1.3\" fill=\"none\" stroke=\"url(#hxL)\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M10.5 25.5c3.4 4.8 11 6.2 16 2.2\" fill=\"none\" stroke=\"url(#hxL)\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></g></svg><span>0</span></b><span class="fio"></span><small></small></div>';
  document.body.appendChild(hx);
  const $=s=>hx.querySelector(s),B={vit:$('.vit'),hp:$('.hp'),st:$('.st'),to:$('.to'),am:$('.arm'),est:$('.est'),rosa:$('.bus .r'),obj:$('.bus .obj'),dist:$('.busD .dist'),tp:$('.busD .tp'),ob:$('.obj2'),obp:$('.obj2 p'),it:$('.nome .it'),ar:$('.nome .ar'),al:$('.alm'),alb:$('.alm b span'),als:$('.alm small')};
  const SL={c:$('.sl.c'),e:$('.sl.e'),d:$('.sl.d'),b:$('.sl.b')};
  const barra=el=>({el,v:el.querySelector('i'),r:el.querySelector('u'),f:1,rv:1,t:0,w:0});
  const hp=barra(B.hp),st=barra(B.st),to=barra(B.to),arm=barra(B.am);const gasto=(el,f)=>{el.classList.toggle('meio',f<.5&&f>=.25);el.classList.toggle('fim',f<.25);};
  const larg=(o,w)=>{w=Math.round(w);if(o.w!==w){o.el.style.width=w+'px';o.w=w;}};
  const enche=(o,f,dt)=>{f=Math.max(0,Math.min(1,f));if(f<o.f-.002)o.t=.6;o.f=f;o.v.style.transform='scaleX('+f.toFixed(4)+')';
    if(!o.r)return;if(o.rv<f)o.rv=f;else if((o.t-=dt)<=0)o.rv=Math.max(f,o.rv-dt*.45);o.r.style.transform='scaleX('+o.rv.toFixed(4)+')';};

  /* bússola: rosa com marcas a cada 15°, letras nos pontos cardeais e colaterais */
  const PX=2.2;/* pixels por grau */const NOMES={0:'N',45:'NE',90:'L',135:'SE',180:'S',225:'SO',270:'O',315:'NO'};
  {let h='';for(let k=-1;k<=1;k++)for(let a=0;a<360;a+=15){const x=(a+k*360)*PX;h+=NOMES[a]!=null?'<b class="'+(a%90?'':'c')+'" style="left:'+x+'px">'+NOMES[a]+'</b>':'<i style="left:'+x+'px"></i>';}B.rosa.innerHTML=h;}
  const tec=id=>V8.tecla?(V8.tecla(id)||'').replace(/^Seta /,'').replace(/^Clique do meio$/,'M3'):'';
  const slot=(el,k)=>{if(el.k===k.key)return;el.k=k.key;
    el.innerHTML='<div class="in">'+(k.img&&V8.img?V8.img(k.img):svg(k.ic))+(k.n!=null?'<em>'+k.n+'</em>':'')+(k.kbd?'<kbd>'+k.kbd+'</kbd>':'')+'</div>'+(k.du!=null?'<div class="du'+(k.du<.25?' fim':k.du<.5?' meio':'')+'"><i style="transform:scaleX('+k.du+')"></i></div>':'');
    el.classList.toggle('vz',!!k.vz);el.classList.toggle('aceso',!!k.aceso);};
  const ESC={pequeno:'Escudo pequeno',broquel:'Broquel',grande:'Escudo grande',torre:'Pavês'};
  let almas=-1,hpA=1,bateT=0,ultSt=1,calmoT=0,estAnt='',objAnt='',objT=0,armaAnt='',armaT=0,tpAnt='',tpT=0,yaw0=0;
  const estados=new Map();

  function tick(dt){if(!started||typeof player==='undefined')return;const p=player;
    /* vitais: crescem com o corpo */
    const U=innerHeight/900*(settings.uiScale||1);larg(hp,U*Math.min(460,150+p.maxHp*1.7));larg(st,U*Math.min(420,130+p.maxSt*1.5));
    const af=typeof armorDur!=='undefined'&&ARMORS[p.armor]?(armorDur[p.armor]??armorMaxDur(p.armor))/armorMaxDur(p.armor):1;larg(arm,U*170);enche(arm,af,dt);gasto(B.am,af);
    const f=p.hp/p.maxHp;if(f<hpA-.004){bateT=.3;B.hp.classList.remove('bate');void B.hp.offsetWidth;B.hp.classList.add('bate');}hpA=f;enche(hp,f,dt);B.hp.classList.toggle('pouco',f<.25&&!p.dead);
    const sf=p.st/p.maxSt;enche(st,sf,dt);if(sf<.05&&ultSt>=.05){B.st.classList.remove('vazio');void B.st.offsetWidth;B.st.classList.add('vazio');}ultSt=sf;
    const acesa=p.torchOn||p.weapon==='tochaArma';B.to.classList.toggle('off',!acesa);if(acesa){larg(to,innerHeight*.2);enche(to,(p.torch||0)/240,dt);}
    /* estados: pictograma sempre, palavra só quando acabou de aparecer */
    const L=[];if(p.wet>40)L.push('molhado');if(p.cold>60)L.push('gelando');if(p.bleed>0)L.push('sangrando');if(p.hunger<25)L.push('faminto');if(p.thirst<25)L.push('sede');if(V8.agachado)L.push('furtivo');
    const now=performance.now();for(const k of L)if(!estados.has(k))estados.set(k,now);for(const k of[...estados.keys()])if(!L.includes(k))estados.delete(k);
    const chave=L.map(k=>k+(now-estados.get(k)<2000?'+':'')).join();if(chave!==estAnt){estAnt=chave;
      B.est.innerHTML=L.map(k=>'<span class="'+(now-estados.get(k)<2000?'novo':'')+'">'+svg(k)+'<em>'+({sede:'com sede'}[k]||k)+'</em></span>').join('');}
    /* fora de luta e inteiro, as barras se recolhem */
    const luta=(typeof lockTarget!=='undefined'&&lockTarget&&!lockTarget.dead)||p.atkT>0||p.blocking||(V8.perigo&&V8.perigo>0);
    if(luta||f<.999||sf<.98||acesa||L.length)calmoT=0;else calmoT+=dt;B.vit.classList.toggle('fora',calmoT>5);
    /* bússola */
    const yaw=typeof camYaw==='number'?camYaw:p.yaw;let gr=((-(yaw)*180/Math.PI)%360+360+180)%360;/* 0 = norte (−z) */
    B.rosa.style.transform='translateX('+(220-(gr+360)*PX).toFixed(1)+'px)';
    let alvo=null;try{alvo=typeof compassTarget==='function'?compassTarget():null;}catch(e){}
    if(alvo&&p.zone==='vila'||alvo&&alvo.exit){const dx=alvo.x-p.pos.x,dz=alvo.z-p.pos.z,ga=((Math.atan2(dx,-dz)*180/Math.PI)+360)%360;let rel=((ga-gr+540)%360)-180;
      const lado=Math.abs(rel)>95;B.obj.classList.toggle('lado',lado);B.obj.style.display='';B.obj.style.left=(220+Math.max(-95,Math.min(95,rel))*PX).toFixed(1)+'px';const d=Math.hypot(dx,dz);B.dist.textContent=alvo.exit?'saída':d<8?'aqui':Math.round(d)+' m';}
    else{B.obj.style.display='none';B.dist.textContent='';}
    /* o tempo só aparece quando muda */
    const wx=document.getElementById('solarWx'),tpx=(wx&&wx.textContent)||'';if(tpx!==tpAnt){tpAnt=tpx;tpT=6;B.tp.textContent=tpx;}tpT-=dt;B.tp.classList.toggle('ve',tpT>0);
    /* objetivo: acende quando muda, esmaece depois */
    const qt=document.getElementById('questTxt'),ot=(qt&&qt.textContent||'').trim();if(ot!==objAnt){objAnt=ot;objT=5;B.obp.textContent=ot;}/* o objetivo é o último da fila: espera a tela calar */const vez=!V8.fila||V8.fila.livre;if(vez)objT-=dt;B.ob.classList.toggle('vazio',!ot);B.ob.classList.toggle('calmo',objT<=0||!vez);
    /* losango: ↑ arma · ← escudo · → munição · ↓ cinto (a tocha é uma coisa do cinto) */
    const w=WEAPONS[p.weapon]||{},am=w.ammo?(p[w.ammo]|0):null;
    SL.d.classList.toggle('nada',!w.ammo);if(w.ammo)slot(SL.d,{key:'c'+w.ammo+am+tec('municao'),ic:'vazio',img:w.ammo==='bolts'?'c:bolts':w.ammo==='arrows'?'c:arrows':'c:stones',n:am,vz:am===0,kbd:tec('municao')});
    const sh=p.shieldType||'pequeno';slot(SL.e,{key:'e'+sh+tec('escudo'),ic:'vazio',img:'s:'+sh,kbd:tec('escudo')});
    const du=typeof durability!=='undefined'&&durability[p.weapon]!=null&&typeof weaponMaxDur==='function'?Math.max(0,Math.min(1,durability[p.weapon]/weaponMaxDur(p.weapon))).toFixed(2):null;
    slot(SL.c,{key:'d'+p.weapon+du+tec('arma'),ic:'vazio',img:'w:'+p.weapon,kbd:tec('arma'),du});
    const CT=V8.cinto,ci=CT&&CT[V8.cintoI|0];
    if(ci){const n=ci.n(),nome=typeof ci.nome==='function'?ci.nome():ci.nome;const toc=ci.k==='w:tochaArma';slot(SL.b,{key:'b'+(ci.k||ci.id)+n+tec('usar')+(toc&&p.torchOn?1:0),ic:'vazio',img:ci.k,n:toc?null:n,vz:n<=0,aceso:toc&&p.torchOn,kbd:tec('usar'),du:toc?Math.min(1,(p.torch||0)/240).toFixed(2):null});
      const px=CT[((V8.cintoI|0)+1)%CT.length],pk=px&&px!==ci?px.k:'';const PX_=document.querySelector('#hx .prox .in');if(PX_.k!==pk){PX_.k=pk;PX_.innerHTML=pk&&V8.img?V8.img(pk):'';}
      const t=nome+(toc?'':'<small>×'+n+'</small>');if(B.it.t!==t)B.it.innerHTML=B.it.t=t;}
    /* o nome da arma aparece ao trocar, depois some */
    const an=(w.name||'')+(ESC[sh]?' · '+ESC[sh]:'');if(an!==armaAnt){armaAnt=an;armaT=5;B.ar.textContent=an;}armaT-=dt;B.ar.classList.toggle('calmo',armaT<=0&&!luta);
    /* almas */
    if(p.souls!==almas){if(almas>=0&&p.souls>almas){B.al.classList.remove('ganha');void B.al.offsetWidth;B.al.classList.add('ganha');}almas=p.souls;B.alb.textContent=(p.souls|0).toLocaleString('pt-BR');}
    const cs=(p.coins|0)+' cobres';if(B.als.t!==cs)B.als.textContent=B.als.t=cs;}
  let t0=performance.now();const loop=()=>{const n=performance.now();try{tick(Math.min(.1,(n-t0)/1000));}catch(e){if(!V8.hxErr){V8.hxErr=e;console.error('hud',e);}}t0=n;requestAnimationFrame(loop);};requestAnimationFrame(loop);
  V8.hud={tick};
}
