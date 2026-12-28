/* ---------- V8.6 — SOM NO ESPAÇO ----------
   Toda criatura fala de um ponto do mundo: direção, distância, abafamento e eco.
   No máximo 14 vozes; quem ameaça tem prioridade e a trilha recua para ela. */
{
  /* laço sem emenda: o fim de uma gravação raramente casa com o começo, e a volta estala.
     Funde o último meio segundo no começo (potência constante) e encurta o laço. Uma vez por gravação. */
  const semE=new Map();V8.semEmenda=b=>{if(!b||!audioCtx)return b;if(semE.has(b))return semE.get(b);const sr=b.sampleRate,N=Math.min(sr*.5|0,b.length/4|0),L=b.length-N,o=audioCtx.createBuffer(b.numberOfChannels,L,sr);
    for(let c=0;c<b.numberOfChannels;c++){const d=b.getChannelData(c),e=o.getChannelData(c);e.set(d.subarray(0,L));for(let i=0;i<N;i++){const t=i/N;e[i]=d[i]*Math.sin(t*Math.PI/2)+d[L+i]*Math.cos(t*Math.PI/2);}}semE.set(b,o);return o;};
  /* leito longo: em vez de um laço, trechos sorteados da gravação, de 8 a 25 s, um entrando enquanto o outro sai. Nunca a mesma volta, e nada toca enquanto o volume está em zero.
     b gravação, dest para onde vai, rate altura, vol o ganho que manda (o de dest, se não disser) */
  /* gravação longa: abre quando vai tocar e fecha um minuto depois do último uso. Devolve a gravação aberta, ou nada enquanto abre */
  const LO={abertas:0,erros:0};V8.somLongo=LO;V8.abreSom=b=>{if(!b||!b.fechada)return b;b.uso=Math.max(b.uso,audioCtx.currentTime);if(b.buf)return b.buf;
    if(!b.abre)b.abre=new OfflineAudioContext(1,1,44100).decodeAudioData(b.bin.slice(0))/* já em bytes desde o carregamento: converter aqui custava até 2,7 ms no meio do jogo */.then(q=>{b.buf=q;b.duration=q.duration;LO.abertas++;},e=>{LO.erros++;console.warn('som '+b.nome+': '+e.message);}).finally(()=>{b.abre=null;});return null;};
  setInterval(()=>{if(audioCtx)for(const k in realAudio.buffers){const b=realAudio.buffers[k];if(b.fechada&&b.buf&&audioCtx.currentTime-b.uso>60)b.buf=null;}},5000);
  const fios=[],nomeB=new Map(),S0=new Float32Array(33),D0=new Float32Array(33);for(let i=0;i<33;i++){S0[i]=Math.sin(i/32*Math.PI/2);D0[i]=Math.cos(i/32*Math.PI/2);}
  const nomeDe=b=>{if(!nomeB.has(b))for(const k in realAudio.buffers)nomeB.set(realAudio.buffers[k],k);return nomeB.get(b);};
  /* todas as gravações de leito chegam ao mesmo volume percebido; quem chama só diz o quanto quer */
  V8.trimLeito=n=>{const m=V8.medSom[n];return m?Math.max(.3,Math.min(3.2,Math.pow(10,(-28-m[0])/20))):1;};
  V8.fio=(b,dest,rate=1,vol)=>{const ac=audioCtx;if(SOM_ANTIGO){const s=ac.createBufferSource();s.buffer=V8.semEmenda(b);s.loop=true;s.playbackRate.value=rate;s.connect(dest);s.start(0,Math.random()*s.buffer.duration*.8);return{s};}
    const n=nomeDe(b),f={n,b,dest,rate,vol:vol||dest.gain,fim:0,de:-1,trim:V8.trimLeito(n),voltas:0,usa:[]};fios.push(f);costura(f);return f;};
  const costura=f=>{const ac=audioCtx,t=ac.currentTime;if(f.vol.value<.0006||f.fim-f.x>t+1.2)return;const real=V8.abreSom(f.b);if(!real)return;
    const novo=!(f.fim-f.x>t+.04),D=f.b.duration-.1,L=Math.min(D*.72,12+Math.random()*13),x=Math.min(4,L*.3),livre=D-L;let de,k=0;do de=.05+Math.random()*livre;while(Math.abs(de-f.de)<livre*.22&&k++<8);
    const r=f.rate*(.975+Math.random()*.05),T=novo?t+.02:f.fim-f.x,dur=L/r,s=ac.createBufferSource(),g=ac.createGain(),e=novo?Math.min(1.5,x/r):f.x;s.buffer=real;f.b.uso=T+dur;s.playbackRate.value=r;
    const up=S0.map(v=>v*f.trim),dn=D0.map(v=>v*f.trim),xs=x/r;g.gain.value=0;g.gain.setValueCurveAtTime(up,T,e);g.gain.setValueCurveAtTime(dn,T+dur-xs-.01,xs);s.connect(g);g.connect(f.dest);s.start(T,de,L);s.onended=()=>g.disconnect();
    f.de=de;f.fim=T+dur;f.x=xs;f.voltas++;f.usa.push(+de.toFixed(1));if(f.usa.length>12)f.usa.shift();};
  V8.fios=fios;setInterval(()=>{if(audioCtx&&audioCtx.state==='running')for(const f of fios)costura(f);},400);
  /* cada gravação pontual entra no mesmo tamanho: a mais alta desce até 8 dB, a mais baixa sobe até 3 */
  V8.trimSom=n=>{const m=V8.medSom[n];if(m&&n.startsWith('resp'))return Math.pow(10,(-16-m[1])/20);/* fôlegos do mesmo tamanho: quem manda no volume é o esforço */return SOM_ANTIGO||!m||m[2]<.5?1:Math.pow(10,Math.max(-8,Math.min(3,-13-m[1]))/20);};
  /* parede entre o ouvido e o som: apalpa o chão perto de quem ouve e perto de quem soa, com a mesma colisão que segura o passo. 0 aberto, 1 parede */
  const pr0={x:0,y:0,z:0};V8.parede=(x,z)=>{const p=player.pos,dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz);if(d<2.2)return 0;let n=0;const L=d-1.1,a=Math.min(L,6),N=Math.min(7,Math.ceil(a/.7)),toca=u=>{const X=p.x+dx*u/d,Z=p.z+dz*u/d;pr0.x=X;pr0.y=p.y;pr0.z=Z;collide(pr0,.08,player.zone);return Math.abs(pr0.x-X)+Math.abs(pr0.z-Z)>.03?1:0;};
    try{for(let i=1;i<=N;i++)n+=toca(.5+(a-.5)*i/N);if(L>7){const b=Math.min(6,L-6),M=Math.min(6,Math.ceil(b/.8));for(let i=0;i<M;i++)n+=toca(L-b*i/M);}}catch(e){return 0;}return Math.min(1,n*.6);};
  const grupos={},vivo=[];let verb=null,sendG=null;V8.duck=0;V8.calaT=0;V8.ultimoSom=null;
  const acha=n=>{if(grupos[n]&&grupos[n].length)return grupos[n];const L=Object.keys(realAudio.buffers).filter(k=>k===n||k.replace(/\d+$/,'')===n);if(realAudio.ready)grupos[n]=L;return L;};
  const eco=()=>{if(verb)return;const ac=audioCtx,N=ac.sampleRate*2.2|0,b=ac.createBuffer(2,N,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<N;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/N,3.2)*(i<600?i/600:1);}
    verb=ac.createConvolver();verb.buffer=b;sendG=ac.createGain();sendG.gain.value=.2;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2600;sendG.connect(verb);verb.connect(lp);lp.connect(ac.destination);};
  V8.ecoDe=()=>{eco();return sendG;};
  /* o:{v,rate,ref,max,prio,aviso,y} */
  const som1=V8.som=function(nome,x,z,o={}){if(!audioCtx||!realAudio.ready||!started)return false;const L=acha(nome);if(!L.length)return false;const nm=L[Math.random()*L.length|0],real=V8.abreSom(realAudio.buffers[nm]);
    if(!real){const e=realAudio.buffers[nm].abre,t0=audioCtx.currentTime;/* chega um instante depois; se demorar, o momento já passou */if(!e||o.tardia)return false;e.then(()=>{if(audioCtx.currentTime-t0<.35)som1(nm,x,z,{...o,tardia:1});});return true;}
    const dx=x-player.pos.x,dz=z-player.pos.z,d=Math.hypot(dx,dz),max=o.max||70;if(d>max)return false;
    for(let i=vivo.length-1;i>=0;i--)if(vivo[i].fim<audioCtx.currentTime)vivo.splice(i,1);
    const pr=o.prio||0;if(vivo.length>=14){let k=-1,m=pr;vivo.forEach((q,i)=>{if(q.pr<m){m=q.pr;k=i;}});if(k<0)return false;try{vivo[k].s.stop();}catch(e){}vivo.splice(k,1);}
    eco();const ac=audioCtx,s=ac.createBufferSource();novo=!SOM_ANTIGO,bus=o.bus||(pr>=2?'perigo':'efeito'),oc=novo&&bus!=='corpo'&&bus!=='tela'&&!o.livre?V8.parede(x,z):0;s.buffer=real;s.playbackRate.value=(o.rate||1)*(.95+Math.random()*.10);
    const ref=o.ref||5,mata=V8.bioma?V8.bioma.abafa||0:0,fog=player.zone==='vila'?Math.min(1,weather.cur.fog*40):0;
    const g=ac.createGain(),f=ac.createBiquadFilter(),p=ac.createPanner();f.type='lowpass';f.frequency.value=Math.max(420,15000*Math.exp(-d*(.020+mata*.022+fog*.008))*(1-.86*oc));
    /* dentro da névoa a distância mente: o longe soa perto */
    g.gain.value=Math.min(1,(o.v||.5)*ref/(ref+d*(1-.35*fog))*V8.trimSom(nm)*(1-.45*oc))*(novo&&o.g||1)*settings.volume;p.bus=bus;V8.ultimaParede=oc;
    p.panningModel=pr>=2?'HRTF':'equalpower';p.distanceModel='linear';p.refDistance=1;p.maxDistance=1e4;p.rolloffFactor=0;
    const sn=Math.sin(camYaw),cs=Math.cos(camYaw),fr=dx*sn+dz*cs,rt=-dx*cs+dz*sn,l=Math.max(d,.4),per=Math.min(1,d/1.6);
    if(p.positionX){p.positionX.value=rt/l*per;p.positionY.value=0;p.positionZ.value=-fr/l*per-.05;}else p.setPosition(rt/l*per,0,-fr/l*per-.05);
    s.connect(f);f.connect(g);g.connect(p);p.connect(ac.destination);
    const q=ac.createGain();q.gain.value=(V8.ecoNave&&V8.ecoNave()?V8.ecoNave():player.zone==='catedral'?1.3:player.zone==='cripta'||player.zone==='mina'||player.zone==='masmorra'?.9:V8.bioma?V8.bioma.eco??.18:.18)*(.5+Math.min(1,d/40));g.connect(q);q.connect(sendG);
    /* de, dur: um pedaço da gravação, em segundos dela, sem estalo nas pontas */let du=s.buffer.duration;if(o.dur){du=Math.min(o.dur,du-(o.de||0));const T0=ac.currentTime+(o.atraso||0),L=du/s.playbackRate.value,v=g.gain.value;g.gain.setValueAtTime(o.sobe?0:v,T0);if(o.sobe)g.gain.linearRampToValueAtTime(v,T0+L*o.sobe);g.gain.setValueAtTime(v,T0+L*Math.max(o.sobe||0,.55));g.gain.linearRampToValueAtTime(0,T0+L);s.start(T0,o.de||0,du);}else s.start(ac.currentTime+(o.atraso||0));
    vivo.push({s,pr,fim:ac.currentTime+(o.atraso||0)+du/s.playbackRate.value});
    V8.ultimaFonte={s,g,dur:du/s.playbackRate.value};
    if(pr>=2)V8.duck=Math.max(V8.duck,Math.min(1,.25+.75*(1-d/max)));
    if(o.legenda)V8.ouve(o.legenda,x,z,pr);V8.ultimoSom=[nome,Math.round(d)];return true;};
  /* legenda de som com direção: o aviso não depende só do ouvido */
  const el=document.createElement('div');el.id='v8ouve';document.body.appendChild(el);let lt=0,lx=0,lz=0;
  V8.ouve=(txt,x,z,pr)=>{if(settings.soundCaptions===false)return;el.textContent=txt;lx=x;lz=z;lt=pr>=2?2.6:2.0;el.classList.toggle('perigo',pr>=2);};
  /* borda da tela: de onde veio o golpe e de onde vem a ameaça */
  const mk=c=>{const e=document.createElement('div');e.className='v8dir '+c;document.body.appendChild(e);return e;},dn=mk('dano'),am=mk('ameaca');let dT=0,aT=0,dA=[0,0],aA=[0,0];
  V8.danoDe=(x,z)=>{dA=[x,z];dT=1;};V8.ameacaDe=(x,z)=>{const a=V8.angTela(x,z);if(Math.abs(a)<.75)return;aA=[x,z];aT=1;};
  V8.angTela=(x,z)=>{let a=Math.atan2(x-player.pos.x,z-player.pos.z)-camYaw;while(a>Math.PI)a-=6.2832;while(a<-Math.PI)a+=6.2832;return a;};
  const st=document.createElement('style');st.textContent=`
   #v8ouve{position:fixed;left:50%;bottom:27.5%;transform:translateX(-50%);font:italic 15px Alegreya,serif;color:#cfc4aa;opacity:0;transition:opacity .35s;text-shadow:0 1px 6px #000;pointer-events:none;z-index:6;white-space:nowrap}
   #v8ouve.perigo{color:#e6d9bd}
   .v8dir{position:fixed;left:50%;top:50%;width:0;height:0;pointer-events:none;z-index:5;opacity:0}
   .v8dir::after{content:'';position:absolute;left:-17vh;top:-46vh;width:34vh;height:5vh;border-radius:50%;filter:blur(9px)}
   .v8dir.dano::after{background:radial-gradient(ellipse,rgba(122,20,24,.85),transparent 70%)}
   .v8dir.ameaca::after{background:radial-gradient(ellipse,rgba(226,214,184,.34),transparent 70%)}`;document.head.appendChild(st);
  V8.tickSom=function(dt){V8.tickMesa(dt);V8.duck=Math.max(0,V8.duck-dt*.45);V8.calaT=Math.max(0,V8.calaT-dt);
    lt-=dt;if(lt>0){const a=V8.angTela(lx,lz),s=Math.abs(a)<.6?'▲':Math.abs(a)>2.4?'▼':a>0?'◄':'►';const b=el.dataset.s;if(b!==s){el.dataset.s=s;}el.style.opacity=Math.min(1,lt*2);el.style.setProperty('--s',s);}else el.style.opacity=0;
    dT=Math.max(0,dT-dt*1.3);aT=Math.max(0,aT-dt*1.6);dn.style.opacity=dT;am.style.opacity=aT*.9;if(dT)dn.style.transform='rotate('+(-V8.angTela(...dA))+'rad)';if(aT)am.style.transform='rotate('+(-V8.angTela(...aA))+'rad)';};
  {const c=document.createElement('style');c.textContent="#v8ouve::before{content:attr(data-s);font-style:normal;margin-right:.5em;opacity:.7;font-size:11px}";document.head.appendChild(c);}
  crowTimer=dogTimer=1e9; // corvo e cão agora são bichos, não relógio
  const _ua=updateAmbient;/* quieto: perto de quem é raro o mato vai calando aos poucos (89zyb) */V8.quietoA=V8.quieto=0;updateAmbient=function(dt){_ua(dt);V8.quieto+=(V8.quietoA-V8.quieto)*Math.min(1,dt*.35);if(ambMaster)ambMaster.gain.value=settings.volume*(1-.62*V8.duck)*(1-.72*V8.quieto)*(V8.calaT>0?.04:1);};
  /* o "uivo", "latido" etc. não são tratados como toque único de interface */
}
