/* ---------- LOADING SEM ALCUNHA (Felipe, 30/12, branch Muse) ----------
   Nas telas de passagem/loading com nome de local (ex.: Lagoa da
   Revelação), sai o texto menor logo abaixo do nome: a alcunha
   ("onde a água devolve", "a das Torres", "a da Forja"...).
   Fica só o nome do lugar.
   Não mexe no parágrafo de história da cidade (#pas.hist, que ocupa
   o mesmo h2 quando existe) nem na carta de item (#pas.item), nem
   na dica de baixo da tela (#pas p). O loading clássico (#loading),
   que também punha um texto menor sob o nome, perde esse texto. */
loadingSemAlcunha: {
  /* a alcunha nem chega à tela: destino devolve o subtítulo vazio */
  if (V8.destino) {
    const _destino = V8.destino;
    V8.destino = function () {
      const d = _destino.apply(this, arguments);
      if (Array.isArray(d)) d[1] = '';
      return d;
    };
  }
  /* e o h2 vazio (com a linha fina dele) não aparece na passagem comum;
     história da cidade e carta de item seguem mostrando o texto delas */
  const css = document.createElement('style');
  css.textContent =
    '#pas:not(.hist):not(.item) h2{display:none!important}' +
    '#loading p{display:none!important}';
  document.head.appendChild(css);
  console.log('loading sem alcunha: so o nome do lugar');
}
