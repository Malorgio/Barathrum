/* ---------- V8.89zzy9 — O SUMIDOURO (docs/MASMORRAS.md, lugar 3) ----------
   Onde o Rio do Maciço entra na pedra. Um moleiro escondeu aqui um moinho do imposto; depois dele, doze devedores fugidos.
   Não há luta, a menos que alguém tenha seguido você. Sem gente à vista enquanto a ordem de 89zzy valer: eles ouviram seus passos e se esconderam. */
{
  const MM=V8.masmorra,PI=Math.PI,I=V8.ilha,RI=I&&I.RI&&I.RI[1];if(MM&&MM.zona&&RI&&MM.lugares&&MM.lugares.sumidouro&&!/[?&]sumidouro=0/.test(location.search)){const LU=MM.lugares.sumidouro;
  /* a boca antiga, de elipse e pedra solta, dá lugar ao arco */{const G=scene.getObjectByName('v8rios');if(G)for(const o of G.children){const e=o.isInstancedMesh?o.boundingSphere&&o.boundingSphere.center:o.position;if(e&&(o.isInstancedMesh||o.geometry.type==='ShapeGeometry')&&Math.hypot(e.x-LU.X,e.z-LU.Z)<14)o.visible=false;}}
  MM.zona({id:'sumidouro',nome:'O Sumidouro',sub:'O rio entra aqui e não diz para onde vai.',cx:-7000,cz:-7000,
    chega:{x:5.4,z:3,y:0,h:.7,sx:5.3,sz:-.5,l:'Sair para o rio'},nev:0x0b1210,ceuD:0xb6ccbe,chao:0x5c6a4a,bafo:'O barulho da água cobre até o dos seus passos.',
    porta:{at:[6.6,-3],r:3.2,sai:[6.9,6],musgo:1.15,tons:{rocha:[1.25,1.22,1.1],lisa:[.7,.7,.62]},longeAt:[6,34],longe:420,barra:[[-30,-10.5,-9,2.5],[10.2,30,-9,2.5],[-10,10.4,-9,-6.4],[-18.6,-12.2,7,13],[12.2,18.8,9,16]]},
    ar:{tunel:[.9,.010],gruta:[1.05,.0068],calha:[.7,.012]},dist:{tunel:4.2,calha:3.4,gruta:5.6},dia:(s,x,z)=>s==='gruta'?.7:s==='tunel'?1.0*V8.ss(16,0,z):0,
    terra:(s,x,z,T)=>T.piso(x,z)<-.05?{name:'água rasa',speed:.66,stam:1.3,noise:.8,wet:1,vadeia:true,cold:1}:{name:'pedra molhada',noise:.55,cold:.5},
    inim:{hp:170,dmg:18,name:'Homem do Cobrador',armor:0x3a3d44,cloth:0x2a2430},posto:[],
    som:s=>({fonte:[s==='gruta'?.62:s==='tunel'?.34:.20,.55],gotaMina:[.16],rodaLonge:[s==='gruta'?.14:0]}),
    tp:{acampamento:[32,54,.8],arco:[30,112,-PI/2],moinho:[-40,110,-2.2],oco:[-3,147,0],calha:[-72,120.5,-1]},
    pronta(T,O){O.giro=0;O.mexe=(t,dt)=>{O.giro-=dt*.42;O.gira.roda[0].rotation.z=O.giro;};},
    chefe:{nome:'O Cobrador do Fórum',at:[0,152],r:2.8,rotulo:'Riscar um nome do livro',nasce:[-18,142],corpo:{hp:640,dmg:24,speed:2.5,scale:1.1,armor:0x54565e,cloth:0x3a2430},larga:'Ele não corre atrás. Anota alguma coisa e senta para esperar.',sino:80,
      fala:'Você risca. A pena faz um barulho alto demais. «Obrigado por mostrar o caminho», diz alguém atrás de você, sem subir a voz por cima da água. «Doze nomes. Treze, agora.»',
      metade(T,gente){const a=gente(-24,140);a.state='chase';a.alert=3;T.mais.push(a);showDialogue('O Cobrador do Fórum','Ele assobia. Da trilha do moinho desce outro, com a corda já na mão. «Dívida não prescreve», diz. «Gente, sim.»');},
      fim(T){T.v.nome=1;},ultima:'O livro dele cai aberto na água, e a tinta vai embora com o rio, para onde o rio vai. Lá embaixo, no acampamento, alguém põe mais lenha no fogo. Você não vê quem.'},
    monta(T,{E,L}){
      E(36,58,3,'Sentar perto do fogo',()=>{player.hp=Math.min(player.maxHp||100,player.hp+40);showDialogue('O fogo','Nove tigelas, e a sopa ainda quente. Ninguém aparece. Do escuro, atrás das barracas, vem a respiração de quem está tentando não respirar. Você come a décima tigela, a que alguém deixou cheia na sua frente enquanto você olhava para o lado.');});
      E(30.6,51.4,2.2,'Olhar o varal',L('O varal','Cinco panos, e dois são de criança. Foram pendurados do lado de dentro da gruta, onde demora três dias para secar, para ninguém ver de fora.'));
      E(-45.4,104,2.4,'Olhar o moinho',L('O moinho escondido','Duas mós, uma calha e nenhuma tábua de imposto. O moleiro trabalhava de noite, com a água cobrindo o barulho. Numa cheia o rio veio buscar a parte dele, e levou a roda junto com quem estava consertando. Esta é outra. Os de agora refizeram.'));
      E(-38.5,101.2,2.4,'Deixar sessenta Lume no saco',()=>{if(player.coins<60){flashPrompt('Você não tem sessenta Lume.');return;}player.coins-=60;T.v.troca=(T.v.troca||0)+1;saveGame();showDialogue('A troca','Você deixa o dinheiro em cima do saco aberto. Quando volta a olhar, no lugar dele há pão escuro, ainda morno, embrulhado em pano limpo. Ninguém passou por você.');player.hp=player.maxHp||player.hp;});
      E(7.4,30,2.2,'Olhar a risca na parede',L('A risca de espuma','Uma linha branca, mais alta que a sua cabeça. É até ali que a água vem quando chove na serra. Alguém pintou por cima dela doze riscos, e um mais baixo, na altura de uma criança.'));
      E(-83.4,138,2.4,'Sair pela calha do moinho',()=>{T.aberta=T.aberta||1;T.sai(13,9);});},
  });
}}
