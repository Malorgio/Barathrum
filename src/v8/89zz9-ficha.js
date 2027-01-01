/* ---------- A FICHA, A FOGUEIRA AZUL E A FORÇA DO LUGAR (Felipe, 26/12) ----------
   A ficha de leitura (C) mora em 89zz7, junto da mochila. Aqui fica o fogo azul, onde se sobe de nível: 5 pontos, com o que
   cada um muda à vista, que dá para desfazer antes de entregar o Lume. O desenho está em 89zzzy2 e 89zzzy3.
   Números e fórmulas em 89m0-atributos.js; tabela em docs/PROGRESSAO.md. */
progressao:{
  const G=V8.prog,{AT,ef,NOME}=G,H=Math.hypot,N1=(v,c=1)=>v.toLocaleString('pt-BR',{maximumFractionDigits:c}),$=id=>document.getElementById(id);

  /* ================= O INIMIGO É DO LUGAR ================= */
  let morte=1;
  {const o=damageEnemy;damageEnemy=function(e,d,k){const q=G.PERIGO[G.de(e)],m=morte;morte=q[2]/40;try{return o.call(this,e,Math.max(1,d*130/q[0]),k);}finally{morte=m;}};}
  {const o=grantSouls;grantSouls=function(n){return o.call(this,Math.round(n*morte));};}
  /* a Inteligência barateia o conserto e rende no curativo */
  {const o=repairCost;repairCost=function(){return Math.ceil(o()*(1-.007*ef(player.at.int)));};}
  {const o=V8.curativo;V8.curativo=function(){const h=player.hp,r=o&&o.apply(this,arguments);player.hp=Math.min(player.maxHp,player.hp+Math.round(player.maxHp*.004*ef(player.at.int)));return r;};}

  /* ================= PINTURA ================= */
  const barra=(f,c='',st='')=>'<span class="ba '+c+'"'+(st?' style="'+st+'"':'')+'><u><i style="width:'+(clampV(f,0,1)*100).toFixed(1)+'%"></i></u></span>';
  const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');

  /* ================= A TELA ================= */
  let sel='for',az=false,novo=null;
  const total=a=>G.K.reduce((s,k)=>s+a[k],0),postos=()=>novo?total(novo)-total(player.at):0;
  /* com pontos guardados (save antigo) o fogo não pede nada; sem eles, um nível de cada vez */
  const livre=()=>player.pontos>0,cabe=()=>livre()?player.pontos:player.level<99?5:0,preco=()=>livre()?0:G.custo(player.level);
  const mais=(a,k)=>({...a,[k]:Math.min(99,a[k]+1)});
  const DIZ={vig:'vida, frio e doença',fol:'golpes, esquiva e peso',for:'arma pesada e escudo',agi:'lâmina leve e esquiva',per:'arco, besta e ponto fraco',int:'remédio, óleo e reparo',car:'preço e conversa',sor:'achados e golpe certeiro'};
  const desconto=a=>clampV((ef(a.car)-10)*.48,-15,45);
  /* tudo que os pontos postos mudam, em número: [nome, antes, depois, unidade, sobe é bom?] */
  const muda=(a,b)=>{const L=[['Vida',G.vida(a),G.vida(b),'',1],['Fôlego',G.folego(a),G.folego(b),'',1],['Peso que veste',G.veste(a),G.veste(b),' kg',1]];for(const w of new Set([player.weapon,V8.maoE,V8.eq.reserva]))if(w&&WEAPONS[w]&&ownedWeapons.has(w))L.push([WEAPONS[w].name.split(', ')[0],G.dano(w,a),G.dano(w,b),'',1]);
    L.push(['Golpe crítico',3+.3*ef(a.sor),3+.3*ef(b.sor),'%',1],['Desconto na compra',desconto(a),desconto(b),'%',1],['Desconto no conserto',.7*ef(a.int),.7*ef(b.int),'%',1],['Curativo rende a mais',.4*ef(a.int),.4*ef(b.int),'%',1]);
    if(V8.furtivo)L.push(['Barulho do passo',V8.furtivo.porAtributo(a)*100,V8.furtivo.porAtributo(b)*100,'%',0]);if(V8.recarga)for(const k of G.K)if(a[k]!==b[k])for(const q of V8.recarga.ficha(k,a,b)||[])if(typeof q[2]==='number')L.push([q[0],q[2],q[3],q[4]||'',/recarga|tempo|espera/i.test(q[0])?0:1]);
    return L.filter(q=>Math.abs(q[1]-q[2])>.04);};
  const armasPerto=b=>[...ownedWeapons].filter(w=>WEAPONS[w]&&G.falta(w,player.at)>0).map(w=>[w,G.falta(w,b),G.regra(w)]).sort((x,y)=>x[1]-y[1]).slice(0,2);
  function desenha(){const box=$('specialBox');if(!box)return;const el=document.activeElement,foco=el&&box.contains(el)?el.dataset.m?'[data-m="'+el.dataset.m+'"]':el.dataset.a?'[data-a="'+el.dataset.a+'"]':el.dataset.z?'[data-z="'+el.dataset.z+'"]':'':'';
    const a=novo||player.at,p=postos(),max=cabe(),pr=preco(),L=Math.floor(player.souls),pode=livre()?p>0:p===5&&L>=pr,M=muda(player.at,a).slice(0,7),W=armasPerto(a).slice(0,M.length>5?1:2);
    box.innerHTML='<div class="tl az2"><h2>Fogo azul</h2><div class="inf">'+(max?(livre()?'':'nível '+player.level+' para '+(player.level+1)+', ')+'<span class="az">'+p+' de '+max+(livre()?' pontos guardados':' pontos postos')+'</span>':'nível '+player.level)+'</div><div class="rl">'+
      AT.map(([k,n])=>{const v=a[k],m=v-player.at[k];return'<div class="ln'+(k===sel?' s':'')+'" data-a="'+k+'" tabindex="0" role="button" aria-label="'+n+' '+v+'"><div><b>'+n+'</b><small>'+DIZ[k]+'</small></div><button tabindex="-1" data-m="-'+k+'" aria-label="Tirar de '+n+'"'+(m>0?'':' disabled')+'>−</button><span class="v'+(m?' mu':'')+'">'+(m?'<u>'+player.at[k]+'</u>':'')+v+'</span><button tabindex="-1" data-m="+'+k+'" aria-label="Pôr em '+n+'"'+(p<max&&v<99?'':' disabled')+'>+</button></div>';}).join('')+'</div>'+
      '<div class="fi"><h3>O que muda</h3>'+(M.length?'<table class="cmp"><tr><th></th><th>agora</th><th>depois</th><th></th></tr>'+M.map(q=>'<tr><td>'+esc(q[0])+'</td><td>'+N1(q[1])+q[3]+'</td><td>'+N1(q[2])+q[3]+'</td><td class="'+((q[2]>q[1])===!!q[4]?'bom':'mau')+'">'+(q[2]>q[1]?'+':'−')+N1(Math.abs(q[2]-q[1]))+'</td></tr>').join('')+'</table>':'<p class="fz">'+(max?'Ponha um ponto e veja aqui o que ele muda.':'Não há mais o que aprender aqui.')+'</p>')+
      (W.length?'<hr>'+W.map(([w,f,r])=>'<div class="wp"><span class="ca">'+V8.img('w:'+w)+'</span><div><b>'+esc(WEAPONS[w].name)+'</b><span class="'+(f?'':'bom')+'">'+(f?'Pede '+NOME[r.p]+' '+r.n+'. Com '+a[r.p]+', '+(f===1?'falta 1':'faltam '+f)+'.':'Já dá para usar sem perda.')+'</span></div></div>').join(''):'')+
      (max?(livre()?'':'<div class="pg2"><span>O fogo pede</span><span class="'+(L>=pr?'ou':'mau')+'">'+pr.toLocaleString('pt-BR')+' de Lume, você tem '+L.toLocaleString('pt-BR')+'</span></div>')+'<div class="bts"><button class="bt'+(pode?'':' off')+'" data-z="da"'+(pode?'':' aria-disabled="true"')+'>'+(livre()?'Guardar no corpo':p<5?(5-p===1?'Falta 1 ponto':'Faltam '+(5-p)+' pontos'):L<pr?'Falta Lume':'Entregar o Lume')+'</button>'+(p?'<button class="bt q" data-z="volta">Desfazer</button>':'')+'</div>':'')+'</div>'+
      '<div class="pe">'+[['↑ ↓','escolher'],['← →','tirar ou pôr ponto'],['Enter','entregar'],['R','desfazer'],['Esc','voltar ao fogo']].map(([k,t])=>'<span><kbd>'+k+'</kbd>'+t+'</span>').join('')+'</div></div><button id="specialClose" style="display:none"></button>';
    $('specialClose').onclick=()=>toggleSpecial(false);if(foco){const q=box.querySelector(foco);if(q)(q.disabled?q.closest('.ln'):q).focus({preventScroll:true});}}
  renderSpecial=function(){desenha();};
  const box=$('specialBox');
  const poe=(k,s)=>{if(!az||!novo)return;const v=novo[k]+s;if(s>0&&(postos()>=cabe()||v>99)||s<0&&v<player.at[k])return;novo[k]=v;sel=k;desenha();};
  const entrega=()=>{const p=postos(),pr=preco(),lv=livre();if(!p||!lv&&(p!==5||player.souls<pr))return;player.at={...novo};if(lv)player.pontos-=p;else{player.souls-=pr;player.level++;}
    recalcEndurance();player.hp=player.maxHp;player.st=player.maxSt;novo={...player.at};V8.fogoAzul&&V8.fogoAzul.clarao();V8.som&&V8.som('fogo',player.pos.x,player.pos.z,{v:.7,rate:.8});saveGame();desenha();};
  const desfaz=()=>{if(!postos())return;novo={...player.at};desenha();};
  box.addEventListener('click',e=>{const m=e.target.closest('[data-m]'),a=e.target.closest('[data-a]'),z=e.target.closest('[data-z]');if(m){if(!m.disabled)poe(m.dataset.m.slice(1),m.dataset.m[0]==='+'?1:-1);return;}if(z)return z.dataset.z==='da'?entrega():desfaz();if(a){sel=a.dataset.a;desenha();}});
  box.addEventListener('focusin',e=>{const a=e.target.closest('.az2 .ln');if(a&&a===e.target&&a.matches(':focus-visible')&&a.dataset.a!==sel){sel=a.dataset.a;desenha();}});
  addEventListener('keydown',e=>{if(!specialOpen||!box.querySelector('.az2'))return;const i=G.K.indexOf(sel),k=e.code;if(k==='ArrowDown'||k==='ArrowUp'){const n=(i+(k==='ArrowDown'?1:7))%8;sel=G.K[n];desenha();const q=box.querySelector('[data-a="'+sel+'"]');q&&q.focus({preventScroll:true});}else if(k==='ArrowRight')poe(sel,1);else if(k==='ArrowLeft')poe(sel,-1);else if(k==='KeyR')desfaz();else if(k==='Enter'&&!(document.activeElement&&document.activeElement.dataset.z))entrega();else return;e.preventDefault();e.stopImmediatePropagation();},true);
  {const o=toggleSpecial;toggleSpecial=function(f){if(!az&&!specialOpen&&V8.pessoa)return V8.pessoa(f);const abre=f!==undefined?f:!specialOpen;if(abre&&!specialOpen)novo={...player.at};V8.retratoLigado=false;const era=specialOpen&&az,r=o.apply(this,arguments);if(abre){const q=box.querySelector('[data-a="'+sel+'"]');q&&q.focus({preventScroll:true});}else{az=false;novo=null;if(era&&f===false&&!player.dead&&typeof bfSpot!=='undefined')setTimeout(()=>{if(!V8.tela())openBonfire();},0);}return r;};}
  addEventListener('resize',()=>{if(specialOpen)desenha();});

  /* ================= FOGUEIRA AZUL ================= */
  const AZ=[{x:-4095.9,z:387.7,em:'Vila do Nevoeiro'},{...(V8.ALDRIO?{x:-151,z:-40}:{x:120.8,z:-101.9}),em:'Aldermere'},{x:-293.9,z:2117.1,em:'Salmoura'},{x:-6951.3,z:318.1,em:'Derradeira'},{x:-4138,z:-2720.6,em:'Ferrugal'},{x:4389.6,z:-2662.6,em:'Aurelia'},{x:1712.9,z:-3125.1,em:'Hrafnvik'},{x:4603.6,z:2540.1,em:'Ukhumar'}],NOMEF='a fogueira azul',grupos=[];
  let forte=0,tv=0;
  const faz=q=>{const g=new THREE.Group(),R=V8.rnd(Math.round(Math.abs(q.x)*7+Math.abs(q.z))+5),ped=[],M=(x,y,z,a=0,b=0,c=0,s=1,u=1,v=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(a,b,c)),new THREE.Vector3(s,u,v));
    
    /* uma laje em pé, sem letra: quem acendeu não assinou */ped.push([V8.boulder,M(-.22,.42,-1.72,.10,1.1,.05,.34,.86,.15),.42]);
    {const o=V8.junta(ped,V8.rochaM,'fogo');scene.remove(o);g.add(o);}
    const y=floorYAt('vila',q.x,q.z),cf=V8.corpoFogueira(.95,Math.round(Math.abs(q.x)*7+Math.abs(q.z))+5,{az:true,alt:V8.chaoFogueira(q.x,q.z,y)});g.add(cf);
    V8.chama({o:cf,dy:.12,h:1.05,tipo:2,fumo:.12,brasa:true,corpo:4,azul:true,forca:()=>1+forte*.35,exp:.7,fo:null});
    const li=new THREE.PointLight(0x5c92ff,7.5,16,1.5);li.position.y=1.15;li.userData.sombra=true;V8.regLuz&&V8.regLuz(li);g.add(li);g.traverse(o=>{o.userData.keep=true;});g.userData.li=li;g.position.set(q.x,floorYAt('vila',q.x,q.z),q.z);g.visible=false;scene.add(g);return g;};
  const poeAzul=q=>{const g=faz(q);grupos.push({q,g,certo:false});BONFIRES.push({x:q.x,z:q.z,name:NOMEF,azul:true});addInteract('vila',q.x,q.z,3.4,'Sentar junto do fogo azul',()=>restAt(q.x,q.z,NOMEF));obstacles.push({x:q.x,z:q.z,r:.75});};
  AZ.forEach(poeAzul);
  {const o=V8.tickWorld;V8.tickWorld=function(dt){o(dt);forte=Math.max(0,forte-dt*.5);if((tv-=dt)>0)return;tv=.4;for(const f of grupos){const d=player.zone==='vila'?H(player.pos.x-f.q.x,player.pos.z-f.q.z):1e9;f.g.visible=d<420;if(d<90&&!f.certo){f.g.position.y=floorYAt('vila',f.q.x,f.q.z);f.certo=true;}for(const c of f.g.children)if(!c.isLight)c.visible=d<140;f.g.userData.li.intensity=4.6*(1+forte*1.5)*V8.treme(f.q.x*.1);}};}
  const aqui=()=>typeof bfSpot!=='undefined'&&BONFIRES.some(b=>b.azul&&H(b.x-bfSpot.x,b.z-bfSpot.z)<1);
  {const o=openBonfire;openBonfire=function(){o();if(!aqui())return;const L=$('bfList'),b=document.createElement('button');b.className='bfBtn';b.dataset.bf='azul';b.innerHTML='<span class="ic">✦</span><span><b>'+(player.pontos?'Lembrar o que aprendeu':'Oferecer Lume ao fogo')+'</b><small>'+(player.pontos?player.pontos+' pontos esperam por você.':player.level<99?'Ele pede '+G.custo(player.level).toLocaleString('pt-BR')+'. Você tem '+Math.floor(player.souls).toLocaleString('pt-BR')+'.':'Não há mais o que aprender.')+'</small></span>';b.onclick=()=>V8.fogoAzul.abre();L.insertBefore(b,L.firstElementChild);b.focus();};}
  V8.fogoAzul={lista:AZ,poe:poeAzul,/* ensaio: mostra a fogueira noutro ponto, sem mexer na lista */move(i,x,z){const f=grupos[i];f.g.position.set(x,floorYAt('vila',x,z),z);f.q={x,z};f.certo=true;},abre(){closeBonfire();az=true;novo={...player.at};toggleSpecial(true);},clarao(){forte=1;},poePonto:poe,entrega,estado:()=>({az,novo,postos:postos(),pode:cabe(),preco:preco()}),sel:k=>{sel=k;desenha();}};

  /* reforço: o preço é lido pela Forja do ferreiro (74-mercado) */V8.pedeRef=n=>[n,150*n*n];
}
