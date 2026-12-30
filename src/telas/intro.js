/* INTRODUÇÃO E SOM DO TÍTULO (aprovada por Felipe em 24/12/2026; prévia e medidas em previas/introducao/ROTEIRO.md).
   Estúdio, logo na forja, lago e menu, com a marcha. A imagem é vídeo e o som corre no próprio relógio: os dois seguem mesmo com o código do jogo montando.
   Abertura toca sempre ao abrir ou recarregar: estúdio Malorgio, logo Barathrum aquecendo, lago e só então o menu. Enter, e só Enter, corta a espera.
   Usa os relógios de verdade do navegador, guardados aqui antes de carga.html trocar por uma fila. */
window.INTRO=(()=>{const W=window,raf=W.requestAnimationFrame.bind(W),st=W.setTimeout.bind(W),si=W.setInterval.bind(W),ci=W.clearInterval.bind(W),$=s=>document.querySelector(s),cg=$('#cg'),intro=$('#cg .in'),lago=$('#cg .la');
  /* segundos. O laço da música recomeça num ponto em que as duas voltas são idênticas */
  const T={menu:17.2,agua:13.2,ambiente:39.6,lA:48,lB:105.6},CH='barathrum-introducao';
  const le=k=>{try{return localStorage.getItem(k);}catch(e){return null;}},poe=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
  const parado=matchMedia('(prefers-reduced-motion:reduce)').matches,teste=/[?&](cena|foto|auto)=/.test(location.search);
  let volume=.85;try{volume=JSON.parse(le('barathrum-settings-v1')).volume??.85;}catch(e){}
  /* E: preto, intro, lago, saindo, fora */
  let E='preto',vista=le(CH)==='1',menu=false,nasce=null,pulou=false,erro=null;const avisos=[];
  const libera=()=>{if(menu)return;menu=true;console.log('abertura: menu liberado em '+intro.currentTime.toFixed(1)+'s estado='+E);for(const f of avisos)f();};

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
  const UI={foco:()=>bip('pedra',.10,{r:.86,lp:2600,d:.09}),/* pedra e ferro: o golpe de bigorna, abafado e curto, sobre a pedra */confirma:()=>{bip('ferro',.16,{r:.66,lp:2100,d:.34});bip('pedra',.12,{r:.7,lp:1800,d:.12});},volta:()=>bip('tabua',.22,{r:.8,lp:1800}),fim:()=>bip('final',.75,{r:.86})};
  const acorda=()=>{if(ac&&ac.state==='suspended'&&!document.hidden)ac.resume().then(()=>{if(!quer)return;const[de,,t0]=quer;toca(E==='intro'?intro.currentTime:de+(performance.now()-t0)/1000%T.ambiente,.6);if(E==='lago'||intro.currentTime>T.agua){cama();sopra(1,1);}}).catch(()=>{});};

  /* ---- a passagem: a névoa do lago sobe da água e fecha; depois abre sobre o que vem ---- */
  const po=$('#cgPedra'),pg=po.getContext('2d'),NW=192,NH=120,PI=pg.createImageData(NW,NH);let ruido=null,cheia=0;
  const sopro=()=>{const L=256,o=new Float32Array(L*L);let am=.5;for(let c=4;c<=64;c*=2){const g=Float32Array.from({length:c*c},Math.random);for(let y=0;y<L;y++)for(let x=0;x<L;x++){let u=x/L*c,v=y/L*c;const i=u|0,j=v|0;u-=i;v-=j;u*=u*(3-2*u);v*=v*(3-2*v);const a=j*c,b=(j+1)%c*c,k=(i+1)%c;o[y*L+x]+=am*((g[a+i]*(1-u)+g[a+k]*u)*(1-v)+(g[b+i]*(1-u)+g[b+k]*u)*v);}am*=.5;}ruido=o;};
  const pinta=(k,t)=>{cheia=k;if(!ruido)sopro();const d=PI.data,a=t*5|0,b=t*8|0;for(let y=0;y<NH;y++){const base=.26*(1-y/NH);for(let x=0;x<NW;x++){const i=(y*NW+x)*4,v=ruido[(y*2+a&255)*256+(x+b&255)]*.62+ruido[(y&255)*256+(x*2-b+512&255)]*.38,q=Math.min(1,Math.max(0,(k*1.75-v*.9-base)/.55)),c=.80+v*.34;d[i]=118*c;d[i+1]=128*c;d[i+2]=133*c;d[i+3]=255*q*q*(3-2*q);}}pg.putImageData(PI,0,0);po.style.visibility=k>0?'visible':'hidden';};
  let vento_=0;const nevoa=(para,ms)=>new Promise(f=>{const de=cheia,t0=performance.now(),eu=++vento_;let foi=false;const fim=()=>{if(!foi){foi=true;f();if(!para)pinta(0,0);}};st(fim,ms+1500);/* janela escondida: o quadro não vem */(function q(){if(eu!==vento_)return;const n=performance.now(),x=Math.min(1,(n-t0)/ms);pinta(de+(para-de)*(x*x*(3-2*x)),n/1000);if(x>=1)fim();/* fechada, ela continua andando até abrir */if(x<1||para)raf(q);})();});

  /* ---- a sequência ---- */
  const pronto=v=>new Promise(r=>v.readyState>=3?r():(v.addEventListener('canplay',r,{once:true}),v.addEventListener('error',r,{once:true}),st(r,6000)));
  /* o logo vivo acompanha os vídeos */
  const logo=()=>{try{if(E==='intro')LOGO.diz('intro',intro.currentTime,0,intro.paused?0:intro.playbackRate);else if(E==='lago')LOGO.diz('lago',intro.currentTime,lago.currentTime,lago.paused?0:1,parado);}catch(e){}};si(()=>{if(E==='lago')logo();},700);
  const noLago=()=>{E='lago';cg.classList.add('lago');logo();if(!parado)lago.play().catch(()=>{});};
  /* pular: o lago cobre em meio segundo, um tambor marca a passagem e a música cruza para o laço */
  function pula(){if(E!=='intro'||menu)return;pulou=true;UI.fim();toca(T.ambiente,1.4);cama();sopra(1,.8);noLago();st(()=>intro.pause(),600);libera();}
  function direto(motivo){console.log('abertura: direto ao lago, motivo='+(motivo||'sem video'));noLago();toca(T.ambiente,2.5);cama();sopra(1,1.2);libera();}
  let pa=false;/* a música manda: com o Mac pesado o vídeo pode ficar para trás, e então ele corre um pouco até alcançar */
  const acerta=()=>{if(!fonte||ac.state!=='running'||intro.seeking)return;const d=ac.currentTime-zero-intro.currentTime;I.maior=Math.max(I.maior||0,Math.abs(d));if(d>1.2&&intro.currentTime+d<36){intro.currentTime+=d+.12;intro.playbackRate=1;}else{const v=Math.abs(d)<.03?1:Math.min(1.25,Math.max(.8,1+d*.8));if(Math.abs(v-intro.playbackRate)>.01)intro.playbackRate=v;}};
  function anda(){if(E!=='intro')return;acerta();logo();const t=intro.currentTime;if(t>=T.agua&&!camas.length){cama();sopra(1,2.2);}if(t>=T.menu)libera();
raf(anda);}
  intro.addEventListener('ended',()=>{if(E!=='intro')return;E='lago';lago.play().catch(()=>{});cg.classList.add('corta','lago');logo();libera();poe(CH,'1');});
  let tentativasVideo=0;intro.addEventListener('error',()=>{if(E!=='intro'&&E!=='preto')return;erro='vídeo';console.log('abertura: erro de video, tentativa '+tentativasVideo);if(tentativasVideo<2&&E==='preto'){tentativasVideo++;st(()=>{try{intro.load();}catch(e){}},350);}else if(E==='preto')direto('erro de video');});
  async function comeca(){if(teste){E='fora';cg.classList.add('lago');libera();return;}
    liga();const vai=!!(intro.canPlayType('video/webm; codecs="vp9"')||intro.canPlayType('video/mp4; codecs="avc1.640028"'));
    console.log('abertura: comeca estado='+E+' video='+(vai?'webm/mp4':'sem codec')+' src='+(intro.currentSrc||intro.src));
    if(!vai)cg.classList.add('corta','lago');
    /* som e logo abrem em paralelo: nunca seguram o vídeo nem liberam o menu antes da hora */
    const som=(async()=>{try{await new Promise((ok,ruim)=>{const e=document.createElement('script');e.src=I.dados+'intro.js';e.onload=ok;e.onerror=()=>ruim(new Error('falta dados/intro.js'));document.head.appendChild(e);});const l=LOGO.abre();if(ac)await abre(['musica','pedra','ferro','final','tabua','agua','vento']);await l;
      if(E==='intro'){toca(intro.currentTime,0);if(intro.currentTime>=T.agua){cama();sopra(1,1);}}else if(E==='lago'){toca(T.ambiente,1.2);cama();sopra(1,1);}}catch(e){erro=e.message;console.warn('introdução: '+e.message);}})();
    if(!vai){await som;if(E==='preto')direto('sem codec de video');return;}
    for(let vez=0;vez<3&&E==='preto';vez++){await pronto(intro);if(E!=='preto')return;
      try{intro.muted=true;await intro.play();break;}catch(e){erro='vídeo: '+e.message;console.log('abertura: play recusado vez '+vez+' '+e.message);if(vez<2){tentativasVideo++;try{intro.load();}catch(_){}await new Promise(r=>st(r,350));}else{direto('play recusado');return;}}}
    if(E!=='preto')return;
    E='intro';nasce=performance.now()|0;cg.classList.remove('corta','lago');cg.classList.add('toca');console.log('abertura: tocando Malorgio e logo Barathrum, menu so aos '+T.menu+'s ou Enter');
    if(B.musica)toca(intro.currentTime,0);anda();}
  /* começar o jogo: a música cala, um tambor fecha e a névoa cobre. Quem chamou troca a cena por trás e chama chega() */
  async function sai(){if(E==='saindo'||E==='fora')return;E='saindo';poe(CH,'1');UI.fim();cala(.45);await nevoa(1,1500);intro.pause();lago.pause();E='fora';}
  const chega=()=>nevoa(0,1700).then(()=>po.remove());
  document.addEventListener('visibilitychange',()=>{if(teste||E==='fora'||E==='saindo')return;if(document.hidden){if(ac)ac.suspend();if(E==='intro')intro.pause();}else{if(ac)ac.resume();if(E==='intro')intro.play().catch(()=>{});}logo();});
  for(const t of['pointerdown','keydown'])W.addEventListener(t,acorda,true);
  const I={dados:'',T,ui:UI,comeca,sai,chega,avisa:f=>menu?f():avisos.push(f),
    /* carga.html entrega aqui o que ela tranca: devolve true enquanto a tecla for da introdução */
    tecla(e){if(!menu&&!e.repeat&&e.type==='keydown'&&(e.key==='Enter'||e.code==='Enter'||e.code==='NumpadEnter')){console.log('abertura: Enter cortou a espera, menu direto');if(E==='intro')pula();else if(E==='preto'){pulou=true;direto();}return true;}return!menu;},
    volume(v){volume=v;if(ac)mestre.gain.setTargetAtTime(nivel(),ac.currentTime,.04);},
    fecha(){E='fora';LOGO.fecha();poe(CH,'1');cala(.3);for(const v of[intro,lago]){v.pause();v.removeAttribute('src');v.load();}for(const k in B)delete B[k];},
    get menu(){return menu;},get estado(){return{E,menu,vista,pulou,nasce,erro,t:+intro.currentTime.toFixed(2),lago:+lago.currentTime.toFixed(2),som:ac&&ac.state,tSom:I.tSom,maior:I.maior&&Math.round(I.maior*1000),toca:!!fonte,desvio:ac&&fonte?Math.round((ac.currentTime-zero-intro.currentTime)*1000):null};}};
  return I;})();
