/* ---------- V8.25 — SALMOURA: ROTINA, BANCAS E TRAVESSIA ----------
   O povo anda só por cima das tábuas. De longe a cidade dorme inteira e não custa nada;
   quando você chega, cada um já está onde devia estar àquela hora. */
{
  const G=V8.GENTE,E=V8.corpoDe,S=V8.salmoura,OX=S.OX,hyp=Math.hypot,R=Math.random,LO=V8.LOJAS;
  /* ================= PORTAS ================= */
  const porta=S.casas.slice(0,16).map(c=>{const p={x:c.porta[0],z:c.porta[1],c:{gente:[],sal:1}};V8.rotina.portas.push(p);return p;});
  S.portas=porta;const F=S.farol,pF=(()=>{const q=S.salas.find(q=>q.id==='farol'),k=q.d/2+1.9;return{x:OX+q.u+Math.sin(q.ry)*k,z:S.OZ+q.v+Math.cos(q.ry)*k,c:{gente:[],sal:1,farol:1}};})();V8.rotina.portas.push(pF);
  /* ================= HORÁRIO: [hora, x, z, modo, para onde olha] ================= */
  /* lugar pedido em (u, v): o ponto livre mais próximo; olha para (a, b) */
  const pisa=S.pisa=(u,v)=>{for(let r=0;r<4;r+=.4)for(let k=0;k<(r?12:1);k++){const a=u+Math.cos(k*.524)*r,b=v+Math.sin(k*.524)*r,h=S.K.piso(a,b);if(h!==null&&!S.K.barra(a,b,h,.5))return[a,b];}return[u,v];};
  const D=(h,i)=>[h,porta[i].x,porta[i].z,'recolhido'],P=(h,u,v,a,b,m='posto')=>{const[x,z]=pisa(u,v);return[h,OX+x,S.OZ+z,m,Math.atan2(a-x,b-z)];},fogo=(h,a)=>{const[x,z]=pisa(S.fogo.u+Math.sin(a)*2.2,S.fogo.v+Math.cos(a)*2.2);return[h,OX+x,S.OZ+z,'fogueira'];},FA=[pF.x-OX-.8,pF.z-S.OZ-.8];
  const Z={
   belmiro:[P(6.5,-19,75,-12,74),P(10,-33,68,-37.8,70.8),P(14,-18.6,69,-12,70),fogo(17.5,.9),D(20,11)],
   leocadia:[D(0,12),D(12,12)],
   onofre:[P(8,...FA,-40,110),P(12,-41,120,-41,90),P(16,...FA,-40,110),[18,pF.x,pF.z,'recolhido']],
   rosalva:[P(7,3,62,4.9,59.2,'trabalho'),P(11,-31.5,72.4,-29.8,73.8),P(14,3,62,4.9,59.2,'trabalho'),fogo(18,-.9),D(20,0)],
   zeferino:[P(5.2,-18.4,72.5,-10,74),P(12,-33,60,-34,54),P(14.5,-38,122.4,-30,118),D(19.5,0)],
   severo:[P(7,-26.4,68.4,-24.2,68.2),D(13,1),P(14.5,-26.4,68.4,-24.2,68.2),D(19.2,1)],
   benedita:[P(7.5,-36.4,68.9,-37.8,70.8),P(13,-40,73,-42.4,70),P(15,-36.4,68.9,-37.8,70.8),D(19,3)],
   celestino:[P(6.8,-27.6,60.5,-29,56,'trabalho'),P(11.5,-32,66.4,-29.7,65.4),P(16,58,74,65,76,'trabalho'),fogo(18.3,2.2),D(20.3,7)],
   ifigenia:[P(8,-32,65,-29.7,65.4),P(13,1.5,72,2.2,81),P(15,-32,65,-29.7,65.4),D(18.8,10)],
   otavio:[P(6,-19,74,-10,74),P(12,-19.4,70,-10,70),fogo(18.8,-2.2),P(20.2,-19,76,-10,76)],
   perpetua:[P(7,-38,57,-37.2,55.6),P(12,-64,70,-76,75),P(15,-38,57,-37.2,55.6),D(18.6,6)],
   domitila:[P(6,-41,67.4,S.fogo.u,S.fogo.v),D(21.5,13)],
   lino:[P(7,-19,78,-10,78),P(11,-34,64,-30,70),P(13.5,-2,85,2,81),fogo(16,1.7),D(17.6,9)],
   marisa:[P(7.5,-35,63.6,-30,60),P(12,3,72,2,81),P(14,-35,63.6,-30,60),fogo(15.8,-1.5),D(17.4,9)]};
  for(const id in Z)G[id].z=Z[id];
  /* criança de Salmoura: segue o horário dela, sobre as tábuas; tempestade ou névoa fechada, em casa */
  const _vk=villagerSchedule;villagerSchedule=function(v){const p=v.p&&G[v.p];if(!(p&&p.sal&&p.k1&&p.z))return _vk(v);const h=dayCycle.hour,L=p.z;let z=L[L.length-1];for(const q of L)if(h>=q[0])z=q;
    if(weather.cur.storm>.5||weather.kind==='nevoa'&&weather.cur.fog>.0105||h<6.5)z=L[L.length-1];return{x:z[1],z:z[2],mode:z[3]};};
  const olha=v=>{const h=dayCycle.hour,L=G[v.p]&&G[v.p].z;if(!L)return;let q=L[L.length-1];for(const e of L)if(h>=e[0])q=e;return q[4];};
  /* ================= CAMINHO SOBRE AS TÁBUAS ================= */
  const C=.5,X0=OX-104,Z0=2196,NX=408,NZ=288;let livre=null;
  const id_=(x,z)=>{const a=Math.round((x-X0)/C),b=Math.round((z-Z0)/C);return a<0||b<0||a>=NX||b>=NZ?-1:b*NX+a;},cx=i=>X0+(i%NX)*C,cz=i=>Z0+(i/NX|0)*C;
  const mapa=S.mapa=()=>{if(livre)return;livre=new Uint8Array(NX*NZ);const p=new THREE.Vector3();for(let i=0;i<livre.length;i++){const x=cx(i),z=cz(i);if(S.piso(x,z)===null||S.piso(x+.2,z)===null||S.piso(x-.2,z)===null||S.piso(x,z+.2)===null||S.piso(x,z-.2)===null)continue;const u=x-OX,v=z-S.OZ,h=S.K.piso(u,v);livre[i]=S.K.barra(u,v,h,.28)?0:1;}};
  const perto=(x,z)=>{const i=id_(x,z);if(i<0)return-1;if(livre[i])return i;let b=-1,bd=1e9;for(let a=-7;a<=7;a++)for(let c=-7;c<=7;c++){const j=i+a+c*NX;if(j>=0&&j<livre.length&&livre[j]&&a*a+c*c<bd){bd=a*a+c*c;b=j;}}return b;};
  const reto=(a,b)=>{const x0=cx(a),z0=cz(a),x1=cx(b),z1=cz(b),n=Math.ceil(hyp(x1-x0,z1-z0)/.3);for(let i=1;i<n;i++){const j=id_(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n);if(j<0||!livre[j])return false;}return true;};
  V8.rotaSal=(x0,z0,x1,z1)=>{if(!livre)mapa();const s=perto(x0,z0),f=perto(x1,z1);if(s<0||f<0)return null;const de=new Int32Array(livre.length).fill(-2),Q=[f];de[f]=-1;for(let k=0;k<Q.length&&de[s]===-2;k++){const i=Q[k],a=i%NX;for(const d of[1,-1,NX,-NX,NX+1,NX-1,-NX+1,-NX-1]){const j=i+d;if(j<0||j>=livre.length||!livre[j]||de[j]!==-2||Math.abs(j%NX-a)>1)continue;if(Math.abs(d)>1&&Math.abs(d)!==NX){const ax=j%NX-a;if(!livre[i+ax]||!livre[j-ax])continue;}de[j]=i;Q.push(j);}}
    if(de[s]===-2)return null;const P=[];for(let i=s;i>=0;i=de[i])P.push(i);const O=[];let k=0;while(k<P.length-1){let m=Math.min(P.length-1,k+42);while(m>k+1&&!reto(P[k],P[m]))m--;O.push([cx(P[m]),cz(P[m])]);k=m;}if(!O.length)O.push([cx(f),cz(f)]);return O;};
  /* ================= DORMIR DE LONGE, ACORDAR NO LUGAR ================= */
  V8.geloSal=(v,dist)=>{if(dist>150){if(!v.gelo){if(v.dentro)V8.rotina.sai(v);v.gelo=true;v.dentro=true;v.rt=null;}v.parado=true;return true;}
    if(v.gelo){v.gelo=false;v.dentro=false;const s=villagerSchedule(v);v.pos.set(s.x,0,s.z);v.pos.sal=null;collide(v.pos,.36,'vila');v.sc=null;v.rt=null;if(v.mv){v.mv.t=0;v.mv.esp=0;}}
    const m=v.mv;if(m&&v.sc&&(v.schedMode==='posto'||v.schedMode==='trabalho')){const a=olha(v);if(a!==undefined){m.base=a;m.bx=v.sc.x;}}return false;};
  const GS=Object.keys(E).filter(id=>E[id].sal).map(id=>E[id]);S.gente=GS;
  const _uv=updateVillagers;updateVillagers=function(dt){_uv(dt);for(const v of GS)if(v.emCasa){const e=v.emCasa;v.g.visible=true;v.g.position.set(e[0],e[1],e[2]);v.g.rotation.y=e[3];}else if(!v.dentro&&!v.dead)v.g.position.y+=pisoH(v.pos.x,v.pos.z)-groundH(v.pos.x,v.pos.z);};
  /* ================= PORTA FECHADA ================= */
  const VZ=['Aqui se abre com sol.','Se é da água, volta para ela.','Diz o seu nome. Não, espera. Não diz.','A tranca é de ferro. O resto é madeira. Por favor.'];let bT=0;
  for(const p of[...porta,pF])addInteract('vila',p.x,p.z,1.6,p===pF?'Bater à porta do farol':'Bater na porta',()=>{if(performance.now()-bT<1500)return;bT=performance.now();V8.som('impact',p.x,p.z,{v:.35,rate:.8,ref:4,legenda:'três batidas na madeira'});setTimeout(()=>{const v=p.c.gente.find(v=>!v.dead);if(!v)return flashPrompt('Ninguém responde.');showDialogue(v.name,p===pF?'Nove acesos, e nada de visita. Volta de dia.':R()<.6?G[v.p].u:VZ[R()*VZ.length|0]);},800);},{cond:()=>V8.trancada()||p.c.gente.length>0&&!(p!==pF&&S.casas[porta.indexOf(p)].aberta)});
  /* ================= QUEM VENDE ================= */
  const B=k=>k.split(':')[1];
  const sobra=[[/peixe$/,.5,'aqui peixe é chão'],[/sal$/,.5,'sal a gente raspa'],[/peixeRaro/,.8,'aqui ninguém estranha'],[/lenha/,2.3,'madeira, aqui, vem de longe'],[/minerio/,1.6,'falta ferro em Salmoura'],[/food|racao|fruto|cogumelo/,1.5,'grão não nasce na água'],[/ervaMercado|herb|remedio/,1.35,'erva não cresce em tábua']];
  Object.assign(LO,{
   severo:['Severo Fumaça','Prova. Se gostar, custa.',k=>/peixe$|lenha|carne$|gordura/.test(k),[['g:peixe',14],['k:carneDef',6],['k:carneSal',3],['g:gordura',3]],240,[7,19],sobra],
   benedita:['Benedita Sal-Grosso','Passa por cima do risco.',k=>/ervaMercado|cogumelo|fruto|food|osso|sinoPartido/.test(k),[['g:sal',16],['k:carneSal',4],['g:osso',2]],170,[7.5,18.5],sobra],
   ifigenia:['Ifigênia das Velas','O que está secando não está à venda.',k=>/gordura|herb|erva|pena/.test(k),[['p:sininho',1],['c:bandage',3],['p:cachecol',1],['p:gorro',1],['p:luvasLa',1]],130,[8,18.5],sobra],
   leocadia:['Leocádia Conta-Certa','Compro o que pesa pouco e conta muito.',k=>/gema|peixeRaro|residuo|sinoPartido|presa|pena|minerio/.test(k)||/^[wap]:/.test(k),[['p:sacola',1],['p:alforje',1],['k:racao',3],['m:bolts',10],['w:adaga',1]],620,[8,18],sobra]});
  /* o diário guarda o preço visto, com a data: ele envelhece */
  const VI=V8.precosVistos={},NOMES={peixe:'Peixe',sal:'Sal',lenha:'Lenha',minerio:'Minério',ervaMercado:'Erva'};
  const _al=V8.abreLoja;V8.abreLoja=id=>{_al(id);if(!marketOpen||!LO[id])return;const q=V8.GENTE[id]&&V8.GENTE[id].sal?'Salmoura':'Aldermere',o=VI[q]={d:gameDay,p:{...(VI[q]||{}).p}};for(const k in NOMES){const key='g:'+k,vende=LO[id][3]&&LO[id][3].some(e=>(Array.isArray(e)?e[0]:e)===key),quer=LO[id][2](key);if(vende)o.p[k]=[V8.precoL(id,key,false).p,0,gameDay];else if(quer)o.p[k]=[V8.precoL(id,key,true).p,1,gameDay];}};
  const _pg=V8.paginaGente;V8.paginaGente=()=>{const L=Object.keys(VI).filter(q=>Object.keys(VI[q].p).length);return _pg()+(L.length?'<section class="v8gente"><h3>Preços que vi</h3>'+L.map(q=>'<article><b>'+q+'</b><p class="m">'+Object.keys(VI[q].p).map(k=>{const[p,c,d]=VI[q].p[k],a=gameDay-d;return NOMES[k]+', '+(c?'pagam ':'custa ')+p+(a?' (há '+a+(a>1?' dias)':' dia)'):'');}).join('. ')+'.</p></article>').join('')+'</section>':'');};
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),precosVistos:JSON.parse(JSON.stringify(VI))});
  const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);for(const q in VI)delete VI[q];for(const q of['Salmoura','Aldermere']){const s=d.precosVistos&&d.precosVistos[q];if(!s||typeof s.p!=='object')continue;const o=VI[q]={d:+s.d||0,p:{}};for(const k in NOMES){const e=s.p[k];if(Array.isArray(e)&&e.every(n=>Number.isFinite(+n)))o.p[k]=[+e[0],e[1]?1:0,+e[2]];}}for(const v of GS){v.gelo=false;v.dentro=false;v.rt=null;v.sc=null;}};
  /* ================= A TRAVESSIA ================= */
  const LG={x:-60,z:125.6},CS={x:OX-19,z:2273},FRETE=30,HORAS=5;
  const pode=()=>E.otavio.dead?'Ninguém rema este barco.':weather.cur.storm>.4?'Tempestade não. Nem por prata.':weather.kind==='nevoa'&&weather.cur.fog>.0105?'Com névoa a água fica comprida. Espera abrir.':player.coins<FRETE?'São '+FRETE+' cobres. Conta outra vez, eu espero.':V8.carga?'Isso aí não entra no meu barco.':null;
  const rema=V8.atravessa=paraVila=>{const n=pode();if(n){showDialogue(E.otavio.name,n);return false;}player.coins-=FRETE;V8.lembra('otavio','atravessou comigo',.4);V8.som&&V8.som('splash',player.pos.x,player.pos.z,{v:.4,rate:.7,ref:6,legenda:'remo na água'});
    const d=paraVila?LG:CS;teleport('vila',d.x,d.z,paraVila?Math.PI:0);setTimeout(()=>{const h=dayCycle.hour+HORAS;if(h>=24)lastHourSeen=23.9;setDayHour(h%24);player.fatigue=Math.max(0,player.fatigue-10);player.hunger=Math.max(0,player.hunger-8);player.thirst=Math.max(0,player.thirst-8);player.cold=Math.min(100,player.cold+12);showDialogue(E.otavio.name,paraVila?'Chegou. Desce devagar. Deste píer você já levantou uma vez.':'Salmoura. Olha onde pisa, e não conta as tábuas do mastro em voz alta.');saveGame();},900);return true;};
  V8.servicoExtra={barco:{t:()=>'Atravessar até a lagoa da vila, '+FRETE+' cobres',f:()=>{const n=pode();if(n)return n;setTimeout(()=>rema(true),0);return null;}},linha:{t:()=>'Pescar com ele, uma hora',f:m=>{if(m.sd===gameDay)return'Hoje o lago já deu. Não se pede duas vezes.';m.sd=gameDay;const h=dayCycle.hour+1;if(h>=24)lastHourSeen=23.9;setDayHour(h%24);player.goods.peixe+=2;player.fatigue=Math.min(100,player.fatigue+4);V8.lembra('zeferino','pescou calado ao meu lado',.6);return'(Uma hora sem uma palavra.) Dois. Leva. O terceiro tinha cera na boca.';}}};
  addInteract('vila',LG.x,LG.z,2.4,'Assobiar para o barqueiro',()=>openChoice('O canal velho','Um assobio volta da névoa, baixo. Depois um remo, sem pressa.',[['Atravessar até Salmoura, '+FRETE+' cobres',()=>{setTimeout(()=>rema(false),0);}],['Deixar para outro dia',null]]),{cond:()=>!!(V8.memDe('otavio').c)&&!E.otavio.dead});
}
