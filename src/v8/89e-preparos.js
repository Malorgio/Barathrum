/* ---------- V8.33 — PREPAROS (botânica, fase 6) ----------
   Regras 4 e 6 da bíblia da flora: secar, ferver, moer e misturar com gordura, sal ou cera,
   na fogueira, na cozinha da taverna ou na bancada da benzedeira. Fresca estraga em 2 dias,
   seca dura 12, preparada vale mais e pesa menos. Só prepara quem aprendeu a planta inteira
   (degrau 3 do herbário): é quem ensina o efeito que ensina o preparo.
   O que cada preparo faz no corpo, com duração e toxicidade, é da fase 7. */
preparos:{
  const FL=V8.flora,IT=V8.ITENS,MO=V8.MO,hyp=Math.hypot;if(!FL||!IT||!V8.herbGrau){console.warn('preparos sem flora ou herbário');break preparos;}
  const SP=Object.fromEntries(FL.SP.map(s=>[s[0],s])),base=id=>SP[id][7],kg=id=>SP[id][8],nome=id=>SP[id][1],sabe=id=>V8.herbGrau(id)>=3;
  /* ---- onde se prepara ---- */
  const quiteria=()=>{const v=V8.corpoDe&&V8.corpoDe.quiteria;return v&&!v.dead&&!v.dentro&&player.zone==='vila'&&hyp(player.pos.x-v.pos.x,player.pos.z-v.pos.z)<3.2;};
  const EST={fogo:['na fogueira',()=>player.zone==='vila'&&!!(V8.pertoFogo&&V8.pertoFogo())],
             taverna:['na cozinha da taverna',()=>naZona('taverna')],/* a taverna abre no lugar (88fb) */
             benzedeira:['na bancada da benzedeira, com ela ao lado',quiteria]};
  const onde=r=>r.est.map(e=>EST[e][0]).join(' ou ');
  const aqui=r=>r.est.some(e=>EST[e][1]());
  /* ---- itens novos: chave, nome, peso, validade em dias (0 não passa), valor, fala ---- */
  const novo=(k,n,peso,dias,valor,fala,ico)=>{player.kit[k]=player.kit[k]||0;KIT_KG[k]=peso;KIT_NAME[k]=n;
    IT['k:'+k]=[[()=>player.kit[k]||0,v=>{player.kit[k]=v;}],n,'erva',[1,1],8,dias,valor,fala];if(ico)MO['k:'+k]=ico;};
  /* secas: uma por espécie, 60% do peso, uma vez e meia o valor, 12 dias */
  for(const id in SP)novo('sec_'+id,nome(id)+' seca',+(kg(id)*.6).toFixed(3),12,Math.round(base(id)*1.5),'Seca no varal, perto do fogo. Pesa pouco e dura.',MO['g:'+id]);
  const pote=MO['k:remedio']||MO.nada;
  /* preparados: [chave, nome, espécie, entradas {g: frescas/bens, k: kit, p: do jogador}, onde, peso, dias, fala] */
  const PR=[
    ['prep_chaCedo','Chá de fecha-cedo','fechaCedo',{k:{sec_fechaCedo:1},p:{water:1}},['fogo','taverna'],.1,2,'Chá amarelo, de cheiro de chuva que não veio.'],
    ['prep_melCera','Mel com cera','melDeSino',{g:{melDeSino:2,resina:1}},['benzedeira'],.15,20,'Mel escuro, grosso, com cera de pinho. Gruda na ferida e não sai.'],
    ['prep_infCova','Infusão de branca-de-cova','brancaDeCova',{k:{sec_brancaDeCova:1},p:{water:1}},['fogo','taverna'],.1,2,'Água turva e morna. Cheira a terra mexida.'],
    ['prep_chaAmarga','Chá de amarga','amarga',{k:{sec_amarga:2},p:{water:1}},['fogo','taverna'],.1,2,'Verde-escuro, de fechar a garganta. O que presta amarga.'],
    ['prep_panoVerde','Curativo de pano-verde','panoVerde',{g:{panoVerde:2},p:{bandage:1}},['benzedeira'],.08,10,'Pano fervido com a folha por dentro. A ferida não apodrece debaixo dele.'],
    ['prep_caldoSalsa','Caldo de salsa-d\'água','salsaAgua',{g:{salsaAgua:2},p:{water:1}},['fogo','taverna'],.12,2,'Caldo ralo e limpo. Tira o gosto de água parada.'],
    ['prep_veneno','Veneno de lâmina','salsaAfogado',{k:{sec_salsaAfogado:2},g:{gordura:1}},['fogo'],.1,8,'Pasta escura de lodo e gordura. Não se guarda perto da comida.'],
    ['prep_sopaOrelha','Sopa de orelha-de-viúva','orelhaViuva',{g:{orelhaViuva:2},p:{water:1}},['fogo','taverna'],.2,2,'Sopa parda de cogumelo. Terra e sombra, quente.'],
    ['prep_isca','Isca para fera','orelhaFria',{g:{orelhaFria:1},k:{carne:1}},['fogo'],.5,3,'Carne crua com orelha-fria por dentro. Fera come e deita.'],
    ['prep_raizMoida','Raiz-de-ferro moída','raizFerro',{k:{sec_raizFerro:1}},['benzedeira'],.07,30,'Pó cinzento e áspero. Uma pitada basta, e o coração sabe.'],
    ['prep_vela','Vela de resina','resina',{g:{resina:2,gordura:1}},['fogo','taverna'],.12,0,'Vela âmbar, de chama alta e fumaça cheirosa.'],
    ['prep_palida','Pálida curada','palida',{k:{sec_palida:1},g:{sal:1}},['benzedeira'],.02,40,'Flor sem cor, curada no sal. Não se olha muito tempo para ela.']];
  const valorDe=e=>{let v=0,p=0;for(const k in e.g||{}){v+=(GOODS[k]?GOODS[k].base:0)*e.g[k];p+=(GOODS[k]?GOODS[k].kg:0)*e.g[k];}for(const k in e.k||{}){const I=IT['k:'+k];v+=(I?I[6]:0)*e.k[k];p+=(KIT_KG[k]||0)*e.k[k];}for(const k in e.p||{}){const I=IT['c:'+k];v+=(I?I[6]:0)*e.p[k];}return[v,p];};
  const desc=e=>[...Object.entries(e.g||{}).map(([k,n])=>n+' '+(SP[k]?nome(k):GOODS[k]?GOODS[k].name:k)),...Object.entries(e.k||{}).map(([k,n])=>n+' '+(KIT_NAME[k]||k)),...Object.entries(e.p||{}).map(([k,n])=>n+' '+(IT['c:'+k]?IT['c:'+k][1]:k))].join(' + ');
  const REC=[];
  /* secar: na fogueira, uma fresca vira uma seca */
  for(const id in SP){REC.push({id:'sec_'+id,name:'Secar '+nome(id),need:{},goods:{[id]:1},est:['fogo'],saber:id,desc:'1 '+nome(id)+' fresca. Seca dura 12 dias e pesa menos'});}
  for(const[k,n,sp,e,est,peso,dias,fala]of PR){const[v,p]=valorDe(e);novo(k,n,Math.min(peso,p||peso),dias,Math.round(v*1.6)||1,fala,pote);
    REC.push({id:k,name:n,need:{...(e.k||{})},goods:{...(e.g||{})},p1:{...(e.p||{})},est,saber:sp,desc:desc(e)});}
  for(const r of REC){r.desc+='. Faz-se '+onde(r)+'.';r.preparo=1;}
  RECIPES.push(...REC);
  V8.preparos={REC,EST,PR};
  /* ---- a receita só aparece para quem aprendeu a planta; só se faz no lugar certo ---- */
  const _can=canCook;canCook=function(r){if(r.preparo){if(!sabe(r.saber)||!aqui(r))return false;for(const k in r.p1||{})if((player[k]||0)<r.p1[k])return false;}return _can(r);};
  const _cook=cook;cook=function(r){if(!r.preparo)return _cook(r);if(!sabe(r.saber))return flashPrompt('Você ainda não sabe preparar isso.');if(!aqui(r))return flashPrompt(r.name+': faz-se '+onde(r)+'.');
    player.kit[r.id]=player.kit[r.id]||0;const antes=player.kit[r.id];_cook(r);
    if(player.kit[r.id]>antes){for(const k in r.p1||{})player[k]-=r.p1[k];if(V8.acertaLevas)V8.acertaLevas();renderRecipes();saveGame();}};
  const _rr=renderRecipes;renderRecipes=function(){const fora=RECIPES.filter(r=>r.preparo&&!sabe(r.saber)),guarda=[...RECIPES];for(const r of fora)RECIPES.splice(RECIPES.indexOf(r),1);try{return _rr();}finally{RECIPES.length=0;RECIPES.push(...guarda);}};
  /* ---- guardar: um jogo novo recria o kit sem estas chaves, então elas vão também à parte ---- */
  const CH=Object.keys(KIT_NAME).filter(k=>/^(sec|prep)_/.test(k));
  const _se=V8.saveExtra;V8.saveExtra=()=>({...(_se?_se():{}),kitPrep:Object.fromEntries(CH.map(k=>[k,player.kit[k]||0]))});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{if(_ax)_ax(v);const q=v&&v.kitPrep||{};for(const k of CH){const n=parseInt(q[k]);player.kit[k]=Number.isFinite(n)?Math.max(0,Math.min(999,n)):(player.kit[k]||0);}};
  /* ---- quem compra: a cirurgiã, o que cura; o receptador já compra o resto ---- */
  if(V8.LOJAS&&V8.LOJAS.cirurgiao){const f=V8.LOJAS.cirurgiao[2],cura=/^k:(sec_(fechaCedo|melDeSino|brancaDeCova|amarga|panoVerde|salsaAgua|raizFerro|resina)|prep_(chaCedo|melCera|infCova|chaAmarga|panoVerde|caldoSalsa|raizMoida))$/;V8.LOJAS.cirurgiao[2]=k=>f(k)||cura.test(k);}
}
