/* ---------- V8.89zz3e — A MÚSICA DA LUTA ----------
   Pedido de 31/12/2026: uma trilha mais dramática para o combate. Mesma direção da música rara (Wardruna): couro, madeira, ferro, corda grave.
   Nada de orquestra, coro ou sintetizador. Usa as mesmas gravações da VCSL (CC0) que já estão no jogo, nota por nota; nenhum arquivo novo.
   Quatro degraus, no mesmo pulso de três em três:
     1 cerco    sopro grave e um coração de tambor: alguém viu você
     2 luta     o tambor galopa, o chocalho marca, o sopro pulsa
     3 aperto   tambores dobrados, viradas e a corda de arco: muitos contra um, inimigo grande, pouca vida ou briga que se arrasta
     4 chefe    três golpes, pausa, três; ferro por baixo, corda em quinta. Com o chefe abaixo da metade da vida o pulso aperta
   Entra com uma pancada, sobe e desce de degrau a cada dois tempos, e acaba no tempo: vitória fecha com um golpe e a corda que some;
   quem foge ouve o tambor se afastar; na morte tudo corta e fica a névoa. Aviso de golpe por cima dela sempre: a música cede 6 dB (docs/CHEFES.md). */
luta:{
  const L=V8.musicaLuta={nivel:0,chefe:0,toca:false,forca:null,batida:0,lutas:0,atrasos:0,fim:'',erro:'',ligada:true};if(SOM_ANTIGO)break luta;
  try{L.ligada=localStorage.getItem('b-luta')!=='nao';}catch(e){}
  const R=Math.random,sorte=q=>q[R()*q.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),T3=1/3;

  /* ================= INSTRUMENTOS ================= família: [gravações, corte de agudo, lado, eco, volume].
     O alto-falante do Mac quase não toca abaixo de 150 Hz: por isso o couro fundo anda sempre com um corpo mais agudo junto */
  const FAM={grave:[['pele1','pele2'],2800,0,.45,.62],alto:[['pele5','pele6'],3200,.26,.5,1.05],seco:[['pele3','pele4'],3600,-.24,.3,2.6],semente:[['semente1','semente2'],7000,.45,.2,3.4],arrasta:[['semente3','semente4'],6000,-.45,.25,3],
    sopro:[['didge1','didge3','didge4'],1700,-.08,.3,1.35],arco:[['arcadaAs3','arcadaC4','arcadaD4','arcadaE4','arcadaFs4','arcadaGs4'],1700,-.18,.55,1.6],arcoAlto:[[],2300,.2,.8,2.1],ferro:[['armaMetalGrave1','armaMetalGrave2'],2400,.12,.75,1.6]};
  const AFINA={didge1:.996,didge3:1.007,didge4:1.006},/* os três sopros no mesmo tamanho */IGUALA={didge1:1,didge3:2.7,didge4:2.1},ARC={arcadaAs3:58,arcadaC4:60,arcadaD4:62,arcadaE4:64,arcadaFs4:66,arcadaGs4:68},FERRO=FAM.ferro[0],NOTAS=Object.entries(FAM).filter(q=>q[0]!=='ferro').flatMap(q=>q[1][0]);
  const ult={},outra=f=>{const q=FAM[f][0];let k;do k=sorte(q);while(q.length>1&&k===ult[f]);return ult[f]=k;};
  /* corda de arco: a gravação mais perto da nota, tocada mais lenta e por isso mais grave. grau 0 = dó sustenido, o do sopro */
  const corda=(grau,base,lo,hi)=>{const q=[];for(const k in ARC){const r=Math.pow(2,(base+grau-ARC[k])/12);if(r>=lo&&r<=hi)q.push([k,r]);}const w=q.filter(k=>k[0]!==ult.arco),e=sorte(w.length?w:q);if(e)ult.arco=e[0];return e;};

  /* ================= PARTITURA ================= toque: {t (em tempos), f, k, r, v, en (entrada), du (duração em tempos), de (começo na gravação, s)} */
  const g=(t,v,r=.82)=>({t,f:'grave',k:outra('grave'),r:r*(.985+R()*.03),v:v*(.9+R()*.2)}),a=(t,v,r=.72)=>({t,f:'alto',k:outra('alto'),r:r*(.97+R()*.06),v:v*(.85+R()*.3)}),s=(t,v)=>({t,f:'seco',k:outra('seco'),r:.86+R()*.08,v:v*(.7+R()*.6)}),
    c=(t,v)=>({t,f:'semente',k:outra('semente'),r:.85+R()*.12,v:v*(.7+R()*.5)}),x=(t,v)=>({t,f:'arrasta',k:outra('arrasta'),r:.9+R()*.1,v}),fe=(t,v)=>({t,f:'ferro',k:outra('ferro'),r:.46+R()*.02,v});
  /* pancada funda: três couros juntos, do mais grave ao que dá o corpo */const funda=(t,v)=>[g(t,v,.82),g(t+.012,v*.85,.56),a(t+.006,v*.62,.52)];
  const arco=(t,grau,du,v,alto=1)=>{const o=[],b=corda(grau,37,.235,.42),h=alto&&corda(grau,49,.45,.8);if(b)o.push({t,f:'arco',k:b[0],r:b[1],v,en:.07,du,de:.75});if(h)o.push({t:t+.03,f:'arcoAlto',k:h[0],r:h[1],v:v*.42*alto,en:.13,du,de:.7});return o;};
  /* compassos de quatro tempos: [tambor fundo], [agudo] */
  const PAD=[[[0,.67,2,2.67,3.33],[1,3]],[[0,1.67,2,3.33],[1,3,3.67]],[[0,.67,1.33,2],[3,3.33,3.67]],[[0,1.33,2,2.67],[1,1.67,3]]];
  /* frases de corda, de dezesseis tempos: [tempo, grau, duração]. O segundo grau baixo é o que pesa */
  const FRASE={a:[[0,0,1.6],[2,0,.6],[2.67,1,1.3],[4,0,3.4],[8,0,1.6],[10,3,.6],[10.67,1,1.3],[12,-2,1.3],[13.33,0,2.4]],b:[[0,0,3.7],[4,1,3.7],[8,3,2.7],[11,1,.9],[12,0,3.6]],c:[[0,7,2.7],[3,5,.9],[4,3,2.7],[7,1,.9],[8,0,5.5],[14,-2,.6],[14.67,1,1.2]],d:[[0,0,1.3],[1.33,3,.6],[2,1,1.7],[4,0,1.3],[5.33,5,.6],[6,3,1.7],[8,1,3.6],[12,0,3.6]]},
    FRASE_C={a:[[0,0,2.8],[4,1,2.8],[8,0,2.8],[11,3,.9],[12,1,3.6]],b:[[0,0,2.8],[4,6,2.8],[8,5,2.8],[12,1,1.8],[14,0,1.8]],c:[[0,-2,2.8],[4,0,2.8],[8,1,1.8],[10,3,1.8],[12,6,1.8],[14,1,1.8]]};
  const M={pad:0,pad0:-1,frase:'',muda:false};
  /* o que se ouve de b até b+2 tempos (b sempre par) */
  const trecho=(b,n,o={})=>{const E=[],i=b%4,j=b%16,no=(t)=>t>=i-.001&&t<i+1.999,q=t=>b+t-i;
    if(i===0){do M.pad=R()*PAD.length|0;while(M.pad===M.pad0);M.pad0=M.pad;}
    if(b%16===0||!M.frase){const F=n>=4?FRASE_C:FRASE;let k;do k=sorte(Object.keys(F));while(k===M.frase);M.frase=k;/* uma frase em quatro é só tambor: luta longa também respira */M.muda=(b/16|0)%4===3;}
    if(n===1){if(i===0){E.push(g(b,.62),a(b+.01,.16,.5),g(b+.67,.26));if(R()<.5)E.push(s(b+1.67,.1));}else{const m=R()<.6?1:.55;E.push(g(b,.38*m),g(b+.67,.2*m));E.push(x(b+1,.07));}return E;}
    if(n<4){const[G,A]=PAD[M.pad],virada=n>2&&(j===14||j===6&&R()<.4);
      for(const t of G)if(no(t)&&!(virada&&t>=2)){if(n>2&&(t===0||t===2))E.push(...funda(q(t),.80));else E.push(g(q(t),t===0?.84:t%1?.42:.66));}
      if(virada){for(let k=0;k<6;k++)E.push(k%2?a(b+k*T3,.26+k*.07,.62):g(b+k*T3,.34+k*.08));}else for(const t of A)if(no(t))E.push(a(q(t),(t%1?.24:.40)+(n>2?.08:0)));
      for(let k=0;k<6;k++){const t=k*T3;if(R()<(n>2?.62:.42))E.push(s(b+t,.13));E.push(c(b+t,k%3===0?.115:.05));}
      if(n>2&&!M.muda)for(const[t,h,d]of FRASE[M.frase]||FRASE.a)if(t>=j&&t<j+2)E.push(...arco(b+t-j,h,d,.40,.9));
      return E;}
    /* chefe: três, pausa, três */
    const raiva=o.raiva||0;for(const t of[0,1,2])if(no(t)){E.push(...funda(q(t),t?.80:.95));E.push(fe(q(t),t?.13:.19));}
    if(i===2){if(j===14||j===6)for(let k=0;k<4;k++)E.push(g(b+1+k/4,.34+k*.12,.7),a(b+1.02+k/4,.16+k*.06,.55));else if(R()<.5)E.push(a(b+1.33,.24,.58),a(b+1.67,.32,.58));}
    for(let k=0;k<6;k++){const t=k*T3;if(R()<.45+raiva*.35)E.push(s(b+t,.12+raiva*.05));E.push(c(b+t,k%3===0?.10:.04+raiva*.02));if(raiva&&k%3===2)E.push(g(b+t,.36));}
    if(!M.muda)for(const[t,h,d]of FRASE_C[M.frase]||FRASE_C.a)if(t>=j&&t<j+2){E.push(...arco(b+t-j,h,d,.46,1));E.push(...arco(b+t-j,h+7,d,.20,0));}
    return E;};
  L.trecho=trecho;L.PULSO=(n,raiva)=>n>=4?(raiva?.56:.66):n===3?.585:n===2?.61:.72;

  /* ================= TOCAR ================= */
  const EQ=[['highpass',46,0,.7],['lowshelf',100,-7,.7],['peaking',520,-2,.9],['peaking',1700,-1.5,1],['highshelf',3200,4,.7]];
  let bus=null,ch={},B=null,abrindo=null,vivos=[],sop=null,sopT=0,sopFim=0;
  const abre=()=>{if(bus)return;const ac=audioCtx;bus=ac.createGain();bus.gain.value=0;/* canal da tela: o da música recua 16 dB a cada ameaça e a luta viraria soluço; aqui o recuo é o da ficha, 6 dB */{/* equalização medida (31/12): menos subgrave, que tapa o golpe e o Mac nem toca; menos barro no meio; um fio de pele e semente em cima */let u=bus;for(const[tp,hz,db,Q]of EQ){const q=ac.createBiquadFilter();q.type=tp;q.frequency.value=hz;q.Q.value=Q;q.gain.value=db;u.connect(q);u=q;}u.bus='tela';u.connect(ac.destination);}L.saidaEco=null;const e=V8.ecoDe&&V8.ecoDe();
    for(const f in FAM){const[,lp,pan,eco]=FAM[f],i=ac.createGain(),q=ac.createBiquadFilter(),p=ac.createStereoPanner();q.type='lowpass';q.frequency.value=lp;q.Q.value=.4;p.pan.value=pan;i.connect(q);q.connect(p);p.connect(bus);ch[f]=i;if(e){const z=ac.createGain();z.gain.value=eco;p.connect(z);if(!L.saidaEco){L.saidaEco=ac.createGain();L.saidaEco.gain.value=0;}z.connect(L.saidaEco);}}
    if(e){/* grave não vai para o eco: embola */const q=ac.createBiquadFilter();q.type='highpass';q.frequency.value=170;q.Q.value=.5;L.saidaEco.connect(q);q.connect(e);}};
  const carrega=()=>B?Promise.resolve(B):abrindo||(abrindo=(async()=>{try{const P=await __pacote('instrumentos'),N={};await Promise.all(NOTAS.map(async k=>{const s=atob(P[k]),u=new Uint8Array(s.length);for(let i=0;i<u.length;i++)u[i]=s.charCodeAt(i);N[k]=await audioCtx.decodeAudioData(u.buffer);}));return B=N;}catch(e){L.erro=e.message;console.warn('música da luta: '+e.message);return null;}finally{abrindo=null;}})());
  const nota=(f,k,t,r,v,en=0,du=0,de=0,sai=.09)=>{v*=FAM[f][4]*(IGUALA[k]||1);const b=B[k]||FERRO.includes(k)&&V8.abreSom(realAudio.buffers[k]);if(!b)return null;const ac=audioCtx,s=ac.createBufferSource(),G=ac.createGain();s.buffer=b;s.playbackRate.value=r;const A=G.gain;
    if(en){A.setValueAtTime(0,t);A.linearRampToValueAtTime(v,t+en);}else A.setValueAtTime(v,t);
    const max=(b.duration-de)/r;if(du){const d=Math.min(du,max-.05);A.setValueAtTime(v,t+Math.max(en,d-sai));A.linearRampToValueAtTime(0,t+d);s.start(t,de);s.stop(t+d+.02);}else s.start(t,de);
    s.connect(G);G.connect(ch[f]);const w={s,g:G,t};vivos.push(w);s.onended=()=>{G.disconnect();vivos=vivos.filter(q=>q!==w);};return w;};
  /* o sopro é um só, longo; outro entra por baixo antes de ele acabar. Do segundo degrau em diante ele pulsa com o tambor */
  const sopro=(t,n)=>{if(t<sopT)return;const k=outra('sopro'),r=AFINA[k],d=Math.min(B[k].duration/r-.6,10.5);sop=nota('sopro',k,t,r,n>1?.50:.40,sopFim?1.4:.25,d,0,1.6);sopFim=t+d;sopT=t+d-1.7;};
  const pulsa=(t0,p,n)=>{const G=ch.sopro.gain;if(n<2){G.setTargetAtTime(1,t0,.3);return;}for(let k=0;k<2;k++){const t=t0+k*p;G.setTargetAtTime(1.15,t,.03);G.setTargetAtTime(.42,t+p*.30,.07);G.setTargetAtTime(.95,t+p*.66,.03);G.setTargetAtTime(.45,t+p*.86,.06);}};
  let prox=0,batida=0,pulso=.61;
  const poe=(t0,n,o)=>{pulso=L.PULSO(n,o.raiva);for(const e of trecho(batida,n,o)){const t=Math.max(audioCtx.currentTime+.005,t0+(e.t-batida)*pulso+(R()-.5)*.014);nota(e.f,e.k,t,e.r,e.v,e.en||0,e.du?e.du*pulso:0,e.de||0);}sopro(t0,n);pulsa(t0,pulso,n);batida+=2;L.batida=batida;prox=t0+2*pulso;};
  const calaFuturo=t=>{for(const w of vivos)if(w.t>t){try{w.s.stop();}catch(e){}}};
  const some=(d)=>{const t=audioCtx.currentTime;for(const w of vivos){const A=w.g.gain;if(A.cancelAndHoldAtTime)A.cancelAndHoldAtTime(t);else A.cancelScheduledValues(t);A.setTargetAtTime(0,t,d/3);try{w.s.stop(t+d*1.7);}catch(e){}}};
  const vol=()=>(settings.musica??.8)/.8;
  const VOL=.46,DEGRAU=[1.2,1.2,1.23,1.11,1.05];/* medido em ferramentas/som/luta: ver DIRECAO-DE-AUDIO.md */

  const comeca=async()=>{if(L.toca||L.pede)return;L.pede=1;const ok=await carrega();L.pede=0;if(!ok||L.toca||!(L.nivel>0))return;abre();for(const k of FERRO)V8.abreSom(realAudio.buffers[k]);
    if(V8.trilha&&V8.trilha.para)V8.trilha.para();if(V8.musicaRara&&V8.musicaRara.toca)V8.musicaRara.para();
    L.toca=true;L.lutas++;L.fim='';batida=0;M.frase='';M.pad0=-1;sopT=0;sopFim=0;ch.sopro.gain.cancelScheduledValues(0);ch.sopro.gain.value=1;const t=audioCtx.currentTime+.04;ganho(0);for(const G of[bus,L.saidaEco])if(G){G.gain.cancelScheduledValues(0);G.gain.value=bus.alvo||0;}
    /* a pancada que abre, com a sacudida das sementes por baixo */for(const e of[...funda(0,.95),x(0,.2)])nota(e.f,e.k,t+e.t,e.r,e.v);prox=t+.004;};
  const acaba=como=>{if(!L.toca)return;L.toca=false;L.fim=como;const t=audioCtx.currentTime,p=pulso;
    if(como==='morte')some(.35);/* só corta: dali em diante quem soa é a névoa (83b) */
    else if(como==='venceu'){/* fecha no próximo tempo */let q=prox-2*p;while(q<t+.06)q+=p;calaFuturo(q-.02);const z=vivos.filter(w=>w.t<=q);for(const w of z){const A=w.g.gain;A.cancelScheduledValues(q);A.setTargetAtTime(0,q,.5);try{w.s.stop(q+2.6);}catch(e){}}
      for(const e of funda(0,1))nota(e.f,e.k,q+e.t,e.r,e.v);if(L.chefe)nota('ferro','armaMetalGrave1',q,.44,.22);ch.sopro.gain.cancelScheduledValues(q);ch.sopro.gain.setValueAtTime(1,q);nota('sopro','didge4',q,1.006,.34,.05,4.6,0,4);
      nota('arco','arcadaAs3',q+.05,.297,.42,.12,6.2,.75,5);nota('arcoAlto','arcadaAs3',q+.1,.595,.15,.3,3.4,.7,2.8);nota('arco','arcadaE4',q+.05,.315,.2,.12,5.2,.8,4.2);}
    else{/* fugiu, ou perdeu você de vista: o tambor se afasta */calaFuturo(t+.02);some(4.5);for(let i=0;i<4;i++)nota('grave',outra('grave'),prox+i*p*2,.82,.40*Math.pow(.6,i));}
    L.solta=t+14;};
  const ganho=()=>{if(!bus)return;const d=V8.duck>.02?Math.min(1,V8.duck):0,v=VOL*DEGRAU[L.nivel||3]*vol()*settings.volume*(V8.pausa?.3:1)*(V8.nado&&V8.nado.sub>.5?.3:1)*(typeof narration!=='undefined'&&narration&&narration.active?.35:1)*(V8.calaT>0?.05:1)*(1-.5*d);bus.alvo=v;for(const G of[bus,L.saidaEco])/* o eco sai antes do volume geral: anda junto */if(G)G.gain.setTargetAtTime(v,audioCtx.currentTime,d?.09:.45);};

  /* ================= QUANTO PERIGO ================= devolve [degrau, chefe, raiva] */
  let quente=0,arrasta=0,visto=new Set(),matou=0;
  const perigo=q=>{if(player.dead||!started)return[0,0,0];if(player.atkT>0||player.hurtT>0)quente=5;else quente-=q;let n=0,peso=0,perto=1e9,chefe=null;
    for(const e of visto)if(e.dead||e.hp<=0){matou=2.5;visto.delete(e);}
    for(const e of enemies){if(e.dead||e.gone||e.zone!==player.zone)continue;if(!(e.state==='chase'||e.atkT>0||e.slamT>0||e.grabT>0))continue;
      const bicho=e.animal;if(bicho&&!/lobo|urso|javali|cão|cao|cães|porco/i.test((e.name||'')+(e.kind||'')))continue;
      /* dragão: só depois que a luta é luta; a espreita e a chegada são do silêncio */const D=e.cr||e.ng;if(D&&!/^(luta|voo)$/.test(D.est))continue;
      const boss=e.boss||!!D,d=Math.hypot(e.pos.x-player.pos.x,e.pos.z-player.pos.z);if(d>(boss?60:30))continue;n++;visto.add(e);perto=Math.min(perto,d);peso+=bicho?.5:e.eco?clamp((e.maxHp||100)/140,.7,3):/^(ogro|tentac)/.test(e.kind||'')?3:1;/* a vida dos soltos cresce com a região e não diz o tamanho; a de luta própria (eco) diz */if(boss)chefe=e;}
    if(!n){arrasta=0;return[0,0,0];}if(quente>0)arrasta+=q;if(chefe)return[4,1,chefe.hp/(chefe.maxHp||1)<.5?1:0];const vida=player.hp/(player.maxHp||1);
    if(peso>=3||quente>0&&(vida<.35||arrasta>28))/* duelo que se arrasta também sobe */return[3,0,0];return[quente>0||perto<7?2:1,0,0];};
  let tq=0,sobra=0,entra=0,desce=0,o={raiva:0};
  L.tick=dt=>{if(!audioCtx||audioCtx.state!=='running'||!realAudio.ready)return;if((tq+=dt)>=.2){const q=tq;tq=0;if(matou>0)matou-=q;
      let[n,c,r]=L.forca?[L.forca,L.forca>3?1:0,L.raiva||0]:perigo(q);if(!L.ligada||vol()<=.01)n=0;ganho();
      if(n>0){sobra=0;entra+=q;if(n>=L.nivel){L.nivel=n;desce=0;}else if((desce+=q)>4){L.nivel=n;desce=0;}if(c)L.chefe=1;else if(L.nivel<4)L.chefe=0;o.raiva=r;if(!L.toca&&entra>.55)comeca();}
      else{entra=0;if(player.dead&&L.toca){acaba('morte');L.nivel=0;}else if(L.toca){sobra+=q;if(matou>0&&sobra>.35||sobra>3.5||!L.ligada){acaba(matou>0?'venceu':'fugiu');L.nivel=0;matou=0;}}else L.nivel=0;if(!L.toca){visto.clear();desce=0;}}
      if(!L.toca&&B&&!vivos.length&&audioCtx.currentTime>(L.solta||0)&&entra===0)B=null;/* nada fica aberto fora da luta */}
    if(L.toca&&!V8.pausa){const t=audioCtx.currentTime;if(prox<t-.02){if(batida)L.atrasos++;prox=t+.03;}/* o quadro travou: volta no próximo tempo, sem correr atrás */if(prox-t<.6)poe(prox,Math.max(1,L.nivel),o);}};
  const _ua=updateAmbient;updateAmbient=function(dt){_ua(dt);L.tick(dt);};

  if(V8.console&&V8.console.C){const D=V8.console.diz;V8.console.C.combate={g:'Teste',d:'música da luta: toca um degrau sem inimigo, ou liga e desliga',u:'combate [1 | 2 | 3 | chefe | raiva | venceu | fugiu | sim | nao]',op:()=>['1','2','3','chefe','raiva','venceu','fugiu','sim','nao'],f:q=>{const k=(q&&q[0]||'').toLowerCase();
    if(k==='sim'||k==='nao'){L.ligada=k==='sim';try{localStorage.setItem('b-luta',k);}catch(e){}return D('música da luta '+(L.ligada?'ligada':'desligada'));}
    if(k==='venceu'||k==='fugiu'){L.forca=null;L.raiva=0;L.nivel=0;acaba(k);return D(k);}
    const n={1:1,2:2,3:3,chefe:4,raiva:4}[k];if(n){L.forca=n;L.raiva=k==='raiva'?1:0;L.nivel=n;return D('degrau '+n+'. Para acabar: combate venceu, ou combate fugiu');}
    D((L.ligada?'':'Desligada. ')+(L.toca?'Tocando o degrau '+L.nivel+(o.raiva?', com raiva':''):'Quieta')+'. '+L.lutas+' lutas nesta sessão, '+L.atrasos+' atrasos.');}};}
}
