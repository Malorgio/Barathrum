/* ---------- FICHA (C): TREZE CASAS NO LUGAR DO BONECO 3D (pedido de Felipe, 31/12/2026) ----------
   No meio da ficha, onde ficava o boneco, as casas do que se veste, no espírito de Diablo: cabeça entre pescoço
   e capa, anéis nas pontas; mãos e armadura altas no meio, com o cinto embaixo; luvas, pernas, costas e botas na
   linha de baixo. Casa vazia mostra o nome apagado. Clique (ou Enter) numa casa abre o que serve ali; escolher
   veste, e "Tirar" devolve à mochila. A mão esquerda segue as regras do inventário (V8.esquerdaOpcoes). A casa das pernas
   só mostra a calça que entrou sozinha por baixo: ali não se escolhe.
   As regras de quantas peças cabem moram em 89zt2-treze-casas. */
fichaCasas:{
  const box=document.getElementById('specialBox');if(!box||!V8.PECAS)break fichaCasas;
  const PE=V8.PECAS,$=k=>V8.iconeDe&&V8.iconeDe(k),esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const css=document.createElement('style');css.textContent=`
  .fc .pj{display:none!important}
  .fc .bd{left:480px;top:150px;width:480px;height:400px}
  .fc .bd .q{all:unset;position:absolute;box-sizing:border-box;overflow:hidden;cursor:pointer;background:rgba(7,7,6,.5);box-shadow:inset 0 0 0 1px rgba(205,191,159,.14);transition:box-shadow .12s}
  .fc .bd .q.ch{box-shadow:inset 0 0 0 1px rgba(201,163,106,.72);background:radial-gradient(ellipse at 50% 40%,rgba(60,48,34,.55),rgba(7,7,6,.6) 70%)}
  .fc .bd .q:hover,.fc .bd .q:focus-visible,.fc .bd .q.ab{box-shadow:inset 0 0 0 1px #f4ecd9,0 0 0 1px rgba(0,0,0,.6);outline:none}
  .fc .bd .q img{position:absolute;inset:8%;width:84%;height:84%;object-fit:contain;filter:brightness(1.25) drop-shadow(0 2px 3px #000);pointer-events:none}
  .fc .bd .q.g img{inset:6%;width:88%;height:88%}
  .fc .bd .q.cob img{opacity:.35;filter:grayscale(.6) brightness(1)}
  .fc .bd .q small{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;font:400 11.5px/1.15 Alegreya,serif!important;color:rgba(169,157,132,.55)!important;white-space:nowrap;pointer-events:none}
  .fc .bd .q.ch small{display:none}
  .fc .bd .ls{position:absolute;z-index:5;width:240px;max-height:300px;overflow-y:auto;scrollbar-width:none;padding:6px 0;background:#0e0b09!important;opacity:1!important;box-shadow:inset 0 0 0 1px rgba(205,191,159,.22),0 10px 24px rgba(0,0,0,.7)}
  .fc .bd .ls button{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;padding:5px 12px;cursor:pointer;font:400 16px/20px Alegreya,serif;color:#e4d9c0}
  .fc .bd .ls button img{width:30px;height:30px;object-fit:contain;filter:brightness(1.25) drop-shadow(0 1px 2px #000)}
  .fc .bd .ls button.on{color:#f3cf82}
  .fc .bd .ls button:hover,.fc .bd .ls button:focus-visible{background:rgba(222,198,150,.12);outline:none}
  .fc .bd .ls button.ti{color:#b5a98e;font-style:italic}
  .fc .bd .ls p{margin:0;padding:6px 12px;font:400 14px/19px Alegreya,serif;color:#a99d84}`;
  document.head.appendChild(css);

  const eq=()=>V8.eq||{},pk=(...es)=>{for(const e of es)if(eq()[e])return['p',eq()[e],e];return null;};
  const cob=s=>((V8.COB||{})[player.armor]||'').split(' ').includes(s);
  /* casa: [nome, x, y, l, a, o que tem agora, grande] */
  const CASAS=()=>{const p=player,sh=p.shieldType||'nenhum',arm=p.armor&&ARMORS[p.armor]&&(p.armor!=='trapos'||$('a:trapos'))?['a',p.armor]:null;
    return{
      a1:['Anel',62,18,48,48,pk('anel1')],pescoco:['Periapto',130,14,56,56,pk('periapto')],cabeca:['Cabeça',198,0,84,84,pk('cabeca','diadema')],
      capa:['Capa',294,14,56,56,pk('costas')],a2:['Anel',370,18,48,48,pk('anel2')],
      maoD:['Mão direita',62,100,104,200,['w',V8.armaD||p.weapon],1],armadura:['Armadura',180,100,120,148,arm,1],cinto:['Cinto',180,256,120,44,pk('cintura')],
      maoE:['Mão esquerda',314,100,104,200,V8.maoE?['w',V8.maoE]:sh==='nenhum'?null:[V8.escudos?'k':'s',V8.escudos?'esc_'+sh:sh],1],
      maos:['Luvas',62,316,76,76,pk('maos')],pernas:['Pernas',152,316,80,76,pk('pernas','joelhos')],
      costas:['Costas',248,316,80,76,eq().reserva?['w',eq().reserva]:null],botas:['Botas',342,316,76,76,pk('pes')]};};
  /* o que serve em cada casa: peças da mochila pelos encaixes de hoje, armaduras e armas que você tem */
  const SERVE={a1:['anel'],a2:['anel'],pescoco:['periapto'],cabeca:['cabeca','diadema'],capa:['costas'],cinto:['cintura'],maos:['maos'],botas:['pes']};
  const opcoes=id=>{const o=[];const tem=CASAS()[id][5];
    if(SERVE[id])for(const k of new Set(V8.posse||[]))if(PE[k]&&SERVE[id].includes(PE[k][1]))o.push({k:'p:'+k,n:PE[k][0],on:tem&&tem[1]===k,faz:()=>{if(id==='a1'||id==='a2')V8.anelAlvo=id==='a1'?'anel1':'anel2';V8.vestePeca(k);}});
    if(id==='armadura')for(const a of ownedArmors)if(a!=='trapos'&&ARMORS[a])o.unshift({k:'a:'+a,n:ARMORS[a].name,on:player.armor===a,faz:()=>equipArmor(a)});
    if(id==='maoD')for(const w of ownedWeapons)if(WEAPONS[w])o.push({k:'w:'+w,n:WEAPONS[w].name,on:(V8.armaD||player.weapon)===w,faz:()=>equipWeapon(w)});
    if(id==='maoE'&&V8.esquerdaOpcoes){const r=V8.esquerdaOpcoes();for(const x of r.L)o.push({k:x.k,n:x.n,on:r.atual===x.k,faz:()=>V8.esquerdaPoe(x.k)});}
    if(id==='costas')for(const w of ownedWeapons)if(WEAPONS[w]&&w!==(V8.armaD||player.weapon))o.push({k:'w:'+w,n:WEAPONS[w].name,on:eq().reserva===w,faz:()=>{V8.eq.reserva=w;}});
    return o;};
  const tira=(id,tem)=>{if(!tem)return null;
    if(id==='armadura')return tem[0]==='a'?()=>equipArmor('trapos'):null;
    if(id==='pernas')return null;
    if(id==='costas')return()=>{delete V8.eq.reserva;};
    if(id==='maoE')return V8.esquerdaPoe?()=>V8.esquerdaPoe(null):null;
    if(tem[0]==='p')return()=>V8.vestePeca(tem[1]);return null;};

  let aberta=null;
  const monta=fc=>{const C=CASAS();let bd=fc.querySelector('.bd');if(!bd){bd=document.createElement('div');bd.className='bd';fc.appendChild(bd);}
    bd.innerHTML=Object.entries(C).map(([id,[n,x,y,w,h,tem,g]])=>{const src=tem&&$(tem[0]+':'+tem[1]);const coberta=tem&&tem[0]==='p'&&cob(tem[2]);
      return'<button class="q'+(src?' ch':'')+(g?' g':'')+(coberta?' cob':'')+(aberta===id?' ab':'')+'" data-casa="'+id+'" aria-label="'+n+'" title="'+esc(n+(tem?' · '+(tem[0]==='p'?PE[tem[1]][0]:tem[0]==='a'?ARMORS[tem[1]].name:tem[0]==='w'?WEAPONS[tem[1]].name:'')+(coberta?' (coberta pela armadura)':''):''))+'" style="left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px">'+(src?'<img src="'+src+'" alt="">':'')+'<small>'+n+'</small></button>';}).join('');
    if(aberta)lista(bd,aberta);};
  const lista=(bd,id)=>{const C=CASAS()[id];if(!C)return;const o=opcoes(id),t=tira(id,C[5]),ls=document.createElement('div');ls.className='ls';
    const [,x,y,w,h]=C;/* casa alta: a lista abre ao lado, para não cobrir a fileira de cima; as outras, embaixo ou em cima */
    if(h>=150){ls.style.top=y+'px';ls.style.left=(x>240?x+w+8:x-8-240)+'px';}
    else{ls.style.left=Math.min(x,480-240)+'px';ls.style.top=(y+h+6)+'px';if(y+h+6+200>400){ls.style.top='';ls.style.bottom=(400-y+6)+'px';}}
    if(id==='maoE'&&V8.esquerdaOpcoes&&V8.esquerdaOpcoes().duas)ls.innerHTML='<p>'+esc(V8.esquerdaOpcoes().duas)+' ocupa as duas mãos.</p>';
    else if(id==='pernas')ls.innerHTML='<p>Calça e joelheira entram sozinhas, por baixo: a melhor que você tem na mochila.</p>';
    else if(!o.length&&!t)ls.innerHTML='<p>Nada na mochila que sirva aqui.</p>';
    for(const op of o){const b=document.createElement('button');b.className=op.on?'on':'';b.innerHTML=($(op.k)?'<img src="'+$(op.k)+'" alt="">':'')+esc(op.n);b.onclick=e=>{e.stopPropagation();op.faz();fecha();};ls.appendChild(b);}
    if(t){const b=document.createElement('button');b.className='ti';b.textContent='Tirar';b.onclick=e=>{e.stopPropagation();t();fecha();};ls.appendChild(b);}
    bd.appendChild(ls);const f=ls.querySelector('button');if(f)f.focus({preventScroll:true});};
  const fecha=()=>{aberta=null;const fc=box.querySelector('.fc');if(fc)monta(fc);try{renderEquip();}catch(e){}};
  box.addEventListener('click',e=>{const q=e.target.closest&&e.target.closest('.fc .bd .q');if(q){e.stopPropagation();aberta=aberta===q.dataset.casa?null:q.dataset.casa;monta(box.querySelector('.fc'));return;}
    if(aberta&&!(e.target.closest&&e.target.closest('.fc .bd .ls'))){aberta=null;monta(box.querySelector('.fc'));}},true);
  /* Esc fecha a lista antes de fechar a ficha */
  addEventListener('keydown',e=>{if(e.code==='Escape'&&aberta&&box.querySelector('.fc .bd .ls')){e.preventDefault();e.stopImmediatePropagation();aberta=null;monta(box.querySelector('.fc'));}},true);
  /* a ficha se redesenha inteira; a cada vez, as casas voltam com o que está vestido agora */
  let ult='';new MutationObserver(()=>{const fc=box.querySelector('.fc');if(!fc)return;const v=JSON.stringify([V8.eq,player.armor,player.weapon,V8.armaD,V8.maoE,player.shieldType]);
    if(!fc.querySelector('.bd')||v!==ult){ult=v;monta(fc);}}).observe(box,{childList:true});
  setInterval(()=>{const fc=box.querySelector('.fc');if(!fc||!fc.offsetParent)return;const v=JSON.stringify([V8.eq,player.armor,player.weapon,V8.armaD,V8.maoE,player.shieldType]);if(v!==ult){ult=v;monta(fc);}},400);
}
