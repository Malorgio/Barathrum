/* ---------- V8.89zt — QUINZE ENCAIXES ----------
   Quatro anéis, periapto, diadema, cinto, elmo, armadura, botas, luvas, capa, mão direita, mão esquerda e costas.
   O que vai por baixo da armadura se veste sozinho, sem ocupar encaixe. Nada aqui é mágico: cada joia faz o que a matéria faz. */
encaixes:{
  const PE=V8.PECAS,ENC=V8.encaixes,PT=V8.PT;if(!PE||!ENC)break encaixes;
  const nome={cabeca:'Elmo',tronco:'Armadura',maos:'Luvas',pes:'Botas',costas:'Capa',cintura:'Cinto',reserva:'Costas'};for(const e of ENC)if(nome[e[0]])e[1]=nome[e[0]];
  ENC.push(['anel','Anel'],['anel1','Anel'],['anel2','Anel'],['anel3','Anel'],['anel4','Anel'],['periapto','Periapto'],['diadema','Diadema']);Object.assign(PT,{anel:[1,1],periapto:[1,1],diadema:[2,1]});
  PE.aneis[1]='anel';PE.brincos[1]='periapto';PE.colarDentes[1]='periapto';PE.sininho[1]='periapto';PE.veu&&(PE.veu[1]='diadema');
  /* chave: [nome, encaixe, kg, valor, proteção, calor, raridade, forma, carga, história], e em FX o que muda */
  Object.assign(PE,{
   anFerreiro:['Anel de brasa fria','anel',.03,90,0,.10,'incomum',{},0,'Bento Forja o batia toda noite, para não dormir antes do fogo. Ferro grosso, aquecido tantas vezes que guarda calor até a manhã. Tirou do dedo no dia em que deixou a forja apagar.'],
   anMula:['Anel do almocreve','anel',.04,80,0,0,'incomum',{},6,'Um gancho no lado de dentro segura a correia do fardo. Pertenceu a um almocreve que levou a mesma carga por vinte anos sem perguntar o que era. O dedo dele foi achado junto.'],
   anGuarda:['Anel da promessa não cumprida','anel',.05,160,.03,0,'raro',{},0,'Selo largo, de aparar lâmina no punho. O guarda jurou não abrir o portão, e abriu para o irmão. Entregou o anel antes do julgamento, e ninguém quis usá-lo depois.'],
   anRemo:['Anel do remador','anel',.03,85,0,0,'incomum',{},0,'Osso de baleia, gasto por dentro. Remador da Baía aprende a respirar no compasso dele. O dono contava as remadas da dívida do pai, e morreu devendo onze.'],
   anParteira:['Anel da parteira','anel',.02,190,0,0,'raro',{},0,'Uma lâmina curta dobra para dentro da palma, para cortar cordão e pano. Trezentos partos, diz a conta riscada. Embaixo, menor, a outra conta.'],
   anMendigo:['Aro do faminto','anel',.02,60,0,0,'incomum',{},0,'Lata de panela, apertado de propósito. O dono comia menos cada vez que lembrava dele. Deixou a parte dele para os filhos, e os filhos não souberam.'],
   anCoveiro:['Anel de crina','anel',.01,150,0,0,'raro',{},0,'Trançado com o cabelo de quem não teve enterro. Os bichos do mato estranham o cheiro e dão a volta. O coveiro nunca disse de quem era a trança mais clara.'],
   anVerdugo:['Anel do carrasco','anel',.06,420,0,0,'epico',{},0,'Pesa no dedo que solta a corda. Quem o herdou jurou parar depois do centésimo. A borda tem cento e catorze riscos.'],
   anNoiva:['Aliança de Hedda','anel',.01,900,.01,0,'lendario',{},0,'Hedda esperou o barco sete invernos com ela no dedo. No oitavo desceu ao fiorde para buscar o marido, e só a aliança voltou, presa num anzol. Quem a usa ouve melhor a água.'],
   peCinza:['Periapto de cinza','periapto',.08,130,0,.12,'incomum',{},0,'Um vidro com a cinza da casa de quem o fez. A família saiu, a porta ficou trancada por fora. O dono carregou o resto deles no peito para nunca mais ter frio.'],
   peSal:['Periapto de sal','periapto',.12,170,0,0,'raro',{},0,'Pedra de sal costurada em couro. Lambida na estrada, segura a sede por mais um dia. O último dono morreu a duas léguas do poço, com ela inteira: guardava para a filha.'],
   peCulpa:['Prego do altar','periapto',.10,440,.02,0,'epico',{},0,'Arrancado do altar pelo homem que o pregou. Usava contra a pele, ponta para dentro, um dia por nome que entregou. Quem aguenta a ponta aguenta quase o resto.'],
   diLuto:['Diadema das sete viúvas','diadema',.20,210,0,.04,'raro',{},0,'Estanho, sete furos onde havia pedra. Vendeu uma por filho. O sétimo já estava morto quando ela vendeu, e ela não sabia.'],
   diRainha:['Coroa que não serviu','diadema',.45,1200,.03,0,'lendario',{},0,'Feita para uma cabeça que perdeu o direito a ela antes da cerimônia. O ourives não recebeu. Por dentro, onde só quem usa sente, ele gravou o preço.'],
   diPeregrino:['Tira do peregrino','diadema',.06,95,0,.08,'incomum',{},0,'Couro com um nome queimado para cada parada. A última parada está queimada duas vezes. Ele voltou para lá, e não disse por quê.']});
  const FX={anFerreiro:'Demora a esfriar',anMula:'Carrega 6 kg a mais',anGuarda:'Apara parte do golpe',anRemo:'Fôlego volta mais depressa',anParteira:'O sangramento para mais cedo',anMendigo:'A fome demora mais',anCoveiro:'Bicho sente você mais tarde',anVerdugo:'Golpe pesado bate mais forte, e cansa mais',anNoiva:'O fôlego dura mais, e o frio da água entra menos',peCinza:'Demora a esfriar',peSal:'A sede demora mais',peCulpa:'Ferido, aguenta mais golpe. A dor passa devagar',diLuto:'Mais Lume de quem cai',diRainha:'Mais Lume de quem cai. Todo mundo olha',diPeregrino:'Correr cansa menos'};
  const usa=V8.usaJoia=id=>{for(const s in V8.eq)if(V8.eq[s]===id)return true;return false;};
  /* ---- por baixo: a melhor peça que se tem entra sozinha; no sol, a mais leve ---- */
  V8.fundo=new Set(['touca','pele','roupa','acolch','joelhos','pernas','bolsa','sinal','ombros','bracos','antebracos','pescoco']);
  let ass='';const porBaixo=()=>{const sol=V8.camada&&V8.camada.sol>.15?1:0,a=V8.posse.length+player.armor+sol+(V8.eq.touca||'')+(V8.eq.roupa||'');if(a===ass)return;const B={};for(const id of V8.posse){const p=PE[id];if(!p||!V8.fundo.has(p[1]))continue;const n=p[4]*10+p[8]*.3+p[5]*(sol&&p[1]!=='acolch'?-2:1)+(p[1]==='bolsa'?p[8]:0);if(!B[p[1]]||n>B[p[1]][1])B[p[1]]=[id,n];}
    let m=0;for(const s of V8.fundo){const q=B[s]&&(B[s][1]>-.4||s==='acolch')?B[s][0]:undefined;if(V8.eq[s]!==q){if(q)V8.eq[s]=q;else delete V8.eq[s];m=1;}}ass=V8.posse.length+player.armor+sol+(V8.eq.touca||'')+(V8.eq.roupa||'');if(m)equipArmor(player.armor);};
  /* ---- o que cada joia muda ---- */
  let tb=0;const _us=updateSurvival;updateSurvival=function(dt){const s0=player.st,f0=player.hunger,w0=player.thirst,c0=player.cold,b0=player.bleed;_us(dt);if(!started||player.dead)return;if((tb-=dt)<0){tb=1;porBaixo();}
    if(usa('anMendigo')&&player.hunger<f0)player.hunger+=(f0-player.hunger)*.25;if(usa('peSal')&&player.thirst<w0)player.thirst+=(w0-player.thirst)*.3;if(usa('anParteira')&&player.bleed>0)player.bleed=Math.max(0,player.bleed-dt*.05);
    if((usa('anNoiva'))&&player.swimming&&player.cold>c0)player.cold-=(player.cold-c0)*.4;};
  /* o fôlego muda dentro do passo do corpo: compara um quadro com o outro */
  let sA=null;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const s=player.st;if(sA!==null&&player.atkT<=0&&player.rollT<=0){const d=s-sA;if(d>0&&d<dt*40&&usa('anRemo'))player.st=Math.min(player.maxSt,s+d*.18);else if(d<0&&d>-dt*12&&(usa('diPeregrino')||usa('anNoiva')))player.st=s-d*.15;}sA=player.st;};
  {const o=V8.faro;V8.faro=(b,e)=>o(b,e)*(usa('anCoveiro')&&e&&!e.isVillager?.85:1);}
  {const o=grantSouls;grantSouls=function(n){return o(Math.round(n*(usa('diRainha')?1.15:usa('diLuto')?1.08:1)));};}
  {const o=damageEnemy;damageEnemy=function(e,d,...r){if(player.atkHeavy&&usa('anVerdugo')){d*=1.12;player.st=Math.max(0,player.st-3);}return o.call(this,e,d,...r);};}
  {const o=damagePlayer;damagePlayer=function(a,...r){return o.call(this,usa('peCulpa')&&player.hp<player.maxHp*.35?a*.86:a,...r);};}
  {const o=V8.ficha;V8.ficha=it=>{let h=o(it);const id=(it.k||'').startsWith('p:')&&it.k.slice(2);if(!id)return h;if(FX[id])h=h.replace('</dl>','<dt>Faz</dt><dd>'+FX[id]+'</dd></dl>');if(V8.fundo.has(PE[id][1]))h=h.replace(/<dt>Veste em<\/dt><dd>[^<]*<\/dd>/,'<dt>Veste em</dt><dd>por baixo, sozinha</dd>');return h;};}
  /* ---- desenho ---- */
  const F=V8.estudio&&V8.estudio.FAB;if(F){const M=(c,m,r)=>new THREE.MeshStandardMaterial({color:c,metalness:m,roughness:r}),me=(g,m,p=[0,0,0],r=[0,0,0])=>{const o=new THREE.Mesh(g,m);o.position.set(...p);o.rotation.set(...r);return o;};
    const FE=M(0x5a5450,.85,.55),PR=M(0xb4b0a6,.95,.32),OU=M(0xa98242,.95,.34),LA=M(0x8a6a3a,.9,.45),OS=M(0xc2b494,0,.6),CO=M(0x4a3222,0,.85),CR=M(0x5a4226,0,.95);
    const aro=(g,m,R,r,sel,pedra)=>{const t=new THREE.TorusGeometry(R,r,14,56),p=t.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getY(i),p.getX(i)),k=1+.018*Math.sin(a*7)+.012*Math.sin(a*13+2);p.setX(i,p.getX(i)*k);p.setY(i,p.getY(i)*k);p.setZ(i,p.getZ(i)*(1.35+.2*Math.sin(a*3)));}t.computeVertexNormals();g.add(me(t,m,[0,0,0],[.35,.5,0]));if(sel){const q=new THREE.Group();q.rotation.set(.35,.5,0);q.add(me(new THREE.CylinderGeometry(r*2.5,r*2.0,r*1.5,sel),m,[0,R+r*.9,0]));if(pedra)q.add(me(new THREE.IcosahedronGeometry(r*1.75,1),pedra,[0,R+r*2.1,0]));g.add(q);}};
    const AN={anFerreiro:[FE,.2,.045,4],anMula:[FE,.2,.035,3],anGuarda:[PR,.2,.04,8],anRemo:[OS,.2,.05],anParteira:[PR,.2,.026,6],anMendigo:[LA,.2,.022],anCoveiro:[CR,.2,.042],anVerdugo:[FE,.2,.055,6,M(0x3a0a0c,.1,.2)],anNoiva:[OU,.2,.022]};for(const id in AN)F['p:'+id]=g=>aro(g,...AN[id]);
    const fio=g=>g.add(me(new THREE.TorusGeometry(.2,.010,8,48,Math.PI*1.75),CO,[0,.16,0],[0,0,Math.PI*.625+Math.PI]));
    F['p:peCinza']=g=>{fio(g);g.add(me(new THREE.CylinderGeometry(.055,.065,.17,20),M(0x6a6660,.0,.18),[0,-.15,0]));g.add(me(new THREE.CylinderGeometry(.045,.06,.045,20),FE,[0,-.045,0]));};
    F['p:peSal']=g=>{fio(g);g.add(me(new THREE.IcosahedronGeometry(.10,1),M(0xcfc4bc,0,.35),[0,-.14,0],[.4,.6,.2]));g.add(me(new THREE.TorusGeometry(.10,.016,8,28),CO,[0,-.14,0],[0,.5,0]));};
    F['p:peCulpa']=g=>{fio(g);g.add(me(new THREE.CylinderGeometry(.028,.004,.36,4),FE,[0,-.22,0],[0,.6,.05]));g.add(me(new THREE.CylinderGeometry(.062,.05,.03,6),FE,[0,-.03,0]));};
    const dia=(g,m,n,h,furo)=>{const t=new THREE.CylinderGeometry(.27,.255,.07,56,1,true);m=m.clone();m.side=THREE.DoubleSide;const q=new THREE.Group();q.rotation.set(.35,.2,0);q.add(me(t,m));for(const y of[-.036,.036])q.add(me(new THREE.TorusGeometry(.262,.009,8,56),m,[0,y,0],[Math.PI/2,0,0]));for(let i=0;i<n;i++){const a=i/n*Math.PI*2+.3;q.add(me(furo?new THREE.TorusGeometry(.021,.007,8,16):new THREE.ConeGeometry(.032,h*(i%2?.7:1),5),m,[Math.cos(a)*.265,furo?0:.04+h/2*(i%2?.7:1),Math.sin(a)*.265],[0,Math.PI/2-a,0]));}g.add(q);};
    F['p:diLuto']=g=>dia(g,M(0x86847e,.8,.5),7,.1,1);F['p:diRainha']=g=>dia(g,OU,9,.17,0);F['p:diPeregrino']=g=>dia(g,CO,5,.1,1);}
}
