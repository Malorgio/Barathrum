/* ---------- V8.00d — TETO DE 30 QUADROS: FÔLEGO PARA A SESSÃO LONGA ----------
   O MacBook Air M1 não tem ventoinha. Onde a placa conseguia 35 a 43 FPS ela desenhava tudo isso, esquentava, e depois de
   um tempo caía para 21 a 26 (FASES.md, 29/12). Com teto de 30, quadro pronto antes da hora espera a volta seguinte da tela:
   a placa descansa a sobra, esquenta menos e o ritmo fica igual quadro a quadro (duas voltas da tela de 60 Hz para cada um).
   Vale para tudo que usa requestAnimationFrame (jogo, HUD, minimapa), não só para o desenho.

   O ajuste de resolução do preset M1 (game-source, bloco V7.3) media a média do quadro e só subia a imagem abaixo de 27 ms,
   o que com teto nunca acontece. Com o teto ligado, quem decide é a conta de quadros atrasados, aqui:
   - desce um degrau (×0,88, até 0,72) quando mais de 10% dos quadros de 3 s passam de 40 ms;
   - sobe um degrau (×1,07, até 1) depois de 15 s com menos de 2% atrasados; se a subida fizer atrasar, a espera dobra (até 2 min).

   Desligar: V8.teto.liga=false (vale na hora) ou localStorage 'barathrum-teto'='livre' (vale ao abrir). Números: V8.teto.conta(). */
{
  const T=V8.teto={liga:localStorage.getItem('barathrum-teto')!=='livre',fps:30,quadros:0,atrasados:0,pulados:0,subidas:0,descidas:0};
  const raf0=window.requestAnimationFrame.bind(window),caf0=window.cancelAnimationFrame.bind(window);
  let fila=new Map(),id=1,pedido=0,ultimo=0;
  /* a tela bate a 60 Hz (16,7 ms): espera-se até 28 ms, para o quadro sair sempre na segunda volta, nunca na terceira */
  const folga=()=>1000/T.fps-5;
  const volta=t=>{
    if(T.liga&&ultimo&&t-ultimo<folga()&&t-ultimo>0){T.pulados++;pedido=raf0(volta);return;}
    pedido=0;ultimo=t;const f=fila;fila=new Map();
    for(const cb of f.values()){try{cb(t);}catch(e){console.error(e);}}
  };
  window.requestAnimationFrame=cb=>{const n=id++;fila.set(n,cb);if(!pedido)pedido=raf0(volta);return n;};
  window.cancelAnimationFrame=n=>{if(!fila.delete(n))caf0(n);};
  T.conta=()=>({liga:T.liga,quadros:T.quadros,atrasados:T.atrasados,pctAtraso:T.quadros?+(100*T.atrasados/T.quadros).toFixed(1):0,
    escala:window.__barathrum73?+window.__barathrum73.perf.scale.toFixed(3):null,subidas:T.subidas,descidas:T.descidas,espera:Math.round(gEspera/1000)});

  /* ---- resolução do preset M1 com o teto ligado ---- */
  let gT=0,gAcc=0,gN=0,gAtr=0,gBom=0,gEspera=15000,subiuEm=0,ini=0;
  const _us=updateSystems;
  updateSystems=function(dt){
    const B=window.__barathrum73,P=B&&B.perf,m1=settings.quality==='m1'&&T.liga&&P;
    if(m1){P.acc=0;P.n=0;}/* a regra antiga (média < 27 ms para subir) fica parada enquanto o teto vale */
    _us(dt);
    if(!m1||V8.meioPasso)return;/* quadro demorado anda em vários passos: conta uma vez */
    const now=performance.now(),ms=gT?now-gT:0;gT=now;
    if(!started){ini=0;return;}if(!ini)ini=now;
    if(now-ini<20000||ms<=0||ms>150)return;/* carga e os primeiros 20 s não contam, como na regra antiga */
    T.quadros++;gN++;gAcc+=ms;if(ms>40){gAtr++;T.atrasados++;}
    if(gAcc<3000)return;
    const pct=gAtr/gN;gAcc=0;gN=0;gAtr=0;
    if(pct>.10&&P.scale>.72){
      if(subiuEm&&now-subiuEm<8000)gEspera=Math.min(120000,gEspera*2);/* a subida não aguentou */
      subiuEm=0;P.scale=Math.max(.72,P.scale*.88);B.applyM1();T.descidas++;gBom=0;
    }else if(pct<.02){gBom+=3000;
      if(gBom>=gEspera&&P.scale<1){P.scale=Math.min(1,P.scale*1.07);B.applyM1();T.subidas++;subiuEm=now;gBom=0;}
    }else gBom=0;
  };
}
