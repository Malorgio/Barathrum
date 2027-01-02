/* ---------- CONSUMÍVEIS (docs/ITENS-CONSUMIVEIS.md) ----------
   Comer, beber, tratar, acender e consertar, com preço no corpo. Ferida fecha devagar, nunca na hora.
   Valor em cobres de hoje: prata da ficha vezes 4. O retrato e o chão usam o desenho da prancha (41c). */
consumiveis:{
  const IT=V8.ITENS,LO=V8.LOJAS,CO=V8.coisas,R=Math.random,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),hoje=()=>V8.agoraR()/* esperas no ritmo do dia antigo (05b) */,fe=t=>flashPrompt(t);
  if(!IT||!CO){console.warn('consumíveis sem mochila ou sem desenho');break consumiveis;}
  const Z=()=>({cura:0,calor:0,beb:0,coragem:0,limpo:0,cata:0,opio:0,opN:0,opD:0,liso:0,oleo:0,graxa:0,fedor:0,racao:[],uso:{},luz:null,luzOn:false});
  let C=V8.consumo=Z();
  const fome=n=>{player.hunger=cl(player.hunger+n,0,100);},sede=n=>{player.thirst=cl(player.thirst+n,0,100);},frio=n=>{player.cold=cl(player.cold-n,0,100);},dor=n=>{player.pain=cl(player.pain+n,0,100);},sono=n=>{player.fatigue=cl(player.fatigue+n,0,100);};
  const sara=id=>{const t=player.diseases.some(d=>d.id===id);player.diseases=player.diseases.filter(d=>d.id!==id);return t;};
  const bebe=n=>{C.beb=cl(C.beb+n,0,100);if(C.beb>70)setTimeout(()=>fe('O chão inclina. Mais uma e você dorme onde cair.'),1800);};
  const perto=r=>enemies.some(e=>!e.dead&&!e.prey&&e.zone===player.zone&&Math.hypot(e.pos.x-player.pos.x,e.pos.z-player.pos.z)<r);
  const conta=k=>player.kit[k]||0;
  /* ---- conserto: até três quartos, nunca novo ---- */
  const MAD=/arco|besta|forcado|remo|bordao|clava|porrete|cajado|lanca|barril|funda/i,ferroP=id=>!!(LO&&LO.ferreiro&&LO.ferreiro[2]('p:'+id));
  const arma=(ok,passo,diz,nao)=>{const w=player.weapon,mx=weaponMaxDur(w),d=durability[w]??mx,t=mx*.75;if(!ok(w))return fe(nao),false;if(d>=t)return fe('Isso já está tão bom quanto a mão sabe deixar.'),false;durability[w]=Math.min(t,d+mx*passo);fe(diz);return true;};
  const roupa=(ok,passo,diz,nao)=>{let f=0,q=0;const a=player.armor;if(ok(a)){q=1;const mx=armorMaxDur(a),d=armorDur[a]??mx;if(d<mx*.75){armorDur[a]=Math.min(mx*.75,d+mx*passo);f=1;}}
    for(const s in V8.eq){const id=V8.eq[s];if(s==='reserva'||!id||!V8.posse.includes(id)||ferroP(id))continue;q=1;const g=V8.gasto[id]??60;if(g<45){V8.gasto[id]=Math.min(45,g+60*passo);f=1;}}
    if(!q)return fe(nao),false;if(!f)return fe('Nada aberto que peça linha.'),false;fe(diz);return true;};
  const leve=a=>(ARMORS[a]||{}).weight==='leve';
  const LUZ={con_velaSebo:[1500,8,.62,0],con_velaCera:[2400,10,.56,0],con_lamparina:[3600,17,.40,0],con_lanterna:[3600,24,.30,1]};/* segundos, força, quanto do escuro sobra, aguenta chuva */
  const acende=(id,nome)=>{const eq=id==='con_lamparina'||id==='con_lanterna';
    if(C.luz&&C.luz.k===id&&C.luz.s>0){C.luzOn=!C.luzOn;fe(C.luzOn?nome+' acesa.':id==='con_lanterna'?'A chapa gira e a noite volta.':nome+' apagada.');return false;}
    if(C.luz&&C.luz.s>0&&C.luzOn)fe('Você troca uma luz pela outra.');
    if(C.luz&&C.luz.k!==id&&C.luz.s>0)C.uso['resta_'+C.luz.k]=C.luz.s;/* a carga da outra espera */
    const resta=eq&&C.uso['resta_'+id]||0;
    if(eq&&C.uso[id]&&!resta){if((player.goods.gordura||0)<1){fe('Seca. Uma medida de gordura e ela volta.');return false;}player.goods.gordura--;}
    C.uso[id]=1;C.luz={k:id,s:resta||LUZ[id][0]};delete C.uso['resta_'+id];C.luzOn=true;fe(nome+' acesa.');return!eq;};
  /* [nome, kg, dias, valor, categoria, por espaço, verbo, segundos, efeito (false = não gasta), Faz, Cuidado, fala, usos] */
  /* martelo em prego: quem está por perto ouve */
  const bate=()=>{V8.som&&V8.som('tabua',player.pos.x,player.pos.z,{v:.7,rate:1.3,legenda:'marteladas'});for(const e of enemies)if(!e.dead&&e.zone===player.zone&&Math.hypot(e.pos.x-player.pos.x,e.pos.z-player.pos.z)<22)e.alert=Math.max(e.alert||0,.8);};
  const D={
   odre:['Água em odre',.4,0,16,'comida',2,'Beber',1.3,()=>{consume('water');return false;},'Leva mais quatro goles.','Vazio pesa pouco; cheio, pesa.','Pele de cabra virada, costura de pastor. O bico fecha com nó.'],
   caneca:['Caneca de estanho',.25,0,16,'ofício',1,'Olhar',.4,()=>{fe('Vazia. Serve na corrente e no fogo.');return false;},'Bebe-se mais depressa da corrente, e a água ferve na metade do tempo.','Bate no cinto.','Amassada no fundo. Alguém já bebeu tudo.'],
   paoBranco:['Pão branco',.4,3,12,'comida',4,'Comer',1.6,()=>{fome(46);fe('Farinha peneirada. Some na boca antes de encher.');},'Meia fome.','Passa em três dias.','Pão de Aurelia. Comer mostra quem paga.'],
   queijo:['Queijo curado',.5,40,20,'comida',3,'Comer',1.8,()=>{fome(46);sede(-10);fe('Duro, salgado, honesto. A sede vem depois.');},'Meia fome.','Dá sede.','Casca de cinza. A faca pede licença.'],
   queijoFresco:['Queijo fresco',.4,2,8,'comida',3,'Comer',1.4,()=>{fome(30);fe('Ainda com gosto de curral.');},'Um terço da fome.','Azeda em dois dias.','Soro na folha, dois dias e pronto.'],
   carneSeca:['Carne seca',.3,60,24,'comida',6,'Comer',1,()=>{fome(46);sede(-10);fe('Mastiga-se uma hora. O corpo aceita.');},'Meia fome, comida andando.','Dá sede.','Tira de rena, dura como o inverno.'],
   peixeSalg:['Peixe salgado',.4,45,12,'comida',4,'Comer',1.8,()=>{fome(46);sede(-22);fe('Sal até o osso. Agora, água.');},'Meia fome.','Dá muita sede.','Três, amarrados pelo rabo. O sal fica no dedo.'],
   linguica:['Linguiça defumada',.4,20,20,'comida',4,'Comer',1.6,()=>{fome(46);C.calor=Math.max(C.calor,90);C.fedor=hoje()+.06;fe('Gordura e fumaça. O cheiro fica em você.');},'Meia fome, e gordura contra o frio.','O cheiro chama bicho por um tempo.','Fumaça de forja, gosto de parafuso.'],
   toucinho:['Toucinho',.5,30,16,'comida',4,'Comer',1.8,()=>{fome(30);C.calor=Math.max(C.calor,150);if(R()<.5)contractDisease('pantano');else fe('Gordura crua. O frio recua, o estômago pensa.');},'Gordura contra o frio.','Cru, meio a meio de passar mal.','Gordura com um risco de carne, para dar esperança.'],
   ovos:['Ovos',.25,8,8,'comida',4,'Comer',1.2,()=>{fome(30);fe('Cru, de um gole. Um deles estava bom.');},'Um terço da fome.','Quebram fácil e passam em oito dias.','Quatro bons, um que você descobre depois.'],
   maca:['Maçã',.2,14,4,'comida',6,'Comer',.9,()=>{fome(22);sede(12);fe('Bicho de um lado, doce do outro.');},'Um quarto da fome, e um gole.','Passada, fermenta.','Bicho de um lado, doce do outro.'],
   pera:['Pera',.2,5,4,'comida',6,'Comer',.9,()=>{fome(22);sede(14);fe('Doce de escorrer no pulso.');},'Um quarto da fome, e um gole.','Machuca só de olhar.','De pomar murado, em Aurelia.'],
   nozes:['Nozes',.3,120,12,'comida',6,'Comer',1.8,()=>{fome(30);fe('Pesam pouco e seguram uma noite.');},'Um terço da fome.','Quebrar demora.','Pesam pouco, seguram uma noite.'],
   mel:['Mel em favo',.4,0,48,'comida',3,'Comer',1.2,()=>{fome(30);C.fedor=hoje()+.08;if(player.bleed>0||player.hp<player.maxHp)C.cura=Math.max(C.cura,8);fe('Doce demais para este lugar.');},'Um terço da fome. Ajuda a ferida a fechar.','O cheiro chama bicho por um tempo.','Escorre. Atrai abelha, criança e urso.'],
   ensopado:['Ensopado de taverna',.8,1,16,'comida',2,'Comer',3.4,()=>{fome(90);frio(35);C.calor=Math.max(C.calor,120);fe('O caldo é de ontem. A panela é de sempre.');},'Fome inteira, e calor.','Come-se devagar e não dura um dia.','O caldo é de ontem, a panela é de sempre.'],
   cervFraca:['Cerveja fraca',.6,10,4,'comida',3,'Beber',1.2,()=>{sede(20);fome(8);bebe(14);fe('Mais segura que o poço.');},'Um gole, e um pouco de fome.','Quatro, e a mão treme.','Mais segura que o poço, menos que o juízo.'],
   cervForte:['Cerveja forte',.6,30,8,'comida',3,'Beber',1.2,()=>{sede(10);frio(12);C.calor=Math.max(C.calor,60);bebe(28);fe('Amarga e quente por dentro.');},'Calor, e meio gole.','Duas, e a mira abre.','Bigorna queimada na tampa.'],
   vinho:['Vinho aguado',.6,15,8,'comida',3,'Beber',1.2,()=>{sede(20);bebe(12);fe('A jarra é honesta. O vinho, nem tanto.');},'Um gole.','Embriaga devagar.','A jarra é honesta, o vinho nem tanto.'],
   hidromel:['Hidromel',.8,0,24,'comida',2,'Beber',1.5,()=>{frio(15);C.calor=Math.max(C.calor,120);C.coragem=hoje()+1/24;bebe(24);fe('Doce, e o medo dá um passo atrás.');},'Calor e coragem por uma hora.','Depois vem o sono.','De Hrafnvik. Chifre de boi não para em pé: bebe-se tudo.'],
   aguard:['Aguardente',.7,0,20,'comida',2,'Beber',1,()=>{frio(30);sede(-12);dor(-12);bebe(40);fe('Lava a garganta e a memória.');},'Calor na hora.','Aumenta a sede e embriaga.','Lava ferida, garganta e memória.'],
   leite:['Leite',1,1,4,'comida',2,'Beber',1.3,()=>{sede(12);fome(22);fe('Morno às cinco, azedo às nove.');},'Meio gole, e um quarto da fome.','Azeda no mesmo dia.','Morno às cinco, azedo às nove.'],
   cha:['Chá de ervas',.5,1,8,'comida',2,'Beber',2.4,()=>{sede(16);frio(18);C.calor=Math.max(C.calor,90);sono(-12);fe('Quente na mão antes de servir por dentro.');},'Calor, e descansa um pouco.','Bebe-se devagar, no mesmo dia.','Quente na mão antes de servir por dentro.'],
   curMel:['Curativo com mel',.15,60,36,'cura',5,'Usar',2.6,()=>{player.bleed=0;C.cura=Math.max(C.cura,24);C.limpo=hoje()+1;C.fedor=hoje()+.08;fe('O pano gruda e o sangue para. Fecha devagar, e limpo.');},'Estanca. Por um dia, a ferida não infecciona.','O cheiro chama bicho por um tempo.','Fecha limpo. Mosca também acha.'],
   sutura:['Agulha e fio de sutura',.05,0,40,'cura',4,'Costurar',6,()=>{if(perto(24)){fe('Não com isso por perto. Precisa de lugar quieto.');return false;}if(player.hp>=player.maxHp*.8&&player.bleed<=0){fe('Nenhum corte fundo o bastante.');return false;}player.bleed=0;C.cura=Math.max(C.cura,48);dor(28);fe('Sete pontos. Você contou para não gritar.');},'Fecha corte fundo, devagar.','Dói. Pede lugar quieto e tempo.','Curva de osso, tripa de gato.'],
   unguento:['Unguento de banha',.2,90,28,'cura',3,'Passar',2,()=>{dor(-22);C.cura=Math.max(C.cura,10);C.calor=Math.max(C.calor,60);C.liso=60;fe('Verde de erva, amarelo de porco. A mão fica lisa.');},'Alivia a dor e a frieira.','A arma escorrega na mão por um minuto.','Verde de erva, amarelo de porco.'],
   cataplasma:['Cataplasma',.3,1,12,'cura',2,'Aplicar',4,()=>{C.cata=hoje()+.35;dor(-10);fe('Quente. Agora é esperar a noite puxar o ruim.');},'Leva a infecção em uma noite.','Não faz nada na hora. Vale só no mesmo dia.','Folha amassada quente, puxa o ruim para fora.'],
   vinagre:['Vinagre',.6,0,12,'cura',2,'Lavar',2,()=>{dor(14);C.limpo=hoje()+.5;C.fedor=hoje()+.03;fe(R()<.6&&sara('infeccao')?'Arde até o osso. O podre sai.':'Arde até o osso. Limpo, por enquanto.');},'Limpa a ferida. Às vezes leva a infecção.','Arde, e o cheiro denuncia.','Vinho que virou remédio de tanto esperar.'],
   limpeza:['Aguardente de limpeza',.5,0,32,'cura',2,'Lavar',2,()=>{dor(24);C.limpo=hoje()+1;fe(sara('infeccao')?'A vista branqueia. O podre morre ali mesmo.':'A vista branqueia. Mais limpo que isso, só osso.');},'Limpa a ferida e leva a infecção.','Dói muito.','A mesma da taverna, com outro preço.'],
   opio:['Ópio de papoula',.05,0,120,'cura',4,'Tomar',1.6,()=>{player.pain=0;C.opio=hoje()+.5;C.opN++;C.opD=hoje();fe(C.opN>=5?'A dor vai. Você já esperava por isso desde cedo.':'A dor vai embora. O resto também, um pouco.');},'Tira a dor por meio dia.','A vista pesa. Na quinta vez, o corpo pede.','Tira a dor e fica com o dono.'],
   tochaPinho:['Tocha de pinho',.8,0,8,'ofício',3,'Preparar',1,()=>{if(player.torch>3000){fe('Você já carrega luz que chegue.');return false;}player.torch=Math.min(3600,player.torch+600);fe('Pinho e resina. Mais dez minutos de luz.');},'Dez minutos de luz para a tocha.','Apaga na chuva.','Resina ferve e estala: dura pouco, ilumina longe.'],
   tochaPano:['Tocha de pano e sebo',.7,0,4,'ofício',3,'Preparar',1,()=>{if(player.torch>3180){fe('Você já carrega luz que chegue.');return false;}player.torch=Math.min(3600,player.torch+420);fe('Camisa velha e porco. Mais sete minutos.');},'Sete minutos de luz para a tocha.','Apaga na chuva.','Camisa velha e porco. Fuma mais que acende.'],
   gordMae:['Gordura do charco',.6,0,72,'ofício',2,'Passar na tocha',2.4,()=>{player.torch=Math.min(3600,player.torch+900);C.viva=hoje()+.5;fe('O fogo pega baixo e azul. Água nenhuma o convence.');},'Quinze minutos de luz. Por meio dia, nem chuva nem rio apagam a tocha.','Fede a lama e a leite azedo.','Do dorso da Mãe do Charco. Ainda morna.'],
   oleoCar:['Óleo do Carmesim',.5,0,160,'ofício',2,'Passar na lâmina',2.2,()=>{const L=V8.carmesimLuta;if(!L)return false;L.lamina=90;fe('O ar encosta e a lâmina acende. Vermelho-escuro, sem pressa.');},'Por um minuto e meio, a lâmina queima quem ela corta.','Não se apaga com água. Nem quando você quer.','Da bolsa sob a garganta do Carmesim. O vidro está quente há dias.'],
   felNegro:['Fel do Negro',.5,0,150,'ofício',2,'Passar na lâmina',2.2,()=>{const L=V8.negroLuta;if(!L)return false;L.lamina=90;fe('O ferro chia e escurece. O que ele tocar também.');},'Por um minuto e meio, a lâmina corta mais fundo.','Come a própria arma, golpe a golpe.','Pingava entre os dentes do Dragão Negro. O vidro já está fosco por dentro.'],
   velaSebo:['Vela de sebo',.1,0,4,'ofício',8,'Acender',.8,()=>acende('con_velaSebo','Vela'),'Luz fraca por vinte e cinco minutos.','Vento e chuva apagam.','Pisca, pinga e cheira a cozinha.'],
   velaCera:['Vela de cera',.12,0,16,'ofício',8,'Acender',.8,()=>acende('con_velaCera','Vela'),'Luz limpa por quarenta minutos.','Vento e chuva apagam.','Queima direita, custa a semana.'],
   lamparina:['Lamparina a óleo',.6,0,56,'ofício',1,'Acender ou apagar',.6,()=>acende('con_lamparina','Lamparina'),'Uma hora por carga. Enche-se com uma gordura.','Na chuva, apaga. Na água, perde a carga.','Bico de barro, óleo de tâmara.'],
   lanterna:['Lanterna furta-fogo',1.2,0,192,'ofício',1,'Abrir ou fechar',.4,()=>acende('con_lanterna','Lanterna'),'Uma hora por carga, até na chuva. Fecha-se a luz sem apagar. Enche-se com uma gordura.','Só água funda apaga.','Gira a chapa e a noite volta. A milícia desconfia.'],
   amolar:['Pedra de amolar',.7,0,24,'ofício',1,'Amolar',4,()=>arma(w=>!MAD.test(w)&&!/tocha|pedraMao|garrafa|badalo|corrente/i.test(w),.25,'O fio volta. Não o de novo, o de uso.','Isso não tem fio.'),'Devolve o fio até três quartos.','Gasta-se em vinte vezes. Faz barulho.','Cavada no meio pelo avô.',20],
   oleo:['Óleo de arma',.2,0,20,'ofício',3,'Passar',2,()=>{C.oleo=hoje()+10;C.liso=20;fe('Uma gota por palmo. A ferrugem espera.');},'Por dez dias, a arma gasta a metade.','A mão escorrega por uns segundos.','Uma gota por palmo, pano de linho.'],
   graxa:['Graxa de couro',.3,0,12,'ofício',3,'Passar',2.4,()=>{C.graxa=hoje()+6;fe('Sebo e fuligem. A chuva escorre por fora.');},'Por seis dias, a chuva molha a metade.','Dedo preto por três dias.','Sebo e fuligem, dedo preto por três dias.'],
   linha:['Agulha e linha',.05,0,8,'ofício',5,'Costurar',4,()=>{if(player.darkness>.5){fe('No escuro, costura-se o dedo.');return false;}return roupa(leve,.25,'Ponto miúdo. Fecha o vento de fora.','Nada de pano no corpo.');},'Conserta pano e couro até três quartos.','Precisa de luz.','Costura camisa, vela e gente.'],
   remendo:['Remendo de tecido',.1,0,4,'ofício',5,'Remendar',3,()=>roupa(leve,.4,'Três panos de três mortos. Segura.','Nada de pano no corpo.'),'Tapa rasgo grande, até três quartos.','Fica à vista.','Três panos de três mortos.'],
   pregos:['Pregos',.3,0,16,'ofício',2,'Bater',5,()=>{const E=V8.escudos,s=player.shieldType,f=E&&E.F[s];if(!f||!/^(redondo|grande|pequeno|torre|barril)$/.test(s)){fe(s==='porta'?'Prego nenhum junta isso.':'Isso não leva prego.');return false;}const g=E.gasto[s]||0,m=f[3]*.25;if(g<=m){fe('Isso já está tão bom quanto a mão sabe deixar.');return false;}E.gasto[s]=Math.max(m,g-f[3]*.4);bate();fe('Tábua de volta no lugar. O golpe se ouve longe.');},'Conserta escudo de tábua até três quartos.','Bater acorda a rua.','Tortos, contados, endireitados na pedra.',4],
   arame:['Arame',.4,0,24,'ofício',2,'Trançar',6,()=>{const a=player.armor;if(!/^(malha|camisaMalha|malhaSineiro|escamas|lamelar)$/.test(a)){fe('Não há elo nem lâmina para prender.');return false;}const mx=armorMaxDur(a),d=armorDur[a]??mx;if(d>=mx*.75){fe('Isso já está tão bom quanto a mão sabe deixar.');return false;}armorDur[a]=Math.min(mx*.75,d+mx*.3);if(!V8.eq.maos){player.hp=Math.max(1,player.hp-3);dor(6);fe('Elo por elo. A ponta entrou no dedo.');}else fe('Elo por elo. A luva pagou no seu lugar.');},'Conserta malha, escama e lamelar até três quartos.','Corta a mão sem luva.','Um rolo do tamanho do punho. Já foi cerca.',3],
   carvao:['Carvão',1,0,12,'ofício',2,'Pôr no fogo',1.6,()=>{const f=V8.fogoDe&&player.zone==='vila'&&V8.fogoDe(player.pos.x,player.pos.z,1);if(!f){fe('Carvão sem fogo é pedra que suja.');return false;}if(f.u>f.max-1){fe('Não cabe mais nada nesse fogo.');return false;}f.u=Math.min(f.max,Math.max(0,f.u)+6);f.sobe=1;frio(12);fe('Pega devagar e queima fundo.');},'Alimenta o fogo por quase o dobro da lenha.','Pesa, e só serve com fogo aceso.','Do monte de Ferrugal. A mão fica com você.'],
   vinhoAur:['Vinho de Aurelia',1.1,0,88,'comida',2,'Oferecer ou beber',1.6,()=>{let v=null,m=3.4;for(const q of villagers){if(q.dead||q.dentro||q.isKid||q.menino||q.hostile||!q.p||!q.named||(q.zone||'vila')!==player.zone)continue;const d=Math.hypot(q.pos.x-player.pos.x,q.pos.z-player.pos.z);if(d<m){m=d;v=q;}}
     if(v&&V8.lembra){V8.lembra(v.p,'ganhou vinho de Aurelia',2.5);fe(v.name.split(',')[0]+' lê o selo na cera, e a voz muda.');return;}sede(20);bebe(18);C.calor=Math.max(C.calor,60);fe('Bom demais para beber de pé, sozinho.');},'Dado a alguém, abre porta: a pessoa lembra. Sem ninguém por perto, bebe-se.','Caro para beber sozinho.','Selo de cera inteiro. O preço está no selo.'],
   isqueiro:['Isqueiro de sílex',.1,0,12,'ofício',1,'Bater',.8,()=>{fe(player.wet>=45?'Molhado. Só faz risco e raiva.':'A faísca salta. Na bolsa, ele encurta qualquer fogo.');return false;},'Na bolsa, a tocha pega depressa e a chuva atrasa menos.','Molhado, não pega.','Todo bolso tem um. A pedra já perdeu a quina.'],
   caixaFogo:['Caixa de fogo',.3,0,28,'ofício',1,'Soprar a brasa',2.4,()=>{V8.fogoMao.sopra();return false;},'Brasa viva: acende até com vento e chuva.','Pede cuidado todo dia. Esquecida, morre, e só um fogo a acende de novo.','Mecha acesa sob cinza, para não depender de sorte.'],
   lenhaMolhada:['Lenha molhada',3.4,0,1,'ofício',1,'Pôr no fogo',1.6,()=>V8.fogoMao.verde(),'Seca em meio dia ao pé do fogo.','Acesa, só dá fumaça, vista de longe.','Boa para fazer fumaça e raiva.'],
   tala:['Tala de madeira',.5,0,16,'remédio',2,'Amarrar',5,()=>V8.apuro.tala(),'Com osso quebrado, anda-se. Devagar, e em três dias solda.','Três dias sem correr.','Duas ripas e pano. Aperta-se com os dentes.'],
   antidoto:['Antídoto amargo',.15,120,64,'remédio',3,'Beber',1.4,()=>V8.apuro.antidoto(),'Corta o veneno que está correndo.','Dois dias de fôlego curto.','Carvão moído, losna e fel. Quem prova, lembra.'],
   venenoRato:['Veneno de rato',.2,0,16,'ofício',2,'Pôr na comida',2.6,()=>V8.apuro.isca(),'Misturado em comida, mata devagar quem comer.','Quem vende guarda a sua cara.','Pó cinza num saquinho com um rato riscado.'],
   corda:['Corda',2,0,36,'ofício',1,'Amarrar e descer',4,()=>V8.apuro.corda(),'Desce até dez metros, e fica para subir de volta.','Molhada, o nó cede.','Cânhamo de Salmoura, dez metros, cheiro de cais.'],
   cola:['Cola de peixe',.2,30,16,'ofício',3,'Colar',5,()=>arma(w=>MAD.test(w),.45,'Fede, mas segura. Deixa secar.','Isso não se cola.'),'Conserta cabo, arco e haste até três quartos.','Fede.','Fede quente, segura flecha e cadeira.'],
   /* só para teste (89zlv): ninguém vende, ninguém larga */
   apDrake:['Apito do drake',.05,0,0,'ofício',1,'Soprar',1.6,()=>{V8.voadoras&&V8.voadoras.chama('drake');return false;},'Chama o drake. Soprado de novo ao lado dele, manda embora.','Precisa de céu aberto e chão firme.','Osso de asa, oco de nascença.'],
   apQuimera:['Apito da quimera',.1,0,0,'ofício',1,'Soprar',1.6,()=>{V8.voadoras&&V8.voadoras.chama('quimera');return false;},'Chama a quimera. Soprado de novo ao lado dela, manda embora.','Precisa de céu aberto e chão firme.','Ponta de chifre de carneiro.'],
   apChama:['Apito do cavalo de chama',.1,0,0,'ofício',1,'Soprar',1.6,()=>{V8.voadoras&&V8.voadoras.chama('azul');return false;},'Chama o cavalo de chama azul. Soprado de novo ao lado dele, manda embora.','Precisa de céu aberto e chão firme.','Ferro queimado, morno em qualquer dia.']};
  for(const id in D){const d=D[id],k='con_'+id;player.kit[k]=player.kit[k]||0;KIT_KG[k]=d[1];KIT_NAME[k]=d[0];
    IT['k:'+k]=[[()=>player.kit[k]||0,v=>{player.kit[k]=v;}],d[0],d[4],[1,/tocha/.test(id)?2:1],d[5],d[2],d[3],d[11]];}
  IT['c:food'][1]='Pão preto';IT['c:bandage'][1]='Curativo de linho';IT['g:lenha']&&(IT['g:lenha'][1]='Lenha seca');
  /* ---- o desenho: chão, ficha e retrato ---- */
  const VEL={'c:food':'Pão preto','c:bandage':'Curativo de linho','c:water':'Cantil de couro','g:lenha':'Lenha seca','k:sopa':'Sopa em tigela','k:racao':'Ração de viagem','k:carne':'Carne crua','k:prep_veneno':'Veneno de caça'},NM={...VEL};for(const id in D)NM['k:con_'+id]=D[id][0];
  const ALIAS_DESENHO={'Óleo do Carmesim':'Óleo de arma','Fel do Negro':'Veneno de caça'};
  const boas={};for(const k in NM){const dn=ALIAS_DESENHO[NM[k]]||NM[k];if(CO.LV[dn])boas[k]=dn;else console.warn('sem desenho: '+NM[k]);}V8.coisas.de=boas;
  const _mo=V8.modelo,feito={};V8.modelo=k=>{if(!boas[k])return _mo(k);if(!feito[k]){const g=new THREE.Group();g.add(CO.malha(boas[k],.22));feito[k]=g;}return feito[k];};
  if(V8.estudio){const F=V8.estudio.FAB;for(const k in boas)F[k]=g=>{const o=CO.malha(boas[k],.55);o.geometry=o.geometry.clone();o.castShadow=false;g.add(o);};}
  /* o curativo de linho (e a erva, que usa o mesmo gesto): estanca na hora, fecha em cerca de um minuto */
  V8.curativo=()=>{C.cura=Math.max(C.cura,34);};
  const _th=tryHeal;tryHeal=function(){if(started&&!player.dead&&player.healT<=0&&player.bleed<=0&&C.cura>=17&&player.hp<player.maxHp)return fe('O pano ainda está trabalhando. Dá tempo a ele.');return _th();};
  /* ---- usar ---- */
  const _ue=V8.usoExtra;V8.usoExtra=k=>{const id=k.startsWith('k:con_')&&k.slice(6),d=id&&D[id];if(!d)return _ue?_ue(k):null;const kk='con_'+id;
    return[d[6],it=>{if(conta(kk)<=0)return;const verbo={Comer:'comendo',Beber:'bebendo',Tomar:'tomando',Costurar:'costurando',Amolar:'amolando',Amarrar:'amarrando','Amarrar e descer':'amarrando a corda','Pôr na comida':'misturando',Acender:'acendendo',Soprar:'soprando o apito'}[d[6]]||'usando',est=(it&&it.est)||(d[2]?['fresco','passado','podre'].find(q=>V8.soma(k,q)>0):'')||'';
      V8.faz(verbo,d[7],()=>{if(conta(kk)<=0)return;const h=player.hunger,q=d[8]();if(q===false)return;
        if(d[12]){C.uso[kk]=(C.uso[kk]||0)+1;if(C.uso[kk]<d[12])return;C.uso[kk]=0;fe(d[0]+': acabou na sua mão.');}
        V8.tiraItem({k,est},1);
        if(est==='podre'||est==='passado'){const p=est==='podre';player.hunger=h+(player.hunger-h)*(p?.3:.75);if(d[4]==='comida'&&R()<(p?.75:.12))contractDisease('pantano');else fe(p?'Estava podre. Você sabia.':'Já passou do ponto. Desce assim mesmo.');}});}];};
  const _fi=V8.ficha;V8.ficha=it=>{const h=_fi(it),d=it.k&&it.k.startsWith('k:con_')&&D[it.k.slice(6)];if(!d)return h;const u=C.uso[it.k.slice(2)]||0;return h.replace('</dl>','<dt>Faz</dt><dd>'+d[9]+'</dd><dt>Cuidado</dt><dd>'+d[10]+'</dd>'+(d[12]&&u?'<dt>Resta</dt><dd>'+(u<d[12]*.4?'quase inteira':u<d[12]*.75?'pela metade':'no fim')+'</dd>':'')+'</dl>');};
  /* ração três dias seguidos: o fôlego cai */
  const _hr=player.kit.racao;let rN=_hr||0;
  /* ---- o corpo, a cada quadro ---- */
  V8.naoApaga=()=>C.viva>hoje();
  const _us=updateSurvival;updateSurvival=function(dt){const mol=player.wet,dw=durability[player.weapon],tem=weather.cur.storm,vi=C.viva>hoje();if(vi)weather.cur.storm=0;/* a tempestade não alcança esse fogo */_us(dt);if(vi)weather.cur.storm=tem;if(!started||player.dead)return;const t=hoje();
    if(C.graxa>t&&player.wet>mol&&player.wet<100)player.wet=mol+(player.wet-mol)*.5;
    if(C.cura>0){const q=Math.min(C.cura,dt*.55);C.cura-=q;if(player.bleed<=0)player.hp=Math.min(player.maxHp,player.hp+q);}
    if(C.calor>0){C.calor-=dt;player.cold=Math.max(0,player.cold-dt*.9);}
    if(C.liso>0)C.liso-=dt;
    if(C.beb>0){C.beb=Math.max(0,C.beb-dt*.14);if(C.beb>35&&!V8.fazendo())camYaw+=Math.sin(performance.now()/900)*dt*.05*(C.beb-35)/30;}
    if(C.coragem&&t>C.coragem){C.coragem=0;sono(18);fe('A coragem vai embora e deixa o sono no lugar.');}
    if(C.cata&&t>C.cata){C.cata=0;fe(sara('infeccao')?'A noite puxou o ruim. O pano saiu sujo, a ferida não.':'O pano esfriou. A carne desinchou.');}
    if(C.opio>t)player.pain=0;
    if(conta('racao')<rN){C.racao.push(Math.floor(t));C.racao=[...new Set(C.racao)].filter(x=>x>t-4);}rN=conta('racao');
    /* luz pequena: vela, lamparina, lanterna. A tocha acesa manda */
    const L=C.luz;if(L&&C.luzOn){const Q=LUZ[L.k],fora=player.zone==='vila'&&!(player.terrain&&player.terrain.shelter),w=weather.cur;L.s-=dt;
      if(player.swimming){C.luzOn=false;L.s=0;fe('A água levou a luz.');}
      else if(!Q[3]&&fora&&(w.rainAmt>.25||w.wind>.75)){C.luzOn=false;fe('O tempo apagou a chama.');}
      else if(L.s<=0){C.luzOn=false;C.luz=null;fe('A luz acabou.');}
      else if(!player.lit){const e=player.darkness*Q[2];player.darkness=e;document.getElementById('dark').style.opacity=e.toFixed(2);}}
    if(C.opio>t){const el=document.getElementById('dark');el.style.opacity=Math.min(.85,(+el.style.opacity||0)+.16).toFixed(2);}};
  /* a luz no mundo: fonte solta na cena, como a da tocha, mais fraca e parada; o objeto vai no cinto, a vela na mão */
  const PV={},NOV={con_velaSebo:'Vela de sebo',con_velaCera:'Vela de cera',con_lamparina:'Lamparina a óleo',con_lanterna:'Lanterna furta-fogo'};let posta=null;const foco=new THREE.PointLight(0xffa552,0,14,1.8),vF=new THREE.Vector3();foco.userData.keep=true;scene.add(foco);
  const peca=k=>{if(PV[k])return PV[k];const g=new THREE.Group(),o=CO.malha(NOV[k],.3),b=o.geometry.boundingBox,q=k==='con_lanterna';g.add(o);
    const f=new THREE.Mesh(q?new THREE.CylinderGeometry(.034,.036,.085,12):new THREE.SphereGeometry(.013,8,6),new THREE.MeshBasicMaterial({color:0xffb45c}));f.name='chama';if(!q)f.scale.y=1.9;f.position.set(k==='con_lamparina'?b.max.x-.012:0,q?.095:b.max.y+(k==='con_lamparina'?-.012:.012),0);g.add(f);return PV[k]=g;};
  const _ut=updateTorch;updateTorch=function(dt){_ut(dt);const L=C.luz,on=L&&C.luzOn&&!player.lit&&!player.dead,k=on?L.k:null;
    if(k!==posta){if(posta&&PV[posta].parent)PV[posta].parent.remove(PV[posta]);posta=k;}
    if(!on){foco.intensity=0;return;}const g=peca(k),vela=/vela/.test(k),mao=(P.J||P.joints||{}).wristL,pai=vela&&mao?mao:P.g;if(g.parent!==pai){pai.add(g);vela&&pai!==P.g?g.position.set(0,-.10,.05):g.position.set(-.30,.80,.06);}
    player.lit=true;const fim=.45+.55*Math.min(1,L.s/20);foco.intensity=LUZ[k][1]*1.5*fim*(V8.treme?V8.treme(3.1,LUZ[k][3]?.05:.14):1);foco.distance=LUZ[k][3]?16:10;
    P.g.updateMatrixWorld();P.g.localToWorld(vF.set(-.62,k==='con_lanterna'?1.15:1.35,.55));foco.position.copy(vF);};
  const _sm=survivalMul;survivalMul=function(){const t=hoje();let m=_sm();if(C.beb>35)m*=.9;if(C.coragem>t)m*=1.06;if(C.liso>0)m*=.9;if(C.opN>=5&&C.opio<t&&t-C.opD<4)m*=.88;if(C.racao.length>=3)m*=.93;return m;};
  const _ch=V8.cheiro;V8.cheiro=()=>_ch()+(C.fedor>hoje()?.5:0);
  const _cd=contractDisease;contractDisease=function(id){if(id==='infeccao'&&C.limpo>hoje())return;return _cd(id);};
  /* óleo: um golpe sim, um não, a lâmina não gasta */
  {const o=V8.poseAll;let w=null,d=0;V8.poseAll=x=>{o(x);const id=player.weapon,v=durability[id];if(id===w&&v===d-1&&C.oleo>hoje()&&R()<.5)durability[id]=d;w=id;d=durability[id];};}
  /* ---- quem vende: cada coisa com quem a faria ---- */
  if(LO){const põe=(id,L)=>{const q=LO[id]&&LO[id][3];if(q)for(const[k,n]of L)q.push(['k:con_'+k,n]);},comp=(id,re)=>{if(!LO[id])return;const f=LO[id][2];LO[id][2]=k=>f(k)||re.test(k);};
    põe('feirante',[['venenoRato',1],['queijo',2],['queijoFresco',3],['ovos',3],['maca',6],['nozes',3],['leite',2],['velaSebo',5],['remendo',3],['linha',2]]);
    põe('padeiro',[['paoBranco',2]]);
    põe('taverneiro',[['ensopado',4],['cervFraca',8],['cervForte',3],['vinhoAur',1],['vinho',4],['aguard',2],['linguica',2],['vinagre',2]]);
    põe('cirurgiao',[['tala',2],['antidoto',1],['curMel',2],['sutura',2],['unguento',2],['cataplasma',2],['cha',3],['limpeza',1]]);
    põe('curtidor',[['graxa',3],['linha',2]]);
    põe('severo',[['peixeSalg',8],['toucinho',2]]);põe('benedita',[['corda',2],['peixeSalg',6],['cola',3],['vinagre',2]]);
    põe('ifigenia',[['velaSebo',6],['velaCera',4],['linha',3],['remendo',3]]);
    põe('leocadia',[['lamparina',1],['lanterna',1],['oleo',2],['carneSeca',3],['hidromel',1]]);
    põe('receptador',[['lanterna',1],['opio',2],['tochaPinho',3]]);
    põe('nevoa',[['opio',1],['mel',1],['hidromel',2],['pera',3],['lamparina',1]]);
    comp('feirante',/^k:con_(queijo|queijoFresco|ovos|maca|pera|nozes|mel|velaSebo|velaCera|tochaPinho|tochaPano|remendo|linha)$/);
    comp('taverneiro',/^k:con_(cerv|vinho|hidromel|aguard|linguica|toucinho|queijo|mel|peixeSalg)/);
    comp('cirurgiao',/^k:con_(curMel|sutura|unguento|vinagre|limpeza|opio|mel)$/);comp('curtidor',/^k:con_(graxa|linha)$/);comp('ferreiro',/^k:con_(amolar|oleo|pregos|arame|carvao|isqueiro|caixaFogo)$/);
    comp('leocadia',/^k:con_(lamparina|lanterna|oleo|opio|vinhoAur)$/);põe('leocadia',[['vinhoAur',1]]);
    /* a forja troca a banca toda semana; pedra e óleo ficam sempre no canto do balcão */
    const _al=V8.abreLoja;V8.abreLoja=id=>{if(id==='ferreiro'&&V8.loja){const L=V8.loja(id),d=Math.floor(hoje());if(L.con!==d){L.con=d;L.st['k:con_amolar']=1;L.st['k:con_oleo']=2;L.st['k:con_pregos']=3;L.st['k:con_arame']=2;L.st['k:con_carvao']=3;L.st['k:con_isqueiro']=1;L.st['k:con_caixaFogo']=1;}}return _al(id);};}
  /* ---- quem larga: o que a pessoa levava ---- */
  const BOLSO=[[/soldad|guarda|mil[ií]cia|coorte|capit|sentinela|cavaleiro/i,['queijo','amolar','oleo','sutura','vinho','curMel']],[/ca[çc]ador|mateir|batedor/i,['carneSeca','nozes','tochaPinho','mel']],[/bandid|ladr|saltead|contraband|desertor/i,['aguard','cervForte','lanterna','tochaPano','carneSeca']],[/afogad|pescador|marujo|barqueir/i,['peixeSalg','cola','aguard','pregos']],[/monge|sacrist|padre|devoto|sineir/i,['velaCera','vinho','cha']],[/./,['tochaPano','velaSebo','linha','remendo','maca','queijo','cervFraca']]];
  V8.bolsoDe=e=>{const n=(e.baseName||'')+' '+(e.name||'');return BOLSO.find(b=>b[0].test(n))[1];};
  const cai=(z,x,zz,id)=>{const k='k:con_'+id,it=dropLoot(z,x,zz,D[id][0].toLowerCase(),()=>{V8.dar(k,1);fe('Pegou: '+D[id][0]+'.');});if(it&&it.mesh){it.mesh.clear();const m=CO.malha(D[id][0],.22);it.mesh.add(m);it.mesh.scale.setScalar(1);}return it;};V8.caiCoisa=cai;
  const _rd=rollDrop;rollDrop=function(e){_rd(e);if(!e||e.isVillager||e.animal||e.boss||e.especie||R()>.24)return;const L=V8.bolsoDe(e);cai(e.zone,e.pos.x+.7,e.pos.z-.6,L[Math.floor(R()*L.length)]);};
  /* ---- guardar ---- */
  const CH=Object.keys(D).map(k=>'con_'+k),num=(v,a,b)=>Number.isFinite(+v)?cl(+v,a,b):0;
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),kitCon:Object.fromEntries(CH.filter(k=>conta(k)).map(k=>[k,conta(k)])),consumo:JSON.parse(JSON.stringify(C))});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{const q=v&&v.kitCon||{};for(const k of CH)player.kit[k]=Math.floor(num(q[k],0,999));_ax(v);const c=v&&v.consumo||{};C=V8.consumo=Z();
    for(const k of['cura','calor','beb','liso'])C[k]=num(c[k],0,300);for(const k of['coragem','limpo','cata','opio','opN','opD','oleo','graxa','fedor','viva'])C[k]=num(c[k],0,1e6);
    C.racao=Array.isArray(c.racao)?c.racao.filter(Number.isFinite).slice(-4):[];for(const k of CH)if(c.uso&&c.uso[k])C.uso[k]=num(c.uso[k],0,99);for(const k in LUZ)if(c.uso&&c.uso['resta_'+k])C.uso['resta_'+k]=num(c.uso['resta_'+k],0,LUZ[k][0]);
    if(c.luz&&LUZ[c.luz.k]){C.luz={k:c.luz.k,s:num(c.luz.s,0,LUZ[c.luz.k][0])};C.luzOn=!!c.luzOn;}rN=conta('racao');};
  V8.con={D,CH};
}
