/* ---------- V8.22 — PAINÉIS NA MESMA MÃO ----------
   Fogueira, diário, caminhos, personagem, bestiário, receitas e baú deixam a
   caixa no meio da tela. Folha escura, título à esquerda, um fio de bronze,
   brasa só no foco. Fechar é uma tecla escrita no rodapé, não um botão largo. */
{
  const css=document.createElement('style'),C='body :is(#specialBox,#skillBox,#journalBox,#bestBox,#recipesBox,#chestBox,#bonfireBox)',O='body :is(#special,#skillTree,#journal,#bestiary,#recipes,#chest)';
  css.textContent=`
   ${O}{background:linear-gradient(90deg,rgba(7,5,5,.97),rgba(8,6,5,.92) 48%,rgba(7,5,5,.74))!important;backdrop-filter:none!important}
   ${O}:not(#skillTree):not(#bestiary){justify-content:flex-start!important}
   ${C}{background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;color:var(--texto);font:400 18px/1.45 Alegreya,serif;outline:0}
   ${C}::before,${C}::after{display:none!important}
   body :is(#specialBox,#journalBox,#recipesBox,#chestBox){width:min(620px,92vw)!important;max-width:none!important;max-height:100dvh!important;height:100dvh;margin:0 0 0 clamp(18px,7vw,120px)!important;padding:max(5vh,28px) 22px 84px 24px!important;overflow:auto;box-sizing:border-box;scrollbar-width:thin;scrollbar-color:var(--ferro) transparent}
   body #skillBox{width:min(1240px,92vw)!important;max-width:none!important;max-height:100dvh!important;height:100dvh;margin:0!important;padding:max(5vh,28px) 22px 84px!important;overflow:auto;box-sizing:border-box}
   ${C} h2{font:400 clamp(30px,3.4vw,42px)/1.15 Cinzel,serif!important;letter-spacing:.02em!important;text-indent:0!important;text-transform:none!important;text-align:left!important;color:var(--osso)!important;text-shadow:0 1px 4px #000!important;margin:0 0 14px!important;padding:0 0 14px!important;background:linear-gradient(90deg,var(--bronze),var(--ferro) 55%,transparent) 0 100%/100% 1px no-repeat!important;-webkit-text-fill-color:currentColor}
   ${C} .sub2{font:400 18px/1.4 Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important;text-align:left!important;color:var(--nota)!important;margin:-4px 0 22px!important}
   ${C} h3{font:500 21px/1.3 Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important;text-align:left!important;color:var(--osso)!important;margin:26px 0 6px!important;border:0!important;padding:0!important}
   ${C} :is(p,article,.m){font-style:normal!important}
   ${C} :is(small,.sub){font:400 16px/1.4 Alegreya Sans,sans-serif!important;letter-spacing:0!important;color:var(--nota)!important;text-transform:none!important}
   body #journalList article{border:0!important;background:none!important;padding:9px 0!important;border-bottom:1px solid rgba(74,64,56,.45)!important}

   /* linhas que se escolhem */
   ${C} :is(.bfBtn,.eqBtn,.spRow){background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;text-shadow:0 1px 3px #000!important;color:var(--texto)}
   ${C} :is(.bfBtn,.eqBtn){position:relative;isolation:isolate;font:400 21px/1.3 Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important;text-align:left!important;min-height:46px;padding:9px 12px 9px 0!important;margin:0!important;transform:none!important;cursor:pointer}
   ${C} :is(.bfBtn,.eqBtn) b{font:400 22px/1.25 Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important}
   ${C} :is(.bfBtn,.eqBtn,.skNode)::before{content:'';position:absolute;inset:0;left:-18px;z-index:-1;opacity:0;transition:opacity .14s;background:linear-gradient(90deg,rgba(150,52,30,.62),rgba(120,36,24,.20) 46%,transparent 86%)!important}
   ${C} :is(.bfBtn,.eqBtn,.skNode)::after{content:''!important;display:block!important;position:absolute;left:-24px;top:14%;bottom:14%;width:7px;height:auto;opacity:0;transition:opacity .14s;background:linear-gradient(#f2b36b,#c4512f)!important;clip-path:polygon(0 0,100% 50%,0 100%)}
   ${C} :is(.bfBtn,.eqBtn,.skNode):hover::before{opacity:.45}${C} :is(.bfBtn,.eqBtn,.skNode):focus::before,${C} :is(.bfBtn,.eqBtn,.skNode):focus::after{opacity:1}${C} :is(.bfBtn,.eqBtn,.skNode):is(:hover,:focus){color:var(--osso);outline:0}
   ${C} .bfBtn .ic{display:none}${C} .bfBtn .cost{font:400 17px Alegreya Sans,sans-serif!important;color:var(--nota)!important;margin-left:24px}
   ${C} :is(.bfBtn,.eqBtn):disabled{opacity:.42}

   /* a fogueira fica à vista: o painel encosta na esquerda e deixa o fogo no quadro */
   body #bonfireUI{background:linear-gradient(90deg,rgba(7,5,5,.95),rgba(8,6,5,.82) 34%,rgba(8,6,5,.12) 66%,transparent)!important;align-items:flex-end!important;justify-content:flex-start!important}
   body #bonfireBox{width:min(520px,92vw)!important;margin:0 0 max(7vh,40px) clamp(18px,7vw,120px)!important;padding:0 0 0 24px!important;max-height:92dvh;overflow:auto}

   /* caminhos: cinco trilhas, sem caixas. O que já se pode aprender tem um ponto de bronze */
   body #skCols{gap:30px!important;align-items:start}body #skCols .skCol{min-width:0}body #skCols h3{margin:0 0 10px!important;color:var(--bronze)!important;font-size:19px!important}
   ${C} .skNode{position:relative;isolation:isolate;display:block;width:100%;background:none!important;border:0!important;border-left:1px solid rgba(143,122,85,.38)!important;box-shadow:none!important;border-radius:0!important;text-align:left!important;padding:7px 8px 20px 18px!important;margin:0!important;min-height:44px;color:var(--texto)}
   ${C} .skNode b{display:block;font:400 19px/1.25 Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important;color:inherit;position:relative}
   ${C} .skNode b::before{content:'';position:absolute;left:-22px;top:.48em;width:7px;height:7px;transform:rotate(45deg);background:#14100e;border:1px solid var(--ferro)}
   ${C} .skNode.avail b::before{border-color:#d9b980;background:#3a2d1c}${C} .skNode.own b::before,${C} .skNode.owned b::before,${C} .skNode.got b::before{background:var(--brasa);border-color:#f2b36b}
   ${C} .skNode.locked{opacity:.5!important}${C} .skNode small{display:block;font-size:15.5px!important}${C} .skNode::after{left:-6px!important;top:8px!important;bottom:auto!important;height:22px!important}${C} .skNode::before{left:0!important}
   body #skCols .skCol>:not(.skNode):not(h3){display:none!important}

   /* personagem */
   ${C} .spRow{border-bottom:1px solid rgba(74,64,56,.45)!important;padding:9px 0!important;margin:0!important}
   ${C} .spName b{font:400 21px/1.2 Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important;color:var(--osso)!important}
   ${C} .spPlus{width:44px!important;min-height:44px!important;text-align:center!important;padding:0!important;font-size:26px!important;color:var(--bronze)!important}

   /* bestiário */
   body :is(#bestiary,#skillTree){background:rgba(8,6,5,.965)!important}
   body #bestBox{width:min(1160px,92vw)!important;max-height:100dvh!important;height:100dvh;padding:max(5vh,28px) 10px 84px!important;box-sizing:border-box}body #v8bl{max-height:none!important}body #v8bl button{font-size:19px!important;border-left:0!important;position:relative;padding-left:6px!important}body #v8bl button:is(.on,:focus-visible){background:linear-gradient(90deg,rgba(150,52,30,.55),rgba(120,36,24,.16) 60%,transparent)!important}body #v8bl h5{font:400 16px Alegreya Sans,sans-serif!important;letter-spacing:0!important;color:var(--bronze)!important;margin-left:6px!important}

   /* rodapé */
   body .v8fecha{position:fixed!important;right:max(34px,env(safe-area-inset-right));bottom:26px;width:auto!important;margin:0!important;padding:6px 4px!important;display:flex!important;align-items:center;gap:10px;font:400 18px Alegreya,serif!important;color:var(--texto)!important;z-index:3}
   body .v8fecha::before,body .v8fecha::after{display:none!important}body .v8fecha:is(:hover,:focus-visible){color:var(--osso)!important}body .v8fecha:focus-visible .v8t{border-color:#d9b980}
   @media(max-width:900px){body #skCols{grid-template-columns:1fr!important;display:grid!important}body #bonfireUI{background:rgba(7,5,5,.86)!important}}`;
  document.head.appendChild(css);

  /* FECHAR — K vira a tecla e a palavra; a ação do botão continua a mesma */
  const ajeita=b=>{if(b.dataset.v8f||b.childElementCount)return;const m=/^\s*fechar(?:\s*[—-]\s*(\S+))?\s*$/i.exec(b.textContent);if(!m)return;b.dataset.v8f=1;b.classList.add('v8fecha');b.setAttribute('aria-label','Fechar');const k=document.createElement('span');k.className='v8t';const t=b.closest('[id]:not(button):not([id$=Box])'),c=t&&ACAO[t.id];b.dataset.ac=c||'';k.textContent=c?V8.tecla(c):'Esc';b.textContent='';b.append(k,document.createTextNode('fechar'));};
  const ACAO={special:'personagem',skillTree:'habilidades',journal:'diario',bestiary:'bestiario'};
  const IDS=['special','skillTree','journal','bestiary','recipes','chest'];
  for(const id of IDS){const e=document.getElementById(id);if(!e)continue;const v=()=>e.querySelectorAll('button').forEach(ajeita);v();new MutationObserver(()=>{if(e.classList.contains('open'))for(const b of e.querySelectorAll('.v8fecha'))if(b.dataset.ac){const n=V8.tecla(b.dataset.ac);if(b.firstChild.textContent!==n)b.firstChild.textContent=n;}}).observe(e,{attributes:true,attributeFilter:['class']});new MutationObserver(v).observe(e,{childList:true,subtree:true});}
}
