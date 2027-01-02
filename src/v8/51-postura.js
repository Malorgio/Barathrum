/* ---------- POSTURA (pedido de Felipe, 01/01/2027) ----------
   Ninguém para igual. A passada (50-andar) é uma só; aqui se diz como cada pessoa a veste: povo, sexo, idade e ofício
   mudam pouco e sempre; carga, doença, chuva e quase morte mudam mais e passam devagar.
   Ângulos em radianos, comprimentos em fração da perna. Tudo soma ou multiplica sobre o passo comum, nada troca a passada.
   passo: comprimento · larg: distância entre os pés · quad: balanço da bacia · braco: amplitude do braço · fora: braço longe do corpo
   frente: um pé adiante do outro, parado · apoio: bacia sobre uma das pernas, parado · mE, mD: onde a mão descansa [braço x,y,z, cotovelo]
   tronco, cabeca: curvar (+ é para a frente) · joelho: quanto fica dobrado · cotov: cotovelo dobrado · ombro: ombro alto */
{
  const {clamp,ss}=V8,M=['passo','larg','quad','braco'],S=['fora','tronco','cabeca','joelho','cotov','ombro','frente','apoio'],
  POVO={alder:{tronco:.025,passo:.98,ombro:.02},aure:{tronco:-.030,larg:.96,fora:-.008,cabeca:-.02},hrafir:{larg:1.08,fora:.020,braco:1.06},rugl:{larg:1.08,tronco:.035,joelho:.008,passo:.96,fora:.015},ukhur:{tronco:-.020,passo:1.04,quad:1.08,cabeca:-.02}},
  OFICIO={cavaleiro:{tronco:-.035,larg:1.10,ombro:-.03,cabeca:-.03,frente:.03,mE:[.06,.48,-.20,-1.05]},/* a esquerda no punho da espada */
   guerreiro:{larg:1.22,fora:.040,braco:1.05,joelho:.004,mE:[.16,.62,-.34,-1.12],mD:[.16,-.62,.34,-1.12]},/* polegares no cinto */
   cacador:{joelho:.010,tronco:.025,braco:.92,frente:.10,apoio:-.5},
   ladrao:{tronco:.075,joelho:.022,larg:.90,cabeca:-.07,cotov:.16,frente:.13,ombro:.03},
   penitente:{tronco:.095,cabeca:.13,passo:.94,braco:.85,larg:.82,mE:[-.14,.74,-.02,-1.12],mD:[-.14,-.74,.02,-1.12]},/* mãos juntas à frente */
   coveiro:{tronco:.085,ombro:.08,fora:.020,joelho:.008,cabeca:.02,larg:1.12},
   druida:{tronco:.015,quad:1.08,cotov:.07,apoio:.7,frente:.05,mD:[-.05,-.50,.06,-.95]},
   bruxo:{tronco:.060,cabeca:.06,braco:.85,cotov:.10,larg:.88,mE:[-.22,.88,-.02,-1.50],mD:[-.22,-.80,.02,-1.38]},/* uma mão dentro da outra, junto do peito */
   bardo:{tronco:-.040,quad:1.12,braco:1.12,apoio:1.1,frente:.07,mE:[.50,.82,-.60,-1.55]}},/* mão na cintura, peso numa perna só */
  MULHER={quad:1.28,larg:.90,fora:-.012,cotov:.05,passo:.98},VELHO={tronco:.110,cabeca:-.05,joelho:.020,passo:.86,braco:.80,larg:1.06,ombro:.04},
  ESTADO={peso:{tronco:.110,joelho:.020,larg:1.07,braco:.80,ombro:-.05,cabeca:-.04},doente:{tronco:.130,cabeca:.17,passo:.90,braco:.75,ombro:.09,joelho:.014},molhado:{ombro:.17,tronco:.075,fora:-.050,cotov:.26,cabeca:.10},fraco:{tronco:.015,cabeca:.08,ombro:-.04,braco:.80},cansa:{tronco:.020,cabeca:.04,ombro:-.05,joelho:.026,larg:1.08},morre:{tronco:.150,cabeca:.12,joelho:.034,passo:.78,larg:1.12,braco:.60}};
  const novo=()=>({passo:1,larg:1,quad:1,braco:1,fora:0,tronco:0,cabeca:0,joelho:0,cotov:0,ombro:0,frente:0,apoio:0}),poe=(E,q,k=1)=>{if(q&&k>0)for(const n in q)if(n==='mE'||n==='mD')E[n]=q[n];else if(M.includes(n))E[n]*=1+(q[n]-1)*k;else E[n]+=q[n]*k;return E;};
  const base=k=>{const s=k.spec8||{},E=novo();if(s.kid||s.deadSkin||s.dwarf)return E;poe(E,POVO[s.povo||s.terra&&s.terra.povo||s.traje&&s.traje.povo]);if(s.fem)poe(E,MULHER);poe(E,VELHO,ss(.45,1,s.old||0));if(k===P)poe(E,OFICIO[player.classe]);return E;};
  const E=novo();
  V8.postura=(k,o,dt)=>{const c=k===P?player.classe:0;let b=k.est;if(!b||b.s!==k.spec8||b.c!==c)b=k.est={s:k.spec8,c,E:base(k),q:b?b.q:{}};
    for(const n of M)E[n]=b.E[n];for(const n of S)E[n]=b.E[n];E.mE=b.E.mE;E.mD=b.E.mD;E.solta=Math.max(o.morre||0,o.peso||0,o.doente||0,o.molhado||0);
    for(const n in ESTADO){const a=o[n]||0;if(!a&&!b.q[n])continue;const v=b.q[n]=(b.q[n]||0)+clamp(a-(b.q[n]||0),-dt/2.2,dt/1.1);poe(E,ESTADO[n],v);}
    return E;};
  V8.postura.tabela={POVO,OFICIO,MULHER,VELHO,ESTADO};
  /* o que o corpo do jogador sente agora, de 0 a 1 */
  V8.sente=()=>({peso:V8.peso&&V8.peso.agora?clamp(V8.peso.agora().W,0,1):0,doente:player.diseases&&player.diseases.length?clamp(.45+.25*player.diseases.length,0,1):0,molhado:clamp(((V8.wet||0)-.35)/.5,0,1),morre:clamp((.20-player.hp/Math.max(1,player.maxHp))/.14,0,1)});
}
