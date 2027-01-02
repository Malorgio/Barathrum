/* ---------- PAUSA, CADERNO E CONVERSA (Felipe, aprovadas em 01/01/2027) ----------
   Protótipos 10, 11 e 12 em previas/interface-total/prototipos.
   Pausa: o menu fica à esquerda e não some; Ajustes e Teclas abrem ao lado. Sem Mapa no menu (Felipe, 30/12): ele está nas abas.
   Caderno: o que li, gente, bichos e preços, que antes eram duas telas e um rodapé. J e N abrem aqui.
   Conversa: a fala em cima, as respostas logo embaixo, com número. */
telasPausa:{
  const $=id=>document.getElementById(id),t=V8.telaItens,cfg=V8.cmd,P0=V8.cmdPadrao;if(!t||!cfg||!P0){console.warn('pausa sem base');break telasPausa;}
  const {esc,folhas}=t,pe=L=>'<div class="pe">'+L.map(([k,x])=>'<span><kbd>'+k+'</kbd>'+x+'</span>').join('')+'</div>',aberta=id=>$(id).classList.contains('open');
  const sn=v=>v?'sim':'não',cem=v=>String(Math.round(v*100)),por=(o,k)=>v=>{o[k]=v;},bol=(o,k)=>v=>{o[k]=!!v;};

  /* ================= AJUSTES ================= [nome, o que faz, lê, põe, de, até, passo, como se escreve, padrão] */
  const QL=['auto','m1','baixa','media','alta'],QN=['automática','para o M1','baixa','média','alta'],MD=['imersivo','padrao','expandido'],MN=['o mínimo','o comum','tudo'],mix=k=>()=>V8.volumeDe(k),pm=k=>v=>V8.poeVolume(k,v),S=settings,G=()=>cfg.segura;
  const AB=[['som','Som',[
      ['Volume geral','Baixa ou levanta tudo de uma vez.',()=>S.volume,por(S,'volume'),0,1,.05,cem,.85],
      ['Música','Não mexe no vento nem no golpe.',()=>S.musica??.8,por(S,'musica'),0,1,.05,cem,.8],
      ['Vento, água e mata','O que soa em volta, sem ameaça.',mix('ambiente'),pm('ambiente'),0,1,.05,cem,1],
      ['Passos e golpes','O seu corpo, o ferro e as coisas que você toca.',mix('efeito'),pm('efeito'),0,1,.05,cem,1],
      ['Som por escrito','Uivo, passo e direção viram palavra na tela.',()=>S.soundCaptions!==false?1:0,bol(S,'soundCaptions'),0,1,1,sn,1]]],
    ['imagem','Imagem',[
      ['Qualidade','A automática se ajusta sozinha para o computador não esquentar.',()=>Math.max(0,QL.indexOf(S.quality)),v=>{S.quality=QL[v];applyQuality();},0,4,1,v=>QN[v],0],
      ['Campo de visão','Mais largo mostra mais e aproxima menos.',()=>cfg.fov,por(cfg,'fov'),50,80,1,v=>v+' graus',60],
      ['Câmera','A tecla '+V8.tecla('pessoa')+' também troca durante o jogo.',()=>V8.fpOn?0:cfg.vista==='ave'?2:1,v=>V8.poeVista([1,3,'ave'][v]),0,2,1,v=>['primeira pessoa','terceira pessoa','de cima'][v],1],
      ['Distância em terceira pessoa','O quanto a câmera fica atrás de você.',()=>cfg.dist,por(cfg,'dist'),3.2,8.5,.1,v=>v.toFixed(1).replace('.',',')+' m',5.6],
      ['Distância vista de cima','A roda do mouse também muda.',()=>cfg.distAve,por(cfg,'distAve'),7,24,.5,v=>String(v).replace('.',',')+' m',14],
      ['Reduzir movimento','Menos tremor, sem ondas nem pulsos.',()=>S.reduceMotion?1:0,bol(S,'reduceMotion'),0,1,1,sn,0]]],
    ['mouse','Mouse',[
      ['Velocidade','O quanto a câmera gira com o mouse.',()=>S.sens,por(S,'sens'),.3,2.4,.05,cem,1],
      ['Para os lados','Só o giro na horizontal.',()=>cfg.sensX,por(cfg,'sensX'),.4,2,.05,cem,1],
      ['Para cima e para baixo','Só o giro na vertical.',()=>cfg.sensY,por(cfg,'sensY'),.4,2,.05,cem,1],
      ['Inverter os lados','',()=>cfg.invX?1:0,bol(cfg,'invX'),0,1,1,sn,0],
      ['Inverter cima e baixo','',()=>S.invertY?1:0,bol(S,'invertY'),0,1,1,sn,0],
      ['Suavizar','Amacia o giro e atrasa um pouco a resposta.',()=>cfg.suave,por(cfg,'suave'),0,1,.05,cem,P0.suave],
      ['Acelerar com a mão','Gesto rápido gira mais do que gesto lento.',()=>cfg.acel?1:0,bol(cfg,'acel'),0,1,1,sn,0]]],
    ['jogo','Jogo',[
      ['Segurar para correr','Desligado, um toque liga e outro desliga.',()=>G().correr?1:0,v=>{G().correr=!!v;},0,1,1,sn,1],
      ['Segurar o escudo','Desligado, um toque levanta e outro baixa.',()=>G().bloquear?1:0,v=>{G().bloquear=!!v;},0,1,1,sn,1],
      ['Segurar para mirar','Arco, besta e funda.',()=>G().mirar?1:0,v=>{G().mirar=!!v;},0,1,1,sn,1],
      ['Segurar para agachar','Desligado, um toque agacha e outro levanta.',()=>G().agachar?1:0,v=>{G().agachar=!!v;},0,1,1,sn,0],
      ['Esquivar com dois toques','Dois toques na direção rolam para lá.',()=>cfg.duplo?1:0,bol(cfg,'duplo'),0,1,1,sn,0],
      ['Tempo entre os dois toques','Mais longo aceita toques mais lentos.',()=>cfg.janela,por(cfg,'janela'),160,450,10,v=>v+' ms',260],
      ['Ajuda de direção no golpe','O corpo se vira para quem está ao alcance.',()=>cfg.assist?1:0,bol(cfg,'assist'),0,1,1,sn,1],
      ['Segurar no lugar de acertar o tempo','Correntes e gestos: basta manter a tecla.',()=>G().tempo?1:0,v=>{G().tempo=!!v;},0,1,1,sn,0],
      ['Folga na hora certa','Maior dá mais tempo para apertar.',()=>cfg.folga,por(cfg,'folga'),1,3,.1,v=>v.toFixed(1).replace('.',',')+' vezes',1]]],
    ['leitura','Leitura',[
      ['O que aparece na tela','O mínimo só mostra o que pede socorro.',()=>Math.max(0,MD.indexOf(S.hudMode)),v=>{S.hudMode=MD[v];},0,2,1,v=>MN[v],1],
      ['Tamanho','Letras e desenhos durante o jogo.',()=>S.uiScale||1,por(S,'uiScale'),.8,1.5,.05,cem,1],
      ['Força','Mais baixa deixa o mundo na frente.',()=>S.hudOpacity??1,por(S,'hudOpacity'),.3,1,.05,cem,1],
      ['Contraste alto','Fundo preto atrás das letras.',()=>S.contrast?1:0,bol(S,'contrast'),0,1,1,sn,0],
      ['Números de dano','O valor do golpe sobe do corpo.',()=>S.dmgNum?1:0,bol(S,'dmgNum'),0,1,1,sn,1]]]];
  const guarda=()=>{persistSettings();V8.cmdGrava();V8.aplicaHud&&V8.aplicaHud();};

  /* ================= PAUSA ================= */
  const pa=$('v8pausa');let aba='som',cat=0,OP={},certo=false;
  const MENU=[['cont','Continuar'],['equi','Equipamento'],['ajus','Ajustes'],['tecl','Teclas'],['sair','Sair']];
  const moldura=(on,dir,pes)=>{const lugar=V8.destino?V8.destino(player.zone,player.pos.x,player.pos.z)[0]:'';
    pa.innerHTML='<div class="tl pz"><h2>Pausa</h2><div class="lu">'+esc(V8.maiu(lugar||''))+'<br><span class="'+(OP.pode?'':'mau')+'">'+esc(OP.aviso)+'</span></div><div class="mn">'+MENU.map(([k,n])=>'<button class="ln'+(k===on?' s':'')+'" data-m="'+k+'">'+(k==='sair'&&certo?'Sair mesmo assim':n)+'</button>').join('')+'</div>'+dir+pe(pes)+'</div>';return pa.firstElementChild;};
  const menu=k=>{if(k==='cont')return OP.fecha();if(k==='equi'){OP.fecha();return setTimeout(()=>toggleEquip(true),60);}if(k==='ajus')return ajustes(true);if(k==='tecl')return V8.abreComandos();
    if(saveGame()!==false||certo){location.reload();return;}certo=true;OP.pode=false;OP.aviso='Aqui o jogo não guarda. Sair perde o que você fez'+(V8.desdeSave&&V8.desdeSave()?' desde o último save, '+V8.desdeSave():'')+'.';raiz('sair');};
  pa.addEventListener('click',e=>{const b=e.target.closest('.pz [data-m]');if(b)menu(b.dataset.m);});
  pa.addEventListener('pointerover',e=>{const b=e.target.closest('.pz:not(.dir) [data-m]');if(b)b.focus({preventScroll:true});});
  const raiz=foco=>{const m=moldura(null,'',[['↑ ↓','escolher'],['Enter','abrir'],['Esc','voltar ao jogo']]);m.querySelector('[data-m="'+(foco||'cont')+'"]').focus({preventScroll:true});};
  let veio='cont';
  V8.montaPausa=(x,o)=>{const pode=saveGame()!==false,d=V8.desdeSave&&V8.desdeSave();certo=false;OP={fecha:o.fecha,pode,aviso:pode?'salvo agora':'aqui o jogo não guarda'+(d?'; último save '+d:'')};const f=veio;veio='cont';raiz(f);};
  function ajustes(foca){V8.pausa=true;pa.classList.add('open');pa.dataset.sub=1;veio='ajus';const A=AB.find(a=>a[0]===aba);
    const m=moldura('ajus','<div class="ab">'+AB.map(a=>'<button data-g="'+a[0]+'" class="'+(a[0]===aba?'on':'')+'">'+a[1]+'</button>').join('')+'</div><div class="aj">'+A[2].map((q,i)=>'<label class="ln" data-i="'+i+'"><b>'+esc(q[0])+'</b><input type="range" min="'+q[4]+'" max="'+q[5]+'" step="'+q[6]+'" aria-label="'+esc(q[0])+'"'+(q[7]===sn?' class="sn"':'')+'><output></output></label>').join('')+'</div><div class="dz"></div>',[['← →','mudar'],['Q E','trocar de aba'],['R','voltar ao padrão'],['Esc','voltar']]);m.classList.add('dir');
    m.querySelectorAll('.aj .ln').forEach((r,i)=>{const q=A[2][i],n=r.querySelector('input'),o=r.querySelector('output'),pin=()=>{const v=+n.value,x=q[7](v);o.textContent=x;n.setAttribute('aria-valuetext',x);n.style.setProperty('--p',(v-q[4])/(q[5]-q[4])*100+'%');},diz=()=>{m.querySelector('.dz').textContent=q[1];m.querySelectorAll('.aj .s').forEach(e=>e.classList.remove('s'));r.classList.add('s');};
      n.value=q[2]();pin();n.oninput=()=>{q[3](+n.value);pin();guarda();};n.onfocus=diz;r.onpointerenter=()=>n.focus({preventScroll:true});
      if(q[7]===sn){const vira=()=>{n.value=+n.value?0:1;n.oninput();};r.onclick=e=>{e.preventDefault();vira();};n.addEventListener('keydown',e=>{if(e.code==='Enter'||e.code==='Space'){e.preventDefault();e.stopPropagation();vira();}});}});
    m.querySelector('.ab').onclick=e=>{const b=e.target.closest('[data-g]');if(b){aba=b.dataset.g;ajustes(true);}};if(foca)m.querySelector('.aj input').focus({preventScroll:true});}
  V8.montaAjustes=()=>ajustes(true);V8.abreAjustes=k=>{if(k)aba=k;ajustes(true);};

  /* ================= TECLAS ================= a captura e as trocas continuam em 70-comandos */
  const CT=[['Movimento',['Movimento']],['Combate',['Combate']],['Mundo',['Mundo']],['Telas',['Câmera','Telas']]];
  V8.telaTeclas=q=>{const{A,vinc,nome,capt,aviso,pad}=q,era=document.activeElement,foco=era&&pa.contains(era)&&era.dataset.b?'[data-b="'+era.dataset.b+'"][data-i="'+era.dataset.i+'"]':'';veio='tecl';if(!OP.fecha)OP={fecha:()=>V8.abrePausa(false),pode:true,aviso:''};if(capt){const k=CT.findIndex(c=>c[1].includes(A.find(a=>a[0]===capt.id)[1]));if(k>=0)cat=k;}
    const bt=(id,i,n)=>{const c=vinc(id)[i],p=capt&&capt.id===id&&capt.i===i;return'<button class="tc'+(p?' c':c?'':' v')+'" data-b="'+id+'" data-i="'+i+'" aria-label="'+esc(n)+(i?', outra tecla':'')+'">'+(p?'aperte':esc(nome(c)))+'</button>';};
    const m=moldura('tecl','<div class="ab">'+CT.map((c,i)=>'<button data-g="'+i+'" class="'+(i===cat?'on':'')+'">'+c[0]+'</button>').join('')+'</div><div class="tk"><div class="ct"><span></span><span>tecla</span><span>outra</span><span>controle</span></div>'+A.filter(a=>CT[cat][1].includes(a[1])).map(a=>'<div class="ln"'+(a[3]?' title="'+esc(a[3])+'"':'')+'><b>'+esc(a[2])+'</b>'+bt(a[0],0,a[2])+bt(a[0],1,a[2])+'<i>'+esc(pad[a[0]]||'')+'</i></div>').join('')+'</div><div class="dz" id="v8av" role="status">'+esc(aviso)+'</div>',[['Enter','trocar a tecla'],['Q E','trocar de aba'],['R','teclas de fábrica'],['Esc','voltar']]);m.classList.add('dir');
    m.querySelector('.ab').onclick=e=>{const b=e.target.closest('[data-g]');if(b){cat=+b.dataset.g;q.limpa();V8.abreComandos();}};m.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>q.pega(b.dataset.b,+b.dataset.i));
    const f=foco&&m.querySelector(foco)||m.querySelector('.tc');f.focus({preventScroll:true});};
  V8.teclas.push(e=>{if(!V8.pausa||!pa.dataset.sub||document.querySelector('.v8conf'))return false;const c=e.code,d=c==='KeyE'?1:c==='KeyQ'?-1:0,tec=!!pa.querySelector('.tk');
    if(d){if(e.repeat)return true;if(tec){cat=(cat+d+CT.length)%CT.length;V8.limpaAviso&&V8.limpaAviso();pa.querySelector('.tk').remove();V8.abreComandos();}else{const i=AB.findIndex(a=>a[0]===aba);aba=AB[(i+d+AB.length)%AB.length][0];ajustes(true);}return true;}
    if(c==='KeyR'){if(!e.repeat){if(tec)V8.teclasDeFabrica();else{const i=(pa.querySelector('.aj .s')||{dataset:{i:0}}).dataset.i;for(const q of AB.find(a=>a[0]===aba)[2])q[3](q[8]);guarda();ajustes(false);pa.querySelector('.aj [data-i="'+i+'"] input').focus({preventScroll:true});}}return true;}return false;});

  /* ================= CADERNO ================= */
  const PG=[['li','O que li'],['gente','Gente'],['bichos','Bichos'],['precos','Preços']],POR=12,VZ={li:'Nada lido ainda. Livros, pedras e gente velha contam.',gente:'Você ainda não sabe o nome de ninguém. Fale com as pessoas.',bichos:'Você ainda não conhece nenhum bicho. Observe de longe, ouça, sobreviva.',precos:'Nenhum preço visto. Olhe as bancas de Aldermere e de Salmoura.'};
  const MERC={peixe:'Peixe',sal:'Sal',lenha:'Lenha',minerio:'Minério',ervaMercado:'Erva'},GR=['','visto de longe','observado','enfrentado','conhecido'],ha=d=>{const n=Math.max(0,gameDay-d);return n?'há '+n+(n>1?' dias':' dia'):'hoje';};
  let pg='li',it=null,folha=0,LS=[],puxou=false;
  const _tb=toggleBestiary;
  const lista={li:()=>[...[...loreFound].filter(k=>LORE[k]).map(k=>({k:'f:'+k,n:LORE[k].t,r:''})),...[...(V8.lidos||[])].filter(k=>V8.livros[k]).map(k=>({k:'b:'+k,n:V8.livros[k][0],r:'livro'}))],
    gente:()=>Object.keys(V8.GENTE).filter(id=>V8.mem[id]&&(V8.mem[id].c||V8.mem[id].ouvi)).sort((a,b)=>V8.mem[b].c-V8.mem[a].c||V8.GENTE[a].n.localeCompare(V8.GENTE[b].n)).map(id=>{const p=V8.GENTE[id];return{k:id,n:p.n,r:V8.mem[id].c?p.o.split(',')[0]:'só de nome'};}),
    bichos:()=>V8.BEST_LIS.flatMap(([g,L])=>L.map(k=>{const X=V8.bestExtra&&V8.bestExtra(k);if(X)return X.oculto||!X.grau?null:{k,n:X.nome,r:'planta, '+X.rot};const q=V8.grauBicho(k);return q?{k,n:V8.FICHAS[k][0],r:GR[q]}:null;}).filter(Boolean)),
    precos:()=>Object.keys(V8.precosVistos||{}).filter(q=>Object.keys(V8.precosVistos[q].p).length).map(q=>({k:q,n:q,r:'visto '+ha(V8.precosVistos[q].d)}))};
  const folhaDe=()=>{const k=it;if(!k)return'';if(pg==='li'){const q=k.slice(2);if(k[0]==='f')return'<h3>'+esc(LORE[q].t)+'</h3><hr><p>'+esc(LORE[q].x)+'</p>';const L=V8.livros[q];return'<h3>'+esc(L[0])+'</h3><div class="sb">'+esc(V8.maiu(L[1]))+'</div><hr><p class="lo">'+esc(String(Array.isArray(L[2])?L[2][0]:'').split('\n')[0].slice(0,260))+'</p><div class="bts"><button class="bt" data-l="'+q+'">Ler de novo</button></div>';}
    if(pg==='gente'){const p=V8.GENTE[k],m=V8.mem[k];if(!m.c)return'<h3>'+esc(p.n)+'</h3><div class="sb">Você só ouviu falar</div><hr><p>Dizem: '+esc(p.c)+'.</p>';const G=V8.GENTE,nom=q=>G[q]?(V8.mem[q]&&V8.mem[q].c?G[q].n:G[q].c):(V8.MORTOS[q]||[q])[0],R=Object.keys(p.r||{});
      return'<h3>'+esc(p.n)+'</h3><div class="sb">'+esc(V8.maiu((p.a&&!/^sem nome/.test(p.a)?p.a+(p.a.toLowerCase().includes(p.o.toLowerCase())?'':', '+p.o):p.o)))+'</div><hr><p>'+(p.m==='nenhuma'?'Não tem casa.':'Mora: '+esc(p.m)+'.')+(m.m?' Morreu.':'')+'</p>'+(R.length?'<div class="rt">'+R.slice(0,5).map(q=>'<div><b>'+esc(V8.maiu(nom(q)))+'</b><span>'+esc(p.r[q])+'</span></div>').join('')+'</div>':'')+(m.f.length?'<p class="sb">Lembra que você '+esc(m.f.slice(0,2).map(f=>f[0]).join('; '))+'.</p>':'')+(m.s?'<p class="lo">“'+esc(p.g[1])+'”</p>':'');}
    if(pg==='bichos')return'<div class="bx"></div>';
    const V=V8.precosVistos[k];return'<h3>'+esc(k)+'</h3><div class="sb">Preços que você viu</div><hr><div class="rt pr">'+Object.keys(V.p).map(q=>{const[v,c,d]=V.p[q];return'<div><span class="im">'+V8.img('g:'+q)+'</span><b>'+(MERC[q]||q)+'</b><span>'+(c?'pagam ':'custa ')+v+(gameDay>d?', '+ha(d):'')+'</span></div>';}).join('')+'</div>';};
  const pinta=foca=>{const box=$('journalBox');LS=lista[pg]();if(!LS.some(q=>q.k===it)){it=(LS[0]||{}).k||null;folha=0;}const tot=Math.max(1,Math.ceil(LS.length/POR));folha=Math.min(folha,tot-1);const V=LS.slice(folha*POR,(folha+1)*POR);
    box.innerHTML='<div class="tl cad">'+V8.abasTela.html('caderno')+'<div class="ab">'+PG.map(([k,n])=>'<button data-g="'+k+'" class="'+(k===pg?'on':'')+'">'+n+'</button>').join('')+'</div><div class="rl">'+V.map(q=>'<button class="ln'+(q.k===it?' s':'')+'" data-r="'+esc(q.k)+'"><b>'+esc(q.n)+'</b><i>'+esc(q.r)+'</i></button>').join('')+'</div>'+(V.length?'':'<div class="vazio">'+VZ[pg]+'</div>')+folhas(folha,tot)+(it?'<div class="fi">'+folhaDe()+'</div>':'')+pe([['← →','trocar de página'],['Q E','trocar de aba'],['Esc','voltar']])+'</div><div id="journalList" hidden></div><button id="journalClose" hidden></button>';
    $('journalClose').onclick=()=>toggleJournal(false);if(pg==='bichos'&&it)V8.fichaBicho(it,box.querySelector('.bx'));const m=box.firstElementChild;
    m.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.ab)V8.abasTela.vai(d.ab);else if(d.g)vaiPg(d.g);else if(d.p)vira(+d.p);else if(d.l){toggleJournal(false);V8.livro(d.l);}else if(d.r&&d.r!==it){it=d.r;pinta(true);}};
    m.addEventListener('focusin',e=>{const n=e.target.closest('.ln');if(n&&n.dataset.r!==it&&n.matches(':focus-visible')){it=n.dataset.r;pinta(true);}});
    m.onwheel=e=>{if(Math.abs(e.deltaY)<8||performance.now()-(box.__w||0)<220)return;box.__w=performance.now();vira(Math.sign(e.deltaY));};if(foca){const s=m.querySelector('.ln.s')||m.querySelector('.ab .on');s.focus({preventScroll:true});}};
  const vira=d=>{const tot=Math.ceil(LS.length/POR),p=Math.max(0,Math.min(tot-1,folha+d));if(p!==folha){folha=p;it=LS[p*POR].k;pinta(true);}};
  const vaiPg=k=>{pg=k;it=null;folha=0;if(k==='bichos'&&!puxou){puxou=true;/* as gravuras da luta chegam num pacote à parte, chamado pelo bestiário antigo */try{_tb(true);_tb(false);}catch(e){}$('bestGrid').innerHTML='';setTimeout(()=>{if(aberta('journal')&&pg==='bichos')pinta(true);},1500);}pinta(true);};
  toggleJournal=function(f){const el=$('journal'),on=f!==undefined?f:!el.classList.contains('open');if(on===el.classList.contains('open'))return;el.classList.toggle('open',on);if(on)vaiPg(pg);};
  toggleBestiary=V8.abreBestiario=function(f){const on=f!==undefined?f:!(aberta('journal')&&pg==='bichos');if(!on){if(aberta('journal')&&pg==='bichos')toggleJournal(false);return;}if(aberta('journal'))vaiPg('bichos');else{pg='bichos';toggleJournal(true);}};
  V8.teclas.push(e=>{if(!aberta('journal')||V8.pausa||document.querySelector('.v8conf'))return false;const c=e.code,i=PG.findIndex(p=>p[0]===pg);if(c==='ArrowLeft'||c==='ArrowRight'){if(!e.repeat)vaiPg(PG[(i+(c==='ArrowRight'?1:PG.length-1))%PG.length][0]);return true;}if(c==='PageDown'||c==='PageUp'){vira(c==='PageDown'?1:-1);return true;}if(V8.idDe(c)==='bestiario'){if(!e.repeat)toggleBestiary();return true;}return false;});
  V8.caderno={vai:vaiPg,pg:()=>pg,lista:()=>LS};

  /* o mapa ganha as mesmas abas */
  {const M=$('map'),d=document.createElement('div');d.className='tl mpa';M.appendChild(d);const bota=()=>{if(M.classList.contains('open'))d.innerHTML=V8.abasTela.html('mapa');};new MutationObserver(bota).observe(M,{attributes:true,attributeFilter:['class']});d.onclick=e=>{const b=e.target.closest('[data-ab]');e.stopPropagation();if(b)V8.abasTela.vai(b.dataset.ab);};d.onpointerdown=e=>e.stopPropagation();}

  /* ================= CONVERSA ================= */
  {const D=$('dlgTree'),p=document.createElement('div');p.className='dpe';p.innerHTML='<span><kbd>1 a 9</kbd>responder</span><span><kbd>Esc</kbd>ir embora</span>';D.appendChild(p);}

  const css=document.createElement('style');css.id='telas-pausa-caderno';css.textContent=`
html body #v8pausa:has(.pz){padding:0!important;align-items:center!important;justify-content:center!important;background:linear-gradient(90deg,rgba(7,6,5,.82),rgba(7,6,5,.66))!important;-webkit-backdrop-filter:blur(9px) brightness(.55) saturate(.65)!important;backdrop-filter:blur(9px) brightness(.55) saturate(.65)!important}html body #v8pausa:has(.pz)::before,html body #v8pausa:has(.pz)::after{display:none!important}
html body #v8pausa .tl.pz h2{left:131px;top:170px;margin:0!important;padding:0!important;border:0!important}html body #v8pausa .tl.pz h2::after{display:none!important}.tl.pz .lu{left:131px;top:222px;width:340px;color:var(--n-t2)}.tl.pz .mn{left:131px;top:300px;width:300px}
html body .tl.pz .ln{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:18px;width:100%;border-bottom:1px solid rgba(206,178,126,.12);color:#d9cfba;cursor:pointer}html body .tl.pz .mn .ln{height:54px;padding:0 14px;font:400 22px/28px var(--b-f-serif)}html body .tl.pz .mn .ln:is(.s,:focus,:focus-visible,:hover){color:#f8efdb;background:linear-gradient(90deg,rgba(190,140,74,.3),rgba(190,140,74,.04))}html body .tl.pz.dir .mn .ln:not(.s):not(:hover):not(:focus-visible){color:var(--n-t3);background:none}
html body .tl.pz .ab{left:560px;right:auto;top:176px}html body .tl.pz .pe{left:131px}html body .tl.pz.dir .pe{left:560px}.tl.pz :is(.aj,.tk){left:560px;top:230px;width:749px}.tl.pz .dz{left:560px;top:816px;width:749px;height:34px;color:var(--n-t2)}
html body .tl.pz .aj .ln{height:52px;padding:0 14px}html body .tl.pz .aj .ln b{flex:1;font:400 19px/24px var(--b-f-serif)}html body .tl.pz .aj .ln.s{color:#f8efdb;background:linear-gradient(90deg,rgba(190,140,74,.3),rgba(190,140,74,.04))}.tl.pz .aj output{width:130px;text-align:right;font-size:18px;color:var(--n-claro)}
html body .tl.pz .aj input{all:unset;box-sizing:border-box;-webkit-appearance:none;appearance:none;width:180px;height:30px;cursor:pointer;background:linear-gradient(90deg,#8a6234,#dcb878 var(--p,50%),rgba(206,178,126,.18) var(--p,50%)) center/100% 4px no-repeat}html body .tl.pz .aj input::-webkit-slider-thumb{-webkit-appearance:none;width:4px;height:16px;background:#f0dfb9}html body .tl.pz .aj input.sn{opacity:0;pointer-events:none}
html body .tl.pz .tk .ln{cursor:default;height:46px;padding:0 14px;gap:12px}html body .tl.pz .tk .ln:focus-within{background:linear-gradient(90deg,rgba(190,140,74,.2),rgba(190,140,74,.03))}html body .tl.pz .tk .ln b{flex:1;font:400 17.5px/21px var(--b-f-serif)}html body .tl.pz .tk .ln i{width:104px;font-style:normal;font-size:15px;color:var(--n-t2);text-align:right}
html body .tl.pz .tk .ct{position:static;width:auto;display:flex;justify-content:flex-start;gap:12px;padding:0 14px;height:24px;font-size:15px;line-height:20px;color:var(--n-t3)}.tl.pz .tk .ct span:first-child{flex:1}.tl.pz .tk .ct span:nth-child(2),.tl.pz .tk .ct span:nth-child(3){width:128px;text-align:center}.tl.pz .tk .ct span:last-child{width:104px;text-align:right}
html body .tl.pz .tc{all:unset;box-sizing:border-box;cursor:pointer;width:128px;height:32px;text-align:center;font:600 14px/32px var(--b-f-num);color:#e6dabf;background:rgba(12,10,8,.55);box-shadow:inset 0 0 0 1px rgba(206,178,126,.28);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}html body .tl.pz .tc.v{color:var(--n-off);box-shadow:inset 0 0 0 1px rgba(206,178,126,.1)}html body .tl.pz .tc:is(:hover,:focus,:focus-visible){box-shadow:inset 0 0 0 2px #f0dfb9}html body .tl.pz .tc.c{color:#f7c78b;box-shadow:inset 0 0 0 2px #c9784a}
html body .tl.pz #v8av button{all:unset;cursor:pointer;margin-left:18px;color:#e5c98f;border-bottom:1px solid rgba(229,201,143,.5)}html body .tl.pz #v8av button:is(:hover,:focus,:focus-visible){color:#fff8e6}
html body .tl.cad .cab{left:131px}html body .tl.cad .ab{left:131px;right:auto;top:125px;gap:34px}.tl.cad .rl{top:178px}html body .tl.cad .rl .ln{height:45px}.tl.cad .vazio{top:178px;padding-top:180px}html body .tl.cad .fi{align-items:stretch;text-align:left;padding:30px 44px 92px}html body .tl.cad .fi h3{margin:0!important;font-size:32px!important;line-height:38px!important}.tl.cad .sb{margin-top:5px;color:var(--n-t2)}html body .tl.cad .fi p{margin:18px 0 0;font:400 19px/28px var(--b-f-serif)!important;color:var(--n-osso)}html body .tl.cad .fi p.sb{font-size:17px!important;color:var(--n-t2)}html body .tl.cad .fi p.lo{font-style:italic!important;color:var(--n-t2)}
.tl.cad .rt{margin-top:20px}.tl.cad .rt>div{display:flex;justify-content:space-between;align-items:center;gap:20px;min-height:44px;padding:5px 0;border-bottom:1px solid rgba(206,178,126,.12)}.tl.cad .rt b{font-weight:400;font-size:18px;color:var(--n-claro);white-space:nowrap}.tl.cad .rt span{text-align:right;font-size:16px;line-height:20px;color:var(--n-t2)}.tl.cad .pr .im{width:40px;height:40px;flex:none}.tl.cad .pr .im img{width:100%;height:100%;object-fit:contain;filter:brightness(1.15)}.tl.cad .pr b{flex:1}
.tl.cad .bx img{float:right;width:190px;height:190px;object-fit:contain;margin:-6px -14px 4px 12px}.tl.cad .bx img.v{filter:brightness(0);opacity:.8}.tl.cad .bx .g{margin-top:5px;color:var(--n-t2)}.tl.cad .bx dl{margin:14px 0 0}.tl.cad .bx dt{margin-top:11px;font-size:15px;line-height:18px;color:var(--n-t3)}.tl.cad .bx dd{margin:0;font-size:17.5px;line-height:23px;color:var(--n-osso)}.tl.cad .bx dd.x{font-style:italic;color:var(--n-t3)}.tl.cad .bx q{display:block;margin-top:14px;font-style:italic;color:var(--n-t2)}
html body #map .tl.mpa{position:fixed!important;left:0;top:0;height:0;z-index:3}html body #map .tl.mpa .cab{top:5px}
html body #dlgTree.open{display:flex!important;flex-direction:column;align-items:center;justify-content:flex-end;padding:0 0 calc(54px*var(--b-escala,1))!important}html body #dlgTree::before{height:64vh!important;background:linear-gradient(transparent,rgba(6,5,4,.88) 62%)!important}html body #dlgTree>*{position:relative!important}html body #dlgTree #dlgTreeName,html body #dlgTree #dlgTreeText{inset:auto!important;padding:0!important;width:calc(780px*var(--b-escala,1))!important;max-width:88vw!important;text-align:center!important}
html body #dlgTree #dlgTreeName{font:400 calc(18px*var(--b-escala,1))/1.3 var(--b-f-serif)!important;letter-spacing:0!important;text-transform:none!important;color:#e5c98f!important;margin-bottom:8px!important}html body #dlgTree #dlgTreeText{font:400 calc(25px*var(--b-escala,1))/1.36 var(--b-f-serif)!important;color:#f4ecdb!important;text-wrap:balance}
html body #dlgTree #dlgTreeChoices{inset:auto!important;transform:none!important;width:calc(560px*var(--b-escala,1))!important;max-width:88vw!important;max-height:46vh;overflow:auto;scrollbar-width:none;margin:calc(26px*var(--b-escala,1)) 0 0!important;padding:0!important;background:none!important;-webkit-mask:none!important;mask:none!important;gap:0!important;counter-reset:r}
html body #dlgTree #dlgTreeChoices .dlgChoice{counter-increment:r;display:flex!important;align-items:center;gap:14px;width:100%;box-sizing:border-box;flex:none;min-height:calc(44px*var(--b-escala,1))!important;padding:4px 14px!important;font:400 calc(20px*var(--b-escala,1))/1.25 var(--b-f-serif)!important;color:#d9cfba!important;border-bottom:1px solid rgba(206,178,126,.14)!important}html body #dlgTree #dlgTreeChoices .dlgChoice::before{content:counter(r)!important;display:block!important;position:static!important;width:16px!important;height:auto!important;margin:0!important;background:none!important;font:600 calc(15px*var(--b-escala,1))/1 var(--b-f-num);color:#c9bea8}
html body #dlgTree #dlgTreeChoices .dlgChoice:is(:hover,:focus,:focus-visible,.sel){color:#f8efdb!important;background:linear-gradient(90deg,rgba(190,140,74,.3),rgba(190,140,74,.04))!important}
html body #dlgTree .dpe{position:absolute!important;bottom:calc(14px*var(--b-escala,1));display:flex;gap:26px;font:400 calc(15.5px*var(--b-escala,1))/1.3 var(--b-f-serif);color:#c9bea8}html body #dlgTree .dpe kbd{all:unset;font:600 .85em var(--b-f-num);color:#d8ccb2;box-shadow:inset 0 0 0 1px rgba(206,178,126,.4);border-radius:2px;padding:1px 6px;margin-right:7px}
`;document.head.appendChild(css);if(typeof V8ui!=='undefined'&&V8ui.porUltimo)V8ui.porUltimo(css);
}
