/* ---------- SISTEMA DE INTERFACE: COMPONENTES (auditoria de UX/UI, 31/12/2026) ----------
   Carrega depois de todos os módulos 89zzz*, por isso ganha das camadas antigas sem precisar
   de relógio. Os tokens vêm de 00e-ui.js; a tabela está em docs/DESIGN-SYSTEM.md.
   HUD, inventário, loja e janela pequena têm desenho próprio em 89zzzy2-telas.js (01/01/2027). */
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
/* legenda e fala solta: o texto fica acima da barra (que começa a 9,2 u da base), e o escurecido nasce na
   base da tela e passa por trás de toda a interface, só para garantir a leitura (Felipe, 31/12) */
html body #dialogue{bottom:0!important;padding-bottom:calc(var(--b-u,1vh)*10.4 + 10px)!important;z-index:1!important}
body.v8chefe #dialogue{bottom:0!important;padding-bottom:18.6vh!important}

/* ===== títulos de tela em Alegreya (Felipe escolheu em 31/12, entre Alegreya e Cinzel): a mesma letra
   e o mesmo corpo do título do Inventário. O nome do lugar no loading, o logo e as cartas não são títulos de tela. */
html body #v8pausa h2,html body :is(#specialBox,#skillBox,#journalBox,#bestBox,#recipesBox,#chestBox,#bonfireBox) h2,html body #v8bf h3{font:400 38px/44px var(--b-f-titulo)!important;letter-spacing:0!important;text-transform:none!important;font-variant:normal!important;text-indent:0!important}
html body #tt h1.h{font:400 4.2vh/1.15 var(--b-f-titulo)!important;letter-spacing:0!important;text-transform:none!important}
/* receitas: o nome da receita escolhida na letra dos nomes da ficha */
html body #recipesBox .rd h3{font-family:var(--b-f-titulo)!important;letter-spacing:0!important;text-transform:none!important}
/* criação: o nome e a classe na mesma letra do nome na tela de Personagem */
html body #crName,html body #classPanel .v8cl h3,html body #classPanel .v8cf h4{font-family:var(--b-f-titulo)!important;letter-spacing:0!important}

/* ===== Controles (Felipe, 31/12: "Configurações e comandos vira Controles", "mais bem diagramada, não uma
   lista corrida desalinhada"). A mesma lista, sem rolagem lateral: três colunas de grupos que não se partem,
   cada linha com o nome à esquerda e as duas teclas em colunas fixas de 58 px; ajustes com o controle
   alinhado à direita. A busca saiu: com tudo numa página, procurar não tinha mais papel. */
