/* ---------- V8.8 — POPULAÇÃO, CARCAÇA E DOMÉSTICOS ----------
   O vale lembra: quem morreu não volta amanhã, matilha caçada volta menor,
   chefe não volta, e o que apodrece chama quem tem fome. */
{
  const {clamp}=V8,TAU=6.2832,R=Math.random,hyp=Math.hypot,wrap=a=>{while(a>Math.PI)a-=TAU;while(a<-Math.PI)a+=TAU;return a;};
  const eco=V8.eco={g:{},mortos:{},carc:[],know:{},hp:{},unico:{},dia:1};
  V8.chave=e=>e.especie||e.animal||bestKey(e);
  V8.saber=(k,n)=>{if((eco.know[k]||0)>=n)return;eco.know[k]=n;if(V8.aoSaber)V8.aoSaber(k,n);};

  /* ---- animais selvagens: grupos com território ---- */
  const GR=[['cervoN','cervo',-24,66,3],['cervoS','cervo',10,96,2],['cervoO','cervo',-96,50,3],['cervoL','cervo',88,12,2],['coeN','coelho',-16,76,2],['coeE','coelho',36,72,2],['coeO','coelho',-80,-22,2],['coeS','coelho',58,-52,2]/* fora de Aldermere: nasciam nas ruas e na catedral */,
    ['javL','javali',92,-14,2],['javO','javali',-106,60,1],['matF','lobo',-100,74,2],['matC','lobo',-40,86,1],['loboS','lobo',96,64,1],['ursoM','urso',-100,-70,1],['ursoL','urso',106,-44,1]];
  /* na cidade do rio os muros são mais largos: cada bando vai na mesma direção até ficar fora deles, em terra firme */
  if(V8.ALDRIO){const P=V8.planta;for(const g of GR){let x=g[2],z=g[3];const l=Math.hypot(x,z)||1,a=x/l,b=z/l;for(let i=0;i<200&&(P.sdMuro(x,z)>-55||P.sdAgua(x,z)<12);i++){x+=a*4;z+=b*4;}g[2]=Math.round(x);g[3]=Math.round(z);}V8.bandosFora=GR.map(g=>[g[0],g[2],g[3]]);}
  for(const[id,,,,n]of GR)eco.g[id]={v:n,max:n,ult:0};
  /* as terras novas acrescentam grupos depois (89zg) */V8.novoGrupo=(id,k,x,z,n)=>{GR.push([id,k,x,z,n]);eco.g[id]={v:n,max:n,ult:0};};V8.gruposBicho=GR;
  Object.assign(ANIMAL_CONF,{urso:{name:'Urso pardo',hp:430,dmg:30,speed:3,aggro:10,souls:0,prey:false}});for(const k in ANIMAL_CONF)ANIMAL_CONF[k].souls=0;
  ANIMAL_CONF.lobo.name='Lobo do vale';ANIMAL_CONF.lobo.hp=88;ANIMAL_CONF.coelho.name='Coelho';
  for(const hz of HOSTILE_ZONES)hz.specs=hz.specs.filter(s=>s[0]!=='lobo'&&s[0]!=='javali');
  const tira=e=>{scene.remove(e.k.g);e.dead=e.gone=true;};
  for(let i=enemies.length-1;i>=0;i--)if(enemies[i].animal){scene.remove(enemies[i].k.g);enemies.splice(i,1);}
  seedAnimals=function(){};
  const novaMatilha=(x,z,o={})=>{const P={m:[],ini:1,modo:'ronda',t:0,uT:60+R()*90,uivaT:0,fala:0,fome:.3+R()*.4,den:[x,z],rota:[x,z],r:34,giro:R()<.5?-1:1,raio:9,ang:0,tok:2,...o};V8.packs.push(P);return P;};
  const _sa=spawnAnimal;spawnAnimal=function(kind,x,z,P){const e=_sa(kind,x,z);e.eco=true;e.brain=V8.BR[kind];e.ax=x;e.az=z;if(kind==='lobo'){const Q=P||novaMatilha(x,z);e.pack=Q;Q.m.push(e);Q.ini=Math.max(Q.ini,Q.m.length);}return e;};
  const livre=(x,z)=>!inSafe(x,z)&&hyp(x-POND.x,z-POND.z)>POND.r+2;
  function povoa(){const px=player.pos.x,pz=player.pos.z;for(const[id,k,x,z]of GR){const G=eco.g[id],d=hyp(px-x,pz-z);
      if(!G.on&&d<96&&G.v>0&&player.zone==='vila'){/* nasce longe do olho */if(d<48&&G.visto)continue;if(d<24)continue;G.on=true;G.visto=true;const P=k==='lobo'?novaMatilha(x,z,{id,fome:clamp(.25+(V8.diaR()-(G.comeu||0))*.16,0,1),r:id==='matF'?44:32}):null;for(let i=0;i<G.v;i++){let a=0,b=0;for(let q=0;q<8;q++){a=x+(R()-.5)*10;b=z+(R()-.5)*10;if(livre(a,b))break;}const e=spawnAnimal(k,a,b,P);e.gr=id;e.calmo=0;}}
      else if(G.on&&(d>128||player.zone!=='vila')){const L=enemies.filter(e=>e.gr===id&&!e.dead);if(L.every(e=>hyp(e.pos.x-px,e.pos.z-pz)>80)||player.zone!=='vila'){const P=L[0]&&L[0].pack;if(P){G.comeu=V8.diaR()-Math.round(P.fome*5);V8.packs.splice(V8.packs.indexOf(P),1);}for(const e of L)tira(e);G.on=false;}}}}
  V8.viraDia=function(){const inv=season().id==='inverno',ver=season().id==='colheita';for(const[id,k,,,n]of GR){const G=eco.g[id];if(!G.on)G.visto=false;if(G.v<G.max&&V8.diaR()-G.ult>=(k==='urso'?12:k==='lobo'?5:3)&&R()<(inv?.25:ver?.8:.55)){G.v++;G.ult=V8.diaR()-1;}else if(G.v>=G.max&&G.max<n&&V8.diaR()-G.ult>14)G.max++;if(inv&&k==='cervo'&&G.v>1&&R()<.12)G.v--;}
    for(const P of V8.packs)P.fome=Math.min(1,P.fome+(inv?.3:.18));for(const k in eco.mortos)if(eco.mortos[k]<=V8.diaR())delete eco.mortos[k];for(const k in eco.hp)eco.hp[k]=Math.min(1,eco.hp[k]+.34);};

  /* ---- criaturas da névoa no lugar dos modelos antigos ---- */
  const TIPO={tentacular:'tentacular',agarrador:'agarrador',tentacularMaior:'tentacularMaior',raizViva:'raizViva'};let tipo=null;
  const g0=()=>new THREE.Group(),rigV=()=>({g:g0(),torso:g0(),head:g0(),armL:g0(),armR:g0(),legL:g0(),legR:g0(),kind:'animal'});
  makeTentacleRig=function(maior){const q=tipo||(maior?'tentacularMaior':'tentacular');if(q==='cao')return V8.wear(rigV(),'caoNevoa');return V8.fiendRig(TIPO[q]||'tentacular');};
  const _me=makeEnemy;makeEnemy=function(zone,x,z,o={}){if(!tipo&&o.kind==='agarrador')tipo='agarrador';const q=tipo,e=_me(zone,x,z,o);tipo=null;const k=o.kind||'';e.chZ=zone+'@'+Math.round(x)+','+Math.round(z);
    if(k.startsWith('tentacular')||k==='agarrador'){const sp=q==='cao'?'cao':V8.ESPECIE[q||k]||'contaOlhos';e.especie=sp;e.brain=V8.nevoaBrain;e.ax=x;e.az=z;e.m='habita';e.sp=0;e.souls=Math.round(e.souls*.6);const N=V8.NEV[sp];e.name=e.zone==='vila'||e.boss?N.nome:e.name;if(e.ring){scene.remove(e.ring);e.ring=null;}if(q==='raizViva')e.k.g.scale.setScalar(1);}
    const h=eco.hp[e.chZ];if(h)e.hp=Math.max(1,Math.round(e.maxHp*h));return e;};
  const _zs=zoneEnemySpec;zoneEnemySpec=function(kind,x,z,hz){if(kind==='raizViva')tipo='raizViva';if(kind==='agarrador')tipo='agarrador';if(kind==='caoNevoa'){tipo='cao';return makeEnemy('vila',x,z,{zone:'vila',zoneId:hz.id,kind:'tentacular',hp:130,dmg:19,speed:5,aggro:16,souls:480,name:'O Cão que Voltou'});}const e=_zs(kind,x,z,hz);tipo=null;if(e&&e.especie)V8.sopro(x,z,10);return e;};
  const _az=activateZone;activateZone=function(hz,force){const era=hz.active;_az(hz,force);if(!era)hz.pending=hz.pending.filter(([k,x,z])=>!(eco.mortos['vila@'+Math.round(x)+','+Math.round(z)]>V8.diaR())&&!(k==='reiAfogado'&&defeatedZoneBosses.has('reiAfogado')));};
  const _sz=spawnZoneEnemies;spawnZoneEnemies=function(){_sz();for(let i=enemies.length-1;i>=0;i--){const e=enemies[i];if(e.zone!=='vila'&&!e.boss&&eco.mortos[e.chZ]>V8.diaR()){scene.remove(e.k.g);enemies.splice(i,1);}}};
  V8.vaiEmbora=e=>{if(e.animal){e.state='patrol';return false;}/* volta à névoa; a ferida fica */eco.hp[e.chZ]=e.hp/e.maxHp;if(V8.px.laco===e)V8.solta();V8.sopro(e.pos.x,e.pos.z,22);tira(e);return true;};

  /* ---- espólio coerente ---- */
  const _gs=grantSouls;grantSouls=function(n){if(n>0)_gs(n);};
  const _rd=rollDrop;rollDrop=function(e){if(e.animal||e.especie&&!e.boss)return;_rd(e);};
  Object.assign(GOODS,{pele:{name:'Pele inteira',base:34,kg:1.6},peleRuim:{name:'Pele rasgada',base:9,kg:1.4},couroUrso:{name:'Couro de urso',base:120,kg:5},presa:{name:'Presa',base:18,kg:.1},gordura:{name:'Gordura',base:14,kg:.8},osso:{name:'Osso',base:5,kg:.6},pena:{name:'Pena de corvo',base:4,kg:.02},
    residuo:{name:'Resíduo da névoa',base:30,kg:.3},sinoPartido:{name:'Sino partido',base:260,kg:3.2}});
  for(const id of['pele','peleRuim','couroUrso','presa','gordura','osso','pena','residuo','sinoPartido']){market.prices[id]=GOODS[id].base;market.trend[id]=0;market.stock[id]=id==='residuo'||id==='sinoPartido'||id==='couroUrso'?0:3;player.goods[id]=player.goods[id]||0;}
  const EST={inverno:{pele:1.7,couroUrso:1.6,gordura:1.8,lenha:1.6,peleRuim:1.5,peixe:1.4,fruto:1.8,ervaMercado:1.4},degelo:{ervaMercado:.9,pele:.9},colheita:{fruto:.7,cogumelo:.8,pele:.8,gordura:.8},cinzas:{ervaMercado:1.6,lenha:1.2,residuo:1.3}};
  V8.estPreco=id=>(EST[season().id]||{})[id]||1;
  const _dm=driftMarket;driftMarket=function(b){const s={};for(const id in GOODS){s[id]=GOODS[id].base;GOODS[id].base=s[id]*V8.estPreco(id);}try{_dm(b);}finally{for(const id in s)GOODS[id].base=s[id];}};
  for(const it of interactables)if(it.label==='Comerciante da Névoa'){const f=it.fn;it.fn=()=>{const n=(player.goods.residuo||0),s=(player.goods.sinoPartido||0);if(!merchant.active||!n&&!s)return f();const v=n*140+s*900;openChoice('O Comerciante da Névoa','Isto não é mercadoria. É um pedaço de quem me manda. Pago '+v+' Lume — e a vila vai sentir o cheiro em você.',[['Vender tudo por '+v+' Lume',()=>{player.goods.residuo=0;player.goods.sinoPartido=0;player.coins+=v;player.trust-=3;addKarma(-6,'Alguém viu o que você vendeu.');}],['Ver o que ele traz',f],['Ir embora',null]]);};}

  /* ================= CARCAÇAS ================= */
  V8.carcacas=[];const CORTE={coelho:{t:3,carne:1,pele:1},cervo:{t:7,carne:4,pele:1,osso:2,gordura:1},javali:{t:8,carne:4,pele:1,presa:2,gordura:2,osso:1},lobo:{t:6,carne:1,pele:1,presa:2,osso:1},urso:{t:12,carne:7,couroUrso:1,gordura:4,presa:2,osso:2},galinha:{t:2,carne:1,pena:3},porco:{t:8,carne:5,gordura:3},cabra:{t:6,carne:3,pele:1},ovelha:{t:6,carne:3,pele:1},mula:{t:9,carne:4,pele:1},cachorro:{t:5,osso:1},gato:{t:3,osso:1},corvo:{t:1,pena:4}};
  V8.morre=(e,por)=>{if(e.dead)return;e.hp=0;e.dead=true;e.porOutro=por||1;V8.som('gane',e.pos.x,e.pos.z,{v:.5});};
  const registra=(e,host)=>{const c={x:e.pos.x,z:e.pos.z,zone:e.zone||'vila',k:e.especie||e.animal||e.kind,esp:!!e.especie,boss:!!e.boss,bid:e.bossId,dia:V8.agoraR(),host,feita:false,e};V8.carcacas.push(c);if(V8.carcacas.length>14){const i=V8.carcacas.findIndex(q=>q!==V8.carga&&hyp(q.x-player.pos.x,q.z-player.pos.z)>30);if(i>=0)some(V8.carcacas.splice(i,1)[0]);}return c;};
  const some=c=>{if(c.host)scene.remove(c.host);if(c.e){c.e.gone=true;c.e.dead=true;}if(V8.carga===c)V8.carga=null;};
  const idade=c=>V8.agoraR()-c.dia;V8.estado=c=>idade(c)<1?'fresca':idade(c)<2?'passada':'podre';
  const LAM=['adaga','facao','foice','machado','espada','machadoLenha'];const lamina=()=>LAM.find(id=>ownedWeapons.has(id));
  V8.carga=null;let faz=null;const bar=document.createElement('div');bar.id='v8faz';bar.innerHTML='<span></span><i><b></b></i>';document.body.appendChild(bar);
  {const s=document.createElement('style');s.textContent="#v8faz{position:fixed;left:50%;bottom:27%;transform:translateX(-50%);opacity:0;transition:opacity .25s;pointer-events:none;z-index:7;text-align:center;font:italic 16px Alegreya,serif;color:#d8ccb0;text-shadow:0 1px 6px #000}#v8faz i{display:block;width:210px;height:3px;margin:8px auto 0;background:rgba(216,204,176,.18)}#v8faz b{display:block;height:100%;width:100%;transform-origin:0 50%;background:#a08a5c}";document.head.appendChild(s);}
  /* gesto com tempo: parar, ficar exposto, poder ser interrompido */
  V8.faz=function(txt,dur,fim,som,passo){faz={txt,d:dur,t:0,fim,som,s:0,x:player.pos.x,z:player.pos.z,hp:player.hp,passo};bar.firstChild.textContent=txt;bar.style.opacity=1;};V8.fazendo=()=>!!faz;V8.fazAqui=()=>{if(faz){faz.x=player.pos.x;faz.z=player.pos.z;}};/* o gesto deu o passo que faltava até a coisa: isso não interrompe */
  function tickFaz(dt){if(!faz)return;const f=faz;if(player.dead||player.hp<f.hp-.5||hyp(player.pos.x-f.x,player.pos.z-f.z)>.7||player.atkT>0||player.rollT>0){faz=null;bar.style.opacity=0;flashPrompt('Interrompido.');return;}f.hp=player.hp;f.t+=dt;bar.querySelector('b').style.transform='scaleX('+Math.min(1,f.t/f.d)+')';P.torso.rotation.x=Math.max(P.torso.rotation.x,.75);if(f.passo)f.passo(f.t/f.d);if(f.som&&(f.s-=dt)<0){f.s=1.6+R();V8.som(f.som,player.pos.x,player.pos.z,{v:.45,prio:1});}if(f.t>=f.d){faz=null;bar.style.opacity=0;f.fim();}}
  function esfola(c,pressa){const T=CORTE[c.k];if(!T)return;const l=lamina(),boa=l==='facao'||l==='adaga',dur=T.t*(pressa?.42:1)*(boa?.8:l?1.05:1.9);
    V8.faz(pressa?'cortando às pressas':'esfolando',dur,()=>{const pod=V8.estado(c),cont=c.comida||0,ruim=pressa||!l||pod!=='fresca'||c.e&&c.e.queimado,ganho=[];c.feita=true;
      for(const k in T){if(k==='t')continue;let n=T[k];if(k==='carne'){n=pod==='podre'?0:Math.max(0,Math.round(n*(pressa?.6:1))-cont);if(n){player.kit.carne+=n;ganho.push(n+' carne');}continue;}let id=k;if((k==='pele'||k==='couroUrso')&&ruim)id='peleRuim';if(k!=='pele'&&pressa&&R()<.5)continue;player.goods[id]=(player.goods[id]||0)+n;if(id==='pele')player.kit.pelo=(player.kit.pelo||0);ganho.push(n+' '+GOODS[id].name.toLowerCase());}
      flashPrompt(ganho.length?ganho.join(' · '):'Nada que preste. Apodreceu.');V8.sangra(c.x,c.z,1.6);if(c.host)c.host.traverse(o=>{if(o.isMesh){o.material=V8.nevoaMat;}});V8.cheiroT=240;if(encumbrance()>1)flashPrompt('A carga pesa: você vai andar mais devagar.');V8.saber(c.k,Math.min(4,(eco.know[c.k]||0)+1));},'esfola');}
  const it=addInteract('vila',0,-999,2.2,'Carcaça',()=>{const c=it.c;if(!c)return;if(V8.carga){larga();return;}
    if(c.esp){if(c.feita)return;V8.faz('raspando o que sobrou',4,()=>{c.feita=true;const n=c.boss?4:1;player.goods.residuo=(player.goods.residuo||0)+n;let x='';if(c.k==='sinos'&&!eco.unico.sino){eco.unico.sino=1;player.goods.sinoPartido=1;x=' · um sino partido, com um nome gravado';}flashPrompt(n+' resíduo da névoa'+x);V8.saber(c.k,4);},'esfola');return;}
    const e=V8.estado(c),n={cervo:'O cervo',lobo:'O lobo',javali:'O javali',urso:'O urso',coelho:'O coelho'}[c.k]||'O animal';
    openChoice('Carcaça '+e,n+(e==='fresca'?' ainda está quente.':e==='passada'?' já endureceu. A pele perdeu valor.':' apodrece. O cheiro vai longe.')+(lamina()?'':' Você não tem lâmina: vai rasgar mais do que cortar.'),[['Esfolar com calma',()=>esfola(c)],['Cortar às pressas — estraga a pele',()=>esfola(c,true)],...(c.k==='urso'||c.k==='mula'?[]:[['Carregar nas costas',()=>{V8.carga=c;flashPrompt('Pesa, pinga e cheira. E larga.');}]]),['Deixar para os corvos',null]]);},{cond:()=>started&&!player.dead&&!faz&&(V8.carga||it.c)});
  const larga=()=>{const c=V8.carga;if(!c)return;V8.carga=null;c.x=player.pos.x+Math.sin(player.yaw)*1.1;c.z=player.pos.z+Math.cos(player.yaw)*1.1;c.zone=player.zone;if(c.host){c.host.position.set(c.x,floorYAt(c.zone,c.x,c.z),c.z);c.host.rotation.set(0,player.yaw+1.5,0);}V8.som('queda',c.x,c.z,{v:.5});};V8.larga=larga;
  function tickCarc(dt){for(const e of enemies)if(e.dead&&!e.gone&&!e.reg){e.reg=1;if(V8.px.laco===e)V8.solta();
        if(e.animal||e.especie){e.alt=0;e.k.g.position.y=floorYAt(e.zone,e.pos.x,e.pos.z);registra(e,e.k.g);V8.som('queda',e.pos.x,e.pos.z,{v:.5});for(let i=0;i<3;i++)V8.sangra(e.pos.x,e.pos.z,1.4,e.especie?1:0);}
        if(e.animal&&e.gr){const G=eco.g[e.gr];G.v=Math.max(0,G.v-1);G.ult=V8.diaR();if(e.animal==='lobo')G.max=Math.max(1,G.max-(R()<.6?1:0));if(!e.porOutro)V8.saber(e.animal,2);}
        else if(!e.animal&&!e.isVillager&&!e.boss&&e.chZ){eco.mortos[e.chZ]=V8.diaR()+(e.especie?6:4)+(R()*3|0);delete eco.hp[e.chZ];if(e.especie)V8.saber(e.especie,3);}}
    let b=null,bd=2.6;for(let i=V8.carcacas.length-1;i>=0;i--){const c=V8.carcacas[i],d=hyp(c.x-player.pos.x,c.z-player.pos.z);if(idade(c)>(c.esp?1:c.feita?1.5:4)&&d>32){some(c);V8.carcacas.splice(i,1);continue;}if(c!==V8.carga&&c.zone===player.zone&&d<bd&&!(c.feita)){bd=d;b=c;}}
    it.c=b;if(V8.carga){const c=V8.carga;it.x=player.pos.x;it.z=player.pos.z;it.zone=player.zone;it.label='Largar a carcaça';c.x=player.pos.x;c.z=player.pos.z;if(c.host){c.host.position.set(player.pos.x-Math.sin(player.yaw)*.28,P.g.position.y+1.22,player.pos.z-Math.cos(player.yaw)*.28);c.host.rotation.set(0,player.yaw+Math.PI/2,0);}if(player.hurtT>.2||player.rollT>0)larga();if((c.pg=(c.pg||0)-dt)<0){c.pg=2.2;V8.pinga(c.x,c.z);}}
    else if(b){it.x=b.x;it.z=b.z;it.zone=b.zone;it.label=b.esp?'Recolher resíduo':'Carcaça — '+V8.estado(b);}else it.z=-999;}

  /* ================= CORVOS ================= */
  const CV=[];function corvo(x,z){const g=new THREE.Group(),B=V8.beast('corvo',{});g.add(B.g);g.scale.setScalar(.95+R()*.2);scene.add(g);const c={g,R:B,x,z,y:0,yaw:R()*6,m:'chao',t:R()*5,hx:x,hz:z,al:0};V8.beasts.push({R:B,host:g,o:c,pz:c.pz={}});CV.push(c);}
  for(let i=0;i<7;i++)corvo(22+R()*9,-32+R()*7);
  V8.revoada=(x,z,r=9)=>{let n=0;for(const c of CV)if(c.m==='chao'&&hyp(c.x-x,c.z-z)<r){c.m='voo';c.t=7+R()*8;c.vy=3;c.a=Math.atan2(c.x-x,c.z-z)+(R()-.5);n++;}if(n){V8.som('asas',x,z,{v:.6,max:60});if(R()<.8)V8.som('corvo',x,z,{v:.6,ref:14,max:110});}return n;};
  let cvT=10;function tickCorvos(dt){const fora=player.zone==='vila',noite=dayCycle.isNight,fog=weather.cur.fog*34;cvT-=dt;if(cvT<0){cvT=14+R()*34;if(fora&&!noite&&fog<.8&&CV.length){const c=CV[R()*CV.length|0];V8.som('corvo',c.x,c.z,{v:.5,ref:16,max:120});}}
    let alvo=null;for(const c of V8.carcacas)if(!c.esp&&c.zone==='vila'&&idade(c)>.02){alvo=c;break;}
    for(const c of CV){const d=hyp(c.x-player.pos.x,c.z-player.pos.z);c.g.visible=fora&&!(noite&&c.m==='chao')&&d<130;if(!fora)continue;c.t-=dt;const p=c.pz;
      if(c.m==='chao'){c.y=0;p.voo=0;p.bica=c.com&&Math.sin(t*1.1+c.hx*3)>-.3?1:0;V8.ocioCorvo(c,p,d,dt);if(d<(hyp(player.vel.x,player.vel.z)>4?11:6.5)){V8.revoada(c.x,c.z,7);continue;}if(c.t<0){c.t=2+R()*5;if(R()<.6){c.yaw+=(R()-.5)*2;c.pl=.45;}if(alvo&&!c.com&&hyp(alvo.x-player.pos.x,alvo.z-player.pos.z)>9){c.m='voo';c.t=3+R()*5;c.vy=3;c.a=Math.atan2(alvo.x-c.x,alvo.z-c.z);}}}
      else{p.voo=1;p.bica=0;p.plana=Math.sin(t*.6+c.hx*2)>.35&&c.t>0?1:0;/* bate, bate, plana */const tx=alvo?alvo.x:c.hx,tz=alvo?alvo.z:c.hz,dd=hyp(tx-c.x,tz-c.z),desce=c.t<0&&hyp(tx-player.pos.x,tz-player.pos.z)>8;const w=desce?Math.atan2(tx-c.x,tz-c.z):c.a+Math.sin(t*.5+c.hx)*.9;c.yaw+=clamp(wrap(w-c.yaw),-2*dt,2*dt);const v=desce?Math.min(8,2+dd):8;c.x+=Math.sin(c.yaw)*v*dt;c.z+=Math.cos(c.yaw)*v*dt;const hy=desce?Math.max(0,Math.min(9,dd*.5-.4)):9+Math.sin(c.hx)*2;c.y+=clamp(hy-c.y,-3.4*dt,3.4*dt);if(!desce)c.a+=dt*.28;if(desce&&dd<1.6&&c.y<.4){c.m='chao';c.t=3+R()*4;c.com=!!alvo;c.y=0;c.x=tx+(R()-.5)*2;c.z=tz+(R()-.5)*2;if(!alvo){c.x=c.hx;c.z=c.hz;}}}
      c.g.position.set(c.x,groundH(c.x,c.z)+c.y,c.z);c.g.rotation.y=c.yaw;}}

  /* ================= DOMÉSTICOS ================= */
  const CUR=V8.curral={x:V8.ALDRIO?-48:-34,z:V8.ALDRIO?224:4,w:9,d:7},dentro=(x,z)=>Math.abs(x-CUR.x)<CUR.w/2&&Math.abs(z-CUR.z)<CUR.d/2;
  {/* cercado, cocho e abrigo de palha — uma só malha */const M=[],add=(g,x,y,z,ry=0,rx=0)=>{g.rotateX(rx);g.rotateY(ry);g.translate(x,y+groundH(x,z),z);M.push(g);},{x,z,w,d}=CUR,post=(a,b)=>{add(new THREE.CylinderGeometry(.06,.08,1.3,6),a,.6,b,R());obstacles.push({x:a,z:b,r:.42});};
    const lado=(ax,az,bx,bz)=>{const n=Math.round(hyp(bx-ax,bz-az)/1.25);for(let i=0;i<n;i++){const u=i/n,v=(i+1)/n,a=ax+(bx-ax)*u,b=az+(bz-az)*u,c=ax+(bx-ax)*v,e=az+(bz-az)*v;post(a,b);for(const h of[.45,.88]){const g=new THREE.BoxGeometry(.05,.10,hyp(c-a,e-b)+.12);const ya=groundH(a,b),yb=groundH(c,e);g.rotateX(Math.atan2(ya-yb,hyp(c-a,e-b)));g.rotateY(Math.atan2(c-a,e-b));g.translate((a+c)/2,(ya+yb)/2+h+(R()-.5)*.05,(b+e)/2);M.push(g);}}};
    lado(x-w/2,z-d/2,x+w/2,z-d/2);lado(x+w/2,z-d/2,x+w/2,z-.9);lado(x+w/2,z+.9,x+w/2,z+d/2);post(x+w/2,z+.9);lado(x+w/2,z+d/2,x-w/2,z+d/2);lado(x-w/2,z+d/2,x-w/2,z-d/2);
    for(const[s,g]of[[-.28,new THREE.BoxGeometry(2.2,.34,.06)],[.28,new THREE.BoxGeometry(2.2,.34,.06)]])add(g,x+2,.34,z-2.4+s);add(new THREE.BoxGeometry(2.2,.06,.56),x+2,.2,z-2.4);
    for(const sx of[-1,1])for(const sz of[-1,1])add(new THREE.CylinderGeometry(.07,.09,sz>0?2.1:1.7,6),x-2.6+sx*1.5,sz>0?1.05:.85,z+1.9+sz*1.1);
    const N=M.map(g=>g.index?g.toNonIndexed():g),c=N.reduce((s,g)=>s+g.attributes.position.count,0),G=new THREE.BufferGeometry();for(const[k,q]of[['position',3],['normal',3],['uv',2]]){const A=new Float32Array(c*q);let o=0;for(const g of N){A.set(g.attributes[k].array,o);o+=g.attributes[k].array.length;}G.setAttribute(k,new THREE.BufferAttribute(A,q));}
    const m=new THREE.Mesh(G,woodD);m.castShadow=m.receiveShadow=true;m.userData.keep=true;scene.add(m);const tl=new THREE.Mesh(new THREE.BoxGeometry(3.7,.16,2.9),roofM());tl.position.set(x-2.6,groundH(x-2.6,z+1.9)+1.98,z+1.9);tl.rotation.x=-.17;tl.castShadow=true;tl.userData.keep=true;scene.add(tl);}
  function roofM(){let m=null;scene.traverse(o=>{if(!m&&o.isMesh&&o.material&&o.material.map&&/thatch|palha/i.test(o.material.name||''))m=o.material;});return m||new THREE.MeshStandardMaterial({color:0x6a5432,map:texCloth,roughness:1});}
  const voz_=k=>(VOZ[k]||['galho1'])[0]; // bicho sem voz própria não derruba o quadro
  const dom=(kind,x,z,o={})=>{const g=new THREE.Group(),B=V8.beast(kind,{tone:o.tone||0});B.g.scale.setScalar((.92+R()*.16)*(kind==='galinha'?1.15:1));g.add(B.g);scene.add(g);const a={kind,g,R:B,pos:new THREE.Vector3(x,0,z),home:[x,z],yaw:R()*6,hp:kind==='galinha'?12:kind==='gato'?20:60,at:'',t:R()*6,sp:0,med:0,conf:R()*.4,pr:.7+R()*.6,pen:o.pen,pz:{p:{}}};V8.beasts.push({R:B,host:g,o:a,pz:a.pz});V8dom.push(a);return a;};
  for(const a of lifeAnimals){scene.remove(a.g);const i=V8.beasts.findIndex(b=>b.o===a);if(i>=0)V8.beasts.splice(i,1);dom(a.kind,a.pos.x,a.pos.z,{tone:V8dom.length%5});}lifeAnimals.length=0;
  dom('cachorro',-17,6,{tone:2});dom('gato',11,-6,{tone:3});for(const[k,n]of[['porco',2],['cabra',2],['ovelha',3],['mula',1]])for(let i=0;i<n;i++)dom(k,CUR.x-3+R()*6,CUR.z-2+R()*4,{tone:i,pen:1});
  const VOZ={porco:['porco',1],cabra:['cabra',1],ovelha:['ovelha',1],mula:['cavalo',.9],galinha:['galinha',1],gato:['gato1',1],cachorro:['late',1]},MED={galinha:3.2,gato:3.6,porco:2.4,cabra:3,ovelha:4.2,mula:2,cachorro:0};
  V8.conta=0;function tickDom(dt){if(player.zone!=='vila'){return;}const h=dayCycle.hour,chuva=weather.cur.rainAmt>.2,px=player.pos.x,pz=player.pos.z,pv=hyp(player.vel.x,player.vel.z);
    let nev=null,nd=52;for(const e of enemies)if(e.especie&&!e.dead&&e.zone==='vila'){const d=hyp(e.pos.x,e.pos.z);if(d<nd+20&&hyp(e.pos.x-px,e.pos.z-pz)<70){nev=e;break;}}const tenso=!!nev||weather.cur.fog>.028&&dayCycle.isNight;
    for(const a of V8dom){if(a.morto)continue;const p=a.pz.p,d=hyp(px-a.pos.x,pz-a.pos.z);a.t-=dt;a.med=Math.max(0,a.med-dt);for(const k in p)p[k]=0;a.pz.rabo=0;a.pz.olha=null;a.pz.pasta=0;a.pz.alert=false;a.pz.orelha=0;let vx=null,vz=null,v=0;if(d>75){continue;}
      const noite=h>a.pr+18.6||h<5.4+a.pr*.5,ruim=player.karma<-20||a.lembra>V8.diaR(),ameaca=(pv>5||player.atkT>0||ruim||V8.carga)&&d<(MED[a.kind]||0)*(player.atkT>0?2.2:1.35);
      if(ameaca&&a.med<=0){a.med=2+R()*1.6;a.fa=Math.atan2(a.pos.x-px,a.pos.z-pz);if(a.kind==='galinha'){V8.som('galinhaSusto',a.pos.x,a.pos.z,{v:.5,max:30});for(const b of V8dom)if(b.kind==='galinha'&&b!==a&&!b.morto&&hyp(b.pos.x-a.pos.x,b.pos.z-a.pos.z)<4){b.med=1.6;b.fa=a.fa+(R()-.5)*2;}}else{const ag=performance.now()*.001;if(a.kind==='gato'){if(d<1.8&&!(ag<(a.vozT||0))){a.vozT=ag+40+R()*30;V8.som('gato2',a.pos.x,a.pos.z,{v:.28,max:18});}}else if(R()<.5&&!(ag<(a.vozT||0))){a.vozT=ag+12+R()*10;V8.som(voz_(a.kind),a.pos.x,a.pos.z,{v:.45,rate:1.1});}}}
      if(a.med>0){if(a.kind==='galinha'&&R()<dt*5)a.fa+=(R()-.5)*2.6;vx=a.pos.x+Math.sin(a.fa)*5;vz=a.pos.z+Math.cos(a.fa)*5;v=a.kind==='galinha'?3.4:a.kind==='gato'?6:3.2;V8.sustoDom(a,p,d,dt);}
      else if(tenso&&a.kind==='cachorro'){const A=nev?Math.atan2(nev.pos.x-a.pos.x,nev.pos.z-a.pos.z):Math.atan2(a.pos.x,a.pos.z);a.yaw+=clamp(wrap(A-a.yaw),-4*dt,4*dt);p.rosna=1;a.pz.alert=true;if(a.t<0){a.t=2.5+R()*5;V8.som(R()<.4?'rosnado':'late',a.pos.x,a.pos.z,{v:.6,ref:10,prio:1,legenda:nev&&R()<.5?'os cães latem para o '+V8.rumo(nev):null});}}
      else if(tenso&&!noite){a.pz.alert=true;if(a.pen&&a.t<0){a.t=4+R()*6;V8.som(voz_(a.kind),a.pos.x,a.pos.z,{v:.35,rate:.9});}}
      else if(a.kind==='cachorro'&&d<(ruim?7:5.5)&&!noite){/* o cão decide o que você é */a.yaw+=clamp(wrap(Math.atan2(px-a.pos.x,pz-a.pos.z)-a.yaw),-4*dt,4*dt);
        if(ruim||a.conf<.12&&d<3){p.rosna=1;a.pz.rabo=-.6;if(a.t<0){a.t=3+R()*3;V8.som('rosnado',a.pos.x,a.pos.z,{v:.5,prio:1,legenda:'o cão enrijece a cauda'});}}
        else{a.conf=Math.min(1,a.conf+dt*(pv<3?.02:-.01));a.pz.rabo=1;if(d<2.2){if(pv<.5){const u=a.conf>.75&&Math.sin(t*.45+a.pr*9)>.5;p.brinca=u?1:0;p.senta=a.conf>.5&&!u?1:0;p.fareja=a.conf<.5?1:0;}}else if(a.conf>.45&&d>2.4){vx=px;vz=pz;v=pv>4?4.2:2;}}}
      else if(noite){const pol=a.kind==='galinha';if(hyp(a.home[0]-a.pos.x,a.home[1]-a.pos.z)>1.1&&!a.pen){[vx,vz]=a.home;v=1.3;}else if(a.kind==='gato'){if(a.t<0){a.t=5+R()*9;a.ax=a.home[0]+(R()-.5)*22;a.az=a.home[1]+(R()-.5)*22;}vx=a.ax??a.pos.x;vz=a.az??a.pos.z;v=1.2;}else if(pol)p.deita=1;else p[a.kind==='cachorro'||a.kind==='porco'||a.pr>1?'enrosca':'deita']=1;}
      else if(chuva&&a.kind!=='porco'){const[sx,sz]=a.pen?[CUR.x-2.6+Math.sin(a.home[0]*7)*1.2,CUR.z+1.9+Math.cos(a.home[1]*5)*.8]:a.home;a.molhou=1;if(hyp(sx-a.pos.x,sz-a.pos.z)>.6){vx=sx;vz=sz;v=1.8;}else if(a.kind!=='galinha')p.deita=a.kind==='cachorro'?1:0;}
      else if(a.molhou){if(!a.sac)a.sac=1.4;p.sacode=1;a.sac-=dt;if(a.sac<=0){a.sac=0;a.molhou=0;}}
      else if(a.pen&&(h>6.6&&h<7.6||h>16.8&&h<17.7)){const i=V8dom.indexOf(a)%5,sx=CUR.x+1.1+i*.45,sz=CUR.z-1.5;if(hyp(sx-a.pos.x,sz-a.pos.z)>.5){vx=sx;vz=sz;v=1.4;}else{a.yaw+=wrap(Math.PI-a.yaw)*dt*3;a.pz.pasta=1;}}
      else{if(a.t<0){const r=R();a.t=4+R()*9;a.at=r<.42?'anda':V8.costumeDom(a,h);if(a.at==='anda'){const q=a.pen?0:a.kind==='galinha'?4:11;if(a.pen){a.ax=CUR.x+(R()-.5)*(CUR.w-2);a.az=CUR.z+(R()-.5)*(CUR.d-2);}else{a.ax=a.home[0]+(R()-.5)*q*2;a.az=a.home[1]+(R()-.5)*q*2;}}if(R()<.14&&d<34){const[q,w]=VOZ[a.kind];if(a.kind!=='cachorro')V8.som(q,a.pos.x,a.pos.z,{v:.35,rate:w,max:40});}}
        if(a.at==='anda'){if(hyp(a.ax-a.pos.x,a.az-a.pos.z)>.5){vx=a.ax;vz=a.az;v=a.kind==='galinha'?.8:1.2;}else{a.at=V8.costumeDom(a,h);a.t=Math.max(a.t,4);}}else if(a.at==='pasta')a.pz.pasta=1;else{p[a.at]=1;V8.ocioDom(a,p,dt);}}
      if(vx!==null){const w=Math.atan2(vx-a.pos.x,vz-a.pos.z);a.yaw+=clamp(wrap(w-a.yaw),-6*dt,6*dt);a.sp+=(v-a.sp)*Math.min(1,dt*5);}else a.sp*=Math.exp(-dt*9);
      if(a.sp>.03){a.pos.x+=Math.sin(a.yaw)*a.sp*dt;a.pos.z+=Math.cos(a.yaw)*a.sp*dt;if(!a.pen)collide(a.pos,.3,'vila');}if(a.pen){a.pos.x=clamp(a.pos.x,CUR.x-CUR.w/2+.7,CUR.x+CUR.w/2-.7);a.pos.z=clamp(a.pos.z,CUR.z-CUR.d/2+.8,CUR.z+CUR.d/2-.7);if(a.pos.z<CUR.z-1.6&&Math.abs(a.pos.x-CUR.x-2)<1.5)a.pos.z=CUR.z-1.6;for(const b of V8dom)if(b.pen&&b!==a&&!b.morto){const x=a.pos.x-b.pos.x,z=a.pos.z-b.pos.z,q=hyp(x,z);if(q<.95&&q>.01){a.pos.x+=x/q*dt*.8;a.pos.z+=z/q*dt*.8;}}}
      a.g.position.set(a.pos.x,groundH(a.pos.x,a.pos.z),a.pos.z);a.g.rotation.y=a.yaw;}
    /* ferir o que é dos outros tem dono */
    if(player.atkT>0&&player.hitDone&&!V8.golpeou){V8.golpeou=true;const w=WEAPONS[player.weapon];if(w.type!=='ranged')for(const a of V8dom){if(a.morto)continue;const d=hyp(a.pos.x-px,a.pos.z-pz);if(d<w.range&&Math.abs(wrap(Math.atan2(a.pos.x-px,a.pos.z-pz)-player.yaw))<w.arc*.8){a.hp-=w.dmg;a.med=5;a.fa=player.yaw;a.lembra=V8.diaR()+4;a.conf=0;V8.esguicho(a.pos.x,groundH(a.pos.x,a.pos.z)+.4,a.pos.z,8);V8.sangra(a.pos.x,a.pos.z,1);V8.som(a.kind==='cachorro'?'gane':voz_(a.kind),a.pos.x,a.pos.z,{v:.8,rate:1.2,prio:2});player.trust-=2;
            const dono=villagers.find(v=>!v.dead&&v.zone==='vila'&&!v.isKid&&hyp(v.pos.x-px,v.pos.z-pz)<22);if(a.hp<=0){a.morto=true;a.g.userData.morto=true;registra({pos:a.pos,zone:'vila',animal:a.kind,kind:'animal'},a.g);player.trust-=5;addKarma(-12,'Você matou um bicho da vila.');}else addKarma(-3);if(dono)showDialogue(dono.name||'Um aldeão',a.morto?'Esse bicho tinha nome. O seu, a gente vai esquecer.':'Larga o animal! Ele não fez nada contra você.');break;}}}
    if(player.atkT<=0)V8.golpeou=false;}

  /* ================= passo do mundo ================= */
  let pT=0,ud=V8.diaR();const _us=updateSystems;updateSystems=function(dt){_us(dt);if(!started)return;if(V8.diaR()!==ud){if(V8.diaR()>ud)V8.viraDia();ud=V8.diaR();}pT-=dt;if(pT<0){pT=.5;povoa();V8.cheiroT=Math.max(0,(V8.cheiroT||0)-.5);}
    for(const P of V8.packs)alc(P,dt);for(let i=V8.packs.length-1;i>=0;i--)if(!V8.packs[i].m.some(e=>!e.dead&&!e.gone))V8.packs.splice(i,1);
    tickCarc(dt);tickCorvos(dt);tickDom(dt);tickFaz(dt);if(V8.sinoT>0)V8.nev.sino=1;V8.tickAr(dt);V8.tickPoderes(dt);V8.tickSom(dt);V8.tickPart(dt);V8.tickSangue(dt);V8.tickMarca(dt);V8.tickLaco();
    for(const e of enemies){if(e.ring)V8.semAnel(e);if(e.k.F&&e.zone===player.zone&&hyp(e.pos.x-player.pos.x,e.pos.z-player.pos.z)<75)V8.poseFiend(e.k.F,e.dead?0:e.sp||0,dt,e.dead?{cai:1}:e.st||{});if((e.animal||e.especie)&&!e.dead&&e.hurtT>.2)V8.saber(V8.chave(e),2);else if((e.animal||e.especie)&&!e.dead&&!eco.know[V8.chave(e)]){const d=hyp(e.pos.x-player.pos.x,e.pos.z-player.pos.z);if(d<22&&Math.abs(V8.angTela(e.pos.x,e.pos.z))<.6)V8.saber(V8.chave(e),1);}}};
  const alc=(P,dt)=>V8.alcateia(P,dt);

  /* ---- salvar e recuperar ---- */
  const _sg=saveGame;saveGame=function(){const ok=_sg();if(ok)try{const d=JSON.parse(localStorage.getItem(SAVE_KEY));d.v8=V8.paraSave();localStorage.setItem(SAVE_KEY,JSON.stringify(d));}catch(e){console.warn('v8 save',e);}return ok;};
  V8.paraSave=()=>({v:1,g:Object.fromEntries(Object.entries(eco.g).map(([k,q])=>[k,[q.v,q.max,q.ult]])),mortos:eco.mortos,hp:eco.hp,know:eco.know,unico:eco.unico,carc:V8.carcacas.filter(c=>c.zone==='vila').map(c=>({x:+c.x.toFixed(1),z:+c.z.toFixed(1),k:c.k,dia:+c.dia.toFixed(2),f:c.feita?1:0,esp:c.esp?1:0})),goods:Object.fromEntries(Object.keys(GOODS).map(k=>[k,player.goods[k]||0])),dom:V8dom.map(a=>[a.morto?1:0,+a.conf.toFixed(2),a.lembra||0]),...(V8.saveExtra?V8.saveExtra():{})});
  const _as=applySave;applySave=function(d){_as(d);const v=d.v8;for(const e of enemies)if(e.gr)tira(e);V8.packs.length=0;for(const c of V8.carcacas.splice(0))some(c);for(const[id,,,,n]of GR)eco.g[id]={v:n,max:n,ult:0};eco.mortos={};eco.hp={};eco.know={};eco.unico={};ud=V8.diaR();
    if(v){const num=(x,a,b,q=0)=>Number.isFinite(+x)?clamp(+x,a,b):q;for(const id in eco.g)if(v.g&&Array.isArray(v.g[id])){const[a,b,c]=v.g[id];eco.g[id]={v:num(a,0,6),max:num(b,0,6,1),ult:num(c,0,1e5)};}
      for(const k in v.mortos||{})eco.mortos[k]=num(v.mortos[k],0,1e6);for(const k in v.hp||{})eco.hp[k]=num(v.hp[k],.01,1,1);for(const k in v.know||{})eco.know[k]=num(v.know[k],0,4);Object.assign(eco.unico,v.unico);
      for(const k in GOODS)if(v.goods&&v.goods[k]!==undefined)player.goods[k]=num(v.goods[k],0,999);
      for(const c of(v.carc||[]).slice(0,14)){const g=new THREE.Group();if(!c.esp){const B=V8.beast(c.k);B.dt=3;g.add(B.g);g.userData.morto=true;V8.beasts.push({R:B,host:g,o:{}});}g.position.set(c.x,groundH(c.x,c.z),c.z);scene.add(g);V8.carcacas.push({x:c.x,z:c.z,zone:'vila',k:c.k,esp:!!c.esp,dia:c.dia,feita:!!c.f,host:g});}
      (v.dom||[]).forEach((q,i)=>{const a=V8dom[i];if(!a)return;a.conf=num(q[1],0,1);a.lembra=q[2]||0;if(q[0]&&!a.morto){a.morto=true;a.g.visible=false;}});}
    if(V8.applyExtra)V8.applyExtra(v||{});};
}
