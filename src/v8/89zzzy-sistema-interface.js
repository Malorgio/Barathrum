/* ---------- SISTEMA DE INTERFACE: COMPONENTES (auditoria de UX/UI, 31/12/2026) ----------
   Carrega depois de todos os módulos 89zzz*, por isso ganha das camadas antigas sem precisar
   de relógio. Os tokens vêm de 00e-ui.js; a tabela está em docs/DESIGN-SYSTEM.md.
   Corrige, sem redesenhar, o que a auditoria provou em foto (previas/auditoria-ux/):
   1. HUD (10 casas, de 1 a 0): as casas que vieram da cruz, do par de baixo e do cinto perderam o desenho ao
      mudar de lugar, porque as regras antigas só valiam dentro de .cruz, .c2 e .c4. Ficavam sem fundo e
      sem borda, e o ícone do cinto saía no tamanho natural da imagem: era a "massa" no canto de baixo
      à direita. Aqui toda casa da barra tem o mesmo desenho e o ícone fica dentro dela.
   2. Os números 0 e - sumiam: a casa da montaria e a do Lume cortavam o que passava da borda.
   3. Fala solta e legenda caíam por cima da barra; agora ficam acima dela.
   4. A loja passa a ser uma tela de 1440×900 que encolhe ou cresce com a janela, como o inventário e
      a Personagem já faziam; antes tinha largura própria e barra de rolagem do navegador.
   5. Inventário: a ficha começava 61 px acima da grade e terminava 17 px abaixo do cinto; passa a
      alinhar com a grade em cima e com o cinto embaixo, com a mesma margem dos dois lados.
   6. Loja nas medidas do inventário: grade de 6 colunas e casas de 92 px, ficha no mesmo painel,
      preço no canto da casa como a quantidade, sem barra de rolagem do navegador. */
