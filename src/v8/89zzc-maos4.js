/* ---------- V8.89zzc — LUZ E CURA NOS DIRECIONAIS (HUD de baixo aprovado por Felipe, 26/12) ----------
   ↑ luz, ↓ cura, ← mão esquerda, → mão direita; as teclas mudam em Comandos.
   Toque usa; segurar passa para a próxima que se tem. O cinto (1 a 4) fica livre para o que se quiser. */
{
  const IT=V8.ITENS,TO='w:tochaArma',LUZES=[TO,'k:con_velaSebo','k:con_velaCera','k:con_lamparina','k:con_lanterna'];let luzK=TO,curaK='c:bandage';
  const luzC=()=>(V8.consumo||{}).luz,arde=k=>k===TO?!!player.torchOn:!!(V8.consumo.luzOn&&luzC()&&luzC().k===k.slice(2)&&luzC().s>0),viva=k=>k!==TO&&luzC()&&luzC().k===k.slice(2)&&luzC().s>0;
  const n=k=>k===TO?Math.ceil((player.torch||0)/24):V8.slotCinto(k).n(),luzes=()=>LUZES.filter(k=>IT[k]&&(n(k)>0||viva(k)));
  const curas=()=>Object.keys(IT).filter(k=>IT[k][2]==='cura'&&k!=='c:herb'/* a erva já conta no curativo */&&V8.podeCinto(k)&&n(k)>0);
  const nome=k=>k===TO?'Tocha':IT[k][1],passa=(L,k)=>L.length?L[(L.indexOf(k)+1)%L.length]:k;
  const ocupa=()=>V8.fazendo&&V8.fazendo()||player.rollT>0||player.atkT>0;
  const M=V8.maos4={luzes,curas,
    luz:()=>{if(luzK!==TO&&!viva(luzK)&&n(luzK)<=0)luzK=luzes()[0]||TO;return{k:luzK,n:n(luzK),on:arde(luzK)};},
    cura:()=>{if(n(curaK)<=0)curaK=curas()[0]||'c:bandage';return{k:curaK,n:n(curaK)};},
    usa:id=>{if(ocupa())return;if(id==='curar'){const k=M.cura().k;if(n(k)<=0)return flashPrompt('Nada para tratar a ferida.');V8.slotCinto(k).usa();return;}
      const k=M.luz().k;if(k===TO){if(!player.torchOn&&V8.consumo.luzOn)V8.consumo.luzOn=false;V8.usaTocha();return;}
      if(player.torchOn)V8.usaTocha();if(viva(k)){V8.consumo.luzOn=!V8.consumo.luzOn;V8.som&&V8.som('apaga',player.pos.x,player.pos.z,{v:.12,rate:1.3});}else V8.slotCinto(k).usa();},
    troca:id=>{if(id==='curar'){const L=curas(),k=passa(L,curaK);if(k===curaK)return;curaK=k;flashPrompt(nome(k));return;}
      const k=passa(luzes(),luzK);if(k===luzK)return;luzK=k;flashPrompt(nome(k));}};
  const s=V8.saveExtra;V8.saveExtra=()=>({...s(),maos4:[luzK,curaK]});
  const a=V8.applyExtra;V8.applyExtra=v=>{a(v);luzK=TO;curaK='c:bandage';const q=v&&v.maos4;if(Array.isArray(q)){if(LUZES.includes(q[0]))luzK=q[0];if(IT[q[1]]&&IT[q[1]][2]==='cura')curaK=q[1];}
    else if(v&&Array.isArray(v.cinto))/* save de antes: tocha e curativo ganharam losango e saem do cinto, uma vez só */V8.cinto.forEach((c,i)=>{if(c.k===TO||c.k==='c:bandage')V8.poeCinto(i,null);});};
}
