/* ---------- A ÁGUA GELA, A NEVE DERRETE ----------
   Na serra branca, a céu aberto e longe do fogo, a água da vasilha gela em três horas e pode rachar um odre.
   Pele nas costas segura: o cantil vai por baixo dela. O fogo devolve a água, e junto dele a neve vira gole limpo. */
gelo:{
  const A=V8.agua,ODRE='con_odre',CAN='con_caneca',fe=t=>flashPrompt(t);if(!A||!V8.relevo){console.warn('gelo sem água');break gelo;}
  const S=A.gelo={h:0,duro:0,HORAS:3};let ant=null,tq=0;
  const branca=S.branca=()=>player.zone==='vila'&&player.pos.z<-1500&&V8.relevo.peso('gelo',player.pos.x,player.pos.z)>.55,quente=()=>!!(V8.fogoDe&&player.zone==='vila'&&V8.fogoDe(player.pos.x,player.pos.z,1)),rapido=()=>(player.kit[CAN]||0)>0;
  const abrigado=()=>!!(player.terrain&&player.terrain.shelter)||V8.eq&&V8.eq.costas==='capaPele';
  const passa=S.passa=h=>{if(!(player.water>0)){S.h=0;S.duro=0;return;}if(S.duro)return;if(!branca()||quente()||abrigado()){S.h=Math.max(0,S.h-h*2);return;}
    S.h+=h;if(S.h<S.HORAS)return;S.duro=1;S.h=0;const cheio=player.water>=A.cabe()-1&&(player.kit[ODRE]||0)>0;
    if(cheio&&Math.random()<.35){player.kit[ODRE]--;A.odres=player.kit[ODRE];player.water=Math.min(player.water,A.cabe());return fe('O odre rachou de cima a baixo. O resto da água é pedra.');}fe('A água gelou no cantil. Não sai nem uma gota.');};
  const _us=updateSurvival;updateSurvival=function(dt){_us(dt);if(!started||player.dead)return;const a=V8.agoraR()*24/* horas no ritmo do dia antigo (05b) */,d=ant===null?0:a-ant;if(ant===null){ant=a;return;}if((tq+=dt)<1)return;tq=0;ant=a;if(d>0)passa(Math.min(d,12));};
  const _co=consume;consume=function(k){if(k==='water'&&S.duro&&player.water>0&&started&&!player.dead)return fe('Gelo. Precisa de fogo.');return _co(k);};
  /* o fogo: primeiro a água de volta, depois a neve */
  const I1={label:'',fn:null},_ni=nearestInteract;nearestInteract=function(){const b=_ni();if(b&&b.label!=='Ferver a água'||!started||player.dead||V8.fazendo()||player.zone!=='vila')return b;
    if(S.duro&&player.water>0&&quente()){I1.label='Descongelar a água';I1.fn=()=>V8.faz('descongelando',4,()=>{if(!quente())return fe('O fogo ficou para trás.');S.duro=0;S.h=0;fe('O cantil estala e volta a pesar para um lado só.');});return I1;}
    if(b||S.duro||player.water>=A.cabe()||!branca()||!quente())return b;
    I1.label='Derreter neve';I1.fn=()=>V8.faz('derretendo neve',rapido()?4:8,()=>{if(!quente())return fe('O fogo ficou para trás.');const n=Math.min(A.cabe()-player.water,rapido()?2:1);if(n<=0)return;player.water+=n;fe(rapido()?'Uma caneca de neve dá dois goles.':'Muita neve, pouca água.');});return I1;};
  /* gelada, a água não se junta a outra */
  const _po=A.poco;A.poco=f=>S.duro&&player.water>0?fe('O cantil é um bloco de gelo. Fogo primeiro.'):_po(f);
  const _fi=V8.ficha;V8.ficha=it=>{const h=_fi(it);return S.duro&&it.k==='c:water'?h.replace('</dl>','<dt>Estado</dt><dd>gelada</dd></dl>'):h;};
  /* a caneca de estanho bate no cinto */
  if(V8.camada){const o=V8.camada.ruido;V8.camada.ruido=()=>Math.max(o(),rapido()&&Math.hypot(player.vel.x,player.vel.z)>5?1:0);}
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),aguaGelo:{h:+S.h.toFixed(2),d:S.duro}});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{_ax(v);const g=v&&v.aguaGelo||{};S.h=+g.h>0?Math.min(3,+g.h):0;S.duro=g.d?1:0;ant=null;};
}
