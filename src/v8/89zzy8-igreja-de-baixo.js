/* ---------- V8.89zzy8 — A IGREJA DE BAIXO (docs/MASMORRAS.md, lugar 8) ----------
   O vale alagou em três horas. Do lado de fora sobrou o telhado. No altar, uma coisa do além: um dos dois únicos lugares onde isso vale. */
{
  const MM=V8.masmorra,PI=Math.PI;if(MM&&MM.zona&&!/[?&]igreja=0/.test(location.search)){const Z='igreja-de-baixo';
  MM.zona({id:Z,nome:'A Igreja de Baixo',sub:'A aldeia inteira cabia nela. Coube.',cx:-7000,cz:-8000,
    chega:{x:5.2,z:25.6,y:-.4,h:-.34,sx:3.4,sz:25,l:'Subir pela corda'},nev:0x0a100c,ceuD:0xb0c0ac,chao:0x6a6a48,bafo:'Você desce pela corda. A água está morna, e não devia.',
    porta:{at:[.8,1.2],r:3,sai:[.8,5.5],musgo:1,tons:{telha:[.62,.52,.46],pedra:[.74,.74,.68],lisa:[.66,.66,.60]},longeAt:[3,24],longe:420,barra:[[-25,25,-17.6,-.4],[-23,-15,-14,-5]]},
    ar:{torre:[.75,.010],nave:[1.0,.0064],coro:[.95,.0078]},dist:{torre:4.2,nave:5.4,coro:5},dia:s=>s==='nave'?.55:s==='coro'?.4:0,
    terra:s=>s==='coro'?{noise:1.3}:{name:'água rasa',speed:.74,stam:1.25,noise:1.6,wet:1,vadeia:true,cold:.6},
    inim:{hp:120,dmg:14,speed:1.9,name:'Doente de febre',armor:0x4a4a38,cloth:0x3c4230},posto:[[3.5,44],[-3,54],[-16,42],[17,70],[2,80],[-30,97],[31,100],[3,-8],[-3,106]],
    som:s=>({gotaMina:[.34],fonte:[s==='nave'?.20:.10,.7],ventoCasa:[s==='torre'?.14:.05]}),
    tp:{nave:[0,14,0],cruzeiro:[0,90,0],coro:[0,114,0],torre:[2,-5,PI],braco:[-26,97,-PI/2]},
    chefe:{nome:'A Coisa do Altar',at:[0,130],r:3.2,rotulo:'Tocar o altar',nasce:[0,122],corpo:{kind:'tentacularMaior',hp:940,dmg:28,speed:2.3,scale:1.15,armor:undefined,cloth:undefined},larga:'A água atrás de você se fecha sem barulho.',sino:41,
      fala:'A pedra está quente. As velas se inclinam todas para o mesmo lado, e é para o seu. Debaixo da água alguma coisa grande se ajeita, com cuidado, como quem não quer acordar os outros.',
      metade(T,gente){const a=gente(-6,104),b=gente(6,104);for(const q of[a,b]){q.state='chase';q.alert=3;}T.mais.push(a,b);T.O.fogo=.25;showDialogue('A Coisa do Altar','Ela não grita. Quem grita são os doentes, do fundo da nave, todos no mesmo tom. Depois param, e andam.');},
      fim(T){T.v.prata=1;player.coins+=120;},ultima:'Ela afunda no lugar onde o chão do coro não tem fundo. A febre da água baixa na mesma hora. Em cima do altar ficou a prata da igreja, que ninguém tinha vindo buscar. Cento e vinte Lume, mais ou menos. Você conta duas vezes, para ouvir outra coisa.'},
    monta(T,{E,L}){const baixou=()=>!!(MM.casa&&MM.casa.aberta);
      E(-8.2,74.6,3.4,'Ler o livro do púlpito',()=>{T.v.livro=1;saveGame();showDialogue('O livro da paróquia','O último registro é de um batizado. A tinta escorreu para cima, não para baixo: o livro estava de cabeça para baixo, ou a água veio por cima. Na margem, a lápis: «a água parou de subir quando o sino parou».');});
      E(31,90.4,2.6,'Ler o papel na parede',()=>{T.v.receita=1;saveGame();showDialogue('A receita','Casca de salgueiro, sal, mel que não cristalizou. Ferver e não beber na lua cheia. Embaixo, outra letra: «segura a febre. Não tira». E mais embaixo: «não deixe ele saber que você melhorou».');});
      E(-38,94,2.6,'Olhar o túmulo',L('O túmulo do braço norte','Um bispo de pedra com os pés gastos de beijo. A água chega até o cotovelo dele. Nas mãos postas alguém amarrou uma tábua com corda, para o caso de ele querer boiar.'));
      E(2.6,-9,3,'Olhar as cordas do sino',L('As cordas','Três cordas, e a do meio tem um nó na altura do peito. Quem tocou se amarrou nela. Tocou até a água chegar na boca, e a aldeia que ouviu subiu no telhado.'));
      E(-1,-8.4,2.4,'Subir pela corda do sino',()=>T.sai(.8,5.5),()=>!!T.fim);
      E(0,-15.8,3,'Olhar a porta grande',()=>showDialogue('A porta grande',baixou()?'A água do outro lado baixou. A madeira range, procurando a posição antiga.':'As tábuas estão abauladas para dentro. Do outro lado o vale inteiro se apoia nela. Enquanto as comportas estiverem fechadas, ela não abre.'));
      E(0,-14,2.4,'Sair pela porta grande',()=>{T.aberta=1;T.sai(-8,7);},baixou);},
  });
}}
