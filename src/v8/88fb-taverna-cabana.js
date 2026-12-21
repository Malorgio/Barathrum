/* ---------- V8.28c — A TAVERNA E A SUA CABANA, NO LUGAR ----------
   As duas últimas que entravam por tela preta. Agora a porta abre na própria casa e o que
   se fazia na sala de outra zona (sopa, cama, notícia, fogãozinho, baú) acontece lá dentro.
   Não trancam no sino: a taverna fica aberta para quem chega tarde, e a cabana é sua.
   Quem pergunta "estou na taverna?" pergunta também V8.dentroDe (murmúrio, bardo, conversa,
   preparo na cozinha). Móveis em 88f; marcação em 15b. */
{
  const Q=id=>(V8.vilaDentro||[]).find(q=>q.c.id===id),hyp=Math.hypot;
  const L={taverna:{cx:1000,cz:-256,sx:8.5,sz:6,it:{'Falar com o taverneiro':[2.0,-1.2],'Comer sopa quente':[1.0,-1.35],'Dormir na cama do canto':[q=>q.w-.6,q=>q.d-1.2]},
              gente:[[4.6,-3.4,2.0,-2.8,Math.PI*0],[-2.5,-3.2,-.9,-1.45,0],[1.5,-1.4,-.9,.05,Math.PI],[3.4,2.4,1.0,1.3,Math.PI]]},
           cabana:{cx:1070,cz:-256,sx:5.5,sz:4.5,it:{'Dormir na sua cama':[q=>q.w-.6,q=>-q.d+1.05],'Cozinhar no fogãozinho':[q=>-q.w+.5,q=>-q.d+1.05],'Baú de itens (guardar / retirar)':[q=>-q.w+.55,q=>q.d-1.0]},gente:[]}};
  const val=(f,q)=>typeof f==='function'?f(q):f;
  for(const id in L){const q=Q(id),o=L[id];if(!q)continue;
    const dentro=()=>q.vis&&q.dentro(player.pos.x,player.pos.z,.2);
    /* quem mora ou bebe ali: do mesmo jeito, só que dentro da casa da vila */
    const novo={};
    for(const v of residents){if(v.zone!==id)continue;const ox=v.pos.x-o.cx,oz=v.pos.z-o.cz;const g=o.gente.find(e=>hyp(e[0]-ox,e[1]-oz)<.3);
      const[u,w]=g?[g[2],g[3]]:[ox*(q.w-.6)/o.sx,oz*(q.d-.6)/o.sz];const[x,z]=q.mundo(u,w);novo[ox.toFixed(1)+'_'+oz.toFixed(1)]=[u,w];
      v.zone='vila';v.pos.set(x,0,z);v.home.set(x,0,z);v.g.position.set(x,q.FL+.1,z);v.yaw=q.c.ry+(g?g[4]:0);v.g.rotation.y=v.yaw;v.casaAntiga=q;}
    /* o que se fazia lá: mesmo efeito, no lugar certo da casa */
    for(let i=interactables.length-1;i>=0;i--){const it=interactables[i];
      if(it.zone==='vila'&&it.label==='Entrar — '+ZONES[id].name){interactables.splice(i,1);continue;}
      if(it.zone!==id)continue;if(it.label==='Sair para a vila'){interactables.splice(i,1);continue;}
      const ox=it.x-o.cx,oz=it.z-o.cz,e=o.it[it.label],k=novo[ox.toFixed(1)+'_'+oz.toFixed(1)];
      const[u,w]=e?[val(e[0],q),val(e[1],q)]:k||[ox*(q.w-.6)/o.sx,oz*(q.d-.6)/o.sz];const[x,z]=q.mundo(u,w);
      const c0=it.cond;it.zone='vila';it.x=x;it.z=z;it.r=Math.min(it.r,1.5);it.cond=()=>dentro()&&(!c0||c0());}
  }
  /* onde o jogador está, para o código que perguntava pela zona */
  V8.dentroDe=null;const qs=['taverna','cabana'].map(Q).filter(Boolean);
  const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);let d=null;if(player.zone==='vila')for(const q of qs)if(q.vis&&q.dentro(player.pos.x,player.pos.z,.1))d=q.c.id;V8.dentroDe=d;};
}
