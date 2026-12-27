/* ---------- FARDA E MARCA ----------
   docs/ITENS-ROUPAS.md, "Farda e sinal": o que não se vende tem dono conhecido. A Loriga da Coorte é da guarda de
   Aurelia, o Hábito da vigília é de quem vela na Derradeira. Capa por cima esconde a farda, menos de perto.
   O escudo também fala: a marca é de um povo, a tábua bate, e o pavês cansa quem anda com ele. */
sinais:{
  const C=V8.camada,fe=t=>flashPrompt(t);if(!C||!C.repara){console.warn('farda sem quem repare');break sinais;}
  const F=V8.farda={dia:-1,recusou:0,coberta:()=>!!(V8.eq&&V8.eq.costas)};
  const _r=C.repara;C.repara=(id,q)=>{const l=_r(id,q);if(l)return l;const cob=F.coberta();
    if(id==='a:bandas'&&!cob)return q==='aur'?'endireita as costas e pergunta quando troca o turno.':q==='der'?'vê a farda de Aurelia e fecha o postigo.':q==='fer'?'cospe de lado ao ver a farda de Aurelia.':'';
    if(id==='a:vigilia'&&!cob)return q==='der'?'baixa a cabeça para o hábito, e só depois procura o seu rosto.':q==='sal'||q==='ald'?'vê o hábito preto e conta os da casa.':'';
    const S={'s:grande':{der:'vê o sino no seu escudo e endireita as costas.',aur:'não conhece o sino do seu escudo e pergunta o preço.'},'s:pequeno':{aur:'confere a balança no seu escudo e cumprimenta.',fer:'vê a balança das guildas no seu escudo e se cala.'},
      's:redondo':{hra:'passa o olho nos cortes da sua tábua e aprova.'},'s:barril':{ald:'cheira a tampa de barril e pergunta de que safra é.',aur:'olha a tampa de barril no seu braço e ri baixo.'},'s:torre':{aur:'encosta na parede para o seu pavês passar.'},'s:porta':{der:'reconhece o escudo da porta e não diz nada.'}}[id];
    return S&&S[q]||'';};
  /* o Capitão da Guarda não se engana: uma vez por dia, ele pergunta de quem é a farda */
  const multa=60;let t=1;const capitao=()=>villagers.find(v=>v.named&&/^Vasco/.test(v.name||'')&&!v.dead);F.capitao=capitao;
  const tira=()=>{equipArmor('trapos');ownedArmors.delete('bandas');};
  F.pergunta=()=>{F.dia=gameDay;openChoice('Vasco Capa-Cinza',F.recusou?'«Outra vez com ela. Eu disse que o seu nome estava anotado.»':'Ele conta os rebites no seu ombro antes de falar. «Essa loriga tem número. O homem do número não é você.»',[
    ['Entregar a loriga.',()=>{tira();F.recusou=0;V8.lembra&&V8.lembra('vascocapa','entregou a farda',1);showDialogue('Vasco Capa-Cinza','«Assine aqui.» Ele dobra a loriga como se dobra a roupa de um morto. «Não pergunto onde estava. Você não conta. Estamos quites.»');}],
    ['Pagar '+multa+' Lume para ele não ver.',()=>{if(player.coins<multa){F.pergunta();return fe('Falta Lume.');}player.coins-=multa;V8.lembra&&V8.lembra('vascocapa','pagou pela farda',-.5);showDialogue('Vasco Capa-Cinza','«Hoje eu olhei para o portão.» As moedas somem no livro. «Amanhã eu olho para cá de novo.»');}],
    ['«É minha.»',()=>{F.recusou=1;if(V8.lembra){V8.lembra('vascocapa','usou a farda da guarda',-3);V8.lembra('eufemia','usou a farda da guarda',-1.5);}player.trust=Math.max(0,(player.trust||0)-1);showDialogue('Vasco Capa-Cinza','Ele repete o seu nome em voz alta, escrevendo. «Em Aurelia isso é dívida. Dívida aqui não prescreve.»');}]],{social:1});};
  /* o ferreiro não vende farda: a loriga sai de quem não pergunta, o hábito vem da névoa */
  {const L=V8.LOJAS;if(L){if(L.receptador)L.receptador[3].push(['a:bandas',1]);if(L.nevoa)L.nevoa[3].push(['a:vigilia',1]);}}
  const TB={torre:3,grande:1,redondo:1,pequeno:1,barril:1,porta:1,broquel:0};
  {const o=C.ruido;C.ruido=()=>Math.max(o(),player.shieldType&&TB[player.shieldType]||0);}
  const _us=updateSurvival;updateSurvival=function(dt){_us(dt);if(!started||player.dead)return;
    /* o pavês: andar com ele custa fôlego, correr custa mais */
    if(player.shieldType==='torre'&&P.shield.visible&&!(V8.montaria&&V8.montaria.montado)){const v=Math.hypot(player.vel.x,player.vel.z);if(v>1.2)player.st=Math.max(0,player.st-dt*(v>5?5:1.4));}
    if((t-=dt)>0)return;t=1;if(player.zone!=='vila'||player.armor!=='bandas'||F.dia===gameDay||dlgOpen||marketOpen||V8.fazendo())return;
    const c=capitao();if(!c||!c.g||!c.g.visible||c.hostile)return;const d=Math.hypot(c.pos.x-player.pos.x,c.pos.z-player.pos.z);if(d<(F.coberta()?1.8:5.5))F.pergunta();};
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),farda:{dia:F.dia,recusou:F.recusou}});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{_ax(v);const f=v&&v.farda||{};F.dia=Number.isFinite(+f.dia)?+f.dia:-1;F.recusou=f.recusou?1:0;};
}
