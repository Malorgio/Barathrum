/* ---------- PAUSA E INVENTÁRIO (Felipe, 30/12, branch Muse) ----------
   Pausa: linha de estado só lugar e save (sem Vida, sem Lume);
   sem Mapa; "Mochila e equipamento" vira "Inventário";
   "Voltar ao título" vira "Sair"; Configurações e Comandos numa
   tela só, no design que já existe (painel de comandos com as
   configurações embaixo, mesma lista rolável, mesma busca).
   Inventário: título da tela troca e abrir soa baú de madeira
   (tábua grave + corrente solta do banco CC0), não zíper.
   HUD, save e mecânica não mudam. */
(function () {
  if (window.__pausaInventario) return;
  window.__pausaInventario = true;

  var montaAtual = null;
  function instala() {
    if (!window.V8 || !V8.montaPausa) return false;
    /* o overlay da pausa util (89zzz18) embrulha montaPausa depois
       deste script: se o embrulho de cima nao e o nosso, embrulha de
       novo por cima, senao ele re-adiciona Vida/Lume/Mapa */
    if (V8.montaPausa === montaAtual) return true;
    var _monta = V8.montaPausa;
    var monta = function (pa, opts) {
      _monta(pa, opts);
      var c = pa.firstChild; if (!c) return;
      var gd = c.querySelector('.guarda');
      if (gd) gd.textContent = gd.textContent.split(/\s*·\s*/)
        .filter(function (t) { return !/^Vida /.test(t) && !/^Lume /.test(t); })
        .join('  ·  ');
      var botoes = Array.prototype.slice.call(c.querySelectorAll('button.o'));
      var acha = function (re) { return botoes.find(function (b) { return re.test(b.textContent); }); };
      var inv = acha(/^Mochila/); if (inv) inv.textContent = 'Inventário';
      var mapa = acha(/^Mapa$/); if (mapa) mapa.remove();
      var sair = acha(/^Voltar ao título$/); if (sair) sair.textContent = 'Sair';
      /* uma tela só: o botão abre o painel de comandos e as
         configurações entram na mesma lista, embaixo */
      var cfg = acha(/^Configura/);
      var cmd = acha(/^Comandos$/);
      if (cfg && opts && opts.comandos) {
        cfg.textContent = 'Controles'; /* Felipe, 31/12: a tela se chama Controles */
        cfg.onclick = function () {
          opts.comandos();
          var h2 = pa.querySelector('h2');
          if (h2) h2.textContent = 'Controles';
          var L = pa.querySelector('#v8cl');
          if (L && V8.ajustes && !L.querySelector('[data-ajustes-juntos]')) {
            var h3 = document.createElement('h3');
            h3.textContent = 'Imagem, som e acesso';
            h3.setAttribute('data-ajustes-juntos', '1');
            L.appendChild(h3);
            var caixa = document.createElement('div');
            V8.ajustes(caixa);
            while (caixa.firstChild) L.appendChild(caixa.firstChild);
          }
          if (L) Array.prototype.forEach.call(L.querySelectorAll('.v8r > span'), function (sp) {
            if (/^Mochila/.test(sp.textContent)) sp.firstChild.textContent = sp.firstChild.textContent.replace(/^Mochila/, 'Inventário');
          });
          console.log('pausa: controles numa tela so');
        };
      }
      if (cmd) cmd.remove();
      Array.prototype.forEach.call(c.querySelectorAll('button.o'), function (b, i) {
        b.dataset.pausaAtalho = String(i + 1); b.title = 'Tecla ' + (i + 1);
      });
      console.log('pausa: ' + (gd ? gd.textContent : '') + ' | botoes ' +
        Array.prototype.map.call(c.querySelectorAll('button.o'), function (b) { return b.textContent; }).join(', '));
    };
    monta.__pausaInventario = true;
    montaAtual = monta;
    V8.montaPausa = monta;
    return true;
  }

  /* inventário: título e baú de madeira ao abrir, tampa ao fechar.
     Observa a classe da tela: toggleEquip interno não é global. */
  function tituloInventario() {
    /* a tela real e .mz (89zzz23), nao #equip: titulo em h1/h2 */
    document.querySelectorAll('.mz h1,.mz h2,#equip h1,#equip h2').forEach(function (h) {
      if (h.textContent.trim() === 'Mochila') { h.textContent = 'Inventário'; console.log('inventario: titulo Inventario'); }
    });
  }
  function observaEquip() {
    var el = document.getElementById('equip');
    if (!el) return false;
    if (el.__pausaInventario) return true;
    el.__pausaInventario = true;
    var aberta = el.classList.contains('open');
    var bau = function (abrindo) {
      try {
        console.log('inventario: bau ' + (abrindo ? 'abrindo' : 'fechando') + ' pedido'); if (!window.V8 || !V8.som) { console.log('inventario: bau sem V8.som'); return; }
        var pp = window.__player; var x = pp ? pp.pos.x : 0, z = pp ? pp.pos.z : 0;
        if (abrindo) {
          console.log('inventario: bau abrindo som=' + V8.som('tabua', x, z, { v: .5, rate: .55, bus: 'tela', livre: 1 }));
          setTimeout(function () { V8.som('correnteSolta', x, z, { v: .22, rate: .7 }); }, 150);
          console.log('inventario: bau de madeira abrindo');
        } else {
          console.log('inventario: bau fechando som=' + V8.som('tabua', x, z, { v: .38, rate: .45, bus: 'tela', livre: 1 }));
          console.log('inventario: tampa do bau fechando');
        }
      } catch (e) { console.log('inventario: bau erro ' + (e && e.message)); }
    };
    new MutationObserver(function () {
      var on = el.classList.contains('open');
      if (on !== aberta) bau(on);
      aberta = on;
      if (on) tituloInventario();
    }).observe(el, { attributes: true, attributeFilter: ['class'], childList: true, subtree: false });
    /* o título nasce no render depois da classe: vigia leve enquanto aberta */
    setInterval(tituloInventario, 400);
    return true;
  }

  /* caminho direto no DOM: se o embrulho nao ficar por cima (ordem de
     avaliacao dos modulos), a pausa aberta e corrigida na tela.
     Idempotente; o botao de comandos fica escondido para ser clicado
     pela tela unica. */
  function transformaPausa() {
    var pa = document.getElementById('v8pausa');
    if (!pa || !pa.classList.contains('open')) return;
    var c = pa.firstChild; if (!c) return;
    var gd = c.querySelector('.guarda');
    if (gd && /Vida |Lume /.test(gd.textContent)) {
      gd.textContent = gd.textContent.split(/\s*·\s*/)
        .filter(function (t) { return !/^Vida /.test(t) && !/^Lume /.test(t); })
        .join('  ·  ');
      console.log('pausa: ' + gd.textContent);
    }
    var botoes = Array.prototype.slice.call(c.querySelectorAll('button.o'));
    var acha = function (re) { return botoes.find(function (b) { return re.test(b.textContent); }); };
    var inv = acha(/^Mochila/); if (inv) inv.textContent = 'Inventário';
    var mapa = acha(/^Mapa$/); if (mapa) mapa.remove();
    var sair = acha(/^Voltar ao título$/); if (sair) sair.textContent = 'Sair';
    var cfg = acha(/^Configura/);
    var cmd = acha(/^Comandos$/);
    if (cmd) cmd.style.display = 'none';
    if (cfg && cmd && !cfg.dataset.telaUnica) {
      cfg.dataset.telaUnica = '1';
      cfg.textContent = 'Controles'; /* Felipe, 31/12: a tela se chama Controles */
      cfg.onclick = function () {
        cmd.click();
        var h2 = pa.querySelector('h2');
        if (h2) h2.textContent = 'Controles';
        var L = pa.querySelector('#v8cl');
        if (L && V8.ajustes && !L.querySelector('[data-ajustes-juntos]')) {
          var h3 = document.createElement('h3');
          h3.textContent = 'Imagem, som e acesso';
          h3.setAttribute('data-ajustes-juntos', '1');
          L.appendChild(h3);
          var caixa = document.createElement('div');
          V8.ajustes(caixa);
          while (caixa.firstChild) L.appendChild(caixa.firstChild);
        }
        if (L) Array.prototype.forEach.call(L.querySelectorAll('.v8r > span'), function (sp) {
          if (/^Mochila/.test(sp.textContent) && sp.firstChild) sp.firstChild.textContent = sp.firstChild.textContent.replace(/^Mochila/, 'Inventário');
        });
        console.log('pausa: controles numa tela so');
      };
    }
    Array.prototype.forEach.call(c.querySelectorAll('button.o'), function (b, i) {
      if (b.style.display !== 'none') { b.dataset.pausaAtalho = String(i + 1); b.title = 'Tecla ' + (i + 1); }
    });
  }

  instala(); observaEquip();
  /* vigia permanente: boot longo, embrulho tardio do 89zzz18 e pausa
     aberta muito depois (provincia/Aldermere) — sem prazo, senao a
     pausa antiga volta apos 10 minutos de jogo */
  setInterval(function () { instala(); observaEquip(); transformaPausa(); }, 700);
  var stTri=document.createElement('style');stTri.id='triangulos-pontas';
  stTri.textContent='.mz .c u{display:none!important}';document.head.appendChild(stTri);
  console.log('pausa/inventario: sem vida/lume, sem mapa, sair, tela unica, bau de madeira');
})();
