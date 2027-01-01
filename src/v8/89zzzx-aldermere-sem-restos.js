/* ---------- V8.89zzzx — ALDERMERE SEM OS RESTOS DA VILA VELHA ----------
   Felipe, 01/01/2027: na cidade do rio ainda sobravam a fogueira no ar, itens no chão e "Ouvir a praça".
   Causa: 16zf muda de lugar todo ponto de uso do vale antigo em vez de tirar, e a fogueira ficou em (0, 0), na altura do chão antigo.
   Aqui, depois de todo mundo, sai o que era da vila velha e ficou dentro dos muros ou no leito do rio.
   O ponto de uso continua na lista, mudo: o save conta os objetos pela ordem. */
if(V8.ALDRIO&&V8.planta){
  const P=V8.planta,hyp=Math.hypot,dentro=(x,z)=>P.cidade(x,z)||P.rioEm(x,z),R=V8.aldSemRestos={pontos:[],coisas:[],chamas:0};
  const AZ=(V8.fogoAzul&&V8.fogoAzul.lista||[]).find(q=>q.em==='Aldermere');
  /* ================= PONTOS DE USO ================= */
  const SAI=/^(Ouvir a praça|Acalmar a praça|Ler a placa|Ler o que foi gravado|Rezar pelos que tentaram sair|Participar do funeral|Comerciante da Névoa|Estoque dos anões|Minerar |Colher (ervas )?na plantação|Colher n[ao] (bosque|floresta)|Colher minério|Cortar lenha|Pescar no lago|Pedra da rota|Abrir o baú|Falar com o guarda|Pegar |Vestir )/,
    /* estes eram passo de missão: quem carrega um save com ela aberta ainda consegue fechar */
    MISSAO=[[/^Deixar comida na porta/,()=>quests.food===1],[/^Colher erva amarga/,()=>quests.herb===1&&!quests.qherb]];
  for(const it of interactables){if(it.zone!=='vila'||it.loot||!dentro(it.x,it.z))continue;let l='';try{l=String(typeof it.label==='function'?it.label():it.label);}catch(e){continue;}
    const q=MISSAO.find(q=>q[0].test(l));if(q){const c=it.cond;it.cond=()=>q[1]()&&(!c||c());R.pontos.push([l,it.x,it.z,'só com a missão aberta']);continue;}
    if(!SAI.test(l))continue;it.cond=()=>false;if(it.mesh){if(it.mesh.parent)it.mesh.parent.remove(it.mesh);it.mesh=null;}R.pontos.push([l,it.x,it.z]);}
  /* ================= A FOGUEIRA DA PRAÇA ================= */
  /* descansar, melhorar e reparar em Aldermere é no fogo azul da Praça da Fonte, que já faz os três */
  {const F=V8.fontesFogo||[],FO=V8.fogueiras||[],f=FO.find(f=>f.id==='praca');if(f){FO.splice(FO.indexOf(f),1);for(let i=F.length-1;i>=0;i--)if(F[i].fo===f){F.splice(i,1);R.chamas++;}}
   fireLight.intensity=0;scene.remove(bonfire);bonfire.position.set(0,-9000,0);/* quem mede a distância até ela nunca chega */const b=BONFIRES.findIndex(b=>b.name==='a fogueira da vila');if(b>=0)BONFIRES.splice(b,1);
   if(AZ){const p=PLACES.find(p=>p.id==='fogueira');if(p){p.x=AZ.x;p.z=AZ.z;p.name='a fogueira azul';}
     /* quem descansou nela acorda junto do fogo azul, e não dentro de uma casa */
     const acerta=()=>{const r=respawnPoint;if(r&&hyp(r.x-1.5,r.z-2)<.6)respawnPoint={x:AZ.x+1.5,z:AZ.z+2,yaw:Math.PI};},_a=applySave;applySave=function(...a){const r=_a.apply(this,a);acerta();return r;};acerta();}}
}