html body #v8pausa[data-sub] .cx.l{width:min(1178px,92vw)!important;height:94vh!important;max-height:none!important;gap:8px!important}
html body #v8pausa[data-sub] .cx.l h2{font:400 38px/44px var(--b-f-titulo)!important;padding-bottom:12px;border-bottom:1px solid transparent;border-image:linear-gradient(90deg,var(--b-fio),transparent 80%) 1}
html body #v8pausa[data-sub] #v8bc{display:none!important}
html body #v8pausa[data-sub] #v8av{min-height:20px;font:italic 400 15px var(--b-f-serif);color:var(--b-ouro)}
html body #v8pausa[data-sub] #v8cl{flex:1;min-height:0;overflow-x:hidden;overflow-y:auto;scrollbar-width:none;display:flex!important;gap:22px;align-items:flex-start;padding:0!important;border:0!important;-webkit-mask:linear-gradient(#000 calc(100% - 22px),transparent);mask:linear-gradient(#000 calc(100% - 22px),transparent)}
html body #v8pausa[data-sub] #v8cl::-webkit-scrollbar{display:none}
html body #v8pausa[data-sub] #v8cl h3{position:static!important;background:none!important;break-after:avoid;break-inside:avoid;margin:0!important;padding:15px 0 6px!important;font:400 13px/1 Cinzel,serif!important;letter-spacing:.14em!important;text-transform:uppercase;color:var(--b-ouro)!important;border-bottom:1px solid rgba(205,191,159,.14)!important}
html body #v8pausa[data-sub] #v8cl h3:first-child{padding-top:2px!important}
html body #v8pausa[data-sub] #v8cl .v8r{display:grid!important;grid-template-columns:minmax(0,1fr) 96px 84px!important;align-items:center;column-gap:8px!important;padding:2px 0!important;min-height:29px!important;break-inside:avoid;border:0!important;border-bottom:1px solid rgba(205,191,159,.05)!important;font:400 16px/1.2 var(--b-f-serif)!important;color:var(--b-texto)}
html body #v8pausa[data-sub] #v8cl .v8r::before,html body #v8pausa[data-sub] #v8cl .v8r::after{display:none!important}
html body #v8pausa[data-sub] #v8cl .v8r>span:first-child small{display:none!important}
html body #v8pausa[data-sub] #v8cl .v8k{box-sizing:border-box;width:100%!important;min-width:0!important;height:24px!important;min-height:0!important;display:inline-flex!important;align-items:center;justify-content:center;padding:0 4px!important;justify-self:stretch;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:500 13px/1 var(--b-f-num)!important;color:#e6ddcb!important;background:rgba(7,7,6,.45)!important;border:1px solid rgba(205,191,159,.24)!important;border-radius:0!important}
html body #v8pausa[data-sub] #v8cl .v8k.v{color:var(--b-texto-off)!important;border-color:rgba(205,191,159,.08)!important;background:none!important}
html body #v8pausa[data-sub] #v8cl .v8k.c{color:#f4ecd9!important;border-color:var(--b-ouro)!important}
html body #v8pausa[data-sub] #v8cl .v8k:hover,html body #v8pausa[data-sub] #v8cl .v8k:focus-visible{border-color:rgba(201,163,106,.85)!important;outline:none}
html body #v8pausa[data-sub] #v8cl .v8r.s{grid-template-columns:minmax(0,1fr) 176px!important;padding-left:0!important}
html body #v8pausa[data-sub] #v8cl .v8r.s>span:last-child>.v8k{width:84px!important}
html body #v8pausa[data-sub] #v8cl .v8r.s>span:last-child{display:flex;align-items:center;justify-content:flex-end;gap:8px}
html body #v8pausa[data-sub] #v8cl .v8r.s input[type=range]:not(.sn){width:72px!important;flex:0 0 72px;margin:0}
html body #v8pausa[data-sub] #v8cl .v8r.s output{width:96px;flex:0 0 96px;min-width:0;white-space:nowrap;text-align:right;font:500 13px var(--b-f-num);font-variant-numeric:tabular-nums;color:var(--b-texto-2)}
html body #v8pausa[data-sub] #v8cl .v8r.s .v8aj{width:176px!important}
html body #v8pausa[data-sub] #v8cl [data-ajustes-juntos]{display:none!important}
html body #v8pausa[data-sub] #v8av:empty{display:none!important}
html body #v8pausa[data-sub] #v8cl .v8r.s.um>span:last-child>.v8k{display:flex!important}
/* três colunas de verdade: cada bloco (título e linhas) fica inteiro numa coluna */
html body #v8pausa[data-sub] #v8cl>.col{flex:1 1 0;min-width:0;display:flex;flex-direction:column}
html body #v8pausa[data-sub] #v8cl .grp>h3:first-child{padding-top:5px!important}
html body #v8pausa[data-sub] #v8cl .grp+.grp>h3{padding-top:12px!important}
/* uma linha só de tecla (Olhar em volta: Mouse) ocupa as duas casas, com o texto no meio */
html body #v8pausa[data-sub] #v8cl .v8r.s.um{grid-template-columns:minmax(0,1fr) 188px!important}
html body #v8pausa[data-sub] #v8cl .v8r.s.um>span:last-child>.v8k{width:100%!important}
/* um só desenho de deslizante: o da ponta de lança, em todas as linhas */
html body #v8pausa[data-sub] #v8cl input[type=range]{-webkit-appearance:none;appearance:none;height:22px;background:linear-gradient(90deg,#b49a6a var(--p,50%),rgba(205,191,159,.22) var(--p,50%)) left center/100% 2px no-repeat!important;outline:none;cursor:pointer;accent-color:auto}
html body #v8pausa[data-sub] #v8cl input[type=range]::-webkit-slider-runnable-track{background:none;height:22px}
html body #v8pausa[data-sub] #v8cl input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:13px;height:22px;background:linear-gradient(#e6d9b8,#8f7a55);clip-path:polygon(0 0,100% 0,100% 66%,50% 100%,0 66%);border:0;box-shadow:none}
html body #v8pausa[data-sub] #v8cl input[type=range]:focus::-webkit-slider-thumb{background:linear-gradient(#f7c78b,#c4512f)}
/* sim e não: sempre na ponta direita, com maiúscula, na mesma letra dos números */
html body #v8pausa[data-sub] #v8cl input[type=checkbox]{-webkit-appearance:none;appearance:none;display:block!important;vertical-align:top;width:96px!important;height:22px!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;text-align:right;cursor:pointer;outline:none}
html body #v8pausa[data-sub] #v8cl input[type=checkbox]::before{display:block!important;font:500 13px/22px var(--b-f-num)!important;color:var(--b-texto-2)!important}
html body #v8pausa[data-sub] #v8cl input[type=checkbox]:focus-visible::before{color:#f4ecd9!important}
html body #v8pausa[data-sub] #v8cl input.sn+output{text-transform:capitalize}
/* duas abas: comandos e ajustes, cada uma numa página só */
html body #v8pausa[data-sub] .abas{display:flex;gap:26px;margin:2px 0 0}
html body #v8pausa[data-sub] .abas button{all:unset;cursor:pointer;font:400 19px var(--b-f-serif);color:var(--b-texto-3);padding:4px 0 6px;border-bottom:2px solid transparent}
html body #v8pausa[data-sub] .abas button.on{color:#f4ecd9;border-bottom-color:var(--b-ouro)}
html body #v8pausa[data-sub] .abas button:is(:hover,:focus-visible,.f){color:#f4ecd9}
html body #v8pausa[data-sub] #v8cl[data-aba=comandos] .aj,html body #v8pausa[data-sub] #v8cl[data-aba=ajustes] .cm{display:none!important}
html body #v8pausa[data-sub] .v8pe{display:flex;align-items:center;gap:20px;padding-top:12px;border-top:1px solid rgba(205,191,159,.12)}
html body #v8pausa[data-sub] .v8pe :is(#v8fab,#v8volta){font:400 17px var(--b-f-serif)!important;min-height:0!important;padding:6px 0!important;width:auto!important;background:none!important;border:0!important;color:var(--b-texto-2)!important;height:auto!important}
html body #v8pausa[data-sub] .v8pe :is(#v8fab,#v8volta):is(:hover,:focus-visible){color:#f4ecd9!important;box-shadow:0 1px 0 var(--b-ouro)}
html body #v8pausa[data-sub] .v8pe #v8te{font:italic 400 15px var(--b-f-serif)!important;color:var(--b-texto-3)!important}

