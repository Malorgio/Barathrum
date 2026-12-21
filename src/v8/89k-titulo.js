/* ---------- TELA DE TÍTULO À MODA DE DEMON'S SOULS ----------
   O mundo ao fundo quase apagado, névoa que passa devagar, o nome forjado em aço no centro, protagonista, com um lampejo que corre pelo metal; sem lema
   e, embaixo, um menu pequeno em versaletes: o item escolhido acende com uma faixa de luz
   quente, como no remake. Materiais do Carmesim (obsidiana, aço, bronze). */
{
  const NEV=(f,s)=>"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='520'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='"+f+"' numOctaves='4' seed='"+s+"' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .78 0 0 0 0 .76 0 0 0 0 .72 0 0 0 1.25 -.52'/%3E%3C/filter%3E%3Crect width='900' height='520' filter='url(%23n)'/%3E%3C/svg%3E\")";
  const css=document.createElement('style');css.textContent=`
  body #title{justify-content:center!important;align-items:center!important;text-align:center!important;padding:0 0 6vh!important;overflow:hidden;
    background:radial-gradient(ellipse 62% 46% at 50% 40%,rgba(5,4,4,.62),rgba(3,3,3,.95) 78%),linear-gradient(0deg,rgba(3,3,3,.96),transparent 42%)!important;
    -webkit-backdrop-filter:grayscale(.75) brightness(.7);backdrop-filter:grayscale(.75) brightness(.7)}
  body #title::before,body #title::after{content:'';position:absolute;inset:-10% -30%;pointer-events:none;z-index:-1;mix-blend-mode:screen}
  body #title::before{background:${NEV('.0042 .009',3)} 0 0/1800px 1040px;opacity:.12;-webkit-mask:radial-gradient(ellipse 80% 70% at 50% 65%,#000,transparent);mask:radial-gradient(ellipse 80% 70% at 50% 65%,#000,transparent);animation:tiNevoa 90s linear infinite}
  body #title::after{background:${NEV('.007 .015',11)} 0 0/1400px 800px;opacity:.08;animation:tiNevoa 60s linear infinite reverse}
  @keyframes tiNevoa{to{background-position:1800px 80px}}
  body #title>:not(#v8pe){position:relative}
  body #title .sub{display:none!important}
  body #title .logo{position:relative;font:400 clamp(72px,11.5vw,168px)/1 Cinzel,serif!important;letter-spacing:.03em!important;text-indent:0!important;margin:0!important;
    color:transparent!important;background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.85) 48%,transparent 56%) -60% 0/220% 100% no-repeat,
      linear-gradient(180deg,#fbf8f1 0%,#dfe2e0 18%,#9aa3a8 38%,#4e575d 50%,#c9c4b6 54%,#a8a291 70%,#5b554a 92%,#3a362f 100%);
    -webkit-background-clip:text;background-clip:text;-webkit-text-stroke:1.2px rgba(10,9,8,.7);text-shadow:none!important;
    filter:drop-shadow(0 -1px 0 rgba(255,255,255,.35)) drop-shadow(0 2px 0 #000) drop-shadow(0 4px 2px rgba(0,0,0,.9)) drop-shadow(0 18px 40px rgba(0,0,0,.95)) drop-shadow(0 0 60px rgba(167,178,183,.12));
    animation:tiLampejo 7s cubic-bezier(.45,0,.4,1) infinite}
  @keyframes tiLampejo{0%,62%{background-position:-60% 0,0 0}100%{background-position:160% 0,0 0}}
  body #title .rule{display:block!important;order:0;position:relative;width:min(640px,66vw)!important;height:14px!important;margin:26px auto 0!important;opacity:1!important;overflow:hidden;
    background:linear-gradient(90deg,transparent,#766448 22%,#a7b2b7 50%,#766448 78%,transparent) 50% 50%/100% 1px no-repeat!important}
  body #title .rule::before{display:block!important;content:''!important;position:absolute;left:50%;top:50%;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;transform:rotate(45deg);
    background:linear-gradient(135deg,#d09a90,#973029 45%,#43100f)!important;box-shadow:0 0 0 1px #060504,0 0 0 2.5px #8a7550,0 0 10px rgba(151,48,41,.6)}
  body #title .rule::after{display:block!important;content:''!important;position:absolute;top:50%;left:0;width:20%;height:1px;margin-top:-.5px;background:linear-gradient(90deg,transparent,#eae2d2,transparent)!important;animation:tiBrilho 9s cubic-bezier(.45,0,.4,1) infinite}
  @keyframes tiBrilho{0%,55%{transform:translateX(-100%)}100%{transform:translateX(600%)}}
  body #title .sub{font:italic 400 17px/1.3 Alegreya,serif!important;letter-spacing:.02em!important;text-indent:0!important;color:#aea493!important;margin:0!important;max-width:none!important;text-transform:none!important}
  body #title #menuNav{margin-top:7vh!important;gap:2px!important;padding:0!important;align-items:center!important}
  body #title .menuBtn.v8f,body #title #saveTools .saveBtn.v8f{font:400 15px/1 Cinzel,serif!important;letter-spacing:.24em!important;text-transform:uppercase!important;text-align:center!important;
    min-width:min(420px,80vw)!important;min-height:40px!important;padding:12px 24px!important;color:#9a9182!important;text-shadow:0 1px 3px #000!important;position:relative}
  body #title .menuBtn.v8f::before{display:block!important;content:''!important;position:absolute!important;inset:0!important;left:0!important;z-index:-1;opacity:0;transition:opacity .25s!important;
    background:radial-gradient(50% 60% at 50% 50%,rgba(234,226,210,.16),rgba(151,48,41,.16) 55%,transparent 80%)!important;-webkit-mask:none!important;mask:none!important;
    box-shadow:none!important;border-top:1px solid transparent;border-image:linear-gradient(90deg,transparent,rgba(183,162,124,.4),transparent) 1}
  body #title .menuBtn.v8f::after{display:none!important}
  body #title .v8f:hover,body #title .v8f:focus,body #title .v8f:focus-visible{color:#eae2d2!important;outline:none!important}
  body #title .v8f:hover::before,body #title .v8f:focus::before{opacity:1!important}
  body #title .menuBtn small{display:block;font:italic 400 13.5px/1.2 Alegreya,serif!important;letter-spacing:.02em!important;text-transform:none!important;color:#8f8676!important;margin-top:7px}
  body #title #saveTools{align-items:center!important}body #title #saveMsg{text-align:center!important;margin:14px auto 0!important}
  body #title .menuPanel{margin:0 auto!important;text-align:left!important;padding:26px 30px!important;background:linear-gradient(rgba(18,14,13,.9),rgba(11,9,8,.94))!important;
    box-shadow:0 0 0 1px #060504,0 0 0 3px #5c6b74,0 0 0 4px #060504,0 24px 48px -16px #000!important}
  body #title .menuPanel h3{text-align:center!important;font:400 26px/1.1 Cinzel,serif!important;letter-spacing:.12em!important;text-transform:uppercase!important}
  body #title.pn{background:radial-gradient(ellipse 70% 60% at 50% 45%,rgba(5,4,4,.8),rgba(3,3,3,.97) 80%)!important}
  #v8pe{left:0;right:0!important;justify-content:center;font:400 13px Alegreya Sans,sans-serif!important;letter-spacing:.08em;color:#7d7568!important}
  #v8pe .v8t{font-size:12px!important;padding:1px 6px!important;border-color:#40352a!important}
  `;document.head.appendChild(css);
}
