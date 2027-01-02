/* ---------- V8.89zg — A ILHA VIVA: NOMES, BICHOS E BARCO DO MAR ----------
   Os nomes são os do mapa da província; aparecem ao entrar na região, longe das cidades.
   Os bichos são os do vale (62), em grupos presos ao bioma e perto das estradas, que é por onde se anda.
   O barco do mar segue a regra do barco do rio (89h): viagem paga, com dia, frete e atraso. */
viva:{
  const I=V8.ilha,MP=V8.relevo,hyp=Math.hypot;if(!I||!MP||!V8.novoGrupo){console.warn('ilha viva sem ilha');break viva;}
  const W=V8.ilhaViva={grupos:0},w=(n,x,z)=>MP.peso(n,x,z);
  /* ================= NOMES ================= */
  const RUI=[['O Farol',6646,3829],['A Capela',1892,3837],['A Aldeia',-5181,2027],['A Torre',-3864,-4166],['As Antas',-3149,3506],['O Aqueduto',5921,2031]];
  const TN=V8.terrasNovas;/* as dezesseis de 02/01/2027 (16zs) */
  const REG=[['Ilha da Caldeira',(x,z)=>hyp(x-5750,z+500)<1050?1:0],...(TN?TN.corta:[]),
    ['Baía de Seixo',(x,z)=>z>2950&&x>-1700&&x<2300?1:0],
    ...(V8.alagado?V8.alagado.nomes:[]),...(V8.frio?V8.frio.nomes:[]),['Dentes Brancos',(x,z)=>w('gelo',x,z)],['Planície da Cinza',(x,z)=>w('cinza',x,z)],
    ['Dunas',(x,z)=>x>4700?w('areia',x,z):0],['Terra das Pedras em Pé',(x,z)=>w('seco',x,z)+(x>4700?0:w('areia',x,z))],
    ['Brejo dos Devolvidos',(x,z)=>z>2150?w('brejo',x,z):0],['Vale Afogado',(x,z)=>x<-1900&&z>650?Math.max(z>2150?0:w('brejo',x,z),z<2300?.62:0):0],
    ['Mata sem Fundo',(x,z)=>x<-1500&&z<-250?w('pinho',x,z)+w('mata',x,z):0],['Mata do Meio',(x,z)=>x<-600&&x>-3000&&z>-250&&z<1900?w('mata',x,z)+w('pinho',x,z):0],...(TN?TN.enche:[])];
  /* as divisas antigas de conta reta (x > 4700, z > 650) tremem: no mapa saíam de régua */if(TN){const tr=(a,k)=>(V8.noise(a*.0042+k,k)-.5)*230+(V8.noise(a*.013+k,k+5)-.5)*60;for(const r of REG)if(/^(Baía de Seixo|Dunas|Terra das Pedras|Brejo dos|Vale Af|Mata sem|Mata do M)/.test(r[0])&&!TN.corta.includes(r)&&!TN.enche.includes(r)){const f=r[1];r[1]=(x,z)=>f(x+tr(z,7),z+tr(x,3));}}
  let reg=-1;
  /* entra com peso .6 e só sai abaixo de .4: na divisa o nome não pisca */
  /* diz(x,z,de): a terra de um ponto, vindo da terra de número "de". A terra de dentro (antes na lista) toma o nome da de fora: quem vinha da Cinza chegava à Caldeira sem ler o nome dela */
  const diz=(x,z,de)=>{const P=REG.map(r=>r[1](x,z)),f=P.findIndex(p=>p>=.6);if(de>=0&&P[de]>=.4&&(f<0||f>=de))return de;if(f>=0||!TN||I.costa(x,z)<0)return f;
    /* entre duas terras, onde nenhuma manda: a que pesa mais; se nenhuma pesa, a nova mais perto. Assim a ilha inteira tem nome */let b=-1,m=.2;P.forEach((p,i)=>{if(p>m){m=p;b=i;}});if(b>=0)return b;const n=TN.perto(x,z);return n?REG.findIndex(r=>r[0]===n):-1;};
  const ruina=(x,z)=>{for(const[n,a,b]of RUI)if(hyp(x-a,z-b)<120)return n;return'';};
  const regiao=(x,z)=>{const n=ruina(x,z);if(n)return n;reg=diz(x,z,reg);return reg<0?'':REG[reg][0];};
  /* para quem só pergunta (o mapa, o console): não mexe em onde o jogador está */W.regiao=(x,z)=>{const n=ruina(x,z);if(n)return n;const f=diz(x,z,-1);return f<0?'':REG[f][0];};/* a terra sem contar a ruína que está dentro dela: é o que a folha do mapa pinta */W.terra=(x,z)=>{const f=diz(x,z,-1);return f<0?'':REG[f][0];};W.nomes=[...new Set(REG.map(r=>r[0]))];
  const _ca=currentArea;currentArea=function(){const a=_ca();if(player.zone!=='vila'||a.id!=='fora')return a;const n=regiao(player.pos.x,player.pos.z);return n?{id:'terra-'+n,name:n}:a;};
  /* ================= BICHOS ================= */
  const VIVE={gelo:[['lobo',2],['cervo',2],null,['urso',1],['coelho',2]],pinho:[['cervo',3],['javali',2],['lobo',2],['coelho',2],['urso',1]],mata:[['coelho',2],['cervo',3],['javali',2],['cervo',2],['lobo',2]],
    capim:[['coelho',3],['cervo',2],['coelho',2],['cervo',3]],seco:[['coelho',2],null,['javali',1],['coelho',1]],cinza:[null,['lobo',2],null,['coelho',1]],brejo:[['javali',2],['coelho',1],null,['javali',1]],areia:[null,['coelho',1],null]};
  const RUA=[];for(const t of I.TRI)RUA.push([t.X,t.Z,t.n]);for(const R of[V8.noroeste,V8.nordeste,V8.oeste,V8.sudeste,V8.sul])RUA.push([R.PX,R.PZ,R.N+1]);
  const NO=[];for(const[X,Z,n]of RUA)for(let i=0;i<n;i+=2)NO.push(X[i],Z[i]);
  const longeRua=(x,z,m)=>{for(let i=0;i<NO.length;i+=2){const a=NO[i]-x,b=NO[i+1]-z;if(a*a+b*b<m*m)return false;}return true;};
  const serve=(x,z)=>{const h=groundH(x,z);if(h<I.MAR+4||terrainAt('vila',x,z).water)return false;for(const[a,b]of[[9,0],[-9,0],[0,9],[0,-9]])if(Math.abs(groundH(x+a,z+b)-h)>4.5||terrainAt('vila',x+a,z+b).water)return false;return true;};
  const L=W.lista=[],conta={};
  RUA.forEach(([X,Z,n],r)=>{let s=200;for(let i=1;i<n-1;i++){s+=hyp(X[i]-X[i-1],Z[i]-Z[i-1]);if(s<420)continue;const x=X[i],z=Z[i];if(hyp(x,z)<520||V8.destino('vila',x,z)[0]!=='A província')continue;
      const dx=X[i+1]-X[i-1],dz=Z[i+1]-Z[i-1],l=hyp(dx,dz)||1,q=L.length;let P=null;
      for(const d of[66,-66,82,-82,54,-54]){const e=q%2?-d:d,a=x-dz/l*e,b=z+dx/l*e;if(longeRua(a,b,44)&&V8.destino('vila',a,b)[0]==='A província'&&!L.some(g=>hyp(g[1]-a,g[2]-b)<230)&&serve(a,b)){P=[a,b];break;}}
      if(!P)continue;s=0;let bi='capim',m=.25;for(const k in VIVE){const p=w(k,P[0],P[1]);if(p>m){m=p;bi=k;}}
      const V=VIVE[bi],c=conta[bi]=(conta[bi]??-1)+1,g=V[c%V.length];L.push([bi,P[0],P[1],g&&g[0]]);if(!g)continue;
      /* o nome do grupo vem do lugar: a ordem das estradas pode mudar e o save continua valendo */
      V8.novoGrupo('t'+Math.round(P[0]/20)+'_'+Math.round(P[1]/20),g[0],Math.round(P[0]),Math.round(P[1]),g[1]);W.grupos++;}});
  /* as terras novas: dois bandos em cada uma, na volta dos lugares dela e fora da vista da obra */
  if(TN)for(const[id,k,q,n]of TN.bichos){let P=null;for(let r=q.r+55;r<q.r+190&&!P;r+=15)for(let i=0;i<12&&!P;i++){const a=i*.5236+q.g,x=q.x+Math.sin(a)*r,z=q.z+Math.cos(a)*r;if(serve(x,z)&&V8.destino('vila',x,z)[0]==='A província'&&!L.some(g=>hyp(g[1]-x,g[2]-z)<120))P=[x,z];}
    if(!P){console.warn('bando sem chão',id);continue;}L.push(['terra',P[0],P[1],k]);V8.novoGrupo(id,k,Math.round(P[0]),Math.round(P[1]),n);W.grupos++;}
  /* ================= BARCO DO MAR ================= */
  const H=V8.hrafnvik&&V8.hrafnvik.P,T=I.TRI.find(t=>t.nome==='trilha da baía de seixo');if(!H||!T){console.warn('barco do mar sem porto');break viva;}
  const qx=-14,cais=H.mundo(qx,H.beira(qx)-2.6),fim=[T.X[T.n-1],T.Z[T.n-1]];
  /* da ponta da trilha até perto da água: onde o casco fica puxado no seixo */
  const pt=I.paraTerra(fim[0],fim[1]);let mar=[...fim];for(let d=0;d<260;d+=2){const x=fim[0]-pt[0]*d,z=fim[1]-pt[1]*d;if(I.costa(x,z)<7||groundH(x,z)<I.MAR+1.1)break;mar=[x,z];}
  /* com o Canal do Sal (16zh) o casco entra no lago: espera na boca do canal, e a canoa deixa a gente no cais de Salmoura */const CS=V8.canalSal&&V8.salmoura?V8.canalSal:null;
  if(CS){const q=CS.ponto(CS.s0+16,-(CS.W-1.7));mar=[q[0],q[1]];pt[0]=-q[2];pt[1]=-q[3];}
  const PORTO={hrafnvik:{x:cais[0],z:cais[1]},seixo:CS?{x:V8.salmoura.OX+2.4,z:2213.2}:{x:mar[0]+pt[0]*4,z:mar[1]+pt[1]*4}},HORAS=16,BASE=22;W.porto=PORTO;
  /* três dias: sai de Hrafnvik, volta do Seixo, descansa. Com o dia de 90 minutos (05b), sai todo dia, um dia de cada lado */
  const CI=V8.ciclo&&V8.ciclo.ativo?2:3,ciclo=()=>((gameDay%CI)+CI)%CI,onde=W.onde=()=>ciclo()===0?'hrafnvik':ciclo()===1?'seixo':null,frete=()=>BASE+Math.ceil(carryWeight()*.6);
  const nevoa=()=>weather.kind==='nevoa'&&weather.cur.fog>.0105,aqui=l=>onde()===l&&dayCycle.hour>=6&&dayCycle.hour<11;
  const viaja=W.viaja=l=>{const f=frete();if(nevoa())return showDialogue('O barco do mar','Com névoa a Boca chama. Ninguém solta a corda.');if(weather.cur.storm>.4)return showDialogue('O barco do mar','Com esse mar, não. Nem por Lume.');if(V8.carga)return showDialogue('O barco do mar','Isso aí fica em terra.');
    if(player.coins<f)return showDialogue('O barco do mar','São '+f+' Lume. O mar não fia.');player.coins-=f;V8.som&&V8.som('remo',player.pos.x,player.pos.z,{v:.55,ref:6,legenda:'remo na água'});
    const p=PORTO[l==='seixo'?'hrafnvik':'seixo'];teleport('vila',p.x,p.z,0);
    setTimeout(()=>{const h=dayCycle.hour+HORAS;if(h>=24)lastHourSeen=23.9;setDayHour(h%24);player.fatigue=Math.min(100,player.fatigue+14);player.hunger=Math.max(0,player.hunger-18);player.thirst=Math.max(0,player.thirst-18);player.cold=Math.min(100,player.cold+22);
      showDialogue('O barco do mar',l==='seixo'?'Hrafnvik. Os corvos avisaram antes de nós.':CS?'Salmoura. O casco ficou na boca do canal; a canoa trouxe o resto.':'Baía de Seixo. Daqui até o lago, só a pé.');saveGame();},900);};
  const quando=l=>{for(let d=0;d<4;d++)if((((gameDay+d)%CI)+CI)%CI===(l==='hrafnvik'?0:1)&&(d||dayCycle.hour<11))return d===0?'hoje':d===1?'amanhã':'em '+d+' dias';return'em 3 dias';};
  const para={hrafnvik:CS?'Salmoura':'a Baía de Seixo',seixo:'Hrafnvik'};
  for(const l in PORTO){const p=PORTO[l];
    addInteract('vila',p.x,p.z,3,'Embarcar para '+para[l],()=>openChoice('O barco do mar','Dá a volta por fora da ilha. Um dia de sal na cara, umas '+HORAS+' horas. Frete, com o que você carrega: '+frete()+' Lume.',[['Embarcar, '+frete()+' Lume',()=>setTimeout(()=>viaja(l),0)],['Ficar em terra',null]]),{cond:()=>aqui(l)});
    addInteract('vila',p.x,p.z,3,'Ler a tábua do barco',()=>showDialogue('A tábua do barco','Para '+para[l]+': sai '+quando(l)+', das seis às onze da manhã. Com névoa ou tempestade, não sai.'),{cond:()=>!aqui(l)});}
  /* o casco no seixo: tábua sobre tábua, meio de lado, com a quilha enterrada. Só está lá no dia dele */
  {const N=22,FI=7,LG=7.6,P=[],U=[],C=[],IX=[],fo=(k,j)=>{const t=k/N*2-1,b=1.02*Math.pow(1-Math.pow(Math.abs(t),2.6),.8),q=j/FI,s=.95+.85*Math.pow(Math.abs(t),3);return[b*Math.sin(q*1.45),s*Math.pow(q,1.7),t*LG/2*(1+.07*q)];};
    for(const lado of[-1,1])for(const de of[0,1])for(let j=0;j<FI;j++)for(let k=0;k<N;k++){/* cada fiada passa 3 cm por fora da de baixo */
      const A=[fo(k,j),fo(k+1,j),fo(k+1,j+1),fo(k,j+1)].map((v,i)=>[lado*(v[0]+(i<2?.03:0)-(de?.045:0)),v[1],v[2]]),b=P.length/3,c=(de?.55:.8)+.22*Math.abs(Math.sin(j*12.9+7));A.forEach((v,i)=>{P.push(...v);U.push(v[2]/1.4,(j+(i<2?0:1))*.22);C.push(c,c*.96,c*.9);});if((lado>0)!==!!de)IX.push(b,b+2,b+1,b,b+3,b+2);else IX.push(b,b+1,b+2,b,b+2,b+3);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(IX);g.computeVertexNormals();
    const m=woodD.clone();m.vertexColors=true;m.side=THREE.DoubleSide;const G=W.casco=new THREE.Group(),poe=(geo,x,y,z,rx=0,ry=0,rz=0)=>{const q=new THREE.Mesh(geo,woodD);q.position.set(x,y,z);q.rotation.set(rx,ry,rz);q.castShadow=true;G.add(q);};
    const h=new THREE.Mesh(g,m);h.castShadow=h.receiveShadow=true;G.add(h);
    poe(boxG(.12,.16,LG*.96),0,-.02,0);for(const s of[-1,1])poe(boxG(.11,1.5,.16),0,1.35,s*LG*.545,s*.22);for(const z of[-2,-.4,1.3])poe(boxG(1.62,.05,.26),0,.66,z);
    for(const s of[-1,1])poe(cylG(.03,.035,3.6,6),s*.42,.76,.1,Math.PI/2-.03,s*.04,0);
    const X=mar[0],Z=mar[1];G.position.set(X,CS?I.MAR-.34:groundH(X,Z)+.06,Z);G.rotation.set(0,Math.atan2(-pt[0],-pt[1]),.16);{const e=2.6,a=groundH(X-pt[0]*e,Z-pt[1]*e),b=groundH(X+pt[0]*e,Z+pt[1]*e);G.rotation.order='YXZ';if(CS)G.rotation.z=0;else G.rotation.x=Math.atan2(b-a,2*e);}scene.add(G);G.visible=false;
    let t=0;const _us=updateSystems;updateSystems=function(dt){_us(dt);if((t-=dt)>0)return;t=1;G.visible=player.zone==='vila'&&onde()!=='hrafnvik'&&hyp(player.pos.x-X,player.pos.z-Z)<380;W.solido();};
    /* não se atravessa o casco, quando ele está lá */
    const ob=[-2.4,-.8,.8,2.4].map(d=>({x:X-pt[0]*d,z:Z-pt[1]*d,r:.95})),SO=V8.solidosOrla;W.solido=()=>{if(!SO)return;if(G.visible)SO.set('barco',{x0:X-5,x1:X+5,z0:Z-5,z1:Z+5,l:ob});else SO.delete('barco');};}
}