/* (a classe f repete o estado de foco: as fotos de prova a usam, porque sem a janela em primeiro plano o
   navegador não marca :focus) */
/* ===== Fogueira com peso (Felipe, 31/12: "sem peso visual, precisa ser mais tátil"). Cada escolha vira uma
   placa: painel escuro com fio de cima claro, borda gasta e sombra por dentro; no foco, a borda esquenta, uma
   brasa acende na beira esquerda e a placa afunda 1 px ao apertar. O fundo escurece mais do lado da lista e
   guarda um calor baixo, de fogo perto. Sem ícone novo: os glifos antigos continuam fora. */
html body #bonfireUI.open{background:radial-gradient(60vw 70vh at 8% 92%,rgba(120,58,22,.20),transparent 60%),linear-gradient(90deg,rgba(5,4,3,.94) 0%,rgba(5,4,3,.82) 30%,rgba(5,4,3,.38) 62%,rgba(5,4,3,.18))!important}
html body #bonfireBox{width:min(36vw,560px)!important;min-width:480px}
html body #bonfireBox #bfSub{margin-bottom:22px!important;font:400 16px var(--b-f-serif)!important;color:var(--b-texto-3)!important}
html body #bonfireBox #bfList{display:flex!important;flex-direction:column;gap:10px}
html body #bonfireBox .bfBtn{position:relative;box-sizing:border-box;display:flex!important;align-items:center!important;gap:16px;min-height:72px;padding:14px 20px 14px 22px!important;margin:0!important;text-align:left;background:linear-gradient(180deg,rgba(30,24,20,.86),rgba(13,11,9,.88))!important;border:1px solid rgba(205,191,159,.16)!important;border-radius:0!important;box-shadow:inset 0 1px 0 rgba(234,226,210,.07),inset 0 -10px 18px rgba(0,0,0,.35),0 2px 0 rgba(0,0,0,.55),0 10px 22px -14px #000!important;color:var(--b-texto-2)!important;cursor:pointer;transition:border-color var(--b-d-rapido),background var(--b-d-rapido),transform 60ms,box-shadow var(--b-d-rapido)}
html body #bonfireBox .bfBtn .ic{display:none!important}
html body #bonfireBox .bfBtn b{display:block;font:400 23px/1.15 var(--b-f-serif)!important;color:#e6ddcb!important}
html body #bonfireBox .bfBtn small{display:block;margin-top:4px;font:400 14.5px/1.3 var(--b-f-serif)!important;color:var(--b-texto-3)!important}
html body #bonfireBox .bfBtn .cost{font:600 15px var(--b-f-num)!important;color:var(--b-lume)!important;white-space:nowrap}
html body #bonfireBox .bfBtn:is(:hover,:focus,:focus-visible,.f){outline:none;border-color:rgba(201,163,106,.78)!important;background:linear-gradient(180deg,rgba(54,38,26,.9),rgba(22,16,12,.9))!important;box-shadow:inset 3px 0 0 #c98a4a,inset 0 1px 0 rgba(255,214,160,.12),inset 0 -10px 18px rgba(0,0,0,.3),0 2px 0 rgba(0,0,0,.55),0 0 26px -6px rgba(214,120,50,.32)!important}
html body #bonfireBox .bfBtn:is(:hover,:focus,:focus-visible,.f) b{color:#f4ecd9!important}
html body #bonfireBox .bfBtn:active{transform:translateY(1px);box-shadow:inset 3px 0 0 #c98a4a,inset 0 3px 10px rgba(0,0,0,.6)!important}

