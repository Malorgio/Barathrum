/* ---------- V8.89yh — OS ALAGADOS: O QUE A ÁGUA FAZ COM QUEM ENTRA ----------
   Por fora do que já existe: molhado, frio, sangue, infecção. Nada novo no corpo, só a fundura contando.
   Até a canela molha a bota; até o joelho, a perna; na cintura, tudo. Ferida aberta em água parada infecciona. */
if(V8.alagado&&V8.novoGrupo){
  const A=V8.alagado,R=Math.random,TETO=[0,28,62,100],SOBE=[0,2.2,9,34];let sangue=0,avisoF=0,avisoS=0,t=0,g=[0,0];
  const _us=updateSurvival;updateSurvival=function(dt){_us(dt);if(!started||player.dead||player.zone!=='vila')return;
    if((t-=dt)<0){t=.2;const p=player.pos,q=terrainAt('vila',p.x,p.z);g=q&&q.alagado?[q.alagado,q.fundura||0]:[0,0];}
    const n=g[0];if(!n){sangue=Math.max(0,sangue-dt*.5);return;}
    /* _us já secou 1,1 por segundo: aqui a água devolve e passa, até onde ela alcança */
    if(player.wet<TETO[n])player.wet=Math.min(TETO[n],(player.wet||0)+dt*(SOBE[n]+1.1));
    const T=performance.now();
    if(n===3&&T-avisoF>9e4){avisoF=T;flashPrompt('Água pela cintura. O fundo puxa o pé.');}
    if(player.bleed>0&&n>1){sangue+=dt;if(T-avisoS>6e4){avisoS=T;flashPrompt('Água parada na ferida aberta.');}if(sangue>14){sangue=0;if(R()<.45)contractDisease('infeccao');}}};
  A.corpo=()=>({n:g[0],f:g[1],sangue});
  /* bichos de beira: bebem no raso e correm pelo seco */
  for(const P of A.LUG)for(const b of P.bichos||[])V8.novoGrupo(...b);
}
