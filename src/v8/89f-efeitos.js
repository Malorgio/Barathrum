/* ---------- V8.34 — EFEITOS DOS PREPARADOS (botânica, fase 7) ----------
   Regra 5 da bíblia da flora: todo efeito tem duração, toxicidade acumulada e
   contraindicação com doença, frio ou fome. O corpo avisa; não há número na tela.
   A toxicidade sobe a cada dose e baixa sozinha com os dias. Veneno de lâmina,
   isca, vela e pálida ficam para a fase 8 e depois: dependem de golpe, fera, luz e névoa. */
efeitos:{
  const P=V8.preparos;if(!P||!V8.ITENS){console.warn('efeitos sem preparos');break efeitos;}
  const hoje=()=>V8.agoraR()/* esperas no ritmo do dia antigo (05b) */,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  /* toxicidade: valor e quando foi medida; baixa 15 por dia */
  const T=V8.tox={v:0,t:0,ult:{}};const tox=()=>Math.max(0,T.v-15*(hoje()-T.t));
  const somaTox=n=>{T.v=tox()+n;T.t=hoje();};
  const cura=id=>{const tinha=player.diseases.some(d=>d.id===id);player.diseases=player.diseases.filter(d=>d.id!==id);return tinha;};
  const fe=t=>flashPrompt(t);
  /* [verbo, segundos, toxicidade, efeito(), cuidado (texto da ficha), efeito (texto da ficha)] */
  const E={
    prep_chaCedo:['Beber',1.6,4,()=>{player.thirst=clamp(player.thirst+15,0,100);fe(cura('tosse')?'O peito solta. A tosse vai embora com o chá.':'Morno e amarelo. O peito fica leve.');},'Nenhum que se conheça.','Acalma a tosse do cemitério e mata um pouco a sede.'],
    prep_melCera:['Usar',2.2,0,()=>{player.hp=Math.min(player.maxHp,player.hp+25);player.bleed=0;fe('O mel gruda na ferida e o sangue para.');},'Nenhum.','Fecha a ferida e estanca o sangue.'],
    prep_infCova:['Beber',1.8,10,()=>{const dobra=hoje()-(T.ult.prep_infCova??-9)<.5,fraco=player.hp<player.maxHp*.3;
      if(dobra){player.fatigue=clamp(player.fatigue+30,0,100);player.hp=Math.max(1,player.hp-10);fe('Dobrada, o sono não solta. As pernas pesam e o corpo não acorda.');}
      else{player.fatigue=Math.max(0,player.fatigue-40);if(fraco){player.hp=Math.max(1,player.hp-15);fe('O sono vem fundo demais para um corpo fraco. Você acorda pior.');}else fe('Um sono fundo e curto. Você acorda devagar, mas descansado.');}},
      'Dobrada em meio dia, o sono não solta. Não se dá a quem já está fraco.','Tira o cansaço com um sono fundo.'],
    prep_chaAmarga:['Beber',1.8,8,()=>{const vazio=player.hunger<25,f=cura('febre');if(vazio){player.hp=Math.max(1,player.hp-12);player.hunger=Math.max(0,player.hunger-10);fe(f?'A febre baixa, e o estômago vazio devolve o resto.':'Amargo num estômago vazio. Tudo vira do avesso.');}else fe(f?'A febre baixa. A boca fica amarga o dia inteiro.':'Amargo. A garganta fecha e depois abre.');},
      'Em estômago vazio, a febre baixa e o resto vai junto.','Baixa a febre da névoa.'],
    prep_panoVerde:['Usar',2.4,0,()=>{player.hp=Math.min(player.maxHp,player.hp+18);player.bleed=0;fe(cura('infeccao')?'O pano fervido puxa o que apodrecia. A ferida respira.':'A folha esfria o corte. Debaixo dela, não apodrece.');},'Nenhum. Só não pare de procurar quem costure.','Fecha a ferida e cura a infecção.'],
    prep_caldoSalsa:['Beber',1.6,0,()=>{player.thirst=clamp(player.thirst+40,0,100);fe(cura('pantano')?'O gosto de água parada sai da boca, e a fraqueza com ele.':'Caldo limpo. A sede ruim vai embora.');},'Nenhum.','Mata a sede e cura o mal do pântano.'],
    prep_sopaOrelha:['Comer',2.4,0,()=>{player.hunger=clamp(player.hunger+40,0,100);player.thirst=clamp(player.thirst+12,0,100);player.cold=Math.max(0,player.cold-20);fe('Sopa parda e quente. Terra e sombra, e o frio recua.');},'Nenhum.','Mata a fome, aquece e hidrata um pouco.'],
    prep_raizMoida:['Usar',1.4,18,()=>{player.st=player.maxSt||100;player.hp=Math.max(1,player.hp-8);if(player.cold>70){player.hp=Math.max(1,player.hp-10);fe('O fôlego volta inteiro, e o coração, gelado, bate torto.');}else fe('O fôlego volta inteiro. O coração bate forte demais por um tempo.');},
      'Cobra do coração: tira um pouco de vida. No frio, cobra mais.','Devolve o fôlego inteiro na hora.']};
  V8.efeitos=E;
  V8.usoExtra=k=>{const id=k.slice(2),e=k.startsWith('k:')&&E[id];if(!e)return null;return[e[0],it=>{if((player.kit[id]||0)<=0)return;
    V8.faz(e[0]==='Beber'?'bebendo':e[0]==='Comer'?'comendo':'usando',e[1],()=>{if((player.kit[id]||0)<=0)return;player.kit[id]--;if(V8.acertaLevas)V8.acertaLevas();
      e[3]();T.ult[id]=hoje();if(e[2]){somaTox(e[2]);const t=tox();if(t>=90){player.hp=Math.max(1,player.hp-15);player.hunger=Math.max(0,player.hunger-20);setTimeout(()=>fe('Erva demais no sangue. O corpo inteiro protesta, e a vista escurece.'),2200);}else if(t>=60){player.hunger=Math.max(0,player.hunger-12);setTimeout(()=>fe('O estômago revira. Já é erva demais para estes dias.'),2200);}}});}];};
  /* ficha: o que faz e o cuidado, em palavras (só prepara quem aprendeu, então quem tem sabe) */
  const _fi=V8.ficha;V8.ficha=function(it){const h=_fi(it),id=it.k&&it.k.slice(2),e=it.k&&it.k.startsWith('k:')&&E[id];if(!e)return h;return h.replace('</dl>','<dt>Faz</dt><dd>'+e[5]+'</dd><dt>Cuidado</dt><dd>'+e[4]+'</dd></dl>');};
  /* guardar */
  const _se=V8.saveExtra;V8.saveExtra=()=>({...(_se?_se():{}),tox:{v:tox(),t:hoje(),ult:{...T.ult}}});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{if(_ax)_ax(v);const q=v&&v.tox||{};T.v=Number.isFinite(+q.v)?clamp(+q.v,0,200):0;T.t=Number.isFinite(+q.t)?+q.t:0;T.ult={};for(const k in q.ult||{})if(E[k]&&Number.isFinite(+q.ult[k]))T.ult[k]=+q.ult[k];};
}
