/* ---------- V8.89zzzz — TRÊS ANIMAÇÕES POR GOLPE, EM ORDEM SORTEADA ----------
   Pedido de Felipe (31/12/2026): "3 animação diferente de cada golpe para sortear a ordem sem ficar exaustivo
   repetitivo". Vale para os golpes do jogador, em primeira pessoa, terceira e vista de cima.
   A sequência continua a mesma (89zzz8): abre, volta, fecha por cima, com o dano e o tempo de cada lugar.
   O que se sorteia é o desenho do movimento dentro do lugar. A 1ª de cada trio é a que já existia.
   Nada de tempo, dano, alcance, fôlego ou som muda aqui: toda variação chega à frente entre .40 e .43 do golpe,
   como a original, e começa e termina na mesma guarda.
   Quem desenha é 89ra (corpo inteiro) e 89zzq (primeira pessoa); este módulo só entrega quadros-chave e escolhe.
   Quadro: tempo, mão [direita, cima, frente], ponta [direita, cima, frente]; w é o eixo do giro (o fio segue w × ponta). */
golpesSorteados:{
  if(!V8.golpes||!V8.golpesFP||!V8.animArma){console.warn('golpes sorteados: falta 89ra, 89zzq ou 89zzz8');break golpesSorteados;}
  const {GOLPE,TRONCO}=V8.golpes,{GO,DE}=V8.golpesFP,NOME=['de cima, do ombro','volta','diagonal','volta','de cima','estocada'];
  /* guardas de onde o golpe sai e aonde volta: uma mão, duas mãos, de cima, estocada; e as duas da primeira pessoa */
  const G1=[.42,-.52,.42,.10,.55,.80],G2=[.22,-.62,.50,.22,.80,.45],G4=[.36,-.52,.42,.05,.60,.80],G5=[.40,-.50,.40,.05,.40,.90],F=[.24,-.26,.48,-.24,.72,.65],F5=[.24,-.28,.42,-.14,.22,.97];
  const fecha=(g,k)=>[[0,...g],...k,[1,...g]];
  /* primeira pessoa: a mão parte do olho, em metros. Uma e duas mãos usam o mesmo desenho */
  const fp=(w,g,k)=>GO.push({w,k:fecha(g,k)})-1;
  const novo=(nome,base,w,g,k,tronco,f)=>{TRONCO.push([...tronco,TRONCO[base][4]]);DE.push(f);NOME.push(nome);return GOLPE.push({w,k:fecha(g,k),mg:1,est:GOLPE[base].est})-1;};/* avanço do corpo: o do golpe de origem */

  const f1b=fp([-1,-.7,0],F,[[.11,.36,-.30,.38,.72,.12,.62],[.22,.38,-.38,.26,.45,-.55,-.10],[.32,.25,-.34,.46,.30,-.52,.78],[.41,.06,-.16,.58,-.05,.05,1],[.54,-.14,-.07,.52,-.62,.70,.36],[.74,-.02,-.22,.46,-.50,.60,.70]]),
    f1c=fp([.12,-1,0],F,[[.22,.44,-.15,.26,.90,.30,-.05],[.32,.32,-.14,.46,.80,.14,.58],[.41,.08,-.15,.58,-.02,.02,1],[.54,-.28,-.20,.44,-.92,.04,.38],[.74,-.10,-.32,.42,-.55,.30,.80]]),
    f2b=fp([1,.7,0],F,[[.20,-.13,-.07,.44,-.62,.80,.05],[.31,-.05,-.03,.54,-.45,.72,.55],[.41,.08,-.12,.58,.02,.06,1],[.54,.34,-.34,.44,.75,-.45,.45],[.74,.34,-.36,.42,.25,.25,.90]]),
    f2c=fp([-1,.7,0],F,[[.20,-.20,-.36,.36,-.70,-.50,.25],[.31,-.10,-.30,.50,-.55,-.40,.75],[.41,.08,-.16,.58,.02,.04,1],[.54,.34,.02,.42,.68,.68,.30],[.74,.32,-.20,.42,.15,.75,.65]]),
    f4b=fp([1,.3,0],F,[[.14,-.04,-.14,.46,-.75,.62,.30],[.25,.05,.09,.36,-.45,.72,-.50],[.33,.06,.10,.44,-.16,.98,.15],[.42,.10,-.06,.57,0,.25,.97],[.55,.20,-.34,.46,.22,-.62,.72],[.76,.24,-.38,.44,0,.15,.98]]),
    /* o moinho mergulha à vista antes de subir e fecha para a esquerda: só pela subida ele ficava igual ao de sempre */
    f4c=fp([1,-.35,0],F,[[.10,.20,-.32,.48,-.08,-.25,.95],[.18,.34,-.36,.30,.20,-.90,.15],[.25,.34,-.10,.16,.25,-.15,-.95],[.30,.24,.10,.26,.10,.80,-.45],[.35,.15,.10,.44,-.02,.95,.35],[.42,.06,-.07,.57,-.08,.22,.97],[.55,-.12,-.35,.46,-.42,-.55,.70],[.76,.06,-.40,.44,-.35,.12,.92]]),
    fpb=fp([1,-.7,0],F,[[.10,.02,-.10,.50,-.80,.50,.35],[.20,-.02,.12,.32,-.55,.60,-.55],[.29,.30,.13,.24,.60,.62,-.45],[.36,.26,.04,.44,.42,.72,.52],[.43,.06,-.10,.58,-.12,.05,1],[.56,-.24,-.34,.44,-.80,-.46,.35],[.76,-.06,-.42,.40,-.50,.10,.85]]),
    fpc=fp([.12,-1,0],F,[[.24,.46,-.24,.22,.92,.15,-.20],[.34,.36,-.22,.44,.86,.06,.50],[.41,.08,-.20,.58,0,0,1],[.56,-.34,-.24,.42,-.96,-.02,.25],[.76,-.16,-.36,.42,-.65,.25,.72]]),
    f5b=fp([1,0,0],F5,[[.22,.29,-.05,.20,-.12,-.08,1],[.40,.10,-.10,.63,-.05,-.12,1],[.54,.12,-.13,.58,-.05,-.10,1],[.76,.24,-.27,.40,-.12,.12,.98]]),
    f5c=fp([1,0,0],F5,[[.22,.22,-.40,.22,-.04,.24,1],[.40,.05,-.22,.63,-.04,.16,1],[.54,.07,-.24,.58,-.05,.16,1],[.76,.22,-.33,.40,-.12,.22,.97]]);

  /* TRIO: para cada golpe, a de sempre e as duas novas. tronco: abre, fecha, curva para trás, curva para a frente */
  const TRIO={
   /* uma mão, golpe que abre */
   2:[2,novo('sobe da direita',2,[-1,-.7,0],G1,[[.11,.60,-.64,.24,.85,-.05,.55],[.22,.62,-.70,-.10,.35,-.75,-.55],[.32,.46,-.66,.40,.25,-.80,.55],[.41,.14,-.30,.90,-.05,-.02,1],[.54,-.26,.28,.66,-.60,.70,.40],[.74,-.06,-.12,.58,-.35,.75,.60]],[.46,-.40,.20,-.04],f1b),
      novo('reto da direita',2,[.12,-1,0],G1,[[.22,.72,-.10,.02,.80,.25,-.55],[.32,.60,-.10,.44,.85,.12,.50],[.41,.16,-.14,.92,.05,0,1],[.54,-.34,-.24,.62,-.92,-.05,.30],[.74,-.12,-.46,.52,-.50,.15,.85]],[.56,-.54,-.02,.10],f1c)],
   /* uma mão, golpe de volta */
   3:[3,novo('desce da esquerda',3,[1,.7,0],G1,[[.20,-.26,.34,.28,-.55,.80,-.35],[.31,-.14,.26,.58,-.50,.72,.50],[.41,.14,-.10,.92,-.02,.05,1],[.55,.60,-.58,.44,.72,-.62,.35],[.74,.54,-.58,.40,.42,-.05,.85]],[-.40,.40,-.10,.22],f2b),
      novo('sobe da esquerda',3,[-1,.7,0],G1,[[.10,.04,-.56,.48,-.72,.12,.66],[.20,-.28,-.66,.34,-.62,-.62,-.35],[.31,-.16,-.60,.60,-.62,-.58,.50],[.41,.16,-.22,.92,-.02,-.02,1],[.55,.62,.28,.46,.68,.66,.30],[.74,.54,-.12,.42,.40,.65,.65]],[-.42,.42,.18,-.05],f2c)],
   /* duas mãos, golpe que abre */
   0:[0,novo('sobe da direita, duas mãos',0,[-1,-.7,0],G2,[[.10,.36,-.66,.30,.85,.05,.45],[.20,.40,-.66,.04,.45,-.62,-.60],[.30,.30,-.66,.42,.35,-.80,.45],[.40,.06,-.36,.64,-.05,-.05,1],[.54,-.10,.10,.50,-.55,.80,.25],[.72,.02,-.40,.46,-.20,.85,.50]],[.48,-.40,.20,-.05],f1b),
      novo('reto da direita, duas mãos',0,[.12,-1,0],G2,[[.20,.44,-.26,.10,.85,.30,-.45],[.30,.34,-.28,.44,.88,.12,.45],[.40,.06,-.32,.64,.02,0,1],[.54,-.18,-.38,.46,-.92,-.06,.30],[.72,-.04,-.54,.46,-.55,.35,.70]],[.58,-.54,-.02,.12],f1c)],
   /* duas mãos, golpe de volta */
   1:[1,novo('desce da esquerda, duas mãos',1,[1,.7,0],G2,[[.20,-.14,.26,.22,-.60,.78,-.30],[.30,-.06,.20,.50,-.50,.75,.45],[.40,.04,-.28,.64,-.02,.02,1],[.54,.24,-.58,.44,.72,-.64,.30],[.72,.22,-.60,.44,.50,.05,.70]],[-.42,.40,-.10,.24],f2b),
      novo('sobe da esquerda, duas mãos',1,[-1,.7,0],G2,[[.10,.00,-.60,.46,-.72,.15,.60],[.20,-.16,-.60,.34,-.70,-.60,-.30],[.30,-.06,-.58,.54,-.62,-.60,.50],[.40,.06,-.34,.64,-.02,-.04,1],[.54,.30,.06,.44,.66,.70,.25],[.72,.24,-.40,.44,.45,.70,.50]],[-.44,.42,.18,-.05],f2c)],
   /* de cima: fecho da sequência, e todo golpe leve de machado, maça e mangual */
   4:[4,novo('por cima, vindo da esquerda',4,[1,.3,0],G4,[[.14,-.22,-.05,.40,-.75,.60,.10],[.25,-.06,.52,.06,-.45,.60,-.70],[.33,.16,.50,.42,-.10,.97,.20],[.42,.22,-.04,.92,.02,.05,1],[.55,.34,-.58,.56,.22,-.72,.62],[.74,.34,-.62,.48,.10,-.10,1]],[-.26,.16,-.18,.36],f4b),
      novo('moinho',4,[1,0,0],G4,[[.10,.52,-.70,.16,.15,-.55,.75],[.18,.64,-.50,-.28,.20,-.70,-.70],[.27,.50,.38,-.20,.12,.45,-.90],[.34,.34,.52,.36,.02,.97,.22],[.42,.20,-.02,.94,-.05,.05,1],[.55,.12,-.60,.64,-.08,-.75,.60],[.74,.28,-.62,.50,0,-.10,1]],[.32,-.16,-.16,.42],f4c)],
   /* pesado, solto depois de carregar */
   p:[4,novo('giro sobre a cabeça',4,[1,-.7,0],G4,[[.10,.10,.08,.52,-.80,.45,.30],[.20,.02,.50,.16,-.55,.45,-.70],[.29,.46,.50,-.06,.65,.50,-.55],[.36,.46,.24,.50,.55,.55,.60],[.43,.12,-.14,.94,-.08,0,1],[.56,-.34,-.60,.50,-.75,-.58,.30],[.76,-.06,-.64,.48,-.35,-.25,.85]],[.58,-.56,-.16,.34],fpb),
      novo('varrida larga',4,[.12,-1,0],G4,[[.24,.74,-.20,-.20,.70,.10,-.75],[.34,.68,-.24,.34,.90,.02,.40],[.41,.18,-.24,.94,.08,-.04,1],[.56,-.44,-.30,.50,-.96,-.05,.05],[.76,-.22,-.52,.48,-.65,.15,.70]],[.74,-.70,.04,.16],fpc)],
   /* estocada: lança e adaga */
   5:[5,novo('estocada alta',5,[1,0,0],G5,[[.22,.50,.20,-.10,-.08,-.10,1],[.40,.16,.02,1.00,-.06,-.16,1],[.54,.18,-.04,.94,-.06,-.14,1],[.76,.36,-.30,.48,0,.10,1]],[.42,-.46,-.12,.20],f5b),
      novo('estocada baixa',5,[1,0,0],G5,[[.22,.44,-.64,-.12,-.05,.14,1],[.40,.10,-.30,.98,-.05,.22,1],[.54,.12,-.32,.92,-.05,.20,1],[.76,.34,-.50,.46,0,.22,1]],[.50,-.54,.16,.10],f5c)]};
  const PRIMEIRO=6;/* daqui para a frente são as novas */
  /* sem ficha na armaria (garrafa, pedra, tocha, corrente): a 1ª é a do esqueleto antigo, as novas são desenhadas */
  V8.golpes.nua=(id,j)=>j>=PRIMEIRO&&(WEAPONS[id]||{}).type!=='ranged';

  /* ================= O SORTEIO =================
     Um saco por golpe: as três saem em ordem sorteada antes de qualquer uma voltar. Não repete a última
     daquele golpe nem a que acabou de passar na tela (machado: leve e pesado dividem a de sempre). */
  const saco={},prox={},ultDe={};let ult=-1,forca=0,atual=0,antes=0;const hist=[];
  const mistura=L=>{for(let i=L.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]];}return L;};
  const serve=(k,j)=>j!==ult&&j!==ultDe[k];
  const tira=k=>{const S=saco[k]||(saco[k]=[]);let i=S.findIndex(j=>serve(k,j));if(i<0){S.push(...mistura(TRIO[k].filter(j=>!S.includes(j))));i=S.findIndex(j=>serve(k,j));}return S.splice(Math.max(0,i),1)[0];};
  /* o próximo já fica escolhido: carregando, a arma sobe no desenho que vai cair */
  const proximo=k=>{if(forca)return TRIO[k][forca-1];if(prox[k]!==undefined&&!serve(k,prox[k])){(saco[k]||(saco[k]=[])).push(prox[k]);prox[k]=undefined;}return prox[k]??(prox[k]=tira(k));};
  const chave=()=>{const b=V8.animArma.jeito();return b===4&&(player.atkHeavy||player.charging)?'p':b;};
  /* o golpe é escolhido uma vez, quando começa: apertar de novo no meio dele não troca mais o desenho */
  const nota=()=>{const t=player.atkT;if(t>0&&(antes<=0||t>antes+1e-4)&&(WEAPONS[player.weapon]||{}).type!=='ranged'){
      const c=player.charging;player.charging=false;const k=chave();player.charging=c;
      atual=proximo(k);prox[k]=undefined;ult=ultDe[k]=atual;hist.push([k,atual]);if(hist.length>60)hist.shift();}antes=t;};
  V8.jeitoGolpe=()=>{nota();return player.atkT>0||!player.charging?atual:proximo(chave());};
  const _p=V8.poseAll;V8.poseAll=function(dt){nota();return _p.apply(this,arguments);};

  V8.golpesSorteados={TRIO,NOME,hist,atual:()=>atual,proximo,/* 0 sorteia; 1, 2 ou 3 prende numa só */prende:n=>{if(n!==undefined)forca=[1,2,3].includes(+n)?+n:0;return forca;}};
  if(V8.console&&V8.console.C)V8.console.C.golpe={g:'Teste',d:'animação dos golpes: prende numa das três ou volta a sortear',u:'golpe [1 | 2 | 3 | sorteio]',op:()=>['1','2','3','sorteio'],
    f:a=>{const n=V8.golpesSorteados.prende(a[0]===undefined?undefined:a[0]);V8.console.diz(n?'golpe: sempre a animação '+n+' ('+[...new Set(Object.values(TRIO).map(t=>NOME[t[n-1]]))].join(', ')+')':'golpe: ordem sorteada','m');}};
}
