/* ---------- MOCHILA COM HIERARQUIA (auditoria da interface) ----------
   Três áreas e uma faixa: à esquerda o corpo com o que está vestido e empunhado; no meio
   uma lista só, agrupada por tipo, sem caixas; à direita a ficha da coisa escolhida, com o
   que fazer com ela. O cinto vira uma faixa embaixo. A regra de espaço da bolsa continua
   a mesma (72-inventario): só deixou de ser desenhada em grade. */
{
  const ORD=['armas','vestes','cura','comida','munição','ofício','mercadoria','missão'];
  const NOME={armas:'Armas',vestes:'Vestes',cura:'Cura',comida:'Comida','munição':'Munição','ofício':'Ofício',mercadoria:'Mercadoria','missão':'Coisas de lugar'};
  const css=document.createElement('style');css.textContent=`
  #equipList .v8lista{grid-template-columns:minmax(230px,300px) minmax(0,1fr) minmax(260px,340px)!important;gap:0 44px!important;align-items:start}
  .v8lista .v8cab{padding-bottom:14px;margin-bottom:18px;border-bottom:1px solid rgba(161,139,101,.2)}
  .v8lista .v8cab h2{font:400 28px Cinzel,serif!important;letter-spacing:.08em!important;color:#eae2d2!important;margin-right:22px!important}
  .v8lista .v8f{font:400 15.5px Alegreya,serif;padding:6px 2px;margin:0 6px;border-bottom-width:1px}
  .v8lista .v8f.on{color:#eae2d2;border-color:#973029}
  .v8lista .v8cab input{background:none;border:0;border-bottom:1px solid rgba(161,139,101,.35);min-height:30px;width:170px;padding:4px 2px}
  .v8lista .v8cab [data-x]{display:none}
  .v8lista .v8s{width:46px;height:46px;background:rgba(8,7,6,.35);box-shadow:inset 0 0 0 1px rgba(161,139,101,.22)}
  .v8lista .v8s.co{background:none;box-shadow:inset 0 0 0 1px rgba(161,139,101,.1)}
  .v8lista .v8co{grid-template-columns:46px 1fr 46px}
  .v8lista .v8re{border-top:1px solid rgba(161,139,101,.16);padding-top:12px;font-size:15px}
  .v8lista #v8gr{position:relative;width:auto!important;height:auto!important;max-height:min(60vh,560px);overflow:auto;background:none!important;box-shadow:none!important;scrollbar-width:thin;padding-right:6px}
  .v8lista #v8gr .v8ce{display:none}
  .v8lista #v8gr h4{font:400 12px Cinzel,serif;letter-spacing:.22em;text-transform:uppercase;color:#8f846f;margin:18px 0 4px;padding-bottom:5px;border-bottom:1px solid rgba(161,139,101,.14)}
  .v8lista #v8gr h4:first-child{margin-top:0}.v8lista #v8gr.busca h4{display:none}
  .v8lista .v8i{position:relative!important;left:auto!important;top:auto!important;width:auto!important;height:46px!important;display:grid!important;grid-template-columns:40px 1fr auto;gap:14px;align-items:center;justify-content:stretch!important;
    padding:0 10px 0 8px;background:none!important;box-shadow:none!important;cursor:pointer;border-bottom:1px solid rgba(161,139,101,.07)}
  .v8lista .v8i img{width:40px!important;height:40px!important}
  .v8lista .v8i small{display:none}
  .v8lista .v8i .nm{font:400 16.5px Alegreya,serif;color:#d8cfbd;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .v8lista .v8i .nm u{text-decoration:none;font:400 13px Alegreya Sans,sans-serif;color:#8f846f;margin-left:10px}
  .v8lista .v8i .q{font:500 15px Alegreya Sans,sans-serif;color:#b9ad96;min-width:34px;text-align:right}
  .v8lista .v8i em{left:58px!important;bottom:6px!important;max-width:120px;height:2px}
  .v8lista .v8i::before{content:'';position:absolute;left:0;top:22%;bottom:22%;width:2px;background:transparent}
  .v8lista .v8i:hover,.v8lista .v8i:focus-visible,.v8lista .v8i.sel{background:linear-gradient(90deg,rgba(151,48,41,.2),rgba(151,48,41,.04) 70%,transparent)!important}
  .v8lista .v8i.sel::before,.v8lista .v8i:focus-visible::before{background:#973029}
  .v8lista .v8i.sel .nm,.v8lista .v8i:hover .nm{color:#f1e9d8}
  .v8lista .v8i.of{display:none!important}
  .v8lista .v8i.raro .nm{color:#9fb4c9}.v8lista .v8i.epico .nm{color:#b79fcf}.v8lista .v8i.lendario .nm{color:#d6b46e}
  .v8lista .v8fi{min-height:0;padding-left:28px;border-left:1px solid rgba(161,139,101,.16)}
  .v8lista .v8fi h3{font:400 24px Cinzel,serif!important;letter-spacing:.04em!important;color:#eae2d2}
  .v8lista .v8fi .v8fx{display:block;width:150px;height:150px;margin:4px auto 10px;object-fit:contain;filter:drop-shadow(0 6px 8px rgba(0,0,0,.6))}
  .v8lista .v8b{background:none;border:0;border-bottom:1px solid rgba(161,139,101,.45);padding:6px 2px;margin-right:12px;min-height:32px}
  .v8lista .v8b:hover,.v8lista .v8b:focus-visible{border-color:#973029;color:#f1e9d8}
  .v8lista .v8ci{grid-column:1/-1;margin-top:20px;padding-top:14px;border-top:1px solid rgba(161,139,101,.2);gap:10px}
  .v8lista .v8ci>span:first-child{font:400 12px Cinzel,serif;letter-spacing:.22em;text-transform:uppercase;color:#8f846f;margin-right:8px}
  .v8lista .v8rod{grid-column:1/-1;display:flex;justify-content:flex-end;gap:22px;margin-top:14px;font:400 13px Alegreya Sans,sans-serif;color:#8f846f;letter-spacing:.04em}
  .v8lista .v8rod kbd{display:inline-block;min-width:16px;padding:1px 6px;margin-right:6px;border:1px solid rgba(161,139,101,.45);font:600 11px Alegreya Sans,sans-serif;color:#d8ccae}
  /* tudo cabe numa tela: corpo, lista e ficha têm a mesma altura; a lista e a ficha rolam por dentro */
  #equipBox:has(.v8lista){max-height:100dvh!important;overflow:hidden!important;padding-top:18px!important;padding-bottom:12px!important}
  .v8lista .v8cab{margin-bottom:12px;padding-bottom:10px}
  .v8lista .v8co{height:calc(100dvh - 350px);max-height:420px;grid-template-rows:1fr}
  .v8lista .v8co>div{gap:5px}
  .v8lista .v8re{grid-template-columns:auto auto auto auto;gap:2px 12px;font-size:14px;margin-top:8px}
  .v8lista #v8gr{max-height:calc(100dvh - 230px)}
  .v8lista .v8fi{max-height:calc(100dvh - 230px);overflow:auto;scrollbar-width:thin;font-size:15px;padding-right:6px}
  .v8lista .v8fi .v8fx{width:110px;height:110px;margin:0 auto 6px}
  .v8lista .v8fi .v8ac{position:sticky;bottom:0;padding:10px 0 4px;background:linear-gradient(0deg,rgba(6,5,4,.96) 70%,transparent)}
  .v8lista .v8base{grid-column:1/-1;display:flex;align-items:center;gap:34px;margin-top:10px;padding-top:10px;border-top:1px solid rgba(161,139,101,.2)}
  .v8lista .v8base .v8ci{margin:0!important;padding:0!important;border:0!important;flex-wrap:nowrap!important;flex:none}.v8lista .v8base .v8ci .v8s{width:40px;height:40px}.v8lista .v8base #v8loja{flex:1;min-width:0}.v8lista .v8base #v8loja .v8ci{flex-wrap:wrap!important}.v8lista .v8base #v8loja .v8ci{gap:4px 14px}.v8lista .v8base #v8loja .v8b{font-size:14.5px;min-height:28px;padding:3px 2px}
  .v8lista .v8rod{margin:0 0 0 auto!important;flex-wrap:wrap;gap:6px 16px;max-width:330px}
  .v8lista .v8cab h2{font-family:Cinzel,serif!important}
  .v8lista #v8pv{position:relative;display:flex;justify-content:center}.v8lista .v8co+div{margin-top:10px!important}.v8lista #v8pv{align-items:flex-start}.v8lista #v8pv canvas{height:88%!important;width:auto!important;max-width:100%!important;border:0!important}.v8lista [data-a=move]{display:none}
  @media(max-width:980px){#equipList .v8lista{grid-template-columns:1fr!important}}
  `;document.head.appendChild(css);
  const _r=renderEquip;
  renderEquip=function(){_r.apply(this,arguments);const el=document.getElementById('equipList'),inv=el&&el.querySelector('.v8inv');if(!inv)return;inv.classList.add('v8lista','v8grade');
    const L=V8.bolsa(),de=k=>L.find(i=>i.key===k),gr=inv.querySelector('#v8gr');if(!gr)return;
    const ns=[...gr.querySelectorAll('.v8i')].map(n=>({n,i:de(n.dataset.k)})).filter(o=>o.i);
    ns.sort((a,b)=>(ORD.indexOf(a.i.cat)-ORD.indexOf(b.i.cat))||a.i.nome.localeCompare(b.i.nome));
    let cat=null;for(const {n,i} of ns){if(i.cat!==cat){cat=i.cat;const h=document.createElement('h4');h.textContent=NOME[cat]||cat;gr.appendChild(h);}
      const est=i.est&&i.est!=='fresco'?'<u>'+i.est+'</u>':'';
      if(!n.querySelector('.nm'))n.insertAdjacentHTML('beforeend','<span class="nm">'+i.nome+est+'</span><span class="q">'+(i.n>1?'×'+i.n:'')+'</span>');gr.appendChild(n);}
    /* grupos que a aba ou a busca esvaziou somem junto */
    const poda=()=>gr.querySelectorAll('h4').forEach(h=>{let x=h.nextElementSibling,vis=false;while(x&&x.tagName!=='H4'){if(!x.classList.contains('of')){vis=true;break;}x=x.nextElementSibling;}h.style.display=vis?'':'none';});poda();
    const bu=inv.querySelector('#v8bu');if(bu)bu.addEventListener('input',()=>{gr.classList.toggle('busca',!!bu.value);poda();});
    /* arrastar não faz sentido numa lista: o clique escolhe, o duplo clique usa */
    gr.addEventListener('pointermove',e=>e.stopPropagation(),true);
    const base=document.createElement('div');base.className='v8base';inv.appendChild(base);const ci=gr.parentNode.querySelector(':scope > .v8ci');if(ci)base.appendChild(ci);const lo=inv.querySelector('#v8loja');if(lo)base.appendChild(lo);
    const rod=document.createElement('div');rod.className='v8rod';const t=k=>V8.tecla?V8.tecla(k):'';
    rod.innerHTML='<span class="lume">Lume <b>'+Math.floor(player.coins)+'</b></span><span><kbd>Enter</kbd>usar ou vestir</span><span><kbd>Del</kbd>largar</span><span><kbd>Shift</kbd>marcar vários</span><span><kbd>'+(t('mochila')||'Tab')+'</kbd>fechar</span>';base.appendChild(rod);
    /* a ficha ganha o retrato 3D da coisa escolhida */
    const fi=inv.querySelector('#v8fi');if(fi){const pin=()=>{const k=fi.dataset.k,i=k&&de(k);if(!i||fi.querySelector('.v8fx'))return;const h=fi.querySelector('h3');if(!h||!V8.img)return;
      const w=document.createElement('div');w.innerHTML=V8.img(i.k);const im=w.firstElementChild;if(im){im.classList.add('v8fx');h.after(im);}};
      pin();new MutationObserver(pin).observe(fi,{childList:true});}
  };
}