/* minimapa: os dois botões saem do aro e ficam no canto direito, na linha do N, com a tecla embaixo de cada um.
   Ficam no mesmo lugar com o mapa pequeno, grande ou escondido. */
html body #hx .mm .bt{left:auto!important;bottom:auto!important;right:calc(14px - 3vw)!important;top:calc(var(--u)*-.9)!important;width:auto;height:auto;display:flex;gap:calc(var(--u)*1)}
html body #hx .mm .bt button,html body #hx.mmN .mm .bt button:nth-child(2){position:relative!important;left:auto!important;right:auto!important;top:auto!important;transform:none!important;flex:0 0 auto}
html body #hx .mm .bt b{right:auto!important;left:50%!important;top:calc(100% + var(--u)*.45)!important;transform:translateX(-50%)!important;font:500 calc(var(--u)*1.2)/1 var(--b-f-num),sans-serif!important}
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
      if (fechando && m) { m.nao.click(); return; }
      const r = _tm.apply(this, arguments);
      if (typeof marketOpen !== 'undefined' && !marketOpen) V8ui.fechaPergunta();
      return r;
    };
    toggleMarket.__modal = true;
  }

  /* ===== 8. Controles em duas abas. O painel é refeito a cada mudança (tecla capturada, ajuste): a cada vez,
     cada linha ganha a marca do grupo (cm comandos, aj ajustes) e as abas voltam no lugar escolhido. */
  let aba = 'comandos';
  const AJUSTES = /^(Mouse e câmera|Esquiva e conforto|Imagem, som e acesso|Imagem|Som|Áudio|Vídeo|Interface|Acessibilidade|Tela|Legendas|Jogo)$/i;
  const arrumaControles = () => {
    const pa = document.getElementById('v8pausa'), L = pa && pa.dataset.sub && pa.querySelector('#v8cl');
    if (!L) return;
    let g = 'cm', viuAj = false;
    if (!L.querySelector(':scope>.col')) for (const e of L.children) {
      if (e.tagName === 'H3') { if (AJUSTES.test(e.textContent.trim()) || e.hasAttribute('data-ajustes-juntos')) viuAj = true; g = viuAj ? 'aj' : 'cm'; }
      e.classList.toggle('aj', g === 'aj'); e.classList.toggle('cm', g === 'cm');
    }
    /* blocos inteiros em três colunas, repartidos para a coluna mais alta ser a menor possível; cada aba se reparte
       sozinha, então a coluna i guarda a parte i dos comandos e a parte i dos ajustes */
    if (!L.querySelector(':scope>.col')) {
      const grupos = []; let cur = null;
      for (const e of [...L.children]) {
        if (e.tagName === 'H3' && !e.hasAttribute('data-ajustes-juntos') || !cur) {
          cur = document.createElement('div'); cur.className = 'grp ' + (e.classList.contains('aj') ? 'aj' : 'cm'); grupos.push(cur);
        }
        cur.appendChild(e);
      }
      const cols = [0, 1, 2].map(() => { const c = document.createElement('div'); c.className = 'col'; return c; });
      /* mede a altura real de cada bloco na largura da coluna, com as duas abas à mostra */
      L.dataset.aba = ''; L.replaceChildren(...cols); grupos.forEach(g => cols[0].appendChild(g));
      const alt = new Map(grupos.map(g => [g, g.getBoundingClientRect().height]));
      const peso = g => alt.get(g);
      for (const k of ['cm', 'aj']) {
        const gs = grupos.filter(g => g.classList.contains(k)), w = gs.map(peso), n = gs.length;
        let best = null;
        for (let a = 0; a <= n; a++) for (let b = a; b <= n; b++) {
          const sum = (i, j) => w.slice(i, j).reduce((t, x) => t + x, 0), m = Math.max(sum(0, a), sum(a, b), sum(b, n));
          if (!best || m < best[0]) best = [m, a, b];
        }
        gs.forEach((g, i) => cols[i < best[1] ? 0 : i < best[2] ? 1 : 2].appendChild(g));
      }
      L.replaceChildren(...cols);
      /* linha com uma tecla só (Mouse) e deslizantes no desenho único */
      L.querySelectorAll('.v8r.s').forEach(r => { const u = r.lastElementChild; if (u && u.children.length === 1 && u.firstElementChild.matches('span.v8k')) r.classList.add('um'); });
      L.querySelectorAll('input[type=range]:not(.v8g)').forEach(i => {
        const pin = () => i.style.setProperty('--p', (i.value - i.min) / (i.max - i.min) * 100 + '%');
        pin(); i.addEventListener('input', pin);
        const o = i.nextElementSibling; if (o && o.tagName === 'OUTPUT') o.dataset.u = (o.textContent.match(/[\d.,]+\s*(.*)$/) || [, ''])[1];
      });
    }
    /* números com vírgula, sem zeros sobrando, e a unidade de volta quando o próprio painel a apaga ao mexer */
    L.querySelectorAll('output').forEach(o => {
      const t = o.textContent, m = t.match(/^(-?\d+)\.(\d+)(.*)$/);
      if (!m) { if (o.dataset.u && /^-?\d+$/.test(t)) o.textContent = t + ' ' + o.dataset.u.trim(); return; }
      let n = (+(m[1] + '.' + m[2])).toFixed(2).replace(/0+$/, '').replace(/\.$/, '').replace('.', ',');
      const u = (m[3] || '').trim() || (o.dataset.u || '').trim();
      o.textContent = n + (u ? ' ' + u : '');
    });
    L.dataset.aba = aba;
    let ab = pa.querySelector('.abas');
    if (!ab) {
      ab = document.createElement('div'); ab.className = 'abas'; ab.setAttribute('role', 'tablist');
      for (const [k, t] of [['comandos', 'Comandos'], ['ajustes', 'Ajustes']]) {
        const b = document.createElement('button'); b.dataset.aba = k; b.textContent = t; b.setAttribute('role', 'tab');
        b.onclick = () => { aba = k; arrumaControles(); L.scrollTop = 0; };
        ab.appendChild(b);
      }
      const h2 = pa.querySelector('.cx.l h2'); if (h2) h2.after(ab);
    }
    for (const b of ab.children) { const on = b.dataset.aba === aba; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); }
  };
  { const pa = document.getElementById('v8pausa');
    if (pa && window.MutationObserver) new MutationObserver(() => { if (pa.dataset.sub) arrumaControles(); }).observe(pa, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-sub'] }); }
  /* Q e E trocam de aba, como nas outras telas com abas */
  addEventListener('keydown', e => {
    const pa = document.getElementById('v8pausa');
    if (!pa || !pa.dataset.sub || !pa.classList.contains('open') || (e.code !== 'KeyQ' && e.code !== 'KeyE')) return;
    const a = document.activeElement; if (a && /INPUT|TEXTAREA/.test(a.tagName) && a.type !== 'range') return;
    aba = aba === 'comandos' ? 'ajustes' : 'comandos'; arrumaControles();
  }, true);

  /* a explicação de cada linha (o texto miúdo) aparece no pé quando o mouse ou o foco passa por ela: assim cada
     linha ocupa uma altura só e as duas abas cabem numa página, sem rolar */
  const pe = () => document.querySelector('#v8pausa[data-sub] #v8te');
  const explica = e => {
    const r = e.target && e.target.closest && e.target.closest('#v8pausa[data-sub] #v8cl .v8r'), t = pe();
    if (!t) return;
    if (!t.dataset.padrao) t.dataset.padrao = t.textContent;
    const sm = r && r.querySelector('span:first-child small');
    t.textContent = sm && sm.textContent.trim() ? r.querySelector('span:first-child').firstChild.textContent.trim() + ': ' + sm.textContent.trim() : t.dataset.padrao;
  };
  addEventListener('mouseover', explica, true);
  addEventListener('focusin', explica, true);

})();
