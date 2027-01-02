/* ---------- V8.89zya2 — LUGARES DE GENTE: A ÚNICA REGRA DE NASCIMENTO ----------
   Pedido de Felipe em 28/12/2026: inimigo não nasce dentro de cidade, nem de povoado, nem a 50 m de portão. É a única proibição.
   Vale o contorno de verdade de cada lugar (muro, planta, rua), não um círculo. Cidade nova entra em CID, com contorno e portões; Lumia espera ter lugar na ilha.
   V8.proibido(x,z,r): r = quanto o bando se espalha em volta do ponto. Devolve o motivo, ou ''. */
{
  const H=Math.hypot,FAIXA=50,CID=[],PT=[];
  const cid=(nome,tipo,cx,cz,R,dentro,portas)=>{CID.push({nome,tipo,cx,cz,R,dentro});for(const[n,x,z]of portas)if(isFinite(x)&&isFinite(z))PT.push({cidade:nome,nome:n,x,z});},tenta=(nome,f)=>{try{f();}catch(e){console.warn('lugar de gente sem contorno: '+nome,e);}};
  const de=(_,f)=>(n,u,v)=>{const p=f(u,v);return[n,p.x??p[0],p.z??p[1]];};
  tenta('Aldermere',()=>{const P=V8.planta;if(P&&P.sdMuro)cid('Aldermere','cidade',0,0,460,(x,z)=>P.sdMuro(x,z)>0,P.PORTOES.map(g=>{const t=P.TORRES[g.t];return[g.n,t.x??t[0],t.z??t[1]];}));else cid('Aldermere','cidade',0,0,200,(x,z)=>noAnel(x,z),PORTOES.map((g,i)=>['Portão '+(i+1),g.x??g[0],g.z??g[1]]));});
  tenta('Ferrugal',()=>{const C=V8.ferrugal;cid('Ferrugal','cidade',-4250,-2700,220,(x,z)=>{const[u,v]=C.local(x,z);return C.pe(u,v)||u>-38&&u<113&&v>-66&&v<64;},[de(0,C.mundo)('Entrada do pátio',-35,3)]);});
  tenta('Aurelia',()=>{const C=V8.aurelia;cid('Aurelia','cidade',4500,-2700,420,(x,z)=>V8.aureliaDentro(x,z),[de(0,C.mundo)('Portão dos Credores',C.PORTA.u,0)]);});
  tenta('Derradeira',()=>{const D=V8.derradeira;cid('Derradeira','cidade',-6950,420,330,(x,z)=>D.K.longe(...D.local(x,z))<=0,[de(0,D.mundo)('Portão da névoa',D.K.PORTAO,D.K.eixo(D.K.PORTAO)),de(0,D.mundo)('Postigo',-176,9.65)]);});
  tenta('Ukhumar',()=>{const U=V8.ukhumar;cid('Ukhumar','cidade',U.F.x,U.F.z,U.RM+20,(x,z)=>H(x-U.F.x,z-U.F.z)<U.RM,[de(0,U.mundo)('Entrada da estrada',-86,0)]);});
  tenta('Salmoura',()=>{const S=V8.salmoura;cid('Salmoura','cidade',-340,2262,260,(x,z)=>S.dentro(x,z),[['Rampa da estrada',-300,2193]]);});
  tenta('Hrafnvik',()=>{const P=V8.hrafnvik.P;cid('Hrafnvik','cidade',1640,-3100,420,(x,z)=>{const[X,Z]=P.local(x,z);if(X<-155||X>238)return false;const q=P.beira(X)-Z;return q>-26&&q<116;},[de(0,P.mundo)('Entrada da estrada',238,-36),...[-42,-6,32,70].map((X,i)=>de(0,P.mundo)('Píer '+(i+1),X,P.beira(X)+23))]);});
  tenta('Vila do Nevoeiro',()=>cid('Vila do Nevoeiro','povoado',-3980,350,420,(x,z)=>V8.emNevoeiro(x,z),[['Estrada de Aldermere',-3897,177],['Estrada de Derradeira',-4165,339],['Descida do Ferro',-4061,227],['Estrada do lago',-3815,470]]));
  tenta('Leonathar',()=>{const T=V8.teropolitata;cid('Leonathar','cidade',3800,-900,560,(x,z)=>T.borda(x-3800,z+900)>0,T.P.portas.map(p=>['Porta: '+p[0],3800+p[1],-900+p[2]]));});
  tenta('Morkberath',()=>{const T=V8.elysum;cid('Morkberath','cidade',-2160,3090,620,(x,z)=>{const a=x+2160,b=z-3090;return T.borda(a,b)>0||T.castelo(a,b)<=0;},[...T.P.portas.map(p=>['Porta: '+p[0],-2160+p[1],3090+p[2]]),['Porta do castelo',-2150,3394],['Barbacã do castelo',-2150,3379]]);});
  if(V8.morviel)tenta('Anathelion',()=>{const M=V8.morviel;cid('Anathelion','cidade',6140,-150,460,(x,z)=>M.noMuro(x,z),[['Porta da cinza',5886,-215],['Porta da ponte',6122,-327],['Porta do leste',6404,-162],['Porta do porto',6286,-274],['Fim da ponte',6114,-444]]);});
  if(V8.europa&&V8.europa.em)for(const[id,n,x,z]of[['horreos','Aldeia dos Celeiros Altos',-1152,117],['lacustre','Povoado da Estaca Baixa',-1150,2880]])cid(n,'povoado',x,z,120,(a,b)=>{const p=V8.europa.em(a,b);return!!p&&p.id===id;},[]);
  const cidadeEm=V8.cidadeEm=(x,z)=>{for(const c of CID)if(Math.abs(x-c.cx)<c.R&&Math.abs(z-c.cz)<c.R&&c.dentro(x,z))return c;return null;};
  V8.proibido=(x,z,r=0)=>{for(const p of PT){const a=x-p.x,b=z-p.z,m=FAIXA+r;if(a*a+b*b<m*m)return'portão de '+p.cidade;}const c=cidadeEm(x,z);if(c)return c.nome;
    if(r>0)for(let k=0;k<8;k++){const q=cidadeEm(x+Math.sin(k*.7854)*r,z+Math.cos(k*.7854)*r);if(q)return q.nome;}return'';};
  /* o ponto permitido mais perto, em terra firme */
  V8.foraDaRegra=(x,z,r=0)=>{if(!V8.proibido(x,z,r))return[x,z];for(let d=8;d<900;d+=8)for(let k=0;k<24;k++){const a=k*.2618+d,X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d;if(!V8.proibido(X,Z,r)&&!terrainAt('vila',X,Z).water&&groundH(X,Z)>V8.ilha.MAR+1)return[X,Z];}return[x,z];};
  V8.lugaresDeGente={CID,PT,FAIXA};

  /* ================= OS NASCIMENTOS ANTIGOS TAMBÉM OBEDECEM ================= */
  const caca=/^(lobo|urso|javali)$/;
  if(V8.gruposBicho)for(const g of V8.gruposBicho)if(caca.test(g[1])){const[x,z]=V8.foraDaRegra(g[2],g[3],12);g[2]=Math.round(x);g[3]=Math.round(z);}
  const _sa=spawnAnimal;spawnAnimal=function(k,x,z,...o){if(caca.test(k)&&V8.proibido(x,z))[x,z]=V8.foraDaRegra(x,z,6);return _sa(k,x,z,...o);};
  const _me=makeEnemy;makeEnemy=function(zone,x,z,o={}){/* o boneco de treino do console não é inimigo */if(zone==='vila'&&o.speed!==0&&V8.proibido(x,z))[x,z]=V8.foraDaRegra(x,z,6);return _me(zone,x,z,o);};
  let tirados=0;for(const hz of HOSTILE_ZONES){const n=hz.specs.length;hz.specs=hz.specs.filter(s=>!V8.proibido(s[1],s[2],3));tirados+=n-hz.specs.length;}V8.lugaresDeGente.tirados=tirados;
}
