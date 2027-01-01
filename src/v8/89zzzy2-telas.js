/* ---------- INTERFACE NOVA: PEÇAS E MEDIDAS (prévia aprovada por Felipe em 01/01/2027) ----------
   Um desenho só para inventário, loja e barra de atalhos. As telas usam classes próprias (.tl), que as
   camadas antigas não alcançam; por isso aqui quase não há !important, a não ser contra as regras gerais de
   #equipBox e #marketBox. Medidas em 1440×900, escaladas por --b-escala. Números e cores: docs/DESIGN-SYSTEM.md.
   Peças: .ca casa de item (.v vazia, .s escolhida, fitas .xd direita .xe esquerda .xc cinto .xw vestido),
   .fi ficha, .bt botão de ação, .ab abas, .v8conf janela pequena (V8ui.pergunta). */
(function () {
  const st = document.createElement('style');
  st.id = 'interface-telas';
  st.textContent = `
:root{--n-osso:#ece3d0;--n-claro:#f4ecdb;--n-t2:#c9bea8;--n-t3:#a0957f;--n-off:#6b6255;--n-ouro:#c69a5b;--n-mau:#d9806f;--n-bom:#9cc18a;--n-fio:rgba(206,178,126,.34)}
body #equip:has(.tl),body #market:has(.tl){padding:0!important;background:radial-gradient(120% 90% at 50% 42%,rgba(12,9,7,.3),rgba(7,6,5,.78))!important;-webkit-backdrop-filter:blur(9px) brightness(.5) saturate(.65)!important;backdrop-filter:blur(9px) brightness(.5) saturate(.65)!important}
html body #equip #equipBox:has(.tl),html body #market #marketBox:has(.tl){position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;transform:none!important;overflow:hidden!important;display:flex!important;align-items:center;justify-content:center;background:none!important;border:0!important;box-shadow:none!important}
body #equipBox:has(.tl)>:not(#equipList){display:none!important}
body #equipList:has(.tl){display:block!important;margin:0!important;padding:0!important;width:auto!important;max-width:none!important;max-height:none!important;overflow:visible!important}
body:has(#equip.open) #hx,body:has(#market.open) #hx{display:none!important}

.tl{position:relative;flex:none;width:1440px;height:900px;zoom:var(--b-escala,1);color:var(--n-osso);font:400 17px/24px var(--b-f-serif);text-align:left;letter-spacing:0;user-select:none;-webkit-user-select:none}
.tl *{box-sizing:border-box;font-variant-numeric:lining-nums!important}
.tl>*{position:absolute}
html body .tl h2{left:131px;top:54px;margin:0!important;padding:0!important;border:0!important;font:400 38px/44px var(--b-f-serif)!important;letter-spacing:0!important;text-transform:none!important;text-indent:0!important;color:#f2ead9!important;white-space:nowrap}
.tl .gr{left:131px;top:125px;display:grid;grid-template-columns:repeat(6,92px);grid-auto-rows:92px;gap:9px}
.tl .ci{left:131px;top:755px;display:flex;gap:9px}
.tl .ca{all:unset;box-sizing:border-box;position:relative;display:block;flex:none;width:92px;height:92px;cursor:pointer;touch-action:none;background:linear-gradient(160deg,rgba(30,25,20,.72),rgba(9,8,7,.82) 55%);box-shadow:inset 0 0 0 1px rgba(206,178,126,.16),inset 0 2px 7px rgba(0,0,0,.75),0 1px 0 rgba(255,235,200,.04);transition:box-shadow var(--b-d-rapido)}
.tl .ca.v{cursor:default;background:rgba(8,7,6,.34);box-shadow:inset 0 0 0 1px rgba(206,178,126,.08),inset 0 2px 6px rgba(0,0,0,.45)}
.tl .ca img{position:absolute;inset:7%;width:86%;height:86%;object-fit:contain;pointer-events:none;filter:brightness(1.18) drop-shadow(0 3px 4px rgba(0,0,0,.75))}
.tl .ca:not(.v):hover{box-shadow:inset 0 0 0 1px rgba(229,201,143,.55),inset 0 2px 7px rgba(0,0,0,.6)}
.tl .ca.s,.tl .ca:not(.v):focus-visible{background:radial-gradient(circle at 50% 45%,rgba(120,92,56,.55),rgba(24,18,12,.9) 78%);box-shadow:inset 0 0 0 2px #f0dfb9,0 0 24px rgba(224,178,104,.24);outline:none}
.tl .ca:not(.v):active img{transform:translateY(1px)}
.tl .ca em{position:absolute;right:8px;bottom:5px;font:600 16px/18px var(--b-f-num);font-style:normal;font-variant-numeric:lining-nums;color:#f3ead6;text-shadow:0 0 3px #000,0 1px 2px #000,0 0 6px #000;z-index:2;pointer-events:none}
.tl .ca em.mau{color:#e28c7c}.tl .ca em.q{top:5px;bottom:auto;font-size:14px;line-height:16px;color:var(--n-t2)}
.tl .ca.ap img{opacity:.38}
.tl .ca i{position:absolute;z-index:2;pointer-events:none;background:linear-gradient(#e9c98a,#a8783c);box-shadow:0 0 6px rgba(224,170,90,.45)}
.tl .ca .xd{right:0;top:14px;bottom:14px;width:3px}.tl .ca .xe{left:0;top:14px;bottom:14px;width:3px}.tl .ca .xc{bottom:0;left:14px;right:14px;height:3px}.tl .ca .xw{top:0;left:14px;right:14px;height:3px}
.tl .ca u{position:absolute;left:9px;right:9px;bottom:6px;height:2px;background:rgba(0,0,0,.55);z-index:1;pointer-events:none}.tl .ca u b{display:block;height:2px;background:#a98755}.tl .ca u.x b{background:#c9583c}
.tl .ca .sem-ic{position:absolute;inset:12% 8%;display:flex;align-items:center;justify-content:center;text-align:center;font:500 12px/1.25 var(--b-f-num);color:rgba(226,212,178,.75);pointer-events:none;overflow:hidden}
.tl .ca.mt img{mix-blend-mode:screen;filter:brightness(2.1) contrast(1.05)}.tl .ca.mt.v{cursor:default}.tl .ca.fx:hover{box-shadow:inset 0 0 0 1px rgba(206,178,126,.16),inset 0 2px 7px rgba(0,0,0,.75)}
.tl span.ca{cursor:default}.tl .ci .ca.alvo{box-shadow:inset 0 0 0 1px rgba(229,201,143,.6)}
.tl .esp{right:712px;top:57px;text-align:right;font-size:16px;line-height:20px;color:var(--n-t2);white-space:nowrap}.tl .mau{color:var(--n-mau)!important}.tl .bom{color:var(--n-bom)!important}
.tl .cg{left:131px;top:111px;width:597px;height:3px;background:rgba(206,178,126,.13)}.tl .cg b{display:block;height:3px;background:linear-gradient(90deg,#7d5a30,#dcb878);transition:width var(--b-d-abre) var(--b-ease)}.tl .cg.x b{background:linear-gradient(90deg,#6e2a20,#c9583c)}.tl .cg s{position:absolute;top:-2px;width:1px;height:7px;background:var(--n-t3)}
.tl .av{left:131px;top:727px;width:470px;height:22px;font:italic 400 16px/22px var(--b-f-serif);color:var(--n-t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tl .pg{right:712px;top:725px;display:flex;align-items:center;gap:4px;font:500 15px/24px var(--b-f-num);color:var(--n-t2)}
html body .tl .pg button{all:unset;cursor:pointer;width:26px;height:24px;text-align:center;font:400 22px/22px var(--b-f-serif);color:var(--n-t2)}html body .tl .pg button:is(:hover,:focus-visible){color:var(--n-claro)}
.tl .ab{right:712px;top:62px;display:flex;gap:30px}.tl .ct{left:131px;top:99px;width:597px;display:flex;justify-content:space-between}
html body .tl :is(.ab,.ct) button{all:unset;cursor:pointer;font:400 19px/26px var(--b-f-serif);color:var(--n-t3);border-bottom:2px solid transparent}html body .tl .ct button{font-size:15.5px;line-height:18px;border-width:1px}
html body .tl :is(.ab,.ct) button:is(:hover,:focus-visible){color:var(--n-claro)}html body .tl :is(.ab,.ct) button.on{color:#f2ead9;border-color:var(--n-ouro)}

.tl .fi{left:783px;top:125px;width:526px;height:722px;padding:10px 44px 92px;display:flex;flex-direction:column;align-items:center;text-align:center;overflow:hidden;background:linear-gradient(180deg,rgba(25,20,15,.62),rgba(9,8,7,.72) 46%);box-shadow:inset 0 0 0 1px rgba(206,178,126,.1),0 18px 50px rgba(0,0,0,.4)}
.tl .fi>*{flex:none;margin:0;max-width:100%}
.tl .fi .ar{flex:1 1 282px;max-height:282px;min-height:120px;width:438px;background:radial-gradient(52% 62% at 50% 50%,rgba(150,108,62,.34),transparent)}.tl .fi .ar img{display:block;width:100%;height:100%;object-fit:contain;filter:brightness(1.12) drop-shadow(0 14px 16px rgba(0,0,0,.7))}.tl .fi .ar .sem-ic{display:none}
html body .tl .fi h3{margin:12px 0 0!important;padding:0!important;border:0!important;font:400 40px/46px var(--b-f-serif)!important;letter-spacing:0!important;text-transform:none!important;color:var(--n-claro)!important;text-wrap:balance}html body .tl .fi h3.lg{font-size:32px!important;line-height:37px!important}
.tl .fi .ty{margin-top:3px;color:var(--n-t2)}
.tl .fi hr{align-self:stretch;height:1px;border:0;margin:17px 0 0;background:linear-gradient(90deg,transparent,var(--n-fio) 15%,var(--n-fio) 85%,transparent)}
.tl .fi .tr{align-self:stretch;display:flex;margin-top:15px}.tl .fi .tr div{flex:1;font-size:15px;line-height:20px;color:var(--n-t3)}.tl .fi .tr b{display:block;height:38px;font:400 32px/38px var(--b-f-serif);color:var(--n-claro);white-space:nowrap}.tl .fi .tr small{font-size:16px;line-height:1;color:var(--n-t3);margin-left:3px}.tl .fi .tr i{display:block;height:18px;font:600 15px/18px var(--b-f-num);font-style:normal;color:var(--n-t3)}
.tl .fi .tr+hr{margin-top:8px}
.tl .fi .fz{margin-top:14px;color:var(--n-osso);text-wrap:balance}.tl .fi .al{margin-top:6px;font-size:16px;line-height:21px;color:var(--n-mau);text-wrap:balance}
.tl .fi .lo{margin-top:14px;font:italic 400 18px/26px var(--b-f-serif);color:var(--n-t2);text-wrap:balance}.tl .fi .lo.mi{font-size:16px;line-height:22px}
html body .tl .bt,html body .v8conf .bt{all:unset;box-sizing:border-box;cursor:pointer;min-width:236px;height:46px;padding:0 20px;text-align:center;font:400 20px/46px var(--b-f-serif);color:#f8efdb;background:linear-gradient(90deg,transparent,rgba(190,140,74,.3) 22%,rgba(190,140,74,.3) 78%,transparent);border:solid;border-width:1px 0;border-image:linear-gradient(90deg,transparent,rgba(229,201,143,.75) 25%,rgba(229,201,143,.75) 75%,transparent) 1;line-height:44px;transition:background var(--b-d-rapido)}
html body .tl .fi .bt{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);white-space:nowrap}
html body :is(.tl,.v8conf) .bt:is(:hover,:focus-visible,.f){color:#fff8e6;background:linear-gradient(90deg,transparent,rgba(206,150,78,.52) 22%,rgba(206,150,78,.52) 78%,transparent)}
html body :is(.tl,.v8conf) .bt:active{color:#d9c8a2;background:linear-gradient(90deg,transparent,rgba(120,84,40,.5) 22%,rgba(120,84,40,.5) 78%,transparent)}
html body .tl .bt.off{cursor:default;color:var(--n-t3);background:none;border-image:linear-gradient(90deg,transparent,rgba(160,149,127,.3) 25%,rgba(160,149,127,.3) 75%,transparent) 1}
.tl .vazio{left:131px;top:125px;width:597px;padding-top:270px;text-align:center;font:italic 400 19px/26px var(--b-f-serif);color:var(--n-t2);pointer-events:none}

.v8veu{position:fixed;inset:0;z-index:89;background:rgba(5,4,3,.55)}
html body .v8conf{position:fixed;left:50%;top:49%;z-index:90;width:440px;min-height:212px;padding:24px 24px 24px;box-sizing:border-box;zoom:var(--b-escala,1);transform:translate(-50%,-50%);display:grid;grid-template-columns:92px 1fr;gap:0 22px;align-content:space-between;text-align:left;color:var(--n-osso);font:400 17px/24px var(--b-f-serif);background:linear-gradient(#1d1710,#0d0b08);border:0;box-shadow:inset 0 0 0 1px rgba(206,178,126,.32),0 24px 70px #000;user-select:none}
html body .v8conf.so{grid-template-columns:1fr;text-align:center}
.v8conf .ic{width:92px;height:92px;position:relative;background:radial-gradient(circle at 50% 45%,rgba(120,92,56,.4),rgba(14,11,8,.9) 78%);box-shadow:inset 0 0 0 1px rgba(206,178,126,.22)}.v8conf .ic img{position:absolute;inset:7%;width:86%;height:86%;object-fit:contain;filter:brightness(1.18) drop-shadow(0 3px 4px #000)}.v8conf .ic .sem-ic{display:none}
.v8conf .tx p{margin:0;font-size:24px;line-height:30px;color:var(--n-claro);text-wrap:balance}.v8conf .tx span{display:block;margin-top:3px;color:var(--n-t2)}
.v8conf .qt{display:flex;align-items:center;gap:8px;margin-top:3px;font:600 17px/24px var(--b-f-num);color:var(--n-claro)}html body .v8conf .qt button{all:unset;cursor:pointer;width:26px;height:24px;text-align:center;font:400 22px/22px var(--b-f-serif);color:var(--n-t2)}html body .v8conf .qt button:hover{color:#fff8e6}.v8conf .qt b{min-width:30px;text-align:center;font-weight:600}
.v8conf .ac{grid-column:1/-1;display:flex;justify-content:center;gap:12px;margin-top:20px}html body .v8conf .bt{min-width:170px}
html body .v8conf .bt.nao:not(:focus-visible):not(.f):not(:hover){background:none;color:var(--n-t2);border-color:transparent;border-image:none}
.tlarr{position:fixed;z-index:95;width:92px;height:92px;margin:-46px 0 0 -46px;pointer-events:none}.tlarr img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 10px 12px #000)}.tlarr .sem-ic{display:none}

/* ===== barra de atalhos: 10 casas de 48 px, 5 px entre elas ===== */
html body #hx .barra12{position:absolute;left:50%;right:auto;bottom:calc(var(--u)*5.1);transform:translateX(-50%);display:flex;gap:calc(var(--u)*.56);z-index:2;transition:opacity .8s;--c:calc(var(--u)*5.33)}
html body #hx .barra12.fora{opacity:0}
html body #hx .barra12>*{position:relative!important;inset:auto!important;flex:none;width:var(--c)!important;height:var(--c)!important;margin:0;padding:0;opacity:1!important;transform:none!important;overflow:visible!important;background:rgba(9,8,7,.62);box-shadow:inset 0 0 0 1px rgba(226,205,160,.34),0 2px 8px rgba(0,0,0,.45);pointer-events:auto;touch-action:none}
html body #hx .barra12>*>*{pointer-events:none}
html body #hx .barra12>:is(.nada,.fim,:has(>.sl.nada)){background:rgba(9,8,7,.3);box-shadow:inset 0 0 0 1px rgba(226,205,160,.2)}
html body #hx .barra12>:is(.on,:has(>.sl.aceso)){box-shadow:inset 0 0 0 max(1px,calc(var(--u)*.17)) #f0dfb9,0 0 calc(var(--u)*1.55) rgba(226,160,80,.35)}
html body #hx .barra12 .sl{position:absolute;left:0;top:0;width:100%;height:100%;background:none!important;box-shadow:none!important}
html body #hx .barra12 .sl .in{position:absolute;inset:0;display:block;transform:none}
html body #hx .barra12 .sl svg{position:absolute;left:27%;top:27%;width:46%;height:46%}
html body #hx .barra12 :is(.nada,.vz)>svg,html body #hx .barra12 .sl:is(.nada,.vz) .in>svg{display:none!important}
html body #hx .barra12 img{position:absolute;inset:7%;width:86%;height:86%;object-fit:contain;opacity:1;filter:brightness(1.3) drop-shadow(0 1px 2px rgba(0,0,0,.8))}
html body #hx .barra12 :is(.fim,.sl.vz,.sl.cede) img{opacity:.32}
html body #hx .barra12 .sem-ic{display:none}
html body #hx .barra12 em,html body #hx .barra12 .sl em,html body #hx .barra12 .sl.b em,html body #hx .barra12 .alm b.n{position:absolute!important;right:calc(var(--u)*.45)!important;bottom:calc(var(--u)*.3)!important;left:auto!important;top:auto!important;font:600 calc(var(--u)*1.45)/1 var(--b-f-num)!important;font-variant-numeric:lining-nums!important;color:#f3ead6;text-shadow:0 0 3px #000,0 1px 2px #000,0 0 6px #000;z-index:2}
html body #hx .barra12 kbd{display:block!important;position:absolute;left:0!important;right:0!important;top:calc(100% + var(--u)*.45)!important;bottom:auto!important;width:auto!important;margin:0!important;transform:none!important;text-align:center;font:600 calc(var(--u)*1.33)/1.3 var(--b-f-num)!important;font-variant-numeric:lining-nums!important;color:rgba(236,227,208,.72)!important;text-shadow:0 1px 2px #000,0 0 4px #000;opacity:1!important}
html body #hx .barra12 .alm{display:block}html body #hx .barra12 .alm small{display:none}
html body #hx .barra12 .mt i{inset:1px;overflow:hidden}
html body #hx .barra12 .arde{z-index:3}
body.v8con #hx .barra12>*{background:#000!important}
#hx .barra12 .arrastando{opacity:.45!important}
`;
  (document.head || document.documentElement).appendChild(st);
  if (window.V8ui) V8ui.porUltimo(st);
})();
