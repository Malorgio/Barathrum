/* ---------- LOADING E ÍCONES (30/12, branch Muse) ----------
   No Barathrum-novo faltam os dados que o app real traz na pasta: ícones de
   item, plantas, vídeos e pacotes de região baixam na primeira vez. O pedido
   repetido sem parar (pacote que falhou sendo pedido a cada quadro, ícone
   quebrado para sempre) é o que pesava e apagava os ícones. Aqui o pedido de
   pacote é deduplicado e a falha espera antes de tentar de novo; ícone que
   falhou tenta de novo com espera crescente em vez de ficar quebrado. */
{
  const origPacote = window.__pacote;
  if (origPacote && !origPacote.__dedup) {
    const emCurso = new Map();
    const dedup = n => {
      if (emCurso.has(n)) return emCurso.get(n);
      /* falha nunca é permanente: Lagoa/Lumia marcavam erro na sessão e o
         píer, a ruína e a Capela sumiam; Aldermere caía na vila antiga
         embutida e a obra marcava fase=1 para sempre. Quem monta a cidade
         espera esta promessa uma única vez, então ela NÃO pode desistir:
         tenta até o pacote chegar, com espera crescente até 20s. */
      const p = (async () => {
        for (let vez = 0; ; vez++) {
          try { return await origPacote(n); }
          catch (e) { await new Promise(r => setTimeout(r, Math.min(20000, 1000 * Math.pow(2, vez)))); }
        }
      })().then(
        v => { emCurso.delete(n); return v; },
        e => { emCurso.delete(n); throw e; });
      emCurso.set(n, p);
      return p;
    };
    dedup.__dedup = true;
    window.__pacote = dedup;
  }
  /* ícone de item/planta/hud que falhou: tenta de novo, sem glifo quebrado */
  document.addEventListener('error', e => {
    const el = e.target;
    if (!el || el.tagName !== 'IMG') return;
    /* ícone de item com ponte do app: quem repinta é a ponte (data URL).
       Este listener punha opacity 0 e re-tentava o file:// por cima do
       data URL já pintado, e a mochila ficava vazia para sempre. */
    if (el.dataset && el.dataset.ic && window.barathrumDados) return;
    const src = el.getAttribute('src') || '';
    if (!src.includes('dados/')) return;
    const vez = (el.__tentativas || 0) + 1;
    if (vez > 6) return;
    el.__tentativas = vez;
    el.style.opacity = '0';
    setTimeout(() => {
      el.onload = () => { el.style.opacity = ''; };
      el.src = src.split('?')[0] + '?r=' + vez;
    }, 1500 * vez);
  }, true);
}
