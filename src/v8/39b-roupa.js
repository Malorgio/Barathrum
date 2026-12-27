/* ---------- V8.13 — ROUPA DE PANO ----------
   Peças modeladas (MakeHuman Community, CC0 e CC BY; ver docs/CREDITOS.md), preparadas por
   ferramentas/roupa_jogo.py nas mesmas formas do corpo. Aqui elas somam as formas da pessoa
   (idade, peso, força) e entram na malha dela, presas aos mesmos ossos: nada a mais para desenhar. */
{
  const bin=Uint8Array.from(atob(V8_ROUPA),c=>c.charCodeAt(0)).buffer,n0=new DataView(bin).getUint32(0,true),BL={};
  for(const b of JSON.parse(new TextDecoder().decode(new Uint8Array(bin,4,n0))))BL[b.n]=b;
  const AR={h:Int16Array,H:Uint16Array,B:Uint8Array,b:Int8Array},cr=n=>{const b=BL[n];return b&&new AR[b.f](bin,4+n0+b.o,b.c);},fx={};
  const peca=n=>fx[n]||(fx[n]={t:[0,1,2].map(i=>cr(n+':t'+i)),n:cr(n+':n'),uv:cr(n+":uv"),uk:BL[n+":uv"].k/32767*1.7,a:cr(n+':a'),c:cr(n+':c'),z:cr(n+':z')});
  /* a forma que a peça não tem cai na mais próxima do mesmo corpo */
  const forma=(n,k)=>cr(n+':'+k)?k:[k[0]==='C'?'CM':k[0]+'J','HJ','MJ'].find(q=>BL[n+':'+q]);
  V8.roupa={tem:n=>!!BL[n+':n'],peca,deHomem:n=>!!BL[n+':HJ']&&!BL[n+':MJ'],pos(n,W){let o=null;for(const k in W){if(!W[k])continue;const f=forma(n,k),a=cr(n+':'+f),q=BL[n+':'+f].k/32767*W[k];o=o||new Float32Array(a.length);for(let i=0;i<a.length;i++)o[i]+=a[i]*q;}return o;}};

  /* ---- Alder: lã, linho e cânhamo ---- */
  const LA={parda:[.092,.062,.040],cinza:[.105,.098,.086],musgo:[.050,.054,.032],ruiva:[.115,.040,.024],azul:[.034,.046,.062],linho:[.44,.40,.31],crua:[.36,.315,.235],preta:[.016,.015,.016],fumo:[.034,.031,.031],
    vinho:[.090,.018,.024],oliva:[.066,.064,.034],pedra:[.40,.365,.30],carvao:[.022,.021,.022],mar:[.070,.088,.092],nevoa:[.155,.165,.165],ocre:[.170,.100,.045],ferro:[.060,.056,.054],anil:[.030,.044,.080],oleada:[.075,.058,.036]};
  const mix3=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k);
  V8.trajeAlder=function(sp,v){const n=v.name||'',r=V8.rnd(Math.floor((sp.seed||.5)*7e5)+5),tom=['parda','cinza','musgo','ruiva','azul'],pega=()=>tom[Math.floor(r()*5)],luto=/Viúva|Padre/.test(n),fem=!!sp.fem;
    const c=luto?LA.preta:mix3(sp.c1,LA[pega()],.84),T={cor:c,corpo:/Padre/.test(n)?'habito':fem&&!sp.kid?'vestido':'tunica',longa:fem&&sp.kid?1.7:0,/* menina: túnica comprida, no corpo de criança */manga:mix3(LA.crua,LA.cinza,r()*.6),calca:mix3(LA.cinza,LA.fumo,r()),lama:.12+r()*.18};
    /* auditoria de 24/12: dois homens saíam iguais. Comprimento, calça e avental mudam de um para outro */
    const u=V8.rnd(Math.floor((sp.seed||.5)*3e5)+91);if(T.corpo==='tunica'&&!sp.kid){T.longa=1.02+u()*.36;T.calca=mix3(LA[['parda','fumo','musgo','cinza'][Math.floor(u()*4)]],LA.fumo,.25+u()*.3);}
    /* o avental é do ofício: couro na forja e no curtume, cânhamo no forno e no moinho, nenhum no resto do elenco */if((v.look?v.look.apron:sp.apron)&&!sp.kid&&T.corpo!=='habito')T.avental=sp.apronC||/Ferreiro|Forj/.test(n)?'couro':'canhamo';
    if(v.p==='ymra'||/Druid|Ymra/.test(n)){T.cor=[.034,.056,.028];}/* a mulher do manto verde estava sorteada de vermelho */
    if(sp.hood)T.cabeca='capuz',T.cabC=mix3(T.cor,LA.fumo,.35);else if(fem&&sp.scarf)T.cabeca='capuz',T.cabC=luto?LA.fumo:mix3(LA.linho,LA.crua,r());else if(!fem&&sp.cap)T.cabeca='gorro',T.cabC=LA[pega()];else if(T.corpo==='habito')T.cabeca='capuzBaixo',T.cabC=c;
    if(!luto&&!T.avental&&r()<.3)T.fita=[.24,.18,.09];sp.rolled=0;sp.vest=0;sp.shawl=0;return T;};

  /* ---- Aûre: linho fino, pedra clara, vinho e oliva. Dez moradores, cada um com o seu traje ---- */
  const OURO=[.30,.23,.11],AU={
    eufemia:{corpo:'vestido',cor:'vinho',faixa:'pedra',fita:OURO,sand:1},            // a Primeira Cadeira: a melhor roupa da cidade
    vascocapa:{corpo:'tunica',cor:'cinza',manga:'cinza',calca:'fumo',capa:1},        // a guarda veste igual, de cinza
    bartolomeu:{corpo:'habito',cor:'carvao',cabeca:'capuzBaixo',sand:1},
    honorio:{corpo:'tunica',cor:'ocre',manga:'pedra',calca:'parda',longa:1.45},
    genoveva:{corpo:'habito',cor:'oliva',faixa:'pedra',sand:1},
    rufino:{corpo:'tunica',cor:'vinho',manga:'ocre',calca:'oliva',longa:1.45,fita:OURO}, // o tecelão veste o que vende
    clarisse:{corpo:'vestido',cor:'azul',avental:'couro'},
    anselmo:{corpo:'habito',cor:'pedra',faixa:'vinho',sand:1},                       // manto de fórum
    tobiasselo:{corpo:'tunica',cor:'pedra',manga:'pedra',calca:'pedra',longa:1.3,suja:.5,sand:1},
    iris:{corpo:'tunica',cor:'ocre',manga:'ocre',calca:'pedra',longa:1.7,sand:1}};
  /* ---- Rugl: feltro grosso, couro e bota de pelo, contra o frio e a fagulha ---- */
  const BORDA=[.36,.30,.19],RU={
    agostinho:{corpo:'tunica',cor:'ferro',manga:'ferro',calca:'fumo',longa:1.35,capa:1},     // o Mestre do Turno, de escuro e chapéu
    brigida:{corpo:'vestido',cor:'ruiva',avental:'couro',luva:1,lama:.2},
    teodoro:{corpo:'tunica',cor:'ferro',manga:'ferro',calca:'ferro',avental:'couro',luva:1,cabeca:'gorro',cab:'parda',lama:.3},
    jacinto:{corpo:'tunica',cor:'carvao',manga:'fumo',calca:'carvao',luva:1,cabeca:'gorro',cab:'preta',lama:.32}, // fuligem até nos olhos
    dulce:{corpo:'vestido',cor:'ocre',avental:'canhamo',cabeca:'capuz',cab:'crua',lama:.12},
    nicolau:{corpo:'tunica',cor:'ocre',manga:'crua',calca:'fumo',fita:BORDA,capa:1,longa:1.2}, // troca com quem passa: anda de roupa boa
    saturnino:{corpo:'tunica',cor:'oleada',manga:'cinza',calca:'ferro',luva:1,cabeca:'gorro',cab:'cinza',lama:.2,capa:1},
    lurdes:{corpo:'vestido',cor:'cinza',avental:'couro',lama:.15},                             // sem luva: testa o fio na unha
    celina:{corpo:'habito',cor:'carvao',cabeca:'capuz',cab:'fumo',lama:.1},                    // onze anos de luto
    fagulha:{corpo:'tunica',cor:'parda',manga:'crua',calca:'ferro',cabeca:'gorro',cab:'ruiva',lama:.25},
    /* os seis do quadro: feltro de mina, couro no joelho e barro até a coxa */
    firmo:{corpo:'tunica',cor:'cinza',manga:'ferro',calca:'fumo',luva:1,cabeca:'gorro',cab:'parda',lama:.35},
    justa:{corpo:'tunica',cor:'parda',manga:'cinza',calca:'ferro',avental:'couro',cabeca:'capuz',cab:'crua',lama:.4},
    valdo:{corpo:'tunica',cor:'ocre',manga:'crua',calca:'ferro',avental:'canhamo',cabeca:'gorro',cab:'cinza',lama:.25},
    crispim:{corpo:'tunica',cor:'oleada',manga:'parda',calca:'fumo',cabeca:'gorro',cab:'preta',lama:.38},
    isaura:{corpo:'tunica',cor:'ruiva',manga:'fumo',calca:'carvao',avental:'couro',luva:1,lama:.15},
    bastiao:{corpo:'tunica',cor:'carvao',manga:'ferro',calca:'ferro',luva:1,longa:1.25,cabeca:'gorro',cab:'fumo',lama:.3}};
  /* ---- Ukhùr: linho solto, ocre e anil, calça larga e sandália; nada que prenda o calor ---- */
  const UK={
    ixa:{corpo:'vestido',cor:'ocre',avental:'canhamo',fita:BORDA,conta:1,lama:.12},           // a Escultora: a única conta de Lumen da cidade
    tumaq:{corpo:'tunica',cor:'anil',manga:'anil',calca:'crua',longa:1.4,cabeca:'capuz',cab:'linho',fita:BORDA},
    nayra:{corpo:'vestido',cor:'linho',avental:'canhamo',cabeca:'capuz',cab:'ocre',lama:.2},   // cal e ocre até a barra
    achu:{corpo:'habito',cor:'anil',faixa:'ocre'},
    wila:{corpo:'vestido',cor:'linho',fita:BORDA,venda:1},                                    // a Retratada não pode se olhar
    sumi:{corpo:'vestido',cor:'anil',cabeca:'capuz',cab:'crua',capa:1},
    kenu:{corpo:'tunica',cor:'ocre',manga:'crua',calca:'crua',longa:1.15,suja:.25,lama:.2},
    yaru:{corpo:'tunica',cor:'linho',manga:'linho',calca:'ocre',lama:.2}};
  for(const k in UK)UK[k].sand=UK[k].bufante=1;
  /* ---- Salmoura: lã e cânhamo cor de lago, remendados, com sal na barra ---- */
  const SM={
    belmiro:{corpo:'tunica',cor:'azul',manga:'cinza',calca:'fumo',longa:1.35,fita:BORDA,capa:1,sal:.35},   // dono de nove barcos: sem um remendo
    leocadia:{corpo:'vestido',cor:'carvao',fita:BORDA,sal:.2},
    onofre:{corpo:'tunica',cor:'oleada',manga:'cinza',calca:'cinza',longa:1.3,capa:1,cabeca:'gorro',cab:'azul',sal:.5},
    rosalva:{corpo:'vestido',cor:'mar',rede:1,cabeca:'capuz',cab:'crua',sal:.6,remendo:1},
    zeferino:{corpo:'tunica',cor:'mar',manga:'crua',calca:'cinza',rede:1,cabeca:'gorro',cab:'azul',sal:.8,remendo:1},
    severo:{corpo:'tunica',cor:'parda',manga:'cinza',calca:'fumo',avental:'couro',lama:.2,remendo:1},
    benedita:{corpo:'vestido',cor:'cinza',avental:'canhamo',cabeca:'capuz',cab:'crua',sal:.95,remendo:1}, // raspa sal o dia inteiro
    celestino:{corpo:'tunica',cor:'oleada',manga:'crua',calca:'cinza',avental:'couro',sal:.4,remendo:1},
    ifigenia:{corpo:'vestido',cor:'ocre',avental:'canhamo',sal:.4},
    otavio:{corpo:'tunica',cor:'musgo',manga:'cinza',calca:'cinza',sal:.7,remendo:1},
    perpetua:{corpo:'vestido',cor:'carvao',cabeca:'capuz',cab:'crua',capa:1,sal:.5},                      // a do Mastro veste luto pela cidade
    domitila:{corpo:'vestido',cor:'ruiva',avental:'canhamo',cabeca:'capuz',cab:'crua',sal:.25,remendo:1},
    lino:{corpo:'tunica',cor:'mar',manga:'crua',calca:'cinza',sand:2,sal:.6,remendo:1},
    marisa:{corpo:'tunica',cor:'nevoa',manga:'nevoa',calca:'nevoa',longa:1.7,sand:2},                      // nunca está molhada de dia: nem um grão de sal
    dico:{corpo:'tunica',cor:'parda',manga:'cinza',calca:'fumo',lama:.2,remendo:1},
    tilde:{corpo:'tunica',cor:'ruiva',manga:'crua',calca:'cinza',longa:1.7,sal:.3,remendo:1},
    ivo:{corpo:'tunica',cor:'azul',manga:'cinza',calca:'cinza',sand:2,sal:.9}};
  /* ---- Derradeira: pano pobre, muito remendo e a capa de névoa, da cor do que sobe do cemitério ---- */
  const DE={
    custodia:{corpo:'vestido',cor:'parda',avental:'canhamo',cabeca:'capuz',cab:'crua',lama:.04,remendo:1}, // o avental lavado é o luxo da casa
    dimas:{corpo:'tunica',cor:'cinza',manga:'crua',calca:'parda',luva:1,remendo:1},                    // a corda esfola: luva de couro
    inespe:{corpo:'vestido',cor:'preta',capa:'nevoa',cabeca:'capuz',cab:'nevoa',lama:.1},                // luto inteiro, sem um remendo à mostra
    cosmepa:{corpo:'tunica',cor:'oleada',manga:'cinza',calca:'fumo',avental:'couro',cabeca:'gorro',cab:'parda',lama:.6,remendo:1},
    bertalinha:{corpo:'vestido',cor:'ruiva',manga:'crua',lama:.08,remendo:1},                          // a costureira usa cor: o pano é dela
    joaquim:{corpo:'habito',cor:'nevoa',cabeca:'capuz',cab:'cinza',lama:.4},         // voltou duas vezes: já veste a névoa
    matilde:{corpo:'vestido',cor:'carvao',cabeca:'capuz',cab:'fumo',capa:'nevoa',lama:.12,remendo:1},
    remigio:{corpo:'habito',cor:'carvao',cabeca:'capuzBaixo',cab:'fumo',luva:1,lama:.35,remendo:1},     // batina de quem conserta portão: luva de couro e barro na barra
    linocruz:{corpo:'tunica',cor:'musgo',manga:'crua',calca:'parda',longa:1.2,lama:.5,remendo:1}};       // túnica herdada, comprida demais
  /* ---- Hrafir: lã pesada, pele e capa com óleo de peixe; bota de barco, luva e gorro ---- */
  const HR={
    hrjarl:{corpo:'tunica',cor:'anil',manga:'crua',calca:'fumo',longa:1.35,fita:BORDA,capa:'ruiva',gola:1},                 // a única capa tingida da cidade
    hringunn:{corpo:'tunica',cor:'parda',manga:'cinza',calca:'ferro',longa:1.3,avental:'couro',luva:1,lama:.15},            // breu e serragem
    hrketil:{corpo:'tunica',cor:'cinza',manga:'crua',calca:'parda',longa:1.1,suja:.3,lama:.2},                              // túnica que já foi de outro
    hrrunolf:{corpo:'habito',cor:'carvao',cabeca:'capuz',cab:'preta',capa:'fumo',gola:1,lama:.1},                           // guarda o luto dos corvos
    hrbera:{corpo:'vestido',cor:'fumo',avental:'canhamo',cabeca:'capuz',cab:'cinza',lama:.08},                              // o filho não voltou: escuro sob o cânhamo
    hrtorild:{corpo:'tunica',cor:'musgo',manga:'parda',calca:'ferro',longa:1.25,luva:1,gola:1,lama:.35},
    hrsnorri:{corpo:'tunica',cor:'mar',manga:'cinza',calca:'fumo',longa:1.15,luva:1,capa:'oleada',cabeca:'gorro',cab:'parda',sal:.5,rede:1},
    hrastrid:{corpo:'vestido',cor:'mar',avental:'couro',sal:.45},
    hreinar:{corpo:'tunica',cor:'ocre',manga:'cinza',calca:'fumo',longa:1.4,fita:BORDA,cabeca:'gorro',cab:'cinza'},          // não molha a bota: conta
    hrliv:{corpo:'tunica',cor:'cinza',manga:'crua',calca:'ferro',longa:1.7,gola:1}};
  const SUJO=[.10,.09,.075],monta=(sp,a,p,v)=>{const id=(V8.GENTE[v.p]||{}).i;if(id&&!sp.kid)sp.old=Math.min(1,Math.max(0,(id-32)/36));/* a idade escrita no elenco chega ao rosto e ao cabelo */const c=n=>n&&LA[n],T={povo:p.povo,corpo:a.corpo,cor:mix3(LA[a.cor],SUJO,a.suja||0),manga:c(a.manga)||LA[p.pano],calca:mix3(c(a.calca)||LA[p.pano],SUJO,a.suja||0),
      camisa:LA[p.pano],lama:a.lama??(a.suja?.24:.06),fita:a.fita,faixa:c(a.faixa),longa:a.longa,avental:a.avental,sand:a.sand,pele:p.pele,luva:a.luva,bufante:a.bufante,conta:a.conta,sal:a.sal||0,remendo:a.remendo,rede:a.rede,venda:a.venda&&LA.crua,cabeca:a.cabeca,cabC:LA[a.cab||a.cor]};
    sp.rolled=0;sp.vest=0;sp.shawl=0;sp.apron=0;sp.scarf=0;sp.hood=0;sp.cap=0;if(!a.capa){sp.cloak=0;sp.hat=0;}sp.bare=a.sand?1:0;if(sp.beard){sp.bO??=sp.beard;sp.beard=.012+sp.beard*.13;}if(a.cabeca==='capuz'){sp.hairLen=.03;sp.bun=0;}/* cabelo preso sob o capuz */return T;};
  V8.trajeAure=(sp,v)=>AU[v.p]?monta(sp,AU[v.p],{povo:'aure',pano:'pedra'},v):null;
  V8.trajeRugl=(sp,v)=>RU[v.p]?monta(sp,RU[v.p],{povo:'rugl',pano:'cinza',pele:1},v):null;
  V8.trajeUkhur=(sp,v)=>UK[v.p]?monta(sp,UK[v.p],{povo:'ukhur',pano:'crua'},v):null;
  V8.trajeDer=(sp,v)=>{const a=DE[v.p];if(!a)return null;const T=monta(sp,a,{povo:'derradeira',pano:'cinza'},v);T.couro=[.030,.022,.016];/* bota velha, preta de barro: a clara parecia pé descalço */if(a.capa&&!sp.kid){sp.cloak=1;sp.cloakC=LA[a.capa];sp.cloakL=1.08;}return T;};
  V8.trajeHra=(sp,v)=>{const a=HR[v.p];if(!a)return null;const T=monta(sp,a,{povo:'hrafir',pano:'cinza',pele:1},v);sp.furCollar=a.gola?1:0;if(a.capa){sp.cloak=1;sp.cloakC=LA[a.capa];sp.cloakL=a.capa==='oleada'?.95:1.08;}return T;};
  V8.trajeSal=(sp,v)=>SM[v.p]?monta(sp,SM[v.p],{povo:'salmoura',pano:'cinza'},v):null;
}
