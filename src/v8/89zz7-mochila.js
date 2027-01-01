/* ---------- O INVENTÁRIO E A SEGUNDA ARMA (Felipe, 26/12; desenho novo aprovado em 01/01/2027) ----------
   Grade de 6 por 6 à esquerda, cinto embaixo com montaria e Lume fixos, ficha grande à direita. As medidas estão em 89zzzy2-telas.js.
   A fita dourada na borda da casa diz onde está: direita e esquerda são as mãos, embaixo é o cinto, em cima é o que se veste.
   Um clique leva à mão direita, dois à esquerda; clicar no que está em uso guarda.
   A arma da esquerda não apara: o botão de defesa vira o golpe dela. Só arma de uma mão. */
mochila:{
  const E=V8.escudos,PE=V8.PECAS,IT=V8.ITENS;if(!E||!PE||!IT||!V8.podeCinto||!P.J){console.warn('mochila nova sem base');break mochila;}
  const TO='w:tochaArma',longe=id=>(WEAPONS[id]||{}).type==='ranged',duas=id=>V8.duasMaos(id),escOf=k=>k.startsWith('k:esc_')?k.slice(6):null,fala=t=>flashPrompt(t);

  /* ================= MÃO ESQUERDA ================= */
  V8.maoE=null;let mem=null/* o que a esquerda largou por causa de arma de duas mãos */,G=null/* golpe da esquerda em curso */;
  const M=new THREE.Group();M.userData.keep=true;M.visible=false;P.J.wristL.add(M);
  const veE=()=>{const id=V8.maoE;if(M.userData.id===id)return;M.userData.id=id;while(M.children.length)M.remove(M.children[0]);if(id&&V8.ARMAS[id])M.add(V8.armaMalha(id,{dele:true}));};
  const poeE=id=>{fimE();V8.maoE=id&&ownedWeapons.has(id)?id:null;if(V8.maoE){if(player.shieldType!=='nenhum')E.guarda();if(V8.eq.reserva===id)delete V8.eq.reserva;}veE();};
  const cedeE=()=>{if(V8.maoE)mem='w:'+V8.maoE;else if(player.shieldType!=='nenhum')mem='k:esc_'+player.shieldType;else return;poeE(null);if(player.shieldType!=='nenhum')E.guarda();};
  const voltaE=()=>{const k=mem;mem=null;if(!k||V8.maoE||player.shieldType!=='nenhum')return;const e=escOf(k);if(e){if(E.tem(e))poeEsc(e);}else if(k.slice(2)!==player.weapon)poeE(k.slice(2));};
  const poeEsc=id=>{fimE();V8.maoE=null;veE();player.shieldType=id;try{localStorage.setItem('barathrum-shield',id);}catch(e){}V8.buildShield(id);P.shield.visible=true;};
  /* ← passa pelos escudos que se tem e pela última arma que andou na esquerda */let ultE=null;
  V8.trocaE=()=>{if(G||player.atkT>0||player.rollT>0||player.dead)return;if(duas(player.weapon)||longe(player.weapon))return fala(WEAPONS[player.weapon].name+' ocupa as duas mãos.');if(V8.maoE)ultE=V8.maoE;
    const L=Object.keys(E.F).filter(k=>k!=='nenhum'&&E.tem(k)).map(k=>'k:esc_'+k);if(ultE&&ownedWeapons.has(ultE)&&ultE!==player.weapon)L.push('w:'+ultE);if(!L.length)return fala('Nada para a mão esquerda.');
    const a=V8.maoE?'w:'+V8.maoE:'k:esc_'+player.shieldType,i=L.indexOf(a);if(i>=0&&L.length<2)return;const k=L[(i+1)%L.length],e=escOf(k);mem=null;if(e)poeEsc(e);else poeE(k.slice(2));};
  /* a ficha (C) escolhe a mão esquerda pelas mesmas regras do inventário: escudos que você tem e armas de uma mão */
  V8.esquerdaOpcoes=()=>{if(duas(player.weapon)||longe(player.weapon))return{duas:WEAPONS[player.weapon].name,L:[]};const L=Object.keys(E.F).filter(k=>k!=='nenhum'&&E.tem(k)).map(k=>({k:'k:esc_'+k,n:E.F[k][0]}));
    for(const w of ownedWeapons)if(w!==player.weapon&&WEAPONS[w]&&!duas(w)&&!longe(w)&&w!=='tochaArma')L.push({k:'w:'+w,n:WEAPONS[w].name});return{L,atual:V8.maoE?'w:'+V8.maoE:player.shieldType&&player.shieldType!=='nenhum'?'k:esc_'+player.shieldType:null};};
  V8.esquerdaPoe=k=>{if(!k){if(V8.maoE)poeE(null);else E.guarda();return;}const e=escOf(k);if(e){if(duas(player.weapon))return fala(WEAPONS[player.weapon].name+' ocupa as duas mãos.');mem=null;poeEsc(e);}else esquerda(k.slice(2));};
  /* o que a esquerda recebe no próximo toque, e se a direita ocupa as duas (a HUD mostra) */
  V8.maoEsq=()=>{const du=duas(player.weapon)||longe(player.weapon);if(du)return{duas:true,outra:mem};const u=V8.maoE||ultE,L=Object.keys(E.F).filter(k=>k!=='nenhum'&&E.tem(k)).map(k=>'k:esc_'+k);if(u&&ownedWeapons.has(u)&&u!==player.weapon)L.push('w:'+u);const a=V8.maoE?'w:'+V8.maoE:'k:esc_'+player.shieldType,i=L.indexOf(a),k=L[(i+1)%L.length];return{outra:k&&k!==a?k:null};};
  const _ew=equipWeapon;equipWeapon=function(id){fimE();const r=_ew.apply(this,arguments);if(player.weapon===V8.maoE)poeE(null);if(duas(player.weapon)||longe(player.weapon)&&V8.maoE)cedeE();else if(mem)voltaE();return r;};
  const _cw=cycleWeapon;cycleWeapon=function(){fimE();return _cw.apply(this,arguments);};
  /* o golpe: a conta do jogo lê a arma pela mão direita, então ela troca só enquanto o golpe dura */
  function fimE(){if(!G)return;const g=G;G=null;V8.armaD=null;if(player.weapon===g.id&&ownedWeapons.has(g.d))player.weapon=g.d;if(P.sword.userData.arma!==player.weapon&&V8.ARMAS[player.weapon])buildWeaponVisual(player.weapon);if(!ownedWeapons.has(V8.maoE))V8.maoE=null;veE();}
  V8.golpeE=()=>{const id=V8.maoE;if(!id||!ownedWeapons.has(id)||longe(player.weapon)||V8.montado&&V8.montado(1))return false;
    if(G||player.atkT>0||player.rollT>0||player.hurtT>.1||V8.esquiva&&V8.esquiva.preso&&V8.esquiva.preso()||V8.fazendo&&V8.fazendo())return true;
    if(V8.arma&&V8.arma.fora){V8.arma.st='mao';V8.arma.sacar(true);return true;}
    const d=player.weapon;player.weapon=id;tryAttack(false);if(player.atkT>0){G={id,d};V8.armaD=d;}else player.weapon=d;return true;};
  {const o=saveGame;saveGame=function(){const g=G;if(g)player.weapon=g.d;try{return o.apply(this,arguments);}finally{if(g)player.weapon=g.id;}};}
  /* o corpo bate do outro lado: a pose do golpe, espelhada da cintura para cima */
  const J=P.J,OS=[P.waist,P.torso,P.neck,P.head,P.armR,P.armL,J.elbowR,J.elbowL,J.wristR,J.wristL].filter(Boolean),PAR=new Map([[P.armR,P.armL],[P.armL,P.armR],[J.elbowR,J.elbowL],[J.elbowL,J.elbowR],[J.wristR,J.wristL],[J.wristL,J.wristR]]),Q0=OS.map(()=>new THREE.Quaternion()),q=new THREE.Quaternion();let w=0,sujo=false;
  const _pa=V8.poseAll;V8.poseAll=function(dt){if(sujo){OS.forEach((o,i)=>o.quaternion.copy(Q0[i]));sujo=false;}_pa(dt);if(!(dt>0))return;
    w=G?Math.min(1,w+dt/.09):Math.max(0,w-dt/.16);
    if(w>0){OS.forEach((o,i)=>Q0[i].copy(o.quaternion));sujo=true;OS.forEach(o=>{q.copy(Q0[OS.indexOf(PAR.get(o)||o)]);q.y=-q.y;q.z=-q.z;o.quaternion.slerp(q,w);});}
    const id=V8.maoE,on=id&&!(typeof creatorOpen!=='undefined'&&creatorOpen)&&!(V8.cena&&V8.cena.maos);M.visible=!!on;
    if(on){const A=V8.arma,g=A&&A.u<.5||V8.nado&&V8.nado.on||V8.montado&&V8.montado(1),pai=g?P.hips:J.wristL;if(M.parent!==pai)pai.add(M);if(g){M.position.set(.235,.09,.03);M.rotation.set(.45,0,.08);}else V8.empunha(M,id,-1);}
    if(w>0||on)P.g.updateMatrixWorld(true);};
  let t=0;{const o=V8.tickWorld;V8.tickWorld=function(dt){o(dt);if(G&&(player.atkT<=0||player.dead||player.rollT>0))fimE();if((t-=dt)>0)return;t=.25;if(G)return;
    if(V8.maoE&&(!ownedWeapons.has(V8.maoE)||V8.maoE===player.weapon||player.shieldType!=='nenhum')){V8.maoE=null;veE();}};}
  {const s=V8.saveExtra;V8.saveExtra=()=>({...s(),maoE:V8.maoE,maoMem:mem});const a=V8.applyExtra;V8.applyExtra=v=>{fimE();V8.maoE=null;mem=null;a(v);if(v&&v.escudos&&v.escudos.mao==='nenhum')E.guarda();
    const ok=k=>typeof k==='string'&&(escOf(k)?!!E.F[escOf(k)]:!!WEAPONS[k.slice(2)]);if(v&&ok(v.maoMem))mem=v.maoMem;if(v&&WEAPONS[v.maoE]&&ownedWeapons.has(v.maoE)&&v.maoE!==player.weapon&&!duas(v.maoE)&&!duas(player.weapon))poeE(v.maoE);else veE();if(duas(player.weapon))cedeE();};}

  /* ================= O QUE UM CLIQUE FAZ ================= */
  const onde=i=>{const[a,b]=i.k.split(':'),L=[];if(a==='w'){if(player.weapon===b||V8.armaD===b)L.push('d');if(V8.maoE===b)L.push('e');}const s=escOf(i.k);if(s&&player.shieldType===s)L.push('e');if(a==='a'&&player.armor===b||a==='p'&&V8.emUso(b))L.push('v');if(V8.cinto.some(c=>c.k===i.k))L.push('c');return L;};
  let ult={k:null,t:0,antes:null},sel=null;
  const direita=b=>{const d=player.weapon;equipWeapon(b);if(player.weapon===b&&d!==b&&ownedWeapons.has(d)&&V8.maoE!==d)V8.eq.reserva=d;};
  const esquerda=(b,antes)=>{if(duas(b)||longe(b))return fala('Pede as duas mãos.');const a=antes||{d:player.weapon,r:V8.eq.reserva};let d=a.d!==b&&ownedWeapons.has(a.d)?a.d:null;if(!d)d=[a.r,...ownedWeapons].find(x=>x&&x!==b&&ownedWeapons.has(x)&&!duas(x)&&!longe(x));if(!d)return fala('É a sua única arma. Ela fica na direita.');
    if(player.weapon!==d)equipWeapon(d);if(a.r&&a.r!==b&&a.r!==d&&ownedWeapons.has(a.r))V8.eq.reserva=a.r;else delete V8.eq.reserva;if(duas(d)||longe(d))return fala(WEAPONS[d].name+' já ocupa as duas mãos.');mem=null;poeE(b);};
  const clica=i=>{const[a,b]=i.k.split(':'),n=performance.now(),dois=ult.k===i.key&&n-ult.t<340,s=escOf(i.k);sel=i.key;
    const antes=dois?ult.antes:{d:player.weapon,r:V8.eq.reserva,e:V8.maoE};ult={k:dois?null:i.key,t:n,antes};
    if(a==='w'){if(dois)esquerda(b,antes);else if(V8.maoE===b)poeE(null);else if(player.weapon===b){/* a direita nunca fica vazia: guardar é voltar à outra */const r=V8.eq.reserva;if(r&&r!==b&&ownedWeapons.has(r)&&r!==V8.maoE)antes.adia=setTimeout(()=>{if(player.weapon===b&&sel===i.key&&aberta()){direita(r);pinta();}},350);}else direita(b);if(dois&&antes.adia)clearTimeout(antes.adia);}
    else if(s){if(dois)return;if(player.shieldType===s)E.guarda();else if(duas(player.weapon))fala(WEAPONS[player.weapon].name+' ocupa as duas mãos.');else{mem=null;poeEsc(s);}}
    else if(a==='a'){if(dois)return;if(player.armor!==b)equipArmor(b);else if(ownedArmors.has('trapos')&&b!=='trapos')equipArmor('trapos');}
    else if(a==='p'){if(dois)return;V8.vestePeca(b);}
    else if(V8.podeCinto(i.k)){if(dois)return;const j=V8.cinto.findIndex(c=>c.k===i.k);if(j>=0)V8.poeCinto(j,null);else{const v=V8.cinto.findIndex(c=>!c.k);if(v>=0)V8.poeCinto(v,i.k);else fala('O cinto está cheio.');}}
    else if(dois){V8.usaItem(i);return;}
    pinta();};
  V8.tiraItem=(o=>function(it,n){const b=it.k.slice(0,2)==='w:'&&it.k.slice(2);if(b&&V8.maoE===b)poeE(null);return o.call(this,it,n);})(V8.tiraItem);

  /* ================= A FICHA ================= uma só, para inventário e loja. Três números grandes, com a diferença para o que está em uso; uma linha prática; a história; um botão */
  const N1=(v,c=1)=>v.toLocaleString('pt-BR',{maximumFractionDigits:c}),maiu=s=>s?s[0].toUpperCase()+s.slice(1):'';
  const num=(l,v,u,b,mais,c=0)=>{let d='&nbsp;',k='';if(b!==undefined&&b!==null&&b!==false){const x=v-b;if(Math.abs(x)>(c>1?.004:c?.04:.45)){k=mais===null?'':x>0===mais?'bom':'mau';d=(x>0?'+':'−')+N1(Math.abs(x),c);}else d='igual';}return'<div><b>'+N1(v,c)+(u?'<small>'+u+'</small>':'')+'</b>'+l+'<i class="'+k+'">'+d+'</i></div>';};
  const GEN={comum:'comum',incomum:'incomum',raro:'raro',epico:'épico',lendario:'lendário',unico:'único'};
  const golpe=w=>w.dur+(w.reload||0);
  const ficha=(i,botao,nota)=>{const[a,b]=i.k.split(':'),NO=V8.catalogo&&V8.catalogo.NOME[i.k],s=escOf(i.k),uso=!i.banca&&onde(i).some(x=>x!=='c'),n=[],fz=[],av=[];let lore=i.d||'',ty='';const faz=NO&&NO[2]||'';
    if(a==='w'){const x=WEAPONS[b],oi=V8.armaD||player.weapon,o=uso||oi===b?null:WEAPONS[oi];lore=x.desc;ty=V8.TIPO_GOLPE(b)+', '+(duas(b)?'duas mãos':'uma mão');n.push(num('Dano',V8.prog.dano(b),'',o&&V8.prog.dano(oi),true),num('Golpe',golpe(x),'s',o&&golpe(o),false,2),num('Peso',weaponKg(b),'kg',o&&weaponKg(oi),false,1));
      if(faz)fz.push(faz);fz.push('Alcança '+N1(x.range,x.range>9?0:1)+' m. Cada golpe gasta '+Math.round(x.stam)+' de fôlego.');if(V8.prog.falta(b)){const r=V8.prog.regra(b);av.push('Pede '+V8.prog.NOME[r.p]+' '+r.n+', você tem '+player.at[r.p]+'. Até lá, fere menos e cansa mais.');}}
    else if(a==='a'){const x=ARMORS[b],oi=player.armor,o=uso||oi===b?null:ARMORS[oi];lore=x.desc;ty='veste o corpo';n.push(num('Proteção',x.prot*100,'%',o&&o.prot*100,true),num('Calor',x.warm*10,'',o&&o.warm*10,true),num('Peso',armorKg(b),'kg',o&&armorKg(oi),false,1));if(faz)fz.push(faz);
      const P=V8.peso;if(P&&oi!==b){const q=P.de(b),g=P.agora();if(q.i!==g.i)(q.i>g.i?av:fz).push('Com ela, sua carga passa de '+g.n+' para '+q.n+'.');}}
    else if(a==='p'){const p=PE[b],en=V8.encaixes.find(e=>e[0]===p[1]),oi=!uso&&V8.eq[p[1]],o=oi&&oi!==b&&PE[oi];lore=p[9];ty=(en?en[1]:'').toLowerCase();if(p[4])n.push(num('Proteção',p[4]*100,'%',o&&o[4]*100,true,1));if(p[8])n.push(num('Carga',p[8],'kg',o&&o[8],true));if(p[5])n.push(num('Calor',p[5]*10,'',o&&o[5]*10,true,1));n.splice(2);n.push(num('Peso',p[2],'kg',o&&o[2],false,1));if(faz)fz.push(faz);}
    else if(s&&E.F[s]){const f=E.F[s],oi=!uso&&s!==player.shieldType&&player.shieldType!=='nenhum'&&E.F[player.shieldType]?player.shieldType:null,g=x=>(1-E.PASSA[E.F[x][2]])*100;lore=f[5];ty='escudo, mão esquerda';n.push(num('Segura',g(s),'%',oi&&g(oi),true),num('Inteiro',(i.banca?1:E.est(s))*100,'%',oi&&E.est(oi)*100,true),num('Peso',f[1],'kg',oi&&E.F[oi][1],false,1));if(faz)fz.push(faz);}
    else{const I=IT[i.k],e=V8.EFEITO[i.k];if(I)lore=I[7]||lore;ty=i.cat==='missão'?'coisa de lugar':i.cat;if(faz)fz.push(faz);if(i.est==='passado')av.push('Já passou do ponto.');if(i.est==='podre')av.push('Está podre.');
      if(e){if(e.f>0)n.push(num('Fome',e.f,'',null,true));if(e.s>0)n.push(num('Sede',e.s,'',null,true));if(e.v>0)n.push(num('Vida',e.v,'',null,true));n.splice(2);if(e.r)av.push('Pode adoecer.');}if(I){if(n.length<2)n.push(num(i.banca?'Na banca':'Você tem',i.n,'',null,true));n.push(num('Peso',V8.quilo(i.k)*(i.banca?1:i.n),'kg',null,false,2));}}
    if(NO&&NO[1])lore=NO[1];if(!i.banca){const d=V8.durDe(i.k);if(d!==null&&d!==undefined&&d<=.75)av.push(({usada:'Está usada',gasta:'Está gasta','por um fio':'Está por um fio',quebrada:'Está quebrada'}[V8.palavraDur(d)]||'Está '+V8.palavraDur(d))+'.');
      const S=V8.statusItens||{};if(a==='a'&&S.armImunda&&S.armImunda[b])av.push('Está imunda. Sabão limpa.');if(a==='w'&&S.armaVeneno&&S.armaVeneno[b])fz.push('Tem veneno na lâmina: 12% por golpe.');if(i.k==='c:food'&&S.comidaInf>0||i.k==='k:carne'&&S.carneInf>0)av.push('Parte pode estar infectada. Cozinhar resolve.');
      if(V8.furto[i.k])av.push('Roubado: na vila, reconhecem.');}
    if(nota)fz.push(nota);const rr=GEN[i.rar]||'';
    const q=i.nome.indexOf(', '),base=i.nome,nm=base+(a==='w'&&!i.banca&&V8.reforco[b]?' +'+V8.reforco[b]:'');
    return'<div class="ar">'+V8.img(i.k,i.est)+'</div><h3'+(nm.length>24?' class="lg"':'')+'>'+nm+'</h3><p class="ty">'+maiu(ty)+(rr&&rr!=='comum'?', '+rr:'')+'</p>'+(n.length?'<hr><div class="tr">'+n.slice(0,3).join('')+'</div>':'')+'<hr>'+(fz.length?'<p class="fz">'+fz.join(' ')+'</p>':'')+(av.length?'<p class="al">'+av.join(' ')+'</p>':'')+(lore?'<p class="lo'+(lore.length>190?' mi':'')+'">'+lore+'</p>':'')+(botao||'');};
  V8.fichaItem=ficha;

  /* ================= ESPAÇO ================= 36 casas, uma por pilha. Espaço pesa tanto quanto peso: sem casa, não entra */
  const CASAS=V8.CASAS;
  /* arma ou armadura que o jogo entrega sem perguntar: sem casa, cai aos pés em vez de sumir */
  const entrega=(g,a,tem,nome)=>function(id){const ja=tem(id),cheio=!ja&&V8.bolsa().length>=CASAS,r=g.apply(this,arguments);if(cheio&&tem(id)&&(a==='w'?player.weapon!==id:player.armor!==id)){V8.larga2({k:a+':'+id,key:a+':'+id,cat:a==='w'?'armas':'vestes',n:1},1);fala('Sem espaço. '+nome(id)+' ficou no chão.');}return r;};
  gainWeapon=entrega(gainWeapon,'w',id=>ownedWeapons.has(id),id=>WEAPONS[id].name);gainArmor=entrega(gainArmor,'a',id=>ownedArmors.has(id),id=>ARMORS[id].name);

  /* ================= PEÇAS DE TELA ================= usadas também pela loja (74-mercado) */
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
  const casaDe=(i,o={})=>{const w=i.banca?[]:onde(i),d=i.banca?null:V8.durDe(i.k);return'<button class="ca'+(o.sel?' s':'')+(o.apaga?' ap':'')+'" data-k="'+esc(i.key)+'" aria-label="'+esc(i.nome)+(w.length?', em uso':'')+(i.n>1?', '+i.n:'')+(o.preco!==undefined?', '+o.preco+' de Lume':'')+'">'+V8.img(i.k,i.est)+w.map(x=>'<i class="'+{d:'xd',e:'xe',c:'xc',v:'xw'}[x]+'"></i>').join('')+(o.preco!==undefined?(i.n>1&&!o.semN?'<em class="q">'+i.n+'</em>':'')+'<em'+(o.caro?' class="mau"':'')+'>'+o.preco+'</em>':i.n>1?'<em>'+i.n+'</em>':d!==null&&d!==undefined&&d<.75?'<u'+(d<.26?' class="x"':'')+'><b style="width:'+Math.round(d*100)+'%"></b></u>':'')+'</button>';};
  const vazias=n=>'<span class="ca v"></span>'.repeat(Math.max(0,n));
  const montaria=()=>{const T=V8.montaria;return T&&T.ok&&T.tipo&&!T.morto?T:null;};
  /* o cinto: quatro casas e as duas reservadas, montaria e Lume, que não se arrastam nem se trocam */
  const cintoDe=(vivo,alvo)=>{const t=vivo?'button':'span',T=montaria();return V8.cinto.slice(0,4).map((c,j)=>{const n=c.k?c.n():0;return'<'+t+' class="ca'+(c.k?n>0?'':' ap':' v')+(alvo&&c.k!==alvo?' alvo':'')+'"'+(vivo?' data-c="'+j+'"':'')+' aria-label="Cinto '+(j+1)+(c.k?', '+esc(typeof c.nome==='function'?c.nome():c.nome):', vazio')+'">'+(c.k?V8.img(c.k)+(n>1?'<em>'+n+'</em>':''):'')+'</'+t+'>';}).join('')+
    '<'+t+' class="ca mt'+(T?'':' v ap')+'"'+(vivo?' data-m="1"':'')+' aria-label="'+(T?'Montaria: chamar':'Sem montaria')+'">'+'<img src="@DADOS@hud/montaria.jpg" alt="" draggable="false">'+'</'+t+'><span class="ca fx" aria-label="Lume, '+Math.floor(player.coins)+'"><img src="@DADOS@hud/saco.png" alt="" draggable="false"><em>'+Math.floor(player.coins).toLocaleString('pt-BR')+'</em></span>';};
  const folhas=(p,t)=>t>1?'<div class="pg"><button data-p="-1" aria-label="Página anterior">‹</button>'+(p+1)+' de '+t+'<button data-p="1" aria-label="Página seguinte">›</button></div>':'';
  V8.telaItens={casaDe,vazias,cintoDe,folhas,esc,CASAS};

  /* ================= A TELA ================= */
  const ORD=['armas','vestes','cura','comida','munição','ofício','mercadoria','missão'],aberta=()=>document.getElementById('equip').classList.contains('open');
  let L=[],pag=0,rodaT=0;const de=k=>L.find(i=>i.key===k),pinta=()=>renderEquip();
  const usavel=i=>!/^[wap]:/.test(i.k)&&!escOf(i.k)&&i.est!=='podre'&&(!!V8.EFEITO[i.k]||!!(V8.usoExtra&&V8.usoExtra(i.k))||/^c:(water|bandage|herb)$|^k:(remedio|armadilha)$|^g:ervaMercado$/.test(i.k));
  const acao=i=>{const[a,b]=i.k.split(':'),o=onde(i),s=escOf(i.k);let t='',k='clica';if(a==='w')t=o.includes('e')||o.includes('d')&&V8.eq.reserva&&ownedWeapons.has(V8.eq.reserva)?'Guardar':o.includes('d')?'':'Empunhar';else if(s)t=o.includes('e')?'Guardar':'Empunhar';else if(a==='a')t=!o.includes('v')?'Vestir':b!=='trapos'&&ownedArmors.has('trapos')?'Tirar':'';else if(a==='p')t=o.includes('v')?'Tirar':'Vestir';else if(usavel(i)){t=V8.EFEITO[i.k]&&i.cat==='comida'?'Comer':i.k==='c:water'?'Beber':'Usar';k='usa';}
    return t?'<button class="bt" data-a="'+k+'">'+t+'</button>':'';};
  renderEquip=function(){const el=document.getElementById('equipList');if(!el||!aberta())return;
    L=V8.bolsa().sort((a,b)=>ORD.indexOf(a.cat)-ORD.indexOf(b.cat)||a.nome.localeCompare(b.nome));if(!de(sel)){sel=(L.find(i=>i.k==='w:'+player.weapon)||L[0]||{}).key;pag=0;}const S=de(sel);
    const ag=document.activeElement,foco=ag&&el.contains(ag)?ag.dataset.k?'[data-k="'+CSS.escape(ag.dataset.k)+'"]':ag.dataset.c?'[data-c="'+ag.dataset.c+'"]':ag.dataset.a?'.bt':ag.dataset.p?'[data-p="'+ag.dataset.p+'"]':'':'';
    const tot=Math.max(1,Math.ceil(L.length/CASAS));pag=Math.min(pag,tot-1);const V=L.slice(pag*CASAS,(pag+1)*CASAS);
    const P=V8.peso,pk=P.kg(),pc=P.cap(),f=pk/pc,kg=carryWeight(),cap=carryCap(),T=P.agora();
    el.innerHTML='<div class="tl iv"><h2>Inventário</h2><div class="esp"><span'+(L.length>=CASAS?' class="mau"':'')+'>'+L.length+' de '+CASAS+' espaços</span>, <span'+(kg>cap?' class="mau"':'')+'>'+N1(kg)+' de '+N1(cap,0)+' kg</span><br>No corpo: '+N1(pk)+' de '+N1(pc)+' kg, carga <span'+(T.i>1?' class="mau"':'')+'>'+T.n+'</span></div>'+
      '<div class="cg'+(T.i>1?' x':'')+'" aria-hidden="true"><b style="width:'+Math.min(100,f*100).toFixed(1)+'%"></b><s style="left:40%"></s><s style="left:70%"></s></div>'+
      '<div class="gr">'+V.map(i=>casaDe(i,{sel:i.key===sel})).join('')+vazias(CASAS-V.length)+'</div>'+folhas(pag,tot)+'<div class="ci">'+cintoDe(true,S&&V8.podeCinto(S.k)&&S.k)+'</div><div class="fi" data-k="'+(S?esc(S.key):'')+'">'+(S?ficha(S,acao(S)):'')+'</div></div>';
    if(foco){const n=el.querySelector('.tl '+foco);if(n)n.focus({preventScroll:true});}liga(el.firstElementChild);};
  const mostra=i=>{const f=document.querySelector('.iv .fi');if(f&&i&&f.dataset.k!==i.key){f.dataset.k=i.key;f.innerHTML=ficha(i,acao(i));}};
  const jogaFora=(i,um)=>{if(!i)return;if(i.cat==='missão')return fala('Isso fica com você.');V8ui.pergunta({texto:n=>'Jogar fora '+(n>1?n+' de ':'')+i.nome+'?',sub:'Fica no chão, perto de você.',img:V8.img(i.k,i.est),sim:'Jogar fora',max:um?1:i.n,perigo:true,faz:n=>{V8.larga2(i,n);pinta();},volta:()=>{const e=document.querySelector('.iv [data-k="'+CSS.escape(i.key)+'"]');if(e)e.focus({preventScroll:true});}});};
  const vira=d=>{const t=Math.ceil(L.length/CASAS),p=Math.max(0,Math.min(t-1,pag+d));if(p!==pag){pag=p;sel=L[p*CASAS].key;pinta();}};
  function liga(m){let arr=null,mudo=false;const gr=m.querySelector('.gr'),age=i=>{if(i)clica(i);};
    m.onpointerover=e=>{if(arr&&arr.g)return;const n=e.target.closest('.gr [data-k]');if(n)mostra(de(n.dataset.k));};gr.onpointerleave=()=>{if(!arr||!arr.g)mostra(de(sel));};
    m.addEventListener('focusin',e=>{const n=e.target.closest('.gr [data-k]');if(n){sel=n.dataset.k;gr.querySelectorAll('.s').forEach(x=>x.classList.remove('s'));n.classList.add('s');mostra(de(sel));}});
    m.onclick=e=>{if(mudo){mudo=false;return;}const n=e.target.closest('button');if(!n)return;const d=n.dataset;
      if(d.a){const i=de(m.querySelector('.fi').dataset.k);if(!i)return;if(d.a==='usa')V8.usaItem(i);else{ult={k:null,t:0,antes:null};clica(i);}}
      else if(d.k)age(de(d.k));else if(d.p)vira(+d.p);
      else if(d.m){const T=montaria();if(!T)return fala('Você não tem montaria.');toggleEquip(false);T.assobia();}
      else if(d.c!==undefined){const j=+d.c,S=de(sel);if(S&&V8.podeCinto(S.k)&&V8.cinto[j].k!==S.k)V8.poeCinto(j,S.k);else V8.poeCinto(j,null);pinta();}};
    m.oncontextmenu=e=>{e.preventDefault();const n=e.target.closest('.gr [data-k]'),i=n&&de(n.dataset.k);if(i&&usavel(i))V8.usaItem(i);};
    m.onwheel=e=>{if(Math.abs(e.deltaY)<8||performance.now()-rodaT<220)return;rodaT=performance.now();vira(Math.sign(e.deltaY));};
    m.onkeydown=e=>{const n=e.target.closest('.gr [data-k]'),i=n&&de(n.dataset.k);if(!i)return;if(e.code==='Enter'&&usavel(i)){e.preventDefault();e.stopPropagation();V8.usaItem(i);}else if(e.code==='Delete'||e.code==='Backspace'){e.preventDefault();e.stopPropagation();jogaFora(i,e.shiftKey);}};
    /* arrastar: para o cinto guarda nele, do cinto para fora esvazia, para longe da grade pergunta se joga fora */
    m.onpointerdown=e=>{const n=e.target.closest('.gr [data-k],.ci [data-c]');if(!n||e.button)return;const j=n.dataset.c!==undefined?+n.dataset.c:-1,i=j<0?de(n.dataset.k):V8.cinto[j].k?{k:V8.cinto[j].k}:null;if(!i)return;arr={i,j,x:e.clientX,y:e.clientY,g:null};
      const anda=q=>{if(!arr)return;if(!arr.g&&Math.hypot(q.clientX-arr.x,q.clientY-arr.y)>9){arr.g=document.createElement('div');arr.g.className='tlarr';arr.g.innerHTML=V8.img(arr.i.k,arr.i.est);document.body.appendChild(arr.g);}if(arr.g){arr.g.style.left=q.clientX+'px';arr.g.style.top=q.clientY+'px';}},
      fim=q=>{removeEventListener('pointermove',anda,true);removeEventListener('pointerup',fim,true);removeEventListener('pointercancel',fim,true);const a=arr;arr=null;if(!a||!a.g)return;a.g.remove();mudo=true;setTimeout(()=>{mudo=false;},60);if(q.type!=='pointerup')return;
        const s=document.elementFromPoint(q.clientX,q.clientY),c=s&&s.closest('.iv [data-c]'),dentro=s&&s.closest('.iv .gr,.iv .ci');
        if(c){const k=+c.dataset.c;if(a.j>=0){if(k!==a.j){const t=V8.cinto[k].k;V8.poeCinto(k,a.i.k);V8.poeCinto(a.j,t||null);}}else if(V8.podeCinto(a.i.k))V8.poeCinto(k,a.i.k);else fala('Isso não vai no cinto.');}
        else if(a.j>=0)V8.poeCinto(a.j,null);else if(!dentro)return jogaFora(a.i);if(a.j<0)sel=a.i.key;pinta();};
      addEventListener('pointermove',anda,true);addEventListener('pointerup',fim,true);addEventListener('pointercancel',fim,true);};}
  {const o=toggleEquip;toggleEquip=function(f){const era=aberta();if(!era){sel=null;pag=0;}V8ui.fechaPergunta();const r=o.apply(this,arguments);if(!era&&aberta()){const e=document.querySelector('.iv .ca.s');if(e)e.focus({preventScroll:true});}return r;};}
  V8.teclas.push(e=>{if(!aberta()||document.querySelector('.v8conf')||e.code!=='PageDown'&&e.code!=='PageUp')return false;vira(e.code==='PageDown'?1:-1);return true;});
  V8.invSel=k=>{const i=L.findIndex(q=>q.key===k||q.k===k);sel=i>=0?L[i].key:k;if(i>=0)pag=Math.floor(i/CASAS);pinta();};V8.mochila={clica:k=>{const i=V8.bolsa().find(q=>q.k===k);if(i)clica(i);},onde:k=>onde({k}),poeE,golpe:()=>G,peso:()=>w,M,escolhido:()=>{const i=de(sel);return i&&i.k;},joga:k=>jogaFora(L.find(q=>q.k===k))};
}
