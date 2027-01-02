/* ---------- V8.89zz3e — A ENTRADA NUMA TERRA NOVA ----------
   Pedido de Felipe, 31/12/2026: som épico junto do nome da região, para que explorar dê gosto.
   Dentro da direção de áudio: só nota gravada. São as 28 notas da música rara (VCSL, CC0) e quatro gravações que já estavam no jogo
   (sino, trovão, vento, sussurro, todas CC0). Nada foi baixado e nada é sintetizado; o grande vem de muita pele junta, corda dobrada e sala funda.
   Um mesmo gesto em todas: a batida cai com o nome, um motivo sobe (ou desce) por cima do didgeridoo e a segunda batida fecha.
   Nove terras, dois caminhos de notas em cada uma, e o tempo de cada toque nunca é o mesmo.
   Primeira vez na vida do personagem: inteiro, uns oito segundos, e o save guarda. De volta depois de oito minutos fora: só pele e uma corda.
   Andar em cima da divisa: nada. Em luta: nada, e a terra continua por descobrir. */
descoberta:{
  const D=V8.descoberta={achadas:new Set(),toca:null,ultima:'',tocadas:[],erro:'',nivel:.45};/* nivel: medido para a batida ficar logo abaixo de um golpe */if(SOM_ANTIGO)break descoberta;
  const R=Math.random,sorte=L=>L[R()*L.length|0],alt=(alvo,de)=>Math.pow(2,(alvo-de)/12);

  /* ================= AS NOTAS =================
     Altura que se ouve, medida em cada gravação (60 = dó central). O saltério e a flauta soam uma oitava acima do nome do arquivo. */
  const ARC={arcadaAs3:70,arcadaC4:72,arcadaD4:74,arcadaE4:76,arcadaFs4:78,arcadaGs4:80},FLA={flautaC3:60,flautaD3:62,flautaE3:64,flautaFs3:66,flautaGs3:68,flautaC4:72},DID={didge1:37.04,didge3:36.95,didge4:36.95};
  const perto=(F,m,lo,hi)=>{const L=Object.keys(F).map(k=>[k,alt(m,F[k])]).filter(q=>q[1]>=lo&&q[1]<=hi);return L.length?L.sort((a,b)=>Math.abs(Math.log(a[1]/.7))-Math.abs(Math.log(b[1]/.7))):Object.keys(F).map(k=>[k,alt(m,F[k])]).sort((a,b)=>Math.abs(Math.log(a[1]))-Math.abs(Math.log(b[1])));};
  /* cada toque: {t tempo, k gravação, r altura, v volume, lp corte de agudo, pan lado, en entrada, du quanto dura, sai saída, de de onde começa, eco quanto vai para a sala} */
  const corda=(t,m,v=.2,du=2.6,o={})=>{/* naipe: três arcos na mesma nota, cada um de uma gravação, um pouco fora de hora e de afino */const L=perto(ARC,m,.2,1.1).slice(0,3),n=[];for(let i=0;i<3;i++){const q=L[i%L.length];n.push({t:t+i*.03+R()*.03,k:q[0],r:q[1]*(1+(i-1)*.0035),v:v*.74*(i?.8:1),lp:o.lp||2400,pan:[0,-.65,.65][i],en:o.en||.3,du,sai:o.sai||1.4,de:.9+R()*.3,eco:.9});}return n;};
  const flauta=(t,m,v=.12,du=2.2,o={})=>{const q=perto(FLA,m,.45,1.3)[0];return[{t,k:q[0],r:q[1],v,lp:o.lp||3000,pan:o.pan??.2,en:.12,du,sai:1,de:.15,eco:1.5}];};
  const didge=(t,v=.4,du=6)=>{const k=sorte(Object.keys(DID));return[{t,k,r:alt(37,DID[k]),v,lp:1500,pan:-.1,en:.35,du,sai:2.2,eco:.4},{t:t+.05,k:'didge1',r:alt(49,37.04)*.5*1.004,v:v*.5,lp:700,pan:.25,en:.6,du,sai:2.2,eco:.3}];};
  /* a batida grande: oito peles de tamanhos diferentes, abertas de um lado a outro, tocadas quase juntas. As graves dão o corpo; as do meio, o peso que caixa pequena também mostra; as finas, o estalo */
  const bate=(t,v=1)=>[{t,k:sorte(['pele1','pele2']),r:.5,v:.85*v,lp:900,pan:0,eco:.7},{t:t+.006+R()*.01,k:'pele1',r:.74,v:.8*v,lp:1800,pan:-.5,eco:.9},{t:t+.012+R()*.014,k:'pele2',r:.79,v:.8*v,lp:1800,pan:.5,eco:.9},
    {t:t+.018+R()*.016,k:'pele3',r:.9,v:.62*v,lp:2400,pan:-.8,eco:1},{t:t+.022+R()*.016,k:'pele4',r:.94,v:.62*v,lp:2400,pan:.8,eco:1},{t:t+.003,k:sorte(['pele5','pele6']),r:.62,v:.9*v,lp:4600,pan:.1,eco:1.1},{t:t+.01,k:'pele6',r:.95,v:.75*v,lp:5200,pan:-.15,eco:1.2},{t:t+.026,k:'pele5',r:.8,v:.7*v,lp:4200,pan:.3,eco:1.2}];
  const pele=(t,v=.4,r=.8)=>[{t,k:sorte(['pele1','pele2','pele3','pele4']),r:r*(.98+R()*.04),v:v*1.45*(.88+R()*.24),lp:2000,pan:-.3+R()*.6,eco:.7}];
  /* o rufo: dois tambores, um de cada lado, apertam e crescem até a batida */
  const rufo=(t0,t1,v=.4,n=9)=>{const L=[];for(let i=0;i<n;i++){const u=i/n,t=t0+(t1-t0)*Math.pow(u,.8),q=v*(.22+.78*u*u);L.push(...pele(t,q,.72),{t:t+.02+R()*.015,k:i%2?'pele3':'pele4',r:.62,v:q*.8,lp:2200,pan:i%2?-.7:.7,eco:.8});}return L;};
  /* o fecho: dois golpes de braço, a batida inteira, e o mesmo tambor respondendo de mais longe duas vezes */
  const fecho=(t,v=1.3)=>[...bate(t-.36,v*.3),...bate(t-.18,v*.42),...bate(t,v),...bate(t+.95,v*.42),...bate(t+1.9,v*.26)];
  const semente=(t,v=.14,k)=>[{t,k:k||'semente'+(1+(R()*4|0)),r:.85+R()*.12,v,lp:4800,pan:.5-R(),eco:.7}];
  const sino=(t,m,v=.3,o={})=>[{t,k:'s:sinoIgreja2',r:alt(m,72.1),v,lp:o.lp||4200,pan:o.pan||0,de:.2,en:.004,du:o.du||4.4,sai:2.4,eco:.9}];
  const mundo=(t,k,v,o={})=>[{t,k:'s:'+k,r:o.r||1,v,lp:o.lp||2500,pan:o.pan||0,en:o.en||1.2,du:o.du||5,sai:o.sai||2,de:o.de||0,eco:o.eco??.3}];
  const acorde=(t,L,v,du=2.8,o)=>L.flatMap((m,i)=>corda(t+i*.02,m,v*(i?.8:1),du,o));

  /* ================= AS TERRAS =================
     Tudo sobre dó sustenido: 49, 61, 73. x é qual dos dois caminhos. */
  const TERRA={
    /* a ilha se vê do mar: quinta e oitava abertas, onda e fogo por baixo */
    ilha:x=>[...bate(0,1.25),...didge(.05,.42,6.4),...mundo(0,'trovao3',.34,{r:.8,lp:500,en:.05,du:6}),...corda(.35,x?56:61,.2,1.5),...corda(1.25,x?61:68,.22,1.5),...pele(.95,.36),...pele(1.85,.42),...rufo(2.0,3.05,.5),...fecho(3.1,1.49),...acorde(3.24,[49,61,68,73],.2,2.6),...flauta(3.7,x?75:73,.08,2)],
    /* a serra responde: poucas batidas, corda alta e fria, a flauta de longe */
    serra:x=>[...bate(0,1.19),...mundo(0,'ventoNeve1',.3,{r:.8,lp:1800,en:1.4,du:6.5}),...didge(.1,.3,6),...corda(.5,x?56:61,.19,2),...corda(1.7,x?63:68,.2,2),...rufo(2.15,2.8,0.38,6),...fecho(3.2,1.28),...acorde(3.34,[49,56,68,75],.19,3,{lp:3200}),...flauta(2.3,68,.08,1.2,{pan:-.6}),...flauta(4.5,75,.07,2,{pan:.65})],
    /* a mata tem coração: dois toques e um silêncio */
    mata:x=>[...bate(0,1.06),...didge(.05,.4,6.4),...semente(.5),...semente(1.9),...corda(.45,49,.24,2.2,{lp:1500}),...corda(1.5,x?52:54,.22,1.6,{lp:1700}),...pele(1.3,.42,.66),...pele(1.58,.3,.66),...pele(2.5,.46,.66),...pele(2.78,.34,.66),...semente(2.6,.1,'semente5'),...rufo(2.45,3.1,0.38,6),...fecho(3.5,1.35),...acorde(3.64,x?[49,56,61,64]:[49,57,61,64],.2,2.8,{lp:2000}),...flauta(4.1,x?68:69,.07,1.9)],
    /* a água guarda gente: o motivo desce e a segunda batida vem de baixo */
    agua:x=>[...bate(0,1.0),...didge(.05,.44,6.8),...corda(.4,68,.2,1.7,{lp:1900}),...corda(1.6,x?66:64,.2,1.7,{lp:1800}),...corda(2.8,62,.2,1.5,{lp:1700}),...pele(1.7,.3,.6),...pele(2.9,.34,.6),...rufo(2.85,3.5,0.26,6),...fecho(3.9,1.15),...acorde(4.04,[49,56,61],.22,2.8,{lp:1600}),...flauta(4.5,x?64:68,.07,2)],
    /* a terra seca: flauta na frente, semente e pele de mão */
    seco:x=>[...bate(0,1.12),...didge(.05,.34,6),...semente(.3),...semente(.75,.1),...semente(1.2),...flauta(.4,61,.15,1.1),...flauta(1.25,62,.15,.8),...flauta(1.9,x?65:66,.16,1.5),...pele(1.2,.32,.95),...pele(1.5,.22,1.05),...pele(2.1,.34,.95),...pele(2.4,.26,1.05),...rufo(2.55,3.2,.4,7),...fecho(3.25,1.35),...acorde(3.39,[49,56,61,x?65:68],.18,2.7),...flauta(3.4,x?68:73,.11,2.2)],
    /* o campo aberto é o respiro da ilha: o único acorde maior */
    campo:x=>[...bate(0,0.88),...didge(.1,.26,5.6),...corda(.3,61,.19,1.4,{lp:2800}),...corda(1.1,x?65:66,.19,1.3,{lp:2800}),...corda(1.9,68,.2,1.4,{lp:3000}),...pele(1.0,.28,.85),...pele(1.8,.32,.85),...rufo(1.85,2.5,0.26,6),...fecho(2.9,1.15),...acorde(3.04,[49,61,65,68],.18,2.6,{lp:2800}),...flauta(2.95,75,.10,1.1),...flauta(3.9,73,.10,2)],
    /* a cidade se anuncia por bronze */
    cidade:x=>[...bate(0,1.25),...sino(.02,61,.3),...didge(.05,.36,6.4),...corda(.5,x?61:56,.2,1.3),...corda(1.3,x?66:61,.21,1.3),...corda(2.1,x?64:66,.22,1.2),...pele(.8,.34),...pele(1.6,.38),...pele(2.0,.28),...rufo(2.3,3.05,.5,8),...fecho(3.1,1.55),...sino(3.12,73,.17,{pan:.3}),...sino(3.14,61,.28,{pan:-.2}),...acorde(3.24,[49,56,61,68,73],.19,2.8,{lp:3000})],
    /* da ruína só sobrou o eco: um sino que falhou, duas notas que se roçam */
    ruina:x=>[...bate(0,1.12),...sino(.3,53.4,.34,{lp:1500,pan:-.3}),...didge(.05,.42,6.6),...corda(.8,61,.19,2.2,{lp:1800}),...corda(2.1,x?62:60,.18,1.8,{lp:1800}),...pele(2.2,.24,.6),...rufo(2.75,3.4,0.26,6),...fecho(3.8,1.08),...acorde(3.94,[49,56,61],.19,2.8,{lp:1800}),...flauta(4.3,x?68:64,.09,2.2,{pan:-.5})],
    /* onde se acerta a conta: nenhuma pele até o fim. Bronze grave, corda que não resolve, alguém falando baixo */
    purgatorio:x=>[...sino(0,49,.4,{lp:2400}),...sino(.03,61,.2,{pan:.3}),...didge(.4,.34,7),...mundo(.6,'sussurro1',.2,{r:.62,lp:2200,en:.8,du:3.4,eco:1.4}),...corda(.9,x?68:73,.16,3,{lp:2600,en:1.1}),...corda(2.2,x?69:74,.15,2.6,{lp:2600,en:1}),...sino(3.4,55,.3,{lp:2000,pan:-.35}),...fecho(4.4,1.35),...acorde(4.54,[49,61,62,68],.18,2.8,{lp:2200,en:.6})]};
  /* quem volta é reconhecido: uma pele e uma quinta baixa */
  const VOLTA=q=>[...(q==='purgatorio'?sino(0,49,.26,{lp:1600}):bate(0,.42)),...corda(.25,q==='agua'||q==='mata'?52:56,.11,1.7,{lp:1700}),...corda(.3,49,.12,2,{lp:1500})];
  D.TERRA=TERRA;D.VOLTA=VOLTA;

  /* ================= QUE TERRA É =================
     Pelo nome que aparece na tela; nome que ninguém previu cai no chão em que se pisa. A ordem importa: a Mata Afogada é água, a Planície da Cinza é seca. */
  const QUAL=[['purgatorio',/lumia|elysum/i],['ilha',/caldeira|ilha|ba[ií]a|costa|litoral/i],['agua',/afogad|brejo|charco|p[âa]ntano|lago/i],['ruina',/ru[ií]na|castelo|c[ií]rculo|farol|capela|aldeia|aqueduto|antas|^a torre$|cemit[ée]rio/i],['serra',/serra|dentes|altos|montanha|geada/i],['seco',/duna|deserto|cinza|pedras em p/i],['mata',/mata|floresta|bosque/i],['campo',/campo|pradaria|vale|plan[ií]cie/i],
    ['cidade',/aldermere|ferrugal|aurelia|derradeira|ukhumar|salmoura|nevoeiro|hrafnvik|teropolitata|cidade|vila/i]];
  const tipo=D.tipo=n=>{/* o nome da cidade manda; os Altos de Hrafnvik são serra */if(QUAL[8][1].test(n)&&!/^altos/i.test(n))return'cidade';const S=V8.terrasNovas&&V8.terrasNovas.som[n];if(S)return S;/* cada terra nova diz a sua (16zs) */const q=QUAL.find(q=>q[1].test(n));if(q)return q[0];const T=V8.terras&&player.zone==='vila'?V8.terras(player.pos.x,player.pos.z):{};return T.gelo>.5?'serra':T.areia>.5||T.cinza>.5||T.seco>.5?'seco':T.brejo>.5?'agua':T.mata>.5||T.pinho>.5?'mata':'campo';};

  /* ================= TOCAR ================= */
  let bus=null,vivos=[];const vez={},vol=()=>D.nivel*(settings.musica??.8)/.8*settings.volume;
  /* sala funda, de quatro segundos: escurece enquanto morre. É só o eco; som próprio não tem */
  const fazSala=ac=>{const N=ac.sampleRate*4|0,b=ac.createBuffer(2,N,ac.sampleRate),pre=ac.sampleRate*.03|0;for(let c=0;c<2;c++){const d=b.getChannelData(c);let y=0;for(let i=pre;i<N;i++){const u=(i-pre)/N,a=.42-.36*Math.sqrt(u);y+=((R()*2-1)-y)*a;d[i]=y*Math.exp(-5.2*u)*Math.min(1,(i-pre)/400);}}const v=ac.createConvolver();v.buffer=b;return v;};
  /* a sala custa uns 20 ms para nascer: nasce uma vez só, no carregamento, e fica */
  const salas=new WeakMap(),salaDe=(ac,dest)=>{let v=salas.get(ac);if(!v){v=fazSala(ac);v.connect(dest);salas.set(ac,v);}return v;};
  /* monta tudo num contexto qualquer: o do jogo ou o de gravar a prévia (ferramentas/som/descoberta) */
  const poe=D.poe=(ac,L,B,T,dest)=>{const seco=ac.createGain(),v=salaDe(ac,dest),e=ac.createGain(),V=[];e.gain.value=.55;seco.connect(dest);e.connect(v);let fim=T;
    for(const q of L){const b=B[q.k];if(!b)continue;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),p=ac.createStereoPanner(),m=ac.createGain(),a=Math.max(T,T+q.t+(q.t>.05?(R()-.5)*.03:0)),de=Math.min(q.de||0,b.duration*.5),ha=(b.duration-de)/q.r,du=Math.min(ha,(q.du?q.du+(q.sai||0):ha)),sai=q.du?Math.min(q.sai||.5,du*.6):.05;
      s.buffer=b;s.playbackRate.value=q.r;f.type='lowpass';f.frequency.value=q.lp;f.Q.value=.35;p.pan.value=q.pan||0;m.gain.value=q.eco??.6;
      const en=Math.min(q.en||.002,du-sai-.02);g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(q.v,a+en);g.gain.setValueAtTime(q.v,a+du-sai);g.gain.linearRampToValueAtTime(0,a+du);
      s.connect(f);f.connect(g);g.connect(p);p.connect(seco);p.connect(m);m.connect(e);s.start(a,de);s.stop(a+du+.02);V.push({s,g});fim=Math.max(fim,a+du);}
    return{V,fim,solta(){try{seco.disconnect();e.disconnect();}catch(x){}}};};
  const abreNotas=D.abreNotas=async(ac,L,P)=>{const B={};await Promise.all([...new Set(L.map(q=>q.k))].map(async k=>{try{
      if(k.startsWith('s:')){const b=realAudio.buffers[k.slice(2)];if(!b)return;let r=V8.abreSom(b);if(!r&&b.abre){await b.abre;r=b.buf;}if(r)B[k]=r;return;}
      const s=atob(P[k]),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);B[k]=await ac.decodeAudioData(u.buffer);}catch(x){D.erro=k+': '+x.message;}}));return B;};
  const faz=D.faz=(q,volta)=>{const x=vez[q]=vez[q]===undefined?(R()<.5?0:1):1-vez[q];return volta?VOLTA(q):TERRA[q](x);};
  /* enquanto a terra se anuncia, a outra música quase some e o ambiente recua um pouco; os dois canais voltam sozinhos */
  const canal={},abaixa=d=>{const b=V8.mesa&&V8.mesa.bus;if(!b)return;const t=audioCtx.currentTime;for(const[n,k]of[['musica',.22],['ambiente',.6]]){const g=b[n]&&b[n].gain;if(!g)continue;canal[n]=canal[n]||g.value;g.cancelScheduledValues(t);g.setTargetAtTime(canal[n]*k,t,.25);g.setTargetAtTime(canal[n],t+d,1.6);}
    if(V8.musicaRara&&!V8.musicaRara.toca)V8.musicaRara.falta=Math.max(V8.musicaRara.falta||0,60);if(V8.trilha&&!V8.trilha.toca)V8.trilha.falta=Math.max(V8.trilha.falta||0,35);};
  const cala=d=>{if(!audioCtx)return;const t=audioCtx.currentTime;for(const v of vivos){v.g.gain.cancelScheduledValues(t);v.g.gain.setTargetAtTime(0,t,d/3);try{v.s.stop(t+d*1.5);}catch(e){}}vivos=[];D.toca=null;};D.cala=cala;
  let conta=0;const abre=()=>{if(bus)return;bus=audioCtx.createGain();bus.bus='efeito';bus.connect(audioCtx.destination);salaDe(audioCtx,bus);};
  D.anuncia=async(q,volta)=>{const eu=++conta;if(vivos.length)cala(.8);D.toca=q;try{
      abre();bus.gain.setTargetAtTime(vol(),audioCtx.currentTime,.02);
      const L=faz(q,volta),B=await abreNotas(audioCtx,L,await __pacote('instrumentos'));if(eu!==conta)return false;
      const o=poe(audioCtx,L,B,audioCtx.currentTime+.04,bus);vivos=o.V;abaixa(o.fim-audioCtx.currentTime);
      setTimeout(()=>{o.solta();if(eu===conta){vivos=[];D.toca=null;}},(o.fim-audioCtx.currentTime+4.5)*1000);
      D.ultima=q+(volta?' (volta)':'');D.tocadas.push(D.ultima);if(D.tocadas.length>20)D.tocadas.shift();return true;}
    catch(e){D.erro=e.message;D.toca=null;console.warn('descoberta '+e.message);return false;}};

  /* ================= QUANDO =================
     visto: quando se esteve pela última vez em cada terra, em segundos do relógio da máquina */
  const FORA=480,FOLGA=25,visto={},agora=()=>performance.now()/1000;let aqui='',somou=-1e9;
  const luta=()=>V8.duck>.15||player.atkT>0||player.hurtT>0||player.dead||!!(V8.trilha&&V8.trilha.luta&&V8.trilha.luta()[0]>0),pronto=()=>!!(audioCtx&&audioCtx.state==='running'&&realAudio.ready&&started&&!V8.foto);
  /* o nome acabou de aparecer (89za-fila) ou a passagem abriu sobre um lugar */
  D.entra=n=>{if(!n||!pronto()||vol()<=.001)return false;const t=agora(),nova=!D.achadas.has(n),longe=t-(visto[n]??-1e9);aqui=n;visto[n]=t;if(luta())return false;/* em luta quem fala é o perigo; a terra fica por descobrir */
    if(nova){D.achadas.add(n);somou=t;D.anuncia(tipo(n),false);return true;}if(longe<FORA||t-somou<FOLGA)return false;somou=t;D.anuncia(tipo(n),true);return true;};
  let tq=0,ia=false,guarda='',gt=0;const _ua=updateAmbient;updateAmbient=function(dt){_ua(dt);if((tq+=dt)<.5||!started)return;const q=tq;tq=0;if(!bus&&pronto())abre();
    if(bus&&vivos.length){if(luta()&&!player.dead?V8.duck>.5:player.dead)cala(1.2);}
    const vai=!!(V8.viajando&&V8.viajando());if(vai){ia=true;return;}const n=player.zone==='vila'?currentArea().name:player.zone==='lumia'?'Lumia':'';
    /* a passagem já disse o nome na tela dela e o jogo não o repete: a terra nova soa quando o mundo abre */
    if(ia){ia=false;guarda=n&&n!==aqui?n:'';gt=20;}
    if(guarda){if(n!==guarda||(gt-=q)<=0)guarda='';else if(!V8.cena&&!/^[01]$/.test(document.body.dataset.ab||'')&&!(dlgTimer>0)){const g=guarda;guarda='';if(!D.achadas.has(g))D.entra(g);else aqui=g;}}
    if(n&&n===aqui)visto[n]=agora();};
  /* console de testes: ouvir sem viajar */
  if(V8.console&&V8.console.C)V8.console.C.descoberta={g:'Teste',d:'toca a entrada de uma terra nova; "esquece" faz todas voltarem a ser novas',u:'descoberta [ilha | serra | mata | agua | seco | campo | cidade | ruina | purgatorio | volta | esquece]',f:a=>{const q=a[0],z=V8.console.diz;
    if(q==='esquece'){D.achadas.clear();for(const k in visto)delete visto[k];return z('Todas as terras voltaram a ser novas.');}if(q==='volta'||TERRA[q]){V8.console.fecha&&V8.console.fecha();D.anuncia(q==='volta'?tipo(aqui||''):q,q==='volta');return;}
    z('Aqui: '+(aqui||'sem nome')+(aqui?' ('+tipo(aqui)+')':'')+'. Descobertas: '+([...D.achadas].join(', ')||'nenhuma')+'.');},op:()=>[...Object.keys(TERRA),'volta','esquece']};
  {const s=V8.saveExtra;V8.saveExtra=()=>({...(s?s():{}),descobertas:[...D.achadas]});const a=V8.applyExtra;V8.applyExtra=v=>{a&&a(v);D.achadas.clear();aqui='';for(const k in visto)delete visto[k];const L=v&&v.descobertas;if(Array.isArray(L))for(const n of L.slice(0,200))if(typeof n==='string'&&n.length<60)D.achadas.add(n);};}
}
