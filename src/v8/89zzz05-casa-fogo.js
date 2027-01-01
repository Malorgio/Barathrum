/* ---------- V8.89zzz5 — CASA, FOGO, ACAMPAMENTO E LUME (bugs 29/12) ----------
   Dentro de casa/estalagem: arma e escudo guardados, chuva não molha, frio cede.
   Lareira da Estalagem da Passagem e acampamento da tenda dão Secar/Aquecer.
   Sem objeto, fonte ou interface nova: só estado e as ações que já existem. */
casaFogo:{
  const hyp=Math.hypot,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
  const MASMORRA=/^(cripta|mina|masmorra|catedral|lumia)/;
  const dentro=()=>{const z=player.zone||'';
    if(MASMORRA.test(z))return false;
    if(z==='salasnevoeiro'||z==='taverna'||z==='cabana'||z.startsWith('casa'))return true;
    if(z!=='vila')return false;
    try{return !!(V8.dentro||(V8.dentroDeCasa&&V8.dentroDeCasa())||(V8.casaCidadeAqui&&V8.casaCidadeAqui()));}catch(e){return false;}};
  /* acampamento: ponto de estado, sem modelo novo. A tenda arma; 2 lenhas acendem. */
  let camp=null;
  const noCamp=()=>!!(camp&&camp.fogo&&player.zone==='vila'&&hyp(player.pos.x-camp.x,player.pos.z-camp.z)<4.2);
  const naTenda=()=>!!(camp&&player.zone==='vila'&&hyp(player.pos.x-camp.x,player.pos.z-camp.z)<4.2);
  const lareira=()=>player.zone==='salasnevoeiro'&&hyp(player.pos.x-(1900+70-5.4),player.pos.z-(-420-10+.1))<3.2;
  const fogo=()=>lareira()||noCamp()||(player.zone==='vila'&&V8.pertoFogo&&!!V8.pertoFogo());

  /* som de mãos esfregando: trava definitiva. Só a ação Aquecer-se, com o jogo
     iniciado e fogo perto, pode chamar. Frio, abertura, menu e recarregar nunca chamam. */
  let maosAte=0,maosNos=[],maosVigia=0,aquecendoAte=0;
  const paraMaos=motivo=>{if(maosVigia){clearInterval(maosVigia);maosVigia=0;}
    if(maosNos.length)console.log('maos: parou ('+motivo+')');
    for(const n of maosNos){try{n.stop();}catch(e){}}maosNos=[];maosAte=0;};
  const maos=origem=>{try{const ac=typeof audioCtx!=='undefined'&&audioCtx,agora=performance.now();
    if(origem!=='aquecer-se'||!started||player.dead||!fogo()||agora>aquecendoAte){
      console.log('maos: bloqueado origem='+(origem||'nenhuma')+' iniciado='+!!started+' fogo='+!!fogo());return;}
    if(!ac||agora<maosAte)return;maosAte=agora+4200;console.log('maos: tocando so no Aquecer-se junto ao fogo');
    const t0=ac.currentTime,len=ac.sampleRate*.45,buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
    for(let k=0;k<7;k++){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),t=t0+k*.55;
      s.buffer=buf;f.type='bandpass';f.Q.value=1.1;f.frequency.setValueAtTime(k%2?900:1500,t);
      f.frequency.exponentialRampToValueAtTime(k%2?1600:850,t+.4);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.12);g.gain.linearRampToValueAtTime(0,t+.45);
      s.connect(f);f.connect(g);g.connect(ac.destination);s.start(t);maosNos.push(s);}
    maosVigia=setInterval(()=>{if(started&&!player.dead&&fogo()&&performance.now()<maosAte&&performance.now()<=aquecendoAte)return;paraMaos(!fogo()?'saiu do fogo':'fim do Aquecer-se');},100);}catch(e){}};
  const aquecer=()=>{if(!started||player.dead||!fogo()){console.log('maos: bloqueado, Aquecer-se sem fogo ou fora do jogo');return;}aquecendoAte=performance.now()+4500;maos('aquecer-se');V8.faz('aquecendo as mãos',4,()=>{player.cold=Math.max(0,player.cold-45);player.wet=Math.max(0,player.wet-30);flashPrompt('A mão volta a ser sua, dedo por dedo.');});};
  const secar=()=>{if(!fogo())return;V8.faz('secando a roupa',5,()=>{player.wet=0;player.cold=Math.max(0,player.cold-15);flashPrompt('O pano estala de seco.');});};

  /* 1) lareira da estalagem: uma interação no fogão da sopa, rótulo pelo estado */
  try{const it=addInteract('salasnevoeiro',1900+70-5.4,-420-10+.1,2.4,'Aquecer-se na lareira',()=>{if(player.wet>40)secar();else aquecer();});
    Object.defineProperty(it,'label',{get:()=>player.wet>40?'Secar roupa na lareira':'Aquecer-se na lareira',configurable:true});}catch(e){}

  /* 11) quarto da estalagem: a saída é o 'Descer ao salão' original, incondicional,
        agora na porta (x=+1,52), sem duplicata no meio da parede */

  /* 2) dentro: arma e escudo guardados já; tecla, ataque e aparo não sacam */
  const A=V8.arma;
  const guarda=()=>{if(!A)return;A.st='guardada';A.alvo=0;A.u=0;A.fora=true;A.ped=null;};
  if(A){const _t=A.troca,_s=A.sacar;
    A.troca=function(){if(dentro()){guarda();return;}return _t.apply(this,arguments);};
    A.sacar=function(){if(dentro()){guarda();return;}return _s.apply(this,arguments);};}
  try{const _ta=tryAttack;tryAttack=function(){if(dentro()){guarda();return;}return _ta.apply(this,arguments);};}catch(e){}
  try{const _tp=tryParry;tryParry=function(){if(dentro()){guarda();return;}return _tp.apply(this,arguments);};}catch(e){}

  /* 3+10) chuva não molha dentro; frio reduz sozinho em ambiente fechado (masmorra fora) */
  try{const _us=updateSurvival;updateSurvival=function(dt){const w0=player.wet,c0=player.cold;_us(dt);
    if(!started||player.dead||!(dt>0))return;
    if(dentro()){if(!player.swimming&&!(V8.agua&&V8.agua.aqui&&V8.agua.aqui()))player.wet=Math.min(player.wet,w0);
      player.cold=Math.max(0,Math.min(player.cold,c0)-dt*1.1);}
    if(naTenda()){if(!player.swimming)player.wet=Math.min(player.wet,w0);if(noCamp()&&!player.swimming)player.wet=Math.max(0,Math.min(player.wet,w0)-dt*2.2);
      player.cold=Math.max(0,Math.min(player.cold,c0)-dt*1.6);}};}catch(e){}

  /* 4) Trocar de roupa: só molhado grave, janela curta, volta minutos depois */
  let roupaAte=0,roupaVolta=0;
  const roupaOk=now=>{if(player.wet<=75){roupaAte=0;roupaVolta=0;return false;}
    if(!roupaAte&&now>=roupaVolta){roupaAte=now+6;roupaVolta=now+180;}
    if(now<roupaAte)return true;if(now>=roupaVolta)roupaAte=0;return false;};

  /* 5) Aquecer-se da urgência ganha o som das mãos; lareira/acampamento entram na lista */
  const mexeLista=now=>{const L=V8.menuE&&V8.menuE.lista&&V8.menuE.lista();if(!Array.isArray(L))return;
    for(let i=L.length-1;i>=0;i--){if(L[i].txt==='Trocar de roupa'&&!roupaOk(now))L.splice(i,1);}
    for(const q of L)if(q.txt==='Aquecer-se'&&!q._maos){q._maos=1;const f=q.fn;q.fn=()=>{if(!started||player.dead||!fogo()){console.log('maos: bloqueado, Aquecer-se longe do fogo');return;}aquecendoAte=performance.now()+4500;maos('aquecer-se');f();};}
    if(fogo()&&(lareira()||noCamp())){
      if(player.wet>40&&!L.some(q=>q.txt==='Secar-se'||q.txt==='Secar roupa'))L.push({u:60,txt:'Secar roupa',fn:secar});
      if(player.cold>20&&!L.some(q=>q.txt==='Aquecer-se'))L.push({u:62,txt:'Aquecer-se',fn:aquecer,_maos:1});
      L.sort((a,b)=>a.u-b.u);}};

  /* 6) andar/correr 15% mais lentos na base: corta 15% do deslocamento a pé
        (andar 4 -> 3,4; correr 6,5 -> 5,525, antes de qualquer progressão) */
  /* 7) Lume: redução 12/30/80/220 removida no balanceamento 30/12 (fixo 40/110/320/950 na ficha) */

  /* 8+9) item Tenda: reusa modelo/ícone do linho; usar arma o acampamento */
  try{const IT=V8.ITENS;
    if(IT&&!IT['k:st_tenda']){player.kit=player.kit||{};player.kit.st_tenda=player.kit.st_tenda||0;
      KIT_KG.st_tenda=3.2;KIT_NAME.st_tenda='Tenda';
      IT['k:st_tenda']=[[()=>player.kit.st_tenda||0,v=>{player.kit.st_tenda=v;}],'Tenda','ofício',[1,1],1,0,120,'Lona, corda e duas hastes. Cheira a fumaça de outros invernos.'];
      const de='k:div_linho',F=V8.estudio&&V8.estudio.FAB;
      if(V8.MO&&V8.MO[de])V8.MO['k:st_tenda']=V8.MO[de];
      if(V8.coisas&&V8.coisas.de&&V8.coisas.de[de])V8.coisas.de['k:st_tenda']=V8.coisas.de[de];
      if(F&&F[de])F['k:st_tenda']=F[de];
      const _u=V8.usoExtra;V8.usoExtra=k=>{if(k!=='k:st_tenda')return _u(k);
        return['Armar acampamento',()=>{if(player.zone!=='vila'||dentro())return flashPrompt('Aqui não se arma tenda.');
          if(noCamp())return flashPrompt('O acampamento já está armado aqui.');
          V8.faz('armando a tenda',5,()=>{const lenha=V8.conta?V8.conta('g:lenha'):0;
            if(lenha>=2&&V8.tiraItem)V8.tiraItem({k:'g:lenha',est:''},2);
            camp={x:player.pos.x,z:player.pos.z,fogo:lenha>=2};
            flashPrompt(camp.fogo?'Tenda armada e fogo aceso. Aqui seca e aquece.':'Tenda armada, sem fogo. Faltam 2 lenhas para aquecer e secar.');
            saveGame&&saveGame();});}];};
      for(const id of['feirante','hrtorild']){const q=V8.LOJAS&&V8.LOJAS[id]&&V8.LOJAS[id][3];
        if(q&&!q.some(e=>(Array.isArray(e)?e[0]:e)==='k:st_tenda'))q.push(['k:st_tenda',1]);}
    }}catch(e){console.warn('tenda',e);}

  /* guardar acampamento e tenda */
  try{const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),camp:camp?{x:+camp.x.toFixed(1),z:+camp.z.toFixed(1),fogo:camp.fogo?1:0}:null,tenda:player.kit&&player.kit.st_tenda||0});
    const _ax=V8.applyExtra;V8.applyExtra=v=>{_ax(v);const q=v&&v.camp;
      camp=q&&Number.isFinite(+q.x)&&Number.isFinite(+q.z)?{x:+q.x,z:+q.z,fogo:!!q.fogo}:null;
      if(player.kit&&v&&Number.isFinite(+v.tenda))player.kit.st_tenda=cl(Math.floor(+v.tenda),0,9);};}catch(e){}

  let agora=0;
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);if(!started||player.dead||!(dt>0))return;agora+=dt;
    if(dentro())guarda();
    /* velocidade base a pé: sem rolar, nadar, montar ou cair */
    const v=hyp(player.vel.x,player.vel.z);
    if(v>.2&&v<9&&player.rollT<=0&&!player.swimming&&!(V8.montado&&V8.montado())&&!(V8.pulo>.05)){
      player.pos.x-=player.vel.x*dt*.15;player.pos.z-=player.vel.z*dt*.15;}
    mexeLista(agora);};
  V8.casaFogo={dentro,lareira,noCamp,fogo,aquecer,secar,paraMaos,camp:()=>camp};
  console.log('maos: trava ativa, so Aquecer-se junto ao fogo');
}
