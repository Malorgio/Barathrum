/* ---------- V8.40d — UKHUMAR: AS SEIS CASAS DE PÁTIO, A PLANTA ----------
   Os blocos da rua de entrada eram maciços, com porta pintada: à noite a gente sumia na rua. Aqui seis deles viram casa
   de verdade: sala, pátio aberto ao céu e quarto. A obra está em 88p4; porta, conversa e tranca são as de 88s.
   No referencial da casa: a para a direita de quem olha de dentro para a porta, b da fachada para o fundo. 1 = 1 m.
   No jogo desde 26/12, com o sim de Felipe; ?ukhumar=velha mostra a rua de antes, só para comparar. */
if(!/[?&]ukhumar=velha/.test(location.search)){
  const C=V8.ukhumar,{mundo}=C,E=.35;
  /* blocos de 88p que abrem (índice em casario) e quem mora em cada um; lado -1: a passagem para o pátio fica do lado da dobradiça, e a parede de cada um fica à vista de quem entra */
  const T=[['oficina',2,[-61.455,-54.542,-13.349,-4.448],1,-1],['c1',3,[-63.455,-56.542,.927,9.898],-1,-1],['c2',4,[-69.537,-61.505,-13.59,-4.053],1,-1],
    ['presentes',5,[-71.537,-63.505,.998,9.772],-1,-1],['c3',6,[-76.632,-69.587,-13.352,-3.872],1,-1],['c4',7,[-78.632,-71.587,1.278,10.203],-1,-1]];
  const L=C.LARES={};
  for(const[id,n,[x0,x1,z0,z1],f,lado]of T){const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,zf=f>0?z1:z0,s=w/2-E;
    const c={id,n,f,lado,w,d,cx,zf,s,B1:3.35,B2:3.65,B3:6.35,B4:6.65,fim:d-E,h:3.05,P:lado*(s-.95),Q:-lado*(s-1.05)};
    /* X,Z da cidade a partir de (a,b) */
    c.X=a=>cx+f*a;c.Z=b=>zf-f*b;
    const[px,pz]=mundo(cx,zf+f*.75);
    Object.assign(c,{u:cx,v:cz,du:0,morada:id,porta:{x:px,z:pz}});L[id]=c;C.CASAS.push(c);
    /* lamparinas: só a luz, curta; a chama é da obra. Registrada aqui porque 79-fogo lê a lista ao carregar */
    for(const[a,b,y,l,r]of[[.5,1.7,2.0,1.0,7],[.15,c.fim-.7,1.6,1.0,6]]){const[X,Z]=mundo(c.X(a),c.Z(b));V8.fogosLonge.push([X,C.H0+y,Z,.01,l,r]);}}
  /* chão livre: dentro das paredes, com as passagens */
  const livre=(c,x,z)=>{const a=(x-c.cx)*c.f,b=(c.zf-z)*c.f;if(b<-1.1||b>c.fim||Math.abs(a)>c.s)return false;
    if(b<E+.1)return Math.abs(a)<.86;/* começa na rua: há casas recuadas. A malha de colisão tem 25 cm: folga de um passo sobre o vão de 66 */if(b>c.B1&&b<c.B2)return Math.abs(a-c.P)<.85;if(b>c.B3&&b<c.B4)return Math.abs(a-c.Q)<.85;return true;};
  C.casaEm=(x,z)=>{if(x>-54||x<-79)return null;for(const k in L)if(livre(L[k],x,z))return L[k];return null;};
}
