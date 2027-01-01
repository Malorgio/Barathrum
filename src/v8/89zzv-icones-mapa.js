/* ---------- V8.89zzv — ÍCONES DO MINIMAPA ----------
   Pedido de Felipe, 31/12/2026: ícones mais elaborados para recurso de coleta, inimigo, masmorra, cidade e gente.
   Cada desenho mora numa casa de 32 por 32, com o meio em 0,0, a luz de cima à esquerda e um contorno escuro que o
   solta do chão. A forma diz o que é; a cor só ajuda (muda a silhueta de um para o outro, não só o tom).
   Custo: cada ícone é pintado uma vez por tamanho de tela e guardado; no quadro, o minimapa só cola a figura pronta.
   V8.icMapa.pega(nome,lado) devolve a figura; V8.icMapa.LADO diz o tamanho de cada um, em u do minimapa. */
{
  const INK='#0e0a07',TAU=Math.PI*2;let g=null;
  const p=s=>new Path2D(s),D=(c1,c2,x0=-9,y0=-11,x1=9,y1=11)=>{const q=g.createLinearGradient(x0,y0,x1,y1);q.addColorStop(0,c1);q.addColorStop(1,c2);return q;};
  /* a silhueta inteira ganha o contorno antes de qualquer cor: as peças se juntam numa figura só */
  const sombra=(...L)=>{g.strokeStyle=g.fillStyle=INK;g.lineWidth=3.6;for(const s of L){g.stroke(p(s));g.fill(p(s));}},
    cor=(s,c1,c2,...a)=>{g.fillStyle=c2?D(c1,c2,...a):c1;g.fill(p(s));},
    fio=(s,c,l=1.1)=>{g.strokeStyle=c;g.lineWidth=l;g.stroke(p(s));};
  const disco=(x,y,rx,ry=rx)=>`M${x-rx} ${y}a${rx} ${ry} 0 1 0 ${rx*2} 0a${rx} ${ry} 0 1 0 ${-rx*2} 0z`;
  const FOLHA_E='M-1 7C-10 8-14 2-13-5C-6-5-1-1-1 7z',FOLHA_D='M1 7C9 9 14 4 13-3C6-4 1 0 1 7z',FOLHA_M='M0 5C-6-2-5-10 0-14.500C5-10 6-2 0 5z';
  const CRANIO='M0-12.500C-7.500-12.500-11-7.500-11-2.500C-11 1-9.500 3-7.500 4.500L-7 9.500C-4 11.500 4 11.500 7 9.500L7.500 4.500C9.500 3 11 1 11-2.500C11-7.500 7.500-12.500 0-12.500z';
  const LAM='M-13.500-13.500L-9.500-12.500L12 9L9 12L-12.500-9.500z',LAM2='M13.500-13.500L9.500-12.500L-12 9L-9 12L12.500-9.500z';
  const cranio=(a,b,olho)=>{sombra(CRANIO);cor(CRANIO,a,b,-7,-12,7,11);fio('M-7.500-6.500C-6-9.500-3-10.800 0-10.800','rgba(255,236,214,.6)',1.5);
    cor('M-8-2.500C-7.500-5-3-5-2-2.500C-1.500 0-3 2.500-5 2.500C-7.200 2.500-8.300 0-8-2.500z',INK);cor('M8-2.500C7.500-5 3-5 2-2.500C1.500 0 3 2.500 5 2.500C7.200 2.500 8.300 0 8-2.500z',INK);
    if(olho){cor(disco(-4.7,-.9,1.7),olho);cor(disco(4.7,-.9,1.7),olho);}cor('M0 1.500L-1.900 5L1.900 5z',INK);fio('M-3.200 7.200V11M0 7.200V11.200M3.200 7.200V11',INK,1.3);};
  const F={
    /* ---- o que se colhe ---- */
    planta(){sombra(FOLHA_E,FOLHA_D,FOLHA_M,'M-1 2h2v12h-2z');fio('M0 0C0 6 .5 10-.5 14','#5b6f3a',2.4);cor(FOLHA_E,'#8c9f62','#3c4c2c',-12,-5,0,8);cor(FOLHA_D,'#73884c','#303f24',0,-5,12,8);cor(FOLHA_M,'#b9c68c','#5b6e40',-5,-13,5,5);
      fio('M0 3V-10.500','rgba(40,56,24,.75)',1.1);fio('M-2.500 5.500L-9.800-2M3 6L9.800-.5','rgba(30,44,20,.7)',1.1);fio('M-2.400-8.500C-3.400-6-3.200-3.500-2.400-1.500','rgba(246,255,206,.65)',1.1);},
    lenha(){const A='M-7-10.500L10-7.500C13-6.800 13-.6 10-.4L-7-3z',B='M-9 1L9 3.500C12.500 4.200 12.500 11.200 9 11.500L-9 9z',a=disco(-7,-6.700,4,4.300),b=disco(-9,5,4.400,4.700);sombra(A,B,a,b);
      cor(A,'#7f5c3a','#40291a',0,-10,2,0);cor(B,'#8f673f','#3f2a19',0,1,2,12);fio('M0-7L8-5.700M3-3.600L9-2.900M-1 4.800L8 6M1 8.200L7 8.900','rgba(38,22,10,.75)',1);fio('M-4-9L9-6.700M-5 2.300L8 4.200','rgba(255,214,150,.35)',1);
      for(const[x,y,s,k]of[[-7,-6.7,a,1],[-9,5,b,1.1]]){cor(s,'#dcc094','#a07c4c',x-4,y-4,x+4,y+4);fio(disco(x,y,2.500*k),'rgba(104,66,30,.85)',1);cor(disco(x,y,.9),'#6b4320');}},
    minerio(){const R='M-13 9L-10-3L-3-11L6-9L13 1L12 9L4 12L-7 12z';sombra(R);cor(R,'#aeb2b6','#4c5057');cor('M-10-3L-3-11L0-3L-5 3z','#d3d6d8','#a2a7ac',-8,-10,0,3);cor('M-3-11L6-9L7-1L0-3z','#bdc1c5','#8d9298',-3,-10,6,0);cor('M6-9L13 1L12 9L6 6L7-1z','#6d7279','#43474e',6,-8,12,8);cor('M-5 3L0-3L7-1L6 6L-1 9z','#898e95','#666b72',-4,-2,6,9);
      /* o veio: cobre vivo, para não ler pedra de chão */for(const s of['M-6-6L-2.500-4.500L-4 0L-7.500-1z','M1.500 0L5 1.500L3.500 6L0 4z','M8-3L11 1.500L9.500 4L7.500 1z'])cor(s,'#e9bd7e','#96582a',-6,-6,8,5);fio('M-9.500-3L-3-10.300L5.500-8.400','rgba(255,255,255,.6)',1);},
    peixe(){const C='M-13 1C-9-7 1-8.500 7-1.500C1 8-9 8-13 1z',R='M5-.8L14-8C12.500-3 12.500 2.500 14 7.500L5 0z',N='M-5-5.500C-2-11 3-10 4.500-4.500z',V='M-3 5C-2 9 2 9.500 3 4z';sombra(C,R,N,V);cor(R,'#89a9b2','#33515b',5,-8,12,8);cor(N,'#7e9da7','#395a64');cor(V,'#7e9da7','#304b54');cor(C,'#cfdcdc','#3d626e',-4,-7,0,7);
      fio('M-7.500-3.600C-5.900-1-6 2.300-7.500 4.500','rgba(22,48,58,.75)',1.2);fio('M-3-3.200C-1.800-1-1.800 1.500-3 3.600M.8-3C1.900-1 1.900 1 .8 2.900','rgba(22,48,58,.45)',1);cor(disco(-9.500,-.3,1.300),INK);},
    /* ---- inimigo: caveira; as lâminas cruzadas de quem está em luta saíram do mapa em 31/12 (Felipe: nada que conte quem notou); chefe tem chifres e coroa de ferro ---- */
    inimigo(){cranio('#d0594a','#5e130e');},
    luta(){sombra(LAM,LAM2);cor(LAM,'#f2ebe0','#8d8a86',-13,-13,10,10);cor(LAM2,'#f2ebe0','#6f6c69',13,-13,-10,10);g.save();g.scale(.8,.8);cranio('#e8604a','#8c1810','#f6c56a');g.restore();},
    chefe(){const E='M-7-6C-15-4-18-11-14.500-18C-13.500-12.500-9.500-11.500-5-11.500z',O='M7-6C15-4 18-11 14.500-18C13.500-12.500 9.500-11.500 5-11.500z',H='M-10-3.500C-10.500-10-6-14-0-14C6-14 10.500-10 10-3.500L5.500-5.200L1.700-4.800L1.300 2.500L0 4.500L-1.300 2.500L-1.700-4.800L-5.500-5.200z';g.scale(.92,.92);g.translate(0,3);sombra(E,O);cor(E,'#e6d8b8','#64543a',-15,-17,-5,-7);cor(O,'#cfc0a0','#4d4030',6,-17,15,-7);cranio('#b8402f','#3f0a08','#f2a94a');
      sombra(H);cor(H,'#a9a7a2','#3c3a38',-8,-13,9,2);fio('M-7.800-6.500C-7.500-9.500-4.500-12-1-12.300','rgba(255,250,240,.6)',1.200);fio('M0-13.500V-5','rgba(16,12,10,.8)',1.200);for(const[x,y]of[[-6.800,-6.600],[-3.600,-7.200],[3.600,-7.200],[6.800,-6.600]])cor(disco(x,y,.8),'#1a1512');},
    /* fora do mapa: ponta de lança presa no aro, virada para onde o inimigo está (aponta para cima; quem cola é que gira) */
    beira(){const S='M0-10L7.500 5L0 1.500L-7.500 5z';sombra(S);cor(S,'#e2553f','#7d1810',-5,-9,5,5);cor('M0-10L0 1.500L-7.500 5z','rgba(255,190,160,.35)');},
    /* ---- masmorra: arco de pedra, boca preta e degraus que descem ---- */
    masmorra(){const A='M-13 13V-1C-13-9-7-14 0-14C7-14 13-9 13-1V13z',B='M-7.500 13V0C-7.500-5-4.500-8 0-8C4.500-8 7.500-5 7.500 0V13z';sombra(A);cor(A,'#c3b8a2','#5d554a',-10,-13,11,12);
      fio('M-13 6H-7.500M-13 0H-7.500M7.500 6H13M7.500 0H13M-11.500-7L-6.700-4M11.500-7L6.700-4M-5.500-12.500L-3.300-7.600M5.500-12.500L3.300-7.600','rgba(34,28,20,.85)',1.200);cor('M-2.700-14.300L2.700-14.300L1.900-7.400L-1.900-7.400z','#e4d9c0','#94886f',-2,-14,2,-8);fio('M-11.500 4V-1C-11.500-4.500-10.500-7-8.500-9','rgba(255,248,226,.5)',1.200);
      cor(B,'#050403');cor('M-7.500 13V10.300H7.500V13z','#8f826b');cor('M-5.900 10.300V7.500H5.900V10.300z','#5f5545');cor('M-4.400 7.500V4.900H4.400V7.500z','#383127');fio(B,INK,1.200);},
    /* ---- cidade: muro com ameias, portão e três torres; a do meio leva a bandeira ---- */
    cidade(){const M='M-14 13V2H-12V0H-9.500V2H9.500V0H12V2H14V13z',E='M-13.500 13V-4H-6V13z',DI='M6 13V-4H13.500V13z',T='M-4.500 6V-7H4.500V6z',te='M-15-4L-9.700-11.500L-4.500-4z',td='M4.500-4L9.700-11.500L15-4z',tm='M-6.500-7L0-15.500L6.500-7z';sombra(T,tm,M,E,DI,te,td);
      cor(T,'#dccfae','#8a7a58',-4,-7,4,6);cor(M,'#c4b693','#6f6045',-10,0,10,13);cor(E,'#ddd1b2','#908060',-13,-4,-6,13);cor(DI,'#b5a683','#60523a',6,-4,13,13);
      cor(tm,'#9d5a44','#4a231a',-5,-14,5,-7);cor(te,'#93533f','#452118',-14,-11,-5,-4);cor(td,'#834937','#3a1b14',5,-11,14,-4);fio('M-5-7.600L0-14.300M-13.700-4.600L-9.800-10.300','rgba(255,206,170,.55)',1);
      cor('M-3.300 13V7.500C-3.300 3.200 3.300 3.200 3.300 7.500V13z',INK);for(const[x,y]of[[-9.75,1.5],[9.75,1.5],[0,-3.600]])cor(`M${x-1.100} ${y+2.200}V${y-1}a1.100 1.300 0 0 1 2.200 0V${y+2.200}z`,INK);fio('M-14 5.300H-6M6 5.300H14','rgba(50,36,18,.4)',1);},
    /* ---- gente: capuz, rosto e manto; o peito largo o separa da caveira ---- */
    gente(){const M='M-13 14C-13 6-8.500 2.500-4 1.500H4C8.500 2.500 13 6 13 14z',C='M.5-15C-6-15-9-9.500-8.500-4C-8 0-5 4 0 6.500C5 4 8 0 8.500-4C9-9 6.500-13 .5-15z',R='M0-10C-4-10-5.500-7-5.200-3.500C-4.900-.5-2.500 2.200 0 3.400C2.500 2.200 4.900-.5 5.200-3.500C5.500-7 4-10 0-10z';sombra(M,C);
      cor(M,'#8a9ea6','#2c3e46',-10,2,10,14);cor(C,'#aebfc4','#384c55',-7,-13,8,5);cor(R,'#120d09');cor('M-1-7.200C-3.600-6.500-4.300-5-4-3C-3.800-.4-2 1.800 0 2.600C1.500 2 2.800.6 3.300-1.200C1.200-1.500-.6-3.800-1-7.200z','#dcb88c','#7e5a3c',-4,-6,3,3);
      fio('M-7-5C-7.200-9.500-4.500-12.900 0-13.300','rgba(240,248,250,.55)',1.200);fio('M0 7V14M-6.500 8L-7.500 14M6.500 8L7.500 14','rgba(12,22,27,.6)',1.200);cor(disco(0,7.300,1.800),'#d8bd84','#79592a',-1,6,1,9);},
    /* ---- os que já existiam, na mesma mão ---- */
    fogo(){const L='M-11 9.500L9 14L10 11L-10 6.500z',L2='M11 9.500L-9 14L-10 11L10 6.500z',C='M0-14.500C2-9 9-6 8 2C7.500 7 4 9.500 0 9.500C-4 9.500-7.500 7-8 2C-8.500-2-5.500-3.500-5-8C-3-6.500-1.500-9.500 0-14.500z';sombra(L,L2,C);cor(L,'#8d6238','#4a2f19');cor(L2,'#a06f3f','#54361d');cor(C,'#f0a04a','#9e3216',0,-13,0,9);cor('M.5-6C1.500-2 5-1 4.500 3.500C4 7 2 8.500 0 8.500C-2.500 8.500-4.500 7-4.500 3.500C-4.500 .5-1.500-1.500 .5-6z','#ffe6a8','#e98a34',0,-5,0,8);},
    banca(){const T='M-11-12H11L14-2H-14z',B='M-11 3H11V8H-11z';sombra(T,B,'M-10-2h2v15h-2z','M8-2h2v15h-2z');cor('M-10-2h2v15h-2zM8-2h2v15h-2z','#9a7046','#543619');cor(T,'#d6caaa','#968660',-8,-12,8,-2);for(const s of['M-6.600-12H-2.200L-2.800-2H-8.400z','M2.200-12H6.600L8.400-2H2.800z'])cor(s,'#8f4a38','#592a1f',0,-12,0,-2);
      fio('M-14-2C-13 1.200-9.400 1.200-8.400-2C-7.600 1.200-3.600 1.200-2.800-2C-2 1.200 2 1.200 2.800-2C3.600 1.200 7.600 1.200 8.400-2C9.400 1.200 13 1.200 14-2','#d8c69a',1.700);cor(B,'#a87a4a','#583a1e',0,3,0,8);cor(disco(-5,2.300,1.900),'#d9c79c');cor(disco(0,2.200,2),'#8fa65c');cor(disco(5,2.300,1.900),'#b86a3c');},
    porta(){const A='M-10 13V-4C-10-10-5.500-13.500 0-13.500C5.500-13.500 10-10 10-4V13z',B='M-6.500 13V-3.500C-6.500-7.500-3.500-10 0-10C3.500-10 6.500-7.500 6.500-3.500V13z';sombra(A);cor(A,'#c2b697','#6c6049',-8,-13,9,12);cor(B,'#83603c','#3a2616',-5,-9,6,12);fio('M-2.200-9V13M2.200-9V13','rgba(30,17,8,.75)',1.100);fio('M-6.500-2.500H6.500M-6.500 7H6.500','#2b2019',1.900);fio(B,INK,1.100);cor(disco(4,2.800,1.200),'#f1d692');fio('M-8.500 10V-4C-8.500-8-6-11 -2.500-11.900','rgba(255,250,232,.5)',1.100);},
    cavalo(){g.lineCap='butt';const A='M-6.500 11.500C-13-1-8.500-11.500 0-11.500C8.500-11.500 13-1 6.500 11.500';fio(A,INK,9.600);fio('M-9 11.700H-3.500M3.500 11.700H9',INK,5);g.strokeStyle=D('#eceae2','#77756f');g.lineWidth=5.600;g.stroke(p(A));fio('M-8.600 11.500H-3.800M3.800 11.500H8.600','#b9b6ac',2.400);fio('M-8.300 0C-8.300-6.500-5-10.800 0-11.200','rgba(255,255,255,.65)',1.100);for(const[x,y]of[[-8.300,2.500],[-7.800,-4],[-3.800,-9.700],[3.800,-9.700],[7.800,-4],[8.300,2.500]])cor(disco(x,y,1.050),INK);}
  };
  /* tamanho de cada figura, em u do minimapa (1 u = 1 px na tela de 900 de altura) */
  const LADO={planta:16,lenha:16,minerio:16,peixe:17,inimigo:16,luta:20,chefe:23,beira:14,masmorra:19,cidade:23,gente:18,fogo:17,banca:18,porta:14,cavalo:15};
  const pronto=new Map();
  const pega=(n,lado)=>{const k=n+'|'+lado;let c=pronto.get(k);if(c)return c;if(pronto.size>90)pronto.clear();c=document.createElement('canvas');c.width=c.height=lado;g=c.getContext('2d');g.translate(lado/2,lado/2);g.scale(lado/34,lado/34);g.lineJoin=g.lineCap='round';F[n]();g=null;pronto.set(k,c);return c;};
  V8.icMapa={pega,LADO,nomes:Object.keys(F)};
}
