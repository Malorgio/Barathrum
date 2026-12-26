/* ---------- V8.89zw — VIDAS ESPALHADAS ----------
   Três pessoas, cinco coisas de cada uma, cada coisa num recipiente diferente e longe das outras. Não há lista, contagem nem prêmio:
   quem junta entende uma pessoa. A coisa certa sai sempre do mesmo lugar, no lugar do saque comum. */
if(V8.achados&&V8.ITENS&&V8.coisas){
  const A=V8.achados,IT=V8.ITENS,CO=V8.coisas,F=V8.estudio&&V8.estudio.FAB,hyp=Math.hypot;
  const VIDA=[
    /* a ama que criou o filho de outra e vendeu o próprio */
    [['ama1','Boneca de pano','Boneca de um braço','Recheada com cabelo de duas cores.|Uma mãe fez para a filha e deu à filha da patroa, que tinha outras nove.|O braço ficou na mão da que não ganhou.'],
     ['ama2','Lista de dívidas','Conta de leite','«Dois anos de peito, a tanto por mês, menos os dias de febre.»|Assinada pela casa grande de Aurelia e, com uma cruz, pela ama.|Não consta que a ama tivesse filho. Alguém escreveu ao lado, com outra tinta: tinha.'],
     ['ama3','Pente de osso','Pente de dentes largos','Ainda cheira a óleo de oliva.|Ela penteava a menina rica toda noite, cem vezes, e contava em voz baixa.|Parava sempre em oitenta e três. Era a idade, em semanas, da outra.'],
     ['ama4','Carta de amor','Carta que não é de amor','«Vendi porque com você ela comia. Não venha buscar. Ela já chama a outra de mãe, e a outra atende.»|Dobrada até rasgar nas dobras.|Quem recebeu guardou dezenove anos sem abrir, e abriu uma vez.'],
     ['ama5','Medalhão com cabelo','Medalhão das duas','Dois cachos, um claro e um escuro, no mesmo nó.|Estava no pescoço de uma mulher rica, enterrada em Aurelia com honras de mãe.|O verso diz «perdoada». Não diz por quem.']],
    /* o carrasco que cobrava de menos */
    [['car1','Moeda para o morto','Moeda com furo','O condenado pagava ao carrasco para que fosse rápido.|Esta tem um furo no meio: ele a devolvia pendurada num cordão, para a viúva.|Nenhuma viúva quis. Ele usava todas.'],
     ['car2','Livro de contas','Caderno de pesos','Altura, peso, comprimento da corda. Quatrocentos e doze nomes, letra firme.|No quatrocentos e treze a letra treme. O peso é de criança.|A página seguinte está em branco, e todas as outras.'],
     ['car3','Navalha','Navalha de barbeiro','Era o ofício do pai, e o dele também, até a cidade precisar de outro.|Barbeava o condenado na véspera, de graça, e conversava sobre o tempo.|Diziam que ninguém em Hrafnvik tinha a mão mais leve.'],
     ['car4','Brinquedo de madeira','Cavalinho sem rabo','Talhado com paciência e má técnica.|Ele o levou à cela na última noite. O menino perguntou se podia ficar.|Ele disse que sim, e depois teve de ir buscar.'],
     ['car5','Mortalha','Mortalha pequena demais','Costurada à mão por quem não sabia costurar.|Tem o tamanho certo para uma criança, e um homem adulto foi achado com ela dobrada sobre o rosto.|A corda dele estava medida com exatidão.']],
    /* o fiador: mentira que virou santidade */
    [['san1','Rosário de madeira','Rosário novo','As contas não têm desgaste nenhum.|O eremita da serra o segurava só quando subia alguém.|Vendia as contas uma a uma, e no dia seguinte o rosário estava inteiro.'],
     ['san2','Prato de estanho','Prato do jejum','«Quarenta anos sem comer», dizem os que subiram para ver.|Há marca de faca por toda parte, e gordura na borda.|Foi achado embaixo da cama, embrulhado num pano bordado por uma devota.'],
     ['san3','Diário de viagem','Diário do eremita','«Hoje curei um cego. Ele já enxergava quando chegou, mas chorou tanto que não tive coragem.»|A letra vai ficando menor a cada ano.|A última linha: «E se for verdade, e eu for o único que não sabe?»'],
     ['san4','Vela votiva','Vela que não acendeu','Trazida por uma mãe, de joelhos, desde Salmoura.|Ele a recusou. Foi a única coisa que recusou na vida.|Guardou-a com o nome da criança enrolado no pavio, e aprendeu a rezar aquela noite.'],
     ['san5','Osso grande demais','Relíquia do santo da serra','O fêmur que os fiéis beijam é de boi. Ele mesmo o arranjou, em vida, para poupar o trabalho.|O corpo dele foi achado longe dali, ajoelhado diante de uma porta em Salmoura.|O joelho estava gasto até o osso. Esse ninguém guardou.']]];
  const L=[];VIDA.forEach((v,i)=>v.forEach((o,j)=>L.push([i,j,...o])));const V=V8.vidas={L,em:{}};
  for(const[,,id,modelo,nome,tx]of L){const k='vida_'+id,K='k:'+k;player.kit[k]=player.kit[k]||0;KIT_KG[k]=.1;KIT_NAME[k]=nome;IT[K]=[[()=>player.kit[k]||0,v=>{player.kit[k]=v;}],nome,'mercadoria',[1,1],1,0,3,tx.split('|').join(' ')];
    if(!CO.LV[modelo]){console.warn('vida sem desenho',modelo);continue;}V8.coisas.de&&(V8.coisas.de[K]=modelo);if(F)F[K]=g=>{const o=CO.malha(modelo,.5);o.geometry=o.geometry.clone();o.castShadow=false;g.add(o);};}
  /* cada coisa vai para longe das irmãs: sempre o recipiente que deixa a mais próxima delas mais distante */
  const r=V8.rnd(4417),livre=A.L.filter(q=>q.t!=='altar'&&q.t!=='ninho'),usa=new Set();for(let i=0;i<VIDA.length;i++){const P=[];for(let j=0;j<5;j++){let m=-1,B=null;for(const q of livre){if(usa.has(q.i))continue;let d=1e9;for(const p of P)d=Math.min(d,hyp(p.x-q.x,p.z-q.z));if(!P.length)d=r()*100;d*=(q.longe?1.15:1)*(.92+r()*.16);if(d>m){m=d;B=q;}}if(!B)break;P.push(B);usa.add(B.i);V.em[B.i]='k:vida_'+VIDA[i][j][0];}}
  const _s=A.saque;A.saque=q=>{const o=_s(q),k=V.em[q.i];if(!k)return o;const n=[[k,1,'raro'],...o.slice(0,1)];n.lume=o.lume;return n;};
}
