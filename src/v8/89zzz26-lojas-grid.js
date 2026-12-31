/* ---------- LOJAS EM GRID + DISPLAY + CONFIRMAÇÃO (Felipe, 30/12, branch Muse) ----------
   Felipe: "as lojas precisam ser em grid de itens igual a mochila" +
   display de informações do item inspirado no layout Diablo, com
   tipografia e design do Barathrum + modal pequeno de confirmação de
   compra/venda inspirado em Dark Souls, sem cobrir a tela. Só
   diagramar: nenhum elemento, fonte ou forma nova — slot, divisor com
   losango de chama, serifada (--cm-f-serif), botão .v8b, fundo do
   painel da banca e cores de raridade são os que já existem no jogo.
   Overlay tardio: embrulha renderMarket e reorganiza o DOM já ligado
   (clique escolhe, abas e conserto intactos; comprar/vender, pelo
   botão ou duplo clique, passa antes pela confirmação). */
(function () {
  if (window.__lojasGrid) return;
  window.__lojasGrid = true;

  var css = document.createElement('style');
  css.textContent = [
    /* mesma largura/respiro da mochila aprovada, fonte do jogo */
    '#marketBox{width:min(1240px,97vw)!important;font-family:var(--cm-f-serif)!important}',
    '.v8m{grid-template-columns:minmax(0,1fr) 400px!important;column-gap:72px!important;',
    'font-family:var(--cm-f-serif)!important}',
    '.v8m h2,.v8m .ca p,.v8m .ab,.v8m .co{font-family:var(--cm-f-serif)!important}',
    /* esquerda: grade de itens igual à mochila (5 colunas, slot quadrado) */
    '.v8m .v8li{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));',
    'gap:10px;max-height:calc(94vh - 210px)!important;overflow:auto;padding:2px 6px 2px 2px}',
    '.v8m .v8li>p{grid-column:1/-1}',
    '.v8m .v8l{position:relative;display:flex!important;align-items:center;justify-content:center;',
    'aspect-ratio:1;min-height:0!important;width:auto!important;padding:10px 10px 26px!important;',
    'background:rgba(9,8,7,.58)!important;border:0!important;',
    'box-shadow:inset 0 0 0 1px rgba(161,139,101,.17)!important;font-family:var(--cm-f-serif)!important}',
    '.v8m .v8l img{width:auto!important;height:auto!important;max-width:88%;max-height:88%;object-fit:contain}',
    /* nome sai do slot (fica no display); preço vira rodapé do slot */
    '.v8m .v8l>span:not(.pr){display:none!important}',
    '.v8m .v8l .pr{position:absolute;left:0;right:0;bottom:5px;text-align:center!important;',
    'font-size:14px;color:var(--cm-title)}',
    '.v8m .v8l .pr small{display:none!important}',
    /* quantidade/estoque no canto, como o número da pilha na mochila */
    '.v8m .v8l .qtd{position:absolute;top:5px;right:8px;font-size:13px;color:var(--cm-meta)}',
    /* canto de raridade: mesma forma e cores já usadas no jogo */
    '.v8m .v8l::before{content:"";position:absolute;left:0;bottom:0;width:0;height:0;',
    'border-style:solid;border-width:0 0 14px 14px;border-color:transparent}',
    '.v8m .v8l.r-incomum::before{border-bottom-color:#5fae74}',
    '.v8m .v8l.r-raro::before{border-bottom-color:#6d9be8}',
    '.v8m .v8l.r-epico::before{border-bottom-color:#e08a34}',
    '.v8m .v8l.r-lendario::before,.v8m .v8l.r-unico::before{border-bottom-color:#d0263c}',
    /* escolhido: moldura clara como o slot selecionado da mochila */
    '.v8m .v8l:hover,.v8m .v8l:focus-visible{background:radial-gradient(ellipse at 50% 60%,rgba(150,128,96,.17),rgba(20,15,12,.55))!important;outline:none}',
    '.v8m .v8l.on{background:radial-gradient(ellipse at 50% 60%,rgba(190,164,120,.34),rgba(34,26,20,.7))!important;',
    'box-shadow:inset 0 0 0 2px var(--cm-title)!important}',
    '.v8m .v8l.no{opacity:.45}',
    /* direita: display do item — divisor e losango da mochila aprovada */
    '.v8m .v8fi{position:relative;border-left:1px solid rgba(201,162,94,.28);',
    'padding-left:36px;text-align:center;font-family:var(--cm-f-serif)!important;',
    'max-height:calc(94vh - 150px);overflow:auto;scrollbar-width:thin}',
    '.v8m .v8fi::before{content:"";position:absolute;left:-5px;top:50%;width:9px;height:9px;',
    'transform:rotate(45deg);border:1px solid var(--cm-gold,#c9a25e);background:#e89646;',
    'box-shadow:inset 0 0 0 2.5px #171310}',
    /* preview grande, nome e raridade centrados (display), stats embaixo */
    '#marketBox .v8pvbig{height:230px;display:flex;align-items:center;justify-content:center}',
    '#marketBox .v8pvbig img{max-width:100%;max-height:230px;object-fit:contain;',
    'filter:drop-shadow(0 10px 14px rgba(0,0,0,.65))}',
    '.v8m .v8fi h3{font-size:30px!important;margin-top:10px;text-transform:none!important;',
    'letter-spacing:0!important;font-family:var(--cm-f-serif)!important}',
    '.v8m .v8fi .rr{font-style:italic}',
    '.v8m .v8fi dl{text-align:left;margin-top:18px}',
    '.v8m .v8fi .fl{max-width:340px;margin:16px auto;font-style:italic}',
    '.v8m .v8ac{justify-content:center;position:sticky;bottom:0;padding:10px 0 4px;',
    'background:linear-gradient(0deg,rgba(6,5,4,.96) 70%,transparent)}',
    /* confirmação compra/venda: caixa pequena centrada, sem véu sobre a tela;
       fundo/botão/fonte/losango são os da banca e da mochila aprovada */
    '#marketBox .v8conf{position:fixed;left:50%;top:50%;z-index:40;width:min(380px,88vw);',
    'transform:translate(-50%,-50%);text-align:center;padding:24px 28px 20px;',
    'font-family:var(--cm-f-serif)!important;color:var(--cm-text);',
    'border:1px solid var(--cm-line-hi);',
    'background:linear-gradient(180deg,#1a1513,#120e0d 40%,#0b0908);',
    'box-shadow:0 24px 70px rgba(0,0,0,.85),inset 0 1px 0 var(--cm-spec)}',
    '#marketBox .v8conf::before{content:"";position:absolute;left:50%;top:-5px;width:9px;height:9px;',
    'transform:translateX(-50%) rotate(45deg);border:1px solid var(--cm-gold,#c9a25e);',
    'background:#e89646;box-shadow:inset 0 0 0 2.5px #171310}',
    '#marketBox .v8conf-ic{height:72px;display:flex;align-items:center;justify-content:center}',
    '#marketBox .v8conf-ic img{max-width:100%;max-height:72px;object-fit:contain;',
    'filter:drop-shadow(0 8px 10px rgba(0,0,0,.65))}',
    '#marketBox .v8conf-q{font-size:20px;line-height:1.4;color:var(--cm-title);margin:10px 0 18px}',
    '#marketBox .v8conf-ac{display:flex;justify-content:center;gap:14px}',
    '#marketBox .v8conf-ac .v8b{min-width:104px;font-family:var(--cm-f-serif)!important}',
    '@media(max-width:980px){.v8m{grid-template-columns:1fr!important}',
    '.v8m .v8fi{border-left:0;padding-left:0}.v8m .v8li{grid-template-columns:repeat(4,minmax(0,1fr))}}'
  ].join('');
  document.head.appendChild(css);

  /* modal pequeno de confirmação, à maneira Dark Souls: pergunta curta,
     Sim/Não, Esc ou clique fora volta sem mexer em nada */
  function confirma(el, pergunta, icone, aoConfirmar, voltaFoco) {
    var velho = el.querySelector('.v8conf');
    if (velho) velho.remove();
    var caixa = document.createElement('div');
    caixa.className = 'v8conf';
    caixa.setAttribute('role', 'alertdialog');
    caixa.setAttribute('aria-label', pergunta);
    if (icone) {
      var ic = document.createElement('div');
      ic.className = 'v8conf-ic';
      var img = document.createElement('img');
      img.alt = '';
      img.draggable = false;
      img.src = icone;
      ic.appendChild(img);
      caixa.appendChild(ic);
    }
    var q = document.createElement('p');
    q.className = 'v8conf-q';
    q.textContent = pergunta;
    caixa.appendChild(q);
    var ac = document.createElement('div');
    ac.className = 'v8conf-ac';
    var sim = document.createElement('button');
    sim.className = 'v8b';
    sim.textContent = 'Sim';
    var nao = document.createElement('button');
    nao.className = 'v8b';
    nao.textContent = 'Não';
    ac.appendChild(sim);
    ac.appendChild(nao);
    caixa.appendChild(ac);
    el.appendChild(caixa);

    function fecha() {
      document.removeEventListener('pointerdown', fora, true);
      caixa.remove();
    }
    function cancela() {
      fecha();
      if (voltaFoco && voltaFoco.focus) voltaFoco.focus();
    }
    function fora(e) {
      if (!caixa.contains(e.target)) {
        e.preventDefault();
        e.stopPropagation();
        cancela();
      }
    }
    sim.onclick = function () { fecha(); aoConfirmar(); };
    nao.onclick = cancela;
    caixa.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cancela(); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault(); e.stopPropagation();
        (document.activeElement === sim ? nao : sim).focus();
      } else if (e.key === 'Enter' || e.key === ' ') e.stopPropagation();
    });
    document.addEventListener('pointerdown', fora, true);
    sim.focus();
    console.log('lojas grid: confirmação aberta — ' + pergunta);
  }

  /* comprar/vender pede confirmação antes; sem estoque, podre ou sem
     Lume para um, o aviso do jogo aparece direto, sem modal inútil */
  function ligaConfirmacao(el) {
    var botoes = el.querySelectorAll('.v8ac [data-n]');
    var principal = botoes[0];
    if (!principal) return;
    var verbo = /Vender/.test(principal.textContent) ? 'Vender' : 'Comprar';
    var unit = parseInt((principal.textContent.match(/(\d+)/) || [])[1], 10) || 0;
    var h3 = el.querySelector('.v8fi h3');
    var nome = h3 ? h3.textContent : '';
    var pv = el.querySelector('.v8pvbig img');
    var icone = pv && (pv.src || pv.getAttribute('src'));
    var semLume = verbo === 'Comprar' && typeof player !== 'undefined' &&
      typeof player.coins === 'number' && unit > 0 && player.coins < unit;

    function pergunta(n) {
      var total = unit * n;
      return verbo + ' ' + (n > 1 ? n + ' × ' : '') + nome +
        (total ? ' por ' + total + ' Lume' : '') + '?';
    }
    botoes.forEach(function (b) {
      var orig = b.onclick;
      if (!orig || b.__conf) return;
      b.__conf = true;
      b.onclick = function (ev) {
        if (semLume) return orig.call(b, ev);
        var n = parseInt(b.dataset.n, 10) || 1;
        confirma(el, pergunta(n), icone, function () { orig.call(b, ev); }, b);
      };
    });
    el.querySelectorAll('.v8li .v8l').forEach(function (b) {
      var orig = b.ondblclick;
      if (!orig || b.__conf) return;
      b.__conf = true;
      b.ondblclick = function (ev) {
        if (semLume || b.classList.contains('no')) return orig.call(b, ev);
        confirma(el, pergunta(1), icone, function () { orig.call(b, ev); }, b);
      };
    });
  }

  function transforma() {
    var el = document.getElementById('marketBox');
    if (!el) return;
    var m = el.querySelector('.v8m');
    if (!m) return;
    if (m.dataset.grid) { ligaConfirmacao(el); return; }
    m.dataset.grid = '1';

    var slots = el.querySelectorAll('.v8li .v8l');
    slots.forEach(function (b) {
      var nome = b.querySelector('b');
      var nomeTxt = nome ? nome.textContent : '';
      var pr = b.querySelector('.pr');
      var prTxt = pr ? pr.childNodes[0].textContent.trim() : '';
      if (nomeTxt) {
        b.title = nomeTxt;
        b.setAttribute('aria-label', nomeTxt + (prTxt ? ', ' + prTxt : ''));
      }
      /* raridade pela mesma função do jogo; canto colorido do slot */
      try {
        var k = String(b.dataset.k || '').split('#')[0];
        var rar = typeof V8 !== 'undefined' && V8.raridadeItem ? V8.raridadeItem(k) : '';
        if (rar) b.classList.add('r-' + rar);
      } catch (e) { /* sem raridade, slot fica como o comum */ }
      /* quantidade/estoque: reaproveita o texto que a linha já trazia */
      var small = b.querySelector('span:not(.pr) small');
      var st = small ? small.textContent : '';
      var q = st.match(/você tem (\d+)/);
      var badge = q ? '×' + q[1] : (/último|pouco|acabou/.test(st) ? st.split(',')[0] : '');
      if (badge && !b.querySelector('.qtd')) {
        var s = document.createElement('span');
        s.className = 'qtd';
        s.textContent = badge;
        b.appendChild(s);
      }
    });

    /* display: preview grande do item escolhido, como na mochila */
    var fi = el.querySelector('.v8fi');
    var sel = el.querySelector('.v8li .v8l.on') || slots[0];
    var img = sel && sel.querySelector('img[data-ic], img');
    if (fi && img && !fi.querySelector('.v8pvbig')) {
      var caixa = document.createElement('div');
      caixa.className = 'v8pvbig';
      var grande = document.createElement('img');
      grande.alt = '';
      grande.draggable = false;
      if (img.dataset.ic) grande.dataset.ic = img.dataset.ic;
      if (img.getAttribute('src')) grande.src = img.getAttribute('src');
      caixa.appendChild(grande);
      fi.insertBefore(caixa, fi.firstChild);
    }

    /* ícone pinta depois (ponte/estúdio): sincroniza o preview com o slot */
    var sincroniza = function () {
      var pv = el.querySelector('.v8pvbig img');
      var orig = el.querySelector('.v8li .v8l.on img, .v8li .v8l img');
      if (pv && orig && orig.getAttribute('src') && pv.getAttribute('src') !== orig.getAttribute('src'))
        pv.src = orig.getAttribute('src');
    };
    sincroniza();
    [300, 900, 2000].forEach(function (t) { setTimeout(sincroniza, t); });

    /* setas andam na grade (5 colunas), Enter escolhe pelo botão mesmo */
    if (!el.__gridKeys) {
      el.__gridKeys = true;
      el.addEventListener('keydown', function (e) {
        var passo = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 5, ArrowUp: -5 }[e.key];
        if (!passo) return;
        var lista = Array.prototype.slice.call(el.querySelectorAll('.v8li .v8l'));
        var i = lista.indexOf(document.activeElement);
        if (i < 0) return;
        var alvo = lista[i + passo];
        if (alvo) { e.preventDefault(); alvo.focus(); alvo.click(); }
      });
    }

    ligaConfirmacao(el);

    console.log('lojas grid: ' + slots.length + ' itens em grade, display do item a direita');
  }

  if (typeof renderMarket === 'function' && !renderMarket.__grid) {
    var _rm = renderMarket;
    renderMarket = function () {
      var r = _rm.apply(this, arguments);
      transforma();
      return r;
    };
    renderMarket.__grid = true;
  }
  /* loja já aberta quando o overlay entra; observador cobre render
     que troca o DOM sem passar pelo embrulho acima */
  transforma();
  var caixaLoja = document.getElementById('marketBox');
  if (caixaLoja && window.MutationObserver) {
    new MutationObserver(function () { transforma(); })
      .observe(caixaLoja, { childList: true });
  }

  console.log('lojas grid: grade igual a mochila, display do item, fonte do jogo');
})();
