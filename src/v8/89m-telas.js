/* ---------- UMA TELA POR VEZ (auditoria da interface, fase 1) ----------
   Antes, a pausa abria por cima da fogueira, a morte por cima de tudo e os painéis uns sobre
   os outros. Aqui há uma só regra: abriu uma tela, as outras fecham. A morte vence todas; a
   fogueira não deixa a pausa abrir por cima. Com qualquer tela aberta, a HUD, as dicas, os
   avisos e as legendas soltas somem. Fundos: três receitas de gradiente, nenhuma caixa. */
{
  const css=document.createElement('style');css.textContent=`
  :root{--faixa:linear-gradient(90deg,transparent,rgba(4,3,3,.62) 22%,rgba(4,3,3,.62) 78%,transparent);--base:linear-gradient(0deg,rgba(4,3,3,.72),rgba(4,3,3,.38) 55%,transparent);--lado:linear-gradient(90deg,rgba(4,3,3,.9),rgba(4,3,3,.62) 55%,transparent)}
  body.v8tela #hx,body.v8tela #tip,body.v8tela #tipSkip,body.v8tela #prompt,body.v8tela #areaTitle,body.v8tela #loc,body.v8tela #v8ouve,body.v8tela .v8dir,body.v8tela #flash{opacity:0!important;visibility:hidden!important;transition:opacity .25s}
  body.v8tela #dialogue{opacity:0!important;visibility:hidden!important}
  /* receitas: o nome e a descrição ocupam a linha; o botão fica do tamanho dele */
  #recipes .spRow{display:flex!important;align-items:center;gap:18px}#recipes .spName{flex:1 1 auto!important;min-width:0!important}#recipes .spRow .eqBtn{flex:none!important;width:auto!important;margin:0!important}
  #recipes .spName small{display:block;margin-top:3px}
  /* dica do tutorial: faixa em gradiente no terço de cima, sem caixa; "pular" é só texto */
  body #tip{top:15%!important;bottom:auto!important;left:0!important;right:0!important;transform:none!important;width:auto!important;max-width:none!important;margin:0!important;padding:12px 0 14px!important;
    background:var(--faixa)!important;border:0!important;box-shadow:none!important;border-radius:0!important;text-align:center!important}
  body #tipSkip{top:calc(15% + 70px)!important;bottom:auto!important;right:auto!important;left:50%!important;transform:translateX(-50%)!important;background:none!important;border:0!important;box-shadow:none!important;
    font:400 12.5px Alegreya Sans,sans-serif!important;letter-spacing:.08em!important;color:#8f8676!important;padding:2px 8px!important}
  /* aviso de interação e avisos curtos: faixa leve */
  body #prompt{background:var(--faixa)!important;border:0!important;box-shadow:none!important;padding:7px 80px!important;border-radius:0!important}
  /* legenda solta e fala: gradiente de baixo, sem moldura */
  body #dialogue{left:0!important;right:0!important;bottom:0!important;transform:none!important;width:auto!important;max-width:none!important;margin:0!important;padding:40px 18% 46px!important;
    background:var(--base)!important;border:0!important;box-shadow:none!important;border-radius:0!important;text-align:center!important}
  /* morte: faixa escura atravessando o meio */
  body #death{background:radial-gradient(ellipse 120% 60% at 50% 50%,rgba(0,0,0,.35),rgba(0,0,0,.7))!important}
  /* diálogo: a fala vira legenda embaixo; as escolhas, uma lista à direita sobre gradiente lateral */
  body #dlgTree{left:0!important;right:0!important;bottom:0!important;top:0!important;width:auto!important;max-width:none!important;transform:none!important;margin:0!important;padding:0!important;
    background:transparent none!important;max-height:none!important;height:auto!important;border:0!important;box-shadow:none!important;border-radius:0!important;pointer-events:none;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
  body #dlgTree>*{pointer-events:auto}
  body #dlgTreeName,body #dlgTreeText{position:absolute;left:0;right:0;text-align:center;margin:0!important;padding:0 20%!important}
  body #dlgTree::before{content:'';position:absolute;left:0;right:0;bottom:0;height:200px;background:var(--base);pointer-events:none}
  body #dlgTreeName{bottom:96px;font:400 13px Cinzel,serif!important;letter-spacing:.2em!important;text-transform:uppercase;color:#b9a77f!important}
  body #dlgTreeText{bottom:40px;font:400 21px/1.45 Alegreya,serif!important;color:#efe7d6!important;text-shadow:0 1px 3px #000,0 0 12px rgba(0,0,0,.8)}
  body #dlgTreeChoices{position:absolute;right:0;top:50%;transform:translateY(-58%);width:min(460px,40vw);padding:26px 56px 26px 90px!important;margin:0!important;
    background:linear-gradient(270deg,rgba(4,3,3,.8),rgba(4,3,3,.55) 55%,transparent)!important;border:0!important;box-shadow:none!important;display:flex;flex-direction:column;gap:2px;-webkit-mask:linear-gradient(transparent,#000 16%,#000 84%,transparent);mask:linear-gradient(transparent,#000 16%,#000 84%,transparent)}
  body #dlgTree .dlgChoice{position:relative;background:none!important;border:0!important;box-shadow:none!important;text-align:left!important;padding:8px 0 8px 16px!important;
    font:400 17px/1.3 Alegreya,serif!important;color:#b8ae9b!important;text-shadow:0 1px 2px #000}
  body #dlgTree .dlgChoice::before{content:'';position:absolute;left:0;top:50%;width:2px;height:0;margin-top:0;background:#973029;transition:height .18s,margin .18s}
  body #dlgTree .dlgChoice:hover,body #dlgTree .dlgChoice:focus,body #dlgTree .dlgChoice.sel{color:#f1e9d8!important;outline:none!important;background:none!important;box-shadow:none!important;border:0!important}
  body #dlgTree .dlgChoice:hover::before,body #dlgTree .dlgChoice:focus::before{height:60%;margin-top:-30%}
  body #dlgTree .tag{font:600 11.5px Alegreya Sans,sans-serif;letter-spacing:.06em;color:#b39a6a!important;margin-right:6px}
  body #dlgTree .tag.fail{color:#7c7366!important}
  /* painéis grandes: sem moldura externa, o mundo escurecido por gradiente lateral */
  body #equip,body #market,body #chest,body #bestiary{background:linear-gradient(90deg,rgba(4,3,3,.93),rgba(4,3,3,.84) 55%,rgba(4,3,3,.62))!important}
  body #equipBox,body #marketBox,body #chestBox,body #bestBox{background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important}
  body #equipBox::before,body #equipBox::after,body #marketBox::before,body #marketBox::after{display:none!important}
  body #equip .eqBtn,body #market .eqBtn,body #chest .eqBtn,body #recipes .eqBtn,body #special .eqBtn,body #journal .eqBtn,body #bestiary .eqBtn{background:none!important;box-shadow:none!important;border:0!important;border-bottom:1px solid rgba(161,139,101,.35)!important;border-radius:0!important}
  body #equip .eqBtn:hover,body #market .eqBtn:hover,body #recipes .eqBtn:not([disabled]):hover,body #equip .eqBtn:focus-visible,body #market .eqBtn:focus-visible{border-bottom-color:#973029!important;color:#f1e9d8!important;outline:none}
  /* personagem: perícias em duas colunas e rolagem própria; nunca sai da tela */
  body #specialBox{max-height:94dvh!important;overflow:auto!important;scrollbar-width:thin}
  body #specialBox{display:grid!important;grid-template-columns:minmax(0,560px) minmax(0,420px);column-gap:64px;align-content:start;width:min(1110px,94vw)!important}
  body #specialBox>*{grid-column:2}body #specialBox>h2,body #specialBox>.sub2{grid-column:1/-1}body #specialBox>.spGrid{grid-column:1;grid-row:3/span 30}
  body #specialBox>h3:first-of-type{margin-top:6px!important}
  body #special .spSkills{display:grid!important;grid-template-columns:1fr 1fr;column-gap:22px}
  body #special{background:linear-gradient(90deg,rgba(4,3,3,.9),rgba(4,3,3,.78) 70%,rgba(4,3,3,.55))!important}
  body #journalBox,body #recipesBox{max-height:94dvh!important;overflow:auto!important;scrollbar-width:thin}
  body #bestiary .bestGrid .bestCard:empty{display:none}
  `;document.head.appendChild(css);

  const chama=(n,...a)=>{try{const f=eval(n);if(typeof f==='function')f(...a);}catch(e){}};
  /* [id, está aberta?, fecha, nível] */
  const aberta=e=>e.classList.contains('open');
  const T=[
    ['death',e=>!e.classList.contains('hidden'),null,9],
    ['v8pausa',aberta,()=>V8.abrePausa&&V8.abrePausa(false),5],
    ['bonfireUI',aberta,()=>chama('closeBonfire'),4],
    ['dlgTree',aberta,()=>chama('closeDialogueTree'),3],
    ['market',aberta,()=>chama('toggleMarket',false),2],['chest',aberta,()=>chama('toggleChest',false),2],
    ['equip',aberta,()=>chama('toggleEquip',false),2],['map',aberta,()=>chama('toggleMap',false),2],
    ['special',aberta,()=>chama('toggleSpecial',false),2],['skillTree',aberta,()=>chama('toggleSkills',false),2],
    ['journal',aberta,()=>chama('toggleJournal',false),2],['bestiary',aberta,()=>chama('toggleBestiary',false),2],
    ['recipes',aberta,()=>chama('toggleRecipes',false),2]].map(([id,ab,fe,nv])=>({id,ab,fe,nv,el:null,era:false}));
  const ve=()=>{const ab=[];for(const t of T){t.el=t.el||document.getElementById(t.id);if(!t.el)continue;const a=t.ab(t.el);if(a)ab.push(t);t.novo=a&&!t.era;t.era=a;}
    const nova=ab.find(t=>t.novo);
    if(nova){const morte=ab.find(t=>t.id==='death');
      if(morte&&nova!==morte){if(nova.fe)nova.fe();}
      else if(nova.id==='v8pausa'&&ab.some(t=>t.id==='bonfireUI')){nova.fe();}
      else for(const t of ab)if(t!==nova&&t.fe&&t.nv<=Math.max(nova.nv,8))t.fe();}
    const algo=ab.length>0;document.body.classList.toggle('v8tela',algo);document.body.classList.toggle('v8fala',ab.some(t=>t.id==='dlgTree'));};
  setInterval(ve,120);V8.telas={T,ve};
}
/* o nome de quem fala sobe junto quando a fala passa de duas linhas (antes o texto cobria o nome) */
{const _oc=openChoice;openChoice=function(...a){_oc(...a);const n=document.getElementById('dlgTreeName'),t=document.getElementById('dlgTreeText');if(!n||!t)return;
  const acerta=()=>{const b=parseFloat(getComputedStyle(t).bottom)||40;n.style.setProperty('bottom',Math.max(96,b+t.offsetHeight+12)+'px','important');};acerta();requestAnimationFrame(acerta);};}
