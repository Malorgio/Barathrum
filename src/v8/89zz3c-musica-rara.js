/* ---------- V8.89zz3c — A MÚSICA RARA ----------
   Ordem de Felipe, 28/12/2026: referência Wardruna; ambiente manda, música é presságio, luto ou lugar antigo, nunca tapete.
   Instrumentos de verdade, nota por nota (VCSL, CC0): didgeridoo, tambor de pele, corda de arco, flauta de madeira grave e semente.
   Cinco cenas de vinte a cinquenta segundos, todas no dó sustenido grave do didgeridoo. O tempo de cada toque, a gravação e o caminho das notas mudam a cada vez.
   Toca só em calma, com sete a catorze minutos entre uma e outra; o perigo apaga em um segundo e meio. Nada fica aberto na memória fora da cena. */
musica:{
  const M=V8.musicaRara={toca:null,falta:110+Math.random()*110,tocadas:[],ultima:'',erro:''};if(SOM_ANTIGO)break musica;
  const R=Math.random,{ss}=V8,sorte=L=>L[R()*L.length|0],ST={C:0,D:2,E:4,Fs:6,Gs:8,As:10},midi=n=>ST[n.slice(0,-1)]+12*(+n.slice(-1)+1);
  const ARC=['As3','C4','D4','E4','Fs4','Gs4'],FLA=['C3','D3','E3','Fs3','Gs3','C4'],AFINA={didge1:.996,didge2:.978,didge3:1.007,didge4:1.006,didge5:1.02};
  /* graus sobre o dó sustenido (49 = dó sustenido 3): o segundo baixo é o que pesa */
  const cs=49,ult={};
  const nota=(fam,alvo,lo,hi)=>{const L=(fam==='arcada'?ARC:FLA).map(n=>[fam+n,Math.pow(2,(alvo-midi(n))/12)]).filter(q=>q[1]>=lo&&q[1]<=hi),q=L.filter(k=>k[0]!==ult[fam]),e=sorte(q.length?q:L);if(!e)return null;ult[fam]=e[0];return e;};
  const um=(b,n)=>{let k;do k=b+(1+(R()*n|0));while(k===ult[b]&&n>1);ult[b]=k;return k;};
  /* cada toque: [tempo, gravação, altura, volume, corte de agudo, lado, entrada] */
  const corda=(t,g,v=.2)=>{const e=nota('arcada',cs+g,.42,.75);return e&&[t,e[0],e[1],v,1500,-.25+R()*.2,1.6];},flauta=(t,g,v=.13)=>{const e=nota('flauta',cs+g,.8,1.2);return e&&[t,e[0],e[1],v,2600,.15+R()*.25,.35];},
    didge=(t,v=.42)=>{const n=um('didge',5);return[t,n,AFINA[n],v,1500,-.1,.8];},pele=(t,v=.5,seco)=>[t,seco?sorte(['pele3','pele4']):sorte(['pele1','pele2']),.80+R()*.03,v*(.85+R()*.3),1100,.1,0],semente=(t,v=.16)=>[t,um('semente',4),.85+R()*.1,v,4200,.45,0],rola=(t,v=.1)=>[t,'semente5',.8,v,3600,.5,.6];
  const CENA={
    antigo:()=>{const L=[didge(0),didge(10.5+R()*2,.36),semente(6.8),semente(17+R())];let t=4+R();for(let i=0;i<5;i++){L.push(pele(t,.44));if(R()<.4)L.push(pele(t+.55+R()*.12,.2,1));t+=4.1+R()*1.9;}L.push(corda(19+R()*2,0),corda(27,R()<.5?1:-5,.16));return L;},
    luto:()=>{const a=sorte([[3,1,0],[5,3,1],[0,1,-2]]);let t=0;const L=[];for(const g of a){L.push(corda(t,g,.22));t+=8+R()*2.4;}L.push(flauta(12+R()*2,sorte([7,5])),flauta(17.5+R()*2,sorte([3,1])),flauta(t+1,0,.11));return L;},
    pressagio:()=>{const t=5+R()*3;return[didge(0,.36),pele(t,.34),pele(t+3.4+R(),.38),pele(t+7.2+R()*1.5,.3),rola(t+9.5),R()<.5?corda(12+R()*3,1,.13):null];},
    fiorde:()=>{const L=[];let t=1;const p=2.7+R()*.5;for(let i=0;i<9;i++){L.push(pele(t,.30+.03*Math.min(i,4)));if(i>3&&R()<.45)L.push(pele(t+p*.5,.16,1));t+=p*(.95+R()*.1);}L.push(corda(4,0,.2),corda(11.5+R(),sorte([7,5]),.16),corda(13,-5,.15),corda(21,1,.16),corda(27.5,0,.2),didge(9,.26));return L;},
    deserto:()=>[flauta(0,0,.14),flauta(7+R(),1,.13),flauta(12.5+R(),sorte([3,5]),.12),flauta(20+R()*2,sorte([1,-2]),.11),semente(5),semente(5.9+R()*.2,.1),rola(16),semente(24,.12),corda(17,-5,.13)]};
  const ONDE={antigo:['pedras','vale2','castelo','catedral'],luto:['cemiterio','morto','afogada','derradeira','estrada'],fiorde:['hrafnvik','gelo','montanha'],deserto:['areia','ukhumar'],pressagio:['bosque','mata','fundo','brejo','covil','cinza','nevoeiro']};
  const daqui=()=>{const W=V8.pesos||{},p=player.pos;if(player.zone!=='vila')return'';let n='',m=.35;for(const c in ONDE)for(const b of ONDE[c]){const w=W[b]||0;if(w>m){m=w;n=c;}}
    if(!n&&V8.terras){const T=V8.terras(p.x,p.z);if(T.gelo>.5)n='fiorde';else if(T.areia>.5)n='deserto';else if(T.brejo>.5||T.cinza>.5)n='pressagio';}
    /* mata e vila só têm presságio no escuro ou na névoa; de dia quem fala é o lugar */if(n==='pressagio'&&(dayCycle.darkness||0)<.45&&(weather.cur.fog||0)*40<.8)return'';return n;};
  M.daqui=daqui;M.CENA=CENA;M.nota=nota;M.um=um;M.AFINA=AFINA;/* 89zz3e toca com os mesmos instrumentos */
  let bus=null,vivos=[],pack=null,fimT=0;const vol=()=>(settings.musica??.8)/.8;
  const abre=()=>{if(bus)return;bus=audioCtx.createGain();bus.bus='musica';bus.gain.value=vol()*settings.volume;bus.connect(audioCtx.destination);const e=V8.ecoDe&&V8.ecoDe();if(e){const s=audioCtx.createGain();s.gain.value=.9;bus.connect(s);s.connect(e);}};
  const apaga=d=>{const t=audioCtx.currentTime;for(const v of vivos){v.g.gain.cancelScheduledValues(t);v.g.gain.setTargetAtTime(0,t,d/3);try{v.s.stop(t+d*1.6);}catch(e){}}vivos=[];M.toca=null;M.falta=420+R()*420;};
  M.para=()=>apaga(1.5);
  M.abreNotas=async L=>{const P=await __pacote('instrumentos'),B={};await Promise.all([...new Set(L.map(q=>q[1]))].map(async k=>{const s=atob(P[k]),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);B[k]=await audioCtx.decodeAudioData(u.buffer);}));return B;};
  const poe=(ac,L,B,T,dest)=>{const V=[];let fim=T;
      for(const[t,k,r,v,lp,pan,en,sai]of L){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),p=ac.createStereoPanner(),a=Math.max(T,T+t+(R()-.5)*.16);s.buffer=B[k];s.playbackRate.value=r*(1+(R()-.5)*.004);f.type='lowpass';f.frequency.value=lp;f.Q.value=.4;p.pan.value=pan;
        if(en){g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(v,a+en);}else g.gain.value=v;if(sai){/* a nota se desfaz em vez de parar */const z=a+B[k].duration/r;g.gain.setValueAtTime(v,z-sai);g.gain.linearRampToValueAtTime(0,z);}s.connect(f);f.connect(g);g.connect(p);p.connect(dest);s.start(a);const w={s,g};V.push(w);s.onended=()=>{p.disconnect();vivos=vivos.filter(q=>q!==w);};fim=Math.max(fim,a+B[k].duration/r);}
      return{V,fim};};M.poe=poe;
  M.comeca=async n=>{if(M.toca||!CENA[n])return false;M.toca=n;try{abre();const L=CENA[n]().filter(Boolean),B=await M.abreNotas(L);
      if(M.toca!==n)return false;const T=audioCtx.currentTime+.3;M.partitura=L.map(q=>[+q[0].toFixed(1),q[1],+q[2].toFixed(3)]);
      const q=poe(audioCtx,L,B,T,bus);vivos=q.V;fimT=q.fim;
      M.tocadas.push(n);M.ultima=n;return true;}catch(e){M.erro=e.message;console.warn('música rara '+e.message);M.toca=null;M.falta=300;return false;}};
  const perigo=()=>V8.duck>.15||player.atkT>0||player.hurtT>0||player.dead||V8.trilha&&V8.trilha.luta&&V8.trilha.luta()[0]>0;
  let tq=0;const _ua=updateAmbient;updateAmbient=function(dt){_ua(dt);if((tq+=dt)<.25||!audioCtx||!realAudio.ready||!started)return;const q=tq;tq=0;const p=perigo();
    if(bus)bus.gain.setTargetAtTime(vol()*settings.volume*(V8.nado&&V8.nado.sub>.5?.3:1)*(V8.pausa?.35:1),audioCtx.currentTime,.4);
    if(M.toca){if(p&&vivos.length)apaga(1.5);else if(vivos.length===0&&fimT&&audioCtx.currentTime>fimT+.5){M.toca=null;fimT=0;M.falta=420+R()*420;}return;}
    if(p){M.falta=Math.max(M.falta,75);return;}if(V8.trilha&&V8.trilha.toca){M.falta=Math.max(M.falta,90);return;}/* uma música por vez */if(vol()<=.01)return;const n=daqui();if(!n)return;if((M.falta-=q)<=0)M.comeca(n);};
}
