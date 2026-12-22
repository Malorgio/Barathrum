/* ---------- O PRÓLOGO À BEIRA DO LUME: O SEU TOMÉ ----------
   O roteiro (docs/ROTEIRO.md, Prólogo) pede que o Velho — o Seu Tomé, do poço — seja quem acendeu
   o lume, deixou o caldo e leva o afogado a Aldermere. Até aqui o acampamento ficava vazio.
   Agora ele está sentado no tronco, de costas para a estrada, mexendo o fogo. Quando o afogado
   chega perto, fala sem levantar; a conversa apresenta o vale, a vila, os sinos e a névoa, e
   termina mandando seguir a estrada. Na vila, ele já está no poço: "sempre chego antes".
   É um segundo corpo do mesmo Tomé, só para o prólogo: some quando o afogado deixa a lagoa. */
{
  const hyp=Math.hypot,A=V8.abertura,C=V8.acampa,F=V8.lareira;
  if(C&&F){
    const G=V8.GENTE&&V8.GENTE.tome,[x0,z0]=C.tome;
    const v=makeVillager(x0,z0,{name:'Seu Tomé',named:true,cloak:true,cloth:0x443a2c,hp:999});
    {const i=villagers.indexOf(v);if(i>=0)villagers.splice(i,1);}/* fora da rotina: não anda, não foge, não briga */
    v.look={...(G?G.v:{old:1,beard:.2,cloak:1}),fem:0};v.spec.cloak=true;V8.dressVillager(v);if(v.k.tool)v.k.tool.visible=false;
    const ry=Math.atan2(F[0]-x0,F[1]-z0);v.g.rotation.y=ry;v.yaw=ry;v.g.position.set(x0,groundH(x0,z0),z0);v.g.userData.keep=true;
    const senta=()=>{if(V8.anima&&v.k.J)V8.anima.toca(v.k,'GroundSit_Idle_Loop',{entra:.01});};senta();
    const T={falou:false,vista:false,ok:false,v};V8.tomeLagoa=T;
    const aqui=()=>v.g.visible&&player.zone==='vila',perto=r=>hyp(player.pos.x-x0,player.pos.z-z0)<r;
    const ativo=()=>A&&(A.f==='nado'||A.f==='margem'||A.f==='estrada');
    /* a conversa: o que ele diz e o que deixa pela metade */
    const L={
      oi:'Respira primeiro. A água devolve, mas não devolve o fôlego junto.\n\nSenta. O tronco aguenta dois, e o fogo é de quem chegar.',
      quem:'Tomé. Tomo conta do poço, lá em cima. Ninguém me pergunta o nome lá, então aproveita.\n\nFui eu que acendi o lume. Eu sabia que noite era. Todo ano eu sei.',
      onde:'No fundo do vale, na Lagoa da Revelação. É o nome que o padre deu. O povo chama de lagoa e pronto.\n\nA estrada sobe até Aldermere, a vila dos sinos. Lá em cima tem pão, cama e gente que vai olhar torto para você. Não leva a mal: olham torto para mim faz quarenta anos.',
      sinos:'Escuta. Ouviu? Enquanto der para ouvir os sinos, você está perto de casa.\n\nDentro do anel dos sinos ninguém entra. Fora dele anda a névoa. Ela não mata quem tenta sair. Devolve. Igual a lagoa devolveu você.\n\nSe contar um sino a mais, não é nosso. Aí corre.',
      amarra:'Isso eu conto pela metade. Ninguém se amarra sozinho pelos dois pulsos, pela cintura e pelo pé. Amarraram você para ficar lá embaixo.\n\nA outra metade custa caro. Pergunta na vila quem riscou um nome numa tábua este ano. Pergunta baixinho.',
      vai:'Seca essa roupa no fogo, come do caldo enquanto está quente e desata a sua trouxa. O nó é seu; eu não mexi.\n\nDepois segue a estrada e a luz das velas. Eu fico mais um pouco com o fogo.\n\nNão se preocupa comigo. Eu sempre chego antes.'};
    const abre=(k='oi')=>{T.falou=true;const op=[['Quem é você?',()=>abre('quem')],['Onde eu estou?',()=>abre('onde')],['Que sinos são esses?',()=>abre('sinos')],['Quem me amarrou?',()=>abre('amarra')],['E agora?',()=>{abre('vai');T.ok=true;V8.som&&V8.som('bell',0,-42,{v:1.2,ref:60,max:400,prio:3,rate:.94,legenda:'um sino, muito longe'});}]].filter(([t])=>!(k==='quem'&&t==='Quem é você?'||k==='onde'&&t==='Onde eu estou?'||k==='sinos'&&t==='Que sinos são esses?'||k==='amarra'&&t==='Quem me amarrou?'||k==='vai'&&t==='E agora?'));
      op.push(['Ficar quieto junto do fogo.',null]);openChoice('Seu Tomé',L[k].replace(/\n+/g,' '),op,{social:true});/* sem as falas genéricas de Carisma: aqui é a cena dele */};
    addInteract('vila',x0,z0,2.6,'Falar com o velho',()=>abre(T.falou?'onde':'oi'),{cond:()=>aqui()&&ativo()});
    /* quando o afogado chega à luz do fogo, o velho fala primeiro, sem levantar */
    let t=0;const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);if(!v.g.parent)return;t+=dt;
      if(A&&A.f==='fim'){scene.remove(v.g);return;}/* o prólogo acabou: este Tomé já está no poço */
      v.g.visible=ativo()||A&&A.on;if(!v.g.visible)return;
      if(!T.vista&&A&&A.f==='margem'&&perto(9)){T.vista=true;flashPrompt('Um velho mexe o fogo, sem se virar. — Chega mais. Ninguém morde aqui.');V8.som&&V8.som('galho',x0,z0,{v:.35,ref:6});}
      /* ele olha para quem chega: a cabeça segue o afogado, devagar */
      if(v.k.neck&&perto(12)){const a=Math.atan2(player.pos.x-x0,player.pos.z-z0)-ry;const q=Math.max(-.9,Math.min(.9,Math.atan2(Math.sin(a),Math.cos(a))));v.k.neck.rotation.y+=(q*.8-v.k.neck.rotation.y)*Math.min(1,dt*2);}
      if(!V8.anima||!V8.anima.ativo(v.k))senta();};
    /* objetivo: antes da conversa, falar com o velho; depois, o que já existia */
    const _qt=questText;questText=function(){if(ativo()&&A.f==='margem'&&!T.falou&&v.g.visible)return'Falar com o velho junto do fogo.';return _qt();};
  }
}
