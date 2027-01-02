/* ---------- AS VIDAS: MAIS DE UM PERSONAGEM (menu principal, 25/12/2026) ----------
   O save de quem se joga continua onde sempre esteve (barathrum-save-v1), no mesmo formato: save antigo abre como antes.
   Começar outra vida não apaga a anterior: ela vai para uma lista à parte, e Carregar troca uma pela outra.
   O tempo jogado conta daqui em diante; em save antigo começa do zero. */
{
  const CH='barathrum-vidas-v1',le=k=>localStorage.getItem(k),poe=(k,v)=>localStorage.setItem(k,v);
  const novoId=()=>Date.now().toString(36)+(Math.random()*1296|0).toString(36);
  let id=novoId(),tempo=0;
  setInterval(()=>{if(started&&!V8.pausa&&!player.dead&&document.visibilityState==='visible')tempo++;},1000);
  const _sg=saveGame;saveGame=function(){const ok=_sg.apply(this,arguments);if(ok)try{const d=JSON.parse(le(SAVE_KEY));d.vida=id;d.tempo=tempo;poe(SAVE_KEY,JSON.stringify(d));}catch(e){console.warn('vidas',e);}return ok;};
  const _as=applySave;applySave=function(d){const r=_as.apply(this,arguments);id=d.vida||novoId();tempo=+d.tempo||0;return r;};
  const lista=()=>{try{const L=JSON.parse(le(CH)||'[]');return Array.isArray(L)?L.filter(e=>e&&e.id&&typeof e.raw==='string'):[];}catch(e){return[];}};
  const dado=raw=>{try{const r=validateSaveData(JSON.parse(raw));return r.save||null;}catch(e){return null;}};
  /* a de agora, pronta para a lista */
  const atual=()=>{const d=readSave();if(!d)return null;const v=d.vida||'antiga-'+(d.at||0);if(!d.vida)d.vida=v;return{id:v,at:d.at||0,raw:JSON.stringify(d),escudo:le('barathrum-shield')||''};};
  /* guarda a de agora na lista. Se não couber, avisa e não perde nada */
  const guarda=()=>{const a=atual();if(!a)return true;try{poe(CH,JSON.stringify([a,...lista().filter(e=>e.id!==a.id)]));return true;}catch(e){return false;}};
  const _cs=clearSave;clearSave=function(){if(!guarda())return;_cs();id=novoId();tempo=0;};
  const _fi=finishImport;finishImport=function(s){if(!guarda()){showSaveMsg('Não há espaço para mais uma vida. Nada foi trocado.',true);return false;}
    /* a mesma vida que volta de um arquivo toma o lugar dela na lista */const r=_fi(s);if(r&&s.vida)try{poe(CH,JSON.stringify(lista().filter(e=>e.id!==s.vida)));}catch(e){}return r;};
  function troca(q){const L=lista(),e=L.find(x=>x.id===q);if(!e||!dado(e.raw))return false;const a=atual();try{
      if(a&&a.id!==q)poe(CH,JSON.stringify([a,...L.filter(x=>x.id!==a.id)]));/* primeiro as duas na lista, depois a troca: um corte no meio não perde ninguém */
      poe(SAVE_KEY,e.raw);poe(CH,JSON.stringify(lista().filter(x=>x.id!==q)));
      if(e.escudo){poe('barathrum-shield',e.escudo);player.shieldType=e.escudo;V8.buildShield&&V8.buildShield(e.escudo);}return true;}catch(x){console.warn('vidas',x);return false;}}
  const horas=s=>s<60?'':s<3600?(s/60|0)+' min':(s/3600|0)+' h'+(s%3600>=60?' '+(s%3600/60|0)+' min':'');
  function diz(d){let t='';try{t=V8.quandoSave(d);}catch(e){}const lugar=t.split('. ').pop().replace(/\.$/,'').replace(/^(A|O|As|Os) /,a=>a.toLowerCase()),dia='dia '+((d.world||{}).gameDay||1),h=horas(+d.tempo||0),ap=d.v6&&d.v6.appearance||{};
    return{nome:(ap.name||ap.nome||'').trim()||'Sem nome',onde:[lugar,dia,h].filter(Boolean).join(', '),lugar:lugar.charAt(0).toUpperCase()+lugar.slice(1),dia,horas:h,nivel:(d.player||{}).level||1};}
  /* ---- a tela Carregar também apaga, duplica e recebe de arquivo. Nada disso mexe nos outros saves ---- */
  let ultima=null;/* a última apagada, até o jogo fechar */
  const acha=q=>{const a=atual();return a&&a.id===q?a:lista().find(e=>e.id===q)||null;};
  const entra=e=>{try{poe(CH,JSON.stringify([e,...lista().filter(x=>x.id!==e.id)]));return true;}catch(x){return false;}};
  function apaga(q){const a=atual(),e=acha(q);if(!e)return false;try{const L=lista().filter(x=>x.id!==q);poe(CH,JSON.stringify(L));if(a&&a.id===q){localStorage.removeItem(SAVE_KEY);const p=L.filter(x=>dado(x.raw)).sort((x,y)=>y.at-x.at)[0];if(p)troca(p.id);}ultima=e;return true;}catch(x){console.warn('vidas',x);return false;}}
  function desfaz(){const e=ultima;if(!e||!entra(e))return null;ultima=null;if(!atual())troca(e.id);return e.id;}
  const nova=(d,escudo)=>{const c=JSON.parse(JSON.stringify(d));c.vida=novoId();const e={id:c.vida,at:c.at||Date.now(),raw:JSON.stringify(c),escudo:escudo||''};if(!entra(e))return null;if(!atual())troca(e.id);return e.id;};
  const duplica=q=>{const e=acha(q),d=e&&dado(e.raw);return d?nova(d,e.escudo):null;};
  V8.personagens={guarda,troca,diz,apaga,desfaz,duplica,recebe:d=>nova(d,''),get ultima(){return ultima&&dado(ultima.raw);},get tempo(){return tempo;},todas(){const a=atual();return[...(a?[{...a,agora:true}]:[]),...lista().filter(e=>!a||e.id!==a.id).sort((x,y)=>y.at-x.at)].map(e=>({...e,d:dado(e.raw)})).filter(e=>e.d);}};
}
