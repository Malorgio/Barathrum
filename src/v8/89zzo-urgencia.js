/* ---------- V8.89zzo — A TECLA E SABE O QUE É URGENTE (docs/STATUS-E-CINTO.md) ----------
   Uma ação na tela, a mais urgente que a mochila e o lugar permitem. Segurar E mostra as outras.
   Sangue, veneno, frio grave e doença passam na frente da porta e da conversa; o resto espera a vez.
   Em luta e em conversa, nada disso aparece: ali se usa o cinto. */
urgencia:{
  const IT=V8.ITENS,O=V8.oficio,A=V8.apuro;if(!O||!V8.espera||!V8.agua){console.warn('urgência sem base');break urgencia;}
  const hyp=Math.hypot,conta=k=>V8.conta(k),tem=k=>conta(k)>0,nome=k=>V8.nomeDe(k).split(',')[0],mi=s=>s.charAt(0).toLowerCase()+s.slice(1);
  const usa=k=>()=>V8.slotCinto(k).usa(),livre=k=>{const g=V8.espera.grupo(k);return tem(k)&&!(g&&V8.espera.falta(g)>.05);},fogo=()=>player.zone==='vila'&&!!V8.pertoFogo(),fresco=k=>!IT[k][5]||V8.soma(k,'fresco')+V8.soma(k,'passado')>0;
  const DOE={febre:['k:prep_infCova','prep_infCova'],infeccao:['k:prep_panoVerde','prep_panoVerde'],pantano:['k:prep_caldoSalsa','prep_caldoSalsa'],tosse:['k:prep_chaCedo','prep_chaCedo']};O.DOE=DOE;
  const rec=id=>RECIPES.find(r=>r.id===id||r.of==='k:'+id),prepara=(id,u,L)=>{const r=rec(id);if(r&&canCook(r))L.push({u,txt:'Preparar '+mi(r.name),fn:()=>V8.faz('preparando',4,()=>cook(r))});};
  /* ---- luta: dez segundos sem ninguém atrás e sem dano ---- */
  let calmo=99,conv=null;const atras=()=>!!(lockTarget&&!lockTarget.dead)||V8.perigo>0||enemies.some(e=>!e.dead&&!e.gone&&!e.prey&&e.zone===player.zone&&(e.state==='chase'||e.alert>=1.5||e.atkT>0||e.slamT>0)&&hyp(e.pos.x-player.pos.x,e.pos.z-player.pos.z)<(e.boss?55:36))||villagers.some(v=>!v.dead&&v.state==='hostile'&&v.zone===player.zone&&hyp(v.pos.x-player.pos.x,v.pos.z-player.pos.z)<26);
  const FOME=25,SEDE=25;
  /* ---- a lista: só o que dá para fazer agora ---- */
  const faz=()=>{const L=[],p=player,p_=(u,txt,fn)=>L.push({u,txt,fn}),it=(u,verbo,k)=>{if(livre(k))p_(u,verbo+' '+mi(nome(k)),usa(k));},f=fogo(),E=A.E,h=p.zone==='vila';
    if(p.bleed>0){it(10,'Usar','c:bandage');if(!tem('c:bandage')&&livre('c:herb'))p_(10,'Usar erva na ferida',usa('c:bandage'));it(11,'Usar','k:prep_panoVerde');it(12,'Usar','k:con_curMel');if(livre('k:st_retalho'))p_(13,'Amarrar com pano',usa('k:st_retalho'));else if(!tem('c:bandage')&&O.roupa()){const r=RECIPES.find(r=>r.e&&r.e.roupa);if(r&&canCook(r))p_(14,'Rasgar roupa em pano',()=>V8.faz('rasgando',2,()=>cook(r)));}}
    if(E.ven>0){const c=O.CERTO[E.tipo]||O.CERTO.comum;it(20,'Usar',c);if(c!=='k:con_antidoto')it(22,'Segurar o veneno com',"k:con_antidoto");it(23,'Beber','k:prep_chaAmarga');if(f&&!tem(c))prepara(c.slice(2),21,L);}
    const gelo=p.cold>82,frio=p.cold>60;if(frio){const u=gelo?30:62;if(f)p_(u,'Aquecer-se',()=>V8.faz('aquecendo as mãos',4,()=>{p.cold=Math.max(0,p.cold-45);p.wet=Math.max(0,p.wet-30);flashPrompt('A mão volta a ser sua, dedo por dedo.');}));it(u+1,'Beber','k:st_tonFrio');it(u+2,'Comer','k:carneAssada');it(u+3,'Beber','k:con_hidromel');it(u+4,'Beber','k:con_aguard');}
    for(const d of p.diseases){const q=DOE[d.id];if(!q)continue;if(livre(q[0]))p_(40,(d.id==='infeccao'?'Usar ':'Tomar ')+mi(nome(q[0])),usa(q[0]));else if(f&&!tem(q[0])){prepara(q[1],41,L);}}
    if(O.imundo()&&O.agua()){const u=villagers.some(v=>!v.dead&&!v.dentro&&v.zone===p.zone&&hyp(v.pos.x-p.pos.x,v.pos.z-p.pos.z)<14)?39:45;p_(u,'Lavar-se',tem('k:st_sabao')?usa('k:st_sabao'):()=>V8.faz('lavando o corpo',6,()=>O.lava(false)));}
    if(p.thirst<SEDE){it(50,'Beber','c:water');if(V8.agua.aqui()===1)p_(51,'Beber da água',()=>V8.agua.bebeDireto(1));it(52,'Beber','k:prep_caldoSalsa');}
    if(p.hunger<FOME){let n=0;for(const k of['k:carneAssada','c:food','k:racao','k:con_carneSeca','k:carneSal','g:fruto','k:con_queijo','k:con_paoBranco','k:con_peixeSalg','k:con_mel'])if(n<3&&livre(k)&&fresco(k)){it(55+n,'Comer',k);n++;}}
    if(p.wet>40){if(f)p_(60,'Secar-se',()=>V8.faz('secando a roupa',5,()=>{p.wet=0;p.cold=Math.max(0,p.cold-15);flashPrompt('O pano estala de seco.');}));
      const o=[...ownedArmors].find(a=>a!==p.armor&&ARMORS[a]&&ARMORS[a].weight==='leve');if(o&&!p.swimming&&!V8.agua.aqui())p_(66,'Trocar de roupa',()=>V8.faz('trocando de roupa',5,()=>{equipArmor(o);p.wet=Math.min(p.wet,15);flashPrompt('Seca. O corpo agradece antes de você.');}));}
    if(p.fatigue>72&&f)p_(70,'Descansar um pouco',()=>{const b=BONFIRES.filter(b=>hyp(b.x-p.pos.x,b.z-p.pos.z)<6)[0];if(b)return restAt(b.x,b.z,b.name);V8.faz('descansando',6,()=>{setDayHour(dayCycle.hour+2);p.fatigue=Math.max(0,p.fatigue-45);p.st=p.maxSt;p.hunger=Math.max(0,p.hunger-7);p.thirst=Math.max(0,p.thirst-9);flashPrompt('Duas horas de olho meio aberto.');});});
    const w=p.weapon,mw=weaponMaxDur(w),dw=(durability[w]??mw)/mw,ma=armorMaxDur(p.armor),da=(armorDur[p.armor]??ma)/ma;
    if(dw<.35||da<.35){const mad=/arco|besta|bordao|clava|lanca|funda/i.test(w),lv=ARMORS[p.armor].weight==='leve',mt=tem('k:st_martelo')&&(tem('k:con_pregos')||tem('k:con_arame'));if(mt&&(dw<.35&&!mad||da<.35&&!lv))p_(75,'Reparar com martelo',usa('k:st_martelo'));if(dw<.35){if(mad)it(76,'Reparar com','k:con_cola');else it(76,'Afiar com','k:con_amolar');}if(da<.35&&lv&&p.armor!=='trapos'){it(77,'Costurar com','k:con_remendo');it(78,'Costurar com','k:con_linha');}if(da<.35&&/malha|camisaMalha|escamas|lamelar/i.test(p.armor))it(77,'Reparar com','k:con_arame');}
    const luz=p.torchOn&&p.torch>0,esc=p.darkness>.45&&!p.lit;if(luz&&p.torch<60||esc){if(!luz&&p.torch>0&&(tem('k:con_isqueiro')||tem('k:con_caixaFogo')||f))p_(80,'Acender tocha',()=>V8.usaTocha());it(81,'Preparar','k:con_tochaPinho');if(!tem('k:con_tochaPinho')){const r=RECIPES.find(r=>r.of==='k:con_tochaPinho');if(r&&canCook(r))p_(82,'Fazer tocha',()=>V8.faz('preparando',3,()=>cook(r)));}}
    /* junto do fogo, o que se pode fazer sem pressa: só ao segurar */
    if(f){const r=rec('carneAssada');if(r&&canCook(r))p_(90,'Assar carne',()=>V8.faz('preparando',5,()=>cook(r)));if(V8.agua.crua()&&p.water>0)p_(91,'Ferver a água',()=>V8.faz('fervendo a água',5,()=>{V8.agua.crua(0);flashPrompt('Borbulhou. Agora presta.');}));p_(92,'Ver receitas',()=>toggleRecipes(true));}
    return L.sort((a,b)=>a.u-b.u);};
  /* ---- a falta, dita uma vez quando o mal começa ---- */
  const FALTA=[['sangue',()=>player.bleed>0,10,14,'Sem curativo. Pano rasgado também segura.'],['veneno',()=>A.E.ven>0,20,23,()=>'Sem antídoto. Isto é '+O.NOMEV[A.E.tipo]+'.'],['gelo',()=>player.cold>82,30,34,'Nada quente à mão. Ache fogo.'],['doente',()=>player.diseases.length>0,40,41,()=>'Doente, e sem o remédio. '+({febre:'Pede branca-de-cova.',infeccao:'Pede pano-verde.',pantano:'Pede salsa-d\'água.',tosse:'Pede fecha-cedo.'}[player.diseases[0].id]||'')],['sede',()=>player.thirst<SEDE,50,52,'Cantil vazio. Rio, poço ou taverna.'],['fome',()=>player.hunger<FOME,55,57,'Nada para comer na mochila.']],dito={};
  const pausa_=()=>calmo<10||!!conv||!!V8.cena||player.dead||V8.carga||(V8.fazendo&&V8.fazendo())||player.healT>0||player.swimming&&!O.agua()||V8.montaria&&V8.montaria.montado;
  let cache=[],tc=0,passa=false,base=null,main=null,resto=[];
  const _ni=nearestInteract;nearestInteract=function(){const b=_ni();if(passa||!started||player.dead)return b;base=b;
    if(pausa_()){main=b;resto=[];return b;}
    const L=cache.filter(q=>q.u<90),g=L[0]&&L[0].u<44?L[0]:null,bon=!b&&player.zone==='vila'&&player.pos.distanceTo(bonfire.position)<3.4?{label:'Descansar na fogueira',fn:()=>{passa=true;try{tryRest();}finally{passa=false;}}}:null,B=b||bon;
    const m=g||(B?null:L[0]);resto=[];if(m&&B)resto.push({txt:B.label,fn:()=>{passa=true;try{tryRest();}finally{passa=false;}}});for(const q of cache)if(q!==m)resto.push(q);
    if(!m){main=b;return b;}if(!m.it)m.it={label:m.txt,fn:m.fn,urg:1,x:player.pos.x,z:player.pos.z,r:9,zone:player.zone};return main=m.it;};
  /* ---- a lista aberta: sem caixa, o foco é uma faixa de luz ---- */
  {const s=document.createElement('style');s.textContent="#v8seg{position:fixed;left:50%;bottom:calc(24% - 30px);transform:translateX(-50%);font:italic 15px Alegreya,serif;color:#cfc3a6;opacity:0;transition:opacity .3s;pointer-events:none;z-index:7;text-shadow:0 1px 3px #000,0 0 6px #000;white-space:nowrap}#v8lista{position:fixed;left:50%;bottom:calc(24% + 44px);transform:translateX(-50%);display:none;flex-direction:column;align-items:center;gap:2px;z-index:8;pointer-events:none;font:20px Alegreya,serif;color:#cdc2a8;text-shadow:0 1px 3px #000,0 0 8px #000}#v8lista.on{display:flex}#v8lista b{font-weight:400;padding:5px 90px;white-space:nowrap;opacity:.78}#v8lista b.f{opacity:1;color:#f4ead2;background:linear-gradient(90deg,transparent,rgba(226,200,140,.26) 30%,rgba(226,200,140,.26) 70%,transparent)}";document.head.appendChild(s);}
  const seg=document.createElement('div'),li=document.createElement('div');seg.id='v8seg';li.id='v8lista';document.body.append(seg,li);
  let ab=null,foco=0,px=0,pz=0,tm=0,foi=0;const abre=()=>{if(!resto.length)return;ab=resto.slice(0,7);foco=0;px=player.pos.x;pz=player.pos.z;des();},fecha=()=>{ab=null;li.classList.remove('on');},des=()=>{li.innerHTML=ab.map((q,i)=>'<b class="'+(i===foco?'f':'')+'">'+q.txt+'</b>').join('');li.classList.add('on');};
  const M=V8.menuE={lista:()=>cache,resto:()=>resto,main:()=>main,aberto:()=>!!ab,calmo:v=>v===undefined?calmo:calmo=v,conv:()=>conv,falta:()=>FALTA.filter(q=>q[1]()&&!cache.some(c=>c.u>=q[2]&&c.u<=q[3])).map(q=>q[0]),agora:()=>{tc=0;atualiza();nearestInteract();return M;},
    tecla(id,rep){if(!ab)return false;if(id==='interagir'){if(!rep){const q=ab[foco];fecha();foi=1;q.fn();}return true;}if(id==='tocha'||id==='cintoAnt'||id==='curar'||id==='cintoProx'){foco=(foco+(id==='curar'||id==='cintoProx'?1:-1)+ab.length)%ab.length;des();return true;}fecha();return id==='pausa';},
    desce(rep){if(rep)return;foi=0;if(!resto.length){foi=1;return tryRest();}clearTimeout(tm);tm=setTimeout(()=>{if(foi)return;foi=1;if(started&&!player.dead&&!V8.tela()&&!pausa_())abre();},380);},
    sobe(){clearTimeout(tm);if(foi)return;foi=1;if(started&&!player.dead&&!V8.tela())tryRest();}};
  const atualiza=()=>{cache=pausa_()?[]:faz();};
  {const o=V8.tickWorld;V8.tickWorld=function(dt){o(dt);if(!started||player.dead){if(ab)fecha();return;}
    if((tc-=dt)<0){tc=.25;calmo=atras()?0:calmo+.25;if(performance.now()-(O.golpe||-1e9)<400)calmo=0;const T=V8.tela();if(T&&(T.id==='dlgTree'||T.id==='market'))conv={x:player.pos.x,z:player.pos.z};else if(conv&&!T&&hyp(conv.x-player.pos.x,conv.z-player.pos.z)>3)conv=null;atualiza();
      for(const q of FALTA){if(!q[1]()){dito[q[0]]=0;continue;}if(dito[q[0]]||pausa_())continue;dito[q[0]]=1;if(!cache.some(c=>c.u>=q[2]&&c.u<=q[3]))flashPrompt(typeof q[4]==='function'?q[4]():q[4]);}
      const v=!ab&&resto.length&&main&&!V8.tela()&&!pausa_()&&!V8.semHud;seg.style.opacity=v&&+document.getElementById('prompt').style.opacity>0?1:0;if(v)seg.textContent='segure para mais '+(resto.length===1?'uma':Math.min(7,resto.length));}
    if(ab&&(hyp(px-player.pos.x,pz-player.pos.z)>.8||V8.tela()||pausa_()))fecha();};}
  {const a=V8.applyExtra;V8.applyExtra=v=>{a(v);calmo=99;conv=null;for(const k in dito)dito[k]=0;fecha();};}
}
