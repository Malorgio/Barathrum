/* ---------- AS DUAS TELAS DO COMEÇO: "QUEM ACORDOU?" E "QUEM O VALE DEVOLVEU?" ----------
   O que não funcionava:
   • as setas do título só andavam pelos botões de dentro de #title; a criação fica fora dele,
     então o foco fugia para o HUD escondido e Enter não confirmava nada;
   • o botão "Confirmar o rosto" ficava abaixo da dobra (o painel tinha 984 px de conteúdo em 719);
   • o painel cobria metade do logo e não havia retrato: cada escolha mexia no boneco antigo
     (P.head), não no corpo de V8.dress — trocar cabelo, pele ou barba não mudava nada que se visse;
   • a escolha de classe era uma lista centrada sem seleção, sem dizer o que cada uma dá.
   Agora (22/12, sobre o lago da abertura): nenhum painel. O nome é o título da tela, cada escolha é uma linha
   (↑↓) com o valor entre setas (←→), e a câmera chega perto do rosto quando a escolha é no rosto. O corpo sai da
   névoa da água, em contraluz, sem arma. A origem é lista + texto, com o que muda e o que se leva. Esc volta. */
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
  let RR=null,RS=null,RC=null,ryaw=-.45,arr=null,emp=null,vivo=false,quadro='meio';
  /* a câmera chega perto do que está sendo escolhido: [altura do olhar, distância], em alturas do corpo */
  const PLANOS={corpo:[.53,3.2],meio:[.70,2.05],rosto:[.865,1.5]},cam=[.53,3.2];
  const DE={name:'meio',face:'rosto',hair:'rosto',beard:'rosto',skin:'rosto',hairColor:'rosto'};
  /* quem acabou de sair da água não traz arma: arco, aljava, tocha e escudo somem do retrato e voltam depois */
  const TRALHA=()=>[quiver,backBow,beltTorch,handFlame,P.shield,P.sword,P.cape];
  const retrato=cv=>{if(!RR){RR=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});RR.setPixelRatio(Math.min(devicePixelRatio||1,2));
      RS=new THREE.Scene();RC=new THREE.PerspectiveCamera(24,1,.1,40);
      RR.toneMapping=THREE.ACESFilmicToneMapping;RR.toneMappingExposure=1.05;
      /* a luz do lago: claridade fria por trás, dos dois lados, e uma chama fraca de frente */
      RS.add(new THREE.HemisphereLight(0x8fa3b8,0x14110f,.75));for(const[c,i,x,y,z]of[[0xf2d3b4,1.45,-2.9,1.7,1.7],[0xb4cde6,6,2.5,2.7,-2.4],[0x8fa9c6,3,-2.7,2.3,-2.2]]){const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);RS.add(l);}
      cv.addEventListener('pointerdown',e=>{arr=e.clientX;cv.setPointerCapture(e.pointerId);});cv.addEventListener('pointermove',e=>{if(arr===null)return;ryaw+=(e.clientX-arr)*.012;arr=e.clientX;});
      cv.addEventListener('pointerup',()=>arr=null);}
    return RR;};
  const empresta=()=>{if(emp)return;emp={pai:P.g.parent,p:P.g.position.clone(),r:P.g.rotation.y,v:P.g.visible,t:TRALHA().map(o=>[o,o.visible])};RS.add(P.g);P.g.position.set(0,0,0);P.g.visible=true;};
  const devolve=()=>{if(!emp)return;(emp.pai||scene).add(P.g);P.g.position.copy(emp.p);P.g.rotation.y=emp.r;P.g.visible=emp.v;for(const[o,v]of emp.t)o.visible=v;emp=null;};
  const desenha=cv=>{if(!vivo)return;requestAnimationFrame(()=>desenha(cv));const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
    const R=retrato(cv);if(cv.width!==Math.round(w*R.getPixelRatio()))R.setSize(w,h,false);RC.aspect=w/h;RC.updateProjectionMatrix();
    const H=1.85*P.g.scale.y,t=performance.now()/1000,naOrigem=cv.parentNode!==rt,al=PLANOS[naOrigem?'corpo':quadro],k=1-Math.exp(-Math.min(.1,t-(desenha.t||t))*4.5);desenha.t=t;for(const i of[0,1])cam[i]+=(al[i]-cam[i])*k;
    RC.position.set(0,H*(cam[0]+.05),H*cam[1]);RC.lookAt(0,H*cam[0],0);
    if(P.g.parent!==RS)RS.add(P.g);for(const o of TRALHA())o.visible=naOrigem&&o===P.sword;
    P.g.position.set(0,0,0);P.g.rotation.set(0,ryaw+Math.sin(t*.35)*.10,0);P.g.visible=true;V8.anima.posa(P,'Idle_Loop',t*.8);P.g.updateMatrixWorld(true);R.render(RS,RC);};
  const liga=cv=>{retrato(cv);empresta();if(!vivo){vivo=true;desenha(cv);}},desliga=()=>{vivo=false;devolve();};

  /* ---- desenho ---- */
  const css=document.createElement('style');css.textContent=`
  body.v8cria #title>.logo,body.v8cria #title>.sub,body.v8cria #title>.rule,body.v8cria #v8pe{visibility:hidden}
  /* o lago continua atrás, sem painel: o texto se segura na própria sombra, o corpo sai da névoa da água */
  #creator,#classPanel.open{background:none!important}
  #creator,#classPanel{--sb:0 .1vh .3vh #000,0 0 .9vh rgba(0,0,0,.85),0 0 2vh rgba(0,0,0,.6);font-family:Alegreya,serif;-webkit-font-smoothing:antialiased}
  #creator *,#classPanel *{text-shadow:var(--sb)!important}
  .v8crt{position:absolute;right:0;top:0;bottom:0;width:62vw}
  .v8crt canvas,#classPanel .v8cr canvas{cursor:grab;touch-action:none;-webkit-mask:linear-gradient(#000 60%,rgba(0,0,0,.5) 75%,transparent 88%);mask:linear-gradient(#000 60%,rgba(0,0,0,.5) 75%,transparent 88%)}
  .v8crt canvas{width:100%;height:100%;display:block}
  #creatorBox{left:0!important;right:auto!important;top:0!important;bottom:0;transform:none!important;width:46vw!important;min-width:0!important;max-width:none!important;max-height:none!important;height:100dvh;box-sizing:border-box;
    display:flex;flex-direction:column;padding:12vh 0 5vh 7vw!important;overflow:visible!important;border:0!important;background:none!important;box-shadow:none!important;text-align:left!important}
  #creatorBox::before,#creatorBox::after,#creatorBox .sub2,#crNote{display:none!important}
  #creatorBox h2{font:italic 400 max(16px,2.3vh)/1 Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important;text-align:left!important;color:#cfc3aa!important;margin:0 0 1.2vh!important}
  #creatorRows{flex:0 0 auto;overflow:visible}
  #creatorBox .crRow{position:relative;isolation:isolate;display:grid!important;grid-template-columns:max(8em,20vh) 1fr;align-items:center;gap:0!important;height:5.1vh;padding:0!important;margin:0!important;border:0!important;width:min(34vw,66vh)}
  /* o foco é a mesma faixa de luz do menu */
  #creatorBox .crRow:not(.nome)::before,#creatorBox .v8crb .menuBtn::before,#classPanel :is(.v8c,.v8cv,.v8ok)::before{content:''!important;display:block!important;position:absolute;inset:0 -3vw 0 -5vw;background:linear-gradient(90deg,transparent,var(--luz) 24%,rgba(236,205,150,.09) 62%,transparent);border:0;border-bottom:1px solid;border-image:linear-gradient(90deg,transparent,var(--fio) 26%,transparent 88%) 1;opacity:0;transition:opacity .2s;z-index:-1;pointer-events:none}
  #creatorBox .crRow:focus-within::before,#creatorBox .v8crb .menuBtn:focus::before,#classPanel .v8c.sel::before,#classPanel :is(.v8cv,.v8ok):focus::before{opacity:1!important}
  #creatorBox .crRow label{font:400 max(16px,2.35vh)/1 Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important;color:#b9af9c!important;text-align:left!important}
  #creatorBox .opts{position:relative;display:flex!important;align-items:center;justify-content:flex-start;gap:0!important;flex-wrap:nowrap!important;height:100%}
  #creatorBox .crBtn:not(.swatch){position:absolute;opacity:0;pointer-events:none;background:none!important;border:0!important;box-shadow:none!important;outline:none!important;padding:0!important;font:400 max(17px,2.6vh)/1 Alegreya,serif!important;letter-spacing:0!important;text-transform:none!important;color:#e6ddcb!important;min-width:0!important;min-height:0!important;flex:none!important}
  #creatorBox .crBtn.sel:not(.swatch){position:static;opacity:1}#creatorBox .crRow:focus-within .crBtn.sel:not(.swatch){color:#fff6e2!important}
  /* as setas só aparecem na linha em foco ou sob o mouse */
  #creatorBox .seta{display:flex;align-items:center;justify-content:center;width:4vh;height:100%;cursor:pointer;color:#e2cb9b;opacity:0;transition:opacity .2s}#creatorBox .seta.a{position:absolute;left:-4.6vh}#creatorBox .seta.d{margin-left:.8vh}
  #creatorBox .crRow:is(:focus-within,:hover) .seta{opacity:1}
  #creatorBox .seta::before{content:'';width:1vh;height:1vh;border:solid currentColor;border-width:0 0 1.5px 1.5px;transform:rotate(45deg)}#creatorBox .seta.d::before{transform:rotate(225deg)}
  #creatorBox .crRow[style*=opacity] .seta{visibility:hidden}
  /* pele e cabelo: uma tira só de cor; a escolhida é mais alta */
  #creatorBox .crBtn.swatch{flex:0 0 4.4vh!important;width:4.4vh!important;height:.9vh!important;min-width:0!important;min-height:0!important;padding:0!important;margin:0!important;border:0!important;border-radius:0!important;outline:none!important;box-shadow:none!important;clip-path:none!important;transform:none!important;transition:height .18s;opacity:1}
  #creatorBox .crBtn.swatch.sel{height:2.5vh!important;box-shadow:0 0 1.6vh rgba(0,0,0,.6)!important}
  /* o nome é o título da tela */
  #creatorBox .crRow.nome{display:block!important;height:auto;width:min(40vw,80vh);margin:0 0 3.4vh!important}#creatorBox .crRow.nome label{display:none}
  #crName{font:400 5.6vh/1.15 Cinzel,serif!important;letter-spacing:.02em!important;background:none!important;border:0!important;box-shadow:none!important;outline:none!important;color:#efe6d4!important;caret-color:#e6cf9d;text-align:left!important;padding:0 0 1vh!important;margin:0!important;width:100%!important;height:auto!important;border-bottom:1px solid transparent!important;border-image:linear-gradient(90deg,rgba(226,208,172,.28),transparent 80%) 1!important}
  #crName:focus{border-image:linear-gradient(90deg,#e6cf9d,transparent 90%) 1!important}#crName::placeholder{color:#a89f8d;opacity:1;font-style:normal}
  #crSpecial{display:block!important;margin:2.4vh 0 0!important;padding:0!important;border:0!important;font:italic 400 max(15px,2.05vh)/1.4 Alegreya,serif!important;color:#cfc3aa!important;text-align:left!important;width:min(34vw,66vh)}
  #creatorBox .v8crb{display:block;margin-top:3.2vh}
  body #creator #creatorBox .v8crb button.menuBtn,#classPanel :is(.v8ok,.v8cv,.v8c){all:unset;position:relative;isolation:isolate;box-sizing:border-box;cursor:pointer;display:block;width:min(27vw,52vh);height:auto;font:400 max(18px,2.75vh)/1 Alegreya,serif!important;color:#cbc2b0;padding:1.35vh 0;margin:0;text-align:left;opacity:1;visibility:visible;-webkit-text-fill-color:currentColor}
  body #creator #creatorBox .v8crb button.menuBtn:is(:focus,:hover),#classPanel :is(.v8ok,.v8cv):is(:focus,:hover),#classPanel .v8c:is(.sel,:hover){color:#fff6e2}
  #creatorBox .v8crb .menuBtn::after{display:none!important}
  #creator .pe,#classPanel .pe{position:absolute;left:7vw;bottom:4.4vh;font:400 max(14px,1.9vh)/1 Alegreya,serif;color:#b9af9c}#creator .pe b,#classPanel .pe b{font-weight:400;color:#e6ddcb}
  /* a origem: a lista, o mesmo corpo com o que ela leva, e o texto solto à direita */
  #classPanel:not(.open){display:none!important}
  #classPanel.open{position:fixed!important;inset:0!important;max-width:none!important;width:auto!important;height:100dvh!important;max-height:none!important;overflow:hidden!important;text-align:left!important;margin:0!important;transform:none!important;z-index:15;display:block!important;padding:0!important;border:0!important;box-shadow:none!important}
  #classPanel::before,#classPanel::after{display:none!important}
  #classPanel .v8cl{position:absolute;z-index:1;left:7vw;top:12vh}
  #classPanel .v8cl h3{font:400 4.6vh/1.1 Cinzel,serif!important;letter-spacing:.02em!important;text-transform:none!important;color:#efe6d4;margin:0!important;text-align:left!important;white-space:nowrap}
  #classPanel .v8cl .sb{font:italic 400 max(16px,2.3vh)/1 Alegreya,serif;color:#cfc3aa;margin:1.6vh 0 5vh}
  #classPanel .v8c small{display:none}
  #classPanel .v8cv{margin-top:3vh}
  #classPanel .v8cr{position:absolute;inset:0}#classPanel .v8cr canvas{position:absolute;left:21vw;top:0;width:62vw;height:100%}
  #classPanel .v8cf{position:absolute;z-index:1;left:70vw;right:5vw;top:30vh;color:#d5cbb8}
  #classPanel .v8cf h4{font:400 5.6vh/1.1 Cinzel,serif;letter-spacing:.02em;color:#efe6d4;margin:0}
  #classPanel .v8cf .ds{font:italic 400 max(17px,2.4vh)/1.4 Alegreya,serif;color:#cfc3aa;margin:1.4vh 0 2.6vh}
  #classPanel ul{list-style:none;margin:0 0 4vh;padding:0;font:400 max(16px,2.35vh)/1.6 Alegreya,serif}#classPanel li{font:inherit!important;color:#d5cbb8!important;padding:0!important;margin:0!important;border:0!important;background:none!important}#classPanel ul b{font-weight:400;color:#f0dcae}
  `;
  document.head.appendChild(css);

  /* ---- "Quem acordou?" ---- */
  const cr=$('creator'),box=$('creatorBox');
  const rt=document.createElement('div');rt.className='v8crt';rt.innerHTML='<canvas></canvas>';cr.insertBefore(rt,box);
  const cv=rt.querySelector('canvas');
  const PE='<b>↑ ↓</b> escolhe &nbsp; <b>← →</b> muda &nbsp; <b>Esc</b> volta &nbsp; <b>Mouse</b> gira o corpo';{const p=document.createElement('div');p.className='pe';p.innerHTML=PE;cr.appendChild(p);}
  {const bb=document.createElement('div');bb.className='v8crb';bb.append($('crConfirm'),$('crBack'));box.appendChild(bb);$('crConfirm').textContent='Confirmar';}
  /* o que o corpo ou a origem muda, em palavras: "Força +1, Inteligência +1" */
  const muda=b=>SPECIAL_DEFS.filter(([k])=>b[k]).map(([k,n])=>n+' '+(b[k]>0?'+':'−')+Math.abs(b[k]));
  const _rc=renderCreator;
  renderCreator=function(){const f=document.activeElement,fk=f&&f.dataset&&f.dataset.cr?[f.dataset.cr,f.dataset.val]:f&&f.id;_rc();
    box.querySelectorAll('.crRow').forEach(r=>{const b=r.querySelector('[data-cr]');if(b&&b.dataset.cr==='hair')r.classList.add('hair');if(b&&b.dataset.cr==='beard'){const f=player.appearance.sex==='feminino';r.style.opacity=f?.35:'';r.querySelectorAll('button').forEach(q=>q.disabled=f);}});
    box.querySelectorAll('.crRow .opts').forEach(o=>{if(o.querySelector('.swatch'))return;for(const[c,d]of[['a',-1],['d',1]]){const e=document.createElement('span');e.className='seta '+c;e.onclick=()=>{const L=[...o.querySelectorAll('.crBtn')],i=L.findIndex(b=>b.classList.contains('sel')),t=L[(i+d+L.length)%L.length];if(t.disabled)return;t.focus({preventScroll:true});t.click();};o.appendChild(e);}});
    {const m=muda(appearanceBonus(player.appearance));$('crSpecial').textContent=m.length?'Este corpo: '+m.join(', ')+'.':'Este corpo não muda nada.';}
    const n=$('crName');if(n){n.placeholder='Sem nome';n.closest('.crRow').classList.add('nome');}
    box.querySelectorAll('.crRow').forEach(r=>{const b=r.querySelector('[data-cr]'),q=DE[b?b.dataset.cr:'name']||'corpo';r.addEventListener('focusin',()=>{quadro=q;});});
    if(Array.isArray(fk)){const q=box.querySelector('[data-cr="'+fk[0]+'"][data-val="'+fk[1]+'"]');if(q)q.focus({preventScroll:true});}else if(fk==='crName'&&n)n.focus();};
  const _oc=openCreator;openCreator=function(f){_oc(f);document.body.classList.add('v8cria');quadro='meio';ryaw=-.38;liga(cv);setTimeout(()=>{const n=$('crName');if(n)n.focus();},60);};
  const _cc=closeCreator;closeCreator=function(){_cc();desliga();if(!$('classPanel').classList.contains('open'))document.body.classList.remove('v8cria');};
  $('crBack').onclick=()=>closeCreator();/* o botão guardava a função de antes: voltava sem devolver o menu */

  /* ---- "Quem o vale devolveu?" ---- */
  const LEVA={guerreiro:['Gibão de couro, vestido','Dois curativos a mais'],ladrao:['Adaga na mão','Trinta cobres a mais'],bardo:['Sessenta cobres a mais','Dois pães a mais'],
    bruxo:['Três ervas e um curativo','O povo confia um pouco menos'],druida:['Bordão de caminhante','Quatro ervas','Já sabe o caminho do Círculo Ancestral']};
  const cp=$('classPanel'),nav=$('menuNav'),startBtn=$('startBtn');let sel='guerreiro';document.body.appendChild(cp);/* fora de #title: lá dentro um transform prendia o fixed */
  cp.innerHTML='<div class="v8cl"><h3>Quem o vale devolveu?</h3><div class="sb">o que você era, antes da água</div>'+
    Object.entries(CLASSES).map(([id,c])=>'<button class="v8c" data-cls="'+id+'">'+c.name+'<small>'+c.desc.split('.')[0]+'.</small></button>').join('')+
    '<button class="v8cv" id="classBack">Voltar</button></div><div class="v8cr"></div><div class="v8cf"></div><div class="pe">'+PE.replace('muda','lista e confirma')+'</div>';
  const ficha=cp.querySelector('.v8cf');
  /* o corpo mostra o que a origem leva; nada disto entra no jogador até confirmar */
  const veste=id=>{if(!vivo)return;const a0=player.armor;if(id==='guerreiro')player.armor='couro';try{applyAppearance();}finally{player.armor=a0;}buildWeaponVisual({ladrao:'adaga',druida:'bordao'}[id]||player.weapon);};
  const poeCorpo=()=>{cp.querySelector('.v8cr').appendChild(cv);liga(cv);},tiraCorpo=()=>{if(cv.parentNode===rt)return;rt.insertBefore(cv,rt.firstChild);desliga();applyAppearance();buildWeaponVisual(player.weapon);};
  const mostra=id=>{if(sel===id&&ficha.dataset.id===id&&cv.parentNode!==rt)return;ficha.dataset.id=id;sel=id;const c=CLASSES[id];cp.querySelectorAll('.v8c').forEach(b=>b.classList.toggle('sel',b.dataset.cls===id));
    ficha.innerHTML='<h4>'+c.name+'</h4><div class="ds">'+c.desc+'</div><ul>'+muda(c.bonus).map(t=>'<li><b>'+t+'</b></li>').join('')+LEVA[id].map(t=>'<li>'+t+'</li>').join('')+'</ul><button class="v8ok">Acordar como '+c.name.toLowerCase()+'</button>';
    veste(id);
    ficha.querySelector('.v8ok').onclick=()=>confirma(id);};
  const confirma=id=>{tiraCorpo();applyClass(id);cp.classList.remove('open');nav.style.display='';V8.parte(()=>startBtn.click());document.body.classList.remove('v8cria');};
  cp.querySelectorAll('.v8c').forEach(b=>{b.onclick=()=>{if(sel===b.dataset.cls&&b.classList.contains('sel')&&b.dataset.ok)confirma(sel);else{mostra(b.dataset.cls);b.dataset.ok=1;}};b.onfocus=()=>mostra(b.dataset.cls);b.onpointerenter=()=>{};});
  $('classBack').onclick=()=>{tiraCorpo();cp.classList.remove('open');nav.style.display='';document.body.classList.remove('v8cria');};
  new MutationObserver(()=>{if(cp.classList.contains('open')){document.body.classList.add('v8cria');if(cv.parentNode===rt){ficha.dataset.id='';ryaw=-.38;poeCorpo();}mostra(sel);setTimeout(()=>{const b=cp.querySelector('.v8c[data-cls="'+sel+'"]');b&&b.focus();},40);}}).observe(cp,{attributes:true,attributeFilter:['class']});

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
    const linhas=[[$('crName')],...[...box.querySelectorAll('.crRow')].map(r=>[...r.querySelectorAll('[data-cr]:not(:disabled)')]).filter(l=>l.length),[$('crConfirm')],[$('crBack')]];
    let li=linhas.findIndex(l=>l.includes(a));if(li<0){$('crName').focus();return;}
    if(k==='ArrowUp'||k==='ArrowDown'){const n=(li+(k==='ArrowDown'?1:-1)+linhas.length)%linhas.length,L=linhas[n];const t=L.find(b=>b.classList.contains('sel'))||L[0];t.focus();t.scrollIntoView({block:'nearest'});return;}
    const L=linhas[li],i=L.indexOf(a),j=(i+(k==='ArrowRight'?1:-1)+L.length)%L.length;L[j].focus();if(L[j].dataset.cr)L[j].click();},true);
  /* controle nas duas telas: antes ele andava pelo menu escondido atrás */
  {const _pt=V8.padTitulo;V8.padTitulo=(q,volta)=>{const a=cr.classList.contains('open'),b=cp.classList.contains('open');if(!a&&!b)return _pt?_pt(q,volta):false;const k=volta?'Escape':q[1]>0?'ArrowDown':q[1]<0?'ArrowUp':q[0]>0?'ArrowRight':'ArrowLeft';dispatchEvent(new KeyboardEvent('keydown',{code:k,key:k,bubbles:true,cancelable:true}));return true;};}
  /* Enter no nome pula para a primeira escolha */
  $('creator').addEventListener('keydown',e=>{if(e.code==='Enter'&&e.target.id==='crName'){e.preventDefault();const b=box.querySelector('.crRow [data-cr].sel');b&&b.focus();}});
}
