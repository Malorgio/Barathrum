/* ---------- CORPO, MOCHILA E FICHA NUMA TELA SÓ (Felipe, 26/12; tela única aprovada em 01/01/2027) ----------
   À esquerda as catorze casas do corpo, no meio a mochila de 6 por 6 com o cinto embaixo, à direita a ficha. I abre no item, C abre
   na pessoa: muda só o painel da direita. As medidas estão em 89zzzy2-telas.js.
   O que está no corpo não ocupa casa na mochila (V8.naMochila conta o que ocupa).
   Um clique na mochila leva à mão direita ou veste; dois levam à esquerda. Escolher uma casa do corpo acende o que serve nela.
   6, 7, 8 e 9 põem o item escolhido no cinto. A arma da esquerda não apara: o botão de defesa vira o golpe dela. Só arma de uma mão. */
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
    else if(a==='p'){if(dois)return;if(V8.emUso(b)&&cheia())return;V8.vestePeca(b);}
    else if(V8.podeCinto(i.k)){if(dois)return;const j=V8.cinto.findIndex(c=>c.k===i.k);if(j>=0)V8.poeCinto(j,null);else{const v=V8.cinto.findIndex(c=>!c.k);if(v>=0)V8.poeCinto(v,i.k);else fala('O cinto está cheio.');}}
    else if(dois){V8.usaItem(i);return;}
    pinta();};
  V8.tiraItem=(o=>function(it,n){const b=it.k.slice(0,2)==='w:'&&it.k.slice(2);if(b&&V8.maoE===b)poeE(null);return o.call(this,it,n);})(V8.tiraItem);

  /* ================= A FICHA ================= uma só, para inventário e loja. Três números grandes, com a diferença para o que está em uso; uma linha prática; a história; um botão */
  const N1=(v,c=1)=>v.toLocaleString('pt-BR',{maximumFractionDigits:c}),maiu=s=>s?s[0].toUpperCase()+s.slice(1):'';
  const num=(l,v,u,b,mais,c=0)=>({l,v,u,b:b===undefined||b===null||b===false?null:b,mais,c});
  const numeros=(n,cab)=>{const un=(v,q)=>N1(v,q.c)+(q.u?(q.u==='%'?'':' ')+q.u:'');if(!n.some(q=>q.b!==null))return'<div class="tr">'+n.map(q=>'<div><b>'+N1(q.v,q.c)+(q.u?'<small>'+q.u+'</small>':'')+'</b>'+q.l+'</div>').join('')+'</div>';
    return'<table class="cmp"><tr><th></th><th>'+cab+'</th><th>este</th><th></th></tr>'+n.map(q=>{let d='',k='';if(q.b!==null){const x=q.v-q.b;if(Math.abs(x)>(q.c>1?.004:q.c?.04:.45)){k=q.mais===null?'':x>0===q.mais?'bom':'mau';d=(x>0?'+':'−')+N1(Math.abs(x),q.c);}else d='igual';}return'<tr><td>'+q.l+'</td><td>'+(q.b===null?'':un(q.b,q))+'</td><td>'+un(q.v,q)+'</td><td class="'+k+'">'+d+'</td></tr>';}).join('')+'</table>';};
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
    return'<div class="ar">'+V8.img(i.k,i.est)+'</div><h3'+(nm.length>24?' class="lg"':'')+'>'+nm+'</h3><p class="ty">'+maiu(ty)+(rr&&rr!=='comum'?', '+rr:'')+'</p>'+(n.length?'<hr>'+numeros(n.slice(0,3),a==='a'?'vestida':a==='w'||s?'na mão':'em uso'):'')+'<hr>'+(fz.length?'<p class="fz">'+fz.join(' ')+'</p>':'')+(av.length?'<p class="al">'+av.join(' ')+'</p>':'')+(lore?'<p class="lo'+(lore.length>190?' mi':'')+'">'+lore+'</p>':'')+(botao||'');};
  V8.fichaItem=ficha;

  /* ================= ESPAÇO ================= 36 casas, uma por pilha. Espaço pesa tanto quanto peso: sem casa, não entra */
  const CASAS=V8.CASAS;
  /* munição: a da arma que está na mão ou nas costas */
  const MUN=()=>{for(const w of[player.weapon,V8.eq.reserva]){const x=WEAPONS[w];if(x&&x.type==='ranged'&&x.ammo&&ownedWeapons.has(w))return x.ammo;}return null;};
  /* [casa, nome, chave do que está nela] */
  const CORPO=()=>{const q=V8.eq,p=(...e)=>{for(const x of e)if(q[x]&&PE[q[x]])return'p:'+q[x];return null;},sh=player.shieldType||'nenhum',d=V8.armaD||player.weapon,r=q.reserva&&ownedWeapons.has(q.reserva)&&q.reserva!==d&&q.reserva!==V8.maoE?'w:'+q.reserva:null,m=MUN();
    return[['cabeca','Cabeça',p('cabeca','diadema')],['armadura','Armadura',player.armor?'a:'+player.armor:null],['maos','Luvas',p('maos')],['cinto','Cinto',p('cintura')],['pernas','Pernas',p('pernas','joelhos')],['botas','Botas',p('pes')],['capa','Capa',p('costas')],
      ['maoD','Mão direita','w:'+d],['maoE','Mão esquerda',V8.maoE?'w:'+V8.maoE:sh!=='nenhum'?'k:esc_'+sh:null],['costas','Nas costas',r],['municao','Munição',m&&player[m]>0?'m:'+m:null],['pescoco','Periapto',p('periapto')],['a1','Anel',p('anel1')],['a2','Anel',p('anel2')]];};
  const noCorpo=V8.noCorpo=k=>k[0]==='p'&&k[1]===':'?!!PE[k.slice(2)]&&V8.emUso(k.slice(2)):CORPO().some(c=>c[2]===k);
  V8.naMochila=()=>{const C=new Set(CORPO().map(c=>c[2]));return V8.bolsa().filter(i=>!C.has(i.k)&&!(i.k.startsWith('p:')&&V8.emUso(i.k.slice(2))));};
  const cheia=()=>{if(V8.naMochila().length<CASAS)return false;fala('Sem espaço na mochila.');return true;};
  const ENC={cabeca:['cabeca','diadema'],maos:['maos'],cinto:['cintura'],botas:['pes'],capa:['costas'],pescoco:['periapto'],a1:['anel'],a2:['anel']};
  const serve=(id,i)=>{const[a,b]=i.k.split(':');if(ENC[id])return a==='p'&&!!PE[b]&&ENC[id].includes(PE[b][1]);if(id==='armadura')return a==='a';if(id==='maoD'||id==='costas')return a==='w';if(id==='maoE')return!duas(player.weapon)&&!longe(player.weapon)&&(!!escOf(i.k)||a==='w'&&!duas(b)&&!longe(b)&&b!=='tochaArma');return false;};
  const casaPara=i=>{const a=i.k[0]+i.k[1];return a==='w:'?'maoD':escOf(i.k)?'maoE':a==='a:'?'armadura':a==='p:'&&PE[i.k.slice(2)]?Object.keys(ENC).find(c=>ENC[c].includes(PE[i.k.slice(2)][1])):null;};
  const poeCasa=(id,i)=>{const b=i.k.slice(2);if(id==='maoD')direita(b);else if(id==='maoE')V8.esquerdaPoe(i.k);else if(id==='costas')V8.eq.reserva=b;else if(id==='armadura')equipArmor(b);else{if(id==='a1'||id==='a2'){const s=id==='a1'?'anel1':'anel2';V8.anelAlvo=s;const o=s==='anel1'?'anel2':'anel1',livre=V8.eq[s];/* a casa escolhida recebe o anel, mesmo com a outra vazia */if(!V8.emUso(b)){if(livre)delete V8.eq[s];const g=V8.eq[o];if(!g)V8.eq[o]='__fora';V8.vestePeca(b);if(!g&&V8.eq[o]==='__fora')delete V8.eq[o];return;}}if(!V8.emUso(b))V8.vestePeca(b);}};
  const tiraCasa=(id,k)=>{if(!k)return;const r=V8.eq.reserva;if(id==='maoD')return r&&ownedWeapons.has(r)&&r!==V8.maoE?direita(r):fala('A mão direita não fica vazia.');if(id==='pernas')return fala('Entra sozinha, por baixo: a melhor que você tem.');if(id==='municao')return giraMun();
    if(id==='armadura'&&(k==='a:trapos'||!ownedArmors.has('trapos')))return fala('É tudo o que você tem para vestir.');if(id!=='armadura'&&cheia())return;if(id==='maoE')V8.esquerdaPoe(null);else if(id==='costas')delete V8.eq.reserva;else if(id==='armadura')equipArmor('trapos');else V8.vestePeca(k.slice(2));};
  const tiposMun=()=>{const m=MUN(),T=m&&player.ammoTypes[m];return T?Object.keys(AMMO_TYPES).filter(t=>T[t]>0):[];};
  const giraMun=()=>{const m=MUN(),T=tiposMun();if(T.length<2)return fala('Você só tem de um tipo.');player.ammoSel[m]=T[(T.indexOf(player.ammoSel[m])+1)%T.length];};
  /* arma ou armadura que o jogo entrega sem perguntar: sem casa, cai aos pés em vez de sumir */
  const entrega=(g,a,tem,nome)=>function(id){const ja=tem(id),cheio=!ja&&V8.naMochila().length>=CASAS,r=g.apply(this,arguments);if(cheio&&tem(id)&&(a==='w'?player.weapon!==id:player.armor!==id)){V8.larga2({k:a+':'+id,key:a+':'+id,cat:a==='w'?'armas':'vestes',n:1},1);fala('Sem espaço. '+nome(id)+' ficou no chão.');}return r;};
  gainWeapon=entrega(gainWeapon,'w',id=>ownedWeapons.has(id),id=>WEAPONS[id].name);gainArmor=entrega(gainArmor,'a',id=>ownedArmors.has(id),id=>ARMORS[id].name);

  /* ================= PEÇAS DE TELA ================= usadas também pela loja (74-mercado) */
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
  const casaDe=(i,o={})=>{const w=i.banca?[]:onde(i).filter(x=>!o.so||x==='c'),d=i.banca?null:V8.durDe(i.k);return'<button class="ca'+(o.sel?' s':'')+(o.apaga?' ap':'')+(o.cl||'')+'"'+(o.b?' data-b="'+o.b+'"':'')+' data-k="'+esc(i.key)+'" aria-label="'+(o.onde?o.onde+': ':'')+esc(i.nome)+(w.length?', em uso':'')+(i.n>1?', '+i.n:'')+(o.preco!==undefined?', '+o.preco+' de Lume':'')+'">'+V8.img(i.k,i.est)+w.map(x=>'<i class="'+{d:'xd',e:'xe',c:'xc',v:'xw'}[x]+'"></i>').join('')+(o.preco!==undefined?(i.n>1&&!o.semN?'<em class="q">'+i.n+'</em>':'')+'<em'+(o.caro?' class="mau"':'')+'>'+o.preco+'</em>':i.n>1?'<em>'+i.n+'</em>':d!==null&&d!==undefined&&d<.75?'<u'+(d<.26?' class="x"':'')+'><b style="width:'+Math.round(d*100)+'%"></b></u>':'')+'</button>';};
  const vazias=n=>'<span class="ca v"></span>'.repeat(Math.max(0,n));
  const montaria=()=>{const T=V8.montaria;return T&&T.ok&&T.tipo&&!T.morto?T:null;};
  /* o cinto: quatro casas e as duas reservadas, montaria e Lume, que não se arrastam nem se trocam */
  const cintoDe=(vivo,alvo)=>{const t=vivo?'button':'span',T=montaria();return V8.cinto.slice(0,4).map((c,j)=>{const n=c.k?c.n():0;return'<'+t+' class="ca'+(c.k?n>0?'':' ap':' v')+(alvo&&c.k!==alvo?' alvo':'')+'"'+(vivo?' data-c="'+j+'"':'')+' aria-label="Cinto, tecla '+(j+6)+(c.k?', '+esc(typeof c.nome==='function'?c.nome():c.nome):', vazio')+'">'+(c.k?V8.img(c.k)+(n>1?'<em>'+n+'</em>':''):'')+'<kbd>'+(j+6)+'</kbd></'+t+'>';}).join('')+
    '<'+t+' class="ca mt'+(T?'':' v ap')+'"'+(vivo?' data-m="1"':'')+' aria-label="'+(T?'Montaria: chamar':'Sem montaria')+'">'+'<img src="@DADOS@hud/montaria.jpg" alt="" draggable="false"><kbd>0</kbd></'+t+'><span class="ca fx" aria-label="Lume, '+Math.floor(player.coins)+'"><img src="@DADOS@hud/saco.png" alt="" draggable="false"><em>'+Math.floor(player.coins).toLocaleString('pt-BR')+'</em></span>';};
  const folhas=(p,t)=>t>1?'<div class="pg"><button data-p="-1" aria-label="Página anterior">‹</button>'+(p+1)+' de '+t+'<button data-p="1" aria-label="Página seguinte">›</button></div>':'';
  V8.telaItens={casaDe,vazias,cintoDe,folhas,esc,CASAS};

  /* ================= A TELA ================= */
  const ORD=['armas','vestes','cura','comida','munição','ofício','mercadoria','missão'],aberta=()=>document.getElementById('equip').classList.contains('open');
  let L=[],BG=[],pag=0,rodaT=0,modo='item',casaSel=null,atr='for';const de=k=>L.find(i=>i.key===k),pinta=()=>renderEquip();
  const usavel=i=>!/^[wap]:/.test(i.k)&&!escOf(i.k)&&i.est!=='podre'&&(!!V8.EFEITO[i.k]||!!(V8.usoExtra&&V8.usoExtra(i.k))||/^c:(water|bandage|herb)$|^k:(remedio|armadilha)$|^g:ervaMercado$/.test(i.k));
  /* até dois botões: o principal e o que mais faz falta. Tudo que se faz arrastando ou com tecla também está aqui */
  const acao=i=>{const[a,b]=i.k.split(':'),s=escOf(i.k),c=CORPO().find(q=>q[2]===i.k),B=[],p=(k,t)=>B.push([k,t]);
    if(c){if(c[0]==='municao'){if(tiposMun().length>1)p('tira','Trocar o tipo');}else if(c[0]==='maoD'){if(V8.eq.reserva&&ownedWeapons.has(V8.eq.reserva)&&V8.eq.reserva!==V8.maoE)p('tira','Guardar');}else if(c[0]!=='pernas'&&i.k!=='a:trapos')p('tira',a==='w'||s?'Guardar':'Tirar');}
    else if(a==='w'){p('clica','Empunhar');if(!duas(b)&&!longe(b)&&b!=='tochaArma'&&!duas(player.weapon)&&!longe(player.weapon))p('esq','Na esquerda');else if(V8.podeCinto(i.k))p('cinto',V8.cinto.some(q=>q.k===i.k)?'Tirar do cinto':'Pôr no cinto');}else if(s)p('clica','Empunhar');else if(a==='a')p('clica','Vestir');else if(a==='p'){if(!V8.emUso(b)&&!(V8.fundo&&V8.fundo.has(PE[b][1])))p('clica','Vestir');}
    else{if(usavel(i))p('usa',V8.EFEITO[i.k]&&i.cat==='comida'?'Comer':i.k==='c:water'?'Beber':'Usar');if(V8.podeCinto(i.k))p('cinto',V8.cinto.some(q=>q.k===i.k)?'Tirar do cinto':'Pôr no cinto');}
    if(B.length<2&&!c&&i.cat!=='missão')p('joga','Jogar fora');
    return B.length?'<div class="bts">'+B.map(([k,t],n)=>'<button class="bt'+(k==='joga'||n&&k!=='cinto'&&k!=='esq'?' q':'')+'" data-a="'+k+'">'+t+'</button>').join('')+'</div>':'';};
  /* por baixo da armadura: peças que entram sozinhas e não têm casa */
  const fundo=()=>{const C=CORPO();return L.filter(i=>i.k.startsWith('p:')&&V8.emUso(i.k.slice(2))&&!C.some(c=>c[2]===i.k));};
  const painelItem=i=>{const c=CORPO().find(q=>q[2]===i.k);let n='';if(c&&casaSel===c[0]){const q=BG.filter(x=>serve(c[0],x)).length;if(q)n=q===1?'Aceso na mochila: outro que serve aqui.':'Acesos na mochila: '+q+' que servem aqui.';}
    if(c&&c[0]==='municao'){const m=MUN(),T=player.ammoTypes[m];if(T&&AMMO_TYPES[player.ammoSel[m]])n='Agora sai a '+AMMO_TYPES[player.ammoSel[m]].name+', '+(T[player.ammoSel[m]]||0)+'.';}
    const F=c&&c[0]==='armadura'?fundo():[];return ficha(i,acao(i),n).replace('<p class="lo',(F.length?'<div class="pb"><span>Por baixo</span>'+F.map(x=>'<button data-v="'+esc(x.key)+'" aria-label="'+esc(x.nome)+'" title="'+esc(x.nome)+'">'+V8.img(x.k)+'</button>').join('')+'</div>':'')+'<p class="lo');};
  const painelVazio=id=>{const c=CORPO().find(q=>q[0]===id),n=BG.filter(i=>serve(id,i)).length,du=id==='maoE'&&(duas(player.weapon)||longe(player.weapon));
    return'<h3 class="vz">'+c[1]+'</h3><p class="ty">Vazia</p><hr><p class="fz">'+(du?WEAPONS[player.weapon].name+' ocupa as duas mãos.':id==='pernas'?'Calça e joelheira entram sozinhas, por baixo: a melhor que você tem.':id==='municao'?'Aparece com arco, besta ou funda na mão ou nas costas.':n?(n===1?'Aceso na mochila: o que serve aqui.':'Acesos na mochila: '+n+' que servem aqui.'):'Nada na mochila serve aqui.')+'</p>';};
  /* ---- a pessoa ---- */
  const NOV={vig:'Vida, frio e doença.',fol:'Golpes seguidos, esquiva e peso que você veste.',for:'Levanta arma pesada e firma o escudo.',agi:'Lâmina leve, esquiva e passo quieto.',per:'Arco, besta e ponto fraco.',int:'Remédio, óleo e conserto.',car:'Preço e conversa.',sor:'Achados e golpe certeiro.'};
  const cresceCom=(k,w)=>{const r=V8.prog.regra(w);return!!r&&(r.p===k||!!(r.g&&r.g[k]));};
  const painelPessoa=()=>{const G=V8.prog,P=V8.peso,t=P.agora(),p=player,E=V8.escudos,sh=E&&E.F[p.shieldType],prot=Math.min(.9,ARMORS[p.armor].prot*armorEff()+(V8.bon?V8.bon('golpe'):0)),d=G.PERIGO[G.aqui()][1],gol=Math.max(1,Math.ceil(p.maxHp/Math.max(1,Math.round(d*(1-prot))))),
      W=[...ownedWeapons].filter(w=>WEAPONS[w]&&cresceCom(atr,w)),f=W.map(w=>[w,G.falta(w),G.regra(w)]).filter(q=>q[1]>0&&q[2].p===atr).sort((a,b)=>a[1]-b[1])[0],es=(V8.estados?V8.estados.agora():[]).sort((a,b)=>b.grave-a.grave||b.fase-a.fase),lu=Math.floor(p.souls),
      nome=(p.appearance&&p.appearance.name||'').trim()||'Sem nome',cl=p.classe?CLASSES[p.classe].name:'Devolvido',bar=(c,v,m)=>'<div class="vt '+c+'"><i style="width:'+Math.max(0,Math.min(100,v/m*100)).toFixed(1)+'%"></i></div><span>'+Math.ceil(v)+' de '+Math.round(m)+'</span>';
    return'<div class="no"><h3>'+esc(nome)+'</h3><span>'+cl+', nível '+p.level+'</span></div><div class="vs">'+bar('vi',p.hp,p.maxHp)+bar('fo',p.st,p.maxSt)+'</div><hr><div class="at">'+G.AT.map(([k,n])=>'<button data-t="'+k+'" class="'+(k===atr?'on':'')+'" aria-label="'+n+' '+p.at[k]+'"><span>'+n+'</span><b>'+p.at[k]+'</b></button>').join('')+'</div><p class="nt">'+NOV[atr]+(W.length?'<br><span>Acesas: armas que crescem com '+G.NOME[atr]+'.</span>':'')+(f?' <span class="mau">'+WEAPONS[f[0]].name.split(', ')[0]+' pede '+f[2].n+', '+(f[1]===1?'falta 1':'faltam '+f[1])+'.</span>':'')+'</p><hr>'+
      '<div class="qt4"><div><b>'+N1(6.4*t.move)+'</b>m/s, corrida</div><div><b>'+N1(3.4*t.move*t.nado)+'</b>m/s, nado</div><div><b>'+Math.round(prot*100)+'%</b>proteção</div><div><b>'+(sh?Math.round((1-E.PASSA[sh[2]])*100)+'%':'—')+'</b>escudo segura</div></div><p class="nt c">Aqui, um inimigo comum derruba você em '+(gol===1?'1 golpe':gol+' golpes')+'.</p><hr>'+
      '<div class="es">'+(es.length?es.slice(0,5).map(e=>'<div'+(e.grave?' class="gr"':'')+'><b>'+e.nome+'</b><span>'+(e.curto||e.fx)+'</span>'+(e.cura?'<em>'+e.cura+'</em>':'')+'</div>').join('')+(es.length>5?'<div><span>e mais '+(es.length-5)+'</span></div>':''):'<div><span>Corpo inteiro. Nada pesa em você.</span></div>')+'</div>'+
      '<div class="px">'+(p.pontos?'<span>'+p.pontos+' pontos esperam em um fogo azul</span>':p.level<99?'<span>Próximo nível, no fogo azul</span><b'+(lu>=G.custo(p.level)?' class="bom"':'')+'>'+lu.toLocaleString('pt-BR')+' de '+G.custo(p.level).toLocaleString('pt-BR')+' Lume</b>':'<span>Não há mais o que aprender</span>')+'</div>';};
  const ABAS=[['item','Equipamento','I'],['pessoa','Personagem','C'],['caderno','Caderno','J'],['mapa','Mapa','M']];
  V8.abasTela={L:ABAS,html:on=>'<div class="cab" role="tablist">'+ABAS.map(([k,n,c])=>'<button role="tab" data-ab="'+k+'" aria-selected="'+(k===on)+'" class="'+(k===on?'on':'')+'">'+n+'<kbd>'+c+'</kbd></button>').join('')+'</div>',
    vai(k){if(k==='item'||k==='pessoa'){if(aberta()){modo=k;casaSel=null;pinta();foca();}else{if(typeof toggleMap==='function')toggleMap(false);toggleJournal(false);abre(k);}return;}toggleEquip(false);if(k==='caderno'){toggleMap(false);toggleJournal(true);}else{toggleJournal(false);toggleMap(true);}},
    gira(on,d){const i=ABAS.findIndex(a=>a[0]===on);this.vai(ABAS[(i+d+ABAS.length)%ABAS.length][0]);}};
  const pe=S=>{const q=S&&!noCorpo(S.k),L=modo==='pessoa'?[['Setas','escolher'],['I','ver o item']]:[['Enter',S?q?/^[wap]:/.test(S.k)||escOf(S.k)?S.k[0]==='w'||escOf(S.k)?'empunhar':'vestir':usavel(S)?'usar':'escolher':'ver o que serve':'escolher']];if(modo==='item'&&q&&V8.podeCinto(S.k))L.push(['6 7 8 9','pôr nessa casa do cinto']);if(modo==='item'&&q&&S.cat!=='missão')L.push(['Delete','jogar fora']);L.push(['Q E','trocar de aba'],['Esc','voltar']);return L.map(([k,t])=>'<span><kbd>'+k+'</kbd>'+t+'</span>').join('');};
  renderEquip=function(){const el=document.getElementById('equipList');if(!el||!aberta())return;
    L=V8.bolsa().sort((a,b)=>ORD.indexOf(a.cat)-ORD.indexOf(b.cat)||a.nome.localeCompare(b.nome));{const s=new Set(V8.naMochila().map(i=>i.key));BG=L.filter(i=>s.has(i.key));}
    const C=CORPO();if(!de(sel)&&!casaSel){sel=(L.find(i=>i.k==='w:'+(V8.armaD||player.weapon))||L[0]||{}).key;pag=0;}const S=casaSel&&!C.find(c=>c[0]===casaSel)[2]?null:de(sel);
    const ag=document.activeElement,foco=ag&&el.contains(ag)?ag.dataset.b?'[data-b="'+ag.dataset.b+'"]':ag.dataset.k?'[data-k="'+CSS.escape(ag.dataset.k)+'"]':ag.dataset.c?'[data-c="'+ag.dataset.c+'"]':ag.dataset.a?'.bt[data-a="'+ag.dataset.a+'"]':ag.dataset.p?'[data-p="'+ag.dataset.p+'"]':ag.dataset.t?'[data-t="'+ag.dataset.t+'"]':ag.dataset.ab?'[data-ab="'+ag.dataset.ab+'"]':'.ca.s':'';
    const tot=Math.max(1,Math.ceil(BG.length/CASAS));pag=Math.min(pag,tot-1);const V=BG.slice(pag*CASAS,(pag+1)*CASAS),pes=modo==='pessoa',alvo=S&&!pes&&!noCorpo(S.k)?casaPara(S):null,ace=i=>pes?i.k[0]==='w'&&i.k[1]===':'&&cresceCom(atr,i.k.slice(2)):!!casaSel&&serve(casaSel,i);
    const P=V8.peso,pk=P.kg(),pc=P.cap(),f=pk/pc,kg=carryWeight(),cap=carryCap(),T=P.agora();
    el.innerHTML='<div class="tl iv u'+(pes?' pes':'')+'">'+V8.abasTela.html(modo)+'<div class="esp">Mochila: <span'+(BG.length>=CASAS?' class="mau"':'')+'>'+BG.length+' de '+CASAS+' espaços</span>, <span'+(kg>cap?' class="mau"':'')+'>'+N1(kg)+' de '+N1(cap,0)+' kg</span><br>No corpo: '+N1(pk)+' de '+N1(pc)+' kg, <span class="'+(T.i>1?'mau':'ou')+'">carga '+T.n+'</span></div>'+
      '<div class="cg'+(T.i>1?' x':'')+'" aria-hidden="true"><b style="width:'+Math.min(100,f*100).toFixed(1)+'%"></b><s style="left:40%"></s><s style="left:70%"></s></div>'+
      '<div class="co">'+C.map(([id,n,k])=>{const i=k&&L.find(x=>x.k===k),on=!pes&&(casaSel===id||!casaSel&&i&&i.key===sel),cl=(alvo===id||alvo==='a1'&&id==='a2'&&PE[S.k.slice(2)]?' al':'')+(pes&&i&&ace(i)?' rx':'');return i?casaDe(k[0]==='m'?{...i,n:player[k.slice(2)]}:i,{b:id,sel:on,so:1,cl,onde:n}):'<button class="ca v'+(on?' s':'')+cl+'" data-b="'+id+'" aria-label="'+n+': vazia"><span>'+n+'</span></button>';}).join('')+'</div>'+
      '<div class="gr">'+V.map(i=>casaDe(i,{sel:!pes&&!casaSel&&i.key===sel,so:1,cl:ace(i)?' rx':''})).join('')+vazias(CASAS-V.length)+'</div>'+folhas(pag,tot)+'<div class="ci">'+cintoDe(true,S&&!pes&&!noCorpo(S.k)&&V8.podeCinto(S.k)&&S.k)+'</div><div class="fi" data-k="'+(S?esc(S.key):'')+'">'+(pes?painelPessoa():S?painelItem(S):casaSel?painelVazio(casaSel):'')+'</div><div class="pe">'+pe(S)+'</div></div>';
    if(foco){const n=el.querySelector('.tl '+foco);if(n)n.focus({preventScroll:true});}liga(el.firstElementChild);};
  const mostra=i=>{if(modo==='pessoa')return;const m=document.querySelector('.iv'),f=m&&m.querySelector('.fi');if(!f)return;const k=i?i.key:'';if(f.dataset.k===k&&k)return;f.dataset.k=k;f.innerHTML=i?painelItem(i):casaSel?painelVazio(casaSel):'';const a=i&&!noCorpo(i.k)?casaPara(i):null;m.querySelectorAll('.co .al').forEach(x=>x.classList.remove('al'));if(a)m.querySelectorAll('.co [data-b="'+a+'"]'+(a==='a1'?',.co [data-b="a2"]':'')).forEach(x=>x.classList.add('al'));m.querySelector('.pe').innerHTML=pe(i);};
  const jogaFora=(i,um)=>{if(!i)return;if(i.cat==='missão')return fala('Isso fica com você.');V8ui.pergunta({texto:n=>'Jogar fora '+(n>1?n+' de ':'')+i.nome+'?',sub:'Fica no chão, perto de você.',img:V8.img(i.k,i.est),sim:'Jogar fora',max:um?1:i.n,perigo:true,faz:n=>{V8.larga2(i,n);pinta();},volta:()=>{const e=document.querySelector('.iv [data-k="'+CSS.escape(i.key)+'"]')||document.querySelector('.iv .ca.s');if(e)e.focus({preventScroll:true});}});};
  const vira=d=>{const t=Math.ceil(BG.length/CASAS),p=Math.max(0,Math.min(t-1,pag+d));if(p!==pag){pag=p;casaSel=null;sel=BG[p*CASAS].key;pinta();}};
  const foca=()=>{const e=document.querySelector(modo==='pessoa'?'.iv .at .on':'.iv .ca.s')||document.querySelector('.iv .ca');if(e)e.focus({preventScroll:true});};
  const abre=k=>{modo=k;casaSel=null;if(!aberta())toggleEquip(true,k);else{pinta();foca();}};
  const noCinto=(j,i)=>{if(!V8.podeCinto(i.k))return fala('Isso não vai no cinto.');const v=V8.cinto.findIndex(c=>c.k===i.k);if(v===j)return V8.poeCinto(j,null);V8.poeCinto(j,i.k);};
  /* na mochila: com uma casa do corpo escolhida, o que serve vai direto para ela */
  const age=i=>{if(!i)return;if(casaSel&&serve(casaSel,i)){const id=casaSel;casaSel=null;poeCasa(id,i);sel=i.key;ult={k:null,t:0,antes:null};return pinta();}casaSel=null;clica(i);};
  const casa=id=>{const c=CORPO().find(q=>q[0]===id),i=c[2]&&L.find(x=>x.k===c[2]);if(modo==='pessoa')modo='item';if(casaSel===id&&i)tiraCasa(id,c[2]);else{casaSel=id;if(i)sel=i.key;}pinta();};
  let px=0,py=0;
  function liga(m){let arr=null,mudo=false;const gr=m.querySelector('.gr');
    m.onpointerover=e=>{if(arr&&arr.g)return;const n=e.target.closest('.gr [data-k],.co [data-k]');if(n)mostra(de(n.dataset.k));};gr.onpointerleave=m.querySelector('.co').onpointerleave=()=>{if(!arr||!arr.g)mostra(casaSel&&!CORPO().find(c=>c[0]===casaSel)[2]?null:de(sel));};
    m.addEventListener('focusin',e=>{const a=e.target.closest('.at [data-t]');if(a&&a.dataset.t!==atr&&a.matches(':focus-visible')){atr=a.dataset.t;return pinta();}const n=e.target.closest('.gr [data-k]');if(n&&modo==='item'&&!casaSel){sel=n.dataset.k;m.querySelectorAll('.gr .s,.co .s').forEach(x=>x.classList.remove('s'));n.classList.add('s');mostra(de(sel));}else if(n&&modo==='item')mostra(de(n.dataset.k));
      const b=e.target.closest('.co [data-b]');if(b&&modo==='item'&&!casaSel&&b.dataset.k){sel=b.dataset.k;m.querySelectorAll('.gr .s,.co .s').forEach(x=>x.classList.remove('s'));b.classList.add('s');mostra(de(sel));}});
    m.onclick=e=>{if(mudo){mudo=false;return;}const n=e.target.closest('button');if(!n)return;const d=n.dataset;
      /* o segundo clique vale para o mesmo item, ainda que ele já tenha saído de baixo do cursor */
      if(e.detail>1&&ult.k&&performance.now()-ult.t<340&&Math.hypot(e.clientX-px,e.clientY-py)<8){const i=de(ult.k);if(i)return clica(i);}px=e.clientX;py=e.clientY;
      if(d.ab)V8.abasTela.vai(d.ab);
      else if(d.a){const i=de(m.querySelector('.fi').dataset.k);if(!i)return;const c=CORPO().find(q=>q[2]===i.k);sel=i.key;
        if(d.a==='usa')V8.usaItem(i);else if(d.a==='joga')return jogaFora(i);else if(d.a==='cinto'){const j=V8.cinto.findIndex(q=>q.k===i.k),v=V8.cinto.findIndex(q=>!q.k);if(j>=0)V8.poeCinto(j,null);else if(v>=0)V8.poeCinto(v,i.k);else fala('O cinto está cheio. Aperte 6, 7, 8 ou 9 para trocar.');}
        else if(d.a==='tira'){if(c)tiraCasa(c[0],i.k);casaSel=null;}else if(d.a==='esq'){casaSel=null;V8.esquerdaPoe(i.k);}else{ult={k:null,t:0,antes:null};age(i);ult={k:null,t:0,antes:null};return;}pinta();}
      else if(d.b)casa(d.b);else if(d.v){casaSel=null;sel=d.v;pinta();}else if(d.t){atr=d.t;pinta();}
      else if(d.k){if(modo==='pessoa'){modo='item';sel=d.k;return pinta();}age(de(d.k));}else if(d.p)vira(+d.p);
      else if(d.m){const T=montaria();if(!T)return fala('Você não tem montaria.');toggleEquip(false);T.assobia();}
      else if(d.c!==undefined){const j=+d.c,S=!casaSel&&modo==='item'&&de(sel);if(S&&!noCorpo(S.k)&&V8.podeCinto(S.k)&&V8.cinto[j].k!==S.k)V8.poeCinto(j,S.k);else V8.poeCinto(j,null);pinta();}};
    m.oncontextmenu=e=>{e.preventDefault();const n=e.target.closest('.gr [data-k]'),i=n&&de(n.dataset.k);if(i&&usavel(i))V8.usaItem(i);};
    m.onwheel=e=>{if(Math.abs(e.deltaY)<8||performance.now()-rodaT<220)return;rodaT=performance.now();vira(Math.sign(e.deltaY));};
    m.onkeydown=e=>{const n=e.target.closest('.gr [data-k]'),i=n&&de(n.dataset.k);if(!i)return;if(e.code==='Enter'&&usavel(i)){e.preventDefault();e.stopPropagation();V8.usaItem(i);}else if(e.code==='Delete'||e.code==='Backspace'){e.preventDefault();e.stopPropagation();jogaFora(i,e.shiftKey);}};
    /* arrastar: para o cinto guarda nele, do cinto para fora esvazia, para longe da grade pergunta se joga fora */
    m.onpointerdown=e=>{const n=e.target.closest('.gr [data-k],.ci [data-c],.co [data-k]');if(!n||e.button)return;const j=n.dataset.c!==undefined?+n.dataset.c:-1,bo=n.dataset.b,i=j<0?de(n.dataset.k):V8.cinto[j].k?{k:V8.cinto[j].k}:null;if(!i)return;arr={i,j,bo,x:e.clientX,y:e.clientY,g:null};
      const anda=q=>{if(!arr)return;if(!arr.g&&Math.hypot(q.clientX-arr.x,q.clientY-arr.y)>9){arr.g=document.createElement('div');arr.g.className='tlarr';arr.g.innerHTML=V8.img(arr.i.k,arr.i.est);document.body.appendChild(arr.g);}if(arr.g){arr.g.style.left=q.clientX+'px';arr.g.style.top=q.clientY+'px';}},
      fim=q=>{removeEventListener('pointermove',anda,true);removeEventListener('pointerup',fim,true);removeEventListener('pointercancel',fim,true);const a=arr;arr=null;if(!a||!a.g)return;a.g.remove();mudo=true;setTimeout(()=>{mudo=false;},60);if(q.type!=='pointerup')return;
        const s=document.elementFromPoint(q.clientX,q.clientY),c=s&&s.closest('.iv [data-c]'),dentro=s&&s.closest('.iv .gr,.iv .ci,.iv .co,.iv .fi'),cb=s&&s.closest('.iv .co [data-b]');
        /* do corpo para a mochila tira; da mochila para uma casa do corpo põe nela */
        if(a.bo){if(s&&s.closest('.iv .gr'))tiraCasa(a.bo,a.i.k);casaSel=null;return pinta();}if(cb&&a.j<0){if(serve(cb.dataset.b,a.i)){poeCasa(cb.dataset.b,a.i);casaSel=null;sel=a.i.key;}else fala('Não serve aí.');return pinta();}
        if(c){const k=+c.dataset.c;if(a.j>=0){if(k!==a.j){const t=V8.cinto[k].k;V8.poeCinto(k,a.i.k);V8.poeCinto(a.j,t||null);}}else if(V8.podeCinto(a.i.k))V8.poeCinto(k,a.i.k);else fala('Isso não vai no cinto.');}
        else if(a.j>=0)V8.poeCinto(a.j,null);else if(!dentro)return jogaFora(a.i);if(a.j<0)sel=a.i.key;pinta();};
      addEventListener('pointermove',anda,true);addEventListener('pointerup',fim,true);addEventListener('pointercancel',fim,true);};}
  {const o=toggleEquip;toggleEquip=function(f,k){const era=aberta();if(!era){sel=null;pag=0;casaSel=null;modo=k||'item';}V8ui.fechaPergunta();const r=o.call(this,f);if(!era&&aberta())foca();return r;};}
  /* C: abre na pessoa, troca o painel se a tela já está aberta, fecha se já está nela */
  V8.pessoa=f=>{const nela=aberta()&&modo==='pessoa';if(f===false){if(nela)toggleEquip(false);}else if(nela&&f===undefined)toggleEquip(false);else if(!nela)abre('pessoa');};
  const qualAba=()=>{const e=i=>{const x=document.getElementById(i);return!!x&&x.classList.contains('open');};return aberta()?modo:e('map')?'mapa':e('journal')?'caderno':null;};
  V8.teclas.push(e=>{if(document.querySelector('.v8conf'))return false;const on=qualAba();if(!on)return false;const c=e.code;if(c==='KeyQ'||c==='KeyE'){if(!e.repeat)V8.abasTela.gira(on,c==='KeyE'?1:-1);return true;}if(!aberta())return false;
    if(c==='PageDown'||c==='PageUp'){vira(c==='PageDown'?1:-1);return true;}const id=V8.idDe(c);if(id==='mochila'&&modo==='pessoa'){V8.abasTela.vai('item');return true;}if(id==='personagem'){if(!e.repeat)V8.pessoa();return true;}
    const m=/^Digit([6-9])$/.exec(c);if(m){const f=document.querySelector('.iv .fi'),S=modo==='item'&&f&&de(f.dataset.k);if(S&&!noCorpo(S.k)){noCinto(+m[1]-6,S);pinta();}return true;}return false;});
  /* a pessoa muda enquanto se olha: vida, fôlego e estados */
  let ass='';setInterval(()=>{if(!aberta()||modo!=='pessoa')return;const p=player,a=Math.ceil(p.hp)+'|'+Math.ceil(p.st)+'|'+(V8.estados?V8.estados.agora().map(e=>e.nome+e.fase).join():'');if(a!==ass){ass=a;const f=document.querySelector('.iv .fi'),g=document.activeElement,t=g&&f.contains(g)&&g.dataset.t;f.innerHTML=painelPessoa();if(t)f.querySelector('[data-t="'+t+'"]').focus({preventScroll:true});}},700);
  V8.invSel=k=>{const q=L.find(q=>q.key===k||q.k===k),i=BG.indexOf(q);casaSel=null;modo='item';sel=q?q.key:k;if(i>=0)pag=Math.floor(i/CASAS);pinta();};V8.mochila={casa,CORPO,poeCasa,tiraCasa,serve,modo:()=>modo,clica:k=>{const i=V8.bolsa().find(q=>q.k===k);if(i)clica(i);},onde:k=>onde({k}),poeE,golpe:()=>G,peso:()=>w,M,escolhido:()=>{const i=de(sel);return i&&i.k;},joga:k=>jogaFora(L.find(q=>q.k===k))};
}
