/* ---------- V8.89zzy6 — A CATACUMBA DOS AÛRE (docs/MASMORRAS.md, lugar 6) ----------
   Debaixo do mausoléu que já está na vinha de Aurelia. O ramo deserdado alarga as covas para enterrar a casa inteira. */
{
  const MM=V8.masmorra,PI=Math.PI,AR=V8.arredA,AU=V8.aurelia;if(MM&&MM.zona&&AR&&AU&&!/[?&]aures=0/.test(location.search)){
  /* a porta é a do mausoléu: +z sai dela */
  {const[x,z]=AU.mundo(AR.MAUS.u-.2,AR.MAUS.v-1.45),[x1,z1]=AU.mundo(AR.MAUS.u-.2,AR.MAUS.v-2.45),yaw=Math.atan2(x1-x,z1-z),s=Math.sin(yaw),c=Math.cos(yaw),mundo=(a,b)=>({x:x+a*c+b*s,z:z-a*s+b*c});
    (MM.lugares=MM.lugares||{}).aures={X:x,Z:z,yaw,get A(){const q=mundo(0,3);return groundH(q.x,q.z)+.45;},mundo,local:(a,b)=>({x:(a-x)*c-(b-z)*s,z:(a-x)*s+(b-z)*c})};}
  MM.zona({id:'aures',nome:'A Catacumba dos Aûre',sub:'Uma casa guarda os mortos. Esta guarda os recibos.',cx:-8000,cz:-6000,
    chega:{x:0,z:2,y:0,sx:0,sz:-.4,l:'Subir para a vinha'},nev:0x0c0f12,ceuD:0xa9bccb,bafo:'O ar de dentro cheira a cera e a pedra molhada.',
    porta:{at:[0,.9],r:2.2,sai:[0,4.6],musgo:.4,tons:{marmore:[1.1,1.05,.95]},longeAt:[2,18],longe:260,fundo:0},
    ar:{descida:[.8,.011],nave:[.8,.0052],altar:[1.0,.0058],bustos:[.85,.0056],ossario:[.8,.0066],aqueduto:[.6,.014]},dist:{descida:3.6,aqueduto:3.4,nave:5.6,altar:5.4},
    dia:(s,x,z)=>s==='descida'?.8*V8.ss(14,0,z):s==='altar'?.5:0,terra:s=>s==='aqueduto'?{wet:1,noise:1.5}:{noise:1.45},
    inim:{hp:150,dmg:17,name:'Coveiro do ramo deserdado',armor:0x3c3830,cloth:0x2e2228},posto:[[6.6,70],[-8,99],[14,122],[-7,143],[8,172],[-38,121],[-62,133],[12,203],[66,201.5]],
    som:s=>({gotaMina:[s==='aqueduto'?.42:.24],fonte:[s==='aqueduto'?.16:s==='nave'?.06:0,.7],fogueira:[s==='nave'||s==='altar'?.10:.04,.8]}),
    tp:{nave:[0,56,0],altar:[0,186,0],bustos:[29,121,PI/2],ossario:[-29,121,-PI/2],aqueduto:[28,201.4,PI/2]},
    chefe:{nome:'O Herdeiro sem Nicho',at:[65,121],r:3,rotulo:'Falar com quem esculpe',nasce:[60,118],corpo:{hp:920,dmg:27,speed:2.45,scale:1.18,armor:0x5a5348,cloth:0x3a1f26},area:['bustos','nave'],larga:'Ele não sai da sala. Alguém precisa tomar conta do lugar vago.',sino:55,
      fala:'Ele não para de bater no mármore. «Vinte e oito, e um vago. Sabe por que um vago?» Sopra o pó do rosto que está fazendo. É o dele. «Porque me riscaram vivo. Então vou enterrar todos, e a conta fecha.»',
      metade(T,gente){T.O.fogo=.16;const a=gente(40,106),b=gente(40,136);for(const q of[a,b]){q.state='chase';q.alert=3;}T.mais.push(a,b);showDialogue('O Herdeiro sem Nicho','Ele corta a corda do caldeirão. O fogo cai, se espalha e morre no chão. No escuro, os bustos parecem virar o rosto. «Agora você também não tem nome», diz, de algum lugar perto.');},
      fim(T){T.v.anel=1;},ultima:'Ele escorrega até o pedestal vago e fica sentado nele, do tamanho certo. Na mão, um anel de selo com a casa raspada. Por dentro, letra miúda: «a Aûre o que é de Aûre, e a conta a quem ficar».'},
    monta(T,{E,L}){
      const M=(k,v)=>{T.v[k]=v;saveGame();};
      E(0,53.2,3,'Ler a verga',L('A verga','Oito nomes em letra de ferro. O último foi arrancado, e sobraram os furos dos pregos. Os furos ainda dizem o nome, para quem passar o dedo.'));
      E(-6.4,160,2.6,'Olhar a cabeça caída',L('A cabeça','Mármore bom, rosto de ninguém que se lembre. Caiu há pouco: a quebra ainda é branca. No pescoço, marca de cunha e três pancadas. A terceira foi com raiva.'));
      for(const[s,z,t]of[[1,76,'«Guardou a prata.» Ele segura a espada pela lâmina, e a pedra da mão está mais gasta que o resto.'],[-1,76,'«Alimentou a cidade no ano sem trigo.» Embaixo, riscado a faca: «e cobrou».'],[1,104,'«Assinou o que foi preciso.» O contrato está aberto na mão dele. As linhas são só riscos. Quem esculpiu não sabia ler, ou sabia demais.'],[-1,138,'«Fez do devedor um parente.» A placa foi polida esta semana.']])E(s*8.6,z,2.6,'Ler a placa',L('A placa da estátua',t));
      E(0,207.6,3,'Olhar o altar',()=>{if(!T.v.contrato){M('contrato',1);showDialogue('O contrato original','Entre as velas há uma caixa de chumbo, e dentro uma folha só. Aldermere inteira, comprada por uma dívida de sete sacas. A testemunha assinou com um cunho de anel, e é o mesmo cunho que já fechou uma comporta.');}else showDialogue('O altar','A caixa de chumbo, vazia. A cera continua subindo nas velas. Alguém vem trocar.');});
      E(-49,121,4,'Olhar as covas',L('As covas','Dezesseis, na medida. Cada lápide já tem o ano, e o ano é este. Os nomes são de gente que você viu comprando pão em Aurelia.'));
      E(-28.5,104,3,'Olhar a parede de crânios',L('A parede','Os antigos foram tirados dos nichos para dar lugar. Estão arrumados por tamanho. Um deles tem uma moeda presa nos dentes, virada com a cara para dentro.'));
      E(66.5,123.2,2.4,'Olhar o bloco',L('O rosto começado','Testa, nariz e a linha da boca. Falta o resto. Ele se fez mais velho do que é, como quem conta com o tempo que não vai ter.'));
      E(107.4,201.3,2.4,'Sair pela galeria do aqueduto',()=>{const[x,z]=AU.mundo(-216,-103);T.aberta=T.aberta||1;teleport('vila',x,z,LUyaw());});
      const LUyaw=()=>MM.lugares.aures.yaw;},
  });
}}
