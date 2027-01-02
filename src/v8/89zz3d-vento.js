/* ---------- V8.89zz3d — O VENTO EM SOPROS ----------
   Felipe, 28/12/2026: "o som do vento está cansativo, repetitivo e previsível".
   Era um tapete: a mesma gravação de dezesseis segundos, sem pausa, com uma rajada só mandando em tudo.
   Agora o vento é feito de sopros soltos. Cada um sorteia gravação (sete, conforme o chão), trecho, altura, brilho, lado, duração e força,
   chega de um lado e passa para o outro. O tempo tem humor: parado, brisa e vento, que se alternam sem hora marcada; parado é quase silêncio.
   Tempestade não para. Nenhuma gravação nova: as sete já eram do jogo. */
ventos:{
  const V=V8.ventos={humor:'brisa',ate:0,prox:2,vivos:[],n:0,log:[],cala(){},sopra(){}};if(SOM_ANTIGO)break ventos;
  const R=Math.random,{ss,mix}=V8,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),expo=m=>-Math.log(1-R()*.97)*m,usado={},ult=[];
  /* quanto cada gravação cabe em cada chão, e até onde ela pode subir ou descer de altura sem soar falsa */
  const G={wind:[.68,1.12],ventoLargo1:[.66,1.18],ventoNeve1:[.60,1.02],nevasca1:[.70,1.08],ventodeserto1:[.72,1.20],rajadadeserto1:[.70,1.10],pinho1:[.78,1.12]};
  const peso=c=>{const campo=clamp(1-c.gelo-c.areia-c.arv*.7,0,1);return{
    wind:.9*campo+.25*c.arv+.2*c.gelo,ventoLargo1:1.2*campo+.4*c.arv+1.1*c.gelo+.5*c.areia+1.2*c.alto,ventoNeve1:.22*campo+1.6*c.gelo+.7*c.alto,nevasca1:.5*campo+.9*c.gelo,
    ventodeserto1:.7*campo+2*c.areia+.6*c.brejo,rajadadeserto1:.35*campo+1.7*c.areia,pinho1:.45*campo+3*c.arv};};
  const sorteia=c=>{const P=peso(c);let s=0;for(const n in P){if(!realAudio.buffers[n])P[n]=0;if(ult[ult.length-1]===n)P[n]*=.08;else if(ult.includes(n))P[n]*=.45;s+=P[n];}if(s<=0)return null;let r=R()*s;for(const n in P)if((r-=P[n])<=0&&P[n]>0)return n;return null;};
  /* trecho longe dos últimos três usados da mesma gravação */
  const trecho=(n,livre)=>{const U=usado[n]||(usado[n]=[]);let de=0,m=-1;for(let i=0;i<7;i++){const x=.05+R()*livre,d=Math.min(9,...U.map(u=>Math.abs(u-x)));if(d>m){m=d;de=x;}}U.push(de);if(U.length>3)U.shift();return de;};
  const N=48,curva=(pico,sobe,garoa)=>{const c=new Float32Array(N),a=R()*6.3,b=R()*6.3,f1=2+R()*3,f2=5+R()*5;for(let i=0;i<N;i++){const u=i/(N-1),e=u<sobe?Math.pow(ss(0,sobe,u),1.35):Math.pow(1-ss(sobe,1,u),1.15);c[i]=pico*e*(1+garoa*(.6*Math.sin(u*f1*6.28+a)+.4*Math.sin(u*f2*6.28+b)));}c[0]=c[N-1]=0;return c;};
  const sopro=(c,forca,sombra)=>{const n=sorteia(c);if(!n||!ambMaster)return false;const b=realAudio.buffers[n],real=V8.abreSom(b);if(!real)return false;const ac=audioCtx,t=ac.currentTime+.05,[lo,hi]=G[n],r=mix(lo,hi,R()),D=b.duration-.15;
    const L=Math.min(D*.94,(4.5+expo(5.5)+Math.min(forca,1.3)*3)*r),dur=L/r,de=trecho(n,Math.max(0,D-L)),pico=V8.trimLeito(n)*forca;
    const s=ac.createBufferSource(),hp=ac.createBiquadFilter(),lp=ac.createBiquadFilter(),eq=ac.createBiquadFilter(),g=ac.createGain(),p=ac.createStereoPanner();s.buffer=real;b.uso=t+dur;s.playbackRate.setValueAtTime(r*(.96+R()*.05),t);s.playbackRate.linearRampToValueAtTime(r*(.98+R()*.06),t+dur*.5);s.playbackRate.linearRampToValueAtTime(r*(.93+R()*.06),t+dur);
    /* cada sopro tem um corpo: grave e surdo, ou claro e fino. O brilho sobe com a força e cai antes do volume */
    const claro=clamp(R()*.75+forca*.17-(sombra?.3:0),0,1),f0=mix(260,900,claro),f1=mix(750,6800,claro*claro);hp.type='highpass';hp.frequency.value=mix(35,240,R()*R());lp.type='lowpass';lp.Q.value=.4;eq.type='peaking';eq.frequency.value=180*Math.pow(8,R());eq.Q.value=.6+R()*.8;eq.gain.value=-5+R()*9;
    const sobe=.22+R()*.42;lp.frequency.setValueAtTime(f0,t);lp.frequency.exponentialRampToValueAtTime(f1,t+dur*sobe);lp.frequency.exponentialRampToValueAtTime(f0*.8,t+dur*.96);
    g.gain.value=0;g.gain.setValueCurveAtTime(curva(pico,sobe,.10+R()*.16),t,dur-.02);const lado=R()<.5?-1:1,l=.15+R()*.55;p.pan.setValueAtTime(-lado*l,t);p.pan.linearRampToValueAtTime(lado*l*(.3+R()*.7),t+dur);
    s.connect(hp);hp.connect(eq);eq.connect(lp);lp.connect(g);g.connect(p);p.connect(ambMaster);s.start(t,de,L);const v={s,g,p,fim:t+dur};V.vivos.push(v);s.onended=()=>{p.disconnect();V.vivos=V.vivos.filter(q=>q!==v);};
    ult.push(n);if(ult.length>3)ult.shift();V.n++;V.log.push([+t.toFixed(1),n,+dur.toFixed(1),+r.toFixed(2),+forca.toFixed(2),f1|0,V.humor]);if(V.log.length>80)V.log.shift();return true;};
  V.cala=()=>{const t=audioCtx.currentTime;for(const v of V.vivos)if(!v.cai){v.cai=1;const a=v.g.gain;a.cancelAndHoldAtTime(t);a.setTargetAtTime(0,t,.5);try{v.s.stop(t+2.5);}catch(e){}}};
  /* humor: quanto dura (s), espera média entre sopros (s), força */
  const HUM={parado:{dur:[18,45],falta:11,f:.55,max:20},brisa:{dur:[25,85],falta:7,f:1.15,max:15},vento:{dur:[16,50],falta:3.2,f:2.0,max:8}};
  const muda=(c)=>{const w=clamp(c.w,0,1.2),P={parado:1.25*(1-.75*w),brisa:1.1,vento:.25+1.5*w};P[V.humor]*=.25;if(c.storm>.4){P.parado=0;P.brisa=.3;P.vento=3;}let r=R()*(P.parado+P.brisa+P.vento);V.humor=(r-=P.parado)<=0?'parado':(r-=P.brisa)<=0?'brisa':'vento';const[a,b]=HUM[V.humor].dur;V.ate=a+R()*(b-a);
    V.prox=Math.min(V.prox,HUM[V.humor].falta*(.3+R()));};
  V.sopra=(q,c)=>{if((V.ate-=q)<=0)muda(c);const h=HUM[V.humor],w=clamp(c.w,0,1.3);if((V.prox-=q)>0)return;const topo=c.storm>.4?4:3;if(V.vivos.length>=topo){V.prox=1.5+R()*2;return;}
    /* força de distribuição torta: muitos sopros leves, poucos fortes */
    const forca=clamp(h.f*(.42+.75*w)*(.35+1.05*Math.pow(R(),1.7))*(1-.35*c.arv)*(1-.4*c.brejo)*(1+.35*c.alto)*(.35+.65*c.k),.06,2.6);
    if(!sopro(c,forca)){V.prox=.6;return;}
    /* às vezes vem em par, o segundo mais surdo; às vezes não vem nada por um bom tempo */
    V.prox=c.storm>.4?1.2+expo(2.4):R()<.2?1.2+R()*2.5:Math.min(h.max,1.5+expo(h.falta));};
  V.sopro=sopro;
}
