/* ---------- V8.89zza — O CONSOLE DE TESTES, COM O JOGO INTEIRO ----------
   Pedido de Felipe em 26/12: comandos típicos de teste, tudo do jogo até agora, e conteúdo novo sempre dentro dele.
   A janela e as teclas são de 69-console.js; aqui entram os comandos. Nada é copiado à mão quando o jogo já tem a lista:
   item vem do catálogo, lugar de PLACES e BONFIRES, porta dos pontos de uso, gente de GENTE, território de V8.territorio.ESP.
   Criatura nova com luta própria: chamar V8.console.criatura(id,{n,chave,onde,hora,clima}) no arquivo dela. "conferir" acusa a que faltou. */
console_:{
  const K=V8.console;if(!K||!K.C){console.warn('console sem base');break console_;}
  const{C,diz,sem,S,lugares}=K,H=Math.hypot,num=v=>v!==undefined&&v!==''&&isFinite(+v),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),Zn='vila';
  const liga=(a,v)=>a==='0'||a==='off'?false:a==='1'||a==='on'?true:!v,quando=v=>v?'ligado':'desligado';
  /* procura por id, por nome inteiro, por começo e por pedaço, nesta ordem */
  const acha=(L,q)=>{const s=sem(q);return L.find(l=>sem(l.id)===s)||L.find(l=>sem(l.n)===s)||L.find(l=>sem(l.n).startsWith(s))||L.find(l=>sem(l.id).includes(s)||sem(l.n).includes(s));};
  const G=(g,k,d,u,f,op)=>{C[k]={g,d,u,f,op};},atalho=(k,de)=>{C[k]=Object.assign({},C[de],{alias:de});};

  /* ================= ITENS ================= */
  const TIPO={arma:'w',armas:'w',armadura:'a',armaduras:'a',veste:'p',vestes:'p'},itens=()=>V8.catalogo.lista().map(id=>({id,n:V8.nomeDe(id)||id}));
  const listaDe=q=>{const s=sem(q||''),t=TIPO[s];return itens().filter(i=>t?i.id[0]===t&&i.id[1]===':':!s||sem(i.id).includes(s)||sem(i.n).includes(s));};
  const mostra=(L,f)=>{for(let i=0;i<L.length;i+=4)diz(L.slice(i,i+4).map(f).join('   ·   '),'m');};
  G('Itens','itens','lista os itens; aceita arma, armadura, veste ou um pedaço do nome','itens [filtro]',a=>{const L=listaDe(a.join(' '));mostra(L,i=>i.n+' ['+i.id+']');diz(L.length+(L.length===1?' item':' itens'));});
  G('Itens','additem','dá um item, pelo nome ou pelo id','additem <item> [quantidade]',a=>{if(!a.length)return diz('Uso: additem <item> [quantidade]. "itens" lista todos.','e');let n=1;if(a.length>1&&/^\d+$/.test(a[a.length-1]))n=clamp(+a.pop(),1,999);
    const q=a.join(' '),s=sem(q);if(s==='lume'||s==='moedas'||s==='ouro')return C.lume.f([n]);const i=acha(itens(),q);if(!i)return diz('Não conheço "'+q+'". "itens '+q.slice(0,4)+'" procura parecido.','e');V8.dar(i.id,n);diz('+'+n+' '+i.n+' ['+i.id+']');},()=>itens().map(i=>i.n));
  G('Itens','tudo','dá um de cada item do jogo; com filtro, só aqueles','tudo [arma | armadura | veste | nome]',a=>{const L=listaDe(a.join(' '));let n=0;for(const i of L){const p='wap'.includes(i.id[0])&&i.id[1]===':';try{V8.dar(i.id,p?1:5);n++;}catch(e){diz(i.id+': '+e.message,'e');}}diz(n+' itens na mochila. O peso deles conta: "leve" tira o peso.');});
  G('Itens','leve','liga ou desliga carregar sem peso','leve [on|off]',a=>{S.leve=liga(a[0],S.leve);diz('leve '+quando(S.leve));K.marca();});
  G('Itens','consertar','conserta tudo o que você tem','',()=>{for(const w of ownedWeapons)durability[w]=weaponMaxDur(w);for(const w of ownedArmors)armorDur[w]=armorMaxDur(w);diz('Tudo inteiro.');});
  G('Itens','reforco','reforça a arma da mão, de 0 a 5','reforco <0-5>',a=>{if(!num(a[0]))return diz('Uso: reforco 3','e');V8.reforco[player.weapon]=clamp(+a[0]|0,0,5);diz(WEAPONS[player.weapon].name+' +'+V8.reforco[player.weapon]);});

  /* ================= PERSONAGEM ================= */
  const AT=V8.prog.AT.map(a=>Array.isArray(a)?{id:a[0],n:a[1]}:{id:a.id||a.k,n:a.n||a.nome});
  const refaz=()=>{recalcEndurance();player.hp=player.maxHp;player.st=player.maxSt;};
  G('Personagem','lume','soma Lume; com sinal de menos, tira','lume <quantidade>',a=>{if(!num(a[0]))return diz('Você tem '+player.souls+' Lume.');player.souls=clamp(Math.round(player.souls+ +a[0]),0,9999999);diz('Lume: '+player.souls);});
  G('Personagem','nivel','põe você no nível e entrega os pontos dele','nivel <1-99>',a=>{if(!num(a[0]))return diz('Nível '+player.level+', '+player.pontos+' pontos a pôr.');const n=clamp(+a[0]|0,1,99),d=n-player.level;player.level=n;if(d>0)player.pontos+=5*d;refaz();diz('Nível '+n+', '+player.pontos+' pontos. Gaste numa fogueira azul ou com "atributo".');});
  G('Personagem','atributo','muda um atributo, ou todos','atributo <nome | todos> <1-99>',a=>{if(a.length<2||!num(a[a.length-1]))return diz(AT.map(t=>t.n+' '+player.at[t.id]).join('  ·  '),'m');const v=clamp(+a.pop()|0,1,99),q=sem(a.join(' '));if(q==='todos'||q==='tudo')for(const t of AT)player.at[t.id]=v;else{const t=acha(AT,q);if(!t)return diz('Nenhum atributo com "'+q+'".','e');player.at[t.id]=v;}refaz();diz(AT.map(t=>t.n+' '+player.at[t.id]).join('  ·  '));},()=>['todos',...AT.map(t=>t.n)]);
  G('Personagem','classe','troca a classe e entrega o pacote inicial dela','classe <nome>',a=>{const L=Object.keys(CLASSES).map(id=>({id,n:CLASSES[id].name||CLASSES[id].n||id})),c=a.length&&acha(L,a.join(' '));if(!c)return diz(L.map(l=>l.id).join(', '),'m');applyClass(c.id);refaz();diz('Agora você é '+c.n+', nível '+player.level+'. O que tinha na mochila foi trocado pelo pacote.');},()=>Object.keys(CLASSES));
  G('Personagem','ferir','tira vida; serve para testar cura e sangue','ferir [quanto]',a=>{player.hp=Math.max(1,player.hp-(num(a[0])?+a[0]:player.maxHp*.5));diz('Vida '+Math.round(player.hp)+' de '+player.maxHp);});
  G('Personagem','curar','vida, fôlego, fome, sede, frio e doença resolvidos','',()=>{player.hp=player.maxHp;player.st=player.maxSt;player.bleed=player.pain=player.cold=player.fatigue=0;player.hunger=player.thirst=100;if(player.diseases)player.diseases.length=0;diz('Inteiro.');});
  G('Personagem','doenca','pega uma doença','doenca <nome>',a=>{const L=Object.keys(DISEASES).map(id=>({id,n:DISEASES[id].name})),d=a.length&&acha(L,a.join(' '));if(!d)return mostra(L,l=>l.n+' ['+l.id+']');contractDisease(d.id);diz('Doença: '+d.n);},()=>Object.keys(DISEASES));
  G('Personagem','morrer','morre aqui e deixa o Lume no chão','',()=>{S.god=false;K.marca();K.fecha();player.rollT=player.hurtT=0;damagePlayer(99999,{trueDmg:true,attackerName:'o console'});});
  G('Personagem','cavalo','dá um cavalo ao seu lado','cavalo [aldeia | viagem | guerra]',a=>{const M=V8.montaria;if(!M)return diz('Sem abrigo de cavalos neste mundo.','e');const t=sem(a[0]||'viagem'),q=V8.saveExtra();if(!['aldeia','viagem','guerra','carga'].includes(t))return diz('Uso: cavalo aldeia, viagem, carga ou guerra','e');
    q.cavalo={...q.cavalo,tipo:t,morto:0,hp:200,conf:95,fome:100,sede:100,fol:1,montado:0,x:player.pos.x+Math.cos(player.yaw)*3,z:player.pos.z-Math.sin(player.yaw)*3,yaw:player.yaw};V8.applyExtra(q);diz(M.tipo?'Cavalo de '+M.tipo+'. O chama.':'Não existe cavalo de '+t+'.',M.tipo?'':'e');},()=>['aldeia','viagem','carga','guerra']);
  G('Personagem','voadora','chama uma montaria voadora e põe o apito dela na bolsa','voadora <drake | quimera | azul | fora>',a=>{const M=V8.voadoras,t=sem(a[0]||'');if(!M)return diz('Sem montaria voadora neste mundo.','e');if(t==='fora'){M.some();return diz('Foi embora.');}const I={drake:'apDrake',quimera:'apQuimera',azul:'apChama'};if(!I[t])return diz('Uso: voadora drake, quimera, azul ou fora','e');
    if(!(player.kit['con_'+I[t]]>0))V8.dar('k:con_'+I[t],1);M.chama(t);diz(M.F[t].n+'. Pular levanta voo, agachar desce, correr acelera.');},()=>['drake','quimera','azul','fora']);

  /* ================= MUNDO ================= */
  const CL=()=>WEATHERS.map(w=>({id:w.kind,n:w.label}));
  G('Mundo','clima','muda o tempo','clima <tipo>',a=>{const w=a.length&&acha(CL(),a.join(' '));if(!w)return diz(CL().map(l=>l.id).join(', '),'m');const W=WEATHERS.find(x=>x.kind===w.id);setWeather(W,true);weather.timer=9999;for(const k in weather.cur)if(num(W[k]))weather.cur[k]=W[k];diz('Tempo: '+w.n);},()=>CL().map(l=>l.id));
  G('Mundo','dia','pula para outro dia','dia <número>',a=>{if(!num(a[0]))return diz('Dia '+gameDay+', '+season().name+'.');gameDay=clamp(+a[0]|0,1,99999);diz('Dia '+gameDay+', '+season().name+'.');});
  G('Mundo','estacao','pula para a próxima estação com esse nome','estacao <nome>',a=>{const L=SEASONS.map(s=>({id:s.id,n:s.name||s.id})),s=a.length&&acha(L,a.join(' '));if(!s)return diz(L.map(l=>l.id).join(', '),'m');for(let i=0;i<30&&season().id!==s.id;i++)gameDay++;diz(season().name+', dia '+gameDay+'.');},()=>SEASONS.map(s=>s.id));
  G('Mundo','portas','lista as portas e descidas mais perto; com texto, leva até ela','portas [parte do nome]',a=>{const q=sem(a.join(' ')),L=interactables.filter(i=>i.zone===Zn&&/entrar|descer|abrir a porta|subir/i.test(rotulo(i))&&(!q||sem(rotulo(i)).includes(q))).map(i=>[H(i.x-player.pos.x,i.z-player.pos.z),i]).sort((x,y)=>x[0]-y[0]);if(!L.length)return diz('Nenhuma porta com "'+q+'".','e');
    if(!q)return mostra(L.slice(0,24),([d,i])=>rotulo(i)+' ('+Math.round(d)+' m)');vai(L[0][1].x,L[0][1].z,rotulo(L[0][1]),1.2);});
  const rotulo=i=>{const t=i.label||i.text||i.t||'';try{return String(typeof t==='function'?t():t);}catch(e){return'';}};
  const vai=(x,z,n,d=0,yaw)=>{if(V8.viajando()){diz('Feche a tela de carga antes (E).','e');return false;}K.fecha();if(d){x+=d;z+=d;}teleport(Zn,x,z,yaw===undefined?camYaw:yaw,true);diz('→ '+n);return true;};
  G('Mundo','cidade','leva a uma cidade','cidade <nome>',a=>{const L=cidades(),c=a.length&&acha(L,a.join(' '));if(!c)return diz(L.map(l=>l.n).join(', '),'m');vai(c.x+4,c.z+3,c.n);},()=>cidades().map(c=>c.n));
  G('Mundo','azul','leva à fogueira azul de um lugar','azul [lugar]',a=>{const L=cidades(),c=a.length?acha(L,a.join(' ')):L.map(l=>[H(l.x-player.pos.x,l.z-player.pos.z),l]).sort((x,y)=>x[0]-y[0])[0][1];if(!c)return diz(L.map(l=>l.n).join(', '),'m');vai(c.x+2.4,c.z+1.8,'o fogo azul de '+c.n,0,Math.atan2(-2.4,-1.8));},()=>cidades().map(c=>c.n));
  const cidades=()=>V8.fogoAzul.lista.map(q=>({id:q.em,n:q.em,x:q.x,z:q.z}));
  G('Mundo','salvar','grava o jogo agora','',()=>{saveGame();diz('Gravado.');});

  /* ================= GENTE ================= */
  const gente=()=>Object.keys(V8.GENTE).filter(id=>V8.corpoDe[id]).map(id=>({id,n:V8.GENTE[id].n||id,v:V8.corpoDe[id]}));
  G('Mundo','gente','lista os moradores; com nome, leva até a pessoa','gente [nome]',a=>{const L=gente();if(!a.length)return mostra(L,l=>l.n+' ['+l.id+']');const p=acha(L,a.join(' '));if(!p||!p.v.pos)return diz('Ninguém com "'+a.join(' ')+'".','e');vai(p.v.pos.x+1.6,p.v.pos.z+1.2,p.n+(p.v.dead?', que morreu':''));},()=>gente().map(l=>l.n));

  /* ================= CRIATURAS ================= chave = o nome dela no save: apagar a chave é o que a faz voltar */
  const CR={},criatura=(id,o)=>{CR[id]={id,...o};};
  const pt=p=>p&&isFinite(p.X)?[p.X,p.Z]:p&&isFinite(p.x)?[p.x,p.z]:null,sis=(id,n,obj,chave,onde,o={})=>{if(V8[obj])criatura(id,{n,obj,chave,onde,...o});};
  sis('vazios','Vazios do charco','vazios','vazios',()=>pt(V8.charco));
  sis('cavaleiro','Cavaleiro Errante','cavaleiroErrante','cavaleiro',()=>pt(V8.cavaleiroErrante.posto),{hora:20});
  sis('guardas','Guardas do posto','guardas','guardas',()=>pt(V8.posto),{hora:10});
  sis('mercenarios','Mercenários do pouso','mercenarios','mercenarios',()=>pt(V8.pouso),{hora:10});
  sis('nevoa','A criatura da névoa','nevoaLuta','nevoaBicho',()=>pt(V8.baixada),{hora:22,clima:'nevoa'});
  sis('esqueletos','Esqueletos do cemitério','esqueletos','esqueletos',()=>pt(V8.cemiterio),{hora:22});
  sis('caes','Matilha na toca','caesLuta','caes',()=>pt(V8.tocas&&V8.tocas.matilha),{hora:21});
  sis('cao-de-fogo','Cão de fogo','caesLuta','caes',()=>pt(V8.tocas&&V8.tocas.fogo),{hora:21});
  if(V8.ferasLuta)for(const n in V8.ferasLuta.B)sis('fera-'+n,{urso:'Urso',javali:'Javali'}[n]||n,'ferasLuta','feras',()=>pt(V8.ferasLuta.B[n].P),{hora:21});
  if(V8.mortosLuta)for(const n in V8.mortosLuta.B)sis('mortos-'+n,{arvore:'Enforcados da árvore',margem:'Afogados da margem'}[n]||n,'mortosLuta','mortos',()=>pt(V8.mortosLuta.B[n].P),{hora:22});
  sis('mae','A Mãe do Charco','maeLuta','maeCharco',()=>pt(V8.charcoMae),{hora:22});
  sis('carmesim','Dragão Carmesim','carmesimLuta','carmesim',()=>pt(V8.torreQ),{hora:12,longe:22/* ele só vem para quem fica a menos de 30 m do terreiro */,dica:'Fique aqui: ele chega voando em uns 40 segundos.'});
  sis('ogro','Ogro da pedreira','ogroLuta','ogroPedreira',()=>pt(V8.ogroLugar),{hora:14});
  sis('negro','Dragão Negro','negroLuta','negro',()=>pt(V8.negroLugar),{hora:22});
  if(V8.fantasmas)(V8.penas||[]).forEach((p,i)=>sis('fantasma-'+(i+1),'Fantasma da pena '+(i+1),'fantasmas','fantasmas',()=>pt(p),{hora:23}));
  if(V8.tormento)for(const r of V8.tormento.REIS)sis('rei-'+r.n,'O mausoléu do rei '+r.n,'tormento','tormento',()=>pt(r),{hora:23});
  /* o Gundar mora numa sala fechada: a própria luta sabe entrar */
  if(V8.gundar&&V8.gundar.luta)criatura('gundar',{n:'Gundar, na Câmara Esquecida',obj:'gundar',chave:'gundar',entra:async()=>{const g=V8.gundar;if(g.sala&&g.sala.monta)await g.sala.monta();g.luta.vai();}});

  if(V8.preso)criatura('preso',{n:'O de Fora, preso, na masmorra do castelo',obj:'preso',chave:'preso',volta:()=>V8.preso.revive(),entra:()=>teleport('masmorra',482,-236,Math.PI,true)});

  const revive=ch=>{const q=V8.saveExtra();if(ch)delete q[ch];else for(const id in CR)delete q[CR[id].chave];V8.applyExtra(q);for(const id in CR)if(CR[id].volta&&(!ch||CR[id].chave===ch))CR[id].volta();};
  const horaDe=(h,cl)=>{if(h!==undefined)setDayHour(h);if(cl)C.clima.f([cl]);};
  /* chega de costas, para ela ganhar corpo fora da vista, e depois vira para o lugar */
  const chega=(x,z,n,d,pronta)=>{let b=null;for(let k=0;k<16&&!b;k++){const a=k*.393,X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d;if(groundH(X,Z)>V8.ilha.MAR+1&&!terrainAt(Zn,X,Z).water&&Math.abs(groundH(X,Z)-groundH(x,z))<d*.4)b=[X,Z];}const[X,Z]=b||[x+d,z],fr=Math.atan2(x-X,z-Z);if(!vai(X,Z,n+', '+Math.round(d)+' m à sua frente',0,fr+Math.PI))return;let n_=0;const i=setInterval(()=>{if(V8.viajando()||V8.pausa)return;if(pronta&&!pronta()&&n_++<70)return;clearInterval(i);setTimeout(()=>{camYaw=player.yaw=fr;},900);},300);};
  const territorio=e=>{const T=V8.territorio;if(!T||!T.ESP[e])return null;const ci=Math.floor(player.pos.x/T.Q),cj=Math.floor(player.pos.z/T.Q);for(let r=1;r<16;r++){let m=null;for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){if(Math.max(Math.abs(i),Math.abs(j))!==r)continue;const d=T.dono(ci+i,cj+j);if(!d||d.e!==e)continue;const l=H(d.x-player.pos.x,d.z-player.pos.z);if(!m||l<m.l)m={d,l,i:ci+i,j:cj+j};}if(m)return m;}let m=null;(T.MARCA||[]).forEach((q,k)=>{if(q.e!==e)return;const l=H(q.x-player.pos.x,q.z-player.pos.z);if(!m||l<m.l)m={d:T.dono(5000+k,0),l,i:5000+k,j:0};});return m;};
  const especies=()=>V8.territorio?Object.keys(V8.territorio.ESP):[],todas=()=>[...Object.values(CR),...especies().map(e=>({id:e,n:'bando solto: '+e,solto:1}))];
  G('Criaturas','criaturas','lista as criaturas do jogo','',()=>{mostra(Object.values(CR),l=>l.n+' ['+l.id+']');diz('Soltas pela ilha: '+especies().join(', '),'m');});
  G('Criaturas','criatura','revive a criatura e leva até perto dela, na hora em que ela sai','criatura <nome>',a=>{if(!a.length)return C.criaturas.f([]);const q=a.join(' '),c=acha(todas(),q);if(!c)return diz('Nenhuma criatura com "'+q+'".','e');
    if(c.solto){const m=territorio(c.id);if(!m)return diz('Nenhum bando de '+c.id+' por perto. Tente noutra região.','e');const t=V8.territorio.cel(m.i,m.j);t.vz=0;t.m=0;V8.territorio.andou=1e4;horaDe(m.d.hora==='d'?11:21);/* o bando só ganha corpo além de 95 m e fora da vista: espera de costas até ele existir */return chega(m.d.x,m.d.z,c.id,112,()=>V8.territorio.bandos.some(b=>b.i===m.i&&b.j===m.j));}
    revive(c.chave);if(c.entra){K.fecha();c.entra();return diz('→ '+c.n);}const p=c.onde();if(!p)return diz(c.n+' está desligada nesta versão do jogo.','e');horaDe(c.hora,c.clima);chega(p[0],p[1],c.n,c.longe||42);if(c.dica)diz(c.dica,'m');if(c.dica)setTimeout(()=>flashPrompt(c.dica),6000);},()=>todas().map(l=>l.id));
  G('Criaturas','regra','diz se um inimigo pode nascer onde você está','',()=>{const L=V8.lugaresDeGente;if(!L)return diz('Sem a regra nesta versão.','e');const p=player.pos,m=V8.proibido(p.x,p.z);let q=null,w=1e9;for(const g of L.PT){const d=H(g.x-p.x,g.z-p.z);if(d<w){w=d;q=g;}}diz(m?'Aqui não nasce ninguém: '+m+'.':'Aqui pode nascer inimigo. Terra: '+V8.territorio.NOTERRA[V8.territorio.terra(p.x,p.z)]+'.');if(q)diz('Portão mais perto: '+q.nome+', '+q.cidade+', a '+Math.round(w)+' m.','m');const B=V8.territorio.bandos;if(B.length)diz('Com corpo agora: '+B.map(b=>b.e+' a '+Math.round(H(b.F.X-p.x,b.F.Z-p.z))+' m').join(', ')+'.','m');});
  G('Criaturas','reviver','traz de volta uma criatura, ou todas','reviver [nome]',a=>{const c=a.length&&acha(Object.values(CR),a.join(' '));if(a.length&&!c)return diz('Nenhuma criatura com "'+a.join(' ')+'".','e');revive(c&&c.chave);diz(c?c.n+' voltou.':'Todas voltaram.');});
  G('Criaturas','matar','derruba o que estiver vivo ao seu redor','matar [metros]',a=>{const R=num(a[0])?+a[0]:30;let n=0;for(const e of[...enemies])if(!e.dead&&e.zone===player.zone&&H(e.pos.x-player.pos.x,e.pos.z-player.pos.z)<R){damageEnemy(e,(e.maxHp||e.hp)*60,0);if(e.hp<=0||e.dead)n++;}diz(n?n+' no chão.':'Nada vivo a '+R+' m.');});
  G('Criaturas','alvo','põe um boneco de treino parado à sua frente','alvo [vida]',a=>{const y=player.yaw,e=makeEnemy(player.zone,player.pos.x+Math.sin(y)*2.6,player.pos.z+Math.cos(y)*2.6,{hp:num(a[0])?+a[0]:130,dmg:0,souls:0,speed:0,name:'Boneco de treino'});enemies.includes(e)||enemies.push(e);e.dmg=0;e.speed=0;diz('Boneco com '+e.hp+' de vida.');});
  G('Criaturas','tormento','faz o Tormento vir esta noite','',()=>{const T=V8.tormento;if(!T)return diz('Sem Tormento nesta versão.','e');revive('tormento');setDayHour(22.9);const c=T.CHANCE;T.CHANCE=1;K.fecha();diz('Ele vem perto das onze. Fique longe de cidade.');const t0=performance.now(),i=setInterval(()=>{if(T.est!=='nada'||performance.now()-t0>240000){T.CHANCE=c;clearInterval(i);}},1000);});

  /* ================= TESTE ================= */
  G('Teste','fps','mostra ou esconde quadros por segundo e peças desenhadas','fps [on|off]',a=>{S.fps=liga(a[0],S.fps);painel.style.display=S.fps?'block':'none';diz('fps '+quando(S.fps));});
  const painel=document.createElement('div');painel.style.cssText='position:fixed;right:12px;bottom:10px;z-index:59;display:none;font:11px Menlo,monospace;color:#e8c98a;text-shadow:0 1px 2px #000;pointer-events:none;text-align:right;white-space:pre';document.body.appendChild(painel);
  let nq=0,tq=performance.now(),pior=0,ul=tq,ch=0;const mede=()=>{const t=performance.now();if(S.fps){nq++;pior=Math.max(pior,t-ul);ch=Math.max(ch,renderer.info.render.calls);if(t-tq>1000){painel.textContent=Math.round(nq*1000/(t-tq))+' FPS   pior quadro '+Math.round(pior)+' ms\n'+ch+' peças   '+Math.round(player.pos.x)+' '+Math.round(player.pos.z);nq=0;tq=t;pior=ch=0;}}ul=t;requestAnimationFrame(mede);};requestAnimationFrame(mede);
  G('Teste','camera','troca a câmera: 1, 3 ou cima; com número depois, a distância de cima','camera <1 | 3 | cima> [metros]',a=>{const n={1:1,3:3,cima:'ave',ave:'ave'}[a[0]];if(!n)return diz('Uso: camera 1, camera 3 ou camera cima 14');if(num(a[1]))V8.cmd.distAve=clamp(+a[1],7,24);V8.poeVista(n);diz('câmera '+a[0]);});
  G('Teste','rosto','liga ou desliga o rosto na tela, à esquerda (experiência guardada; não fica gravado)','rosto [on|off]',a=>{if(!V8.retrato)return diz('o rosto não carregou');V8.retrato.on=liga(a[0],V8.retrato.on);diz('rosto '+quando(V8.retrato.on));});
  G('Teste','limpo','esconde ou mostra o HUD, para foto','limpo [on|off]',a=>{S.limpo=liga(a[0],S.limpo);document.body.classList.toggle('v8limpo',S.limpo);diz('limpo '+quando(S.limpo));});
  {const c=document.createElement('style');c.textContent='body.v8limpo>*:not(canvas):not(#v8con):not(script):not(style):not(:has(canvas)){opacity:0!important}';document.head.appendChild(c);}
  G('Teste','estado','resumo do personagem e do mundo','',()=>{const r=V8.prog.faixa(player.pos.x,player.pos.z);diz('Nível '+player.level+', vida '+Math.round(player.hp)+'/'+player.maxHp+', fôlego '+Math.round(player.st)+'/'+player.maxSt+', Lume '+player.souls+', pontos '+player.pontos);diz(AT.map(t=>t.n+' '+player.at[t.id]).join('  ·  '),'m');diz('Dia '+gameDay+', '+dayCycle.hour.toFixed(1)+' h, '+season().name+', '+weather.label+'. Perigo da região: '+(r+1)+' de 5.');C.pos.f();});
  /* o que tem luta no jogo e ninguém pôs aqui */
  const sobra=()=>{const t=new Set(Object.values(CR).map(c=>c.obj));return Object.keys(V8).filter(k=>{const o=V8[k];return o&&typeof o==='object'&&'ok'in o&&'ms'in o&&('morto'in o||'mortos'in o||'fim'in o||'REIS'in o)&&!t.has(k)&&!['assassinos','cacadores','montaria'].includes(k);});};
  G('Teste','cair','solta o corpo de uma altura, em metros, e diz o dano','cair <metros>',x=>{const h=Math.max(.2,Math.min(60,+(x&&x[0])||6));V8.salto.cai(h);diz('Queda de '+h+' m: segura até '+V8.salto.segura().toFixed(1)+' m, dano '+V8.salto.dano(h)+' de '+player.maxHp+' de vida.');});
  G('Teste','som','toca uma gravação aqui, pelo nome; sem nome, diz o que está soando e o que falta gravar','som [nome]',a=>{if(!realAudio.ready)return diz('O som ainda não acordou. Clique na tela.','e');const F=[...new Set(Object.keys(realAudio.buffers).map(k=>k.replace(/\d+$/,'')))].sort(),D=V8.direcaoSom||{},M=V8.corpoSom;
    if(a[0]){const f=F.find(k=>sem(k)===sem(a[0]))||F.find(k=>sem(k).startsWith(sem(a[0])));if(!f)return diz('Não tenho "'+a[0]+'". Tenho: '+F.join(', '),'e');V8.som(f,player.pos.x,player.pos.z,{v:.7,ref:9,prio:1,livre:1,bus:'tela'});return diz(f);}
    diz('Ambiente: '+(Object.entries(D.leitos||{}).filter(q=>q[1]>.01).map(q=>q[0]+' '+Math.round(q[1]*100)).join(', ')||'quieto'));if(M)diz('Corpo: esforço '+Math.round(M.esf*100)+' em 100, um fôlego a cada '+M.periodo.toFixed(1)+' s');const falta=(D.SLOTS||[]).filter(n=>!D.tem(n));if(falta.length)diz('Sem gravação ainda: '+falta.join(', '),'m');},()=>[...new Set(Object.keys(realAudio.buffers||{}).map(k=>k.replace(/\d+$/,'')))]);
  G('Teste','musica','toca uma cena da música rara; sem nome, diz qual cabe aqui e quanto falta','musica [mundo | antigo | luto | pressagio | fiorde | deserto | para]',a=>{const M=V8.musicaRara;if(!M||!M.CENA)return diz('A música rara está desligada.','e');if(a[0]==='mundo'){const T=V8.trilha;T.ja();return diz('a passagem calma do mundo entra agora, bem de leve');}if(a[0]==='para'){V8.trilha&&V8.trilha.para&&V8.trilha.para();M.toca&&M.para();return diz('silêncio');}if(a[0]){const k=Object.keys(M.CENA).find(c=>c.startsWith(sem(a[0])));if(!k)return diz('Cenas: '+Object.keys(M.CENA).join(', '),'e');if(M.toca)M.para();M.comeca(k);return diz(k);}
    diz(M.toca?'Tocando: '+M.toca:'Aqui cabe: '+(M.daqui()||'nenhuma')+'. Faltam '+Math.round(M.falta)+' s de calma.');},()=>Object.keys((V8.musicaRara||{}).CENA||{}));
  G('Teste','conferir','acusa conteúdo do jogo que ficou fora do console','',()=>{const s=sobra(),I=itens().filter(i=>!i.n||i.n===i.id);diz(itens().length+' itens, '+Object.keys(CR).length+' criaturas com lugar, '+especies().length+' bandos soltos, '+gente().length+' moradores, '+lugares().length+' lugares.');if(s.length)diz('Fora do console: '+s.join(', '),'e');if(I.length)diz('Item sem nome: '+I.map(i=>i.id).join(', '),'e');if(!s.length&&!I.length)diz('Nada ficou de fora.');});

  /* ================= AJUDA, ATALHOS E COMPLETAR ================= */
  for(const[k,g]of[['god','Personagem'],['fly','Teste'],['hora','Mundo'],['teleport','Mundo'],['lugares','Mundo'],['pos','Teste'],['clear','Teste'],['help','Teste']])if(C[k])C[k].g=g;
  C.teleport.op=()=>lugares().map(l=>l.id);C.hora.u='hora <0-24>';C.god.u='god [on|off]';C.fly.u='fly [on|off]';
  C.help.d='lista os comandos; com um nome, explica';C.help.f=a=>{const c=a.length&&C[sem(a[0])];if(c){diz(a[0]+': '+c.d);if(c.u)diz('uso: '+c.u,'m');return;}for(const g of['Personagem','Itens','Criaturas','Mundo','Teste']){diz(g,'c');for(const k in C)if(C[k].g===g&&!C[k].alias)diz('  '+k.padEnd(12)+C[k].d,'m');}diz('Tab completa nomes. ↑ repete o último.','m');};
  for(const[k,d]of Object.entries({tp:'teleport',godmode:'god',tgm:'god',tcl:'fly',noclip:'fly',give:'additem',item:'additem',spawn:'criatura',kill:'matar',killall:'matar',heal:'curar',level:'nivel',time:'hora',weather:'clima',ajuda:'help','?':'help',tdt:'fps',hud:'limpo',almas:'lume','nível':'nivel','doença':'doenca','estação':'estacao','reforço':'reforco'}))atalho(k,d);
  K.completa=v=>{const i=v.indexOf(' ');if(i<0){const m=Object.keys(C).filter(k=>!C[k].alias&&k.startsWith(sem(v)));return[m,x=>x+' '];}const c=C[v.slice(0,i).toLowerCase()];if(!c||!c.op)return[[],x=>x];const q=sem(v.slice(i+1)),L=c.op(),m=L.filter(n=>sem(n).startsWith(q));return[m.length?m:L.filter(n=>sem(n).includes(q)),x=>v.slice(0,i+1)+x];};

  /* ================= O QUE FICA LIGADO ================= */
  {const e=encumbrance;encumbrance=function(){return S.leve?0:e.apply(this,arguments);};}
  Object.assign(K,{CR,criatura,revive,sobra,itens});
}
