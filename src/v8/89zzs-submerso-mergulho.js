/* ---------- V8.89zzs — MERGULHAR ----------
   O que faz do fundo um lugar onde se vai (docs/SUBMERSO.md): a cor da água por hora, tempo e lugar; o corpo e a câmera contra a pedra;
   o ar preso onde se respira; os baús. O nado é de 89zy e continua dele: aqui só se penduram os ganchos N.corpo, N.ver e N.arAqui. */
if(V8.submerso&&V8.nado){
  const S=V8.submerso,N=V8.nado,{ss,mix,clamp}=V8,hyp=Math.hypot,PI=Math.PI,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),U=S.U,cu=S.ceuU,MAR=S.MAR,F=S.F,L=S.L,sn=Math.sin(F.g),cs=Math.cos(F.g);
  N.folego=.66;/* de 44 a 66 s nadando: dá para ir a um lugar, olhar e voltar */
  const perto=()=>player.zone==='vila'&&hyp(player.pos.x-F.x,player.pos.z-F.z)<620,noFundo=()=>{if(player.zone!=='vila')return null;const q=S.local(player.pos.x,player.pos.z);return q[1]>-30&&q[1]<430&&Math.abs(q[0])<190?q:null;};

  /* ================= COR DA ÁGUA ================= */
  /* raso, fundo, perda por metro. Cada água tem a sua; a hora e o tempo mandam em todas */
  const AGUA={mar:[[.34,.74,.68],[.034,.170,.168],.026],turfa:[[.42,.44,.20],[.044,.054,.024],.052]},c3=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k)),li=[];
  S.AGUA=AGUA;S.est={};
  const ver=N.ver=()=>{const c=camera.position,tg=S.tipoAgua?S.tipoAgua(player.pos.x,player.pos.z):V8.ilha.noMar(c.x,c.z)?'mar':'turfa',mar=tg!=='turfa',B=AGUA[tg]||AGUA.mar,A=S.est.sub?[c3(S.est.A[0],B[0],.03),c3(S.est.A[1],B[1],.03),mix(S.est.A[2],B[2],.03)]:B,da=dayCycle.darkness||0,el=dayCycle.sunElev,sol=el>-.04,W=weather.cur,nu=clamp((dayCycle.cover||0)*.8+(W.storm||0)*.6,0,1);
    const lua=ss(0,.2,dayCycle.moonElev||0)*da,tar=ss(-.12,.04,el)*ss(.42,.10,el)*(1-nu*.8),dia=1-da;
    let ra=c3(A[0],mar?[1.05,.56,.27]:[.80,.44,.16],tar*.74),fu=c3(A[1],mar?[.050,.095,.125]:[.060,.045,.022],tar*.6);const e=mix(1,.62,nu);const di=Math.min(1,dia+tar*.35);ra=ra.map(v=>v*e*(.10+.90*di));fu=fu.map(v=>v*e*(.07+.93*di));
    ra=ra.map((v,i)=>v+[.016,.050,.076][i]*(.35+lua));fu=fu.map((v,i)=>v+[.003,.011,.019][i]*(.4+lua*.8));if(nu>0){const m=(ra[0]+ra[1]+ra[2])/3;ra=ra.map(v=>mix(v,m,nu*.35));}
    const D=sol?dayCycle.sunDir:dayCycle.moonDir,hx=D.x/1.33,hz=D.z/1.33,hy=Math.sqrt(Math.max(.2,1-hx*hx-hz*hz)),q=hyp(hx,hy,hz),br=(sol?ss(-.04,.30,el):lua*.30)*(1-nu*.80);
    Object.assign(U.uAg.value,{x:1,y:N.nivel,z:A[2]*(1+nu*.35),w:V8.uTime.value%4096});Object.assign(U.uAf.value,{x:fu[0],y:fu[1],z:fu[2],w:.95*br});Object.assign(U.uAr.value,{x:ra[0],y:ra[1],z:ra[2],w:.42*br});Object.assign(U.uAs.value,{x:hx/q,y:hy/q,z:hz/q,w:.25+.75*br});
    cu.uCeu.value.setRGB(...c3(c3([.56,.80,.86],[.95,.66,.42],tar*.7),[.62,.68,.70],nu*.7).map((v,i)=>v*e*(.06+.94*dia)+[.03,.05,.08][i]*lua));cu.uSol.value.setRGB(1,.94,.78).multiplyScalar(br);cu.uMar.value=mar&&tg!=='sal'?1:.35;S.est.A=A;
    if(S.uni)S.uni.suAmb.value=mix(.06+.09*lua,.62*e,dia);if(S.vivo)S.vivo.suNoite.value=da;S.poeira.material.uniforms.uFo.value=mix(.25,1,dia);S.poeira.material.uniforms.uAlt.value=innerHeight;
    S.ceu.visible=true;S.poeCeu(c);
    /* no ar preso o olho sai da água: escuro, com a cor que vem de baixo */
    const b=S.bolsaAqui;if(b&&c.y>MAR+b.y+.02){U.uAg.value.x=0;S.ceu.visible=false;const f=scene.fog;f.color.setRGB(fu[0]*.55,fu[1]*.55,fu[2]*.55);f.density=.10;scene.background.copy(f.color);}
    if(S.est.sub===undefined||!S.est.sub){S.est.sub=1;}return true;};
  N.fora=()=>{if(!S.est.sub)return;S.est.sub=0;U.uAg.value.x=0;S.ceu.visible=false;};

  /* ================= O CORPO CONTRA A PEDRA ================= */
  const p3=[0,0,0];N.corpo=dt=>{N.passo=1.95;N.arAqui=false;S.bolsaAqui=null;const q=noFundo()||S.pertoBarco&&S.pertoBarco();if(!q)return;N.passo=2.3;if(!S.grades.length&&!S.contas.length)return;const p=player.pos,ce=clamp(N.pit-.30*N.pr,-1.4,1.7),yw=player.yaw,s=Math.sin(ce),c=Math.cos(ce),wx=Math.sin(yw)*s,wz=Math.cos(yw)*s;
    let yc=N.nivel-MAR+.13-.80*Math.max(.12,c)-N.d,a=q[0],b=q[1];const da=wx*cs+wz*sn,db=-wx*sn+wz*cs,y0=yc;let m=false;
    for(let v=0;v<2;v++)for(const k of[.62,.10,-.45]){p3[0]=a+da*k;p3[1]=yc+c*k;p3[2]=b+db*k;const A=p3[0],Y=p3[1],B=p3[2];if(!S.empurra(p3,.36,3))continue;m=true;a+=p3[0]-A;b+=p3[2]-B;const dy=p3[1]-Y;if(N.d-dy>=0||dy<0)yc+=dy;else{/* na tona não dá para subir: sai de lado */const X=S.obra(A+.2,Y,B)-S.obra(A-.2,Y,B),Z=S.obra(A,Y,B+.2)-S.obra(A,Y,B-.2),l=hyp(X,Z)||1;a+=X/l*.12;b+=Z/l*.12;}}
    if(m){const[x,z]=S.mapa(a,b);p.x=x;p.z=z;const dy=yc-y0;N.d=Math.max(0,N.d-dy);if(dy*N.vy>0)N.vy*=.3;S.tocou=(S.tocou||0)+1;}
    /* ar preso: a cabeça para na linha da bolsa */
    const o=S.bolsa(a,yc+.35,b);if(o&&N.d>1.2){const d0=N.nivel-(MAR+o.y);if(N.d<d0){N.d=d0;if(N.vy<0)N.vy=0;}if(N.d<d0+.42){N.arAqui=true;S.bolsaAqui=o;if(!o.dito){o.dito=1;flashPrompt('Ar preso debaixo da pedra. Dá para respirar.');}}}};
  /* a câmera pergunta à mesma pedra */
  {const _cb=V8.casaBate;V8.casaBate=(x,y,z)=>{if(_cb&&_cb(x,y,z))return true;if(!N.on||!S.contas.length)return false;const[a,b]=S.local(x,z);return(b>-30&&b<430&&Math.abs(a)<190||S.pertoBarco&&!!S.pertoBarco())&&S.obra(a,y-MAR,b)<.24;};}
  const q3=[0,0,0];N.olho=()=>{if(!N.on||V8.foto||!S.contas.length||!(noFundo()||S.pertoBarco&&S.pertoBarco()))return;const c=camera.position,[a,b]=S.local(c.x,c.z);q3[0]=a;q3[1]=c.y-MAR;q3[2]=b;if(S.empurra(q3,.17,5)){const[x,z]=S.mapa(q3[0],q3[2]);c.set(x,q3[1]+MAR,z);}camera.updateMatrixWorld();};

  /* ================= SÓ O QUE A ÁGUA DEIXA VER ================= */
  /* debaixo d'água na baía a ilha não se desenha: nem chão grosso, nem mata, nem a folha do mar */
  const guarda=new Set(),esc=[];S.guarda=guarda;const fica=o=>o.isLight||o===P.g||o===S.raiz||o===S.ceu||guarda.has(o)||o.isPoints&&o.renderOrder===6||o.userData.submerso;
  /* a terra de longe (serra, retrato da mata) devolve a própria cor além de 230 m, de propósito; por dentro da água a vista acaba antes, e a câmera também */
  const _re0=renderer.render,_re=function(sc,cam){const f=cam.far;if(!(f>220)||!cam.isPerspectiveCamera)return _re0.apply(this,arguments);cam.far=220;cam.updateProjectionMatrix();try{return _re0.apply(this,arguments);}finally{cam.far=f;cam.updateProjectionMatrix();}};
  renderer.render=function(sc,cam){if(sc!==scene||!N.sub||!S.est.sub)return _re0.apply(this,arguments);esc.length=0;if(!S.est.fundo){/* nas outras águas a terra fica; só a folha d'água de fora é que não se vê por baixo */for(const o of[V8.mar,V8.lagoSul,V8.canalAgua])if(o&&o.visible){o.visible=false;esc.push(o);}for(const o of scene.children)if(o.visible&&o.parent!==P.g&&(o.isMesh&&o.material&&(o.material.isShaderMaterial||o.material.side===THREE.BackSide)&&!o.userData.keep&&!o.userData.tag&&largo(o))){o.visible=false;esc.push(o);}try{return _re.apply(this,arguments);}finally{for(const o of esc)o.visible=true;}}for(const o of scene.children)if(o.visible&&!fica(o)&&!S.solto(o)){o.visible=false;esc.push(o);}try{return _re.apply(this,arguments);}finally{for(const o of esc)o.visible=true;}};
  /* peça pequena e perto de quem mergulha fica (o que ele largou, o que boia ali) */
  const largo=o=>{if(!o.isMesh||!o.geometry)return false;if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const b=o.geometry.boundingSphere;return!!b&&b.radius*Math.max(o.scale.x,o.scale.y,o.scale.z)>8;};
  S.solto=o=>{if(o.userData.tag||o.userData.keep||largo(o))return false;const p=o.position;return(p.x||p.z)&&hyp(p.x-player.pos.x,p.z-player.pos.z)<40;};

  /* ================= BAÚS ================= */
  const A=V8.achados,E={aberto:new Set()},BA=S.baus=[
    {id:'recife',t:'bau',s:.30,lume:34,onde:()=>[-15.5,106,-9],g:2.4,fala:'A tampa saiu com um punhado de areia e um peixe assustado.'},
    {id:'gruta',t:'bau',s:.52,lume:52,onde:()=>[17.2,150.6,-9],g:-2.3,fala:'Alguém o trouxe para onde ainda havia ar. Não voltou para buscar.'},
    {id:'afogado',t:'corpo',s:.40,lume:21,onde:()=>[23.6,161.5,-9.5],g:.6,fala:'A corda na cintura foi cortada, não rompida.'},
    {id:'cripta',t:'cofre',s:.84,lume:118,onde:()=>[...S.doClaustro(-10.6,-8.0),-15.5],g:.0,gc:1,fala:'O ferro cedeu calado. Os mortos em volta também.'},
    {id:'porao',t:'bau',s:.62,lume:64,onde:()=>{const p=S.daNau3(-2.4,2.0,.2);return[p.x,p.z,p.y];},g:1.2,gn:1,fala:'Carga de primeira, posta por baixo da carga ruim.'},
    {id:'camara',t:'cofre',s:.78,lume:96,onde:()=>{const p=S.daNau3(-11.3,4.3,1.2);return[p.x,p.z,p.y];},g:1.57,gn:1,fala:'Atrás da cama do mestre. A tripulação nunca soube.'},
    {id:'costela',t:'bau',s:.90,lume:150,onde:()=>[L.escuro.a+1.2,L.escuro.b+.7,-28],g:.9,fala:'O bicho morreu em volta do baú, ou alguém o escondeu nele.'}];
  const chaoEm=(a,b,y)=>{for(let i=0;i<400&&y>-34;i++,y-=.04)if(S.dist(a,y,b)<.03)break;return y;};
  const abre=q=>{if(E.aberto.has(q.id))return;E.aberto.add(q.id);const o=A&&A.saque?A.saque({t:q.t==='corpo'?'corpo':'bau',s:q.s,q:V8.hash2(q.id.length*3.1,q.lume),i:1}):[],nm=[];
    for(const[k,n]of o){const[c,b]=k.split(':'),d=c==='w'?WEAPONS[b]&&WEAPONS[b].name:c==='a'?ARMORS[b]&&ARMORS[b].name:c==='p'?V8.PECAS[b]&&V8.PECAS[b][0]:V8.ITENS[k]&&V8.ITENS[k][1];if(!d)continue;V8.dar(k,n);nm.push(d+(n>1?' ×'+n:''));}
    player.souls+=q.lume;soulEl.textContent=player.souls;q.sobe=q.tampa?1:0;V8.som(q.t==='cofre'?'corrente':'tabua',q.X,q.Z,{v:.55,rate:.55,prio:1});for(let i=0;i<26;i++)V8.particula&&V8.particula(q.X+(Math.random()-.5)*.6,MAR+q.y+.45,q.Z+(Math.random()-.5)*.4,{l:1.2+Math.random()*1.4,v:[(Math.random()-.5)*.3,.5+Math.random()*.7,(Math.random()-.5)*.3],g:0,s:.015+Math.random()*.035,a:.4,c:[.55,.70,.68]});
    flashPrompt(q.fala+' '+nm.join(', ')+(nm.length?'. ':'')+'+'+q.lume+' Lume.');saveGame();};
  S.abre=abre;S.abertos=E.aberto;
  const poeTampa=q=>{if(q.tampa)q.tampa.rotation.x=E.aberto.has(q.id)?q.eixo[2]:0;};
  const ergueBaus=()=>{if(!A||!A.TIPO)return;const eu=new THREE.Euler();for(const q of[...BA]){if(!q.onde)continue;const[a,b,y]=q.onde();q.a=a;q.b=b;q.y=chaoEm(a,b,y);[q.X,q.Z]=S.mapa(a,b);const T=A.TIPO[q.t],M={m:[],p:[],f:[],b:[],c:[],o:[],t:[],M:[],F:[]},g=new THREE.Group();T.obra(M,V8.rnd(q.lume*7+3),false);q.eixo=T.eixo;
      if(T.eixo){const p=q.tampa=new THREE.Group();p.position.set(0,T.eixo[0],T.eixo[1]);g.add(p);for(const k of['M','F'])if(M[k].length){const o=V8.junta(M[k],A.MT[k.toLowerCase()],'submerso');o.position.set(0,-T.eixo[0],-T.eixo[1]);p.add(o);}}for(const k in M)if(k!=='M'&&k!=='F'&&k!=='t'&&M[k].length)g.add(V8.junta(M[k],A.MT[k],'submerso'));
      /* acompanha o chão onde está: areia, laje ou convés adernado */
      const e=.35,n=q.gn?V(0,1,0).transformDirection(S.grupoNau.matrix):V(chaoEm(a-e,b,q.y+.6)-chaoEm(a+e,b,q.y+.6),2*e,chaoEm(a,b-e,q.y+.6)-chaoEm(a,b+e,q.y+.6)).normalize();if(n.y<.8)n.set(0,1,0);g.position.set(a,q.y-.03,b);g.quaternion.setFromUnitVectors(V(0,1,0),n).multiply(new THREE.Quaternion().setFromEuler(eu.set(0,q.g+(q.gn?-L.nau.g:q.gc?-L.claustro.g:0),0)));g.userData.keep=true;S.raiz.add(g);S.pecas.push([g,a,b,1.2]);poeTampa(q);
      if(T.eixo)S.contas.push((x,Y,z)=>hyp(Math.max(0,Math.abs(x-a)-.12),Math.max(0,Math.abs(Y-q.y-.25)-.06),Math.max(0,Math.abs(z-b)-.12))-.32);
      S.novoBau(q,T);}};
  /* o que se abre debaixo d'água, aqui ou em outra água */
  S.novoBau=(q,T)=>{if(!BA.includes(q))BA.push(q);poeTampa(q);q.it=addInteract('vila',q.X,q.Z,2.3,T.r,()=>V8.faz(q.t==='corpo'?'revistando o morto':q.t==='cofre'?'abrindo o cofre':'abrindo o baú',q.t==='cofre'?3.4:2.4,()=>abre(q),q.t==='cofre'?'metal':'tabua'),{cond:()=>N.on&&!E.aberto.has(q.id)&&Math.abs(N.nivel-MAR-.2-N.d-q.y)<2.1&&!V8.fazendo()});};
  {const _s=V8.saveExtra;V8.saveExtra=()=>({..._s(),submerso:{aberto:[...E.aberto]}});const _a=V8.applyExtra;V8.applyExtra=v=>{_a(v);const e=v&&v.submerso;E.aberto.clear();if(e&&Array.isArray(e.aberto))for(const k of e.aberto)if(typeof k==='string')E.aberto.add(k);BA.forEach(poeTampa);};}

  /* a linha d'água das bolsas de ar */
  const poeBolsas=()=>{const m=new THREE.ShaderMaterial({defines:{AG_FOTO:''},uniforms:{...cu,uCam:{value:0}},side:THREE.DoubleSide,fog:false,toneMapped:false,vertexShader:'varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}',fragmentShader:S.GLU+`varying vec3 vP;void main(){vec3 v=normalize(vP-cameraPosition);float t=uAg.w,a=agN(vP.xz*2.1+t*.35)+agN(vP.xz*5.3-t*.5)*.4;vec3 k;if(v.y>0.){k=agCor(vec3(v.x,-abs(v.y),v.z),vP.y)*(1.1+.9*smoothstep(.75,1.15,a))+uAr.xyz*.05;}else{float f=pow(1.-abs(v.y),3.);k=mix(uAf.xyz*(.5+.35*a),uAr.xyz*.10,f);}gl_FragColor=vec4(k,1.);}`});
    for(const q of S.bolsas){let g,a=q.a,b=q.b,gi=0;if(q.nome==='gruta')g=new THREE.CircleGeometry(4.4,24);else if(q.nome==='torre'){g=new THREE.PlaneGeometry(4.9,4.9);[a,b]=S.doClaustro(13.8,-10.6);gi=-L.claustro.g;}else{g=new THREE.PlaneGeometry(5.9,5.6);const p=S.daNau3(-9.3,4.6,0);a=p.x;b=p.z;gi=-L.nau.g;}g.rotateX(-PI/2);const o=new THREE.Mesh(g,m);o.position.set(a,q.y,b);o.rotation.y=gi;S.poe(o,S.raiz,false);}};

  /* ================= LUGARES ================= */
  {const nv=[['fundoSeixo','Fundo do Seixo',L.rochedo.a,L.rochedo.b,20],['claustroAfogado','Claustro Afogado',L.claustro.a,L.claustro.b,17],['nauSeixo','Nau do Seixo',L.nau.a,L.nau.b,15]];for(const[id,name,a,b,r]of nv){const[x,z]=S.mapa(a,b);PLACES.push({id,name,x,z,r});V8.lugarTipo[id]='agua';if(V8.lugaresBussola)V8.lugaresBussola.push({id,x,z});}}

  /* ================= O TEMPO ================= */
  let tS=14,tN=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const pe=perto();S.est.perto=pe;if(!pe){S.raiz.visible=false;S.est.fundo=false;return;}
    S.comeca();if(!S.pronta()){S.avanca(N.on?10:hyp(player.pos.x-F.x,player.pos.z-F.z)<180?7:4);if(S.pronta()){ergueBaus();poeBolsas();}S.raiz.visible=false;if(!S.pronta())return;}
    const q=noFundo(),[a,b]=S.local(player.pos.x,player.pos.z),sub=!!N.sub&&!!q;S.est.fundo=sub;S.raiz.visible=true;
    if((tN-=dt)<=0||sub!==S.est.antes){tN=.25;S.est.antes=sub;for(const[m,x,z,r]of S.pecas){const d=hyp(x-a,z-b);m.visible=sub?d<r+(m.userData.longe||72):!!m.userData.alto&&d<420;}}
    if(sub||!S.est.chao||N.on){S.est.chao=S.chaoPerto(a,b,sub?66:44);}for(const o of S.quadros.values())if(!sub)o.m.visible=false;
    if(S.andaVida)S.andaVida(dt,V(a,N.nivel-MAR-.2-N.d,b));
    for(const o of BA)if(o.sobe&&o.tampa){o.tampa.rotation.x=Math.max(o.eixo[2],o.tampa.rotation.x-dt*.9);if(o.tampa.rotation.x<=o.eixo[2])o.sobe=0;}
    if(sub){const da=dayCycle.darkness||0;
      /* à noite cada braçada acende a água */
      if(da>.55&&N.nd>.3&&V8.particula)for(const w of[P.J.wristL,P.J.wristR,P.J.ankleL,P.J.ankleR]){if(!w||Math.random()>.55)continue;w.getWorldPosition(vN);V8.particula(vN.x+(Math.random()-.5)*.14,vN.y+(Math.random()-.5)*.14,vN.z+(Math.random()-.5)*.14,{l:.5+Math.random()*.9,v:[(Math.random()-.5)*.12,0,(Math.random()-.5)*.12],g:0,s:.008+Math.random()*.014,a:.85*da,c:[.10,.75,.95]});}
      if((tS-=dt)<=0){tS=11+Math.random()*16;const[x,z]=S.mapa(L.nau.a,L.nau.b),dn=hyp(player.pos.x-x,player.pos.z-z);if(dn<34)V8.som('casco',x,z,{v:.42,rate:.55+Math.random()*.15});else if(b>232||Math.random()<.18){const[ex,ez]=S.mapa(40,420);V8.som('baleia1',ex,ez,{v:.35,rate:.85,ref:40,max:600});}else V8.som('bolhas',player.pos.x,player.pos.z,{v:.14,rate:.8});}}};
  const vN=V();
}
