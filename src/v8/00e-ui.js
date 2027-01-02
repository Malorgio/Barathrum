/* ---------- SISTEMA DE INTERFACE: TOKENS E AJUDAS (auditoria de UX/UI, 31/12/2026) ----------
   Os valores que as telas aprovadas já usam, com nome. Nada aqui muda o desenho: as telas passam a
   ler daqui em vez de repetir números soltos. Tabela completa em docs/DESIGN-SYSTEM.md.
   V8ui.porUltimo(estilo): mantém folhas de estilo no fim do <head>, na ordem em que pediram, só
   quando outra entra depois delas. Substitui os relógios que reenviavam a folha a cada 1,2 e 1,5 s
   e faziam o navegador recalcular o estilo da página inteira sem nada ter mudado. */
(function () {
  if (window.V8ui) return;
  const st = document.createElement('style');
  st.id = 'ui-tokens';
  st.textContent = `:root{
  /* cor */
  --b-fundo:#0a0806;--b-painel:rgba(10,9,8,.5);--b-painel-borda:rgba(205,191,159,.06);
  --b-casa:rgba(7,7,6,.5);--b-casa-vazia:rgba(7,7,6,.22);--b-casa-borda:rgba(205,191,159,.10);--b-casa-hud-vazia:rgba(8,7,6,.34);
  --b-casa-sel:#f4ecd9;--b-casa-cheia-borda:rgba(201,163,106,.72);
  --b-ouro:#c9a36a;--b-ouro-fio:rgba(201,163,106,.55);--b-fio:rgba(226,208,172,.42);
  --b-texto:#e6ddcb;--b-texto-2:#cbc2b0;--b-texto-3:#aea493;--b-texto-off:#6f675b;
  --b-perigo:#b8433a;--b-cura:#7fae74;--b-frio:#8fb3c9;--b-doenca:#a3a257;--b-lume:#e8d6a6;
  --b-r-comum:#cbc2b0;--b-r-incomum:#5fae74;--b-r-raro:#6d9be8;--b-r-epico:#e08a34;--b-r-lendario:#d0263c;
  /* espaço: escala de 4 */
  --b-e1:4px;--b-e2:8px;--b-e3:12px;--b-e4:16px;--b-e5:24px;--b-e6:32px;--b-e7:48px;--b-e8:64px;
  /* tamanhos oficiais */
  --b-casa-tam:92px;--b-casa-gap:9px;/* casa da HUD: 5 u, escrito no próprio #hx (--u vive lá) */
  --b-t-titulo:30px;--b-t-nome:42px;--b-t-corpo:17px;--b-t-legenda:13px;--b-t-valor:24px;
  --b-f-serif:Alegreya,Georgia,serif;--b-f-titulo:Alegreya,Georgia,serif;--b-f-num:"Alegreya Sans",system-ui,sans-serif;
  /* movimento: curto e pesado, sem quique */
  --b-d-rapido:120ms;--b-d-abre:220ms;--b-d-fecha:160ms;--b-ease:cubic-bezier(.2,.7,.3,1);
}`;
  (document.head || document.documentElement).appendChild(st);

  const fila = [];
  let obs = null, agendado = false;
  const arruma = () => {
    agendado = false;
    const vivos = fila.filter(e => e.isConnected);
    if (!vivos.length) return;
    const pai = vivos[0].parentNode;
    const fim = Array.prototype.slice.call(pai.children, -vivos.length);
    if (fim.every((e, i) => e === vivos[i])) return; /* já estão no fim e em ordem */
    for (const e of vivos) pai.appendChild(e);
  };
  /* Modal pequeno (.v8conf, compra e venda, jogar fora): enquanto ele está aberto, as teclas são dele.
     Este módulo carrega antes de 70-comandos, que no Esc fechava a loja inteira e deixava o modal solto
     sobre o mundo. Esc e Não cancelam; ← → trocam; Enter e Espaço apertam o botão em foco. */
  addEventListener('keydown', e => {
    const m = document.querySelector('.v8conf');
    if (!m) return;
    const bs = Array.prototype.slice.call(m.querySelectorAll('button:not([data-m])'));
    if (!bs.length) return;
    const nao = m.nao || bs[bs.length - 1];
    const k = e.key;
    if (k === 'Escape') nao.click();
    else if (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'Tab') { const i = bs.indexOf(document.activeElement); bs[(i + (k === 'ArrowLeft' ? bs.length - 1 : 1)) % bs.length].focus(); }
    else if ((k === 'ArrowUp' || k === 'ArrowDown') && m.muda) m.muda((k === 'ArrowUp' ? 1 : -1) * (e.shiftKey ? 10 : 1));
    else if (k === 'Enter' || k === ' ') (m.contains(document.activeElement) && document.activeElement.tagName === 'BUTTON' ? document.activeElement : nao).click();
    else return;
    e.preventDefault(); e.stopImmediatePropagation();
  }, true);
  /* A janela pequena do jogo, uma só: comprar, vender, jogar fora. o = {texto, sub, img, sim, nao, max, faz, volta, perigo}
     texto e sub podem ser função da quantidade; com max > 1 aparecem − e +, e as setas ↑ ↓ mudam a conta.
     Em perigo, o foco começa no Não: Enter por engano não joga nada fora. */
  const pergunta = o => {
    fechaPergunta();
    const cx = document.createElement('div'), veu = document.createElement('div'), t = (v, n) => typeof v === 'function' ? v(n) : v || '';
    let n = 1; veu.className = 'v8veu'; cx.className = 'v8conf' + (o.img ? '' : ' so') + (o.perigo ? ' per' : ''); cx.setAttribute('role', 'alertdialog');
    cx.innerHTML = (o.img ? '<div class="ic">' + o.img + '</div>' : '') + '<div class="tx"><p></p><span></span>' + (o.max > 1 ? '<div class="qt"><button tabindex="-1" data-m="-1" aria-label="Menos">−</button><b></b><button tabindex="-1" data-m="1" aria-label="Mais">+</button></div>' : '') + '</div><div class="ac"><button class="bt sim"></button><button class="bt nao"></button></div>';
    const q = s => cx.querySelector(s), sim = q('.sim'), nao = q('.nao');
    const diz = () => { q('.tx p').textContent = t(o.texto, n); q('.tx span').textContent = t(o.sub, n); cx.setAttribute('aria-label', t(o.texto, n)); if (o.max > 1) q('.qt b').textContent = n; };
    cx.muda = d => { if (!(o.max > 1)) return false; n = Math.max(1, Math.min(o.max, n + d)); diz(); return true; };
    sim.textContent = o.sim || 'Sim'; nao.textContent = o.nao || 'Cancelar'; diz();
    const fim = () => { veu.remove(); cx.remove(); };
    nao.onclick = veu.onpointerdown = e => { if (e) { e.preventDefault(); e.stopPropagation(); } fim(); if (o.volta) o.volta(); };
    sim.onclick = () => { const k = n; fim(); o.faz(k); };
    cx.querySelectorAll('[data-m]').forEach(b => b.onclick = e => cx.muda(+b.dataset.m * (e.shiftKey ? 10 : 1)));
    cx.onpointerdown = e => e.stopPropagation(); cx.nao = nao;
    document.body.append(veu, cx); (o.perigo ? nao : sim).focus({ focusVisible: true });
  };
  const fechaPergunta = () => document.querySelectorAll('.v8conf,.v8veu').forEach(e => e.remove());
  window.V8ui = {
    pergunta, fechaPergunta,
    porUltimo(e) {
      if (fila.indexOf(e) < 0) fila.push(e);
      if (!obs && window.MutationObserver && e.parentNode) {
        obs = new MutationObserver(() => { if (!agendado) { agendado = true; queueMicrotask(arruma); } });
        obs.observe(e.parentNode, { childList: true });
      }
      arruma();
    },
    /* número com vírgula decimal, como o resto do jogo: 1.6 vira 1,6 */
    num(v, casas = 1) { return (+v).toFixed(casas).replace(/\.0+$/, '').replace('.', ','); }
  };
})();
