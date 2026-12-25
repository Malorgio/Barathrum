/* ---------- V8.60e — EUROPA ESQUECIDA: O QUE SE ACHA E O QUE SE DECIDE ----------
   Quatro lugares têm uma escolha, uma vez só, guardada no save. As recompensas que pedem gente (cama, sopa, trabalho) esperam os moradores. */
{
  const E=V8.europa,F=E.feito=new Set(),fe=t=>flashPrompt(t);
  const leva=(id,k,n,car,diz)=>()=>{if(!V8.temLugar(k,n))return fe('Não cabe. A mochila está cheia.');F.add(id);V8.dar(k,n);if(car)addKarma(car);fe(diz);},deixa=(id,car,diz)=>()=>{F.add(id);if(car)addKarma(car);fe(diz);};
  const A={
    'turfa|Olhar o corte':(id,h,s)=>[h,s+' No peito, um broche com uma pedra de âmbar.',[['Arrancar o âmbar',leva(id,'k:div_ambar',1,-2,'A pedra sai morna. A mão dele parece mais fechada.')],['Cobrir de turfa outra vez',deixa(id,2,'Você devolve a terra. O brejo se cala um pouco.')],['Deixar como está']]],
    'oratorio|Olhar a porta':(id,h,s)=>[h,s+' No degrau, um barquinho de madeira, talhado para pedir uma volta.',[['Levar o barquinho',leva(id,'k:div_brinquedoMadeira',1,-1,'Leve demais para o que pedia.')],['Pôr o barquinho de pé',deixa(id,1,'De proa para o lago.')],['Deixar como está']]],
    'horreos|Ler o nome riscado':(id,h,s)=>[h,s,[['Levar um saco de grão',leva(id,'k:div_sacoGrao',1,-2,'Ninguém gritou. É isso que incomoda.')],['Deixar como está']]],
    'anel|Olhar o chão':(id,h,s)=>[h,s,[['Recolher os pregos',leva(id,'k:con_pregos',2,0,'Ainda servem. Quem os fez sabia do ofício.')],['Deixar como está']]]};
  E.acha=(l,t,h,s)=>{const id=l+'|'+t;if(!A[id])return false;if(F.has(id)){showDialogue(h,l==='turfa'?'A turfa já se fechou por cima.':l==='anel'?'Só os furos na terra, na linha de uma casa.':s);return true;}const[a,b,c]=A[id](id,h,s);openChoice(a,b,c,{social:1});return true;};
  {const _p=V8.paraSave;if(_p)V8.paraSave=function(...a){const o=_p(...a)||{};o.europa=[...F];return o;};
   const _as=applySave;applySave=function(d){_as(d);F.clear();for(const q of d&&d.v8&&Array.isArray(d.v8.europa)?d.v8.europa:[])if(A[q])F.add(q);};}
}
