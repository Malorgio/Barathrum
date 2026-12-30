/* ---------- A PROGRESSÃO APROVADA (Felipe, 26/12): ATRIBUTOS, CLASSES, NÍVEL E PERIGO ----------
   Regras e tabelas em docs/PROGRESSAO.md. Oito atributos de 1 a 99, todo mundo nasce no nível 1 com 80 pontos.
   Nível só em fogueira azul: 5 pontos, custo 300 × 1,10^(n-1) (balanceamento 30/12). Não há experiência nem melhoria avulsa.
   Os atributos antigos (S P E C I A L) viram leitura dos novos: preço, frio, achado e conversa seguem na conta deles.
   O perigo é do lugar: dano, vida e Lume do inimigo saem da região, nunca do jogador. */
{
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const AT=V8.ATRIBUTOS=[['vig','Vigor','vida, frio e doença'],['fol','Fôlego','golpes, esquiva e peso'],['for','Força','armas pesadas e escudo'],['agi','Agilidade','lâminas leves e esquiva'],['per','Percepção','arco, besta e ponto fraco'],['int','Inteligência','remédios, óleos e reparo'],['car','Carisma','preços e conversa'],['sor','Sorte','achados e golpe crítico']],K=AT.map(a=>a[0]);
  const ef=v=>Math.min(v,30)+clamp(v-30,0,30)*.5+clamp(v-60,0,39)*.25;
  const doze=a=>Object.fromEntries(K.map((k,i)=>[k,a[i]])),limpo=a=>{const o={};for(const k of K){const v=Math.round(+a[k]);if(!(v>=1&&v<=99))return null;o[k]=v;}return o;};
  player.at=doze([10,10,10,10,10,10,10,10]);player.pontos=0;

  /* ================= PONTE COM O ANTIGO ================= 10 de hoje é o 5 de antes; 30 é o 8 */
  const DE={S:'for',P:'per',E:'vig',C:'car',I:'int',A:'agi',L:'sor'},velho=k=>clamp(5+(ef(player.at[DE[k]])-10)*.16,1,11),ponte={};
  for(const k in DE)Object.defineProperty(ponte,k,{enumerable:true,get:()=>velho(k),set(){}});
  Object.defineProperty(player,'special',{configurable:true,enumerable:true,get:()=>ponte,set(){}});
  appearanceBonus=function(){return{};};/* o corpo é aparência: quem dá atributo é a classe */
  gainXp=function(){};buyUpgrade=function(){};

  const custo=n=>Math.round(300*Math.pow(1.10,n-1));
  const vida=(a=player.at)=>Math.round(70+4*ef(a.vig))+(defeatedBosses.has('bispo')?25:0),folego=(a=player.at)=>Math.round(70+3*ef(a.fol)),veste=(a=player.at)=>28+1.5*ef(a.fol);
  recalcEndurance=function(){const h=player.maxHp?player.hp/player.maxHp:1,s=player.maxSt?player.st/player.maxSt:1;player.maxHp=vida();player.maxSt=folego();player.hp=clamp(Math.round(player.maxHp*h),1,player.maxHp);player.st=clamp(Math.round(player.maxSt*s),0,player.maxSt);};

  /* ================= ARMAS ================= nota por ponto efetivo: A 2,2%, B 1,6%, C 1,1%, D 0,6%, base 0,85 */
  const NOTA={A:.022,B:.016,C:.011,D:.006},NOME=Object.fromEntries(AT),LEVE=/adaga|punhal|misericordia|seax|sabre|khopesh|falcione|rapier|estoque|foice$|garrafa/i,BASE=.85,EXTRA={raro:5,epico:11,lendario:18},REQ={raro:35,epico:50,lendario:65},FIXO={alabarda:28,machado:32,mangual:24,besta:16};
  const regra=id=>{const w=WEAPONS[id];if(!w)return null;if(w.regra)return w.regra;const kg=weaponKg(id),x=EXTRA[w.rarity]||0;let g,p,n;
    if(id==='funda'){g={per:'B',agi:'D'};p='per';n=5;}else if(w.type==='ranged'){g=/besta/i.test(id)?{per:'B',for:'C'}:{per:'A',for:'D'};p=/besta/i.test(id)?'for':'per';n=11+x;}
    else if(LEVE.test(id)||kg<1.3){g={agi:'A',for:'D'};p='agi';n=Math.round(kg*4)+3+x;}
    else if(kg>=2.9||V8.duasMaos&&V8.duasMaos(id)&&kg>2){g={for:'A',vig:'D'};p='for';n=Math.round(kg*8)+(w.rarity?x*.5|0:0);}
    else{g={for:'B',agi:'D'};p='for';n=Math.round(kg*4.5)+x;}
    n=FIXO[id]||clamp(n,4,60);if(REQ[w.rarity])n=Math.max(n,REQ[w.rarity]);Object.defineProperty(w,'regra',{value:{g,p,n},enumerable:false});return w.regra;};
  V8.reforco={};
  const falta=(id,a=player.at)=>{const r=regra(id);return r?Math.max(0,r.n-a[r.p]):0;};
  const mult=(id,a=player.at)=>{const r=regra(id);if(!r)return 1;let s=1;for(const k in r.g)s+=NOTA[r.g[k]]*ef(a[k]);return BASE*s*(1+.08*(V8.reforco[id]||0))*(falta(id,a)?.6:1);};
  const dano=(id,a)=>Math.round(WEAPONS[id].dmg*mult(id,a));
  V8.forcaDe=id=>{const r=regra(id);return r?r.n:0;};

  /* o golpe que encosta fere: sem sorteio de acerto. O crítico vem da Sorte; do inimigo, nunca */
  let deles=false;
  rollToHit=function(){const crit=!deles&&Math.random()<.03+.0016*ef(player.at.sor);return{nat:10,mod:0,total:20,ac:0,hit:true,crit,fumble:false,label:''};};
  {const o=damagePlayer;damagePlayer=function(q,op){deles=true;/* a criatura antiga diz o golpe em número do Nevoeiro: o lugar corrige */if(op&&op.atkMod!==undefined&&!op.trueDmg)q*=PERIGO[aqui()][1]/16.8;try{return o.call(this,q,op);}finally{deles=false;}};}
  rollWeaponDamage=function(w,mul=1,crit=false){const id=WEAPONS[player.weapon]===w?player.weapon:Object.keys(WEAPONS).find(k=>WEAPONS[k]===w)||player.weapon;const d=w.dmg*mult(id)*mul*(.95+Math.random()*.1)*(crit?1.5:1);return{dmg:Math.max(1,Math.round(d)),roll:0,crit:!!crit,fumble:false,label:''};};

  /* ================= PERIGO POR REGIÃO ================= [vida, dano, Lume] do inimigo comum */
  const PERIGO=[[130,28,40],[270,45,110],[370,70,320],[470,95,950],[5640,171,31200]],FAIXA={nevoeiro:0,lagoaRevelacao:0,salmouraCais:1,derradeira:2,ferrugal:2,aurelia:2,hrafnvik:3,ukhumar:3},GRANDE=/^(carmesim|negro|dragao|tormento|rei|gundar)/i;
  let fx=0,PT=null;
  const faixa=(x=player.pos.x,z=player.pos.z)=>{if(!PT){PT=[[0,0,1]];for(const p of PLACES)if(FAIXA[p.id]!==undefined)PT.push([p.x,p.z,FAIXA[p.id]]);}let b=1,bd=1e12;for(const[X,Z,f]of PT){const d=(x-X)*(x-X)+(z-Z)*(z-Z);if(d<bd){bd=d;b=f;}}return b;};
  /* dentro de casa, cripta ou mina vale a região da porta por onde se entrou */
  const aqui=()=>player.zone==='vila'?fx=faixa():fx,de=e=>e&&(GRANDE.test(e.bossId||'')||GRANDE.test(e.kind||''))?4:e&&e.zone==='vila'?faixa(e.pos.x,e.pos.z):aqui();
  /* as criaturas dizem o golpe em centésimos; um golpe comum vale 20 deles */
  V8.vidaRef=e=>PERIGO[e?de(e):aqui()][1]/.2;

  /* ================= SAVE ================= */
  const fresco=()=>{player.at=doze([10,10,10,10,10,10,10,10]);player.pontos=0;for(const k in V8.reforco)delete V8.reforco[k];};
  {const o=resetNewGameState;resetNewGameState=function(){fresco();o.apply(this,arguments);recalcEndurance();player.hp=player.maxHp;player.st=player.maxSt;};}
  {const s=V8.saveExtra;V8.saveExtra=()=>({...(s?s():{}),prog:{at:{...player.at},pontos:player.pontos,ref:{...V8.reforco}}});}
  let lido=null;
  /* save de antes: a classe dá os 80 do começo, cada nível já ganho vale 5 pontos e as três melhorias voltam em Lume */
  const converte=p=>{const c=CLASSES[p.classe],n=clamp(p.level|0,1,99);player.at=c?doze(c.at):doze([10,10,10,10,10,10,10,10]);player.pontos=5*(n-1);let l=0;for(const k of['hp','st','dmg']){const q=clamp((p.upg&&p.upg[k])|0,0,99);l+=350*q+300*q*(q-1)/2;}player.souls=(+player.souls||0)+l;return{pontos:player.pontos,lume:l};};
  {const a=V8.applyExtra;V8.applyExtra=v=>{if(a)a(v);lido=v&&v.prog||null;};}
  {const o=applySave;applySave=function(d){lido=null;const p=d.player,hf=(+p.hp||1)/(+p.maxHp||100),sf=(+p.st||1)/(+p.maxSt||100),r=o.apply(this,arguments);for(const k in V8.reforco)delete V8.reforco[k];
    const at=lido&&lido.at&&limpo(lido.at);V8.convertido=null;if(at){player.at=at;player.pontos=clamp(lido.pontos|0,0,490);for(const k in lido.ref||{})if(WEAPONS[k])V8.reforco[k]=clamp(lido.ref[k]|0,0,5);}else V8.convertido=converte(p);
    player.upg.hp=player.upg.st=player.upg.dmg=0;player.xp=0;player.attrPoints=0;player.maxHp=vida();player.maxSt=folego();player.hp=clamp(Math.round(player.maxHp*hf),1,player.maxHp);player.st=clamp(Math.round(player.maxSt*sf),0,player.maxSt);
    if(V8.convertido&&(V8.convertido.pontos||V8.convertido.lume))setTimeout(()=>flashPrompt('O que você tinha aprendido espera por você numa fogueira azul.'),4500);return r;};}

  /* ================= CLASSES ================= at: Vig Fôl For Agi Per Int Car Sor. leva: [chave, quantos] */
  const C=(name,past,at,arma,esc,arm,pecas,leva,lume,fala)=>({name,desc:past,past,at,arma,esc,arm,pecas,leva,lume,fala,bonus:{},gear(){}});
  for(const k in CLASSES)delete CLASSES[k];
  Object.assign(CLASSES,{
    cavaleiro:C('Cavaleiro','serviu a uma casa que caiu',[14,13,14,7,7,8,11,6],'gladio','redondo','camisaMalha',[],[['k:con_oleo',1],['c:bandage',2],['c:food',2]],0,'Jurou guardar uma porta. A porta ainda existe, a casa atrás dela não.'),
    guerreiro:C('Guerreiro','lutou por soldo',[13,12,15,10,8,6,8,8],'machadinha','broquel','couro',[],[['k:con_amolar',1],['c:bandage',3],['k:con_carneSeca',2]],0,'Lutou por quem pagava. Na última vez, ninguém ficou para pagar.'),
    cacador:C('Caçador','viveu do mato',[10,12,9,12,15,8,6,8],'arco',null,'couro',['capuz'],[['m:arrows',20],['k:armadilha',1],['k:con_carneSeca',3]],0,'Seguiu um rastro até a margem. O rastro entrava na água.'),
    ladrao:C('Ladrão','entrou onde não devia',[8,11,7,15,12,8,8,11],'punhal',null,'cordame',['capaChuva'],[['k:con_corda',1],['k:con_velaSebo',3]],30,'Nunca foi pego. Foi esse o problema: ninguém o procurou.'),
    penitente:C('Penitente','carregou o ferro da fé',[15,11,13,7,7,11,10,6],'clava','barril','acolchoada',[],[['k:con_velaCera',3],['c:bandage',2],['c:food',1]],0,'Pediu perdão em sete igrejas. Só numa responderam.'),
    coveiro:C('Coveiro','enterrou os outros',[12,14,13,8,9,9,5,10],'pa',null,'trapos',['luvasCouro'],[['k:con_lamparina',1],['k:con_corda',1],['c:food',2]],0,'Conhece a terra pelo peso. A daqui pesa como se já tivesse gente.'),
    druida:C('Druida','conhecia o bosque',[12,12,8,9,13,13,6,7],'bordao',null,'mantoPele',['bolsaErvas'],[['c:herb',4],['k:con_mel',2],['c:water',2]],0,'As árvores se calaram um dia antes. Só ele reparou.'),
    bruxo:C('Bruxo','curou quem ninguém tocava',[8,9,7,10,11,16,7,12],'misericordia',null,'trapos',['veu','capaNevoa'],[['k:con_antidoto',2],['k:con_curMel',3],['c:herb',3]],0,'Não faz milagre: ferve, coa e espera. Chamaram de bruxaria porque funcionava.'),
    bardo:C('Bardo','cantou para pagar a cama',[9,10,7,12,10,10,15,7],'seax',null,'trapos',['tunica','capaLa'],[['k:div_alaudeDesafinado',1],['k:con_vinhoAur',2],['c:food',2]],60,'Sabe uma canção que ninguém lhe ensinou. Evita cantá-la perto da água.')});
  const CONTA={'c:food':'food','c:water':'water','c:bandage':'bandage','c:herb':'herb','m:arrows':'arrows','m:bolts':'bolts','m:stones':'stones'};
  const vesteClasse=id=>{const c=CLASSES[id];V8.eq=V8.eq||{};for(const s in V8.eq)delete V8.eq[s];for(const p of c.pecas){const q=V8.PECAS[p];if(q)V8.eq[q[1]]=p;}player.armor=c.arm;player.weapon=c.arma;player.shieldType=c.esc||'nenhum';};
  applyClass=function(id){const c=CLASSES[id];if(!c||player.classe)return false;player.classe=id;player.at=doze(c.at);player.pontos=0;player.level=1;
    ownedWeapons.clear();ownedArmors.clear();ownedArmors.add('trapos');for(const k of new Set(Object.values(CONTA)))player[k]=0;/* a munição é contada por tipo; sem zerar aqui, a contagem antiga vencia a da classe */for(const k in player.ammoTypes)for(const t in player.ammoTypes[k])player.ammoTypes[k][t]=0;player.torch=90;player.souls=c.lume;V8.posse.length=0;for(const k in player.kit)player.kit[k]=0;for(const k in V8.levas)V8.levas[k]=[];
    V8.dar('w:'+c.arma,1);V8.dar('a:'+c.arm,1);for(const p of c.pecas)V8.dar('p:'+p,1);if(c.esc)V8.dar('k:esc_'+c.esc,1);for(const[k,n]of c.leva){if(CONTA[k]){const q=CONTA[k];player[q]=n;if(player.ammoTypes[q])player.ammoTypes[q].comum=n;}else V8.dar(k,n);}
    if(V8.mochila)V8.mochila.poeE(null);vesteClasse(id);try{localStorage.setItem('barathrum-shield',player.shieldType);}catch(e){}equipArmor(c.arm);equipWeapon(c.arma);if(c.esc){player.shieldType=c.esc;V8.buildShield&&V8.buildShield(c.esc);}
    recalcEndurance();player.hp=player.maxHp;player.st=player.maxSt;return true;};

  recalcEndurance();player.hp=player.maxHp;player.st=player.maxSt;
  V8.prog={AT,K,ef,doze,custo,vida,folego,veste,regra,falta,mult,dano,faixa,aqui,de,PERIGO,NOME,NOTA,vesteClasse,converte,limpo};
}
