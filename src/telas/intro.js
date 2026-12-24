/* INTRODUÇÃO E SOM DO TÍTULO (aprovada por Felipe em 24/12/2026; prévia e medidas em previas/introducao/ROTEIRO.md).
   Estúdio, logo na forja, lago e menu, com a marcha. A imagem é vídeo e o som corre no próprio relógio: os dois seguem mesmo com o código do jogo montando.
   Primeira vez: passa inteira. Depois: qualquer tecla pula. Voltar ao título, recarregar ou pedir menos movimento: vai direto ao lago.
   Usa os relógios de verdade do navegador, guardados aqui antes de carga.html trocar por uma fila. */
window.INTRO=(()=>{const W=window,raf=W.requestAnimationFrame.bind(W),st=W.setTimeout.bind(W),si=W.setInterval.bind(W),ci=W.clearInterval.bind(W),$=s=>document.querySelector(s),cg=$('#cg'),intro=$('#cg .in'),lago=$('#cg .la');
  /* segundos. O laço da música recomeça num ponto em que as duas voltas são idênticas */
  const T={menu:17.2,agua:13.2,ambiente:39.6,lA:48,lB:105.6},CH='barathrum-introducao';
  const le=k=>{try{return localStorage.getItem(k);}catch(e){return null;}},poe=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
  const nav=(performance.getEntriesByType('navigation')[0]||{}).type,parado=matchMedia('(prefers-reduced-motion:reduce)').matches,teste=/[?&](cena|foto|auto)=/.test(location.search);
  let volume=.85;try{volume=JSON.parse(le('barathrum-settings-v1')).volume??.85;}catch(e){}
  /* E: preto, intro, lago, saindo, fora */
  let E='preto',vista=le(CH)==='1',menu=false,nasce=null,pulou=false,erro=null;const avisos=[];
  const libera=()=>{if(menu)return;menu=true;for(const f of avisos)f();};

  /* ---- som: tudo gravado ---- */
  let ac=null,mestre,mus,ar,ui,fonte=null,ganho=null,camas=[],zero=0,quer=null;const B={};
  const nivel=()=>Math.min(1,volume/.85);
  const liga=()=>{if(ac||teste)return;try{const t=performance.now();ac=W.__som=new(W.AudioContext||W.webkitAudioContext)();I.tSom=performance.now()-t|0;const g=(v,p)=>{const x=ac.createGain();x.gain.value=v;x.connect(p);return x;};mestre=g(nivel(),ac.destination);mus=g(1,mestre);ar=g(0,mestre);ui=g(1,mestre);}catch(e){erro='som: '+e.message;}};
  const abre=async L=>{await Promise.all(L.map(async k=>{const s=atob(W.__INTRO[k]),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);delete W.__INTRO[k];try{B[k]=await ac.decodeAudioData(u.buffer);}catch(e){/* um som com defeito não cala os outros */erro='som '+k;console.warn('introdução: '+k);}}));};
  const toca=(de,entra)=>{quer=null;if(!ac||!B.musica)return;/* no navegador o som só anda depois de um toque: guarda o pedido */if(ac.state!=='running'){quer=[de,entra,performance.now()];return;}
    if(fonte){const f=fonte;ganho.gain.setTargetAtTime(0,ac.currentTime,.22);f.stop(ac.currentTime+1.6);}const b=ac.createBufferSource(),g=ac.createGain();b.buffer=B.musica;b.loop=true;b.loopStart=T.lA;b.loopEnd=T.lB;g.gain.value=entra?0:1;if(entra)g.gain.linearRampToValueAtTime(1,ac.currentTime+entra);b.connect(g).connect(mus);b.start(0,de);fonte=b;ganho=g;zero=ac.currentTime-de;};
  const sopra=(v,s)=>{if(!ac)return;ar.gain.cancelScheduledValues(ac.currentTime);ar.gain.setTargetAtTime(v,ac.currentTime,s);};
  /* água e vento do lago, baixos sob a música; cada gravação cruza com ela mesma */
  const cama=()=>{if(camas.length||!ac||!B.agua||!B.vento)return;for(const[k,v,x]of[['agua',.30,1.2],['vento',.16,3]]){const L=B[k].duration-x,um=t=>{const b=ac.createBufferSource(),g=ac.createGain();b.buffer=B[k];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+x);g.gain.setValueAtTime(v,t+L);g.gain.linearRampToValueAtTime(0,t+L+x);b.connect(g).connect(ar);b.start(t);return t+L;};let p=um(ac.currentTime+.02);camas.push(si(()=>{if(p<ac.currentTime)p=ac.currentTime+.02;if(p-ac.currentTime<3.2)p=um(p);},500));}};
  const cala=s=>{quer=null;if(!ac)return;if(fonte){ganho.gain.cancelScheduledValues(ac.currentTime);ganho.gain.setTargetAtTime(0,ac.currentTime,s);const f=fonte;fonte=null;st(()=>{try{f.stop();}catch(e){}},s*6000);}sopra(0,s);st(()=>{camas.forEach(ci);camas=[];},s*6000);};
  const bip=(k,v,{r=1,lp=0,d=0}={})=>{if(!ac||!B[k]||ac.state!=='running')return;const b=ac.createBufferSource(),e=ac.createGain();b.buffer=B[k];b.playbackRate.value=r*(.985+.03*Math.random());e.gain.value=v;let u=b;if(lp){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;b.connect(f);u=f;}u.connect(e).connect(ui);b.start();if(d){e.gain.setTargetAtTime(0,ac.currentTime+d,.05);b.stop(ac.currentTime+d+.4);}};
  const UI={foco:()=>bip('pedra',.10,{r:.86,lp:2600,d:.09}),confirma:()=>bip('abafado',.42,{r:.92}),volta:()=>bip('tabua',.22,{r:.8,lp:1800}),fim:()=>bip('final',.75,{r:.86})};
  const acorda=()=>{if(ac&&ac.state==='suspended'&&!document.hidden)ac.resume().then(()=>{if(!quer)return;const[de,,t0]=quer;toca(E==='intro'?intro.currentTime:de+(performance.now()-t0)/1000%T.ambiente,.6);if(E==='lago'||intro.currentTime>T.agua){cama();sopra(1,1);}}).catch(()=>{});};

  /* ---- a passagem: a sombra entra pelas fendas da rocha ---- */
  const po=$('#cgPedra'),pg=po.getContext('2d'),PI=pg.createImageData(384,240);let rocha=null,sombra=0;
  const talha=()=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=384;c.height=240;const g=c.getContext('2d',{willReadFrequently:true});g.filter='blur(.6px)';g.drawImage(i,0,0,i.width,i.height*.625,0,0,384,240);const d=g.getImageData(0,0,384,240).data,h=[];for(let k=0;k<d.length;k+=4)h.push(d[k]*.3+d[k+1]*.59+d[k+2]*.11);const o=[...h].sort((a,b)=>a-b),a=o[o.length*.03|0],z=o[o.length*.97|0];rocha=Float32Array.from(h,v=>Math.min(1,Math.max(0,(v-a)/(z-a))));};i.src='data:image/jpeg;base64,'+W.__INTRO.rocha;delete W.__INTRO.rocha;};
  const pinta=k=>{sombra=k;const d=PI.data;for(let i=0;i<92160;i++)d[i*4+3]=255*Math.min(1,Math.max(0,(k*1.55-(rocha?rocha[i]:.5))/.55));pg.putImageData(PI,0,0);po.style.visibility=k>0?'visible':'hidden';};
  const pedra=(para,ms)=>new Promise(f=>{const de=sombra,t0=performance.now();let foi=false;const fim=()=>{if(!foi){foi=true;pinta(para);f();}};st(fim,ms+1500);/* janela escondida: o quadro não vem */(function q(){if(foi)return;const x=Math.min(1,(performance.now()-t0)/ms);pinta(de+(para-de)*(x*x*(3-2*x)));x<1?raf(q):fim();})();});

  /* ---- a sequência ---- */
  const pronto=v=>new Promise(r=>v.readyState>=3?r():(v.addEventListener('canplay',r,{once:true}),v.addEventListener('error',r,{once:true}),st(r,6000)));
  /* o logo vivo acompanha os vídeos */
  const logo=()=>{if(E==='intro')LOGO.diz('intro',intro.currentTime,0,intro.paused?0:intro.playbackRate);else if(E==='lago')LOGO.diz('lago',intro.currentTime,lago.currentTime,lago.paused?0:1,parado);};si(()=>{if(E==='lago')logo();},700);
  const noLago=()=>{E='lago';cg.classList.add('lago');logo();if(!parado)lago.play().catch(()=>{});};
  /* pular: o lago cobre em meio segundo, um tambor marca a passagem e a música cruza para o laço */
  function pula(){if(E!=='intro'||menu)return;pulou=true;UI.fim();toca(T.ambiente,1.4);cama();sopra(1,.8);noLago();st(()=>intro.pause(),600);libera();}
  function direto(){noLago();toca(T.ambiente,2.5);cama();sopra(1,1.2);libera();}
  let pa=false;/* a música manda: com o Mac pesado o vídeo pode ficar para trás, e então ele corre um pouco até alcançar */
  const acerta=()=>{if(!fonte||ac.state!=='running'||intro.seeking)return;const d=ac.currentTime-zero-intro.currentTime;I.maior=Math.max(I.maior||0,Math.abs(d));if(d>1.2&&intro.currentTime+d<36){intro.currentTime+=d+.12;intro.playbackRate=1;}else{const v=Math.abs(d)<.03?1:Math.min(1.25,Math.max(.8,1+d*.8));if(Math.abs(v-intro.playbackRate)>.01)intro.playbackRate=v;}};
  function anda(){if(E!=='intro')return;acerta();logo();const t=intro.currentTime;if(t>=T.agua&&!camas.length){cama();sopra(1,2.2);}if(t>=T.menu)libera();
    if(vista&&!menu){const p=[...navigator.getGamepads()].some(g=>g&&g.buttons.some(b=>b.pressed));if(p&&!pa)pula();pa=p;}raf(anda);}
  intro.addEventListener('ended',()=>{if(E!=='intro')return;E='lago';lago.play().catch(()=>{});cg.classList.add('corta','lago');logo();libera();poe(CH,'1');});
  intro.addEventListener('error',()=>{if(E==='intro'||E==='preto'){erro='vídeo';direto();}});
  async function comeca(){if(teste){E='fora';cg.classList.add('lago');libera();return;}
    liga();const vai=!parado&&nav!=='reload'&&intro.canPlayType('video/mp4');
    if(!vai)cg.classList.add('corta','lago');/* a foto do lago já na tela enquanto o som abre */
    try{await new Promise((ok,ruim)=>{const e=document.createElement('script');e.src=I.dados+'intro.js';e.onload=ok;e.onerror=()=>ruim(new Error('falta dados/intro.js'));document.head.appendChild(e);});talha();const l=LOGO.abre();if(ac)await abre(['musica','pedra','abafado','final','tabua','agua','vento']);await l;}catch(e){erro=e.message;console.warn('introdução: '+e.message);}
    if(E==='fora'||E==='saindo')return;if(!vai||erro==='vídeo'){direto();return;}
    await pronto(intro);if(E!=='preto')return;try{await intro.play();}catch(e){erro='vídeo: '+e.message;direto();return;}
    E='intro';nasce=performance.now()|0;cg.classList.add('toca');toca(intro.currentTime,0);anda();}
  /* começar o jogo: a música cala, um tambor fecha e a pedra cobre. Quem chamou troca a cena por trás e chama chega() */
  async function sai(){if(E==='saindo'||E==='fora')return;E='saindo';poe(CH,'1');UI.fim();cala(.45);await pedra(1,1400);intro.pause();lago.pause();E='fora';}
  const chega=()=>pedra(0,1600).then(()=>po.remove());
  document.addEventListener('visibilitychange',()=>{if(teste||E==='fora'||E==='saindo')return;if(document.hidden){if(ac)ac.suspend();if(E==='intro')intro.pause();}else{if(ac)ac.resume();if(E==='intro')intro.play().catch(()=>{});}logo();});
  for(const t of['pointerdown','keydown'])W.addEventListener(t,acorda,true);
  const I={dados:'',T,ui:UI,comeca,sai,chega,avisa:f=>menu?f():avisos.push(f),
    /* carga.html entrega aqui o que ela tranca: devolve true enquanto a tecla for da introdução */
    tecla(e){if(E==='intro'&&!menu&&vista&&!e.repeat&&(e.type==='keydown'||e.type==='pointerdown'))pula();return!menu;},
    volume(v){volume=v;if(ac)mestre.gain.setTargetAtTime(nivel(),ac.currentTime,.04);},
    fecha(){E='fora';LOGO.fecha();poe(CH,'1');cala(.3);for(const v of[intro,lago]){v.pause();v.removeAttribute('src');v.load();}for(const k in B)delete B[k];},
    get menu(){return menu;},get estado(){return{E,menu,vista,pulou,nasce,erro,t:+intro.currentTime.toFixed(2),lago:+lago.currentTime.toFixed(2),som:ac&&ac.state,tSom:I.tSom,maior:I.maior&&Math.round(I.maior*1000),toca:!!fonte,desvio:ac&&fonte?Math.round((ac.currentTime-zero-intro.currentTime)*1000):null};}};
  return I;})();
