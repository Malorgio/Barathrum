/* ---------- ROUPA EM CAMADAS (docs/ITENS-ROUPAS.md) ----------
   Camisa, túnica, acolchoado, malha ou placa, e o que vai por cima. Metal sem acolchoado por baixo
   machuca quem veste: protege menos e cansa mais. Cada peça tem água e ruído; a tirada de morto fica
   folgada até alguém ajustar. Valor em cobres: prata vezes 4. */
camadas:{
  const PE=V8.PECAS,COB=V8.COB,ENC=V8.encaixes,PT=V8.PT,CO=V8.coisas,LO=V8.LOJAS,R=Math.random,fe=t=>flashPrompt(t);
  if(!PE||!COB||!ENC){console.warn('camadas sem mochila');break camadas;}
  ENC.push(['touca','Sob o elmo'],['pele','Camisa'],['roupa','Túnica'],['acolch','Acolchoado'],['sinal','Joia']);Object.assign(PT,{touca:[1,1],pele:[2,2],roupa:[2,2],acolch:[2,3],sinal:[1,1]});
  /* chave: [nome, encaixe, kg, valor, proteção, calor, raridade, forma no corpo, carga, fala] */
  Object.assign(PE,{
   coifaA:['Coifa acolchoada','touca',.3,36,.01,.2,'comum',{},0,'Sem ela, malha e elmo machucam quem veste.'],
   veu:['Véu de luto','cabeca',.1,48,0,0,'incomum',{hood:1},0,'Quem o usa não é interrompido. Usado em falso, ofende.'],
   elmoF:['Elmo fechado','cabeca',3.2,760,.12,.1,'epico',{helm:'grande'},0,'Cobre tudo. Estreita a vista e abafa o som.'],
   mascara:['Máscara de coveiro','cabeca',.5,136,.01,.12,'raro',{hood:1},0,'A erva do bico segura o cheiro de cova. Abafa a fala.'],
   camisa:['Camisa de linho','pele',.3,24,0,.1,'comum',{},0,'Sem ela, lã e malha assam a pele.'],
   tunica:['Túnica de lã','roupa',.9,48,.01,.25,'comum',{},0,'A roupa comum. Remendada, vale metade.'],
   armar:['Gibão de armar','acolch',2.8,180,.05,.35,'incomum',{},0,'O gambeson que se usa por baixo. A base da malha.'],
   capaChuva:['Capa de chuva encerada','costas',1.3,128,0,.12,'incomum',{costas:'la'},0,'Não deixa passar água. Estala no frio e denuncia.'],
   capaNevoa:['Capa de névoa','costas',1.1,80,0,.25,'incomum',{costas:'la'},0,'Cinza da cor do nevoeiro. Dez passos a menos para ser visto.'],
   luvasArq:['Luvas de arqueiro','maos',.15,48,0,0,'incomum',{maos:'couro'},0,'Três dedos nus. A corda não corta depois do décimo tiro.'],
   manopMalha:['Manoplas de malha','maos',1.1,240,.03,0,'incomum',{maos:'ferro'},0,'Segura-se a lâmina alheia. Perde-se tato.'],
   manopPlaca:['Manoplas de placa','maos',1.6,520,.05,0,'raro',{maos:'ferro'},0,'Soco vira arma. Não se costura com elas.'],
   calcasLa:['Calças de lã','pernas',.8,40,.01,.25,'comum',{pernas:1},0,'A de sempre. Molhada, dobra de peso.'],
   grevasCouro:['Grevas de couro','joelhos',1,88,.02,.1,'comum',{},0,'Espinho, cobra e cão.'],
   grevasPlaca:['Grevas de placa','joelhos',3.4,560,.06,0,'raro',{joelhos:1},0,'Joelho e canela. Na lama, cada passo cobra.'],
   sandalias:['Sandálias','pes',.4,24,0,0,'comum',{},0,'Areia quente sem assar o pé. Neve com elas é ferida.'],
   botasViagem:['Botas de viagem','pes',1.2,120,.01,.22,'comum',{pes:'couro'},0,'Gastam por légua, não por golpe.'],
   botasPesc:['Botas de pescador','pes',2.2,136,.01,.2,'incomum',{pes:'couro'},0,'Água até a coxa. Se entrar por cima, puxam para o fundo.'],
   coldre:['Coldre de faca','cintura',.2,24,0,0,'comum',{cintura:1},1,'Saca-se a faca sem abrir a bolsa.'],
   bolsaErvas:['Bolsa de ervas','cintura',.3,48,0,0,'comum',{cintura:1},2,'Separa as plantas: não se misturam nem mofam.'],
   bolsaMoedas:['Bolsa de moedas','cintura',.15,20,0,0,'comum',{cintura:1},0,'Sem ela a prata solta-se no bolso. Com ela, tilinta.'],
   aneis:['Anéis e pulseiras','sinal',.05,100,0,0,'incomum',{},0,'Dinheiro que não tilinta. Cobrador olha a mão primeiro.'],
   brincos:['Brincos e joias','sinal',.03,240,0,0,'raro',{},0,'Abre conversa em casa rica e fecha na taverna.'],
   colarDentes:['Colar de dentes','sinal',.15,36,0,0,'incomum',{},0,'Em Hrafnvik conta respeito. Em Aurelia, bárbaro.']});
  PE.capaLa[0]='Manto de viagem';PE.nasal[0]='Capacete nasal';PE.luvasCouro[0]='Luvas de trabalho';PE.bracCouro[0]='Braceletes de couro';PE.cintoB[0]='Cinto da cidade';PE.capaLa[9]='De dia é capa. De noite é cobertor.';
  if(V8.pecasFerro)V8.pecasFerro.push('elmoF','manopMalha','manopPlaca','grevasPlaca');
  /* o que já é acolchoado não leva outro por baixo; elmo inteiro que vem com a armadura cobre a touca */
  const META=id=>['malha','camisaMalha','malhaSineiro','escamas','peitoral','talas','bandas','placaEnferrujada','meiaArmadura','placa','armaduraBispo','completa','lamelar','quinto','couracaOgro','vigilia','couroBatido'].includes(id);
  for(const id of['acolchoada','couro','gibaoPeles','linotorax','cordame','couroRef'])COB[id]=((COB[id]||'')+' acolch').trim();
  /* água 0 a 3, ruído 0 a 3 */
  const AR={capuz:[1,0],gorro:[0,0],palha:[1,0],veu:[0,0],coifaA:[0,0],coifa:[0,1],nasal:[1,1],celada:[1,2],elmoF:[1,2],mascara:[2,0],cachecol:[0,0],golaPele:[1,0],gorjal:[0,1],sininho:[3,1],ombCouro:[1,0],ombFerro:[1,2],cotovel:[1,1],bracCouro:[1,0],bracFerro:[1,1],camisa:[0,0],tunica:[1,0],armar:[0,0],capaLa:[2,0],capaPele:[1,0],capaChuva:[3,1],capaNevoa:[1,0],luvasLa:[0,0],luvasCouro:[1,0],luvasArq:[1,0],manopMalha:[0,1],manopPlaca:[1,2],calcas:[0,0],calcasLa:[0,0],joelheiras:[1,1],grevasCouro:[2,0],grevasPlaca:[1,2],botasPele:[1,0],botasMato:[1,0],sandalias:[0,0],botasViagem:[2,1],botasPesc:[3,1],cintoB:[1,0],coldre:[1,0],bolsaErvas:[2,0],bolsaMoedas:[1,2],mochila:[2,1],sacola:[0,0],alforje:[2,0],aneis:[3,1],brincos:[3,0],colarDentes:[3,1]};
  const RUA=id=>/^(malha|malhaSineiro|camisaMalha|escamas|lamelar|quinto|talas|peitoral)$/.test(id)?2:/^(bandas|placa|meiaArmadura|completa|armaduraBispo|placaEnferrujada)$/.test(id)?3:/^(couro|couroRef|couroBatido|couracaOgro)$/.test(id)?1:0;
  const FOL=V8.folga={},cobre=s=>(COB[player.armor]||'').split(' ').includes(s),uso=()=>Object.entries(V8.eq).filter(([s,id])=>s!=='reserva'&&PE[id]&&!cobre(s)).map(([,id])=>id);
  const cru=()=>META(player.armor)&&!(V8.eq.acolch&&PE[V8.eq.acolch]);/* metal direto na pele */
  V8.camada={cru,ruido:()=>Math.max(RUA(player.armor),...uso().map(id=>Math.min(3,(AR[id]||[0,0])[1]+(FOL[id]?1:0))),0),agua:()=>{const c=V8.eq.costas;return c&&!cobre('costas')&&AR[c]?AR[c][0]:0;},AR};
  /* ---- proteção, calor e fôlego ---- */
  const _bon=V8.bon;V8.bon=k=>{let v=_bon(k);
    if(k==='prot'||k==='golpe'){if(cru())v-=ARMORS[player.armor].prot*armorEff()*.3;const h=V8.eq.cabeca;if(h&&/^(coifa|nasal|celada|elmoF)$/.test(h)&&!V8.eq.touca&&!cobre('cabeca'))v-=PE[h][4]*.4;
      if(k==='golpe')for(const id of uso())if(FOL[id]&&R()<.025)V8.gasto[id]=Math.max(0,(V8.gasto[id]??60)-1);}
    if(k==='warm'&&player.wet>55)for(const id of uso())if(AR[id]&&AR[id][0]<2)v-=PE[id][5]*.5;/* encharcada, esquenta metade */
    return v;};
  const _us=updateSurvival;let avisou=0;updateSurvival=function(dt){const m0=player.wet,s0=player.st;_us(dt);if(!started||player.dead)return;
    const a=V8.camada.agua(),chuva=!(player.terrain&&player.terrain.water)&&player.wet>m0;if(chuva&&a>=2)player.wet=m0+(player.wet-m0)*(a>2?.12:.35);
    if(cru()){if(Math.hypot(player.vel.x,player.vel.z)>5)player.st=Math.max(0,player.st-dt*1.1);if(!avisou){avisou=1;fe('O metal come a pele. Falta acolchoado por baixo.');}}else avisou=0;
    for(const id in FOL)if((V8.gasto[id]??60)>=59){delete FOL[id];fe(PE[id][0]+': ajustada no seu corpo.');}};
  /* roupa molhada pesa: lã e linho bebem até 60% do próprio peso, o encerado não */
  const encharca=()=>{const w=(player.wet||0)/100;if(w<.05)return 0;let kg=0;for(const id of uso())if((AR[id]?AR[id][0]:0)<2)kg+=PE[id][2]*.6;if(!META(player.armor))kg+=1.2;return kg*w;};
  {const o=carryWeight;carryWeight=function(){return Math.round((o()+encharca())*10)/10;};}
  /* sol do deserto e da cinza: roupa quente demais cobra água e fôlego. Sombra, chuva, noite e roupa leve aliviam */
  const solForte=()=>{if(player.zone!=='vila'||!V8.relevo)return 0;const h=dayCycle.hour,alto=Math.max(0,Math.min(1,(h-8.5)/2,(18-h)/2));if(!alto||(player.terrain&&player.terrain.shelter))return 0;
    const q=n=>V8.relevo.peso(n,player.pos.x,player.pos.z)||0;return alto*Math.min(1,q('areia')+q('seco')*.4+q('cinza')*.35)*(1-Math.min(1,weather.cur.rainAmt*3))*(player.wet>30?.4:1);};
  const abafa=()=>Math.max(0,ARMORS[player.armor].warm+V8.bon('warm')+(META(player.armor)?.35:0)-.55);
  let tS=0,solA=0,calA=0;const _uc=updateSurvival;updateSurvival=function(dt){_uc(dt);if(!started||player.dead)return;if((tS-=dt)<0){tS=.5;solA=solForte();}
    const c=V8.camada.sol=Math.min(1,solA*abafa());if(c>.08){player.thirst=Math.max(0,player.thirst-dt*.16*c);if(Math.hypot(player.vel.x,player.vel.z)>5)player.st=Math.max(0,player.st-dt*2.2*c);}
    if(c>.3&&!calA){calA=1;fe('O sol entra na roupa e não sai. Tire uma camada, ou beba.');}else if(c<.1)calA=0;};
  V8.camada.encharca=encharca;V8.camada.abafa=abafa;
  /* roupa de outro povo é notada por quem está perto. É só reação: preço e guarda não mudam */
  const POVO=v=>v.sal||v.salKid?'sal':v.fer?'fer':v.sel?'aur':v.der?'der':v.ukh?'ukh':v.hra?'hra':v.nev?'nev':'ald',PELO=/^(golaPele|capaPele|botasPele)$/;
  const repara=(id,q)=>q==='aur'&&id==='colarDentes'?'vê os dentes no seu pescoço e puxa a criança para perto.':q==='hra'&&id==='colarDentes'?'conta os dentes do seu colar e abre passagem.':q==='hra'&&id==='sandalias'?'olha os seus pés na sandália e balança a cabeça.':
    q==='ukh'&&PELO.test(id)?'olha a pele no seu corpo e aponta para o sol.':q==='aur'&&PELO.test(id)?'torce o nariz para a pele que você veste.':id==='mascara'?'vê o bico da máscara e procura quem morreu.':id==='elmoF'?'não acha os seus olhos no elmo e recua um passo.':
    id==='veu'?'baixa a voz ao ver o véu de luto.':q==='der'&&id==='capaNevoa'?'confunde a sua capa com a de outro e olha duas vezes.':'';
  const visto={};let tR=2,ult=-1e9;const _ur=updateSurvival;updateSurvival=function(dt){_ur(dt);if(!started||player.dead||player.zone!=='vila'||(tR-=dt)>0)return;tR=.8;const t=performance.now();if(t-ult<45e3)return;
    const W=[...uso(),'a:'+player.armor,'s:'+player.shieldType];for(const v of villagers){if(!v.pos||!v.g||!v.g.visible||v.hostile)continue;const dx=v.pos.x-player.pos.x,dz=v.pos.z-player.pos.z;if(dx*dx+dz*dz>16)continue;const q=POVO(v);
      for(const id of W){const k=q+id,l=V8.camada.repara(id,q);if(!l||visto[k]&&t-visto[k]<12e5)continue;visto[k]=ult=t;fe((v.named&&v.name?v.name.split(',')[0]:'Alguém')+' '+l);return;}}};
  V8.camada.repara=repara;
  /* quem faz barulho é ouvido de mais longe; calado, de mais perto */
  const _fa=V8.faro;V8.faro=(b,e)=>_fa(b,e)*[.94,1,1.1,1.22][V8.camada.ruido()]*(V8.eq.costas==='capaNevoa'&&!cobre('costas')?.88:1);
  if(V8.cheiro){const c=V8.cheiro;V8.cheiro=()=>c()*(V8.eq.cabeca==='mascara'&&!cobre('cabeca')?.6:1);}
  {const o=V8.preco;V8.preco=function(k,vende,e){const q=o(k,vende,e);if(!vende&&V8.eq.periapto==='brincos')q.p=Math.max(1,Math.round(q.p*1.05));if(!vende&&['anel1','anel2','anel3','anel4'].some(s=>V8.eq[s]==='aneis'))q.p=Math.max(1,Math.round(q.p*.97));if(vende&&k.startsWith('p:')&&FOL[k.slice(2)])q.p=Math.max(1,Math.round(q.p*.7));return q;};}
  /* ---- ficha ---- */
  const AG=['encharca','aguenta garoa','aguenta chuva','não entra'],RU=['calada','pano e couro','metal que bate','acorda a rua'];
  const _fi=V8.ficha;V8.ficha=it=>{let h=_fi(it);const[a,b]=(it.k||'').split(':');if(a==='p'&&AR[b])h=h.replace('</dl>','<dt>Água</dt><dd>'+AG[AR[b][0]]+'</dd><dt>Barulho</dt><dd>'+RU[Math.min(3,AR[b][1]+(FOL[b]?1:0))]+'</dd>'+(FOL[b]?'<dt>Medida</dt><dd><i class="r">de outro corpo: folgada. O ferreiro ajusta ao consertar</i></dd>':'')+'</dl>');
    if(a==='a'){h=h.replace('</dl>','<dt>Barulho</dt><dd>'+RU[RUA(b)]+'</dd>'+(META(b)?'<dt>Por baixo</dt><dd>'+(V8.eq.acolch?'acolchoado, como deve ser':'<i class="r">pede acolchoado: sem ele, protege menos e cansa</i>')+'</dd>':'')+'</dl>');}return h;};
  /* ---- desenho: o que não tem prancha continua como estava ---- */
  const DZ={capuz:'Capuz de lã',palha:'Chapéu de palha',coifa:'Coifa de malha',nasal:'Capacete nasal',veu:'Véu de luto',elmoF:'Elmo fechado',mascara:'Máscara de coveiro',coifaA:'Coifa acolchoada',camisa:'Camisa de linho',tunica:'Túnica de lã',armar:'Gambeson',capaLa:'Manto de viagem',capaChuva:'Capa de chuva encerada',luvasCouro:'Luvas de trabalho',luvasArq:'Luvas de arqueiro',manopMalha:'Manoplas de malha',manopPlaca:'Manoplas de placa',bracCouro:'Braceletes de couro',calcasLa:'Calças de lã',grevasCouro:'Grevas de couro',grevasPlaca:'Grevas de placa',botasViagem:'Botas de viagem',botasPesc:'Botas de pescador',sandalias:'Sandálias',cintoB:'Cintos das cidades',bolsaMoedas:'Bolsa de moedas',bolsaErvas:'Bolsa de ervas',coldre:'Coldre de faca',aneis:'Anéis e pulseiras',brincos:'Brincos e joias',colarDentes:'Colar de dentes'},F=V8.estudio&&V8.estudio.FAB;
  for(const id in DZ){const n=DZ[id],k='p:'+id;if(!CO||!CO.LV[n]||!V8.coisas.de){console.warn('roupa sem desenho: '+n);continue;}V8.coisas.de[k]=n;if(F)F[k]=g=>{const o=CO.malha(n,.5);o.geometry=o.geometry.clone();o.castShadow=false;g.add(o);};}
  /* ---- quem vende ---- */
  if(LO){const S={feirante:['camisa','tunica','calcasLa','sandalias'],curtidor:['armar','coifaA','grevasCouro','botasViagem','luvasArq','coldre','bolsaMoedas','bolsaErvas','luvasCouro'],ifigenia:['camisa','tunica','calcasLa','coifaA','capaChuva','veu'],leocadia:['botasPesc','aneis','capaChuva'],nevoa:['capaNevoa','mascara','brincos','colarDentes']};
    for(const id in S)if(LO[id]&&LO[id][3])for(const k of S[id])if(!LO[id][3].some(e=>(Array.isArray(e)?e[0]:e)==='p:'+k))LO[id][3].push(['p:'+k,1]);}
  /* ---- peça de morto: folgada e gasta ---- */
  const VEST=[[/soldad|guarda|mil[ií]cia|carcereir|cerco|nave/i,['armar','coifaA','coifa','bracCouro','botasViagem','manopMalha','camisa']],[/mineir|capataz/i,['luvasCouro','calcasLa','camisa','botasViagem']],[/sacrist|cripta|monge|sineir/i,['capuz','veu','mascara','camisa','sandalias']],[/./,['camisa','tunica','calcasLa','capuz','cachecol','luvasLa','grevasCouro']]];
  const _rd=rollDrop;rollDrop=function(e){_rd(e);if(!e||e.isVillager||e.animal||e.boss||e.especie||R()>.10||!V8.caiItem)return;const n=(e.baseName||'')+' '+(e.name||''),L=VEST.find(b=>b[0].test(n))[1].filter(id=>!V8.posse.includes(id));if(!L.length)return;const id=L[Math.floor(R()*L.length)];
    V8.caiItem(e.zone,e.pos.x+.2,e.pos.z+.9,'p:'+id,PE[id][0],DZ[id],()=>{FOL[id]=1;V8.gasto[id]=Math.round(18+R()*24);});};
  /* ---- guardar; save de antes das camadas ganha o acolchoado que a armadura de metal já supunha ---- */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),camadas:{f:Object.keys(FOL)}});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{_ax(v);for(const k in FOL)delete FOL[k];const c=v&&v.camadas;if(c&&Array.isArray(c.f))for(const id of c.f)if(PE[id]&&V8.posse.includes(id))FOL[id]=1;
    if(!c&&v&&Array.isArray(v.posse)&&[...ownedArmors].some(META)){for(const id of['armar','coifaA'])if(!V8.posse.includes(id))V8.posse.push(id);V8.eq.acolch=V8.eq.acolch||'armar';V8.eq.touca=V8.eq.touca||'coifaA';equipArmor(player.armor);}};
}
