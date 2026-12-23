/* ---------- V8.26 — A CAPELA DOS AFOGADOS, POR DENTRO ----------
   O arco cedeu e a tábua que afunda leva até ele. Dentro, uma passarela de tábua
   sobre a água, os bancos boiando, o altar com sete velas pequenas, os nomes
   riscados nas paredes e a tábua que ainda não tem nome. */
{
  const S=V8.salmoura,{x:CX,z:CZ,ry}=S.capela,cs=Math.cos(ry),sn=Math.sin(ry),hyp=Math.hypot,{ss,clamp}=V8,{peca,eixo,M4,madF}=V8.oficina,V=(x,y,z)=>new THREE.Vector3(x,y,z),R=V8.rnd(7071),r_=(a,b)=>a+(b-a)*R(),AG=V8.sul.LAGO.y,YC=-5.58,W=6.4,D=10;
  const L=(u,v)=>[CX+u*cs+v*sn,CZ-u*sn+v*cs],LU=(x,z)=>{const dx=x-CX,dz=z-CZ;return[dx*cs-dz*sn,dx*sn+dz*cs];};
  const lista=new Map(),em=m=>{let l=lista.get(m);if(!l)lista.set(m,l=[]);return l;};
  const pau=(a,b,w,h,t=1,o={})=>em(madF).push([peca(a.distanceTo(b),w,h,{n:1,q:1,e:.015,...o}),eixo(a,b,o.lado||(Math.abs(b.y-a.y)>a.distanceTo(b)*.7?V(1,0,0):V(0,1,0))),t*r_(.62,.9)]);
  /* passarela, bancos e altar vêm na obra (88c); aqui ficam a tábua, os nomes, as pegadas e as escolhas */
  {const[x,z]=L(.42,-1.72);pau(V(x,YC,z),V(x+sn*.05,YC+1.2,z+cs*.05),.26,.035,1.2,{lado:V(sn,0,cs)});}
  /* ---- nomes riscados ---- */
  const NOMES=['Teodoro Três-Cascos','Graciana Pavio','Lúcia, nove anos','Amâncio da Rede','Joaquina Sal','Firmo','Rita Linha-Curta','os dois do Bento-Velho','Clemente','Antônia Fumaça','Nuno do Remo','Zélia','Bartolomeu, que sabia nadar','Isaura','Matias Torto','Celeste','Josué','a menina do farol','Gervásio','Ludovina','Dorotéia','Abílio','Sebastião Remo-Curto','Brígida','Lino','Olímpia','Vicente','Custódia','Aurélio'];
  const quadro=(sem,lista)=>{const c=document.createElement('canvas');c.width=1024;c.height=256;const g=c.getContext('2d'),r=V8.rnd(sem);g.lineCap='round';
    for(let k=0;k<70;k++){g.strokeStyle='rgba(210,205,190,'+(.08+r()*.12)+')';g.lineWidth=1+r()*2;g.beginPath();const x=r()*1024,y=r()*256;g.moveTo(x,y);g.lineTo(x+(r()-.5)*90,y+(r()-.5)*30);g.stroke();}
    let x=20,y=46;for(const n of lista){g.save();g.font='italic '+Math.round(26+r()*10)+'px Georgia, serif';const w=g.measureText(n).width;if(x+w>1000){x=20+r()*30;y+=50;}if(y>240)break;g.translate(x,y);g.rotate((r()-.5)*.08);g.fillStyle='rgba(222,214,196,'+(.42+r()*.3)+')';g.fillText(n,0,0);g.strokeStyle='rgba(30,26,22,.5)';g.lineWidth=1;g.strokeText(n,1,1);g.restore();x+=w+30+r()*40;}
    if(sem===2){g.strokeStyle='rgba(225,218,200,.7)';g.lineWidth=3;g.strokeRect(780,180,190,52);}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;};
  const parede=[];for(const s of[-1,1]){const m=new THREE.MeshStandardMaterial({map:quadro(s<0?1:2,s<0?NOMES.slice(0,15):NOMES.slice(15)),transparent:true,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-2});const o=new THREE.Mesh(new THREE.PlaneGeometry(6.4,.95),m),[x,z]=L(s*(W/2-1.06),-.2);o.position.set(x,YC+.95,z);o.rotation.y=ry-s*Math.PI/2;o.renderOrder=3;o.userData.keep=true;parede.push(o);}
  /* ---- pegadas pequenas, molhadas, só à noite ---- */
  const pe=new THREE.InstancedMesh(new THREE.CircleGeometry(.5,10).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x050608,transparent:true,opacity:.55,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}),7);
  for(let i=0;i<7;i++){const[x,z]=L((i%2?.12:-.12)+.05*Math.sin(i),2.4-i*.62),m=M4(x,YC+.012,z,0,ry,0,.09,1,.17);pe.setMatrixAt(i,m);}pe.userData.keep=true;pe.renderOrder=4;
  /* ---- entrega ---- */
  const G=[...parede,pe];for(const[m,l]of lista)G.push(V8.junta(l,m,'capela',false));for(const o of G)if(!o.parent)scene.add(o);S.grupoCapela=G;
  const dentro=V8.naCapela=(x,z,m=0)=>{const[u,v]=LU(x,z);return Math.abs(u)<W/2-.3+m&&v>-D/2+.3-m&&v<D/2-.1+m;};
  let vis=null;const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);const p=player.pos,d=player.zone==='vila'?hyp(p.x-CX,p.z-CZ):1e9,v=d<140;if(v!==vis){vis=v;for(const o of G)o.visible=v;}if(!v)return;const h=dayCycle.hour;pe.visible=h>=20||h<5;};
  /* a câmera fica dentro das paredes quando você está dentro, e fora delas quando está fora */
  const _cb=V8.casasBatem;V8.casasBatem=(x,y,z)=>{if(_cb&&_cb(x,y,z))return true;const pi=dentro(player.pos.x,player.pos.z,.6),[u,v]=LU(x,z);if(pi)return y>-3.55||Math.abs(u)>W/2-.32||v<-D/2+.32||v>D/2+.25&&Math.abs(u)>1.0;return Math.abs(u)<W/2+.32&&Math.abs(v)<D/2+.32&&y<-1.2;};
  /* ---- o que se lê e o que se escolhe ---- */
  const C=V8.capela={c:0};
  const lerN=s=>showDialogue('Nomes riscados',s<0?'Teodoro Três-Cascos. Graciana Pavio. Lúcia, nove anos. Os riscos são de faca, de prego, de unha. Ao lado de cada nome alguém escreveu a mesma palavra pequena: acidente.':'Mais nomes, mais antigos, alguns por cima de outros. No fim da parede, um quadro riscado em volta de nada. A pedra ali está molhada, e só ali.');
  for(const s of[-1,1]){const[x,z]=L(s*1.5,.9);addInteract('vila',x,z,1.6,'Ler os nomes riscados',()=>lerN(s));}
  {const[x,z]=L(-.5,-2.3);addInteract('vila',x,z,1.1,'Olhar o altar',()=>showDialogue('O altar',(dayCycle.hour>=20||dayCycle.hour<5?'Há pegadas pequenas no tabuado, molhadas, que vêm da água até o altar e não voltam. ':'')+'Sete velas pequenas, de sebo de peixe. A cera ainda está mole. Ninguém em Salmoura admite que vem aqui.'));}
  const FIM={1:'A tábua tem o seu nome agora, em letra tremida. A água em volta do altar parou de mexer.',2:'Está escrito “ninguém”. Alguém, embaixo, riscou com a unha um ponto de interrogação.',3:'A tábua está em dois pedaços, boiando. Um deles voltou para perto do altar, sozinho.'};
  {const[x,z]=L(.6,-1.75);addInteract('vila',x,z,1.0,'A tábua sem nome',V8.tabuaSemNome=()=>{if(C.c)return showDialogue('A tábua',FIM[C.c]);openChoice('A tábua sem nome','Uma tábua de mastro, nova, encostada no altar. Já tem o prego. Falta o nome do próximo acidente. Há um toco de carvão em cima dela.',[
    ['Escrever o seu nome',()=>{C.c=1;V8.lembra&&V8.lembra('perpetua','escreveu o próprio nome na tábua',3);V8.lembra&&V8.lembra('belmiro','escreveu o próprio nome na tábua',-1);addKarma&&addKarma(3);V8.espalha&&V8.espalha('O de fora escreveu o próprio nome na tábua da capela.','O de fora já morreu afogado. Anda por aí de teimoso.');showDialogue('A tábua',FIM[1]);}],
    ['Escrever “ninguém”',()=>{C.c=2;V8.lembra&&V8.lembra('perpetua','escreveu ninguém na tábua',1.5);V8.espalha&&V8.espalha('Alguém escreveu “ninguém” na tábua da capela.','A capela escreveu sozinha na própria tábua.');showDialogue('A tábua',FIM[2]);}],
    ['Quebrar a tábua no joelho',()=>{C.c=3;V8.lembra&&V8.lembra('perpetua','quebrou a tábua do acidente',2.5);V8.lembra&&V8.lembra('belmiro','quebrou a tábua',-2);V8.som&&V8.som('galho',x,z,{v:.6,ref:5,legenda:'a madeira estala'});V8.espalha&&V8.espalha('Quebraram a tábua do mastro. Este ano não tem nome.','Este ano o lago vai escolher sozinho.');showDialogue('A tábua',FIM[3]);}],
    ['Deixar como está',null]]);});}
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),capela:C.c});const _ax=V8.applyExtra;V8.applyExtra=d=>{_ax(d);C.c=[1,2,3].includes(d.capela)?d.capela:0;};
}
