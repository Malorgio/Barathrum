/* ---------- CONSOLE DE TESTES ----------
   Abre e fecha com a crase (` — a tecla à esquerda do 1), como o do Skyrim. Fica antes de
   70-comandos para ouvir a tecla primeiro; enquanto está aberto, o jogo não recebe teclas.
   ↑↓ percorrem o histórico, Tab completa o comando, Esc fecha.
   Aqui ficam a janela e os comandos de base; os do jogo inteiro estão em 89zza-console.js */
{
  const cru=V8.teclasCru={};/* teclas como estão, antes de qualquer mapa: o voo lê daqui */
  const css=document.createElement('style');css.textContent=`
  #v8con{position:fixed;left:0;right:0;top:0;height:42vh;z-index:60;display:none;flex-direction:column;background:rgb(8 7 6/.93);border-bottom:1px solid #6f5c3e;box-shadow:0 10px 40px rgb(0 0 0/.7);font:13px/1.45 Menlo,Consolas,monospace;color:#d9d2c1}
  #v8con.open{display:flex}
  #v8con .log{flex:1;overflow:auto;padding:10px 14px 4px;white-space:pre-wrap}
  #v8con .log .c{color:#e8c98a}#v8con .log .e{color:#d9766b}#v8con .log .m{color:#8d8572}
  #v8con .in{display:flex;align-items:center;gap:8px;padding:6px 14px 10px;border-top:1px solid #3a3226}
  #v8con .in b{color:#e8c98a;font-weight:400}
  #v8con input{flex:1;background:transparent;border:0;outline:0;color:#f3ecdc;font:inherit;caret-color:#e8c98a}
  #v8conInd{position:fixed;left:12px;top:10px;z-index:59;font:11px Menlo,monospace;color:#e8c98a;text-shadow:0 1px 2px #000;pointer-events:none;letter-spacing:.06em}`;
  document.head.appendChild(css);
  const el=document.createElement('div');el.id='v8con';el.innerHTML='<div class="log"></div><div class="in"><b>&gt;</b><input spellcheck="false" autocomplete="off" aria-label="Comando"></div>';document.body.appendChild(el);
  const ind=document.createElement('div');ind.id='v8conInd';document.body.appendChild(ind);
  const log=el.querySelector('.log'),inp=el.querySelector('input');
  const diz=(t,c='')=>{const d=document.createElement('div');if(c)d.className=c;d.textContent=t;log.appendChild(d);log.scrollTop=log.scrollHeight;};
  const S=V8.trapaca={god:false,fly:false,alt:0};
  const marca=()=>{ind.textContent=[S.god&&'GOD',S.fly&&'FLY',S.leve&&'LEVE'].filter(Boolean).join(' · ');};

  /* ---- itens ---- */
  const CONT={coins:['moedas','cobres','moeda','cobre','dinheiro'],food:['pao','pão','comida'],water:['agua','água','cantil'],bandage:['curativo','curativos','bandagem'],herb:['erva','ervas'],
    arrows:['flecha','flechas'],bolts:['virote','virotes'],stones:['pedra','pedras'],torch:['tocha']};
  const sem=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const achaItem=q=>{const s=sem(q);
    for(const id in WEAPONS)if(sem(id)===s||sem(WEAPONS[id].name||'')===s)return['arma',id];
    for(const id in ARMORS)if(sem(id)===s||sem(ARMORS[id].name||'')===s)return['armadura',id];
    for(const k in CONT)if(k===s||CONT[k].map(sem).includes(s))return['conta',k];
    if(typeof GOODS!=='undefined')for(const id in GOODS)if(sem(id)===s||sem(GOODS[id].name)===s)return['bem',id];
    if(player.kit)for(const id in player.kit)if(sem(id)===s)return['kit',id];
    for(const id in WEAPONS)if(sem(WEAPONS[id].name||'').includes(s)||sem(id).includes(s))return['arma',id];
    for(const id in ARMORS)if(sem(ARMORS[id].name||'').includes(s)||sem(id).includes(s))return['armadura',id];
    return null;};
  const lista=()=>{diz('Armas: '+Object.keys(WEAPONS).join(', '),'m');diz('Armaduras: '+Object.keys(ARMORS).join(', '),'m');diz('Contáveis: '+Object.keys(CONT).map(k=>k+' ('+CONT[k][0]+')').join(', '),'m');
    if(typeof GOODS!=='undefined')diz('Bens: '+Object.keys(GOODS).join(', '),'m');if(player.kit)diz('Preparos: '+Object.keys(player.kit).join(', '),'m');};

  /* ---- lugares ---- */
  const lugares=()=>{const L=[];const add=(id,n,x,z)=>{if(isFinite(x)&&isFinite(z))L.push({id:sem(id||n),n,x,z});};
    {const c=V8.chegadaAldermere;for(const id of['aldermere','vila']){add(id,c?c.n:'a praça de Aldermere',c?c.x:0,c?c.z:7);if(c)L[L.length-1].yaw=c.yaw;}}for(const[id,n,b,s]of[['praia','a praia do sul',187,30],['costa-norte','a costa do norte, ao pé da cordilheira',2,14],['costa-leste','a costa do leste',93,14],['costa-oeste','a costa do oeste',269,14],['mar-sul','o mar, 300 m ao sul',187,-300],['mar-fim','onde o mar acaba',187,-900]]){const q=V8.ilha.ponto(b,s);add(id,n,q[0],q[1]);}for(const[id,R]of[['ferrugal',V8.noroeste],['aurelia',V8.nordeste],['derradeira',V8.oeste],['ukhumar',V8.sudeste]])add('chegada-'+id,'a chegada de '+id,R.PX[R.N-150],R.PZ[R.N-150]);
    for(const p of(typeof PLACES!=='undefined'?PLACES:[]))add(p.id,p.name,p.x,p.z);
    for(const p of(typeof PORTOES!=='undefined'?PORTOES:[]))add('portao-'+p.id,'portão '+p.id,p.x+Math.sin(p.ry)*4,p.z+Math.cos(p.ry)*4);
    for(const b of(typeof BONFIRES!=='undefined'?BONFIRES:[]))add('fogueira-'+sem(b.name).replace(/\s+/g,'-'),b.name,b.x+1.5,b.z+1.5);return L;};

  /* ---- comandos ---- */
  const C={
    help:{d:'lista os comandos',f:()=>{for(const k in C)diz(k.padEnd(10)+C[k].d+(C[k].u?'   uso: '+C[k].u:''),'m');}},
    additem:{d:'dá um item; sem nome, lista os ids',u:'additem <id ou nome> [quantidade]',f:a=>{if(!a.length){lista();return;}let n=1;if(a.length>1&&/^\d+$/.test(a[a.length-1]))n=+a.pop();const q=a.join(' '),r=achaItem(q);if(!r){diz('Não conheço "'+q+'". additem sozinho lista os ids.','e');return;}
      const[t,id]=r;if(t==='arma'){gainWeapon(id);diz('Arma: '+(WEAPONS[id].name||id));}else if(t==='armadura'){gainArmor(id);diz('Armadura: '+(ARMORS[id].name||id));}
      else if(t==='conta'){player[id]=(player[id]||0)+n*(id==='torch'?60:1);diz('+'+n+' '+id);}else if(t==='bem'){player.goods[id]=(player.goods[id]||0)+n;diz('+'+n+' '+GOODS[id].name);}else{player.kit[id]=(player.kit[id]||0)+n;diz('+'+n+' '+id);}
      }},
    teleport:{d:'leva a um lugar ou a x z',u:'teleport <lugar> | teleport <x> <z>',f:a=>{if(!a.length){diz('Uso: teleport <lugar> ou teleport <x> <z>. "lugares" lista os nomes.','e');return;}
      let x,z,n,yw=camYaw;if(a.length>=2&&a.every(v=>isFinite(+v))){x=+a[0];z=+a[1];n=x+' '+z;}else{const q=sem(a.join(' ')),L=lugares(),p=L.find(l=>l.id===q)||L.find(l=>l.id.includes(q)||sem(l.n).includes(q));if(!p){diz('Nenhum lugar com "'+a.join(' ')+'".','e');return;}x=p.x;z=p.z;n=p.n;if(p.yaw!=null)yw=p.yaw;}
      {const s=V8.ilha.costa(x,z);if(s<-990){const v=V8.ilha.paraTerra(x,z),k=-990-s;x+=v[0]*k;z+=v[1]*k;}}/* a ilha inteira e o mar até 1 km */fecha();teleport('vila',x,z,yw,true);diz('→ '+n);}},
    god:{d:'liga ou desliga a imortalidade',f:a=>{S.god=a[0]==='0'||a[0]==='off'?false:a[0]==='1'||a[0]==='on'?true:!S.god;diz('god '+(S.god?'ligado':'desligado'));marca();}},
    fly:{d:'voo livre: WASD, Espaço sobe, C desce, Shift acelera',f:a=>{S.fly=a[0]==='0'||a[0]==='off'?false:a[0]==='1'||a[0]==='on'?true:!S.fly;if(!S.fly){S.alt=0;V8.pulo=0;}else S.alt=Math.max(S.alt,V8.pulo||0);diz('fly '+(S.fly?'ligado':'desligado'));marca();}},
    hora:{d:'muda a hora do dia',u:'hora <0-24>',f:a=>{const h=+a[0];if(!isFinite(h)){diz('Uso: hora 14','e');return;}setDayHour(((h%24)+24)%24);diz('hora '+h);}},
    pos:{d:'mostra onde você está',f:()=>diz('x '+player.pos.x.toFixed(1)+'  z '+player.pos.z.toFixed(1)+'  zona '+player.zone)},
    lugares:{d:'lista os lugares para teleport',f:()=>diz(lugares().map(l=>l.id).join(', '),'m')},
    clear:{d:'limpa o console',f:()=>{log.innerHTML='';}}};
  C.tp=Object.assign({},C.teleport,{d:'atalho de teleport'});
  const roda=t=>{t=t.trim();if(!t)return;diz('> '+t,'c');const[cmd,...a]=t.split(/\s+/),c=C[cmd.toLowerCase()];if(!c){diz('Comando desconhecido: '+cmd+'. Digite help.','e');return;}try{c.f(a);}catch(e){diz('Erro: '+e.message,'e');}};

  /* ---- abrir, fechar, histórico ---- */
  const H=[];let hi=0;
  const aberto=()=>el.classList.contains('open');
  const abre=()=>{if(!started)return;el.classList.add('open');if(document.pointerLockElement)document.exitPointerLock();for(const k in keys)keys[k]=false;hi=H.length;setTimeout(()=>inp.focus(),0);if(!log.childElementCount)diz('Console de testes. help lista os comandos. Crase ou Esc fecha.','m');};
  const fecha=()=>{el.classList.remove('open');inp.blur();};
  V8.console={abre,fecha,roda,diz,sem,C,S,lugares,marca:()=>marca()};/* os comandos do jogo inteiro entram em 89zza */
  /* esta escuta nasce antes da de 70-comandos: pega a crase e as teclas do console primeiro */
  addEventListener('keydown',e=>{cru[e.code]=true;
    if(e.code==='Backquote'||e.code==='IntlBackslash'){if(!started)return;e.preventDefault();e.stopImmediatePropagation();aberto()?fecha():abre();return;}
    if(!aberto())return;e.stopImmediatePropagation();
    if(e.code==='Escape'){e.preventDefault();fecha();return;}
    if(e.code==='Enter'){e.preventDefault();const t=inp.value;inp.value='';if(t.trim()){H.push(t);hi=H.length;}roda(t);return;}
    if(e.code==='ArrowUp'||e.code==='ArrowDown'){e.preventDefault();if(!H.length)return;hi=Math.max(0,Math.min(H.length,hi+(e.code==='ArrowUp'?-1:1)));inp.value=H[hi]||'';return;}
    if(e.code==='Tab'){e.preventDefault();const v=inp.value.trimStart(),[m,f]=V8.console.completa?V8.console.completa(v):[[],x=>x];if(m.length===1)inp.value=f(m[0]);else if(m.length){let c=m[0];for(const x of m)while(!sem(x).startsWith(sem(c)))c=c.slice(0,-1);if(f(c).trim().length>v.length)inp.value=f(c).trimEnd();diz(m.slice(0,40).join('  ·  ')+(m.length>40?'  …':''),'m');}}},true);
  addEventListener('keyup',e=>{cru[e.code]=false;if(aberto())e.stopImmediatePropagation();},true);
  addEventListener('blur',()=>{for(const k in cru)cru[k]=false;});
  el.addEventListener('pointerdown',e=>e.stopPropagation());

  /* ---- god e fly: ligados depois que o jogo inteiro carregou ---- */
  setTimeout(()=>{
    const _dp=damagePlayer;damagePlayer=function(...a){if(S.god)return;return _dp(...a);};
    const _co=collide;collide=function(pos,...r){if(S.fly&&pos===player.pos)return;return _co(pos,...r);};
    const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);
      if(S.god){player.hp=player.maxHp;player.st=player.maxSt;player.bleed=0;player.pain=0;player.hunger=Math.max(player.hunger,90);player.thirst=Math.max(player.thirst,90);player.cold=Math.min(player.cold,10);player.fatigue=Math.min(player.fatigue,10);if(player.diseases)player.diseases.length=0;}
      if(S.fly&&!aberto()){const sp=(cru.ShiftLeft||cru.ShiftRight?28:11)*dt,f=(cru.KeyW?1:0)-(cru.KeyS?1:0),l=(cru.KeyD?1:0)-(cru.KeyA?1:0),sy=Math.sin(camYaw),cy=Math.cos(camYaw);
        player.pos.x+=(sy*f-cy*l)*sp*.6;player.pos.z+=(cy*f+sy*l)*sp*.6;/* o andar normal soma o resto */
        S.alt=Math.max(0,Math.min(160,S.alt+((cru.Space?1:0)-(cru.KeyC||cru.ControlLeft?1:0))*sp));V8.pulo=S.alt;player.vel.y=0;player.swimming=false;}};
    marca();},0);
}
