/* ---------- V8.89zzy7 — A CASA DO NOME RISCADO (docs/MASMORRAS.md, lugar 14) ----------
   Uma prisão na falésia, feita para guardar sem julgar. Fechou, e o capitão não foi avisado. */
{
  const MM=V8.masmorra,PI=Math.PI;if(MM&&MM.zona&&!/[?&]riscado=0/.test(location.search)){const F=-60,CZ=99;
  MM.zona({id:'riscado',nome:'A Casa do Nome Riscado',sub:'Entrava-se pela porta. Saía-se pela calha.',cx:-8000,cz:-5000,
    chega:{x:0,z:.6,y:0,sx:0,sz:-1.4,l:'Sair para a falésia'},nev:0x0b0d0f,ceuD:0xa4b4bc,bafo:'Lá dentro, longe, alguma coisa de ferro bate no compasso do vento.',
    porta:{at:[0,-.6],r:3.2,sai:[0,7],fogo:[[-4.6,3.65,1.76],[4.6,3.65,1.76]],barra:[[-16,-3.2,-7,1.6],[3.2,16,-7,1.6],[-3.4,3.4,-7,-3.0],[-15.8,-8.2,-3,4.2],[8.2,15.8,-3,4.2]],musgo:.8,longeAt:[2,20],tons:{pedra:[.80,.78,.72],lisa:[.72,.70,.64]}},
    ar:{patio:[.85,.009],poco:[.95,.0062]},dist:{patio:4.6,poco:5},dia:(s)=>s==='poco'?.7:0,terra:()=>({name:'laje gasta',noise:1.35}),
    inim:{hp:150,dmg:17,name:'Carcereiro que Ficou',armor:0x35332f,cloth:0x2a2722},
    posto:[[-3,34],[47.8,95.6],[-7.2,143.9],[-41.4,86.7],[37.2,85.3],[-6.4,135.3],[-28.5,80.5],[30.5,94.7],[-19.4,118.3],[17,92],[-13,92]],
    som:s=>({gotaMina:[.18],ventoCasa:[s==='poco'?.34:.14],corrente:[s==='poco'?.10:0]}),
    tp:{poco:[0,45,0],volta1:[5,58,PI/2],volta2:[5,66.6,PI/2],fundo:[2,79,0]},
    chefe:{nome:'O Capitão que Ficou',at:[-3,90],r:3,rotulo:'Falar com o homem das chaves',nasce:[-6,88],corpo:{hp:960,dmg:30,speed:2.1,scale:1.28,armor:0x45413a,cloth:0x1f2430},larga:'Lá embaixo, ele começa a chamada outra vez.',sino:48,
      fala:'Ele faz a chamada para ninguém. Espera a resposta, faz que sim e passa ao próximo. Chega ao fim da lista e olha para você. «Este não respondeu ontem também.» Ele abre uma cela vazia, com a chave certa, na primeira tentativa.',
      metade(T,gente){const a=gente(12,86,{name:'Condenado',hp:130,armor:0x2a2622,cloth:0x3a342a}),b=gente(-14,104,{name:'Condenado',hp:130,armor:0x2a2622,cloth:0x3a342a}),c=gente(8,112,{name:'Condenado',hp:130,armor:0x2a2622,cloth:0x3a342a});for(const q of[a,b,c]){q.state='chase';q.alert=3;}T.mais.push(a,b,c);T.O.fogo=.6;showDialogue('O Capitão que Ficou','Ele gira a chave-mestra no ar e três grades sobem ao mesmo tempo. Quem sai não parece saber o que é estar do lado de fora. «Recaptura», diz o capitão, satisfeito. «Agora sim, temos serviço.»');},
      fim(T){T.v.chave=1;},ultima:'Ele confere as chaves uma por uma antes de soltar a argola. «Quando vierem render a guarda», diz, «avise que está tudo fechado.» Passaram-se vinte e dois anos. Está mesmo tudo fechado.'},
    monta(T,{E,L}){
      E(4.6,29.4,2.2,'Ler o livro de entrada',()=>{if(!T.v.livro){T.v.livro=1;saveGame();showDialogue('O livro dos nomes','Cada linha tem nome, dia e um espaço para o motivo. O espaço do motivo está vazio em todas. Os nomes foram riscados com régua, com capricho, no mesmo dia da entrada. Você leva o livro. Por baixo do risco ainda dá para ler.');}else showDialogue('A mesa','A marca do livro no pó, e a pena ainda no tinteiro seco.');});
      E(-10,26,2.4,'Olhar as roupas',L('O que tiraram de quem entrou','Casacos dobrados em pilha, um avental de padeiro, um par de botas de criança. Ninguém separou por dono. Não esperavam devolver.'));
      E(0,50,3.2,'Olhar o poço',L('O poço','Três voltas, cento e tantas portas. No meio, a torre com o fogo aceso: de lá se vê cada cela, e de cada cela se vê a torre. Ninguém sobe nela há muito tempo. Não faz diferença. Ninguém sabe disso lá dentro.'));
      E(15,106,2.6,'Olhar a roda',L('A roda','Os raios foram trocados muitas vezes. A cadeira de quem perguntava está de costas para ela. A pergunta vinha escrita, e a resposta também.'));
      E(-13,107,2.6,'Olhar o potro',L('O potro','Alguém afiou a madeira com a unha, do lado de dentro, onde não se via de pé: «não fui eu». Embaixo, outra letra: «eu também não».'));
      E(-2,117.6,2.4,'Olhar a donzela',L('A donzela de ferro','Aberta, limpa e com as dobradiças engraxadas. O inventário na porta diz: «ornamento. Nunca usada. Basta mostrar».'));
      E(23.4,CZ,2.6,'Descer pela calha dos mortos',()=>{flashPrompt('A pedra é lisa de tanto uso. No fim dela há barulho de mar.');T.aberta=T.aberta||1;const w=MM.lugares.riscado.mundo(20,62);teleport('vila',w.x,w.z,0);},()=>!!T.fim);
      E(23.4,CZ,2.6,'Olhar a calha',L('A calha dos mortos','Uma boca de pedra com tampa de ferro. Quem morria aqui saía por aqui, direto para o mar, sem passar pelo livro. A tampa tem fechadura.'),()=>!T.fim);
      E(8,80.5,2.6,'Abrir a grade do pátio',()=>{T.sai(0,7);},()=>!!T.fim);},
  });
}}
