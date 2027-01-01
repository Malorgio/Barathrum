/* ---------- V8.89zzy4 — AS MASMORRAS GRANDES: A ZONA ----------
   O que toda masmorra grande precisa no jogo, menos a história dela: porta no mundo, chão, parede, câmera, ar e luz, quem mora lá,
   chefe em duas fases, saída, som, save e console. Cada lugar chama V8.masmorra.zona({...}) com o que é só seu (89zzy5 em diante).
   O chão, a parede e o teto vêm na grade de 40 cm que o assa.mjs mede na própria pedra. A Casa das Comportas é anterior e tem zona própria. */
{
  const MM=V8.masmorra;if(MM&&MM.obra){MM.lugares=MM.lugares||{};
  const{ss,mix,clamp}=V8,hyp=Math.hypot,C3=h=>new THREE.Color(h),resp=()=>new Promise(r=>setTimeout(r,0));
  const abre=async t=>{const b=atob(t),a=new Uint8Array(b.length);for(let i=0;i<a.length;i++)a[i]=b.charCodeAt(i);if(a[0]!==31||a[1]!==139)return a.buffer;return new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();};
  /* as fotos são as mesmas em todas: carregam uma vez só */
  const FT={};let fA=null,fB=null;const foto=async A=>{const L=new THREE.TextureLoader();await Promise.all(Object.entries(A).filter(([k,v])=>typeof v==='string'&&v.startsWith('data:')&&!FT[k]).map(([k,v])=>L.loadAsync(v).then(t=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1/256,1/256);t.anisotropy=8;if(k.endsWith('-c'))t.colorSpace=THREE.SRGBColorSpace;FT[k]=t;})));};
  const fotosA=()=>fA=fA||(async()=>{await foto(await __pacote('comportas-fotos'));await foto({'casca-c':V8_TEX.bark_brown_02_diff,'casca-n':V8_TEX.bark_brown_02_nor_gl});})(),fotosB=()=>fB=fB||(async()=>{await fotosA();await foto(await __pacote('masmorra-fotos'));})();
  MM.abre=abre;MM.FT=FT;MM.fotosA=fotosA;MM.fotosB=fotosB;
  const edt=(m,nx,nz)=>{const I=1e10,f=new Float64Array(nx*nz);for(let i=0;i<f.length;i++)f[i]=m[i]?0:I;const n=Math.max(nx,nz),v=new Int32Array(n),z=new Float64Array(n+1),d=new Float64Array(n),q=new Float64Array(n),um=(o,p,l)=>{for(let i=0;i<l;i++)q[i]=f[o+i*p];let k=0;v[0]=0;z[0]=-I;z[1]=I;for(let i=1;i<l;i++){let s=((q[i]+i*i)-(q[v[k]]+v[k]*v[k]))/(2*i-2*v[k]);while(s<=z[k]){k--;s=((q[i]+i*i)-(q[v[k]]+v[k]*v[k]))/(2*i-2*v[k]);}v[++k]=i;z[k]=s;z[k+1]=I;}k=0;for(let i=0;i<l;i++){while(z[k+1]<i)k++;d[i]=(i-v[k])*(i-v[k])+q[v[k]];}for(let i=0;i<l;i++)f[o+i*p]=d[i];};for(let x=0;x<nx;x++)um(x,nx,nz);for(let y=0;y<nz;y++)um(y*nx,1,nx);return f;};
  const em=document.createElement('style');em.textContent='body.emMasmorra #dark{opacity:0!important}body.emMasmorra #postFx{opacity:.5!important}';document.head.appendChild(em);

  MM.casas={};MM.zona=c=>{
    const LU=MM.lugares[c.id];if(!LU){console.warn(c.id+': sem lugar no mundo');return;}const Z=c.id,cx=c.cx,cz=c.cz;
    const T=MM.casas[Z]={Z,cx,cz,c,O:null,PL:null,erro:null,fim:0,aberta:0,fase:0,e:null,mais:[],cd:0,ronda:[],em:false,v:{}};
    ZONES[Z]={name:c.nome,sub:c.sub,fy:0,cx,cz};wallsByZone[Z]=[];const mu=T.mu=(x,z)=>[cx+x,cz+z],eu=T.eu=()=>[player.pos.x-cx,player.pos.z-cz];

    /* ================= CHÃO, PAREDE E CÂMERA ================= */
    let G=null;const grade=()=>{if(G||!T.O)return;const g=T.O.cab.grade,n=g.nx*g.nz,B=T.O.base,bf=T.buf,A=(K,o)=>new K(bf,B+o,n);G={...g,pi:A(Int16Array,g.piso),ba:A(Int16Array,g.base),te:A(Int16Array,g.teto)};const ok=A(Uint8Array,g.pode),no=new Uint8Array(n);for(let i=0;i<n;i++)no[i]=ok[i]?0:1;const a=edt(no,g.nx,g.nz),b=edt(ok,g.nx,g.nz),r=G.a=new Float32Array(n);for(let i=0;i<n;i++)r[i]=(Math.min(200,Math.sqrt(a[i]))-Math.min(200,Math.sqrt(b[i])))*g.h-.1;};
    const le=(F,x,z)=>{const a=clamp((x-G.x0)/G.h,0,G.nx-1.01),b=clamp((z-G.z0)/G.h,0,G.nz-1.01),i=a|0,j=b|0,u=a-i,v=b-j,o=j*G.nx+i;return(F[o]*(1-u)+F[o+1]*u)*(1-v)+(F[o+G.nx]*(1-u)+F[o+G.nx+1]*u)*v;};
    const piso=T.piso=(x,z)=>G?le(G.pi,x,z)/100:c.chega.h||0;T.livre=(x,z)=>G?le(G.a,x,z):1;
    {const _f=floorYAt;floorYAt=function(zona,x,z){return zona===Z?piso(x-cx,z-cz):_f(zona,x,z);};}
    {const _c=collide;collide=function(pos,r,zona='vila'){_c(pos,r,zona);if(zona!==Z||!G)return;let x=pos.x-cx,z=pos.z-cz;for(let k=0;k<5;k++){const d=le(G.a,x,z);if(d>=r-.005)break;const e=.3,gx=le(G.a,x+e,z)-le(G.a,x-e,z),gz=le(G.a,x,z+e)-le(G.a,x,z-e),l=hyp(gx,gz);if(l<1e-4)break;const q=Math.min(r-d,1.5);x+=gx/l*q;z+=gz/l*q;}if(c.barra){const q=c.barra(T,x,z,r);if(q){x=q[0];z=q[1];}}pos.x=x+cx;pos.z=z+cz;};}
    {const _t=terrainAt;terrainAt=function(zn,x,z){if(zn!==Z)return _t(zn,x,z);const s=sala(),q=c.terra&&c.terra(s,x-cx,z-cz,T);return{name:'laje',speed:1,stam:1,noise:1.3,shelter:true,cold:.5,...q};};}
    /* cabe a câmera? entre o chão e o teto da grade, com folga; por cima de vão aberto ela passa */
    const cabe=(x,z,y)=>{const a=(x-G.x0)/G.h,b=(z-G.z0)/G.h;if(a<1||b<1||a>G.nx-2||b>G.nz-2)return false;const i=Math.round(a),j=Math.round(b);for(const o of[j*G.nx+i,(b|0)*G.nx+(a|0),(b|0)*G.nx+(a|0)+1,((b|0)+1)*G.nx+(a|0),((b|0)+1)*G.nx+(a|0)+1]){const q=G.ba[o],t=G.te[o];if(t-q<60||y!==undefined&&(y<q/100+.22||y>t/100-.25))return false;}return true;};
    (V8.camZ=V8.camZ||{})[Z]=(X,Q,h)=>!!G&&!cabe(X-cx,Q-cz,h);(V8.camTeto=V8.camTeto||{})[Z]=()=>200;
    const sala=T.sala=()=>T.O?T.O.onde(...eu()):'';Object.defineProperty(V8.camDist=V8.camDist||{},Z,{get:()=>(c.dist||{})[sala()]||5});
    /* o jogo não deixa a câmera abaixo do chão do ponto dela; sobre um vão o chão é o fundo */
    {const _f=floorYAt;floorYAt=function(zona,x,z){if(zona!==Z||!G)return _f(zona,x,z);const a=x-cx,b=z-cz;if(le(G.a,a,b)<-.5){const i=clamp(Math.round((a-G.x0)/G.h),0,G.nx-1),j=clamp(Math.round((b-G.z0)/G.h),0,G.nz-1),o=j*G.nx+i;if(G.te[o]-G.ba[o]>60)return Math.min(piso(a,b),G.ba[o]/100);}return piso(a,b);};}

    /* ================= A OBRA ================= */
    const raiz=T.raiz=new THREE.Group();raiz.name=Z;raiz.userData.keep=true;raiz.position.set(cx,0,cz);raiz.visible=false;let fase=0;
    const monta=T.monta=()=>{if(fase)return T.vem;fase=1;return T.vem=(async()=>{await fotosB();const A=await __pacote(Z+'-fundo'),buf=T.buf=await abre(A.obra);const O=await MM.obra(buf,FT,raiz,{folga:resp});O.base=4+new DataView(buf).getUint32(0,true);
      for(const k in O.MT){const m=O.MT[k],f=m.onBeforeCompile;/* o sol, a lua e o céu do jogo não entram aqui; a tocha de quem anda, sim */m.onBeforeCompile=(s,r)=>{f(s,r);s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_begin>',THREE.ShaderChunk.lights_fragment_begin.replace('#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )','#if 0'));};}
      T.PL=O.PL;T.O=O;grade();if(c.pronta)c.pronta(T,O);c.estado&&c.estado(T);raiz.visible=true;try{renderer.compile(raiz,camera,scene);}catch(e){}raiz.visible=player.zone===Z;})().catch(e=>{T.erro=e;console.error(Z,e);});};
    (V8.obras=V8.obras||[]).push({zona:Z,perto:()=>true,monta,pronta:()=>!!T.O||!!T.erro});

    /* ================= AR E LUZ ================= */
    const ceuD=C3(c.ceuD||0xa6c6cc),ceuT=C3(0xd9a070),ceuN=C3(0x6c88b8),cor=C3(0),amb=C3(0),key=C3(0),nev=C3((c.nev||0x0a1012));let kx=0,ky=1,kz=0;
    {const _u=updateSky;updateSky=function(dt){_u(dt);if(player.zone!==Z)return;const O=T.O,[x,z]=eu(),s=sala(),a=(c.ar||{})[s]||[.8,.0085],d=clamp(dayCycle.daylight??1,0,1),h=dayCycle.hour||12,por=clamp(1-Math.abs(h-18.1)/1.3,0,1)+clamp(1-Math.abs(h-6.3)/1,0,1);
      cor.copy(ceuN).multiplyScalar(.19).lerp(amb.copy(ceuD).lerp(ceuT,clamp(por,0,1)*.8),ss(0,.75,d));
      /* o corpo recebe a luz mais forte de perto, do lado de onde ela vem */let bx=0,by=1,bz=0,f=0;const y=P.g.position.y+1.2;if(O){const L=T.fogos=T.fogos||[...O.PL.chama,...(O.PL.luzes||[])].filter(q=>q[3]>=4);for(const q of L){const dx=q[0]-x,dy=q[1]-y,dz=q[2]-z,l2=dx*dx+dy*dy+dz*dz;if(l2>900)continue;const w=q[3]*O.fogo/(Math.pow(l2,.78)+2);f+=w;bx+=dx*w;by+=dy*w;bz+=dz*w;}}
      let dia=c.dia?c.dia(s,x,z,T):0,px=0,pz=0;if(O)for(const q of O.PL.fachos||[]){const r=hyp(x-q.x,z-q.z),w=2.4*(q.f||1)*ss(q.r*2.4,q.r*.6,r)+.25*ss(60,10,r);if(w>dia){dia=w;px=(q.x-x)*.03;pz=(q.z-z)*.03;}}
      const kf=Math.min(3.2,f*.9),kd=dia*(.15+.85*d);key.setHex(0xffb878).multiplyScalar(kf).add(amb.copy(cor).multiplyScalar(kd*1.6));const tot=kf+kd*1.6+1e-3;celestialLight.color.copy(key).multiplyScalar(1/tot);celestialLight.intensity=tot*.9;
      const L=hyp(bx,by,bz)||1,w=kd*1.6/tot,nx=mix(bx/L,px,w),ny=mix(Math.max(.25,by/L),1,w),nz=mix(bz/L,pz,w),kk=Math.min(1,dt*4);kx+=(nx-kx)*kk;ky+=(ny-ky)*kk;kz+=(nz-kz)*kk;celestialLight.position.set(player.pos.x+kx*30,P.g.position.y+ky*30,player.pos.z+kz*30);celestialLight.target.position.copy(P.g.position);celestialLight.target.updateMatrixWorld();
      hemi.color.copy(cor).multiplyScalar(.9).add(amb.setHex(c.chao||0x8a6a4a).multiplyScalar(.30+.25*Math.min(1,f)));hemi.groundColor.setHex(0x2c241c);hemi.intensity=a[0]*4*(.55+.3*Math.min(1,f));scene.fog.color.copy(nev);scene.background.copy(nev);scene.fog.density=a[1]*.8;renderer.toneMappingExposure=c.exp||1.4;V8.fireGain=1;if(O)O.U.uDens.value+=(a[1]-O.U.uDens.value)*Math.min(1,dt*1.5);if(c.luz)c.luz(T,cor,dt);};}
    {const _r=renderer.render;let lt=performance.now();renderer.render=function(s,k){if(s===scene&&k===camera&&player.zone===Z&&T.O&&!renderer.getRenderTarget()){const O=T.O,n=performance.now(),dt=Math.min(.1,(n-lt)/1000);lt=n;camera.updateMatrixWorld();O.mostra(...eu());O.passa(V8.pausa?0:dt,camera,1,cor);if(MM.espelho!==0)try{O.espelha(renderer,scene,camera,V8.renderCru);}catch(e){MM.espelho=0;console.warn('espelho',e);}}return _r.apply(this,arguments);};}

    /* ================= QUEM MORA LÁ ================= */
    const tira=e=>{if(!e)return;e.dead=true;e.gone=true;scene.remove(e.k.g);if(e.ring)scene.remove(e.ring);};
    const gente=T.gente=(x,z,o={})=>{const[a,b]=mu(x,z);return makeEnemy(Z,a,b,{hp:150,dmg:16,speed:2.3,aggro:13,souls:250,scale:1,...c.inim,...o});};
    const povoa=()=>{if(T.ronda.length&&T.diaR===gameDay)return;T.ronda.forEach(tira);T.ronda=[];T.diaR=gameDay;for(const[x,z,o]of c.posto||[])T.ronda.push(gente(x,z,o));};
    const H=c.chefe,some=T.some=m=>{tira(T.e);T.mais.forEach(tira);T.e=null;T.mais=[];T.fase=0;T.cd=15;if(T.O)T.O.fogo=1;c.volta&&c.volta(T);const b=document.getElementById('bossBar');if(b)b.style.opacity=0;if(m)flashPrompt(m);};
    const fim=()=>{const e=T.e;T.e=null;T.fase=0;T.fim=gameDay||1;if(T.O)T.O.fogo=1;T.mais.forEach(tira);T.mais=[];if(e)setTimeout(()=>tira(e),2500);H.fim&&H.fim(T);if(H.ultima)setTimeout(()=>showDialogue(H.nome,H.ultima),1200);c.estado&&c.estado(T);saveGame();};
    const acorda=T.acorda=()=>{if(T.fim||T.fase||T.cd>0)return;T.fase=1;T.e=gente(H.nasce[0],H.nasce[1],{hp:860,dmg:26,speed:2.15,aggro:40,souls:3000,boss:true,bossId:Z+'Chefe',name:H.nome,scale:1.22,...H.corpo,onDeath:fim});T.e.name=H.nome;T.e.state='chase';T.e.alert=3;showDialogue(H.nome,H.fala);if(typeof bellTone==='function')bellTone(H.sino||62,3,.35);camShake=Math.max(camShake,.3);H.comeca&&H.comeca(T);};

    /* ================= PORTAS ================= */
    const entra=T.entra=async(x,z,y)=>{flashPrompt(c.bafo||'O ar que sai de lá é frio.');await monta();if(!T.O||player.dead||player.zone!=='vila'||transitioning)return;teleport(Z,...mu(x,z),y);},sai=T.sai=(x,z,g=0)=>{const w=LU.mundo(x,z);teleport('vila',w.x,w.z,LU.yaw+g);};
    T.vai=(x=c.chega.x,z=c.chega.z,y=c.chega.y||0)=>{monta().then(()=>teleport(Z,...mu(x,z),y));};
    const X=T.X={E:(x,z,r,l,f,cond)=>addInteract(Z,...mu(x,z),r,l,f,cond?{cond}:{}),L:(t,x)=>()=>showDialogue(t,typeof x==='function'?x():x),F:(x,z,r,l,f,cond)=>{const w=LU.mundo(x,z);addInteract('vila',w.x,w.z,r,l,f,cond?{cond}:{});}};
    X.F(c.porta.at[0],c.porta.at[1],c.porta.r||2.8,'Entrar: '+c.nome,()=>entra(c.chega.x,c.chega.z,c.chega.y||0),c.porta.cond&&(()=>c.porta.cond(T)));
    X.E(c.chega.sx??c.chega.x,c.chega.sz??c.chega.z-1.2,2.2,c.chega.l||'Sair',()=>T.fase>0?flashPrompt('Não com ele de pé.'):sai(...c.porta.sai));
    if(H)X.E(H.at[0],H.at[1],H.r||2.8,H.rotulo,acorda,()=>!T.fim&&T.fase===0&&T.cd<=0);
    c.monta&&c.monta(T,X);

    /* nada de moita e graveto no terreiro */if(LU.perto){const f=V8.semCapim;V8.semCapim=(x,z)=>hyp(x-LU.X,z-LU.Z)<LU.R1&&LU.perto(x,z)<1.5||!!f&&f(x,z);}

    /* ================= A PORTA NO MUNDO ================= */
    const fora=T.fora=new THREE.Group();fora.name=Z+'-porta';fora.userData.keep=true;fora.position.set(LU.X,LU.A,LU.Z);fora.rotation.y=LU.yaw;fora.visible=false;scene.add(fora);fora.updateMatrixWorld(true);let fp=0;T.partes={};
    const FM={pedra:[.74,.74,.70],lisa:[.66,.66,.62],laje:[.8,.82,.8],tijolo:[.7,.6,.55],casca:[1.2,1.1,.95],ferro:[.4,.38,.37],rocha:[1.1,1.08,1.02],madeira:[1.25,1.1,.95],marmore:[1.15,1.1,1],telha:[.62,.50,.45],gelo:[.62,.86,.98],lodo:[.7,.7,.6],...c.porta.tons},FO={marmore:'lisa',telha:'tijoloc',gelo:'rocha',...c.porta.fotos};
    const montaF=()=>{if(fp)return;fp=1;(async()=>{await fotosA();const A=await __pacote(Z+'-porta'),buf=await abre(A.porta),dv=new DataView(buf),nj=dv.getUint32(0,true),cab=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,nj))),B=4+nj,MT={};if(cab.lotes.some(l=>l.m!=='breu'&&!FT[(FO[l.m]||l.m)+'-c']))await fotosB();
      const mat=k=>{if(MT[k])return MT[k];if(k==='breu'){const m=new THREE.MeshBasicMaterial({color:0x020303,fog:false});m.userData.v8a=true;return MT[k]=m;}const q=FO[k]||k,m=new THREE.MeshStandardMaterial({map:FT[q+'-c'],normalMap:FT[q+'-n'],roughness:k==='gelo'?.25:.95,metalness:0});m.color.setRGB(...(FM[k]||[1,1,1]));m.userData.v8a=true;const mv=k==='ferro'||k==='gelo'?0:c.porta.musgo??1,ne=c.porta.neve||0;
        m.onBeforeCompile=s=>{s.uniforms.uRu={value:V8.noiseTex};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aT;varying vec4 vT;varying vec3 vPw,vNw;').replace('#include <begin_vertex>','#include <begin_vertex>\nvT=aT;vPw=(modelMatrix*vec4(position,1.)).xyz;vNw=normalize(mat3(modelMatrix)*normal);');
          s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vT;varying vec3 vPw,vNw;uniform sampler2D uRu;').replace('#include <map_fragment>','#include <map_fragment>\n{vec3 n=normalize(vNw);vec2 p=abs(n.y)>.6?vPw.xz:abs(n.x)>.6?vPw.zy:vPw.xy;float a=texture2D(uRu,p*.05).r,b=texture2D(uRu,p*.21).r;diffuseColor.rgb*=(.5+vT.x)*(.72+.5*a);'+(mv?'float mu='+mv.toFixed(2)+'*smoothstep(.50,.78,a*.6+b*.35+.20*n.y+.16*(1.-vT.w));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.030,.042,.014),vec3(.090,.110,.034),b),mu*.88);':'')+(ne?'float nv=smoothstep(.45,.80,n.y+.4*(a-.5)+.2*(b-.5))*vT.w*'+ne.toFixed(2)+';diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.86,.92),clamp(nv,0.,1.));':'')+'diffuseColor.rgb*=mix('+(k==='casca'?'.75':'.35')+',1.,vT.w);}').replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=vT.w;reflectedLight.indirectSpecular*=vT.w;');};const ch='masmorra-fora-'+mv+'-'+ne+(k==='casca'?'c':'');m.customProgramCacheKey=()=>ch;return MT[k]=m;};
      for(const l of cab.lotes){const g=new THREE.BufferGeometry(),at=(K,o,k,nm)=>new THREE.BufferAttribute(new K(buf,B+o,l.n*k),k,nm);g.setAttribute('position',at(Int16Array,l.p,4,false));g.setAttribute('normal',at(Int8Array,l.no,4,true));g.setAttribute('uv',at(Int16Array,l.u,2,false));g.setAttribute('aT',at(Uint8Array,l.t,4,true));g.setIndex(new THREE.BufferAttribute(l.n>65535?new Uint32Array(buf,B+l.ix,l.i):new Uint16Array(buf,B+l.ix,l.i),1));const o=new THREE.Mesh(g,mat(l.m));o.scale.setScalar(.01);o.userData.keep=true;o.castShadow=l.m!=='breu';o.receiveShadow=true;(T.partes[l.s]=T.partes[l.s]||[]).push(o);fora.add(o);await resp();}
      for(const[x,y,z]of c.porta.fogo||[]){const l=new THREE.PointLight(0xff9a50,22,15,1.7);l.position.set(x,y+.25,z);l.userData.keep=true;fora.add(l);V8.regLuz&&V8.regLuz(l);}
      if((c.porta.fogo||[]).length){const F=MM.chamas(c.porta.fogo.map(p=>[...p.slice(0,3),11,'tocha']));fora.add(F.m);T.chamaF=F;}c.porta.pronta&&c.porta.pronta(T,fora,FT);fp=2;fora.updateMatrixWorld(true);})().catch(e=>{T.erroF=e;console.error(Z+' porta',e);fp=2;});};
    V8.obras.push({perto:(x,z)=>hyp(x-LU.X,z-LU.Z)<220,monta:montaF,pronta:()=>fp===2});
    /* o que barra lá fora: caixas [x0,x1,z0,z1] no referencial da porta */
    if(c.porta.barra){const Q=c.porta.barra,R=Math.max(...Q.flat().map(Math.abs))+4;const _c=collide;collide=function(pos,r,zona='vila'){_c(pos,r,zona);if(zona!=='vila'||Math.abs(pos.x-LU.X)>R*1.5||Math.abs(pos.z-LU.Z)>R*1.5)return;const q=LU.local(pos.x,pos.z);let x=q.x,z=q.z,m=0;for(const b of Q){const a=x-(b[0]-r),d=b[1]+r-x,e=z-(b[2]-r),f=b[3]+r-z;if(a<=0||d<=0||e<=0||f<=0)continue;const k=Math.min(a,d,e,f);m=1;if(k===a)x=b[0]-r;else if(k===d)x=b[1]+r;else if(k===e)z=b[2]-r;else z=b[3]+r;}if(m){const v=LU.mundo(x,z);pos.x=v.x;pos.z=v.z;}};}

    /* ================= TEMPO ================= */
    const lacos={},laco=(n,alvo,rate=1)=>{try{const A=lacos[n]||(lacos[n]={});if(!A.g){if(alvo<=.002||typeof audioCtx==='undefined'||!audioCtx||!realAudio.ready||!started)return;const b=realAudio.buffers[n]||realAudio.buffers[n+'1'];if(!b)return;A.g=audioCtx.createGain();A.g.gain.value=0;A.g.connect(ambMaster||audioCtx.destination);V8.fio(b,A.g,rate);}A.g.gain.setTargetAtTime(alvo,audioCtx.currentTime,.6);}catch(e){}};
    let ac=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const em=player.zone===Z,df=player.zone==='vila'?hyp(player.pos.x-LU.X,player.pos.z-LU.Z):1e9;if(!raiz.parent){scene.add(raiz);raiz.updateMatrixWorld(true);}raiz.visible=em&&!!T.O;fora.visible=df<(c.porta.longe||420);if(df<330&&!fp)montaF();if(fora.visible){if(T.chamaF)T.chamaF.passa(dt,camera);c.porta.passa&&c.porta.passa(T,dt);}
      if(em!==T.em){T.em=em;document.body.classList.toggle('emMasmorra',em);ac=1;}if(em&&!T.O&&!fase)monta();if(df<45&&!fase)monta();/* quem chega à porta já encontra a casa pronta */
      if((em||T.soa)&&(ac+=dt)>.25){ac=0;const S=em&&c.som?c.som(sala(),T):{};T.soa=em;for(const n of new Set([...Object.keys(S),...Object.keys(lacos)]))laco(n,(S[n]||[0])[0],(S[n]||[0,1])[1]||1);}
      if(T.cd>0)T.cd-=dt;if(!em){if(T.fase)some(null);return;}if(!T.O)return;povoa();c.passa&&c.passa(T,dt,X);
      if(T.fase>0){if(player.dead||H.area&&!H.area.includes(sala())){some(player.dead?null:H.larga||'Ele não sai de perto dali.');return;}const e=T.e;if(e&&T.fase===1&&e.hp/e.maxHp<=.5){T.fase=2;H.metade&&H.metade(T,gente);camShake=Math.max(camShake,.6);}H.luta&&H.luta(T,dt);}};

    /* ================= GUARDAR E CONSOLE ================= */
    {const _s=V8.saveExtra;V8.saveExtra=()=>({..._s(),[Z]:{fim:T.fim,aberta:T.aberta,v:T.v}});const _a=V8.applyExtra;V8.applyExtra=d=>{_a(d);const q=d&&d[Z]||{};T.fim=+q.fim||0;T.aberta=+q.aberta||0;T.v={...(q.v||{})};T.ronda.forEach(tira);T.ronda=[];if(T.fase)some(null);c.estado&&c.estado(T,1);};}
    {const K=V8.console;if(K&&K.C.teleport){const k0=K.C.teleport,_f=k0.f,_o=k0.op,SA={'':[c.chega.x,c.chega.z,c.chega.y||0],...c.tp},f=function(a){if(K.sem(a[0]||'')!==Z)return _f.apply(this,arguments);const n=K.sem(a[1]||'');K.fecha();if(n==='fora'){const w=LU.mundo(...(c.porta.longeAt||[2,26]));teleport('vila',w.x,w.z,LU.yaw+Math.PI);return;}const q=SA[n];if(!q){K.diz('Aqui: fora, '+Object.keys(SA).filter(Boolean).join(', ')+'.','e');return;}T.vai(...q);K.diz('→ '+c.nome);};for(const k in K.C)if(K.C[k].f===_f)K.C[k].f=f;const op=()=>[...(_o?_o():[]),Z];for(const k in K.C)if(K.C[k].op===_o)K.C[k].op=op;}}
    return T;};
}}
