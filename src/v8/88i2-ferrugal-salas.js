/* ---------- V8.42d — FERRUGAL: AS QUATRO SALAS ----------
   Igreja, casa da guilda, cantina e Casa do Turno, abertas pela porta da rua. Zona própria sob a
   encosta, assada da prévia (assar.html?cena=salas). O campo GRADE é posto por ferramentas/ferrugal.py. */
{
  const C=V8.ferrugal,{mundo,LUG,ang}=C,hyp=Math.hypot,Z='salasferrugal',cx=1500,cz=-420,fy=-60,GRADE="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";
  /* cada sala tem origem em (v0, -u0); d = lado de dentro da porta, y = para onde se olha ao entrar, s = rumo ao sair */
  const SALAS={
    igreja:{v0:0,u0:0,c:[-4.8,4.8,-13,9.5],d:[0,7.6],y:Math.PI,l:'adro',n:'Igreja dos Ofícios',sub:'a pedra que os mineiros deixaram em pé',e:'Entrar na igreja',a:0,f:24},
    guilda:{v0:32,u0:0,c:[-9.5,9.5,-6,6],d:[-7.8,0],y:Math.PI/2,l:'guilda',n:'Casa da Guilda',sub:'doze cadeiras, uma balança',e:'Entrar na casa da guilda',a:7,f:21,x:'A guilda recebe das sete da manhã às nove da noite. A tranca é de ferro da casa.'},
    cantina:{v0:0,u0:30,c:[-5.9,5.9,-3.9,3.9],d:[0,2.6],y:Math.PI,l:'cantina',n:'A Cantina',sub:'caldo para três turnos',e:'Entrar na cantina',a:5,f:24,x:'A cantina abre às cinco, com o primeiro turno.'},
    turno:{v0:30,u0:30,c:[-4.9,4.9,-4.4,4.4],d:[0,3],y:Math.PI,l:'quadro',n:'Casa do Turno',sub:'quem desce, risca',e:'Entrar na Casa do Turno',a:0,f:24}};
  ZONES[Z]={name:'Ferrugal, portas adentro',sub:'',fy,cx,cz};wallsByZone[Z]=[];
  {const _f=floorYAt;floorYAt=function(zone,x,z){return zone===Z?fy:_f(zone,x,z);};}
  const lo=(x,z)=>[cz-z,x-cx],mu=(u,v)=>[cx+v,cz-u],em=(s,x,z)=>mu(s.u0-z,s.v0+x);
  const sala=()=>{const[u,v]=lo(player.pos.x,player.pos.z);for(const k in SALAS){const s=SALAS[k],x=v-s.v0,z=s.u0-u;if(x>s.c[0]-.6&&x<s.c[1]+.6&&z>s.c[2]-.6&&z<s.c[3]+.6)return k;}return null;};
  const campo=C.campoDe(GRADE,270,280,-12,-12);
  {const _c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone!==Z)return;const q=campo.bate(...lo(pos.x,pos.z),r);if(q){const w=mu(...q);pos.x=w[0];pos.z=w[1];}};}
  /* a câmera fica entre as paredes e abaixo do forro da sala em que se está */
  (V8.camZ=V8.camZ||{})[Z]=(x,z)=>{const k=sala();if(!k)return false;const s=SALAS[k],a=x-cx-s.v0,b=z-cz+s.u0;return a<s.c[0]+.35||a>s.c[1]-.35||b<s.c[2]+.35||b>s.c[3]-.35;};
  (V8.camTeto=V8.camTeto||{})[Z]=()=>({igreja:7,guilda:4.3,cantina:2.9,turno:3.1})[sala()]||2.9;
  /* ================= A OBRA ================= */
  const raiz=new THREE.Group();raiz.userData.keep=true;raiz.position.set(cx,fy,cz);raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);
  const U=C.novoU(0);U.rel.value=2;U.luz.value=1.5;U.noite.value=1;let O=null,fase=0;
  const monta=()=>{if(fase)return C.salasPronta;fase=1;return C.salasPronta=(async()=>{await C.monta();const A=await __pacote('ferrugal-salas');if(!C.FT['pedra-c'])throw Error('sem fotos');O=await C.abre(A.obra,C.materiais(U,5.2),raiz);})().catch(e=>{console.error('Salas de Ferrugal',e);fase=0;});};
  V8.obras.push({zona:Z,perto:()=>true,monta:()=>monta(),pronta:()=>!!O||!!C.erro});/* a passagem espera por ela, também em Continuar */
  const luzes=[0,1,2].map(()=>{const l=new THREE.PointLight(0xffb06a,0,12,1.5);l.userData.keep=true;raiz.add(l);return l;});
  C.salas={SALAS,Z,sala,em,monta,campo,get obra(){return O;}};
  /* ================= PORTAS ================= */
  for(const k in SALAS){const s=SALAS[k],aberta=()=>{const h=dayCycle.hour;return h>=s.a&&h<s.f;};
    const[x,z]=mundo(...LUG[s.l]);
    addInteract('vila',x,z,2.6,s.e,async()=>{if(!aberta())return flashPrompt(s.x);await monta();if(!O||player.dead||player.zone!=='vila'||transitioning)return;ZONES[Z].name=s.n;ZONES[Z].sub=s.sub;const[a,b]=em(s,...s.d);teleport(Z,a,b,s.y);});
    const[a,b]=em(s,...s.d);addInteract(Z,a,b,1.7,'Sair para a rua',()=>{const[u,v]=LUG[s.l],w=mundo(u,v);teleport('vila',w[0],w[1],ang(-1,0));});}
  const ler=(k,x,z,r,t,f)=>{const[a,b]=em(SALAS[k],x,z);addInteract(Z,a,b,r,t,typeof f==='string'?()=>showDialogue(t.replace(/^(Ler|Ver|Abrir|Olhar|Puxar) /,'').replace(/^./,c=>c.toUpperCase()),f):f);};
  const riscou=()=>C.turno&&C.turno.riscou;
  /* ================= O QUE HÁ PARA LER ================= */
  ler('igreja',2.7,-7.2,2,'Ler as lápides',()=>showDialogue('As lápides',riscou()?'Quatro nomes riscados e uma pedra lisa. Hoje há pó de giz no chão, embaixo da lisa, e ninguém varreu.':'Cinco pedras na parede. Quatro têm nome, e cada nome foi riscado com ferro, com cuidado, até sobrar só o sulco. A quinta está lisa. Não gastou: nunca foi escrita.'));
  ler('igreja',0,-7.6,1.8,'Olhar o retábulo','Não há santo no meio. Há um veio de metal descendo a montanha, e nas alas a picareta e o malho cruzados. O veio desce mais do que a montanha. O entalhador continuou pela moldura.');
  ler('guilda',5.6,-2.2,2.4,'Ver a maquete da serra','A serra em madeira, cortada ao meio para mostrar a galeria. Cada ano ganhou um pino de bronze. Os pinos param há onze anos, mas o buraco do pino seguinte já está furado.');
  ler('guilda',2.4,1.1,1.8,'Olhar a balança','Os pratos estão vazios e não estão no mesmo nível. Um conselheiro deixou escrito embaixo: “não ajustar, foi conferida”.');
  ler('guilda',-8,-3.4,2,'Abrir o livro de saídas','Data, turno, quantos desceram, quantos subiram. As duas colunas batem em todas as páginas. Numa delas o papel foi raspado, e o número por baixo ainda se lê contra a luz: cinco, zero.');
  ler('cantina',3.2,1.5,1.8,'Olhar as cinco tigelas',()=>showDialogue('As cinco tigelas',riscou()?'As cinco tigelas estão viradas para baixo, secas. Alguém lavou as colheres. É a primeira vez em onze anos.':'Cinco lugares postos na mesa pequena, longe dos outros. O caldo está morno e ninguém o serviu agora. No fundo de cada tigela alguém riscou quatro traços com a ponta da faca, sem o quinto.'));
  ler('turno',0,-3.2,2.2,'Ler o quadro dos turnos',()=>showDialogue('O quadro dos turnos',riscou()?'Seis filas de riscos, de quatro em quatro, cortados pelo quinto. A sétima, embaixo, continua com quatro. Mas o giz do parapeito está inteiro outra vez.':'Seis filas cheias de riscos de giz, de quatro em quatro, cortados pelo quinto: os turnos que desceram e voltaram. A sétima fila, embaixo, está separada das outras. Tem quatro riscos e nenhum corte. O giz no parapeito está gasto de um lado só, como se alguém riscasse de baixo para cima.'));
  ler('turno',2.7,-1.7,1.7,'Abrir o livro de ponto','A mesma letra tremida em todas as linhas: entrou, saiu, entrou, saiu. Há onze anos, cinco nomes entram toda noite às dez. Na coluna da saída, o Agostinho escreveu “de folga”.');
  ler('turno',-3.2,-2.7,1.5,'Puxar a corda do sino',()=>{if(typeof bellTone==='function')bellTone(110,2.2,.25);flashPrompt('O sino bate lá em cima. Na rua, alguém para para contar.');});
  /* ================= TEMPO ================= */
  let tt=0,ult=null;const lc=new THREE.Vector3();
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const dentro=player.zone===Z;raiz.visible=dentro&&!!O;
    if(dentro&&!O&&!fase)monta();/* quem carrega um jogo salvo aqui dentro */
    if(!dentro){ult=null;if(!fase&&V8.ferrugalPronta&&player.zone==='vila'&&hyp(player.pos.x-C.F.x,player.pos.z-C.F.z)<90)monta();return;}
    if(!O)return;tt+=dt;const k=sala();if(k&&k!==ult){ult=k;ZONES[Z].name=SALAS[k].n;ZONES[Z].sub=SALAS[k].sub;}
    U.t.value=tt;camera.updateMatrixWorld();raiz.worldToLocal(lc.setFromMatrixPosition(camera.matrixWorld));U.cam.value.copy(lc);
    const px=player.pos.x-cx,pz=player.pos.z-cz,L=O.H.luz.map(l=>[l,hyp(l[0]-px,l[2]-pz)]).sort((a,b)=>a[1]-b[1]).filter(l=>l[0][3]>.6);
    luzes.forEach((q,i)=>{const l=L[i]&&L[i][0];if(!l){q.intensity=0;return;}q.position.set(l[0],l[1],l[2]);q.distance=6+l[3]*2.6;q.intensity=10*l[3]*(.95+.05*Math.sin(tt*7+l[0]*3));});};
}
