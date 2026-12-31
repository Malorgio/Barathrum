/* ---------- V8.89zz3e — AS TRILHAS DO LUGAR ----------
   Pedido de Felipe, 31/12/2026: "sinto falta de mais trilhas de ambiente, discretas mas presentes".
   Antes: uma peça calma de 50 s, igual em toda parte, e depois 2,5 a 5,5 minutos sem nada; as cenas raras só existiam em alguns lugares. Campo, mata de dia, costa e quase toda cidade não tinham música própria.
   Agora cada terra e cada cidade tem a sua frase, tocada nota por nota com os instrumentos já aprovados (VCSL, CC0, 28/12), e a hora do dia decide como ela sai:
     manhã: flauta sozinha · dia: corda pergunta, flauta responde · tarde: a frase de trás para a frente, mais lenta · noite: grave, três notas e muito espaço.
   Continua valendo: uma música por vez, o perigo cala, e entre uma e outra sempre há silêncio (75 a 150 s; à noite, até 190). Nenhuma gravação nova. ?trilhas=antes desliga, para comparar. */
trilhas:{
  const M=V8.musicaRara,R=Math.random,L=V8.trilhaLugar={toca:null,falta:70+R()*40,ultima:'',tocadas:[],erro:'',lugar:'',parte:'',LUGAR:null};if(SOM_ANTIGO||!M||!M.poe||/[?&]trilhas=antes/.test(location.search))break trilhas;
  const sorte=l=>l[R()*l.length|0],{ss}=V8;
  /* r: a nota de repouso (49 = dó sustenido 3). m: as frases, em semitons a partir dela. p: segundos entre notas. b: o que segura o fundo (didge, corda ou quinta).
     par: segunda voz paralela, como canto de igreja velha. s: semente. q: pele, [intervalo, toques, volume]. onda: chocalho que rola como água */
  const LUGAR={
    campo:{r:50,m:[[0,3,5,7,5],[7,5,3,2,0],[0,5,3,-2,0]],p:5.2,b:'quinta'},
    mata:{r:47,m:[[0,3,2,0],[7,3,5,2,0],[0,-2,3,2]],p:5.8,b:'corda',s:1},
    brejo:{r:49,m:[[0,1,0,-2],[3,1,0],[0,-2,1,0]],p:6.6,b:'didge',onda:1},
    gelo:{r:47,m:[[0,7,12,10],[12,7,5,0],[0,7,14,12]],p:6.4,b:'quinta'},
    areia:{r:49,m:[[0,1,3,1,0],[5,3,1,0],[0,-2,1,0]],p:5.6,b:'corda',s:1},
    cinza:{r:49,m:[[0,3,1],[-2,1,0],[5,1,0]],p:7.2,b:'didge',q:[9.5,4,.2]},
    costa:{r:45,m:[[0,7,9,7],[9,7,5,2,0],[0,5,7,5]],p:5.4,b:'corda',onda:1},
    lago:{r:50,m:[[7,5,7,3],[0,7,5,3],[3,2,0,-2]],p:6.2,b:'corda',onda:1},
    aldermere:{r:50,m:[[0,2,3,2,0],[3,5,3,2,0],[0,-2,0,3,2]],p:5,b:'corda',par:7},
    nevoeiro:{r:48,m:[[0,-2,0,3,2],[3,2,0,-2,0],[0,3,5,3,2]],p:5.6,b:'corda',par:7},
    aurelia:{r:50,m:[[0,2,5,7,9,7],[9,7,5,2,0],[7,9,7,5,2]],p:4.6,b:'quinta',s:1},
    ferrugal:{r:49,m:[[0,3,0,-2],[-2,0,3,5],[3,0,-2,0]],p:5.4,b:'didge',q:[2.9,14,.26]},
    ukhumar:{r:49,m:[[0,1,3,5,3,1],[5,3,1,0],[7,5,3,1,0]],p:4.8,b:'corda',s:1},
    derradeira:{r:49,m:[[0,-2,-4],[3,0,-2],[3,2,0]],p:7.6,b:'corda',q:[14,3,.22]},
    salmoura:{r:45,m:[[7,9,7,5],[0,5,7,5,0],[12,9,7,5]],p:5.2,b:'quinta',onda:1},
    hrafnvik:{r:47,m:[[0,7,5,0],[7,5,3,0],[0,3,5,7]],p:5.8,b:'quinta',q:[2.8,12,.24]},
    leonathar:{r:50,m:[[0,3,5,3],[7,5,3,0],[0,5,7,5]],p:5.2,b:'quinta',q:[4.4,9,.26]},
    morkberath:{r:49,m:[[0,1,0,-4],[3,1,0],[7,8,7,3]],p:6,b:'didge',par:7},
    anathelion:{r:48,m:[[0,1,4,5,4,1,0],[7,5,4,1,0],[4,5,7,5,4]],p:4.2,b:'quinta'},
    lumia:{r:52,m:[[0,7,9,7],[9,7,2,0],[2,7,9,2]],p:6.4,b:'quinta'}};
  /* medido: cada par lugar e hora toca de verdade pela mesma mesa e chega ao mesmo volume percebido (ferramentas/som/trilhas.js) */
  const GANHO=L.GANHO={campo:{manha:0.93,dia:0.92,tarde:0.97,noite:0.89},mata:{manha:0.99,dia:1.03,tarde:1.07,noite:1.02},brejo:{manha:0.99,dia:0.99,tarde:1.01,noite:0.95},gelo:{manha:1.03,dia:1.06,tarde:1.06,noite:1.05},areia:{manha:0.96,dia:0.98,tarde:1.04,noite:0.99},cinza:{manha:0.99,dia:0.98,tarde:1.01,noite:0.93},costa:{manha:0.97,dia:1.01,tarde:1.05,noite:1},lago:{manha:1,dia:0.99,tarde:1.03,noite:1.02},aldermere:{manha:0.93,dia:0.94,tarde:0.98,noite:0.94},nevoeiro:{manha:0.96,dia:0.98,tarde:1.01,noite:1},aurelia:{manha:0.93,dia:0.97,tarde:0.98,noite:0.96},ferrugal:{manha:0.91,dia:0.88,tarde:0.9,noite:0.87},ukhumar:{manha:0.92,dia:0.92,tarde:0.95,noite:0.96},derradeira:{manha:1.03,dia:1.05,tarde:1.06,noite:1},salmoura:{manha:0.96,dia:0.99,tarde:0.99,noite:1.01},hrafnvik:{manha:0.98,dia:0.95,tarde:0.97,noite:1.01},leonathar:{manha:0.95,dia:0.92,tarde:0.9,noite:0.94},morkberath:{manha:0.97,dia:0.95,tarde:1,noite:0.94},anathelion:{manha:0.88,dia:0.9,tarde:0.91,noite:0.97},lumia:{manha:1.03,dia:1.05,tarde:1.06,noite:1.01}};
  const CIDADE={'Aldermere':'aldermere','Aurelia':'aurelia','Ferrugal':'ferrugal','Ukhumar':'ukhumar','Derradeira':'derradeira','Salmoura':'salmoura','Hrafnvik':'hrafnvik','Vila do Nevoeiro':'nevoeiro','Leonathar':'leonathar','Morkberath':'morkberath','Anathelion':'anathelion'};
  const cabe=n=>{while(n<43)n+=12;while(n>63)n-=12;return n;};
  /* medido nota por nota: no pacote, a flauta e o didgeridoo variam até 9 dB de uma nota para outra; aqui a melodia sai lisa */
  const IGUAL={didge1:.56,didge2:1,didge3:1.6,didge4:1.1,didge5:1.1,flautaC3:1.41,flautaC4:1.26,flautaD3:1.12,flautaE3:.75,flautaFs3:.63,flautaGs3:.67,arcadaAs3:1,arcadaC4:.8,arcadaD4:.63,arcadaE4:1.6,arcadaFs4:1.1,arcadaGs4:1.9};
  const corda=(t,n,v=.2,lado=-.2)=>{const e=M.nota('arcada',cabe(n),.42,.75);return e&&[t,e[0],e[1],v,1700,lado+(R()-.5)*.2,1.7,2];},flauta=(t,n,v=.13)=>{const e=M.nota('flauta',cabe(n),.8,1.22);return e&&[t,e[0],e[1],v,2600,.15+R()*.25,.6,2.4];},
    didge=(t,r,v=.32)=>{const n=M.um('didge',5);return[t,n,M.AFINA[n]*Math.pow(2,(r-49)/12),v,1300,-.1,1.6,3];},pele=(t,v)=>[t,sorte(['pele1','pele2']),.78+R()*.05,v*(.8+R()*.35),950,.1,0],
    semente=(t,v=.1)=>[t,M.um('semente',4),.82+R()*.12,v,3800,.45,0],onda=(t,v=.07)=>[t,'semente5',.62+R()*.12,v,2400,(R()-.5)*1.1,1.4];
  const usou={},frase=n=>{const F=LUGAR[n].m;let k;do k=R()*F.length|0;while(F.length>1&&k===usou[n]);usou[n]=k;return F[k];};
  /* a peça inteira: lista de toques [tempo, gravação, altura, volume, corte, lado, entrada], a mesma forma da música rara */
  const PARTES={
    manha:C=>{const l=[],p=C.p*1.05;let t=2.5;l.push(corda(0,C.r,.10));for(const g of C.f){l.push(flauta(t,C.r+g,.135));t+=p*(.9+R()*.25);}t+=2.5;l.push(corda(t-3,C.r,.11));for(const g of C.f2.slice(-3)){l.push(flauta(t,C.r+g,.115));t+=p*1.15;}l.push(corda(t,C.r,.13));return[l,t];},
    dia:C=>{const l=[],p=C.p;let t=3;for(const g of C.f){l.push(corda(t,C.r+g,.19));if(C.par)l.push(corda(t+.12,C.r+g+C.par,.11,.2));t+=p*(.92+R()*.2);}t+=1.5;const v=C.f2.slice(0,3);v.forEach(g=>{l.push(flauta(t,C.r+g,.12));t+=p*1.1;});l.push(corda(t,C.r,.17));if(C.par)l.push(corda(t+.15,C.r+C.par,.09,.2));return[l,t];},
    tarde:C=>{const l=[],p=C.p*1.25;let t=2.5;const f=[...C.f].reverse();if(f[f.length-1]!==0)f.push(0);for(const g of f){l.push(corda(t,C.r+g-(g>4?12:0),.20));if(C.par)l.push(corda(t+.15,C.r+g+C.par,.09,.2));t+=p*(.95+R()*.2);}l.push(flauta(t-p*.4,C.r+sorte([3,5,7]),.10),corda(t+2,C.r,.15));return[l,t+2];},
    noite:C=>{const l=[];let t=5+R()*2;const f=C.f,g=[f[0],f[f.length>>1],f[f.length-1]];for(const q of g){l.push(corda(t,C.r+q-(q>2?12:0),.21));t+=9+R()*4;}if(R()<.5)l.push(flauta(t-6,C.r+sorte([0,3]),.08));l.push(corda(t,C.r,.14));return[l,t];}};
  const peca=L.peca=(n,parte)=>{const C={...LUGAR[n],f:frase(n)};C.f2=frase(n);const[l,fim]=PARTES[parte](C),noite=parte==='noite',manha=parte==='manha';
    /* o fundo segura a peça inteira; de manhã quase não aparece */const fv=manha?.5:noite?1:.8;
    if(C.b==='didge'&&!manha)for(let t=0;t<fim-6;t+=11+R()*5)l.push(didge(t,C.r,.30*fv));else for(let t=0;t<fim-5;t+=8.5+R()*2.5){l.push(corda(t,C.r-12,.13*fv,-.35));if(C.b==='quinta')l.push(corda(t+3.5+R(),C.r-5,.09*fv,.3));}
    if(C.q&&!manha){const[iv,k,v]=C.q,x=noite?2:1;let t=4;for(let i=0;i<k/x&&t<fim+2;i++){l.push(pele(t,v*(noite?.8:1)*Math.min(1,.5+i*.17)));t+=iv*x*(.95+R()*.1);}}
    if(C.s&&!noite)for(let t=6+R()*4;t<fim;t+=9+R()*6){l.push(semente(t));if(R()<.5)l.push(semente(t+.7+R()*.2,.06));}
    if(C.onda)for(let t=1+R()*3;t<fim;t+=7+R()*5)l.push(onda(t));
    const g=GANHO[n]&&GANHO[n][parte]||1;return l.filter(Boolean).map(q=>{q[3]*=g*(IGUAL[q[1]]||1);return q;});};
  L.LUGAR=LUGAR;L.PARTES=Object.keys(PARTES);
  /* ---- onde e quando ---- o relógio do jogo é o mesmo com o dia curto ou com o ciclo de 90 minutos */
  L.agora=h=>h>=4.9&&h<8?'manha':h>=8&&h<16.8?'dia':h>=16.8&&h<19.5?'tarde':'noite';
  L.daqui=()=>{const p=player.pos;if(player.zone==='lumia')return'lumia';if(player.zone!=='vila')return'';const c=V8.cidadeEm&&V8.cidadeEm(p.x,p.z);if(c&&CIDADE[c.nome])return CIDADE[c.nome];
    const W=V8.pesos||{};for(const k of['aurelia','derradeira','nevoeiro','ferrugal','hrafnvik','salmoura','ukhumar'])if((W[k]||0)>1.4)return k;
    if((W.lago||0)>.4)return'lago';if((W.montanha||0)>.4)return'gelo';if((W.bosque||0)>.4||(W.morto||0)>.4)return'mata';
    const T=V8.terras?V8.terras(p.x,p.z):{};if(V8.ilha&&V8.ilha.costa&&V8.ilha.costa(p.x,p.z)<150)return'costa';
    let n='campo',m=.42;for(const[k,q]of[['gelo','gelo'],['areia','areia'],['cinza','cinza'],['brejo','brejo'],['afogada','brejo'],['mata','mata']])if((T[k]||0)>m){m=T[k];n=q;}
    return n==='campo'&&groundH(p.x,p.z)>170?'gelo':n;};
  let bus=null,vivos=[],fim=0,acabou=-99,visto={};const vol=()=>(settings.musica??.8)/.8*settings.volume;
  const abre=()=>{if(bus)return;bus=audioCtx.createGain();bus.bus='musica';bus.gain.value=0;bus.connect(audioCtx.destination);const e=V8.ecoDe&&V8.ecoDe();if(e){const s=audioCtx.createGain();s.gain.value=.9;bus.connect(s);s.connect(e);}};
  const solta=()=>{L.toca=null;fim=0;acabou=audioCtx?audioCtx.currentTime:0;const n=L.parte==='noite';L.falta=(n?100:75)+R()*(n?90:75);};
  const apaga=d=>{const t=audioCtx.currentTime;for(const v of vivos){const a=v.g.gain;if(a.cancelAndHoldAtTime)a.cancelAndHoldAtTime(t);else a.cancelScheduledValues(t);a.setTargetAtTime(0,t,d/3);try{v.s.stop(t+d*1.6);}catch(e){}}vivos=[];solta();};
  L.para=()=>{if(L.toca)apaga(2);};
  L.comeca=async(n,parte)=>{if(L.toca||!LUGAR[n])return false;const id=L.toca=n+' '+(parte=parte||L.agora(dayCycle.hour));try{abre();const l=peca(n,parte),B=await M.abreNotas(l);
      /* outra música entrou, ou o perigo chegou, enquanto as notas abriam */if(L.toca!==id)return false;if(M.toca||V8.trilha&&V8.trilha.toca){solta();return false;}
      const q=M.poe(audioCtx,l,B,audioCtx.currentTime+.3,bus);vivos=q.V;fim=q.fim;L.ultima=id;L.tocadas.push(id);if(L.tocadas.length>40)L.tocadas.shift();return true;}
    catch(e){L.erro=e.message;console.warn('trilha do lugar '+e.message);L.toca=null;L.falta=300;return false;}};
  const perigo=()=>V8.duck>.15||player.atkT>0||player.hurtT>0||player.dead||V8.trilha&&V8.trilha.luta&&V8.trilha.luta()[0]>0;
  let tq=0;const _ua=updateAmbient;updateAmbient=function(dt){_ua(dt);if((tq+=dt)<.25||!audioCtx||!realAudio.ready||!started)return;const q=Math.min(tq,1);tq=0;const t=audioCtx.currentTime,T=V8.trilha,p=perigo();
    if(bus)bus.gain.setTargetAtTime(vol()*(V8.nado&&V8.nado.sub>.5?.3:1)*(V8.pausa?.35:1)*(narration&&narration.active?.35:1)*(V8.calaT>0?.05:1),t,.4);
    if(L.toca){if(vivos.length&&(p||player.dead))apaga(1.5);else if(vivos.length&&(M.toca||T&&T.toca))apaga(4);else if(fim&&t>fim+.4){vivos=[];solta();}
      /* as outras duas esperam esta acabar e um silêncio depois dela */if(T)T.falta=Math.max(T.falta,60);M.falta=Math.max(M.falta,75);return;}
    if(p){L.falta=Math.max(L.falta,50);return;}/* o som de descoberta (89zz3e-descoberta) toca primeiro; a trilha da cidade vem depois dele */if(V8.descoberta&&V8.descoberta.toca){L.falta=Math.max(L.falta,20);return;}if(M.toca||T&&T.toca){L.falta=Math.max(L.falta,50);acabou=t;return;}if(vol()<=.01||V8.pausa)return;
    const n=L.daqui(),h=L.agora(dayCycle.hour);if(!n){L.lugar='';return;}
    /* chegar a uma cidade e virar a hora chamam a trilha mais cedo, nunca em cima da anterior */
    if(n!==L.lugar){if(LUGAR[n]&&Object.values(CIDADE).includes(n)&&!(t-visto[n]<600)){L.falta=Math.min(L.falta,Math.max(10+R()*10,60-(t-acabou)));visto[n]=t;}L.lugar=n;}
    if(h!==L.parte){if(L.parte)L.falta=Math.min(L.falta,Math.max(12+R()*18,60-(t-acabou)));L.parte=h;}
    if((L.falta-=q)<=0)L.comeca(n,h);};
}
