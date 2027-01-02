/* ---------- V8.89zzy5 — A MINA DO DEGELO (docs/MASMORRAS.md, lugar 4) ----------
   Prata da primeira moeda. A guilda furou o lago de gelo para baixar a água, e agora um contador toca a mina com gente presa por dívida.
   Sem gente à vista enquanto a ordem de 89zzy valer: os presos já saíram pelo buraco que cavaram, e o livro ainda os cobra. */
{
  const MM=V8.masmorra,PI=Math.PI;if(MM&&MM.zona&&!/[?&]degelo=0/.test(location.search)){
  const CO={armor:0x3a342c,cloth:0x2b2a30};
  MM.zona({id:'degelo',nome:'A Mina do Degelo',sub:'A água que escorre daqui já foi lago.',cx:-8000,cz:-7000,
    chega:{x:0,z:3,y:0,sx:0,sz:.6,l:'Sair para a serra'},nev:0x0a141c,ceuD:0x9fd0e8,chao:0x6a5a4a,exp:1.4,bafo:'De dentro vem um frio que não é do vento.',
    porta:{at:[0,-1.5],r:3.4,sai:[0,7],fogo:[[-2.3,3.4,3],[2.3,3.4,3]],barra:[[-32,-3.3,-9,2.6],[3.3,32,-9,2.6],[-3.4,3.4,-9,-3.6],[3.9,5.6,8.2,10.8]],musgo:.35,neve:.7,tons:{madeira:[1.05,.92,.80],rocha:[1.7,1.72,1.75]},longeAt:[1,24]},
    ar:{galeria:[.9,.012],gruta:[.7,.0058],presos:[.8,.010],lago:[.85,.0066],esgoto:[.6,.014]},dist:{galeria:3.6,esgoto:3.4,presos:4.4,gruta:5.4,lago:5.4},
    dia:(s,x,z)=>s==='galeria'?1.1*V8.ss(14,0,z):s==='gruta'?.5:s==='lago'?.7:0,
    terra:s=>s==='lago'?{name:'gelo',speed:.96,noise:1.1,cold:1.1}:s==='gruta'?{name:'rocha gelada',cold:.9}:{cold:.7},
    inim:{hp:140,dmg:16,name:'Guarda da guilda',...CO},posto:[[0,33,{yaw:PI}],[-62,103],[52,99],[66,133],[3,166],[-6,146],[-5,226],[18,262],[74,248]],
    som:(s)=>({gotaMina:[s==='lago'?.34:s==='esgoto'?.40:.22],ventoCasa:[s==='gruta'?.20:.08],rodaLonge:[s==='gruta'?.16:.03,.7]}),
    tp:{mirante:[0,60,0],ponte:[0,84,0],ilha:[0,140,0],lago:[0,214,0],presos:[-98,124,-PI/2],veio:[67,133,PI/2],esgoto:[62,252,PI/2]},
    pronta(T,O){O.giro=0;O.mexe=(t,dt)=>{O.giro+=dt*(T.aberta?.12:.34);O.gira.roda[0].rotation.z=O.giro;};},
    chefe:{nome:'O Capataz da Roda',at:[11,155],r:3,rotulo:'Falar com quem está à mesa',nasce:[6,148],corpo:{hp:900,dmg:28,speed:2.2,scale:1.24,armor:0x4a3a2a,cloth:0x241f1c},area:['gruta'],larga:'Atrás de você, a roda volta ao ritmo. Ele não deixa a mesa sozinha.',sino:70,
      fala:'O homem do livro não levanta os olhos. «Nome e valor.» Do outro lado do poço alguém larga uma corrente no chão. «Esse não está no livro», diz o capataz. O contador molha a pena. «Ainda.»',
      metade(T,gente){T.O.fogo=.42;const a=gente(-6,160,{hp:210,dmg:18,speed:2.5,name:'O Contador',armor:0x2a2c34,cloth:0x3a2f24}),b=gente(8,140);for(const q of[a,b]){q.state='chase';q.alert=3;}T.mais.push(a,b);showDialogue('O Capataz da Roda','Ele solta a trava. A roda dispara, a corrente do balde chicoteia o estrado e o vento do poço deita as chamas. O contador fecha o livro, põe debaixo do braço e vem também.');},
      ultima:'Ele cai sentado na beira do poço, com a mão ainda na corrente. «Trinta e um», diz. «No livro são trinta e um.» Olha para a passagem do oeste. «Faz nove dias que ninguém me responde de lá. Ele continua somando.»'},
    monta(T,{E,L}){
      E(0,46,2.2,'Olhar a lamparina',L('A lamparina baixa','A última da galeria foi pendurada rente ao chão. Quem pôs ali queria ver primeiro quando o ar acabasse. A chama está azul na ponta.'));
      E(0,66.5,2.4,'Ler a tábua da ponte',L('A tábua','«Um de cada vez. Quem deve passa primeiro.» A primeira frase foi entalhada com cuidado. A segunda foi riscada depois, com prego.'));
      E(76,129.5,3.2,'Olhar o veio',()=>{if(!T.v.prata){T.v.prata=1;player.coins+=60;saveGame();showDialogue('O veio de prata','Fios finos como cabelo, e um deles já solto da pedra. Vale sessenta Lume em qualquer balança honesta. Você pesa na mão: parece mais.');}else showDialogue('O veio de prata','O buraco de onde o fio saiu. Atrás dele a prata continua, e entra na montanha mais do que um homem alcança.');});
      E(14,232,3,'Olhar o furo no gelo',L('O furo','Um palmo de serra, dois braços de fundo. Baixaram a água para chegar no veio de baixo. Na parede do furo, presa no gelo, há uma mão de luva. A luva é de criança e está muito abaixo do corte mais velho.'));
      E(-1,277,4,'Olhar a cascata parada',()=>{if(!T.v.cunho){T.v.cunho=1;saveGame();}showDialogue('O cunho','Atrás da primeira cortina de gelo há um bloco de ferro com a cara de um rei sem coroa. É o cunho da primeira moeda. No lugar do nome, lixaram. O gelo aqui nunca derreteu: quem lixou, lixou antes do inverno começar.');});
      E(-103,132.6,2.2,'Ler a lista',L('A lista da parede','Trinta e um riscos em grupos de cinco, e embaixo de cada grupo uma conta. O que se come soma. O que se cava desconta. Nenhuma das contas diminui.'));
      for(const[x,z]of[[-112,115],[-118.6,117.5],[-112,134.8],[-118.6,132.2]])E(x,z,1.9,'Olhar a gaiola',()=>showDialogue('A gaiola',T.v.solta?'Aberta. A palha ainda tem a forma de quem dormia nela.':'Palha, uma tigela lambida e ninguém. O cadeado está fechado. No fundo, atrás da tábua, a pedra foi cavada com colher até dar passagem a um corpo magro. Eles já foram. O livro continua cobrando.'));
      E(-8.5,154,3,'Parar a roda',()=>{T.aberta=gameDay||1;camShake=Math.max(camShake,.5);showDialogue('A trava da roda','A roda range, perde a pressa e para de puxar. Lá no fundo a água volta a subir para o lugar dela. No lago, pela primeira vez em meses, o gelo estala do jeito certo.');V8.espalha&&V8.espalha('A Mina do Degelo parou.','Dizem que a nascente do rio voltou a correr inteira.');saveGame();},()=>!!T.fim&&!T.aberta);
      E(11,160.4,2.4,'Ler o livro',()=>{T.v.solta=1;T.v.livro=1;saveGame();showDialogue('O livro das dívidas','Trinta e um nomes. Na última coluna, onde deveria estar a data da soltura, ele escreveu a mesma palavra em todos: «depois». Você arranca as folhas. O fogo do caldeirão faz o resto.');},()=>!!T.fim);
      E(3.4,152.2,2.2,'Subir no balde',()=>{flashPrompt('O contrapeso desce e você sobe.');T.sai(0,7);},()=>!!T.fim);
      E(108,245.8,2.4,'Sair pela boca do esgoto',()=>T.sai(13,10));},
  });
}}
