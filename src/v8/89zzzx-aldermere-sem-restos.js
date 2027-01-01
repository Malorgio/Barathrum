/* ---------- V8.89zzzx — ALDERMERE SEM OS RESTOS DA VILA VELHA ----------
   Felipe, 01/01/2027: na cidade do rio ainda sobravam fogueira no ar, itens no chão e "Ouvir a praça".
   Causa: 16zf muda de lugar todo ponto de uso do vale antigo em vez de tirar, e as fogueiras ficaram na altura do chão antigo.
   Aqui, depois de todo mundo, sai o que era da vila velha e ficou dentro dos muros ou no leito do rio.
   O ponto de uso continua na lista, mudo: o save conta os objetos pela ordem. */
if(V8.ALDRIO&&V8.planta){
  const P=V8.planta,hyp=Math.hypot,dentro=P.fora,R=V8.aldSemRestos={pontos:[],fogueiras:[],chamas:0};
  const AZ=(V8.fogoAzul&&V8.fogoAzul.lista||[]).find(q=>q.em==='Aldermere');
  /* ================= A CASA DA VIÚVA ================= */
  /* ficou em pé no endereço antigo, no meio da cidade nova (88) */
  const CV=V8.casa&&dentro(...V8.casa.mundo(0,0));if(CV)V8.casa.sai();
  /* ================= PONTOS DE USO ================= */
  const SAI=new RegExp('^('+[
    /* a praça, a placa, as leituras e os lugares que não existem mais */
    'Ouvir a (praça|forja)','Acalmar a praça','Ler (a placa|o que foi gravado|o livro da capela|o aviso da mina|a porta da catedral)','Olhar (o poço|para o covil)','Rezar pelos que tentaram sair','Participar do funeral','Examinar: ','Pedra da rota','Falar com o guarda',
    /* bancas repetidas: cada loja já tem a sua caixa ("Ver a banca: …") */
    'Ver a banca da praça','Ver o que Borin forjou','Comerciante da Névoa',
    /* a cripta se desce pela Santa Caução (89zwa) */
    'Descer à cripta',
    /* armas, roupas, feixes e baús largados */
    'Pegar ','Vestir ','Abrir o baú',
    /* colheita, lenha, minério e pesca do vale antigo; fora dos muros tudo isso continua */
    'Minerar ','Colher (ervas )?na plantação','Colher n[ao] (bosque|floresta)','Colher minério','Cortar lenha','Pescar no lago'].join('|')+')'),
    /* estes eram passo de missão: quem carrega um save com ela aberta ainda consegue fechar */
    MISSAO=[[/^Deixar comida na porta/,()=>quests.food===1],[/^Colher erva( amarga)?$/,()=>quests.herb===1&&!quests.qherb],[/^Acender a vela/,()=>quests.candles===1]];
  for(const it of interactables){if(it.zone!=='vila'||it.loot||!dentro(it.x,it.z))continue;let l='';try{l=String(typeof it.label==='function'?it.label():it.label);}catch(e){continue;}
    const q=MISSAO.find(q=>q[0].test(l));if(q){const c=it.cond;it.cond=()=>q[1]()&&(!c||c());R.pontos.push([l,it.x,it.z,'só com a missão aberta']);continue;}
    if(!SAI.test(l))continue;it.cond=()=>false;if(it.mesh){if(it.mesh.parent)it.mesh.parent.remove(it.mesh);it.mesh=null;}R.pontos.push([l,it.x,it.z]);}
  /* ================= NOMES NO MAPA ================= */
  /* St. Cuthbert ainda aparecia onde ficava a igreja da vila; a capela e a cripta velhas não existem mais aqui */
  {const c=PLACES.find(p=>p.id==='catedral');if(c&&dentro(c.x,c.z)&&V8.BIOMAS&&V8.BIOMAS.catedral){c.x=V8.BIOMAS.catedral.x;c.z=V8.BIOMAS.catedral.z;}
   for(let i=PLACES.length-1;i>=0;i--)if(/^(capela|cripta)$/.test(PLACES[i].id)&&dentro(PLACES[i].x,PLACES[i].z))PLACES.splice(i,1);}
  /* ================= AS FOGUEIRAS ================= */
  /* a da praça e as três do vale (rio, clareira e refúgio da montanha) ficaram dentro dos muros, no ar ou enterradas.
     Descansar, melhorar e reparar em Aldermere é no fogo azul da Praça da Fonte, que já faz os três */
  {const F=V8.fontesFogo||[],FO=V8.fogueiras||[],velhas=[[0,0]];
   for(let i=BONFIRES.length-1;i>=0;i--){const b=BONFIRES[i];if(b.azul||!dentro(b.x,b.z))continue;velhas.push([b.x,b.z]);R.fogueiras.push(b.name);BONFIRES.splice(i,1);
     for(const it of interactables)if(it.zone==='vila'&&it.label==='Descansar — '+b.name){it.cond=()=>false;R.pontos.push([it.label,it.x,it.z]);}}
   for(let i=FO.length-1;i>=0;i--){const f=FO[i];if(!velhas.some(v=>hyp(v[0]-f.x,v[1]-f.z)<1))continue;FO.splice(i,1);if(f.li)f.li.intensity=0;if(f.g&&f.g.parent)f.g.parent.remove(f.g);for(let k=F.length-1;k>=0;k--)if(F[k].fo===f){F.splice(k,1);R.chamas++;}}
   fireLight.intensity=0;scene.remove(bonfire);bonfire.position.set(0,-9000,0);/* quem mede a distância até ela nunca chega */
   /* velas da igreja, da capela e do cemitério velhos, e qualquer chama que ficou debaixo do chão novo */
   const v=new THREE.Vector3(),velha=()=>dentro(v.x,v.z)&&!(AZ&&hyp(v.x-AZ.x,v.z-AZ.z)<3)&&(velhas.some(q=>hyp(q[0]-v.x,q[1]-v.z)<1.5)||v.y<groundH(v.x,v.z)-.35);velhas.push([59.4,-38.3]);/* o caldeirão dos ladrões (78 e 79) */
   /* a chama ainda por adotar mora em torchFlames; a já adotada, em fontesFogo */
   for(let k=torchFlames.length-1;k>=0;k--){const m=torchFlames[k];m.getWorldPosition(v);if(velha()){if(m.parent)m.parent.remove(m);torchFlames.splice(k,1);R.chamas++;}}
   for(let k=F.length-1;k>=0;k--){const f=F[k];if(f.o)f.o.getWorldPosition(v);else v.set(f.x??1e6,f.y??0,f.z??1e6);if(velha()){if(f.o&&f.o.parent)f.o.parent.remove(f.o);F.splice(k,1);R.chamas++;}}
   for(const l of scene.children.filter(l=>l.isPointLight&&hyp(l.position.x-59.4,l.position.z+38.3)<.5))scene.remove(l);
   if(AZ){const p=PLACES.find(p=>p.id==='fogueira');if(p){p.x=AZ.x;p.z=AZ.z;p.name='a fogueira azul';}
     /* quem descansou numa delas, ou salvou dentro da casa da viúva, acorda junto do fogo azul, e não dentro de uma parede */
     const acerta=()=>{const r=respawnPoint;if(r&&velhas.some(v=>hyp(r.x-1.5-v[0],r.z-2-v[1])<.6))respawnPoint={x:AZ.x+1.5,z:AZ.z+2,yaw:Math.PI};},
       _a=applySave;applySave=function(d,...a){const casa0=CV&&d&&d.player&&d.player.zone==='casa0',r=_a.call(this,d,...a);acerta();if(casa0)player.pos.set(AZ.x+1.5,0,AZ.z+2);return r;};acerta();}}
}
