/* ---------- MENUS NA MESMA MÃO (telas, fase 4) ----------
   Uma só régua: letra de leitura nunca menor que 1,9% da altura da tela, foco em faixa de luz que some
   nas pontas (o carmim fica para perigo), grupos em capitais espaçadas com filete, sem caixa. */
{
  const css=document.createElement('style');css.textContent=`
  :root{--foco:linear-gradient(90deg,transparent,rgba(222,198,150,.20) 9%,rgba(222,198,150,.09) 62%,transparent);--l1:max(15px,1.9vh);--l2:max(17px,2.2vh);--l0:max(13px,1.6vh);--cap:400 max(12px,1.5vh)/1.2 Cinzel,serif}
  /* mochila */
  body #equipBox{width:90vw!important}
  body #equipList .v8lista{grid-template-columns:minmax(280px,25vw) minmax(0,1fr) minmax(300px,26vw)!important;gap:0 3.2vw!important}
  body .v8lista .v8cab h2{font-size:3.6vh!important}body .v8lista .v8f,body .v8lista .v8cab input{font-size:var(--l1)!important}
  body .v8lista .v8f.on{border-color:#c9ab72!important}
  body .v8lista #v8gr h4{font:var(--cap)!important;color:#a99a7e!important}
  body .v8lista .v8i{height:5.4vh!important;min-height:44px;grid-template-columns:4.6vh 1fr auto!important}body .v8lista .v8i img{width:4.6vh!important;height:4.6vh!important}
  body .v8lista .v8i .nm{font-size:var(--l2)!important}body .v8lista .v8i .nm u,body .v8lista .v8i .q{font-size:var(--l1)!important}
  body .v8lista .v8i:hover,body .v8lista .v8i:focus-visible,body .v8lista .v8i.sel{background:var(--foco)!important}body .v8lista .v8i.sel::before,body .v8lista .v8i:focus-visible::before{background:none!important}
  body .v8lista .v8co{height:calc(100dvh - 40vh)!important;max-height:none!important;grid-template-columns:9.4vh 1fr 9.4vh!important}body .v8lista .v8co .v8s{width:9.4vh!important;height:5.4vh!important;font:400 max(12px,1.55vh)/1.1 Alegreya,serif!important;color:#a99d88!important}
  body .v8lista .v8co~div:not(.v8re) .v8s:not(#v8fi *),body .v8lista .v8co+div .v8s{width:9.4vh!important;height:4.6vh!important;font:400 max(12px,1.55vh)/1.1 Alegreya,serif!important;color:#a99d88!important}
  body .v8lista .v8re{font-size:var(--l1)!important}
  body .v8lista #v8gr,body .v8lista .v8fi{max-height:calc(100dvh - 25vh)!important}
  body .v8lista .v8fi{font-size:var(--l1)!important}body .v8lista .v8fi h3{font-size:3vh!important}body .v8lista .v8fi .v8fx{width:15vh!important;height:15vh!important}
  body .v8lista .v8fi .v8ac{position:static!important;background:none!important;padding-top:1.4vh!important}body .v8lista .v8b{font-size:var(--l1)!important;border-bottom-color:transparent!important}body .v8lista .v8b:hover,body .v8lista .v8b:focus-visible{border-color:transparent!important;background:var(--foco)!important}
  body .v8lista .v8base .v8ci .v8s{width:5.2vh!important;height:5.2vh!important}body .v8lista .v8ci>span{font-size:var(--l1)!important}body .v8lista .v8ci>span:first-child{font:var(--cap)!important}
  body .v8lista .v8rod{font-size:var(--l0)!important;max-width:none!important}body .v8lista .v8rod kbd{font-size:max(11px,1.35vh)!important}
  /* diálogo: lista simples; a tecla de número continua valendo, só não se escreve */
  body #dlgTree #dlgTreeText{font-size:max(19px,2.5vh)!important}body #dlgTree #dlgTreeName{font-size:max(13px,1.65vh)!important}
  body #dlgTree #dlgTreeChoices{width:min(44vw,820px)!important;padding:4vh 4vw 4vh 5vw!important}
  body #dlgTree #dlgTreeChoices{background:linear-gradient(270deg,rgba(6,5,4,.88),rgba(6,5,4,.8) 74%,transparent)!important;padding-left:9vw!important;width:min(48vw,900px)!important;-webkit-mask:linear-gradient(transparent,#000 9%,#000 91%,transparent)!important;mask:linear-gradient(transparent,#000 9%,#000 91%,transparent)!important}
  body #dlgTree .dlgChoice{font-size:var(--l2)!important;padding:1.1vh 2vw!important;min-height:0!important}
  body #dlgTree .dlgChoice::before{display:none!important}
  body #dlgTree .dlgChoice:hover,body #dlgTree .dlgChoice:focus,body #dlgTree .dlgChoice.sel{background:var(--foco)!important}
  body #dlgTree .tag{font:italic 400 var(--l1) Alegreya,serif!important;letter-spacing:0!important;color:#a99a7e!important;margin:0 0 0 .5em!important}
  /* foco: a mesma faixa em todo painel, sem carmim e sem seta */
  body :is(#specialBox,#skillBox,#journalBox,#bestBox,#recipesBox,#chestBox,#bonfireBox) :is(.bfBtn,.eqBtn,.skNode)::before,body #v8pausa .o.v8f::before,body #v8pausa .v8r.v8f::before{background:var(--foco)!important}
  body :is(#specialBox,#skillBox,#journalBox,#bestBox,#recipesBox,#chestBox,#bonfireBox) :is(.bfBtn,.eqBtn,.skNode)::after,body #v8pausa .v8f::after{display:none!important}
  body #v8bl button:is(.on,:focus-visible){background:var(--foco)!important}
  body :is(#specialBox,#skillBox,#journalBox,#bestBox,#recipesBox,#chestBox) h2{font-size:4vh!important}
  body :is(#specialBox,#skillBox,#journalBox,#bestBox,#recipesBox,#chestBox) :is(p,.spName,.spRow){font-size:var(--l2)!important}
  body :is(#specialBox,#skillBox,#journalBox,#bestBox,#recipesBox,#chestBox) :is(small,.sub2){font-size:var(--l1)!important}
  body :is(#skillTree,#bestiary){background:linear-gradient(90deg,rgba(6,5,4,.9),rgba(6,5,4,.8))!important}
  /* personagem: três grupos */
  body #specialBox{display:block!important;width:88vw!important;margin:0 auto!important;height:100dvh!important;max-height:100dvh!important}
  body #special{justify-content:center!important}
  #specialBox .pg{display:grid;grid-template-columns:1.1fr 1fr 1.1fr;gap:0 5vw;align-items:start}
  body #specialBox .pg h3{font:var(--cap)!important;letter-spacing:.22em!important;text-transform:uppercase!important;color:#a99a7e!important;margin:0 0 1.6vh!important;padding:0 0 .9vh!important;border-bottom:1px solid rgba(161,139,101,.2)!important}
  body #specialBox .spKey{display:none!important}body #specialBox .spGrid{display:block!important}
  body #specialBox .spRow{display:flex!important;align-items:center;gap:1vw;min-height:6.4vh}body #specialBox .spName{flex:1}body #specialBox .spVal{font-size:2.8vh!important;color:#efe6d3}
  #specialBox .ln{display:grid;grid-template-columns:9.5em 1fr;gap:1vw;align-items:center;font:400 var(--l1)/1 Alegreya,serif;color:#cfc4ae;min-height:4.2vh}#specialBox .ln i{display:block;height:max(3px,.36vh);background:rgba(226,212,178,.14);position:relative}#specialBox .ln i::after{content:'';position:absolute;inset:0;background:#a98755;transform:scaleX(var(--v));transform-origin:0 50%}#specialBox .ln.mal i::after{background:#a8322a}
  #specialBox dl{display:grid;grid-template-columns:9.5em 1fr;gap:.9vh 1vw;margin:2.4vh 0 0;font:400 var(--l1)/1.3 Alegreya,serif;color:#a99d88}#specialBox dd{margin:0;color:#e2d8c3}
  /* caminhos: um de cada vez, os vizinhos apagados */
  body #skillBox{width:90vw!important}body #skCols{display:flex!important;gap:2.4vw!important}
  body #skCols .skCol{flex:1 1 0;opacity:.66;transition:flex .3s,opacity .3s;cursor:pointer}body #skCols .skCol.at{flex:2.3 1 0;opacity:1}
  body #skCols h3{font:var(--cap)!important;letter-spacing:.14em!important;text-transform:uppercase!important}body #skCols .skCol.at h3{font-size:2.3vh!important;color:#efe6d3!important}
  body #skCols .skCol:not(.at) small{display:none!important}body #skCols .skCol.at .skNode{padding-bottom:4.6vh!important}body #skCols .skCol.at .skNode b{font-size:2.6vh!important}body #skCols .skNode b{font-size:var(--l1)!important}
  body #skCols .skCol.at .skNode small{font-size:var(--l1)!important}
  body #skCols .skNode{border-left-width:2px!important}body #skCols .skNode.owned{border-left-color:#c9ab72!important}body #skCols .skNode:last-child{border-left-color:transparent!important}body #skCols .skNode b::before{left:-23px!important}body #skCols .skNode.owned b::before{background:#c9ab72!important;border-color:#efe0bd!important}
  /* diário: coluna de leitura no meio */
  body #journal{justify-content:center!important;background:linear-gradient(90deg,rgba(6,5,4,.62),rgba(6,5,4,.88) 28%,rgba(6,5,4,.88) 72%,rgba(6,5,4,.62))!important}body #journalBox{width:min(46vw,900px)!important;min-width:560px;margin:0 auto!important}body #journalList :is(p,article){font-size:2.3vh!important;line-height:1.5!important}body #journalList :is(h3,h4){font:var(--cap)!important;letter-spacing:.2em!important;text-transform:uppercase;color:#a99a7e!important;margin:3vh 0 1vh!important}
  /* bestiário */
  body #bestBox{width:84vw!important}body #v8bl button{font-size:var(--l2)!important}body #v8bl button small{font-size:var(--l0)!important}body #v8bl button.n{display:none!important}body #v8bl h5.vz{display:none!important}body #bestGrid.v8{grid-template-columns:21vw 1fr!important;gap:3vw!important}body #v8bf{font-size:var(--l1)!important;display:grid!important;grid-template-columns:42vh minmax(0,1fr)!important;gap:0 3vw!important;align-items:start}body #v8bf img{width:42vh!important;height:auto!important;max-width:none!important}body #v8bf h3{font:400 3.4vh/1.1 Cinzel,serif!important}body #v8bf :is(dt,.g){font-size:var(--l0)!important}body #v8bf :is(dd,q){font-size:var(--l1)!important}body #bestBox #v8bl h5{font:var(--cap)!important;letter-spacing:.2em!important;text-transform:uppercase;color:#a99a7e!important}#v8bl .nada{font:italic 400 var(--l2)/1.4 Alegreya,serif;color:#a99d88;padding:8px 6px}
  /* receitas e baú */
  body #recipesBox{width:88vw!important;margin:0 auto!important}body #recipes{justify-content:center!important}#recipesBox .rg{display:grid;grid-template-columns:1fr 1fr;gap:0 5vw;align-items:start}#recipesBox .rl{max-height:66vh;overflow:auto;scrollbar-width:thin}
  body #recipesBox .rl .eqBtn{display:flex!important;justify-content:space-between;width:100%!important;font-size:var(--l2)!important;padding:1.1vh 1vw!important;min-height:0!important;opacity:1!important}#recipesBox .rl .eqBtn.falta{color:#8d8373!important}#recipesBox .rl .eqBtn span{font-size:var(--l1);color:#a99d88}body #recipesBox .rl .eqBtn.on::before{opacity:1!important}
  #recipesBox .rd{padding:1vh 0 0 2.6vw;border-left:1px solid rgba(161,139,101,.18);min-height:50vh}body #recipesBox .rd h3{font:400 3.2vh Cinzel,serif!important;margin:0 0 1.6vh!important}#recipesBox .rd p{color:#cfc4ae}body #recipesBox .rd .eqBtn{font-size:2.5vh!important;padding:1.2vh 2vw!important;width:auto!important}#recipesBox .rk{margin-top:4vh;color:#a99d88;font:400 var(--l1)/1.6 Alegreya,serif}
  body #chestBox{width:min(76vw,1300px)!important;margin:0 auto!important}body #chest{justify-content:center!important}
  #chestBox .cr{display:grid;white-space:nowrap;grid-template-columns:4em 9.5em 1fr 9.5em 4em;align-items:center;gap:1.4vw;border-bottom:1px solid rgba(161,139,101,.1);min-height:5.6vh;font:400 var(--l2)/1.2 Alegreya,serif;color:#dccfb8;text-align:center}#chestBox .cr.cb{font:var(--cap);letter-spacing:.2em;text-transform:uppercase;color:#a99a7e}
  body #chestBox .cr .eqBtn{font-size:var(--l1)!important;min-width:0!important;min-height:0!important;padding:.8vh .4vw!important;text-align:center!important}body #chestBox .cr .eqBtn:disabled{visibility:hidden}
  /* mercado */
  body #market .v8l.on,body #market .v8l:focus-visible,body #market .v8l:hover{background:var(--foco)!important;box-shadow:none!important;border-color:transparent!important;outline:none}body #market .v8b{background:none!important;border:0!important;box-shadow:none!important}body #market .v8b:hover,body #market .v8b:focus-visible{background:var(--foco)!important;outline:none;color:#f1e9d8!important}
  body #market .v8m :is(.v8fi,.v8fi p,.v8fi dl,.v8fi dt,.v8fi dd,.v8fi span,.v8b,.ab button){font-size:var(--l1)!important}
  /* sim ou não: só a palavra; clique, Enter ou setas trocam */
  input.v8g.sn{width:1px!important;min-width:0!important;opacity:0;pointer-events:none;padding:0!important}.v8aj:has(.sn){cursor:pointer}
  body #marketBox{width:86vw!important;max-width:none!important}body #market .v8m{font-size:var(--l1)!important}body #market .v8l{font-size:var(--l2)!important}body #market .v8l small{font-size:var(--l0)!important}
  /* pausa, comandos e configurações: vidro escuro sobre o jogo */
  body #v8pausa[data-sub]{background:rgba(7,6,5,.7)!important;backdrop-filter:blur(9px) brightness(.8)!important}
  body #v8pausa[data-sub] .cx{width:min(74vw,1300px)!important}
  body #v8pausa #v8cl h3{position:static!important;background:none!important;font:var(--cap)!important;letter-spacing:.22em!important;text-transform:uppercase;color:#a99a7e!important;border-bottom:1px solid rgba(161,139,101,.2);padding-bottom:.8vh!important;margin:3vh 0 .6vh!important}
  body #v8pausa .v8r{font-size:var(--l1)!important;border-top-color:transparent!important}
  body #v8pausa .v8k{background:none!important;border:0!important;box-shadow:none!important;font-size:var(--l1)!important;color:#e2d8c3!important}body #v8pausa .v8k:hover,body #v8pausa .v8k:focus{background:var(--foco)!important;outline:none}body #v8pausa .v8k.c{color:#e0935a!important}
  body #v8pausa input[type=checkbox],body #title input[type=checkbox]{-webkit-appearance:none!important;appearance:none!important;width:5em!important;height:auto!important;background:none!important;border:0!important;box-shadow:none!important;font:400 var(--l1)/1.5 Alegreya,serif;color:#a99d88;text-align:left;cursor:pointer;margin:0;clip-path:none!important}
  body #v8pausa input[type=checkbox]::before,body #title input[type=checkbox]::before{content:'Não'!important;display:inline!important;position:static!important;background:none!important;box-shadow:none!important;transform:none!important}body #v8pausa input[type=checkbox]::after,body #title input[type=checkbox]::after{display:none!important}body #v8pausa input[type=checkbox]:checked,body #title input[type=checkbox]:checked{color:#efe6d3}body #v8pausa input[type=checkbox]:checked::before,body #title input[type=checkbox]:checked::before{content:'Sim'!important}
  /* fogueira: o menu começa sempre na mesma altura; custo na coluna da direita */
  body #bonfireBox{height:64vh!important;margin-bottom:5vh!important;width:min(34vw,640px)!important;min-width:460px}body #bonfireBox .bfBtn{display:flex!important;align-items:baseline;justify-content:space-between;width:100%!important;font-size:2.3vh!important}body #bonfireBox .bfBtn .cost{margin-left:auto!important;text-align:right;font-size:var(--l1)!important}
  /* morte e devolução: a mesma família, entre dois filetes */
  body #death .logo{background:none!important;font:400 7.6vh/1.1 Cinzel,serif!important;letter-spacing:.06em!important;color:#d9584a!important;-webkit-text-stroke:.09vh #d9584a;text-shadow:0 0 .5vh rgba(0,0,0,.95),0 .3vh 2vh rgba(0,0,0,.9)!important}
  /* faixa escura atrás da letra: a fogueira não come mais o título */
  body #death{background:linear-gradient(180deg,rgba(5,3,3,.42),rgba(5,3,3,.90) 34%,rgba(5,3,3,.92) 58%,rgba(5,3,3,.50))!important}
  body :is(#death,#capture) .fil{width:min(64vw,1100px);height:1px;background:linear-gradient(90deg,transparent,rgba(226,208,172,.8) 25%,rgba(226,208,172,.8) 75%,transparent);margin:3vh auto}
  body #death .sub,body #capture .sub{font:italic 400 2.5vh/1.3 Alegreya,serif!important;letter-spacing:.02em!important;text-transform:none!important;color:#cbbfa8!important;margin:1vh 0!important}
  body:has(#capture:not(.hidden)) :is(#fila,#lugar,#hx,#prompt,#dialogue){opacity:0!important;visibility:hidden!important;transition:none!important}
  body #capture{background:radial-gradient(ellipse 90% 60% at 50% 50%,#17120e,#070505 80%)!important}body #capture .logo{font:400 5vh/1.1 Cinzel,serif;color:#d8ccb4}
  `;document.head.appendChild(css);
  /* "1. [Carisma] Pedir desconto" → "Pedir desconto (carisma)" */
  const ch=document.getElementById('dlgTreeChoices');let mexe=false;
  const limpa=()=>{if(mexe)return;mexe=true;for(const b of ch.querySelectorAll('.dlgChoice')){if(b.dataset.lp)continue;b.dataset.lp=1;
      const falha=!!b.querySelector('.tag.fail');let t=b.textContent.replace(/^\s*\d+\.\s*/,''),m=/\[([^\]]+)\]\s*/.exec(t);if(m)t=t.replace(m[0],'').trim();b.textContent=t;
      if(m){const s=document.createElement('span');s.className='tag'+(falha?' fail':'');s.textContent='('+m[1].toLowerCase()+')';b.appendChild(s);}}
    mexe=false;};
  if(ch)new MutationObserver(limpa).observe(ch,{childList:true});

  const $=id=>document.getElementById(id),nov=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e;};
  /* personagem: atributos, perícias, corpo. O que é sobrevivência vai em barra, sem número */
  const _rs=renderSpecial;renderSpecial=function(){_rs();const b=$('specialBox');if(!b)return;const g=b.querySelector('.spGrid'),fe=$('specialClose');if(!g)return;
    const pg=nov('div','pg'),a=nov('section','','<h3>Atributos</h3>'),p=nov('section','','<h3>Perícias</h3>'),c=nov('section','','<h3>Corpo</h3>');a.appendChild(g);
    const P=player,li=(n,v,mal)=>'<div class="ln'+(mal?' mal':'')+'"><span>'+n+'</span><i style="--v:'+Math.max(0,Math.min(1,v)).toFixed(3)+'"></i></div>';
    p.insertAdjacentHTML('beforeend',skillValues().map(([n,v])=>li(n,v/100)).join(''));
    c.insertAdjacentHTML('beforeend',[['Descanso',1-(P.fatigue||0)/100],['Barriga',P.hunger/100],['Água',P.thirst/100],['Calor',1-P.cold/100],['Sem dor',1-(P.pain||0)/100]].map(([n,v])=>li(n,v,v<.3)).join(''));
    const en=encumbrance(),ms=statusMods(),A=P.appearance||{},D=[['Defesa',playerAC()],['Armadura tira',Math.round((ARMORS[P.armor].prot*armorEff()+V8.bon('prot'))*100)+'% da ferida'],['Carga',carryWeight().toFixed(1)+' de '+carryCap()+' kg'+(en>1.3?', sobrecarregado':en>1?', pesado':'')],...(V8.peso?[['Peso vestido',V8.peso.texto()],['Corrida',V8.peso.corre()+' m/s'],['Natação',V8.peso.nada()+' m/s']]:[]),...(V8.esquiva?[['Esquiva',V8.esquiva.classe()]]:[]),['Penalidade',ms.length?ms.map(q=>q.name+' '+q.tier).join(', '):'nenhuma'],['Nome',A.name||'sem nome'],['Origem',P.classe?CLASSES[P.classe].name:'nenhuma'],['Lume',P.coins]];
    if(P.diseases.length)D.push(['Doenças',P.diseases.map(d=>DISEASES[d.id].name).join(', ')]);
    const dl=nov('dl');for(const[k,v]of D){const t=nov('dt'),d=nov('dd');t.textContent=k;d.textContent=v;dl.append(t,d);}c.appendChild(dl);
    for(const e of[...b.children])if(!e.matches('h2,.sub2')&&e!==fe)e.remove();pg.append(a,p,c);b.insertBefore(pg,fe);};
  /* caminhos */
  let cam=0;const _sk=renderSkills;renderSkills=function(){_sk();const C=[...document.querySelectorAll('#skCols .skCol')],poe=i=>{cam=i;C.forEach((c,j)=>c.classList.toggle('at',j===i));};poe(Math.min(cam,C.length-1));
    C.forEach((c,i)=>{c.addEventListener('focusin',()=>poe(i));/* o primeiro clique num caminho apagado só o acende: não gasta ponto */let ap=false;c.addEventListener('pointerdown',()=>{ap=cam!==i;},true);c.addEventListener('click',e=>{if(ap&&e.detail){ap=false;poe(i);e.stopPropagation();e.preventDefault();}},true);});};
  /* receitas: a lista à esquerda, o que é e o que leva à direita */
  let rec=0;const _rr=renderRecipes;renderRecipes=function(){_rr();const b=$('recipesBox');if(!b)return;const fe=$('recipesClose'),R=[...b.querySelectorAll('.spRow')].map(r=>({n:r.querySelector('.spName').firstChild.textContent,d:(r.querySelector('small')||{}).textContent||'',f:r.querySelector('[data-cook]')})).filter(r=>r.f);if(!R.length)return;
    for(const e of[...b.children])if(!e.matches('h2,.sub2')&&e!==fe)e.remove();
    const g=nov('div','rg'),l=nov('div','rl'),d=nov('div','rd');g.append(l,d);b.insertBefore(g,fe);
    const K=Object.keys(KIT_NAME).filter(k=>player.kit[k]>0).map(k=>KIT_NAME[k]+' ×'+player.kit[k]);
    const mostra=i=>{rec=i;const r=R[i];[...l.children].forEach((x,j)=>x.classList.toggle('on',j===i));const[t,q]=r.d.split(/ · você tem /);d.innerHTML='';const h=nov('h3');h.textContent=r.n;d.appendChild(h);for(const s of t.split(/(?<=\.)\s+/)){const p=nov('p');p.textContent=s;d.appendChild(p);}const v=nov('p');v.textContent=+q?'Você já tem '+q+'.':'Você não tem nenhum pronto.';d.appendChild(v);
      const f=r.f;f.style.cssText='';f.textContent=f.disabled?'Falta o que ela pede':'Fazer';d.appendChild(f);const k=nov('div','rk');k.textContent=K.length?'Na bolsa de ofício: '+K.join(', ')+'.':'A bolsa de ofício está vazia.';d.appendChild(k);};
    R.forEach((r,i)=>{const x=nov('button','eqBtn'+(r.f.disabled?' falta':''));const n=(r.d.split(' · você tem ')[1]|0);x.append(r.n);if(n){const s=nov('span');s.textContent='×'+n;x.appendChild(s);}x.onclick=()=>{mostra(i);if(!r.f.disabled)r.f.focus();};x.onfocus=x.onpointerenter=()=>{if(rec!==i)mostra(i);};l.appendChild(x);});mostra(Math.min(rec,R.length-1));};
  /* baú: você de um lado, o baú do outro; só o que existe */
  const _rc=renderChest;renderChest=function(){_rc();const b=$('chestBox');if(!b)return;const fe=$('chestClose'),cr=nov('div','ct','<div class="cr cb"><span>Você</span><span></span><span>Coisa</span><span></span><span>Baú</span></div>');let n=0;
    for(const r of[...b.querySelectorAll('.spRow')]){const nm=r.querySelector('.spName'),g=r.querySelector('#chestGear');
      if(g){const it=(nm.querySelector('small')||{}).textContent,l=nov('div','cr');g.style.cssText='';g.textContent='Guardar ou retirar';const t=nov('span');t.textContent='Armas e vestes'+(it?': '+it:' que você não usa');l.append(nov('span'),g,t,nov('span'),nov('span'));cr.appendChild(l);r.remove();continue;}
      const m=/você (\d+) · baú (\d+)/.exec(nm.textContent),[x,y]=r.querySelectorAll('button');if(!m||!(+m[1]+ +m[2])){r.remove();continue;}n++;x.style.cssText=y.style.cssText='';x.disabled=!+m[1];y.disabled=!+m[2];const l=nov('div','cr'),q=s=>{const e=nov('span');e.textContent=s;return e;};l.append(q(+m[1]||''),x,q(nm.firstChild.textContent),y,q(+m[2]||''));cr.appendChild(l);r.remove();}
    if(!n)cr.appendChild(nov('p','','Nada para guardar, nada guardado.'));b.insertBefore(cr,fe);};
  /* bestiário: o que não se conhece não aparece */
  const _tb=toggleBestiary;toggleBestiary=function(f){_tb(f);const l=$('v8bl');if(!l||l.dataset.p4===String(l.childElementCount)&&l.querySelector('.nada'))return;
    let vis=0;for(const h of l.querySelectorAll('h5')){let x=h.nextElementSibling,k=0;while(x&&x.tagName==='BUTTON'){if(!x.classList.contains('n'))k++;x=x.nextElementSibling;}h.classList.toggle('vz',!k);vis+=k;}
    const bf=$('v8bf');if(!vis){if(!l.querySelector('.nada'))l.appendChild(nov('div','nada','Você ainda não conhece nenhuma criatura. Observe de longe, ouça, sobreviva.'));if(bf)bf.style.visibility='hidden';}else{if(bf)bf.style.visibility='';const on=l.querySelector('button.on');if(!on||on.classList.contains('n')){const p=l.querySelector('button:not(.n)');if(p)p.click();}}};
  /* morte e devolução */
  {const d=$('death'),c=$('capture'),fil=()=>nov('div','fil');if(d){d.insertBefore(fil(),d.firstElementChild);d.appendChild(fil());}
   if(c){const t=nov('div','logo');t.textContent='O mar não te quis';c.insertBefore(t,c.firstElementChild);c.insertBefore(fil(),t);c.appendChild(fil());}}
}
