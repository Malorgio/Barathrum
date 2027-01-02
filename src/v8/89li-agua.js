/* ---------- ÁGUA (docs/ITENS-CONSUMIVEIS.md, "Bebida e recipientes") ----------
   O cantil leva três goles; cada odre, mais quatro. Poço dá água limpa. Rio, canal, lagoa e charco dão água crua:
   uma em cada quatro faz mal, no charco uma em cada duas. Crua na vasilha estraga o resto; o fogo limpa tudo. */
agua:{
  const IT=V8.ITENS,LO=V8.LOJAS,R=Math.random,fe=t=>flashPrompt(t);if(!IT||!V8.con){console.warn('água sem mochila');break agua;}
  const ODRE='con_odre',CAN='con_caneca',cabe=()=>3+4*(player.kit[ODRE]||0),MAL=[0,.25,.5];
  let crua=0;/* 0 limpa, 1 de rio, 2 de charco */
  ITEM_KG.water=.3;
  const bebe=n=>{player.thirst=Math.min(100,player.thirst+n);},mal=c=>{if(R()<MAL[c]){contractDisease('pantano');return true;}return false;};
  /* que água há sob os pés: null, 1 ou 2. O mar é sal */
  const aqui=()=>{if(player.zone!=='vila')return null;const p=player.pos,t=terrainAt('vila',p.x,p.z);if(!t||t.mar||t.deep||!(t.vadeia||t.water))return null;return t.name==='charco'?2:1;};
  const enche=(c,fala)=>{const f=cabe()-player.water;if(f<=0)return fe('Não cabe mais um gole.');if(V8.agua.gelo&&V8.agua.gelo.duro&&player.water>0)return fe('O cantil é um bloco de gelo. Fogo primeiro.');V8.faz('enchendo',1.2+.4*f,()=>{const n=cabe()-player.water;if(n<=0)return;const antes=player.water;player.water=cabe();if(c>0||antes===0)crua=antes>0?Math.max(crua,c):c;fe(fala||(c>1?'Água de charco. Escura até no gole.':'Água crua. O fogo a deixaria boa.'));V8.som&&V8.som('agua',player.pos.x,player.pos.z,{v:.25});});};
  /* beber da vasilha */
  const _co=consume;consume=function(k){if(k!=='water')return _co(k);if(!started||player.dead||V8.fazendo())return;if(player.water<=0)return fe('Vazio. Rio, poço ou taverna.');const c=crua;_co(k);if(c&&mal(c))return;if(c)fe('Bebeu. Tem gosto de pedra e folha.');if(player.water<=0)crua=0;};
  /* beber direto, com a mão ou a caneca */
  const direto=(c)=>V8.faz('bebendo da água',(player.kit[CAN]||0)>0?1.5:1.8,()=>{bebe(55);if(!(c&&mal(c)))fe(c?'Bebeu da corrente. Fria até o dente.':'Água funda. Limpa.');});
  const poco=f=>{const fala=typeof f==='string'?f:'Água do poço. Fria demais.';if(player.water>=cabe())return player.thirst>=95?fe('Cheio. E você sem sede.'):direto(0);
    if(crua&&player.water>0){player.water=0;fe('Você derrama a água crua antes.');}enche(0,fala);};
  {const w=interactables.find(i=>i.label==='Encher o cantil no poço');if(w)w.fn=()=>poco();else console.warn('poço da vila sem dono');}
  const D=V8.derradeira;if(D&&D.K&&D.mundo&&D.K.POCO){const[x,z]=D.mundo(D.K.POCO.u,D.K.POCO.v);addInteract('vila',x,z,2.8,'Tirar água do poço',()=>poco());}else console.warn('poço de Derradeira sem lugar');
  /* a corrente e o fogo oferecem quando não há outra coisa mais perto */
  const I1={label:'',fn:null},perto=()=>V8.fogoDe&&player.zone==='vila'&&V8.fogoDe(player.pos.x,player.pos.z,-1.5);
  const _ni=nearestInteract;nearestInteract=function(){const b=_ni();if(b||!started||player.dead||V8.fazendo()||player.swimming)return b;
    if(crua&&player.water>0&&perto()){I1.label='Ferver a água';I1.fn=()=>V8.faz('fervendo a água',(player.kit[CAN]||0)>0?3:6,()=>{if(!perto())return fe('O fogo ficou para trás.');crua=0;fe((player.kit[CAN]||0)>0?'Ferveu na caneca, gole por gole.':'Pedra quente dentro do couro, até borbulhar. Agora presta.');});return I1;}
    for(const f of V8.agua.fontes){const q=f();if(q)return q;}
    const c=aqui();if(!c)return b;const cheio=player.water>=cabe();if(cheio&&player.thirst>=95)return b;
    I1.label=cheio?'Beber da água':c>1?'Encher com água do charco':'Encher de água';I1.fn=cheio?()=>direto(c):()=>enche(c);return I1;};
  /* comprar não passa do que as vasilhas levam */
  const _tl=V8.temLugar;V8.temLugar=(k,n=1)=>k==='c:water'&&player.water+n>cabe()?false:_tl(k,n);
  /* a ficha diz o que há dentro */
  const _fi=V8.ficha;V8.ficha=it=>{const h=_fi(it),k=it.k;if(k!=='c:water'&&k!=='k:'+ODRE)return h;return h.replace('</dl>','<dt>Água</dt><dd>'+(player.water?player.water+' de '+cabe()+' goles, '+(crua>1?'de charco':crua?'crua':'limpa'):'vazio')+'</dd></dl>');};
  /* largar o odre derrama o que passava */
  const _us=updateSurvival;updateSurvival=function(dt){_us(dt);if(started&&!player.dead&&player.water>cabe()&&V8.agua.odres>(player.kit[ODRE]||0))player.water=cabe();V8.agua.odres=player.kit[ODRE]||0;};
  if(LO)for(const[id,k,n]of[['curtidor',ODRE,2],['feirante',ODRE,1],['feirante',CAN,2],['taverneiro',CAN,1]])if(LO[id]&&LO[id][3])LO[id][3].push(['k:'+k,n]);
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),aguaCrua:crua});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{_ax(v);crua=v&&(v.aguaCrua===1||v.aguaCrua===2)?v.aguaCrua:0;V8.agua.odres=player.kit[ODRE]||0;};
  V8.agua={odres:0,fontes:[],bebeDireto:direto,cabe,aqui,poco,enche,crua:v=>v===undefined?crua:(crua=v)};
}
