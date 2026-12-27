/* ---------- O ESCUDO É UMA COISA ----------
   Antes trocava-se de escudo por tecla, de graça, entre seis que ninguém tinha. Agora cada um é
   um objeto: pesa, custa, gasta a cada golpe aparado, racha e some. A tecla só troca entre os que
   se tem. Números em docs/ITENS-ARMAS.md. O último é único: o que segurou a porta da Derradeira. */
escudos:{
  const IT=V8.ITENS,LO=V8.LOJAS,CO=V8.coisas,SH=window.__barathrum71&&window.__barathrum71.SHIELDS,fe=t=>flashPrompt(t),UN='Escudo que segurou a porta';
  if(!IT||!SH||!V8.escudoMalha){console.warn('escudos sem mochila');break escudos;}
  /* id: nome, kg, cobre, dura, prata, frase, espaço na mochila */
  const F={broquel:['Broquel',1.1,1,420,36,'Aurelia. Desvia em vez de cobrir. Cabe no cinto.',[1,1]],
   redondo:['Redondo com umbo',3.4,3,160,28,'Hrafnvik. A tábua racha, troca-se a tábua.',[2,2]],
   grande:['Escudo de pipa',4.2,4,220,60,'Derradeira. Cobre a perna. O sino da igreja no meio.',[2,3]],
   pequeno:['Escudo de aquecedor',2.8,3,260,64,'Aurelia. A balança das guildas, em tinta de festa.',[2,2]],
   torre:['Pavês de besteiro',7.5,5,300,70,'Aurelia. Parede com alça. Andando, cansa.',[2,4]],
   barril:['Tampa de barril',1.8,2,60,2,'Aldermere. Cheira a cerveja. Escudo de quem não tem escudo.',[2,2]],
   porta:[UN,4.6,2,40,0,'Partiu no meio e não caiu. Os seis cortes são do lado de dentro.',[2,3]]};
  const PASSA={1:.30,2:.26,3:.22,4:.19,5:.17},E=V8.escudos={gasto:{},porta:0},K=id=>'esc_'+id,tem=id=>player.kit[K(id)]>0;
  /* ---- o modelo do único ---- */
  if(CO&&CO.LV&&CO.LV[UN]){const o=V8.escudoMalha,memo={};V8.escudoMalha=(id,ql=.42)=>{if(id!=='porta')return o(id,ql);const g=memo[ql]||(memo[ql]=V8.armaria.assa(CO.LV[UN],ql,'escudo',[0,0,0],.0098)),m=new THREE.Mesh(g,V8.armaria.comum);m.castShadow=m.receiveShadow=true;m.position.x=-.05;m.userData.tipo=id;return m;};}else delete F.porta;
  /* ---- a tecla só enxerga os que se tem ---- */
  const acerta=()=>{for(const k in SH)delete SH[k];for(const id in F)if(tem(id))SH[id]={name:F[id][0],w:.6,h:.8,round:true,mat:'wood'};
    /* o braço pode ficar livre: guardar o escudo também é escolha */SH.nenhum={name:'Nenhum escudo',w:.1,h:.1,round:true,mat:'wood'};
    if(!SH[player.shieldType]){player.shieldType=Object.keys(SH)[0];try{localStorage.setItem('barathrum-shield',player.shieldType);}catch(e){}}
    if(player.shieldType==='nenhum')P.shield.visible=false;};
  const poe=id=>{player.shieldType=id;try{localStorage.setItem('barathrum-shield',id);}catch(e){}acerta();V8.buildShield(player.shieldType);P.shield.visible=true;fe(F[id][0]+' no braço.');};
  const _bs=V8.buildShield;V8.buildShield=t=>{_bs(t);if(P.shield)P.shield.visible=t!=='nenhum';if(t==='nenhum'){const c=P.shield.children[0];if(c){c.visible=false;c.userData.tipo='nenhum';}}};
  const _eq=equipArmor;equipArmor=function(id){_eq.apply(this,arguments);P.shield.visible=player.shieldType!=='nenhum';};
  /* ---- entrada na mochila ---- */
  for(const id in F){const k=K(id),f=F[id];player.kit[k]=player.kit[k]||0;KIT_KG[k]=f[1];KIT_NAME[k]=f[0];
    IT['k:'+k]=[[()=>player.kit[k]||0,v=>{player.kit[k]=Math.min(1,v);acerta();}],f[0],'armas',f[6],1,0,f[4]*4,f[5]];}
  {const G=V8.estudio&&V8.estudio.FAB,foto=id=>g=>{const m=V8.escudoMalha(id);m.geometry=m.geometry.clone();m.castShadow=false;m.position.set(0,0,0);m.rotation.y=Math.PI/2;g.add(m);};
    if(G){for(const id in F){G['s:'+id]=G['k:'+K(id)]=foto(id);}}}
  const est=id=>1-Math.min(1,(E.gasto[id]||0)/F[id][3]),diz=q=>q>.75?'inteiro':q>.45?'riscado':q>.15?'lascado':'por um fio';
  const _bo=V8.bolsa;V8.bolsa=()=>{const L=_bo();for(const i of L)if(i.k==='k:'+K(player.shieldType))i.eq=true;return L;};
  const _ue=V8.usoExtra;V8.usoExtra=k=>{const id=k.startsWith('k:esc_')&&k.slice(6);return id&&F[id]?['Pôr no braço',()=>{if(tem(id))poe(id);}]:_ue(k);};
  const _fi=V8.ficha;V8.ficha=it=>{const h=_fi(it),id=it.k&&it.k.startsWith('k:esc_')&&it.k.slice(6);if(!id||!F[id])return h;
    return h.replace('</dl>','<dt>Cobre</dt><dd>'+['','só a mão','pouco','o peito','até o joelho','o corpo todo'][F[id][2]]+'</dd><dt>Estado</dt><dd>'+diz(est(id))+'</dd></dl>');};
  /* ---- aparar: quanto passa depende do que se tem no braço ---- */
  const _dp=damagePlayer;damagePlayer=function(a,o={}){const id=player.shieldType,b=player.blocking&&player.st>0&&player.rollT<=0&&!player.dead&&!capturing&&parryT<=0;if(!b)return _dp.apply(this,arguments);
    const f=F[id],q=f?PASSA[f[2]]*(est(id)<.15?1.25:1):.36;_dp.call(this,a*q/.22,o);
    if(f){E.gasto[id]=(E.gasto[id]||0)+1+(a>28?1:0);if(E.gasto[id]>=f[3]){delete E.gasto[id];player.kit[K(id)]=0;acerta();V8.buildShield(player.shieldType);P.shield.visible=player.shieldType!=='nenhum';fe(id==='porta'?'As duas metades se soltam. Não há quem as junte.':f[0]+' partiu.');}}};
  /* ---- conserto junto com o resto; o único fica como está ---- */
  const falta=()=>{let n=0;for(const id in F)if(id!=='porta'&&tem(id))n+=(E.gasto[id]||0)/F[id][3]*60;return n;};
  {const c=repairCost;repairCost=function(){return c()+Math.ceil(falta()*.55);};const r=repairAll;repairAll=function(m=1){const ok=r(m);if(ok)for(const id in F)if(id!=='porta')delete E.gasto[id];return ok;};}
  /* ---- comprar, vender, saquear ---- */
  if(LO){for(const id in LO)if(typeof LO[id][2]==='function'){const f=LO[id][2];LO[id][2]=k=>k==='k:esc_porta'?false:id==='ferreiro'&&k.startsWith('k:esc_')||f(k);}
    const VD=['redondo','grande','pequeno','broquel'];
    const _al=V8.abreLoja;V8.abreLoja=id=>{if(id==='ferreiro'&&V8.loja){const L=V8.loja(id),s=Math.floor((gameDay+dayCycle.hour/24)/7);if(L.esc!==s){L.esc=s;for(const v of VD)delete L.st['k:esc_'+v];L.st['k:esc_'+VD[s%4]]=1;L.st['k:esc_barril']=1;}}return _al(id);};}
  const larga=(id,z,x,zz)=>{const it=dropLoot(z,x,zz,F[id][0].toLowerCase(),()=>{if(tem(id)){E.gasto[id]=0;return fe(F[id][0]+': trocado pelo mais inteiro.');}player.kit[K(id)]=1;E.gasto[id]=Math.floor(F[id][3]*(.25+Math.random()*.45));acerta();if(player.shieldType===id)poe(id);else fe('Pegou: '+F[id][0]+'.');});if(it&&it.mesh){it.mesh.clear();if(it.mesh.material)it.mesh.material.visible=false;const m=V8.escudoMalha(id,.22);m.scale.setScalar(.7);it.mesh.add(m);it.mesh.scale.setScalar(1);}return it;};
  {const o=rollDrop;rollDrop=function(e){o(e);const c=e&&!e.isVillager&&!e.boss&&!e.animal&&!e.especie&&e.k&&e.k.shield;if(!c||Math.random()>.16)return;const t=(c.children&&c.children[0]&&c.children[0].userData.tipo)||['redondo','barril','grande','broquel'][Math.random()*4|0];if(F[t])larga(t,e.zone,e.pos.x+.8,e.pos.z+.8);};}
  /* ---- Derradeira: encostado por dentro na porta da igreja ---- */
  const D=V8.derradeira;if(F.porta&&D&&D.IG&&D.mundo){const g=D.IG,U=g.u-g.hu+1.5,[x,z]=D.mundo(U,g.v+g.porta+1.1),[x1,z1]=D.mundo(U+1,g.v+g.porta+1.1),ry=-Math.atan2(z1-z,x1-x);let m=null,obra=0,ped=0;const la=()=>!E.porta&&!!obra;
    const cria=()=>{if(m||E.porta||Math.hypot(player.pos.x-x,player.pos.z-z)>70||!obra)return;m=V8.escudoMalha('porta',.42);m.scale.setScalar(1.25);m.position.set(x,pisoH(x,z)+.44,z);m.rotation.set(0,ry,.2,'YXZ');scene.add(m);};
    const tick=V8.tickShield;let t=0;V8.tickShield=()=>{tick();if((t=(t+1)%60)===0){if(D.pronta&&!ped){ped=1;D.pronta.then(()=>{obra=1;},()=>{});}if(player.zone==='vila')cria();if(m&&E.porta){scene.remove(m);m=null;}}};
    const it=addInteract('vila',x,z,2.2,'Pegar o escudo que segura a porta',()=>{E.porta=1;E.gasto.porta=8;player.kit.esc_porta=1;acerta();poe('porta');showDialogue('A porta','Sem ele, a folha da porta anda um palmo sozinha. Ninguém na igreja diz nada. Todos olham para o avesso do escudo.');},{cond:la});E.lugar=[x,z];}
  /* ---- guardar: quem já jogava fica com o que levava no braço; quem chega começa com a tampa ---- */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),escudos:{tem:Object.keys(F).filter(tem),gasto:{...E.gasto},porta:E.porta,mao:player.shieldType}});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{const s=v&&v.escudos,L=s&&Array.isArray(s.tem)?s.tem:['pequeno',player.shieldType];E.gasto={};E.porta=s&&s.porta?1:0;for(const id in F){player.kit[K(id)]=L.includes(id)?1:0;const q=s&&s.gasto&&+s.gasto[id];if(q>0)E.gasto[id]=Math.min(F[id][3]-1,Math.floor(q));}if(s&&F[s.mao])player.shieldType=s.mao;acerta();_ax(v);acerta();V8.buildShield(player.shieldType);};
  player.kit.esc_barril=1;if(!tem(player.shieldType))player.shieldType='barril';acerta();V8.buildShield(player.shieldType);
  E.guarda=()=>{player.shieldType='nenhum';try{localStorage.setItem('barathrum-shield','nenhum');}catch(e){}acerta();V8.buildShield('nenhum');};E.tem=tem;E.PASSA=PASSA;
  E.F=F;E.poe=poe;E.larga=larga;E.est=est;
}
