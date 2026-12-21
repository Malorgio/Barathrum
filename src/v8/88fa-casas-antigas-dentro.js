/* ---------- V8.28b — QUEM MORA NAS CASAS ANTIGAS ----------
   A mulher do moleiro e a filha do ferreiro moravam numa sala de outra zona. Agora ficam
   dentro da própria casa, à mesa, e a entrada por tela preta deixa de existir. O baú de
   cada casa vira o que se encontra uma vez na prateleira. A casa vazia continua vazia. */
{
  const Q=id=>(V8.vilaDentro||[]).find(q=>q.c.id===id);
  const H={moleiro:{zone:'casa1',quem:1,sit:[-.25,.95,Math.PI]},ferreiro:{zone:'casa2',quem:1,sit:[.95,.2,Math.PI]},vazia:{zone:'casa3',quem:null}};
  const ach=V8.casasAntigas={};
  for(const id in H){const q=Q(id),h=H[id],o=HOUSES_ENTER.find(e=>e.zone===h.zone);if(!q||!o)continue;
    /* a porta de tela preta sai */
    for(let i=interactables.length-1;i>=0;i--){const it=interactables[i];if(it.zone==='vila'&&it.label==='Entrar — '+ZONES[h.zone].name)interactables.splice(i,1);}
    /* quem mora: senta à mesa, dentro da casa, no mesmo lugar da vila */
    if(h.quem){const v=residents.find(r=>r.zone===h.zone);if(v){const nome=v.name;const[x,z]=q.mundo(h.sit[0],h.sit[1]);v.zone='vila';v.pos.set(x,0,z);v.home.set(x,0,z);v.g.position.set(x,q.FL+.1,z);v.yaw=q.c.ry+h.sit[2];v.g.rotation.y=v.yaw;v.casaAntiga=q;
      for(let i=interactables.length-1;i>=0;i--){const it=interactables[i];if(it.zone===h.zone&&/^Falar com /.test(it.label))interactables.splice(i,1);}
      addInteract('vila',x,z,1.6,'Falar com '+nome,()=>{showDialogue(nome,o.line);grantLore(o.lore);},{cond:()=>q.dentro(player.pos.x,player.pos.z,.2)});}}
    else{const[x,z]=q.mundo(.6,.9);addInteract('vila',x,z,1.4,'Escutar a casa vazia',()=>{showDialogue('A casa vazia','Nada. Depois, um estalo no assoalho, do outro lado do quarto.');grantLore('casaVazia');},{cond:()=>q.dentro(player.pos.x,player.pos.z,.2)});}
    /* o que se encontra uma vez */
    {const[x,z]=q.mundo(q.w-.5,-q.d+.5);addInteract('vila',x,z,1.2,'Procurar na prateleira',()=>{ach[id]=1;o.loot();},{cond:()=>!ach[id]&&q.dentro(player.pos.x,player.pos.z,.2)});}}
  /* quem mora não sai: fica visível só com o interior por perto */
  const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);for(const v of residents)if(v.casaAntiga)v.g.visible=player.zone==='vila'&&v.casaAntiga.vis;};
  const _se=V8.saveExtra;V8.saveExtra=()=>({...(_se?_se():{}),casasAntigas:{...ach}});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{if(_ax)_ax(d);const q=d&&d.casasAntigas||{};for(const k in ach)delete ach[k];Object.assign(ach,q);};
}
