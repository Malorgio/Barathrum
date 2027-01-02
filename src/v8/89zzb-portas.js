/* ---------- V8.89zzb — AS PORTAS ----------
   Felipe, 26/12: "as portas nao sao abertas elas precisam de um loading para serem caregadas".
   Nenhuma folha abre no mundo. `E` na porta: tela de carga, e só então o interior passa a ser desenhado; ao sair, some.
   A Vila do Nevoeiro e os lares de Aurelia já nasceram assim, em zona própria (88w2, 88l2). Aqui entram as casas cujo
   interior mora no próprio mundo: Salmoura (88e), Hrafnvik (88v2) e Ferrugal, Aurelia, Derradeira e Ukhumar (88s).
   Fica no fim da lista: o save conta os objetos de usar pela ordem. */
{
  const hyp=Math.hypot,L=new Map();
  const vai=(x,z,yaw,n)=>{if(transitioning||V8.viajando())return;V8.som&&V8.som('tabua',player.pos.x,player.pos.z,{v:.42,rate:.75,ref:4,legenda:'a porta cede'});P.curta=1;teleport('vila',x,z,yaw,true);const h=document.querySelector('#pas h1');if(h&&n)h.textContent=n;};
  const P=V8.porta={L,vai,entra:k=>{const p=L.get(k);if(!p)return;if(p.fecha())return flashPrompt(p.fechada||'Trancada desde o sino. Por baixo da porta passa um fio de luz.');vai(p.in[0],p.in[1],p.yaw,p.nome);},sai:k=>{const p=L.get(k);if(p)vai(p.out[0],p.out[1],p.yaw+Math.PI,p.fora);}};
  /* f: o ponto da soleira; in e out: onde se pisa dos dois lados */
  const poe=(k,q)=>{L.set(k,q);const it=addInteract('vila',q.out[0],q.out[1],1.5,'Entrar',()=>P.entra(k),{cond:()=>!q.dentro(player.pos.x,player.pos.z)&&(!q.pronta||q.pronta())});it.porta=k;return it;};
  /* o corpo guarda onde estava e anda até lá batendo em parede: num salto pela porta ele tem de esquecer */
  let ux=0,uz=0;const _c=collide;collide=function(pos,r,zona){if(pos===player.pos){if(Math.abs(pos.x-ux)+Math.abs(pos.z-uz)>1.2){if(pos.sal)pos.sal.em=0;if(pos.hra)pos.hra.em=0;}const v=_c(pos,r,zona);ux=pos.x;uz=pos.z;return v;}return _c(pos,r,zona);};
  const saida=(k,q)=>addInteract('vila',q.in[0],q.in[1],1.9,'Sair',()=>P.sai(k),{cond:()=>q.dentro(player.pos.x,player.pos.z)});
  const noite=()=>!!(V8.trancada&&V8.trancada());
  /* ---- Salmoura ---- */
  const S=V8.salmoura;let casaS=null;
  /* fora de casa nenhum interior vai para a placa. Dentro, só a casa em que se está e o que encosta nela */
  const T=new Map();
  if(S&&S.casasDentro){for(const q of S.casasDentro)T.set('dentro '+q.s.id,q);
    for(const q of S.casasDentro){const s=q.s;if(!s.casa)continue;
      const a=q.mundo(s.px,s.d/2-1.25),b=q.mundo(s.px,s.d/2+1.05),o=q.mundo(s.px,0);poe('sal'+s.id,{nome:'Dentro da casa',fora:'Salmoura',in:a,out:b,yaw:Math.atan2(o[0]-b[0],o[1]-b[1]),fecha:noite,dentro:(x,z)=>q.dentro(x,z,.1)});}
    S.corta=e=>{const q=T.get(e.n);if(q)return q!==casaS;return!!casaS&&hyp(e.p[0]-casaS.s.u,e.p[2]-casaS.s.v)-e.r>(casaS.s.id==='afogada'?16:Math.max(5,casaS.s.d/2+1));};}
  /* ---- Hrafnvik ---- */
  const K=V8.hrafnvik,MH=K&&K.M;let casaH=null,ordemH=null;
  /* os interiores vêm no pacote na ordem das casas, e a igreja por último */
  if(K&&MH&&MH.CASAS){const VH=[...MH.CASAS,MH.SV];K.corta=e=>{if(e.n==='dentro'){if(!ordemH)ordemH=new Map(K.pecas().filter(e=>e.n==='dentro').map((e,i)=>[e,VH[i]]));return ordemH.get(e)!==casaH;}return!!casaH&&hyp(e.p[0]-casaH.X,e.p[2]-casaH.Z)-e.r>(casaH===MH.SV?11:Math.max(5,(casaH.L||0)/2));};}
  if(K&&K.portas&&K.P)for(const h of K.portas){const M=K.M||K.P.M,c=h.c;if(!M||!M.de)break;const p=d=>{const[X,Z]=M.de(c,c.porta,c.wz(c.porta)+d);return K.P.mundo(X,Z);},a=p(-1.7),b=p(1.2);
    const q={nome:'Dentro da casa',fora:'Hrafnvik',in:a,out:b,yaw:Math.atan2(a[0]-b[0],a[1]-b[1]),fecha:()=>dayCycle.hour>=20||dayCycle.hour<5.4,pronta:()=>K.grupo.visible&&!!K.solido,dentro:(x,z)=>{const[X,Z]=K.P.local(x,z),[u,v]=M.para(c,X,Z);return Math.abs(u)<c.L/2&&v<c.wz(c.porta)-.1&&v>c.wz(c.porta)-c.W-.4;}};poe('hra'+h.i,q);saida('hra'+h.i,q);}
  /* ---- Ferrugal, Aurelia, Derradeira e Ukhumar ---- */
  const Q=V8.cidadesDentro||[],FORA={fer:'Ferrugal',sel:'Aurelia',der:'Derradeira',ukh:'Ukhumar'},mov=(Q.moveis||[]).filter(o=>o&&o.isObject3D);P.moveis=mov;
  for(const q of Q)poe(q,{nome:'Dentro da casa',fora:FORA[q.fl],in:q.W(0,q.fh-1.25),out:q.W(0,q.bw+1.3),yaw:Math.atan2(-q.fx,-q.fz),fecha:noite,dentro:(x,z)=>V8.casaCidadeAqui()===q});
  /* ---- as salas que ainda tinham o vão aberto (27/12) ----
     Em Salmoura o armazém B, a capela, o farol e a capela dos afogados; em Hrafnvik a igreja. A folha fica fechada e barra o corpo. */
  const FM=V8.oficina.madF.clone();FM.vertexColors=false;/* caixa sem cor de vértice sai preta */FM.color.multiplyScalar(.62);FM.emissiveMap=FM.map;FM.emissive=new THREE.Color(0);/* os lampiões de dentro só clareiam o material da obra: sem isto a folha é um buraco preto para quem está na sala */const FE=V8.oficina.ferF.clone();FE.vertexColors=false;const CX=new THREE.BoxGeometry(1,1,1),mt=new THREE.Matrix4();
  /* folhas de tábua em pé, travessas e ferragem, a base em y=0; tudo em três desenhos por porta. mais: caixas a mais [x,y,z,w,h,d] */
  const fol=(w,h,n=2,mais=[])=>{const g=new THREE.Group(),l=w/n,A=[...mais],B=[],poeL=(L,m)=>{const o=new THREE.InstancedMesh(CX,m,L.length);L.forEach((c,i)=>o.setMatrixAt(i,mt.makeScale(c[3],c[4],c[5]).setPosition(c[0],c[1],c[2])));g.add(o);};
    A.push([0,h/2,-.03,w,h-.02,.03]);/* forro: entre as tábuas não passa luz */for(let k=0;k<n;k++){const x0=-w/2+k*l,t=Math.max(3,Math.round(l/.26));for(let i=0;i<t;i++)A.push([x0+(i+.5)*l/t,h/2,((i*5+k)%3)*.006,l/t-.012,h-(i*7%3)*.012,.07]);
      for(const y of[.16,.5,.84]){A.push([x0+l/2,y*h,.06,l-.06,.15,.05]);if(y!==.5)B.push([x0+l*(n>1&&k?.62:.38),y*h,.095,l*.72,.05,.02]);}}
    poeL(A,FM);poeL(B,FE);const r=new THREE.Mesh(new THREE.TorusGeometry(.085,.016,6,14),FE);r.position.set(n>1?.13:w*.36,Math.min(1.1,h*.45),.1);g.add(r);g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true;o.userData.keep=true;});return g;};
  const folhas=[];P.folhas=folhas;
  if(S&&S.casasDentro){const F=S.P.FAROL.base/2,A=S.P.AFOGADA;
    /* id: [z da folha, altura, z de dentro, z de fora, título] */
    const V={armazemB:[8,4.15,6.4,9.3,'Armazém B'],capela:[4.6,2.95,3.3,5.8,'A capela'],farol:[F-.12,2.36,1.15,F+1.1,'O farol de sino'],afogada:[5,3.6,3.7,6.3,'A capela dos afogados']};
    for(const[id,[zf,h,zi,zo,nome]]of Object.entries(V)){const q=T.get('dentro '+id);if(!q)continue;const s=q.s,g=fol(s.pw+.06,h,s.pw>1.7?2:1);
      if(id==='afogada'){/* a casa afundou torta; a folha acompanha o arco */const e=(y,x,z)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z,'YXZ')),v=new THREE.Vector3(0,-.75,A.d/2),r=e(s.ry,.045,-.075);v.applyQuaternion(r);g.position.set(s.u+S.OX+v.x,-6-.62+v.y,s.v+S.OZ+v.z);g.quaternion.copy(r);}
      else{const[x,z]=q.mundo(s.px,zf);g.position.set(x,q.FL,z);g.rotation.y=s.ry;}
      g.visible=false;scene.add(g);const[tx,tz]=q.mundo(s.px,zf);S.blocos.push({id:'tranca',u:tx-S.OX,v:tz-S.OZ,ry:s.ry,w:s.pw+.1,d:.14,r:s.pw/2+.8,y0:s.y-.6,y1:s.y+h});folhas.push([g,tx,tz]);
      const a=q.mundo(s.px,zi),b=q.mundo(s.px,zo),k='sal'+id,p={nome,fora:'Salmoura',in:a,out:b,yaw:Math.atan2(a[0]-b[0],a[1]-b[1]),fecha:()=>false,pronta:()=>!!V8.salmouraPronta,dentro:(x,z)=>q.dentro(x,z,.1)};poe(k,p);saida(k,p);}
    /* a passarela que leva à capela dos afogados é rua: sai do objeto de dentro e fica sempre à vista */
    const pc=S.pecas;let feita=0;P.passarela=()=>{const O=pc&&pc(),e=O&&O.find(e=>e.n==='dentro afogada');if(feita||!e||!V8.salmouraPronta)return feita;feita=1;const q=T.get('dentro afogada'),M=S.matriz();if(!M)return;
      const rua=i=>{const o=i*16,[u,v]=q.local(M[o+12]+S.OX,M[o+14]+S.OZ);return Math.abs(u)<.78&&M[o+13]<.52&&v>-2.1;},n={...e,n:'passarela afogada',o:{...e.o,ate:60},nv:undefined,L:[]},d={...e,L:[]};
      for(let l=0;l<3;l++){const X=[],Y=[];for(const g of e.L[l]||[]){if(g.b){Y.push(g);continue;}let i=0;while(i<g[3]){const r=rua(g[2]+i);let j=i+1;while(j<g[3]&&rua(g[2]+j)===r)j++;const h=[g[0],g[1],g[2]+i,j-i];h.P=g.P;h.d=g.d;(r?X:Y).push(h);i=j;}}n.L.push(l?n.L[0]:X);d.L.push(Y);}
      e.L=d.L;O.push(n);S.refaz();return n.L[0].reduce((a,g)=>a+g[3],0);};}
  if(K&&K.portas&&K.P&&MH&&MH.SV){const V=MH.SV,m=(x,z)=>K.P.mundo(...MH.de(V,x,z)),a=m(5.2,0),b=m(8.3,0),g=fol(1.92,3.05,2,[/* o vão da obra sobe até a saia do telhado: acima da folha, tábua pregada */...[0,1,2,3,4,5,6].map(i=>[-.822+i*.274,5.1,(i%3)*.006,.262,4.2,.07]),[0,3.12,.02,2.1,.24,.2]]),[X,Z]=MH.de(V,7,0);g.position.set(X,V.y+.2,Z);g.rotation.y=V.a+Math.PI/2;
    K.grupo.add(g);K.Q.caixa(X,Z,.09,1.0,V.a);const p={nome:'A igreja de tábua',fora:'Hrafnvik',in:a,out:b,yaw:Math.atan2(a[0]-b[0],a[1]-b[1]),fecha:()=>false,pronta:()=>K.grupo.visible&&!!K.solido,dentro:(x,z)=>{const[u,v]=MH.para(V,...K.P.local(x,z));return Math.abs(u)<6.95&&Math.abs(v)<5;}};poe('hraigreja',p);saida('hraigreja',p);}
  /* lampião de dentro só entra na lista das luzes para quem está dentro: de fora ele tomava a vez dos da rua */
  const apagadas=(C,on)=>{if(!C||!C.lampadas)return;const l=C.lampadas;if(!C.todasLamp)C.todasLamp=l.slice();l.length=0;for(const q of C.todasLamp)if(typeof q[4]!=='string'||on(q))l.push(q);};
  const luzS=()=>apagadas(S,l=>!!casaS&&(l[4]===casaS.s.id||casaS.dentro(l[0]+S.OX,l[2]+S.OZ,.3))),luzH=()=>apagadas(K,l=>{if(!casaH)return false;const[u,v]=MH.para(casaH,l[0],l[2]);return Math.abs(u)<(casaH.L||14)/2+.3&&Math.abs(v)<(casaH.W||10)/2+.3;});
  const ondeH=()=>{if(!K||!K.grupo.visible||!K.corta)return null;const p=player.pos;for(const[k,q]of L)if(typeof k==='string'&&k.startsWith('hra')&&q.dentro(p.x,p.z))return k==='hraigreja'?MH.SV:MH.CASAS[+k.slice(3)];return null;};
  /* na capela dos afogados o arco agora tem folha: a câmera não passa por ele */
  {const q=T.get('dentro afogada'),_cb=V8.casasBatem;if(q)V8.casasBatem=(x,y,z)=>{if(_cb&&_cb(x,y,z))return true;return casaS===q&&q.local(x,z)[1]>4.65;};}
  const luzF=()=>{const d=casaS||casaH;FM.emissive.setRGB(d?.16:0,d?.095:0,d?.05:0);};
  /* save de quando as portas viviam abertas, feito no vão: agora há folha ali. Acorda na soleira, do lado de fora */
  P.vao=(x,z)=>{for(const q of L.values()){const dx=q.in[0]-q.out[0],dz=q.in[1]-q.out[1],n=hyp(dx,dz),t=((x-q.out[0])*dx+(z-q.out[1])*dz)/n;if(t>.15&&t<n-.15&&Math.abs((x-q.out[0])*dz-(z-q.out[1])*dx)/n<1.1)return q;}return null;};
  {const _a=applySave;applySave=function(d,...r){const o=d&&d.player,q=o&&o.zone==='vila'&&P.vao(o.x,o.z);if(q){d=JSON.parse(JSON.stringify(d));[d.player.x,d.player.z]=q.out;}return _a.call(this,d,...r);};}
  let am=null;const _t=V8.tickWorld;V8.tickWorld=function(dt){_t(dt);if(P.curta&&!transitioning&&!V8.viajando())P.curta=0;const na=player.zone==='vila';
    if(S&&S.casasDentro&&S.refaz){const lg=na?hyp(player.pos.x-S.OX,player.pos.z-S.OZ):1e9,q=lg<260&&S.casasDentro.find(q=>q.dentro(player.pos.x,player.pos.z,.1))||null;if(q!==casaS||S.lampadas&&!S.todasLamp){casaS=q;luzS();luzF();S.refaz();}if(lg<400)P.passarela();for(const f of folhas)f[0].visible=na&&hyp(player.pos.x-f[1],player.pos.z-f[2])<260;}
    if(K&&K.corta){const c=na?ondeH():null;if(c!==casaH||K.lampadas&&!K.todasLamp){casaH=c;luzH();luzF();K.refaz();}}
    const m=na&&!!V8.casaCidadeAqui();if(m!==am){am=m;for(const o of mov)o.visible=m;}};
}
