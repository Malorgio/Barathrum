/* ---------- V8.89zzzz — DROPS COM RARIDADE E SORTE (31/12) ----------
   Antes: cada camada de drop (o roll antigo, a arma de quem morreu, consumível, diversos, veste,
   escudo, ofício, o achado da sorte) sorteava sozinha. Somadas, 95% das mortes comuns deixavam
   alguma coisa, mais de dois itens por corpo, e o "item raro" vinha de um sorteio por igual no
   catálogo: épico tão fácil quanto comum. A Sorte quase não mexia.
   Agora este módulo, o último a carregar, fica por fora de todas as camadas e decide cada item
   pela raridade dele: quanto mais raro, menor a chance de passar. A Sorte (player.at.sor) sobe as
   chances, mais nas raridades altas. Um corpo comum deixa no máximo um item (dois com Sorte 30 ou mais).
   O "item raro" escolhe primeiro a raridade, com pesos que caem a cada nível, e só então o item;
   o globo já nasce com o nome e a cor certos.
   Fica de fora: chefe, os únicos que um dono larga uma vez (machado do lenhador, chave da casa) e item único ou Lume.
   Baús e achados do mapa não passam por aqui. */
{
  const ORD=['comum','incomum','raro','epico'];
  /* chance de cada item passar com Sorte 10 (a de quem começa), e quanto soma cada passo de Sorte (10 a 30 é um passo; 30 a 60, quase outro) */
  const PASSA={comum:.22,incomum:.15,raro:.05,epico:.02},SOBE={comum:.30,incomum:.50,raro:.50,epico:.80};
  /* pesos do "item raro": cai a cada nível; a Sorte puxa para cima */
  const PESO={comum:55,incomum:30,raro:12,epico:3},PESO_CHEFE={comum:0,incomum:35,raro:40,epico:25},PUXA={comum:0,incomum:.40,raro:1.0,epico:2.0};
  const sem=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const nivel=o=>{const q=sem(o&&o.rarity);return q==='lendario'?'epico':ORD.includes(q)?q:null;};
  /* Sorte em passos: 0 com 10, 1 com 30, 1,75 com 60, 2,2 com 99 (a mesma curva de retorno de 89m0) */
  const ef=v=>Math.min(v,30)+Math.min(Math.max(v-30,0),30)*.5+Math.min(Math.max(v-60,0),39)*.25;
  const sorte=()=>{const at=player.at;if(at&&at.sor!=null)return Math.max(0,(ef(+at.sor)-10)/20);return Math.max(0,typeof spMod==='function'?spMod('L')/3:0);};
  /* raridade de um rótulo: primeiro pelo nome de arma ou armadura, sem ligar para maiúscula; senão o globo decide */
  let NOMES=null;const nomes=()=>NOMES||(NOMES=[WEAPONS,ARMORS].flatMap(T=>Object.keys(T).filter(id=>T[id]&&typeof T[id].name==='string').map(id=>[sem(T[id].name),T[id]])).sort((a,b)=>b[0].length-a[0].length));
  const raridade=label=>{const l=sem(label);for(const[n,o]of nomes())if(n&&l.includes(n))return nivel(o)||'comum';const G=V8.globos;const r=G&&G.raridade?G.raridade(label):'comum';return r==='lendario'?'epico':r;};
  /* o globo também passa a achar a arma pelo nome em minúscula (a arma de quem morreu vinha cinza) */
  if(V8.globos&&V8.globos.raridade){const o=V8.globos.raridade;V8.globos.raridade=label=>{const r=o(label);if(r!=='comum')return r;const l=sem(label);for(const[n,q]of nomes())if(n&&l.includes(n)){const k=nivel(q);return k||r;}return r;};}
  const passa=r=>{const L=sorte();return Math.min(.95,(PASSA[r]??PASSA.comum)*(1+L*(SOBE[r]??SOBE.comum)));};
  const teto=()=>sorte()>=1?2:1;
  /* escolhe raridade e item para o "item raro" e o espólio de chefe */
  const escolhe=(pesos)=>{const L=sorte(),pool={};for(const T of[WEAPONS,ARMORS])for(const id in T){const o=T[id];if(!o||o.improv||sem(o.rarity)==='lendario')continue;if(T===WEAPONS?ownedWeapons.has(id):ownedArmors.has(id))continue;const r=nivel(o)||'comum';(pool[r]=pool[r]||[]).push([id,T===WEAPONS]);}
    const ws=ORD.map(r=>pool[r]?pesos[r]*(1+L*PUXA[r]):0),tot=ws.reduce((a,b)=>a+b,0);if(!tot)return null;let x=Math.random()*tot,i=0;while(x>ws[i])x-=ws[i++];const L_=pool[ORD[i]];return L_[Math.random()*L_.length|0];};
  const lume=()=>{player.souls+=500;soulEl.textContent=player.souls;flashPrompt('+500 Lume do espólio');};
  const D=V8.drops={PASSA,SOBE,PESO,PESO_CHEFE,raridade,passa,escolhe,_dl:dropLoot,ctx:null};
  const GEN=/^(item raro|espólio raro)$/;
  /* os únicos de 89lg: o dono larga sempre, uma vez (todo inimigo comum tem nome e alcunha, então o nome não serve de sinal) */
  const UNICO=/^(machado do lenhador|chave da casa)/i;
  dropLoot=function(zone,x,z,label,fn,cor,ttl){
    const c=D.ctx;if(!c)return D._dl.apply(this,arguments);
    if(GEN.test(label||'')){const q=escolhe(c.chefe?PESO_CHEFE:PESO);if(!q){if(!c.chefe)return null;return D._dl.call(this,zone,x,z,label,lume,cor,ttl);}
      const[id,arma]=q,o=(arma?WEAPONS:ARMORS)[id];label=o.name.toLowerCase();fn=()=>{if(arma?ownedWeapons.has(id):ownedArmors.has(id))return lume();arma?gainWeapon(id):gainArmor(id);};}
    if(c.livre)return D._dl.call(this,zone,x,z,label,fn,cor,ttl);
    const r=raridade(label);if(r==='unico'||r==='lume'||UNICO.test(label||''))return D._dl.call(this,zone,x,z,label,fn,cor,ttl);
    if(c.n>=teto()||Math.random()>=passa(r))return null;
    c.n++;return D._dl.call(this,zone,x,z,label,fn,cor,ttl);};
  const _rd=rollDrop;rollDrop=function(e){if(!e)return _rd.apply(this,arguments);
    const livre=!!e.boss;
    const a=D.ctx;D.ctx={n:0,livre,chefe:!!e.boss};try{return _rd.apply(this,arguments);}finally{D.ctx=a;}};
}
