/* ---------- V8.28 — FLORA NO CHÃO (botânica, fases 3 e 4) ----------
   Doze espécies da bíblia da flora, cada uma com modelo próprio, lugar, estação e hora.
   A mancha tem número: colhida, fica o talo cortado e volta em dias. Colher correndo estraga.
   Uma InstancedMesh por espécie: até 12 chamadas de desenho, só as que estão perto. */
{
  const V=(x,y,z)=>new THREE.Vector3(x,y,z),hyp=Math.hypot,R=V8.rnd(7171),r_=(a,b)=>a+(b-a)*R(),hoje=()=>V8.agoraR()/* esperas no ritmo do dia antigo (05b) */;
  const est=()=>season().id,hora=()=>dayCycle.hour,noite=(a,b)=>{const h=hora();return a<b?h>=a&&h<b:h>=a||h<b;};
  let chuvaDia=-9;/* último dia com chuva de verdade: os fungos nascem depois dela */
  const depoisChuva=()=>hoje()-chuvaDia<1.6;
  /* ---- espécies: [id, nome, lugares [x,z,raio,manchas], estações, aberta(), por mancha, rebrota (dias), preço, kg, sinal, de onde é] ---- */
  const TODAS=null;
  const SP=[
    ['fechaCedo','Fecha-cedo',[[-8,66,22,5],[12,104,24,4]],['degelo','colheita','cinzas'],()=>noite(6,19)&&weather.cur.storm<.3,4,3,3,.05,'Flor amarela de cinco pétalas, rente ao chão. Fecha antes da tempestade chegar: se ela fechou de dia, guarde a lã.','beira de estrada'],
    ['melDeSino','Mel-de-sino',[[-14,24,7,3],[13,27,7,3]],['colheita','degelo'],()=>noite(6,20),3,4,5,.06,'Campânula roxa pendendo como sino. A abelha entra e sai cheia. Doce, e engana a fome.','praça e hortas'],
    ['brancaDeCova','Branca-de-cova',[[-56,30,17,4]],TODAS,()=>noite(1,5.5),3,4,14,.03,'Flor branca de pétala grossa que só abre de madrugada, entre as covas. De dia é um botão fechado e cinzento.','cemitério'],
    ['amarga','Amarga',[[-25,12,9,4]],TODAS,()=>true,4,3,6,.05,'Folha serrilhada, verde-escura, de cheiro que fecha a garganta. Baixa a febre. A plantação tem dono.','plantação'],
    ['panoVerde','Pano-verde',[[34,40,26,4]],['degelo','colheita'],()=>true,4,3,7,.05,'Folha larga e macia como pano molhado. Estanca pouco, mas o corte não apodrece debaixo dela.','margem do lago'],
    ['salsaAgua','Salsa-d\'água',[[34,40,26,3]],['degelo'],()=>true,3,4,9,.04,'Talo oco, verde por inteiro, folha recortada. Cheira a água limpa.','margem do lago'],
    ['salsaAfogado','Salsa-do-afogado',[[34,40,26,3]],['degelo'],()=>true,3,4,22,.04,'Parece a salsa-d\'água. O talo tem manchas escuras e cheira a lodo. Quem confunde, não confunde duas vezes.','margem do lago'],
    ['orelhaViuva','Orelha-de-viúva',[[68,-8,22,5]],['degelo','colheita','cinzas'],()=>depoisChuva(),4,2,8,.04,'Cogumelo pardo em leque, preso no tronco morto, com anel no pé. Nasce no dia depois da chuva.','tronco morto'],
    ['orelhaFria','Orelha-fria',[[68,-8,22,3]],['degelo','colheita','cinzas'],()=>depoisChuva(),3,2,15,.04,'Parece a orelha-de-viúva, sem o anel. A seiva escurece no corte. Fera come e deita.','tronco morto à sombra'],
    ['raizFerro','Raiz-de-ferro',[[-126,-104,30,3]],['inverno'],()=>true,2,6,34,.12,'Raiz cinzenta e dura que racha a pedra da encosta. Dá fôlego. Cobra do coração.','montanha'],
    ['resina','Resina de pinho',[[-118,62,34,5],[68,-8,20,2]],TODAS,()=>true,3,2,6,.08,'Lágrima âmbar no tronco do pinho. Cola, acende e perfuma.','bosque'],
    ['palida','Pálida do Círculo Ancestral',[[92,30,9,1]],TODAS,()=>noite(1,5),3,6,140,.02,'Flor sem cor, quase transparente, entre as pedras do círculo. Só três por estação. Dizem que quem a usa vê na névoa, e que a névoa vê de volta.','entre as pedras']];
  /* ---- mercadoria: entra na tabela de bens, no mercado e no inventário, com frescor ---- */
  const IT=V8.ITENS,MO=V8.MO;
  for(const s of SP){const[id,nome,,,,,,base,kg,sinal]=s;GOODS[id]={name:nome,base,kg};market.prices[id]=base;market.trend[id]=0;market.stock[id]=4;
    IT['g:'+id]=[[()=>player.goods[id]||0,v=>{player.goods[id]=v;}],nome,'erva',[1,1],6,id==='resina'||id==='raizFerro'?12:2,0,sinal.split('. ')[0]+'.'];}
  /* ícones 3D da mochila, nas mesmas formas do chão */
  const folhas=(c,n,l=.18,a=1.2)=>Array.from({length:n},(_,i)=>['k',[.03,l,4],c,Math.sin(i*2.4)*.04,.05,Math.cos(i*2.4)*.04,{q:[a+Math.sin(i)*.2,0,Math.cos(i*1.7)*.6]}]);
  const talo=c=>['c',[.008,.008,.22,5],c,0,.06,0,{q:[1.45,0,0]}];
  const ICO={fechaCedo:[talo(0x5a6a3a),['e',[.03],0xc8a43a,0,.07,.11,{s:[1,.4,1]}]],melDeSino:[talo(0x4a5a34),['k',[.035,.06,6],0x6a4a7a,0,.07,.1,{q:[-1.3,0,0]}],['k',[.03,.05,6],0x6a4a7a,.04,.07,.04,{q:[-1.3,0,0]}]],
    brancaDeCova:[talo(0x5a6050),['e',[.04],0xd8d4c4,0,.07,.11,{s:[1,.6,1]}]],amarga:folhas(0x3a4a2a,7),panoVerde:folhas(0x5a7040,4,.22,1.4),salsaAgua:[talo(0x6a8a4a),...folhas(0x6a8a4a,5,.12)],
    salsaAfogado:[talo(0x4a5a34),['e',[.012],0x2a2018,0,.07,.02],['e',[.012],0x2a2018,0,.07,-.05],...folhas(0x5a7a40,5,.12)],orelhaViuva:[['c',[.07,.06,.025,10],0x6a5034,0,.05,0],['c',[.015,.02,.06,6],0xb8a888,0,.02,0]],
    orelhaFria:[['c',[.07,.06,.025,10],0x5a4a3a,0,.05,0],['c',[.012,.016,.06,6],0x8a8070,0,.02,0]],raizFerro:[['c',[.025,.01,.3,6],0x6a645c,0,.04,0,{q:[1.5,0,.3]}],['c',[.012,.006,.16,5],0x6a645c,.04,.04,.05,{q:[1.3,0,1]}]],
    resina:[['e',[.05],0xa86a20,0,.05,0,{s:[1,.8,1.3],r:.2}],['e',[.03],0xc88a30,.05,.04,.03,{r:.2}]],palida:[talo(0x8a9088),['e',[.045],0xe8ece8,0,.07,.11,{s:[1,.5,1]}]]};
  for(const s of SP)MO['g:'+s[0]]=()=>ICO[s[0]];
  /* compradores: a feirante compra tudo; a cirurgiã e a benzedeira, o que cura */
  if(V8.LOJAS&&V8.LOJAS.cirurgiao){const f=V8.LOJAS.cirurgiao[2],cura=/amarga|panoVerde|salsaAgua|brancaDeCova|melDeSino|fechaCedo|raizFerro|resina/;V8.LOJAS.cirurgiao[2]=k=>f(k)||cura.test(k);}
  /* ---- modelos no chão: uma geometria por espécie, de partes simples com cor no vértice ---- */
  const cor=(g,c)=>{const n=g.attributes.position.count,a=new Float32Array(n*3),C=new THREE.Color(c);for(let i=0;i<n;i++){a[i*3]=C.r;a[i*3+1]=C.g;a[i*3+2]=C.b;}g.setAttribute('color',new THREE.BufferAttribute(a,3));return g;};
  const M4=(x,y,z,rx=0,ry=0,rz=0,s=1)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(s,s,s));
  const folha=(c,l,w,a,ry,y=0)=>{const g=new THREE.SphereGeometry(.5,5,4);g.scale(w,l,w*.12);g.translate(0,l/2,0);return[cor(g,c),M4(0,y,0,a,ry,0)];};
  const haste=(c,h,r=.006)=>[cor(new THREE.CylinderGeometry(r*.7,r,h,4).translate(0,h/2,0),c),M4(0,0,0)];
  const flor=(c,r,y,s=[1,.45,1])=>{const g=cor(new THREE.SphereGeometry(r,6,4),c);g.scale(...s);return[g,M4(0,y,0)];};
  const roseta=(c,n,l,w,a)=>Array.from({length:n},(_,i)=>folha(c,l,w,a,i/n*Math.PI*2+i*.3));
  const GEO={
    fechaCedo:()=>[...roseta(0x4e5e34,5,.12,.05,1.15),haste(0x5a6a3a,.2),flor(0xc8a43a,.035,.2)],
    melDeSino:()=>[...roseta(0x4a5a34,4,.14,.05,.9),haste(0x4a5a34,.42,.007),...[0,1,2].map(i=>{const g=cor(new THREE.ConeGeometry(.03,.06,6,1,true),0x6a4a7a);return[g,M4(Math.sin(i*2.1)*.05,.34-i*.05,Math.cos(i*2.1)*.05,Math.PI)];})],
    brancaDeCova:()=>[...roseta(0x4c5446,5,.1,.045,1.25),haste(0x5a6050,.18),flor(0xd8d4c4,.045,.18,[1,.55,1])],
    amarga:()=>[...roseta(0x34442a,9,.3,.07,.55),...roseta(0x3e5030,6,.22,.06,.35)],
    panoVerde:()=>roseta(0x55703e,5,.28,.16,1.0),
    salsaAgua:()=>[...[0,1,2,3].map(i=>[cor(new THREE.CylinderGeometry(.006,.008,.36,4).translate(0,.18,0),0x6a8a4a),M4(Math.sin(i*1.6)*.04,0,Math.cos(i*1.6)*.04,Math.sin(i)*.25,0,Math.cos(i)*.25)]),...roseta(0x6a8a4a,6,.1,.06,1.1).map(([g,m])=>[g,m.premultiply(M4(0,.3,0))])],
    salsaAfogado:()=>[...[0,1,2,3].map(i=>[cor(new THREE.CylinderGeometry(.006,.008,.36,4).translate(0,.18,0),i%2?0x3a3226:0x4a5a34),M4(Math.sin(i*1.6)*.04,0,Math.cos(i*1.6)*.04,Math.sin(i)*.25,0,Math.cos(i)*.25)]),...roseta(0x5a7a40,6,.1,.06,1.1).map(([g,m])=>[g,m.premultiply(M4(0,.3,0))])],
    orelhaViuva:()=>[[cor(new THREE.CylinderGeometry(.006,.006,.03,6),0x2e2418),M4(0,.0,0)],...[0,1,2].map(i=>[cor(new THREE.CylinderGeometry(.07-i*.012,.05-i*.01,.018,9,1).translate(.05,0,0),0x6a5034),M4(0,.06+i*.06,0,0,i*1.9,.15)]),[cor(new THREE.TorusGeometry(.012,.004,4,8),0xb8a888),M4(.02,.08,0,Math.PI/2)]],
    orelhaFria:()=>[0,1,2].map(i=>[cor(new THREE.CylinderGeometry(.07-i*.012,.05-i*.01,.018,9,1).translate(.05,0,0),0x544636),M4(0,.06+i*.06,0,0,i*1.9,.15)]),
    raizFerro:()=>[...[0,1,2,3].map(i=>[cor(new THREE.CylinderGeometry(.008,.03,.4,5).translate(0,-.2,0),0x6a645c),M4(Math.sin(i*1.7)*.08,.06,Math.cos(i*1.7)*.08,Math.PI/2-.35,i*1.7,0)]),...roseta(0x445040,4,.1,.04,.6)],
    resina:()=>[0,1,2].map(i=>[cor(new THREE.SphereGeometry(.035-i*.008,6,4).scale(1,1.6,.7),0xa86a20),M4(i*.03-.03,.9+i*.22,.17,0,0,0)]),
    palida:()=>[...roseta(0x7a8278,4,.09,.04,1.2),haste(0x8a9088,.24,.005),flor(0xe8ece8,.05,.24,[1,.5,1]),flor(0xf4f6f4,.025,.27,[1,.6,1])]};
  const matF=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,side:THREE.DoubleSide}),matP=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.5,emissive:0x9aa4a8,emissiveIntensity:.55,side:THREE.DoubleSide});
  const tmpl=id=>{const L=GEO[id]().map(([g,m])=>[g,m,1]),o=V8.junta(L,matF,'flora',false);scene.remove(o);return o.geometry;};
  /* ---- manchas: pontos secos e livres, com a regra de cada lugar ---- */
  const livre=(x,z)=>{const p=V(x,0,z);collide(p,.4,'vila');return hyp(p.x-x,p.z-z)<.05&&!terrainAt('vila',x,z).water;};
  const margem=(x,z)=>{for(let a=0;a<6.28;a+=.8)if(terrainAt('vila',x+Math.cos(a)*3.5,z+Math.sin(a)*3.5).water)return true;return false;};
  const MANCHAS=[],ESP=[],q=new THREE.Object3D();
  for(const s of SP){const[id,nome,LUG,es,ab,por]=s;const pts=[];
    for(const[cx,cz,r,n]of LUG){let k=0;for(let t=0;t<400&&k<n;t++){const a=R()*6.283,d=Math.sqrt(R())*r,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;
      if(!livre(x,z))continue;if(/margem/.test(s[10])&&!margem(x,z))continue;if(id==='resina'&&R()<.2)continue;if(MANCHAS.some(m=>hyp(m.x-x,m.z-z)<3.5))continue;pts.push([x,z]);k++;}}
    const N=pts.length*por,im=new THREE.InstancedMesh(tmpl(id),id==='palida'?matP:matF,Math.max(1,N));im.count=N;im.castShadow=false;im.receiveShadow=true;im.userData.keep=true;im.frustumCulled=false;scene.add(im);
    const e={s,id,nome,es,ab,por,im,ms:[]};ESP.push(e);
    for(const[x,z]of pts){const m={e,x,z,k:por,dia:-99,ix:[],cut:[],pos:[]};
      for(let i=0;i<por;i++){const a=R()*6.28,d=i?r_(.25,.9):0,px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d;m.pos.push([px,groundH(px,pz),pz,R()*6.28,r_(.8,1.25)]);m.ix.push(MANCHAS.length*0+e.ms.length*por+i);}
      e.ms.push(m);MANCHAS.push(m);}}
  /* as mesmas ervas nos alagados (16zo), no fim da lista: o save guarda cada mancha pelo número */
  if(V8.alagado)for(const P of V8.alagado.LUG)for(const[id,LS]of P.ervas||[]){const s=SP.find(s=>s[0]===id),o=ESP.find(e=>e.id===id);if(!s||!o)continue;const por=s[5],im=new THREE.InstancedMesh(o.im.geometry,o.im.material,LS.length*por);im.receiveShadow=true;im.userData.keep=true;im.frustumCulled=false;scene.add(im);const e={s,id,nome:s[1],es:s[3],ab:s[4],por,im,ms:[]};ESP.push(e);
    for(const[x0,z0]of LS){let x=x0,z=z0;/* o ponto seco mais perto */for(let k=0;k<400;k++){const a=k*2.4,d=k*.045,u=x0+Math.cos(a)*d,v=z0+Math.sin(a)*d,h=V8.alagado.alto(u,v);if(h>.04&&h<.35){x=u;z=v;break;}}const m={e,x,z,k:por,dia:-99,ix:[],cut:[],pos:[]};for(let i=0;i<por;i++){const a=i*2.4+x,d=i?.35+.2*i:0,px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d;m.pos.push([px,groundH(px,pz),pz,a,1+.1*(i%3)]);m.ix.push(e.ms.length*por+i);}e.ms.push(m);MANCHAS.push(m);}}
  const pinta=e=>{const tem=!e.es||e.es.includes(est());for(const m of e.ms)m.pos.forEach((p,i)=>{const cort=i>=m.k,s=tem?(cort?.18:p[4]):0;q.position.set(p[0],p[1],p[2]);q.rotation.set(0,p[3],0);q.scale.set(s,cort?s*.6:s,s);if(e.id==='resina'){q.scale.setScalar(tem&&!cort?1:0);}q.updateMatrix();e.im.setMatrixAt(m.ix[i],q.matrix);});e.im.instanceMatrix.needsUpdate=true;};
  /* a resina mora no tronco: cada mancha ganha um pinho velho de casca escura */
  {const e=ESP.find(e=>e.id==='resina'),L=[];for(const m of e.ms){const h=r_(4.5,6.5);L.push([cor(new THREE.CylinderGeometry(.14,.22,h,7).translate(0,h/2,0),0x3a2c20),M4(m.x,groundH(m.x,m.z)-.1,m.z,0,R()*6,0),1]);m.pos.forEach(p=>{p[0]=m.x;p[2]=m.z;p[3]=R()*6.28;});}
    if(L.length){const o=V8.junta(L,matF,'floraTronco',true);o.userData.flora=1;}}
  /* o tronco morto dos fungos: um tronco caído por mancha */
  {const L=[];for(const m of MANCHAS.filter(m=>/^orelha/.test(m.e.id))){const a=R()*6.28,l=r_(1.6,2.4);L.push([cor(new THREE.CylinderGeometry(.16,.2,l,7),0x3e3228).rotateZ(Math.PI/2),M4(m.x,groundH(m.x,m.z)+.14,m.z,0,a,0),1]);m.pos.forEach((p,i)=>{const t=(i/(m.pos.length-1||1)-.5)*l*.8;p[0]=m.x+Math.cos(a)*t;p[2]=m.z-Math.sin(a)*t;p[1]=groundH(m.x,m.z)+.12;});}
    if(L.length)V8.junta(L,matF,'floraTronco',true);}
  for(const e of ESP)pinta(e);
  /* ---- colher: gesto, cuidado, e o que a mão leva ---- */
  let cd=0;const colhe=m=>{const e=m.e,s=e.s;if(performance.now()<cd)return flashPrompt('Devagar. A mão ainda está suja da última.');
    const corre=V8.ritmo()>4.2;cd=performance.now()+1700;player.fatigue=Math.min(100,player.fatigue+2.5);
    if(corre){m.k--;m.dia=hoje();pinta(e);return flashPrompt('Você arrancou correndo. Ficou só lama e talo quebrado.');}
    m.k--;m.dia=hoje();const n=player.classe==='druida'&&R()<.4?2:1;V8.dar('g:'+e.id,n,hoje());pinta(e);gainXp(e.id==='palida'?40:4);
    V8.som&&V8.som('passo',m.x,m.z,{v:.25,rate:1.6,ref:3});
    const vis=V8.floraVista[e.id]=(V8.floraVista[e.id]||0)+1;
    const nm=V8.floraNome?V8.floraNome(e.id):e.nome,fo=V8.floraForma?V8.floraForma(e.id):s[9];flashPrompt(`+${n} ${nm.toLowerCase()}${vis===1?'. '+fo.split('. ')[0]+'.':''}${V8.floraColheu?V8.floraColheu(e.id,vis):''}`);
    if(e.id==='amarga'&&noite(7,18)&&R()<.35){flashPrompt('A plantação tem dono. Alguém viu a sua mão.');if(V8.karma)V8.karma(-1,'colheu na plantação alheia');}};
  V8.floraVista={};
  for(const m of MANCHAS){const e=m.e,s=e.s,tem=()=>(!e.es||e.es.includes(est()))&&player.zone==='vila';
    /* o nome que aparece é o que você sabe dela (herbário): forma, depois nome, depois o perigo */
    const nm=()=>V8.floraNome?V8.floraNome(e.id):e.nome,fo=()=>V8.floraForma?V8.floraForma(e.id):s[9];
    const a=addInteract('vila',m.x,m.z,1.5,'',()=>colhe(m),{cond:()=>tem()&&m.k>0&&e.ab()});Object.defineProperty(a,'label',{get:()=>'Colher '+nm().toLowerCase(),configurable:true});
    const b=addInteract('vila',m.x,m.z,1.5,'',()=>{if(V8.floraOlhou)V8.floraOlhou(e.id);showDialogue(nm(),fo()+(m.k>0?' Agora não é hora de colher.':' Colhida há pouco: só o talo cortado.'));},{cond:()=>tem()&&(m.k<=0||!e.ab())});Object.defineProperty(b,'label',{get:()=>'Olhar '+nm().toLowerCase(),configurable:true});}
  /* ---- rebrota e estação, uma vez por hora de jogo; chuva marcada ---- */
  let ultEst=null,ultH=-1;const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);if(weather.cur.rainAmt>.3)chuvaDia=hoje();const h=Math.floor(hoje()*24);if(h===ultH)return;ultH=h;const s=est(),mudou=s!==ultEst;ultEst=s;
    for(const e of ESP){let ch=mudou;for(const m of e.ms){const dias=e.s[6];if(m.k<e.por&&hoje()-m.dia>=dias){m.k=e.por;ch=true;}if(mudou&&e.id==='palida'){m.k=e.por;ch=true;}}if(ch)pinta(e);}
    /* só desenha as espécies que têm mancha a menos de 90 m */
    const p=player.pos,on=player.zone==='vila';for(const e of ESP)e.im.visible=on&&e.ms.some(m=>hyp(m.x-p.x,m.z-p.z)<90);};
  /* ---- save: quantas sobraram em cada mancha e quando foi colhida ---- */
  const _se=V8.saveExtra;V8.saveExtra=()=>({...(_se?_se():{}),flora:{m:MANCHAS.map(m=>[m.k,+m.dia.toFixed(2)]),v:V8.floraVista,c:chuvaDia}});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{if(_ax)_ax(v);const f=v.flora;if(!f)return;(f.m||[]).forEach((a,i)=>{const m=MANCHAS[i];if(m&&a){m.k=Math.max(0,Math.min(m.e.por,a[0]|0));m.dia=+a[1]||-99;}});V8.floraVista=f.v||{};chuvaDia=f.c??-9;for(const e of ESP)pinta(e);};
  V8.flora={SP,ESP,MANCHAS,pinta};
}
