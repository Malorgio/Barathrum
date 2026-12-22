/* ---------- AS DUAS TELAS DO COMEÇO: "QUEM ACORDOU?" E "QUEM O VALE DEVOLVEU?" ----------
   O que não funcionava:
   • as setas do título só andavam pelos botões de dentro de #title; a criação fica fora dele,
     então o foco fugia para o HUD escondido e Enter não confirmava nada;
   • o botão "Confirmar o rosto" ficava abaixo da dobra (o painel tinha 984 px de conteúdo em 719);
   • o painel cobria metade do logo e não havia retrato: cada escolha mexia no boneco antigo
     (P.head), não no corpo de V8.dress — trocar cabelo, pele ou barba não mudava nada que se visse;
   • a escolha de classe era uma lista centrada sem seleção, sem dizer o que cada uma dá.
   Agora: tela inteira, retrato vivo do corpo de verdade à esquerda (gira sozinho, arrasta para
   girar), escolhas compactas à direita com os botões sempre à vista; setas andam por linha
   (↑↓) e por opção (←→), Enter escolhe, Esc volta. A classe vira lista + ficha com SPECIAL,
   o que se leva e o botão "Acordar como …". */
{
  const $=id=>document.getElementById(id),hyp=Math.hypot;
  const SK=[0xd09c77,0xc39a7c,0xb88a6a,0xa97c5e,0x8a6148,0x6d4a36];/* a ordem de 40-corpo é outra: guardo o índice dela */
  const SKI=[3,0,5,1,2,4];
  const HC=[0x17120e,0x2a1d14,0x4a3220,0x6b4a2c,0x7a3f22,0x8b8378];
  for(const o of CREATOR_OPTS){if(o[0]==='skin')o[2]=SK;if(o[0]==='hairColor')o[2]=HC;}
  const perto=(v,L)=>{if(L.includes(v))return v;const c=new THREE.Color(v);let b=L[0],bd=9;for(const q of L){const d=c.clone().sub(new THREE.Color(q));const s=hyp(d.r,d.g,d.b);if(s<bd){bd=s;b=q;}}return b;};
  const ap=player.appearance;ap.skin=perto(ap.skin,SK);ap.hairColor=perto(ap.hairColor,HC);

  /* ---- a aparência vai para o corpo que se vê ---- */
  const look=a=>{const fem=a.sex==='feminino',L={fem:fem?1:0,skin:SKI[Math.max(0,SK.indexOf(a.skin))],hairHex:a.hairColor,beardHex:a.hairColor,
      girth:{magro:.88,normal:1,forte:1.08,pesado:1.2}[a.build]||1,wide:{magro:.95,normal:1,forte:1.08,pesado:1.1}[a.build]||1,
      hairLen:{longo:fem?.24:.18,curto:.05,tranca:.12,coque:.1,moicano:.06,careca:0}[a.hair]??.07,bald:a.hair==='careca'?1:0,braids:a.hair==='tranca'?1:0,bun:a.hair==='coque'?1:0,
      beard:fem?0:{nenhuma:0,curta:.12,longa:.32}[a.beard]??.035,stub:fem||a.beard!=='nenhuma'?0:.25,
      gaunt:{sereno:.5,marcado:.8,feroz:1.05,cicatriz:.7}[a.face]??.6,old:a.face==='marcado'?.25:0};return L;};
  const _aa=applyAppearance;
  applyAppearance=function(){_aa();
    for(const m of playerHairParts)if(m.parent)m.parent.remove(m);playerHairParts=[];playerBeardPart=null;/* o cabelo de caixa do boneco antigo não sobe mais */
    window.__v8look=look(player.appearance);const sp=V8.playerSpec(),k=JSON.stringify(sp);
    if(P._v8key!==k){P._v8key=k;V8.dress(P,sp,[]);}};

  /* ---- retrato: o próprio P.g, emprestado a uma cena pequena enquanto a tela está aberta ---- */
  let RR=null,RS=null,RC=null,ryaw=-.45,arr=null,emp=null,vivo=false;
  const retrato=cv=>{if(!RR){RR=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});RR.setPixelRatio(Math.min(devicePixelRatio||1,2));
      RS=new THREE.Scene();RC=new THREE.PerspectiveCamera(24,1,.1,40);
      RS.add(new THREE.HemisphereLight(0xb8c0cc,0x2a2018,1.7));const k=new THREE.DirectionalLight(0xffcb92,4.2);k.position.set(2.2,3,2.6);RS.add(k);
      const r=new THREE.DirectionalLight(0x7f95bf,1.6);r.position.set(-2.6,2.2,-2.4);RS.add(r);
      const ch=new THREE.Mesh(new THREE.CircleGeometry(.75,40),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.45,depthWrite:false}));ch.rotation.x=-Math.PI/2;ch.position.y=.005;RS.add(ch);
      cv.addEventListener('pointerdown',e=>{arr=e.clientX;cv.setPointerCapture(e.pointerId);});cv.addEventListener('pointermove',e=>{if(arr===null)return;ryaw+=(e.clientX-arr)*.012;arr=e.clientX;});
      cv.addEventListener('pointerup',()=>arr=null);}
    return RR;};
  const empresta=()=>{if(emp)return;emp={pai:P.g.parent,p:P.g.position.clone(),r:P.g.rotation.y,v:P.g.visible};RS.add(P.g);P.g.position.set(0,0,0);P.g.visible=true;};
  const devolve=()=>{if(!emp)return;(emp.pai||scene).add(P.g);P.g.position.copy(emp.p);P.g.rotation.y=emp.r;P.g.visible=emp.v;emp=null;};
  const desenha=cv=>{if(!vivo)return;requestAnimationFrame(()=>desenha(cv));const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
    const R=retrato(cv);if(cv.width!==Math.round(w*R.getPixelRatio()))R.setSize(w,h,false);RC.aspect=w/h;RC.updateProjectionMatrix();
    const H=1.85*P.g.scale.y;RC.position.set(0,H*.62,H*3.25);RC.lookAt(0,H*.53,0);if(arr===null&&cv.parentNode===rt)ryaw+=.0035;/* na origem fica de frente: girando, a arma passava sobre o texto */if(P.g.parent!==RS)RS.add(P.g);P.g.position.set(0,0,0);P.g.rotation.set(0,ryaw,0);P.g.visible=true;P.g.updateMatrixWorld(true);R.render(RS,RC);};
  const liga=cv=>{retrato(cv);empresta();if(!vivo){vivo=true;desenha(cv);}},desliga=()=>{vivo=false;devolve();};

  /* ---- desenho ---- */
  const css=document.createElement('style');css.textContent=`
  body.v8cria #title>.logo,body.v8cria #title>.sub,body.v8cria #title>.rule,body.v8cria #v8pe{visibility:hidden}
  /* fase 4 das telas: uma lista à esquerda, o corpo à direita, nenhuma caixa. O valor fica entre setas finas; cor é pedra talhada */
  #creator{background:linear-gradient(90deg,rgb(6 5 4/.93),rgb(6 5 4/.8) 38%,rgb(6 5 4/.42) 70%,rgb(6 5 4/.6))!important}
  .v8crt{position:absolute;right:0;top:0;bottom:0;width:60vw;display:flex;flex-direction:column;align-items:center;justify-content:center}
  .v8crt canvas{width:100%;height:86vh;cursor:grab;touch-action:none}
  .v8crt .nm{position:absolute;bottom:7.5vh;font:400 3.4vh/1 var(--cm-f-disp);letter-spacing:.08em;color:#ece4d1;text-shadow:0 .2vh 1.4vh #000;text-align:center}
  .v8crt .dica{position:absolute;bottom:4.2vh;font:italic 400 max(13px,1.6vh) Alegreya,serif;color:#a99d88}
  #creatorBox{left:0!important;right:auto!important;top:0!important;bottom:0;transform:none!important;width:min(38vw,760px)!important;min-width:430px;max-width:none!important;max-height:none!important;height:100dvh;box-sizing:border-box;
    display:flex;flex-direction:column;padding:7vh 0 6vh 5vw!important;overflow:hidden!important;border:0!important;background:none!important;box-shadow:none!important;text-align:left!important}
  #creatorBox::before,#creatorBox::after{display:none!important}
  #creatorBox h2{font:400 4.2vh/1.1 Cinzel,serif!important;letter-spacing:.03em!important;text-transform:none!important;text-align:left!important;color:#ece4d1!important;margin:0!important}
  #creatorBox .sub2{font:italic 400 max(15px,1.9vh)/1.3 Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important;text-align:left!important;color:#a99d88!important;margin:.8vh 0 2.4vh!important}
  #creatorRows{flex:0 1 auto;overflow:auto;min-height:0;scrollbar-width:none}
  #creatorBox .crRow{position:relative;display:grid!important;grid-template-columns:9.5em 1fr;align-items:center;gap:0!important;min-height:5.2vh;padding:0 1.4vw 0 1vw!important;margin:0 0 0 -1vw!important;border:0!important;font-size:max(15px,1.9vh)}
  #creatorBox .crRow:focus-within{background:var(--foco)}
  #creatorBox .crRow label{font:400 max(15px,1.9vh) Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important;color:#a99d88!important;text-align:left!important}
  #creatorBox .opts{position:relative;display:flex!important;align-items:center;justify-content:center;gap:0!important;flex-wrap:nowrap!important;min-height:4vh}
  #creatorBox .crBtn:not(.swatch){position:absolute;opacity:0;pointer-events:none;background:none!important;border:0!important;box-shadow:none!important;outline:none!important;padding:0!important;font:400 max(17px,2.2vh) Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important;color:#efe6d3!important;min-width:0!important;min-height:0!important;flex:none!important}
  #creatorBox .crBtn.sel:not(.swatch){position:static;opacity:1}
  #creatorBox .seta{position:absolute;top:0;bottom:0;width:3em;display:flex;align-items:center;justify-content:center;cursor:pointer;color:#8d8373}#creatorBox .seta.a{left:0}#creatorBox .seta.d{right:0}#creatorBox .crRow:focus-within .seta,#creatorBox .seta:hover{color:#dcc392}
  #creatorBox .seta::before{content:'';width:1vh;height:1vh;border:solid currentColor;border-width:0 0 1px 1px;transform:rotate(45deg)}#creatorBox .seta.d::before{transform:rotate(225deg)}
  #creatorBox .crRow[style*=opacity] .seta{pointer-events:none}
  #creatorBox .opts:has(.swatch){gap:1.1vh!important}
  #creatorBox .crBtn.swatch{flex:0 0 2.5vh!important;width:2.5vh!important;height:2.5vh!important;min-width:0!important;min-height:0!important;padding:0!important;border:0!important;outline:none!important;box-shadow:inset .4vh .4vh .5vh rgba(255,240,210,.22),inset -.4vh -.4vh .6vh rgba(0,0,0,.5)!important;clip-path:polygon(28% 0,76% 5%,100% 34%,94% 78%,66% 100%,20% 93%,0 62%,6% 22%);transition:transform .15s;opacity:.72}
  #creatorBox .crBtn.swatch.sel{transform:scale(1.55);opacity:1}
  #crName{font:400 max(17px,2.2vh) Alegreya,serif!important;background:none!important;border:0!important;box-shadow:none!important;outline:none!important;color:#efe6d3!important;text-align:center!important;padding:0!important;width:100%!important}#crName::placeholder{color:#7f7564;font-style:italic}
  .v8at{display:grid;gap:0 2.4vw;grid-template-columns:1fr 1fr}.v8at div{display:grid;grid-template-columns:6.6em 1fr;align-items:center;gap:1em;min-height:3.5vh;font:400 max(14px,1.75vh) Alegreya,serif;color:#cfc4ae}
  .v8at i{display:block;position:relative;height:max(3px,.34vh);background:rgba(226,212,178,.14)}.v8at i::before,.v8at i::after{content:'';position:absolute;left:0;top:0;bottom:0}.v8at i::before{width:calc(var(--v)*10%);background:#e8c987}.v8at i::after{width:calc(var(--b)*10%);background:#a98755}
  #crSpecial{display:block!important;margin:2.6vh 0 0!important;border-top:1px solid rgba(161,139,101,.2);padding-top:1.6vh!important}
  #crSpecial .v8at{border:0!important;padding:0!important}#crSpecial .v8at div{border:0!important;background:none!important;padding:0!important;text-align:left!important}#crSpecial .v8at span{font:400 max(14px,1.75vh) Alegreya,serif!important;color:#cfc4ae!important;text-align:left!important}
  body #creator #creatorBox .v8crb button.menuBtn{flex:none!important;width:max-content!important;max-width:none!important;min-width:0!important;min-height:0!important;opacity:1!important;visibility:visible!important}
  #crNote{font:italic 400 max(13px,1.6vh)/1.4 Alegreya,serif!important;color:#94897a!important;margin:1.4vh 0 0!important;text-align:left!important}
  #creatorBox .v8crb{display:flex;gap:2vw;margin-top:auto;padding-top:2vh}
  #creatorBox .v8crb .menuBtn,#classPanel .v8ok,#classPanel .v8cv{all:unset;box-sizing:border-box;cursor:pointer;font:400 max(17px,2.4vh) Alegreya,serif!important;color:#cfc4ae;padding:1vh 2vw 1vh 1vw!important;margin:0 0 0 -1vw!important;text-align:left}
  #creatorBox .v8crb .menuBtn:is(:hover,:focus),#classPanel .v8ok:is(:hover,:focus),#classPanel .v8cv:is(:hover,:focus){background:var(--foco)!important;color:#f4ecdb}
  #creatorBox .v8crb .menuBtn::before,#creatorBox .v8crb .menuBtn::after{display:none!important}
  #crConfirm{order:1}#crBack{order:2}
  /* a origem: lista, o mesmo corpo com o que ela leva, e o texto solto à direita */
  #classPanel:not(.open){display:none!important}
  #classPanel.open{position:fixed!important;inset:0!important;max-width:none!important;width:auto!important;height:100dvh!important;max-height:none!important;overflow:hidden!important;text-align:left!important;margin:0!important;transform:none!important;z-index:15;
    display:grid!important;grid-template-columns:30vw 1fr 29vw;gap:0;padding:0!important;border:0!important;box-shadow:none!important;background:linear-gradient(90deg,rgb(6 5 4/.93),rgb(6 5 4/.5) 48%,rgb(6 5 4/.88))!important}
  #classPanel::before,#classPanel::after{display:none!important}
  #classPanel .v8cl{display:flex;flex-direction:column;justify-content:center;padding:6vh 0 6vh 5vw}
  #classPanel .v8cl h3{font:400 3.6vh/1.15 Cinzel,serif!important;letter-spacing:.03em!important;text-transform:none!important;color:#ece4d1;margin:0!important;text-align:left!important;white-space:nowrap}
  #classPanel .v8cl .sb{font:italic 400 max(15px,1.9vh) Alegreya,serif;color:#a99d88;margin:.8vh 0 3.4vh}
  #classPanel .v8c{all:unset;box-sizing:border-box;cursor:pointer;display:block;padding:1.2vh 1vw;margin-left:-1vw;font:400 max(19px,2.7vh)/1.2 Alegreya,serif;color:#a99d88}
  #classPanel .v8c small{display:none}
  #classPanel .v8c.sel{color:#f4ecdb;background:var(--foco)}
  #classPanel .v8cv{margin-top:3vh!important;color:#a99d88}
  #classPanel .v8cr{position:relative;display:flex;align-items:center;justify-content:center;min-width:0}#classPanel .v8cl,#classPanel .v8cf{position:relative;z-index:1}
  #classPanel .v8cr canvas{flex:none;width:66vw;max-width:none;height:88vh;cursor:grab;touch-action:none}
  #classPanel .v8cf{align-self:center;padding:0 4vw 0 0;color:#cfc4ae}
  #classPanel .v8cf h4{font:400 5.4vh/1.1 Cinzel,serif;letter-spacing:.03em;color:#ece4d1;margin:0}
  #classPanel .v8cf .ds{font:italic 400 max(17px,2.3vh)/1.45 Alegreya,serif;margin:1.4vh 0 3vh}
  #classPanel .v8at{grid-template-columns:1fr}
  #classPanel ul{list-style:none;margin:2.6vh 0 0;padding:2vh 0 0;border-top:1px solid rgba(161,139,101,.2);font:400 max(15px,1.95vh)/1.65 Alegreya,serif}
  #classPanel .v8ok{display:inline-block;margin-top:3.4vh!important}`;
  document.head.appendChild(css);

  /* ---- "Quem acordou?" ---- */
  const cr=$('creator'),box=$('creatorBox');
  const rt=document.createElement('div');rt.className='v8crt';rt.innerHTML='<canvas></canvas><div class="nm"></div><div class="dica">arraste para girar</div>';cr.insertBefore(rt,box);
  const cv=rt.querySelector('canvas'),nm=rt.querySelector('.nm');
  {const bb=document.createElement('div');bb.className='v8crb';bb.append($('crBack'),$('crConfirm'));box.appendChild(bb);$('crConfirm').textContent='Confirmar';}
  const poeNome=()=>{nm.textContent=player.appearance.name||'sem nome';};
  /* base em bronze escuro, o que o corpo ou a origem soma em claro */
  const barra=(n,b,v)=>'<div><span>'+n+'</span><i style="--b:'+Math.max(1,b)+';--v:'+Math.max(1,Math.min(10,v))+'"></i></div>';
  const _rc=renderCreator;
  renderCreator=function(){const f=document.activeElement,fk=f&&f.dataset&&f.dataset.cr?[f.dataset.cr,f.dataset.val]:f&&f.id;_rc();
    box.querySelectorAll('.crRow').forEach(r=>{const b=r.querySelector('[data-cr]');if(b&&b.dataset.cr==='hair')r.classList.add('hair');if(b&&b.dataset.cr==='beard'){const f=player.appearance.sex==='feminino';r.style.opacity=f?.35:'';r.querySelectorAll('button').forEach(q=>q.disabled=f);}});
    box.querySelectorAll('.crRow .opts').forEach(o=>{if(o.querySelector('.swatch'))return;for(const[c,d]of[['a',-1],['d',1]]){const e=document.createElement('span');e.className='seta '+c;e.onclick=()=>{const L=[...o.querySelectorAll('.crBtn')],i=L.findIndex(b=>b.classList.contains('sel')),t=L[(i+d+L.length)%L.length];if(t.disabled)return;t.focus({preventScroll:true});t.click();};o.appendChild(e);}});
    {const bo=appearanceBonus(player.appearance);$('crSpecial').innerHTML='<div class="v8at">'+SPECIAL_DEFS.map(([k,n])=>barra(n,Math.min(5,5+(bo[k]||0)),5+(bo[k]||0))).join('')+'</div>';$('crNote').textContent='Porte e altura mexem em força, resistência e agilidade. O rosto, em carisma.';}
    const n=$('crName');if(n){const o=n.oninput;n.oninput=()=>{o&&o();poeNome();};}poeNome();
    if(Array.isArray(fk)){const q=box.querySelector('[data-cr="'+fk[0]+'"][data-val="'+fk[1]+'"]');if(q)q.focus({preventScroll:true});}else if(fk==='crName'&&n)n.focus();};
  const _oc=openCreator;openCreator=function(f){_oc(f);document.body.classList.add('v8cria');liga(cv);setTimeout(()=>{const n=$('crName');if(n)n.focus();},60);};
  const _cc=closeCreator;closeCreator=function(){_cc();desliga();if(!$('classPanel').classList.contains('open'))document.body.classList.remove('v8cria');};
  $('crBack').onclick=()=>closeCreator();/* o botão guardava a função de antes: voltava sem devolver o menu */

  /* ---- "Quem o vale devolveu?" ---- */
  const LEVA={guerreiro:['Gibão de couro, vestido','Dois curativos a mais'],ladrao:['Adaga na mão','Trinta cobres a mais'],bardo:['Sessenta cobres a mais','Dois pães a mais'],
    bruxo:['Três ervas e um curativo','O povo confia um pouco menos'],druida:['Bordão de caminhante','Quatro ervas','Já sabe o caminho do Círculo Ancestral']};
  const cp=$('classPanel'),nav=$('menuNav'),startBtn=$('startBtn');let sel='guerreiro';document.body.appendChild(cp);/* fora de #title: lá dentro um transform prendia o fixed */
  cp.innerHTML='<div class="v8cl"><h3>Quem o vale devolveu?</h3><div class="sb">o que você era, antes da água</div>'+
    Object.entries(CLASSES).map(([id,c])=>'<button class="v8c" data-cls="'+id+'">'+c.name+'<small>'+c.desc.split('.')[0]+'.</small></button>').join('')+
    '<button class="v8cv" id="classBack">Voltar</button></div><div class="v8cr"></div><div class="v8cf"></div>';
  const ficha=cp.querySelector('.v8cf');
  /* o corpo mostra o que a origem leva; nada disto entra no jogador até confirmar */
  const veste=id=>{if(!vivo)return;const a0=player.armor;if(id==='guerreiro')player.armor='couro';try{applyAppearance();}finally{player.armor=a0;}buildWeaponVisual({ladrao:'adaga',druida:'bordao'}[id]||player.weapon);};
  const poeCorpo=()=>{cp.querySelector('.v8cr').appendChild(cv);liga(cv);},tiraCorpo=()=>{if(cv.parentNode===rt)return;rt.insertBefore(cv,rt.firstChild);desliga();applyAppearance();buildWeaponVisual(player.weapon);};
  const mostra=id=>{if(sel===id&&ficha.dataset.id===id&&cv.parentNode!==rt)return;ficha.dataset.id=id;sel=id;const c=CLASSES[id];cp.querySelectorAll('.v8c').forEach(b=>b.classList.toggle('sel',b.dataset.cls===id));
    ficha.innerHTML='<h4>'+c.name+'</h4><div class="ds">'+c.desc+'</div><div class="v8at">'+
      SPECIAL_DEFS.map(([k,n])=>barra(n,player.special[k],player.special[k]+(c.bonus[k]||0))).join('')+
      '</div><ul>'+LEVA[id].map(t=>'<li>'+t+'</li>').join('')+'</ul><button class="v8ok">Acordar como '+c.name.toLowerCase()+'</button>';
    veste(id);
    ficha.querySelector('.v8ok').onclick=()=>confirma(id);};
  const confirma=id=>{tiraCorpo();applyClass(id);cp.classList.remove('open');nav.style.display='';document.body.classList.remove('v8cria');startBtn.click();};
  cp.querySelectorAll('.v8c').forEach(b=>{b.onclick=()=>{if(sel===b.dataset.cls&&b.classList.contains('sel')&&b.dataset.ok)confirma(sel);else{mostra(b.dataset.cls);b.dataset.ok=1;}};b.onfocus=()=>mostra(b.dataset.cls);b.onpointerenter=()=>{};});
  $('classBack').onclick=()=>{tiraCorpo();cp.classList.remove('open');nav.style.display='';document.body.classList.remove('v8cria');};
  new MutationObserver(()=>{if(cp.classList.contains('open')){document.body.classList.add('v8cria');if(cv.parentNode===rt){ficha.dataset.id='';ryaw=-.45;poeCorpo();}mostra(sel);setTimeout(()=>{const b=cp.querySelector('.v8c[data-cls="'+sel+'"]');b&&b.focus();},40);}}).observe(cp,{attributes:true,attributeFilter:['class']});

  /* ---- teclado nas duas telas: antes do atalho do título, que só vê #title ---- */
  addEventListener('keydown',e=>{if(started)return;const naCria=cr.classList.contains('open'),naClasse=cp.classList.contains('open');if(!naCria&&!naClasse)return;
    const a=document.activeElement,k=e.code;
    if(k==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(naCria)$('crBack').click();else $('classBack').click();return;}
    if(k==='Enter'&&naClasse&&a&&a.classList.contains('v8c')){e.preventDefault();e.stopImmediatePropagation();confirma(a.dataset.cls);return;}
    if(!/^Arrow/.test(k))return;
    if(a&&a.id==='crName'&&(k==='ArrowLeft'||k==='ArrowRight'))return;/* dentro do nome, as setas andam no texto */
    e.preventDefault();e.stopImmediatePropagation();
    if(naClasse){const L=[...cp.querySelectorAll('.v8c,#classBack,.v8ok')];let i=L.indexOf(a);if(k==='ArrowRight'){ficha.querySelector('.v8ok').focus();return;}if(k==='ArrowLeft'){cp.querySelector('.v8c[data-cls="'+sel+'"]').focus();return;}
      i=i<0?0:(i+(k==='ArrowDown'?1:-1)+L.length)%L.length;L[i].focus();if(L[i].dataset.cls)mostra(L[i].dataset.cls);return;}
    /* linhas: nome, cada .crRow com opções, e a fila de botões */
    const linhas=[[$('crName')],...[...box.querySelectorAll('.crRow')].map(r=>[...r.querySelectorAll('[data-cr]:not(:disabled)')]).filter(l=>l.length),[$('crBack'),$('crConfirm')]];
    let li=linhas.findIndex(l=>l.includes(a));if(li<0){$('crName').focus();return;}
    if(k==='ArrowUp'||k==='ArrowDown'){const n=(li+(k==='ArrowDown'?1:-1)+linhas.length)%linhas.length,L=linhas[n];const t=L.find(b=>b.classList.contains('sel'))||L[n===linhas.length-1?1:0];t.focus();t.scrollIntoView({block:'nearest'});return;}
    const L=linhas[li],i=L.indexOf(a),j=(i+(k==='ArrowRight'?1:-1)+L.length)%L.length;L[j].focus();if(L[j].dataset.cr)L[j].click();},true);
  /* controle nas duas telas: antes ele andava pelo menu escondido atrás */
  {const _pt=V8.padTitulo;V8.padTitulo=(q,volta)=>{const a=cr.classList.contains('open'),b=cp.classList.contains('open');if(!a&&!b)return _pt?_pt(q,volta):false;const k=volta?'Escape':q[1]>0?'ArrowDown':q[1]<0?'ArrowUp':q[0]>0?'ArrowRight':'ArrowLeft';dispatchEvent(new KeyboardEvent('keydown',{code:k,key:k,bubbles:true,cancelable:true}));return true;};}
  /* Enter no nome pula para a primeira escolha */
  $('creator').addEventListener('keydown',e=>{if(e.code==='Enter'&&e.target.id==='crName'){e.preventDefault();const b=box.querySelector('.crRow [data-cr].sel');b&&b.focus();}});
}
