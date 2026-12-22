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
  let RR=null,RS=null,RC=null,ryaw=.5,arr=null,emp=null,vivo=false;
  const retrato=cv=>{if(!RR){RR=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});RR.setPixelRatio(Math.min(devicePixelRatio||1,2));
      RS=new THREE.Scene();RC=new THREE.PerspectiveCamera(24,1,.1,40);
      RS.add(new THREE.HemisphereLight(0xb8c0cc,0x1c1510,1.2));const k=new THREE.DirectionalLight(0xffd2a0,3.2);k.position.set(2.2,3,2.6);RS.add(k);
      const r=new THREE.DirectionalLight(0x7f95bf,1.6);r.position.set(-2.6,2.2,-2.4);RS.add(r);
      const ch=new THREE.Mesh(new THREE.CircleGeometry(.75,40),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.45,depthWrite:false}));ch.rotation.x=-Math.PI/2;ch.position.y=.005;RS.add(ch);
      cv.addEventListener('pointerdown',e=>{arr=e.clientX;cv.setPointerCapture(e.pointerId);});cv.addEventListener('pointermove',e=>{if(arr===null)return;ryaw+=(e.clientX-arr)*.012;arr=e.clientX;});
      cv.addEventListener('pointerup',()=>arr=null);}
    return RR;};
  const empresta=()=>{if(emp)return;emp={pai:P.g.parent,p:P.g.position.clone(),r:P.g.rotation.y,v:P.g.visible};RS.add(P.g);P.g.position.set(0,0,0);P.g.visible=true;};
  const devolve=()=>{if(!emp)return;(emp.pai||scene).add(P.g);P.g.position.copy(emp.p);P.g.rotation.y=emp.r;P.g.visible=emp.v;emp=null;};
  const desenha=cv=>{if(!vivo)return;requestAnimationFrame(()=>desenha(cv));const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
    const R=retrato(cv);if(cv.width!==Math.round(w*R.getPixelRatio()))R.setSize(w,h,false);RC.aspect=w/h;RC.updateProjectionMatrix();
    const H=1.85*P.g.scale.y;RC.position.set(0,H*.6,H*3.35);RC.lookAt(0,H*.5,0);if(arr===null)ryaw+=.0035;if(P.g.parent!==RS)RS.add(P.g);P.g.position.set(0,0,0);P.g.rotation.set(0,ryaw,0);P.g.visible=true;P.g.updateMatrixWorld(true);R.render(RS,RC);};
  const liga=cv=>{retrato(cv);empresta();if(!vivo){vivo=true;desenha(cv);}},desliga=()=>{vivo=false;devolve();};

  /* ---- desenho ---- */
  const css=document.createElement('style');css.textContent=`
  body.v8cria #title>.logo,body.v8cria #title>.sub,body.v8cria #title>.rule,body.v8cria #v8pe{visibility:hidden}
  #creator{background:radial-gradient(ellipse 60% 80% at 30% 55%,rgb(30 22 16/.55),rgb(5 4 3/.96) 70%)!important}
  #creator .v8crt{position:absolute;left:0;top:0;bottom:0;width:calc(100% - min(500px,46vw));display:flex;flex-direction:column;align-items:center;justify-content:center}
  #creator .v8crt canvas{width:min(46vh,90%);height:min(74vh,100%);cursor:grab;touch-action:none}
  #creator .v8crt .nm{font:400 clamp(20px,2.6vw,34px) var(--cm-f-disp);letter-spacing:.28em;text-transform:uppercase;color:var(--cm-title);margin-top:1vh;min-height:1.3em;text-align:center}
  #creator .v8crt .dica{font:italic 13px var(--cm-f-serif);color:var(--cm-meta);opacity:.7;margin-top:6px}
  #creatorBox{right:0!important;top:0!important;bottom:0;transform:none!important;width:min(500px,46vw)!important;max-height:none!important;height:100dvh;box-sizing:border-box;
    display:flex;flex-direction:column;padding:22px 28px 18px!important;overflow:hidden!important;border-left:1px solid var(--cm-line-hi)}
  #creatorBox h2{font-size:clamp(20px,2.2vw,28px)!important}
  #creatorBox .sub2{margin:4px 0 10px!important}
  #creatorRows{flex:1;overflow:auto;min-height:0;padding-right:4px}
  #creatorBox .crRow{padding:5px 0!important;gap:8px!important}
  #creatorBox .crRow label{flex:0 0 96px!important;font-size:10.5px!important}
  #creatorBox .crBtn{padding:6px 4px!important;font-size:12.5px!important;min-width:0!important}
  #creatorBox .crBtn:focus-visible,#creatorBox .crBtn:focus{outline:1px solid var(--cm-flame);outline-offset:1px;color:var(--cm-bone)}
  #creatorBox .crBtn.swatch{flex:0 0 30px!important;height:24px!important}
  #creatorBox .opts{flex-wrap:nowrap!important}
  #creatorBox .crRow.hair .opts{flex-wrap:wrap!important}
  #crName{font-size:16px!important;padding:6px 10px!important}
  #crSpecial{margin:10px 0 2px!important}
  #crSpecial span{font-size:17px!important}
  #crNote{font-size:12px;line-height:1.45;color:var(--cm-meta);margin:4px 0 10px!important}
  #creatorBox .v8crb{display:flex;gap:10px}
  #creatorBox .v8crb .menuBtn{flex:1;min-width:0!important;margin:0!important}
  #crConfirm{order:2}#crBack{order:1;opacity:.75}
  /* a classe */
  #classPanel:not(.open){display:none!important}
  #classPanel .v8c,#classPanel .v8cv{box-sizing:border-box}
  #classPanel.open{position:fixed!important;inset:0!important;max-width:none!important;width:auto!important;height:100dvh!important;max-height:none!important;overflow:hidden!important;text-align:left!important;margin:0!important;transform:none!important;z-index:15;
    display:grid!important;grid-template-columns:minmax(260px,34vw) 1fr;gap:0;padding:0!important;border:0!important;
    background:radial-gradient(ellipse 70% 90% at 70% 50%,rgb(30 22 16/.6),rgb(5 4 3/.97) 72%)!important}
  #classPanel .v8cl{display:flex;flex-direction:column;justify-content:center;padding:6vh 0 6vh 6vw;gap:4px}
  #classPanel .v8cl h3{font:400 clamp(18px,2vw,26px) var(--cm-f-disp)!important;letter-spacing:.24em;text-transform:uppercase;color:var(--cm-title);margin:0 0 4px!important;text-align:left!important}
  #classPanel .v8cl .sb{font:italic 14px var(--cm-f-serif);color:var(--cm-gold);margin:0 0 22px}
  #classPanel .v8c{all:unset;cursor:pointer;display:block;padding:12px 16px 12px 18px;border-left:2px solid transparent;font:400 17px var(--cm-f-disp);letter-spacing:.22em;text-transform:uppercase;color:var(--cm-meta);transition:color .15s,border-color .15s,background .15s}
  #classPanel .v8c small{display:block;font:italic 13px var(--cm-f-serif);letter-spacing:0;text-transform:none;opacity:.7;margin-top:3px}
  #classPanel .v8c.sel{color:var(--cm-bone);border-left-color:var(--cm-flame);background:linear-gradient(90deg,rgb(151 48 41/.22),transparent 80%)}
  #classPanel .v8c:focus-visible{outline:none;color:var(--cm-bone)}
  #classPanel .v8cv{all:unset;cursor:pointer;margin-top:20px;padding:8px 18px;font:400 12px var(--cm-f-disp);letter-spacing:.24em;text-transform:uppercase;color:var(--cm-meta);opacity:.8}
  #classPanel .v8cv:focus-visible,#classPanel .v8cv:hover{color:var(--cm-bone);opacity:1}
  #classPanel .v8cf{align-self:center;justify-self:center;width:min(620px,52vw);padding:34px 40px;border:1px solid var(--cm-iron);border-top:1px solid var(--cm-line-hi);
    background:linear-gradient(180deg,rgb(18 14 13/.92),rgb(10 8 7/.95));box-shadow:var(--cm-sh-panel);color:var(--cm-text)}
  #classPanel .v8cf h4{font:400 clamp(26px,3vw,40px) var(--cm-f-disp);letter-spacing:.2em;text-transform:uppercase;color:var(--cm-title);margin:0}
  #classPanel .v8cf .ds{font:italic 17px/1.5 var(--cm-f-serif);color:var(--cm-text);margin:10px 0 22px}
  #classPanel .v8cf .lb{font:400 11px var(--cm-f-disp);letter-spacing:.24em;text-transform:uppercase;color:var(--cm-meta);margin:18px 0 8px;border-top:1px solid var(--cm-line);padding-top:12px}
  #classPanel .v8sp{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;gap:4px}
  #classPanel .v8sp b{display:block;font:400 13px var(--cm-f-disp);color:var(--cm-ember)}#classPanel .v8sp span{font-size:20px;color:var(--cm-bone)}
  #classPanel .v8sp i{display:block;font:normal 11px var(--cm-f-ui);color:var(--cm-flame);min-height:13px}
  #classPanel .v8sp div.up span{color:#e9c98d}
  #classPanel ul{margin:0;padding:0 0 0 18px;font:15px/1.6 var(--cm-f-serif);color:var(--cm-text)}
  #classPanel .v8ok{margin-top:26px;width:100%}`;
  document.head.appendChild(css);

  /* ---- "Quem acordou?" ---- */
  const cr=$('creator'),box=$('creatorBox');
  const rt=document.createElement('div');rt.className='v8crt';rt.innerHTML='<canvas></canvas><div class="nm"></div><div class="dica">arraste para girar</div>';cr.insertBefore(rt,box);
  const cv=rt.querySelector('canvas'),nm=rt.querySelector('.nm');
  {const bb=document.createElement('div');bb.className='v8crb';bb.append($('crBack'),$('crConfirm'));box.appendChild(bb);$('crConfirm').textContent='Confirmar';}
  const poeNome=()=>{nm.textContent=player.appearance.name||'sem nome';};
  const _rc=renderCreator;
  renderCreator=function(){const f=document.activeElement,fk=f&&f.dataset&&f.dataset.cr?[f.dataset.cr,f.dataset.val]:f&&f.id;_rc();
    box.querySelectorAll('.crRow').forEach(r=>{const b=r.querySelector('[data-cr]');if(b&&b.dataset.cr==='hair')r.classList.add('hair');if(b&&b.dataset.cr==='beard'){const f=player.appearance.sex==='feminino';r.style.opacity=f?.35:'';r.querySelectorAll('button').forEach(q=>q.disabled=f);}});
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
    '<button class="v8cv" id="classBack">Voltar</button></div><div class="v8cf"></div>';
  const ficha=cp.querySelector('.v8cf');
  const mostra=id=>{sel=id;const c=CLASSES[id];cp.querySelectorAll('.v8c').forEach(b=>b.classList.toggle('sel',b.dataset.cls===id));
    ficha.innerHTML='<h4>'+c.name+'</h4><div class="ds">'+c.desc+'</div><div class="lb">Corpo e classe</div><div class="v8sp">'+
      SPECIAL_DEFS.map(([k,n])=>{const b=c.bonus[k]||0,v=Math.min(10,player.special[k]+b);return'<div class="'+(b?'up':'')+'" title="'+n+'"><b>'+k+'</b><span>'+v+'</span><i>'+(b?'+'+b:'')+'</i></div>';}).join('')+
      '</div><div class="lb">Leva consigo</div><ul>'+LEVA[id].map(t=>'<li>'+t+'</li>').join('')+'</ul><button class="menuBtn v8ok">Acordar como '+c.name.toLowerCase()+'</button>';
    ficha.querySelector('.v8ok').onclick=()=>confirma(id);};
  const confirma=id=>{applyClass(id);cp.classList.remove('open');nav.style.display='';document.body.classList.remove('v8cria');startBtn.click();};
  cp.querySelectorAll('.v8c').forEach(b=>{b.onclick=()=>{if(sel===b.dataset.cls&&b.classList.contains('sel')&&b.dataset.ok)confirma(sel);else{mostra(b.dataset.cls);b.dataset.ok=1;}};b.onfocus=()=>mostra(b.dataset.cls);b.onpointerenter=()=>{};});
  $('classBack').onclick=()=>{cp.classList.remove('open');nav.style.display='';document.body.classList.remove('v8cria');};
  new MutationObserver(()=>{if(cp.classList.contains('open')){document.body.classList.add('v8cria');mostra(sel);setTimeout(()=>{const b=cp.querySelector('.v8c[data-cls="'+sel+'"]');b&&b.focus();},40);}}).observe(cp,{attributes:true,attributeFilter:['class']});

  /* ---- teclado nas duas telas: antes do atalho do título, que só vê #title ---- */
  addEventListener('keydown',e=>{if(started)return;const naCria=cr.classList.contains('open'),naClasse=cp.classList.contains('open');if(!naCria&&!naClasse)return;
    const a=document.activeElement,k=e.code;
    if(k==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(naCria)$('crBack').click();else $('classBack').click();return;}
    if(k==='Enter'&&naClasse&&a&&a.classList.contains('v8c')){e.preventDefault();e.stopImmediatePropagation();confirma(a.dataset.cls);return;}
    if(!/^Arrow/.test(k))return;
    if(a&&a.id==='crName'&&(k==='ArrowLeft'||k==='ArrowRight'))return;/* dentro do nome, as setas andam no texto */
    e.preventDefault();e.stopImmediatePropagation();
    if(naClasse){const L=[...cp.querySelectorAll('.v8c,#classBack,.v8ok')];let i=L.indexOf(a);if(k==='ArrowRight'){ficha.querySelector('.v8ok').focus();return;}if(k==='ArrowLeft'){cp.querySelector('.v8c[data-cls="'+sel+'"]').focus();return;}
      i=i<0?0:(i+(k==='ArrowDown'?1:-1)+L.length)%L.length;L[i].focus();return;}
    /* linhas: nome, cada .crRow com opções, e a fila de botões */
    const linhas=[[$('crName')],...[...box.querySelectorAll('.crRow')].map(r=>[...r.querySelectorAll('[data-cr]:not(:disabled)')]).filter(l=>l.length),[$('crBack'),$('crConfirm')]];
    let li=linhas.findIndex(l=>l.includes(a));if(li<0){$('crName').focus();return;}
    if(k==='ArrowUp'||k==='ArrowDown'){const n=(li+(k==='ArrowDown'?1:-1)+linhas.length)%linhas.length,L=linhas[n];const t=L.find(b=>b.classList.contains('sel'))||L[n===linhas.length-1?1:0];t.focus();t.scrollIntoView({block:'nearest'});return;}
    const L=linhas[li],i=L.indexOf(a),j=(i+(k==='ArrowRight'?1:-1)+L.length)%L.length;L[j].focus();if(L[j].dataset.cr)L[j].click();},true);
  /* Enter no nome pula para a primeira escolha */
  $('creator').addEventListener('keydown',e=>{if(e.code==='Enter'&&e.target.id==='crName'){e.preventDefault();const b=box.querySelector('.crRow [data-cr].sel');b&&b.focus();}});
}