(function () {
  if (window.__sistemaInterface) return;
  window.__sistemaInterface = true;

  /* escala da tela de 1440×900: cabe inteira na janela, centrada */
  const escala = () => {
    const k = Math.min(innerWidth / 1440, innerHeight / 900);
    document.documentElement.style.setProperty('--b-escala', String(Math.round(k * 1000) / 1000));
  };
  escala();
  addEventListener('resize', escala);
  /* a unidade da HUD (--u) vive no #hx e muda com "Tamanho da interface": a legenda, fora do #hx, lê a cópia --b-u */
  const copiaU = () => { const hx = document.getElementById('hx'); if (hx) document.documentElement.style.setProperty('--b-u', getComputedStyle(hx).getPropertyValue('--u').trim() || '1vh'); };
  copiaU();
  if (window.V8 && typeof V8.aplicaHud === 'function' && !V8.aplicaHud.__copiaU) { const ap = V8.aplicaHud; V8.aplicaHud = function () { const r = ap.apply(this, arguments); copiaU(); return r; }; V8.aplicaHud.__copiaU = true; }

  const st = document.createElement('style');
  st.id = 'sistema-interface';
  st.textContent = `
/* ===== 1-3. HUD: as 12 casas com o mesmo desenho ===== */
html body #hx .barra12{--c:calc(var(--u)*5);--c2:calc(var(--u)*2.3);--p:0px}
html body #hx .barra12>*{background:rgba(8,7,6,.66);box-shadow:inset 0 0 0 1px rgba(226,212,178,.5),0 0 0 1px rgba(0,0,0,.5);overflow:visible!important}
html body #hx .barra12>.nada,html body #hx .barra12>.fim,html body #hx .barra12>.casa-vazia,html body #hx .barra12>:has(>.sl.nada){background:var(--b-casa-hud-vazia)!important;box-shadow:inset 0 0 0 1px rgba(226,212,178,.34),0 0 0 1px rgba(0,0,0,.42)!important}
html body #hx .barra12 .sl{position:absolute;left:0;top:0;width:100%;height:100%;background:none!important;box-shadow:none!important}
html body #hx .barra12 .sl.aceso{box-shadow:inset 0 0 0 max(1px,calc(var(--u)*.17)) #d6a05a,0 0 calc(var(--u)*1.9) rgba(214,140,60,.45)!important}
html body #hx .barra12 .sl.s2{left:auto;right:0;top:0;width:var(--c2);height:var(--c2)}
html body #hx .barra12 .sl .in{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transform:none}
html body #hx .barra12 .sl img{width:82%;height:82%;object-fit:contain}
html body #hx .barra12 .sl svg{width:46%;height:46%}
html body #hx .barra12>:nth-child(n+6):nth-child(-n+9) img{position:absolute;inset:9%;width:82%;height:82%;object-fit:contain;filter:brightness(1.3) drop-shadow(0 1px 2px rgba(0,0,0,.8))}
html body #hx .barra12>.on{box-shadow:inset 0 0 0 1px rgba(236,217,172,.95),0 0 0 1px rgba(0,0,0,.5)!important}
html body #hx .barra12>.fim img{opacity:.3}
html body #hx .barra12>.mt{overflow:visible!important}
html body #hx .barra12 em,html body #hx .barra12 .sl em,html body #hx .barra12 .sl.b em{position:absolute!important;right:8%!important;bottom:7%!important;left:auto!important;top:auto!important;font:500 calc(var(--u)*1.2)/1 var(--b-f-num);color:rgba(243,234,214,.86);text-shadow:0 1px 2px #000,0 0 4px #000;z-index:2}
html body #hx .barra12 .alm img{position:absolute;inset:4%;width:92%;height:92%;object-fit:contain}
html body #hx .barra12 .alm b.n{z-index:2}
html body #hx .barra12 .mt i{overflow:hidden}
/* casa vazia é só a casa: sem o × da munição nem a cruzinha da segunda mão */
html body #hx .barra12 .sl:is(.nada,.vz)>svg,html body #hx .barra12 .sl:is(.nada,.vz) .in>svg,html body #hx .barra12 .sl.s2:is(.nada,.vz){display:none!important}
/* legenda e fala solta: o texto fica acima da barra (que começa a 9,2 u da base), e o escurecido nasce na
   base da tela e passa por trás de toda a interface, só para garantir a leitura (Felipe, 31/12) */
html body #dialogue{bottom:0!important;padding-bottom:calc(var(--b-u,1vh)*10.4 + 10px)!important;z-index:1!important}
body.v8chefe #dialogue{bottom:0!important;padding-bottom:18.6vh!important}

/* ===== 4. a loja cabe na janela, como o inventário e a Personagem (que já se escalam pelo zoom em linha) ===== */
#marketBox .v8m{zoom:var(--b-escala,1)}

/* ===== 5. inventário: ficha alinhada à grade e ao cinto ===== */
html body .mz .fi{top:125px!important;height:722px!important;width:526px!important}
html body .mz .art{width:526px!important;height:340px!important}
html body .mz .art img{width:320px!important;height:320px!important}
html body .mz .nu{width:460px!important}
html body .mz .fi .fz,html body .mz .fi .lo{max-width:460px!important}
/* cinto: a montaria com a mesma borda das outras casas; quantidades numa letra só */
html body .mz .ci .c.reserva-montaria::after{content:'';position:absolute;inset:0;box-shadow:inset 0 0 0 1.5px rgba(211,176,108,.6);pointer-events:none;z-index:2}
html body .mz .c .q,html body .mz .ci .c.reserva-lume .q{right:6px;bottom:4px;font:600 16px/18px var(--b-f-num)!important;color:#f4ecd9;text-shadow:0 0 4px #000,0 1px 2px #000}

/* ===== títulos de tela em Alegreya (Felipe escolheu em 31/12, entre Alegreya e Cinzel): a mesma letra
   e o mesmo corpo do título do Inventário. O nome do lugar no loading, o logo e as cartas não são títulos de tela. */
html body #v8pausa h2,html body :is(#specialBox,#skillBox,#journalBox,#bestBox,#recipesBox,#chestBox,#bonfireBox) h2,html body #v8bf h3{font:400 38px/44px var(--b-f-titulo)!important;letter-spacing:0!important;text-transform:none!important;font-variant:normal!important;text-indent:0!important}
html body #tt h1.h{font:400 4.2vh/1.15 var(--b-f-titulo)!important;letter-spacing:0!important;text-transform:none!important}
/* receitas: o nome da receita escolhida na letra dos nomes da ficha */
html body #recipesBox .rd h3{font-family:var(--b-f-titulo)!important;letter-spacing:0!important;text-transform:none!important}
/* criação: o nome e a classe na mesma letra do nome na tela de Personagem */
html body #crName,html body #classPanel .v8cl h3,html body #classPanel .v8cf h4{font-family:var(--b-f-titulo)!important;letter-spacing:0!important}

/* modal pequeno: o botão em foco aparece (antes Sim e Não ficavam iguais, e o foco não se via) */
html body .v8conf::before{display:none!important;content:none!important}/* sem o losango em cima (Felipe, 31/12) */
html body .v8conf{width:min(460px,88vw)!important}html body .v8conf-q{text-wrap:balance}/* a pergunta não deixa uma palavra sozinha na segunda linha */
html body .v8conf .v8b:focus{outline:none;color:#f4ecd9!important;border-color:rgba(201,163,106,.85)!important;box-shadow:inset 0 0 0 1px rgba(201,163,106,.55),0 0 14px rgba(201,163,106,.2)!important}

/* ===== 6. loja nas medidas do inventário ===== */
html body #market:has(.v8m){background:rgba(9,9,8,.46)!important;-webkit-backdrop-filter:blur(20px) brightness(.62) saturate(.8);backdrop-filter:blur(20px) brightness(.62) saturate(.8)}
html body #marketBox:has(.v8m){position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;transform:none!important;overflow:hidden!important;scrollbar-width:none;display:flex!important;align-items:center;justify-content:center;background:none!important;border:0!important;box-shadow:none!important}
html body #marketBox::-webkit-scrollbar{display:none}
html body #marketBox .v8m{position:relative;display:block!important;flex:none;width:1440px;height:900px;margin:0;font-family:var(--b-f-serif)!important;color:#cdbf9f}
html body #marketBox .v8m>.ca{position:absolute;left:131px;right:131px;top:54px;display:flex;align-items:baseline;gap:20px;flex-wrap:nowrap}
html body #marketBox .v8m h2{font:400 38px/44px var(--b-f-serif)!important;color:#f4ecd9!important;white-space:nowrap}
html body #marketBox .v8m .ca p{position:absolute;left:0;top:692px;width:597px;margin:0;font:italic 400 17px/1.35 var(--b-f-serif)!important;color:var(--b-texto-3)}
html body #marketBox .v8m .ca>span{margin-left:auto;font-size:17px;color:var(--b-texto-2);white-space:nowrap}
html body #marketBox .v8m .ab{position:absolute;right:712px;top:66px;margin:0;gap:22px;z-index:1}
html body #marketBox .v8m .v8li{position:absolute!important;left:127px;top:121px;width:605px;height:605px;max-height:none!important;padding:4px;box-sizing:border-box;display:grid!important;grid-template-columns:repeat(6,92px)!important;grid-auto-rows:92px!important;gap:9px!important;align-content:start;overflow-x:hidden;overflow-y:auto;scrollbar-width:none}
html body #marketBox .v8m .v8li::-webkit-scrollbar{display:none}
html body #marketBox .v8m .v8l{width:92px!important;height:92px;padding:0!important;box-sizing:border-box;background:var(--b-casa)!important;box-shadow:inset 0 0 0 1px var(--b-casa-borda)!important}
html body #marketBox .v8m .v8l:hover{background:rgba(48,43,34,.55)!important}
html body #marketBox .v8m .v8l.on,html body #marketBox .v8m .v8l:focus-visible{background:rgba(70,62,48,.5)!important;box-shadow:0 0 0 2px var(--b-casa-sel),0 0 22px rgba(244,236,217,.22)!important}
html body #marketBox .v8m .v8l img{inset:7%!important;width:86%!important;height:86%!important}
html body #marketBox .v8m .v8l .pr{left:auto!important;right:6px;bottom:4px!important;text-align:right!important;font:600 14px/18px var(--b-f-num)!important;color:#f4ecd9!important;text-shadow:0 0 4px #000,0 1px 2px #000,0 0 7px #000}
html body #marketBox .v8m .v8l .qtd{top:4px!important;right:6px!important;font:600 13px/16px var(--b-f-num)!important;color:#e6ddcb!important;text-shadow:0 0 4px #000,0 1px 2px #000}
html body #marketBox .v8m .co{position:absolute;left:131px;top:790px;width:597px;margin:0;font-size:16px}
html body #marketBox .v8m .v8fi{position:absolute!important;left:783px;top:125px;width:526px!important;height:722px;max-height:none!important;box-sizing:border-box;padding:0 33px 0!important;overflow-x:hidden;overflow-y:auto;scrollbar-width:none;background:var(--b-painel);box-shadow:inset 0 0 0 1px var(--b-painel-borda)}
html body #marketBox .v8m .v8fi::-webkit-scrollbar{display:none}
html body #marketBox .v8pvbig{width:auto!important;height:184px!important;margin:0 -33px}
html body #marketBox .v8pvbig img{max-height:172px!important}
html body #marketBox .v8m .v8fi h3{font:400 38px/44px var(--b-f-serif)!important;color:#f4ecd9!important;margin-top:0!important}
html body #marketBox .v8m .v8fi dl{margin:14px 0 0;font-size:17px;line-height:1.35}
html body #marketBox .v8m .v8fi :is(dt,dd){padding-top:3px!important;padding-bottom:3px!important}
html body #marketBox .v8m .v8fi .fl{margin:12px auto!important;font-size:17px!important;line-height:1.35!important;max-width:420px!important}
/* conserva: barra fina sob o valor, com trilho, em vez do traço grosso solto */
html body #marketBox .v8fi dd u,html body .mz .fi dd u{position:static!important;display:block!important;width:120px!important;height:2px!important;margin:5px 0 0 auto!important;background:rgba(205,191,159,.16)!important;border:0!important}
html body #marketBox .v8fi dd u b,html body .mz .fi dd u b{display:block!important;height:100%!important;background:#a98755!important;margin:0!important}
html body #marketBox .v8m .v8ac{margin:0 -33px;padding:14px 33px 18px}
`;
  (document.head || document.documentElement).appendChild(st);
  if (window.V8ui) V8ui.porUltimo(st);

  /* ===== 6b. modal da loja: o Esc fechava a loja e deixava o modal de compra solto sobre o mundo =====
     O primeiro Esc agora só desfaz o modal; o segundo fecha a loja. Se a loja fechar por outro caminho,
     o modal vai junto. */
  if (typeof toggleMarket === 'function' && !toggleMarket.__modal) {
    const _tm = toggleMarket;
    toggleMarket = function (f) {
      const fechando = f === false || (f === undefined && typeof marketOpen !== 'undefined' && marketOpen);
      const m = document.querySelector('.v8conf');
      if (fechando && m) { m.remove(); const sel = document.querySelector('#marketBox .v8l.on'); if (sel) sel.focus({ preventScroll: true }); return; }
      const r = _tm.apply(this, arguments);
      if (typeof marketOpen !== 'undefined' && !marketOpen) { const x = document.querySelector('.v8conf'); if (x) x.remove(); }
      return r;
    };
    toggleMarket.__modal = true;
  }

  /* ===== 7. inventário: Delete e Backspace jogavam a pilha inteira no chão sem perguntar =====
     Agora pergunta antes, no mesmo modal pequeno da loja (.v8conf): Sim joga fora, Não, Esc ou clique
     fora voltam sem mexer em nada. Shift+Delete (um só) também pergunta. */
  const pergunta = (texto, sim, volta) => {
    const velho = document.querySelector('.v8conf'); if (velho) velho.remove();
    const cx = document.createElement('div'); cx.className = 'v8conf'; cx.setAttribute('role', 'alertdialog'); cx.setAttribute('aria-label', texto);
    const q = document.createElement('p'); q.className = 'v8conf-q'; q.textContent = texto; cx.appendChild(q);
    const ac = document.createElement('div'); ac.className = 'v8conf-ac';
    const bs = document.createElement('button'), bn = document.createElement('button');
    bs.className = bn.className = 'v8b'; bs.textContent = 'Sim'; bn.textContent = 'Não'; ac.append(bs, bn); cx.appendChild(ac);
    document.body.appendChild(cx);
    const fecha = () => { document.removeEventListener('pointerdown', fora, true); cx.remove(); };
    const cancela = () => { fecha(); if (volta && volta.focus) volta.focus({ preventScroll: true }); };
    const fora = e => { if (!cx.contains(e.target)) { e.preventDefault(); e.stopPropagation(); cancela(); } };
    bs.onclick = () => { fecha(); sim(); }; bn.onclick = cancela;
    cx.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cancela(); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); (document.activeElement === bs ? bn : bs).focus(); }
      else e.stopPropagation();
    });
    document.addEventListener('pointerdown', fora, true);
    bn.focus(); /* o foco começa no Não: Enter por engano não joga nada fora */
  };
  addEventListener('keydown', e => {
    if (e.__confirmado || (e.code !== 'Delete' && e.code !== 'Backspace')) return;
    const cel = e.target && e.target.closest && e.target.closest('.mz [data-k]');
    if (!cel || cel.classList.contains('vz') || cel.closest('.ci')) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const h3 = document.querySelector('.mz .fi h3');
    const nome = (cel.classList.contains('se') && h3 ? h3.textContent : 'este item').trim();
    const q = cel.querySelector('.q'), n = q ? parseInt(q.textContent, 10) || 1 : 1;
    const shift = e.shiftKey;
    /* mesma forma da loja: "Comprar 5 × Pão preto?" */
    pergunta('Jogar fora ' + (shift || n < 2 ? '' : n + ' \u00d7 ') + nome + '?', () => {
      const ev = new KeyboardEvent('keydown', { code: e.code, key: e.key, shiftKey: shift, bubbles: true, cancelable: true });
      ev.__confirmado = true; cel.dispatchEvent(ev);
    }, cel);
  }, true);
  console.log('sistema de interface: HUD de 10 casas, telas que cabem na janela, loja nas medidas do inventário');
})();
