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
    const emCurso = new Map(), falhouEm = new Map();
    const dedup = n => {
      if (emCurso.has(n)) return emCurso.get(n);
      const t = falhouEm.get(n) || 0;
      if (Date.now() - t < 20000) return Promise.reject(new Error('falta dados/' + n + '.js'));
      const p = origPacote(n).then(
        v => { emCurso.delete(n); falhouEm.delete(n); return v; },
        e => { emCurso.delete(n); falhouEm.set(n, Date.now()); throw e; });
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
