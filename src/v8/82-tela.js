/* ---------- V8.16 — HUD, MENU E PAUSA ----------
   Pedra escura, linha fina de bronze, brasa só no foco e no perigo.
   O sangue se mede no vidro; o resto do corpo fala por barra, desenho e palavra,
   e só aparece quando pesa. A bússola redesenha só quando a cabeça vira. */
{
  const clamp=V8.clamp,wrap=wrapAngle;
  const css=document.createElement('style');css.textContent=`
   :root{--osso:#e9e1d0;--texto:#c9c0ae;--nota:#a59b88;--bronze:#8f7a55;--ferro:#4a4038;--brasa:#c4512f;--perigo:#e8a27c;--v8esc:1;--v8op:1;--pedra:url(${V8_TEX['rock_wall_08_diff']})}
   #compass,#orbWrap,#vitalBars,#v8est{display:none!important}
   /* foco: brasa presa numa cunha de ferro. Vale para menu, pausa e ajustes */
   .v8f{position:relative;isolation:isolate;color:var(--texto)}
   .v8f::before{content:'';position:absolute;inset:0;left:-18px;z-index:-1;opacity:0;transition:opacity .14s;background:linear-gradient(90deg,rgba(150,52,30,.62),rgba(120,36,24,.20) 46%,transparent 86%);-webkit-mask:linear-gradient(transparent,#000 14%,#000 86%,transparent);mask:linear-gradient(transparent,#000 14%,#000 86%,transparent)}
   .v8f::after{content:'';position:absolute;left:-24px;top:12%;bottom:12%;width:7px;opacity:0;transition:opacity .14s;background:linear-gradient(#f2b36b,#c4512f);clip-path:polygon(0 0,100% 50%,0 100%)}
   .v8f:hover,.v8f:focus-visible,.v8f:focus-within{color:var(--osso);outline:none}.v8f:hover::before{opacity:.45}.v8f:focus::before,.v8f:focus-within::before,.v8f:focus::after,.v8f:focus-within::after{opacity:1!important}
   .v8fio{height:1px;border:0;margin:0;background:linear-gradient(90deg,var(--bronze),var(--ferro) 55%,transparent);opacity:.8}

   /* ---- HUD ---- */
   #v8hud{position:fixed;inset:0;z-index:5;pointer-events:none;font:400 18px/1.2 Alegreya,serif;color:#d6ccb6;text-shadow:0 1px 3px #000,0 0 10px #000;opacity:var(--v8op);transition:opacity .35s}
   body:not(.playing) #v8hud,body.v8pag #v8hud{opacity:0}body.v8pag #v8cinto,body.v8pag #prompt,body.v8pag #quest{visibility:hidden}
   #v8hud .esq{position:absolute;left:max(26px,env(safe-area-inset-left));bottom:max(22px,env(safe-area-inset-bottom));display:flex;align-items:flex-end;gap:20px;transform:scale(var(--v8esc));transform-origin:0 100%}
   #v8hud .esq::before{content:'';position:absolute;left:-70px;bottom:-60px;width:430px;height:220px;z-index:-1;opacity:0;transition:opacity 1.2s;background:radial-gradient(closest-side,rgba(4,3,3,.55),transparent)}#v8hud .esq.ve::before{opacity:1}
   #v8hud .orbe{position:relative;width:94px;height:94px;flex:none;transition:opacity 1.2s}
   #v8hud .vidro{position:absolute;inset:9px;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 36% 28%,rgba(92,86,80,.55),rgba(20,15,13,.80) 52%,#060404)}
   #v8hud .nivel{position:absolute;left:0;top:0;width:100%;height:100%;transform:translateY(0);transition:transform .7s cubic-bezier(.3,.8,.4,1)}
   #v8hud .onda{position:absolute;left:0;top:-9px;width:200%;height:10px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 10' preserveAspectRatio='none'%3E%3Cpath d='M0 5Q22 -1 45 5T90 5T135 5T180 5V10H0Z' fill='%23992622'/%3E%3Cpath d='M0 5Q22 -1 45 5T90 5T135 5T180 5' fill='none' stroke='%23dd6150' stroke-width='1.3'/%3E%3C/svg%3E") 0 0/100% 100%;animation:v8onda 7s linear infinite;transform-origin:50% 100%}
   #v8hud .sg{position:absolute;left:0;right:0;top:0;height:105%;background:linear-gradient(#992622,#6d1417 38%,#26060a)}
   #v8hud .lume{position:absolute;inset:11px;border-radius:50%;background:radial-gradient(ellipse 34% 20% at 35% 24%,rgba(255,250,240,.20),transparent),radial-gradient(circle,transparent 56%,rgba(0,0,0,.55) 72%)}
   #v8hud .aro{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 2px 5px rgba(0,0,0,.8))}
   #v8hud .orbe.bate .onda{animation-duration:.9s;height:20px;top:-18px}#v8hud .orbe.bate .vidro{animation:v8golpe .32s}#v8hud .orbe.cura .sg{animation:v8cura 1.1s}
   #v8hud .orbe.pouco .lume{animation:v8pulso 1.2s ease-in-out infinite}
   #v8hud .gota{position:absolute;left:50%;bottom:2px;width:6px;height:9px;margin-left:-3px;border-radius:50% 50% 50% 50%/70% 70% 34% 34%;background:#a52a25;opacity:0}#v8hud .orbe.sangra .gota{animation:v8gota 1.5s ease-in infinite}
   @keyframes v8onda{to{transform:translateX(-50%)}}@keyframes v8golpe{30%{transform:translate(-3px,2px)}65%{transform:translate(3px,-1px)}}@keyframes v8cura{40%{filter:brightness(1.7)}}
   @keyframes v8pulso{50%{box-shadow:inset 0 0 22px 5px rgba(214,70,46,.65)}}@keyframes v8gota{0%{opacity:0;transform:translateY(-5px) scale(.5)}30%{opacity:1}100%{opacity:0;transform:translateY(16px)}}
   #v8hud .lin{display:flex;flex-direction:column;gap:11px;padding-bottom:20px}
   #v8hud .n{display:flex;flex-direction:column;gap:6px;align-items:flex-start;color:#d2c8b2;font-size:19px;animation:v8ent2 .6s}#v8hud .n span:empty{display:none}
   #v8hud .n svg{display:none;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 1px 2px #000)}
   #v8hud .n u{display:block;position:relative;width:112px;height:5px;background:rgba(8,6,5,.78);border-top:1px solid rgba(143,122,85,.5);border-bottom:1px solid rgba(0,0,0,.6)}#v8hud .n u::after,#bossBar .bar::after,#targetHud .tbar::after{content:'';position:absolute;right:-8px;top:50%;width:6px;height:10px;margin-top:-5px;background:var(--bronze);clip-path:polygon(0 0,100% 50%,0 100%)}#v8hud .n[data-k=folego] u{width:190px}#v8hud .n u i{display:block;height:100%;transform-origin:0 50%;background:linear-gradient(90deg,#6d6351,#d3c5a1);transition:transform .25s linear}
   #v8hud .n.m{color:#e2c79b}#v8hud .n.m u i{background:linear-gradient(90deg,#7a5a2c,#d8a659)}
   #v8hud .n.g{color:var(--perigo)}#v8hud .n.g u i{background:linear-gradient(90deg,#7a2c1c,#dc7140)}
   @keyframes v8ent2{from{opacity:0;transform:translateX(-8px)}}
   #v8bus{position:absolute;left:50%;top:max(10px,env(safe-area-inset-top));width:560px;height:86px;transform:translateX(-50%) scale(var(--v8esc));transform-origin:50% 0;transition:opacity .9s}
   #v8bus::before{content:'';position:absolute;inset:-34px -60px -10px;z-index:-1;background:radial-gradient(closest-side,rgba(4,3,3,.50),transparent)}#v8bus canvas{width:560px;height:86px;display:block}
   #v8tempo{position:absolute;left:50%;top:86px;transform:translateX(-50%);display:flex;align-items:center;gap:9px;white-space:nowrap;font-size:17px;opacity:0;transition:opacity 1s}#v8tempo.ve{opacity:1}#v8tempo svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
   body #quest{top:max(26px,env(safe-area-inset-top))!important;right:max(48px,env(safe-area-inset-right))!important;left:auto!important;text-align:right!important;background:none!important;box-shadow:none!important}body #questTxt{font-size:calc(19px*var(--v8esc))!important;color:var(--osso)!important}
   body #prompt{font-size:calc(20px*var(--v8esc))!important;color:var(--osso)!important}#prompt kbd{border-color:var(--bronze)!important;border-bottom-width:2px!important}
   body.v8con #v8hud .esq::before,body.v8con #v8bus::before{background:rgba(0,0,0,.80)}body.v8con #v8bus::before{inset:-12px 0 0}body.v8con #v8hud .esq::before{left:-12px;bottom:-12px;width:calc(100% + 30px);height:calc(100% + 24px)}body.v8con #v8hud,body.v8con #v8hud .n{color:#fff}body.v8con #v8hud .n.g{color:#ffb48c}body.v8con #v8cinto div,body.v8con body #questTxt{color:#fff;background:rgba(0,0,0,.72)}
   body.v8cal *{animation-duration:.01ms!important;animation-iteration-count:1!important}body.v8cal #v8hud .onda,body.v8cal #v8hud .gota{animation:none!important}body.v8cal #v8hud .orbe.sangra .gota{opacity:1}
   body.touch #v8hud .esq{bottom:auto;top:max(14px,env(safe-area-inset-top));left:max(14px,env(safe-area-inset-left));align-items:flex-start;transform-origin:0 0;--v8esc:.74}body.touch #v8bus{display:none}body.touch #v8cinto{display:none!important}
   body[data-ab="0"] #v8hud{opacity:0!important}body[data-ab="1"] #v8hud .orbe,body[data-ab="1"] #v8bus,body[data-ab="2"] #v8bus{visibility:hidden}
   @media(max-width:900px){#v8bus{--v8esc:.72}}@media(max-height:620px){body #title .logo{font-size:52px!important}body #title .rule{margin:12px 0 10px!important}body #title #menuNav{margin-top:16px!important}body #title .menuBtn.v8f{min-height:38px!important;font-size:20px!important;padding:6px 60px 6px 0!important}body #title .menuBtn small{margin-top:3px;font-size:15px}#v8pe{bottom:10px}body #v8pausa .guarda{margin:8px 0 12px}body #v8pausa .o{min-height:40px;font-size:20px}}@media(max-height:560px){#v8hud .esq{--v8esc:.78}}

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

  /* ================= PEÇAS ================= */
  const S=p=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>';
  const I={frio:'M12 3v18M4 7.5l16 9M20 7.5l-16 9M9.5 4L12 6.5 14.5 4M9.5 20L12 17.5 14.5 20',fome:'M5 11h14c0 5-3 8-7 8s-7-3-7-8zM9 7.5C9 5.5 11 5.5 11 3.5M14 7.5c0-2 2-2 2-4',sede:'M8 3h8l-1 4v12a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V7zM9 13h6',sono:'M18 14a7 7 0 1 1-8-9 6 6 0 0 0 8 9z',folego:'M4 9c3-4 6-4 8 0s5 4 8 0M4 16c3-4 6-4 8 0s5 4 8 0',tocha:'M12 2c3 3 3.5 5 2 8h-4c-1.5-3-.5-4 2-8zM9.5 10h5L13 21h-2z',sangue:'M12 3c4 6 6 8.5 6 12a6 6 0 0 1-12 0c0-3.5 2-6 6-12z',doenca:'M12 4a6.5 6.5 0 0 1 4 11.5V19H8v-3.5A6.5 6.5 0 0 1 12 4zM9.5 11h.01M14.5 11h.01M11 19v2M13 19v2',peso:'M8 8a4 4 0 1 1 8 0M5 8h14l2 12H3z',agua:'M5 8c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 3-2M5 14c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 3-2',dor:'M4 12h4l2-5 4 10 2-5h4',quebra:'M5 19L17 7M14 4l6 6M9 8l3 3',veste:'M8 4l4 2 4-2 4 4-3 3v9H7v-9L4 8z',esconde:'M3 12s3-5 9-5 9 5 9 5M5 17L19 5',calor:'M12 3c3 4 5 6 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 1 1 1 2 2 2 1-2 0-5 1-8z',
    sol:'M12 8a4 4 0 1 1-.01 0M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.8 1.8M17.2 17.2L19 19M19 5l-1.8 1.8M6.8 17.2L5 19',estrela:'M12 4l1.5 6.5L20 12l-6.5 1.5L12 20l-1.5-6.5L4 12l6.5-1.5z',nevoa:'M3 8h13M6 12h15M3 16h11',vento:'M3 9h11a3 3 0 1 0-3-3M3 13h16a2.5 2.5 0 1 1-2.5 3M3 17h7',chuva:'M6 13a4 4 0 0 1 .5-8 5 5 0 0 1 9.5 1 3.5 3.5 0 0 1 1 7zM8 16l-1 4M12.5 16l-1 4M17 16l-1 4',raio:'M6 12a4 4 0 0 1 .5-8A5 5 0 0 1 16 5a3.5 3.5 0 0 1 1 7M13 10l-3 5h4l-3 6',lua:'M18 14a7 7 0 1 1-8-9 6 6 0 0 0 8 9z',teto:'M3 12l9-8 9 8M6 10v10h12V10'};
  const hud=document.createElement('div');hud.id='v8hud';hud.innerHTML='<div class="esq"><div class="orbe" role="img" aria-label="Vida"><div class="vidro"><div class="nivel"><div class="onda"></div><div class="sg"></div></div></div><div class="lume"></div><svg class="aro" viewBox="0 0 124 124"><defs><linearGradient id="v8fe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a39480"/><stop offset=".3" stop-color="#4f453c"/><stop offset=".7" stop-color="#241f1b"/><stop offset="1" stop-color="#75644f"/></linearGradient></defs><circle cx="62" cy="62" r="50" fill="none" stroke="url(#v8fe)" stroke-width="7"/><circle cx="62" cy="62" r="46.3" fill="none" stroke="#0a0706" stroke-width="1.4"/><circle cx="62" cy="62" r="54" fill="none" stroke="#0a0706" stroke-width="1.2"/><g fill="url(#v8fe)" stroke="#0a0706"><path d="M56 3h12l-6 14z"/><path d="M56 121h12l-6-14z"/><path d="M3 56v12l14-6z"/><path d="M121 56v12l-14-6z"/></g></svg><i class="gota"></i></div><div class="lin" role="status"></div></div><div id="v8bus"><canvas></canvas><div id="v8tempo"></div></div>';document.body.appendChild(hud);
  const q=s=>hud.querySelector(s),orbe=q('.orbe'),nivel=q('.nivel'),lin=q('.lin'),bus=q('#v8bus'),tempo=q('#v8tempo');

  /* ================= CORPO ================= */
  const GRAU=['',' ','m','g'],nv=(v,a,b,c)=>v<c?3:v<b?2:v<a?1:0;
  const BAR=[
    ['folego',p=>p.st/p.maxSt,v=>v<.16?2:v<.985?1:0,['','','sem fôlego','']],
    ['frio',p=>1-p.cold/100,v=>nv(v,.50,.32,.12),['','com frio','gelando','congelando']],
    ['fome',p=>p.hunger/100,v=>nv(v,.42,.26,.10),['','com fome','faminto','morrendo de fome']],
    ['sede',p=>p.thirst/100,v=>nv(v,.42,.26,.10),['','com sede','boca seca','morrendo de sede']],
    ['sono',p=>1-(p.fatigue||0)/100,v=>nv(v,.48,.32,.10),['','com sono','exausto','caindo de sono']],
    ['tocha',p=>p.torch/240,(v,p)=>p.torchOn||p.weapon==='tochaArma'?p.torch<20?3:p.torch<60?2:1:0,['','','tocha baixa','tocha no fim']]];
  const linhas={},visto={},novo={};let hpA=1,T=0,calmo=0,bateT=0,curaT=0;
  const linha=(k,so)=>{let e=linhas[k];if(!e){e=linhas[k]=document.createElement('div');e.dataset.k=k;e.innerHTML=S(I[k])+(so?'':'<u><i></i></u>')+'<span></span>';e.b=e.querySelector('i');e.s=e.querySelector('span');e.so=so;}return e;};
  const mostra=(k,g,txt,v,so)=>{const e=linha(k,so),c='n'+(so?' so':'')+(GRAU[g]&&g>1?' '+GRAU[g]:'');if(e.className!==c)e.className=c;if(e.s.textContent!==txt)e.s.textContent=txt;if(!so){const t='scaleX('+clamp(v,0,1).toFixed(3)+')';if(e.t!==t)e.b.style.transform=e.t=t;}return e;};
  const poe=L=>{let i=0;for(const e of L){if(lin.children[i]!==e)lin.insertBefore(e,lin.children[i]||null);i++;}while(lin.children.length>i)lin.lastChild.remove();};
  function corpo(dt){const p=player,m=settings.hudMode||'padrao',f=clamp(p.hp/p.maxHp,0,1);
    if(f<hpA-.004){bateT=.6;calmo=0;}else if(f>hpA+.004)curaT=1;hpA=f;bateT-=dt;curaT-=dt;const perigo=enemies.some(e=>!e.dead&&!e.prey&&e.zone===p.zone&&e.pos.distanceTo(p.pos)<14)||p.atkT>0||p.hurtT>0;calmo=perigo?0:calmo+dt;
    const y='translateY('+((1-f)*100).toFixed(1)+'%)';if(nivel.t!==y)nivel.style.transform=nivel.t=y;
    const c='orbe'+(bateT>0?' bate':'')+(curaT>0&&bateT<=0?' cura':'')+(f<.3?' pouco':'')+(p.bleed>0?' sangra':'');if(orbe.className!==c)orbe.className=c;
    const o=m==='expandido'||perigo||f<.6||p.bleed>0?1:m==='imersivo'?(f<.97?.8:calmo>4?0:.6):f<.97?1:calmo>6?0:.9;if(orbe.o!==o)orbe.style.opacity=orbe.o=o;
    const L=[],min=m==='expandido'?0:m==='imersivo'?2:1;
    for(const[k,v,g,n]of BAR){const x=v(p),q=g(x,p);if(k==='folego'?q>0||m==='expandido':k==='tocha'?q>=(m==='expandido'?1:2):q>=min)L.push([q,mostra(k,Math.max(q,0),n[q],x)]);}
    for(const[k,t,g]of V8.estados()){if('frio fome sede sono'.includes(k)||m==='imersivo'&&!g)continue;L.push([g?3:1,mostra(k,g?3:1,t,0,true)]);}
    /* o fôlego fica sempre embaixo, perto do globo; o mais grave vem logo acima */
    const b=L.filter(a=>a[1].dataset.k==='folego'),tudo=L.filter(a=>a[1].dataset.k!=='folego').sort((a,c)=>a[0]-c[0]);
    /* uma queixa por vez: a mais grave. A que acabou de piorar aparece junto por seis segundos */
    for(const[g,e]of tudo){const k=e.dataset.k;if(g>(visto[k]||0))novo[k]=6;visto[k]=g;}for(const k in visto)if(!tudo.some(a=>a[1].dataset.k===k))visto[k]=0;for(const k in novo)if((novo[k]-=dt)<=0)delete novo[k];
    const pior=tudo[tudo.length-1],rec=tudo.filter(a=>a!==pior&&novo[a[1].dataset.k]).slice(-1),r=m==='expandido'?tudo.slice(-8):pior?[pior,...rec]:[];poe([...b,...r].map(a=>a[1]));
    V8.emPaz=o===0&&!r.length;const es=orbe.parentNode;if(es.ve!==!V8.emPaz){es.ve=!V8.emPaz;es.classList.toggle('ve',es.ve);}if(hud.pz!==V8.emPaz){hud.pz=V8.emPaz;document.body.classList.toggle('v8paz',V8.emPaz);}}

  /* ================= BÚSSOLA, SOL E TEMPO ================= */
  const cv=q('canvas'),g=cv.getContext('2d'),W=560,H=86;let dpr=0,ultB=9,ultK='',busO=-1,viraT=3,fonte=false;document.fonts.load('17px Cinzel').then(()=>{fonte=true;ultK='';});
  const P2=s=>new Path2D(s),PD={fogo:P2('M0-11C5-5 7-2 7 3A7 7 0 0 1-7 3C-7 0-5-2-4-4-2-2-2 0-1 0 1-3-1-7 0-11Z'),igreja:P2('M-9 10V0L0-8 9 0V10M0-8V-15M-3-12H3M-3 10V5A3 3 0 0 1 3 5V10'),casa:P2('M-10 2L0-7 10 2M-7 0V10H7V0'),taverna:P2('M-7-6H4V10H-7ZM4-2H8V5H4M-3-10Q-1-8-3-6M1-10Q3-8 1-6'),balanca:P2('M0-9V10M-5 10H5M-9-6H9M-9-6L-12 2H-6ZM9-6L6 2H12Z'),cruz:P2('M0-9V10M-5-4H5M-8 10H8'),agua:P2('M-10-2Q-5-7 0-2T10-2M-10 5Q-5 0 0 5T10 5'),bigorna:P2('M-10-5H8Q6 0 2 1V6H6V10H-6V6H-2V1Q-8 1-10-5Z'),torre:P2('M-7 10V-6H-9V-11H-5V-8H-2V-11H2V-8H5V-11H9V-6H7V10Z'),pedras:P2('M-10 10L-9-6-4-7-3 10M3 10L4-9 9-8 10 10M-9-6L9-8'),arvore:P2('M0 10V2M0-11L7 2H-7ZM-5 2'),pico:P2('M-11 9L-2-9 3 0 6-4 12 9M-5-3L-2-1 1-4'),sino:P2('M0-9C7-9 6 2 9 8H-9C-6 2-7-9 0-9ZM0-9V-13M-2 11H2')};
  const TIPO={fogueira:'fogo',poco:'agua',capela:'igreja',igreja:'igreja',cripta:'cruz',catedral:'torre',mina:'pico',plantacao:'casa',lago:'agua',celeiro:'casa',ferreiro:'bigorna',bosque:'arvore',campos:'casa',castelo:'torre',floresta:'arvore',montanha:'pico',vale:'agua',covil:'pico',circulo:'pedras',taverna:'taverna',mercado:'balanca',cemiterio:'cruz',cabana:'casa',vila:null};V8.lugarTipo=TIPO;
  const lug=[...COMPASS_POIS.map(([id,,x,z])=>({id,x,z})),...PLACES.filter(p=>!COMPASS_POIS.some(c=>c[0]===p.id))];V8.lugaresBussola=lug;
  const som='#0a0706';
  function bussola(dt){
    const b=Math.atan2(Math.sin(camYaw),-Math.cos(camYaw)),tg=compassTarget(),p=player.pos,h=dayCycle.hour;if(Math.abs(wrap(b-ultB))>.004)viraT=3;else viraT-=dt;
    const m=settings.hudMode||'padrao',o=m==='expandido'?1:viraT>0?.85:m==='imersivo'?0:.42;if(o!==busO)bus.style.opacity=busO=o;
    const k=(b*250|0)+','+(p.x*1.5|0)+','+(p.z*1.5|0)+','+(h*12|0)+(tg?tg.x+','+tg.z:'')+player.zone+knownPlaces.size;if(k===ultK||o===0)return;ultK=k;ultB=b;
    const d=Math.min(2,(devicePixelRatio||1)*Math.max(1,settings.uiScale||1));if(d!==dpr){dpr=d;cv.width=W*d;cv.height=H*d;}g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);g.lineCap=g.lineJoin='round';
    const arc=2.1,X=r=>W/2+r/(arc/2)*(W/2-18),al=x=>clamp(1-Math.pow(Math.abs(x-W/2)/(W/2),2.6),0,1);
    /* arco do dia */const G=g.createLinearGradient(90,0,W-90,0);G.addColorStop(0,'rgba(217,205,176,0)');G.addColorStop(.25,'rgba(217,205,176,.5)');G.addColorStop(.75,'rgba(217,205,176,.5)');G.addColorStop(1,'rgba(217,205,176,0)');
    if(player.zone==='vila'){g.strokeStyle=G;g.lineWidth=1;g.beginPath();g.moveTo(120,42);g.quadraticCurveTo(W/2,-14,W-120,42);g.stroke();const dia=h>=5.6&&h<=18.9,f=clamp(dia?(h-5.6)/13.3:((h+24-18.9)%24)/10.7,0,1),u=1-f,sx=u*u*120+2*u*f*W/2+f*f*(W-120),sy=u*u*42+2*u*f*-14+f*f*42;
      g.shadowColor=som;g.shadowBlur=3;g.fillStyle=dia?'#f0d9a0':'#e3dccb';g.beginPath();if(dia)g.arc(sx,sy,5,0,7);else{g.arc(sx,sy,6,-1.9,1.9);g.quadraticCurveTo(sx+2.6,sy,sx+Math.cos(-1.9)*6,sy+Math.sin(-1.9)*6);}g.fill();if(dia){g.strokeStyle='#f0d9a0';g.lineWidth=1;for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(sx+Math.cos(a)*7.5,sy+Math.sin(a)*7.5);g.lineTo(sx+Math.cos(a)*10,sy+Math.sin(a)*10);g.stroke();}}}
    g.shadowColor=som;g.shadowBlur=4;const G2=g.createLinearGradient(14,0,W-14,0);G2.addColorStop(0,'rgba(217,205,176,0)');G2.addColorStop(.3,'rgba(217,205,176,.7)');G2.addColorStop(.7,'rgba(217,205,176,.7)');G2.addColorStop(1,'rgba(217,205,176,0)');g.strokeStyle=G2;g.lineWidth=1.2;g.beginPath();g.moveTo(14,48);g.lineTo(W-14,48);g.stroke();
    g.fillStyle='#e8dcc0';g.beginPath();g.moveTo(W/2-6,48);g.lineTo(W/2,56);g.lineTo(W/2+6,48);g.fill();
    g.textAlign='center';g.font='400 18px Cinzel';for(let i=0;i<16;i++){const r=wrap(i*Math.PI/8-b);if(Math.abs(r)>arc/2)continue;const x=X(r),a=al(x);if(i%4===0){g.globalAlpha=a;g.fillText('NLSO'[i/4],x,74);}else{g.globalAlpha=a*.55;g.strokeStyle='#d9cdb0';g.beginPath();g.moveTo(x,48);g.lineTo(x,i%2?52:55);g.stroke();}}
    const marca=(x,z,t,cor,e,op,preso)=>{let r=wrap(Math.atan2(x-p.x,-(z-p.z))-b);if(Math.abs(r)>arc/2-.06){if(!preso)return;r=Math.sign(r)*(arc/2-.07);}const px=X(r);g.save();g.translate(px,66);g.scale(e,e);g.globalAlpha=op*(preso?1:al(px));g.strokeStyle=cor;g.lineWidth=1.4/e;g.stroke(PD[t]);g.restore();};
    const dentro=player.zone!=='vila';if(!dentro){const L=[];for(const l of lug){const t=TIPO[l.id];if(!t||!(knownPlaces.has(l.id)||l.id==='mercado'||l.id==='igreja'||l.id==='fogueira'))continue;const D=Math.hypot(l.x-p.x,l.z-p.z);if(D<9||D>170)continue;const r=wrap(Math.atan2(l.x-p.x,-(l.z-p.z))-b);if(Math.abs(r)>arc/2)continue;L.push([D,X(r),l,t]);}L.sort((a,c)=>a[0]-c[0]);const us=tg?[X(clamp(wrap(Math.atan2(tg.x-p.x,-(tg.z-p.z))-b),-arc/2+.07,arc/2-.07))]:[];for(const[D,x,l,t]of L){if(us.some(u=>Math.abs(u-x)<30))continue;us.push(x);marca(l.x,l.z,t,'#e8dfc9',clamp(1.05-D/260,.62,1),clamp(1.05-D/190,.32,.9));}}
    if(tg){const D=Math.hypot(tg.x-p.x,tg.z-p.z);marca(tg.x,tg.z,'sino','#eaa066',clamp(1.25-D/400,.80,1.2),clamp(1.15-D/900,.75,1),true);}g.globalAlpha=1;g.shadowBlur=0;}
  updateCompass=function(dt){if(started)bussola(dt);};updateVitalHud=function(){};
  const CEU={nevoa:'nevoa',vento:'vento',chuva:'chuva',tempestade:'raio',neve:'frio',noite:'lua',limpo:'sol',calma:'sol'};let tK='',tT=0;
  function ceu(dt){const in_=player.zone!=='vila',n=dayCycle.daylight<.25,k=in_?'teto':n&&/limpo|calma/.test(weather.kind)?'estrela':CEU[weather.kind]||'nevoa',K=player.zone+weather.kind+(n?1:0)+season().id;if(K!==tK){tK=K;tempo.innerHTML=S(I[k])+'<span>'+(in_?'sob teto':weatherLabel())+', '+season().name.replace('estação das ','tempo das ')+'</span>';tT=6;tempo.classList.add('ve');}else if(tT>0&&(tT-=dt)<=0)tempo.classList.remove('ve');}

  /* ================= AJUSTES: valem na hora ================= */
  const aplica=()=>{const r=document.documentElement.style,b=document.body.classList;r.setProperty('--v8esc',settings.uiScale||1);r.setProperty('--v8op',settings.hudOpacity??1);b.toggle('v8con',!!settings.contrast);b.toggle('v8cal',!!settings.reduceMotion);const G=document.getElementById('grainFx');if(G)G.style.display=settings.reduceMotion?'none':'';if(ambMaster)ambMaster.gain.value=settings.volume;hud.style.opacity='';ultK='';};V8.aplicaHud=aplica;aplica();
  let pT=0,pag=false;const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);const p=!!V8.tela()||narration.active||player.dead;if(p!==pag){pag=p;document.body.classList.toggle('v8pag',p);}if(p)return;ceu(dt);if((T-=dt)<=0){T=.1;corpo(.1);}};
  /* aberta a página, o relógio do jogo pode parar: o HUD some mesmo assim */
  setInterval(()=>{if(!started)return;const p=!!V8.tela()||narration.active||player.dead;if(p!==pag){pag=p;document.body.classList.toggle('v8pag',p);}},120);

  const QL=['auto','m1','baixa','media','alta'],QN=['automática','para o M1','baixa','média','alta'],MD=['imersivo','padrao','expandido'],MN=['Imersivo','Padrão','Expandido'];
  const AJ=[['h','Imagem'],
    ['Qualidade','automática ajusta sozinha para o M1 não esquentar',()=>QL.indexOf(settings.quality),v=>{settings.quality=QL[v];applyQuality();},0,4,1,v=>QN[v]],
    ['Campo de visão','mais largo mostra mais e aproxima menos',()=>V8.cmd.fov,v=>{V8.cmd.fov=v;},50,80,1,v=>v+' graus'],
    ['h','Som'],
    ['Volume','tudo o que se ouve no vale',()=>settings.volume,v=>{settings.volume=v;},0,1,.05,v=>v?Math.round(v*100)+' em 100':'mudo'],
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
  const quando=d=>{const w=d.world||{},h=w.dayHour??d.dayHour??12,f=h<5?'de madrugada':h<8?'ao amanhecer':h<12?'de manhã':h<17?'à tarde':h<19.5?'ao anoitecer':'à noite',z=d.player.zone;let l='';if(z!=='vila')l=ZONES[z].name;else{let m=1e9;for(const p of[...PLACES,{id:'lagoa',name:'a Lagoa da Revelação',x:-67,z:150}]){const D=Math.hypot(p.x-d.player.x,p.z-d.player.z);if(D<m){m=D;l=p.name;}}if(m>34)l='a estrada, longe de tudo';}l=l.charAt(0).toUpperCase()+l.slice(1);return'Dia '+(w.gameDay||1)+', '+f+'. '+l+'.';};V8.quandoSave=quando;
  const _rt=refreshTitleSaveUI;refreshTitleSaveUI=function(){_rt();const d=readSave(),c=$('continueBtn');if(d){let t='';try{t=quando(d);}catch(e){}c.innerHTML='Continuar<small>'+t+'</small>';}if(!newGameArmed)$('startBtn').textContent='Novo jogo';};refreshTitleSaveUI();
  const pri=()=>{if(!started&&!document.querySelector('.menuPanel.open')&&!V8.tela()){const b=nav.querySelector('.menuBtn:not([hidden])');if(b&&b.offsetParent)b.focus({preventScroll:true});}};setTimeout(pri,60);setTimeout(pri,900);
  tit.addEventListener('pointerover',e=>{const b=e.target.closest&&e.target.closest('.v8f');if(b&&e.pointerType==='mouse'&&b.focus&&b.tagName==='BUTTON')b.focus({preventScroll:true});});

  /* ================= PAUSA: diz a verdade sobre o que está guardado ================= */
  let guardado=0;const _sg=saveGame;saveGame=function(){const ok=_sg();if(ok)guardado=performance.now();return ok;};
  const desde=()=>{if(!guardado)return'';const s=(performance.now()-guardado)/1000;return s<8?'agora há pouco':s<90?'há '+Math.round(s)+' segundos':'há '+Math.round(s/60)+' minutos';};
  V8.montaPausa=(pa,{fecha,comandos,sons})=>{const pode=saveGame()!==false;pa.innerHTML='<div class="cx"><h2>O vale espera</h2><div class="v8fio" style="margin-top:16px"></div><div class="guarda" role="status"></div></div>';const c=pa.firstChild,gd=c.querySelector('.guarda');gd.textContent=pode?'Tudo guardado até este instante.':'Aqui o jogo não guarda. '+(guardado?'O último save foi '+desde()+'.':'Ainda não há nada guardado.');
    const op=(t,f)=>{const b=document.createElement('button');b.className='o v8f';b.textContent=t;b.onclick=f;c.appendChild(b);return b;};op('Continuar',fecha).focus();if(V8.pausaMais)V8.pausaMais(op);op('Configurações',sons);op('Comandos',comandos);let certo=false;const s=op('Voltar ao título',()=>{if(saveGame()!==false){location.reload();return;}if(certo){location.reload();return;}certo=true;s.textContent=guardado?'Sair e perder o que fez desde então':'Sair e perder este começo';gd.textContent=guardado?'O que você fez depois do último save, '+desde()+', se perde. Aperte de novo para sair.':'Nada disto foi guardado. O começo terá de ser refeito. Aperte de novo para sair.';});c.addEventListener('pointerover',e=>{const b=e.target.closest('.o');if(b)b.focus({preventScroll:true});});};
  V8.montaAjustes=(pa,volta)=>{pa.innerHTML='<div class="cx l"><h2>Configurações</h2><div class="v8fio"></div><div id="v8cl"></div><button class="o v8f" id="v8volta">Voltar</button></div>';ajustes(pa.querySelector('#v8cl'));pa.querySelector('#v8volta').onclick=volta;pa.querySelector('input').focus();};
}
