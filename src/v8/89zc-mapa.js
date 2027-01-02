/* ---------- V8.89zc — O MAPA DO M: ILHA, REGIÃO E LOCAL ----------
   Três distâncias da mesma carta (89zb). Q e E trocam; a roda do mouse aproxima, e na ilha aproxima do ponto embaixo do cursor.
   Ilha: tudo. Região: 3,6 km em volta. Local: 380 m em volta, com as casas, os muros e as árvores como estão montados, em qualquer cidade.
   Antes, região e local só sabiam desenhar a vila antiga. Cada folha é desenhada aos poucos, por quadro, e guardada. */
mapa:{
  const C=V8.carta,I=V8.ilha,MP=V8.relevo,hyp=Math.hypot,clamp=V8.clamp;if(!C||!I||!MP){console.warn('mapa sem carta');break mapa;}
  const W=C.W,H=C.H,NIV=['provincia','global','regional'],NOME={provincia:'Ilha',global:'Região',regional:'Local'},ORC=11;
  const css=document.createElement('style');css.textContent=`
  body #map{background:radial-gradient(ellipse at 50% 50%,rgba(4,3,3,.6),rgba(4,3,3,.92))!important}
  body #map #mapPaper{width:min(94vw,calc(88vh * 1.6))!important;height:min(calc(94vw / 1.6),88vh)!important;background:#e4d5b1!important;border:0!important;border-radius:0!important;box-shadow:0 30px 80px rgba(0,0,0,.75)!important;transform:translateY(-1.4vh)}
  body #mapCv{cursor:crosshair}
  body #mapHint{bottom:-4.3vh!important;font:400 1.75vh Alegreya Sans,sans-serif!important;letter-spacing:.06em!important;text-transform:none!important;color:#aea493!important;text-shadow:0 1px 2px #000}
  body #mapHint b{font:400 1.8vh Cinzel,serif;letter-spacing:.14em;color:#8d8272;margin:0 .6vh}body #mapHint b.on{color:#efe6d3}
  body #mapHint kbd{display:inline-block;min-width:1.9vh;padding:.1vh .6vh;margin:0 .7vh;border:1px solid rgba(161,139,101,.55);font:600 1.45vh Alegreya Sans,sans-serif;color:#d8ccae}
  body #mapHint span{margin-left:2.6vh}`;document.head.appendChild(css);
  const cv=document.getElementById('mapCv');cv.width=W;cv.height=H;
  /* ---- o que a carta mostra ---- */
  const CID=[['aldermere','Aldermere',-60,-110],['ferrugal','Ferrugal'],['aurelia','Aurelia'],['derradeira','Derradeira'],['ukhumar','Ukhumar'],['salmoura','Salmoura','salmouraCais'],['hrafnvik','Hrafnvik'],['nevoeiro','Vila do\nNevoeiro'],['teropolitata','Leonathar'],['elysum','Morkberath'],['morviel','Anathelion'],/* Lumia flutua acima do nevoeiro e não tem lugar no chão: a carta a põe sobre as nuvens, ao largo do noroeste; se um dia ganhar lugar em PLACES, vale o lugar */['lumia','Lumia',{x:-7720,z:-4480}]];
  /* algumas cidades se registram depois deste arquivo: a lista é feita na hora de abrir o mapa */let cidades=[];const acha=()=>cidades=CID.map(([id,n,a,b])=>{if(typeof a==='number')return{id,n,x:a,z:b};const p=PLACES.find(q=>q.id===(typeof a==='string'?a:id));if(!p&&a&&a.x)return{id,n,x:a.x,z:a.z,ceu:1};return p&&{id,n,x:p.x,z:p.z,p:p.id};}).filter(Boolean);
  const REG=[['Dentes Brancos',-1900,-4750,1],['Mata sem Fundo',-3700,-1500,1],['Planície da Cinza',3950,-1500,1],['Vale Afogado',-3700,1750,1],['Brejo dos Devolvidos',-4400,2650],['Terra das Pedras em Pé',2700,1700],['Mata do Meio',-1900,900],['Dunas',6250,2050],['Baía de Hrafnvik',-700,-3950,0,1],['Baía de Seixo',600,3620,0,1],['Ilha da Caldeira',6050,1010]].map(a=>({n:a[0],x:a[1],z:a[2],g:a[3],mar:a[4]}));
  /* as terras de 16zs: nome menor na ilha, e cada uma com a sua folha no nível Região */const TN=V8.terrasNovas;if(TN)for(const t of TN.T)REG.push({n:t.n,x:t.rot[0],z:t.rot[1],p:1});
  const TIPO={fogo:'fogo',torre:'torre',igreja:'igreja',pico:'pico',ruina:'ruina'},limpo=n=>{n=n.replace(/^(a|o|as|os) (?=\S)/i,'');return n.charAt(0).toUpperCase()+n.slice(1);};
  const doCentro=new Set(CID.map(c=>typeof c[2]==='string'?c[2]:c[0]));
  /* de onde e para onde vai cada estrada, pelo nome dela */const FIM=n=>{const m=/^(.+?) a ([^,]+)/.exec(n);return n==='estrada da ponte'?['Aurelia','Anathelion']:n==='subida da caldeira'?['Aurelia','Anathelion']:m&&!/^trilha/.test(n)?[m[1],m[2]]:null;};
  let base=null;const dados=()=>{acha();if(base){base.cidades=cidades;return base;}const lin=(R,j=2)=>{const p=[];for(let i=0;i<=R.N;i+=j)p.push([R.PX[i],R.PZ[i]]);return p;},E=[];
    for(const[R,ate]of[[V8.sul,'Salmoura'],[V8.noroeste,'Ferrugal'],[V8.nordeste,'Aurelia'],[V8.oeste,'Derradeira'],[V8.sudeste,'Ukhumar']])if(R&&R.PX){/* a estrada começa na porta da cidade, não na praça velha */const p=lin(R).filter(q=>hyp(q[0]+60,q[1]+110)>280);if(p.length>2){const n=['Aldermere',ate];if(hyp(...p[0])>hyp(...p[p.length-1]))n.reverse();E.push({p,n});}}
    for(const T of I.TRI)E.push({p:Array.from({length:T.n},(_,i)=>[T.X[i],T.Z[i]]),t:T.larga||/caldeira/i.test(T.nome||'')/* é a estrada de Anathelion */?0:1,n:FIM(T.nome||'')});
    /* as cidades novas chegam à estrada por um ramal que está na planta delas */for(const c of[V8.teropolitata,V8.elysum])if(c&&c.P&&c.P.via)E.push({p:c.P.via.map(q=>[q[0]+c.P.O[0],q[1]+c.P.O[1]])});
    E.push({ponte:1,p:[[4420,-900],[5120,-760]]});
    if(V8.morviel&&V8.morviel.PL){const m=V8.morviel.PL.ESTRADA.L.map(q=>[q[0],q[1]]);E.push({p:m,pi:[[5700,-700],...m.slice(m.findIndex(q=>q[0]>5740))]/* na ilha, sem as curvas da subida */});}
    const rios=[];for(const R of V8.rios||[])rios.push({p:R.P,w:R.W[R.n>>1]*2});if(V8.rioAld)rios.push({p:V8.rioAld.P,w:44});
    const lagos=[];if(V8.sul&&V8.sul.LAGO){const L=V8.sul.LAGO,p=[];for(let i=0;i<72;i++){const a=i/72*2*Math.PI,q=1/(1+.035*Math.sin(a*5+1)+.02*Math.sin(a*11));p.push([L.x+Math.cos(a)*L.rx*q,L.z+Math.sin(a)*L.rz*q]);}lagos.push({p});}
    {const L=PLACES.find(p=>p.id==='lagoaRevelacao');if(L){/* a lagoa: a beira, tirada da própria água */const p=[],ag=(x,z)=>{const t=terrainAt('vila',x,z);return t&&(t.water||t.vadeia);};let cx=L.x,cz=L.z,ok=ag(cx,cz);for(let r=20;r<420&&!ok;r+=20)for(let a=0;a<24&&!ok;a++){const x=L.x+Math.cos(a/24*6.283)*r,z=L.z+Math.sin(a/24*6.283)*r;if(ag(x,z)){cx=x;cz=z;ok=true;}}
      if(ok){for(let n=0;n<4;n++){let sx=0,sz=0,c=0;for(let i=0;i<32;i++){const a=i/32*6.283;let r=0;while(r<420&&ag(cx+Math.cos(a)*(r+8),cz+Math.sin(a)*(r+8)))r+=8;sx+=Math.cos(a)*r;sz+=Math.sin(a)*r;c++;}cx+=sx/c;cz+=sz/c;}
        for(let i=0;i<64;i++){const a=i/64*6.283;let r=0;while(r<420&&ag(cx+Math.cos(a)*(r+5),cz+Math.sin(a)*(r+5)))r+=5;p.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r]);}lagos.push({p});}}}
    return base={costa:I.costa,alt:MP.alt,rios,lagos,estradas:E,cidades,regioes:REG};};
  /* ---- a folha de uma terra nova: o quadro que a contém, a divisa, os lugares e o rastro entre eles ---- */
  const QD=new Map(),quadro=n=>{let q=QD.get(n);if(q)return q;const t=TN.T.find(t=>t.n===n),G=V8.ilhaViva.terra,P=[...t.corta||[],...t.enche||[]],X=P.map(p=>p[0]),Z=P.map(p=>p[1]);let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let z=Math.min(...Z)-400;z<Math.max(...Z)+400;z+=80)for(let x=Math.min(...X)-400;x<Math.max(...X)+400;x+=80)if(I.costa(x,z)>0&&G(x,z)===n){a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,z);d=Math.max(d,z);}
    /* a folha tem moldura: sobra em volta, e mais em cima, por causa do título */q={t,cx:(a+b)/2,cz:(c+d)/2-(d-c)*.03,L:clamp(Math.max((b-a)*1.16,(d-c)*1.34*W/H),2400,5200)};QD.set(n,q);return q;};
  const terraNova=(x,z)=>{if(!TN||!V8.ilhaViva)return null;if(cidades.some(c=>!c.ceu&&hyp(c.x-x,c.z-z)<700))return null;const n=V8.ilhaViva.terra(x,z);return TN.T.some(t=>t.n===n)?n:null;};
  const daTerra=n=>{const t=quadro(n).t;return{qual:V8.ilhaViva.terra,dentro:(x,z)=>I.costa(x,z)>0&&V8.ilhaViva.terra(x,z)===n,figuras:TN.L.filter(q=>q.t===t.id).map(q=>({x:q.x,z:q.z,f:q.fig,n:knownPlaces.has(q.id)?limpo(q.n):''})),rumos:(TN.rumos||[]).filter(m=>m.t===t.id)};};
  const conhecidos=(longe)=>PLACES.filter(p=>knownPlaces.has(p.id)&&!doCentro.has(p.id)&&!(longe&&!/^(eu_|lagoaR|canalSal|caucao|frio_torre|dente_canino|dente_facho|nave_|claustro|ukhBaixo|hraf_dorso|frio_cimo)/.test(p.id))&&!cidades.some(c=>hyp(c.x-p.x,c.z-p.z)<(longe?420:230))).map(p=>({n:limpo(p.name),x:p.x,z:p.z,tn:TN&&p.id.startsWith('tn_')&&(TN.L.find(q=>q.id===p.id)||{}).t,t:TIPO[V8.lugarTipo&&V8.lugarTipo[p.id]]||'ponto'}));
  /* ---- onde se está: dentro de casa ou de caverna vale a última porta ---- */
  let fora=null,foco=null,ultimo='provincia';const aqui=()=>{if(player.zone==='vila')fora=[player.pos.x,player.pos.z];return fora;};
  const terra=(x,z)=>{const c=cidades.find(c=>!c.ceu&&hyp(c.x-x,c.z-z)<700);if(c)return c.n.replace('\n',' ');const n=V8.ilhaViva&&V8.ilhaViva.regiao&&V8.ilhaViva.regiao(x,z);return n||'Barathrum';};
  /* o local leva o nome do lugar em que se está, se não for uma cidade */
  const perto=(x,z)=>{if(cidades.some(c=>!c.ceu&&hyp(c.x-x,c.z-z)<330))return'';let m=150,n='';for(const p of PLACES){const d=hyp(p.x-x,p.z-z);if(d<m){m=d;n=p.name;}}return n&&n.replace(/^[oa]s? /,'');};
  /* ---- as folhas ---- */
  const PLT=/*@PLANTAS@*/{};/* {cidade:{x0,z0,sc}}: o quadro de cada planta desenhada; a folha está em dados/plantas */
  const folhas=new Map();let CT={},obra=null,atual=null;const ROSA=[W-210,H-240,W-50,H-50],TOPO=[700,40,1540,130];
  /* a cidade monta quando se chega perto: a folha tirada antes disso se refaz sozinha */
  const montada=c=>(V8.obras||[]).filter(o=>(o.zona||'vila')==='vila'&&o.perto(...c)).map(o=>o.pronta()?1:0).join('');
  const vista=(modo=mapMode)=>{if(modo==='global'&&foco&&foco.ceu)return{id:'ceu',k:'ceu',nome:'LUMIA',sub:'acima do nevoeiro',x0:1e7,z0:1e7,sc:1,tx:W/2,ty:112,titulo:TOPO,rosa:ROSA,c:[1e7,1e7]};
    const p=foco&&modo==='global'?foco:aqui()||[0,0];
    if(modo==='provincia')return{id:'ilha',k:'ilha|'+knownPlaces.size,nome:'BARATHRUM',x0:-9500,z0:-6350,sc:W/19000,tx:W/2,ty:H-62,titulo:[800,H-120,1440,H-20],rosa:[W-230,H-260,W-50,H-50]};
    /* a planta da cidade inteira, se ela foi escolhida no mapa */if(modo==='regional'&&foco&&foco.id&&PLT[foco.id])return{id:'planta',k:'planta|'+foco.id,nome:'',tx:W/2,ty:105,titulo:TOPO,rosa:ROSA,c:[foco[0],foco[1]],...PLT[foco.id]};
    if(modo==='global'&&!(foco&&foco.id)){const n=terraNova(...p);if(n){const q=quadro(n),f=TN.L.filter(l=>l.t===q.t.id),a=f.filter(l=>knownPlaces.has(l.id)).length,sc=W/q.L;return{id:'terra',k:'terra '+n+'|'+knownPlaces.size,nome:n,sub:a===f.length?'os '+a+' lugares achados':a?a+' de '+f.length+' lugares achados':'nenhum lugar achado ainda',x0:q.cx-q.L/2,z0:q.cz-q.L*H/W/2,sc,tx:W/2,ty:105,titulo:TOPO,rosa:ROSA,c:[q.cx,q.cz]};}}
    const local=modo==='regional',L=local?380:3600,lim=local?80:700;let c=CT[modo];if(!c||hyp(c[0]-p[0],c[1]-p[1])>lim)c=CT[modo]=[Math.round(p[0]),Math.round(p[1])];
    const sc=W/L;return{id:local?'local':'regiao',k:modo+c+(local?montada(c):'')+'|'+knownPlaces.size,nome:local&&perto(...c)||terra(...c),x0:c[0]-L/2,z0:c[1]-L*H/W/2,sc,tx:W/2,ty:105,titulo:TOPO,rosa:ROSA,c,alvo:local?'':(cidades.find(q=>!q.ceu&&hyp(q.x-c[0],q.z-c[1])<700)||{}).id};};
  /* o levantamento do local: uma vista de cima da cidade montada, num quadro só, com a altura no lugar da cor.
     Dela saem telhado, muro e copa como estão no jogo. O chão, o caminho e a água vêm do terreno. */
  const ALT=new THREE.ShaderMaterial({side:THREE.DoubleSide,blending:THREE.NoBlending,toneMapped:false,uniforms:{b:{value:0}},
    vertexShader:`varying float a;
#include <common>
#include <batching_pars_vertex>
#include <skinning_pars_vertex>
void main(){
#include <skinbase_vertex>
#include <begin_vertex>
#include <skinning_vertex>
vec4 p=vec4(transformed,1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;
#endif
p=modelMatrix*p;a=p.y;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader:'uniform float b;varying float a;void main(){float v=clamp((a-b)/300.,0.,.99999)*255.;float r=floor(v);v=(v-r)*255.;float g=floor(v);gl_FragColor=vec4(r/255.,g/255.,v-g,1.);}'}),CAMADA=30,VERDE=29,PEDRA=28,rocha=(o,m)=>m===V8.rockM||o.userData.tag==='rocha'||/^rocha|promont|penhasco|matac|pedregulho/i.test(o.name),verde=(o,m)=>m.alphaTest>0||m.alphaHash||o.userData.tag==='folhas'||/^arv:|folha|copa|ramo|agulha/i.test(o.name+' '+(m.name||''));
  const deCima=(v,nx,nz,c,py)=>{const rt=new THREE.WebGLRenderTarget(nx,nz,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter}),cam=new THREE.OrthographicCamera(-nx*c/2,nx*c/2,nz*c/2,-nz*c/2,1,400),px=new Uint8Array(nx*nz*4),base=py-110,CR=V8.cidadeRio,inteira=liga=>{if(CR&&CR.ok&&CR.escolhe){CR.tudo=liga;CR.escolhe();}};inteira(true);
    cam.position.set(v.x0+(nx-1)*c/2,py+130,v.z0+(nz-1)*c/2);cam.up.set(0,0,-1);cam.lookAt(cam.position.x,0,cam.position.z);cam.updateMatrixWorld();
    /* só o que é sólido entra: nada de céu, água, névoa, luz, gente ou bicho */
    const L=[],vai=o=>{if(!o.visible)return;if(o.isMesh&&!o.isSkinnedMesh&&o.geometry){const m=Array.isArray(o.material)?o.material[0]:o.material;if(m&&m.visible!==false&&!/^(serra|chaoLonge|chao|estrada|silhueta)$/.test(o.userData.tag||'')/* o relevo já vem do terreno; o de longe é grosseiro e passa por cima */&&!m.isShaderMaterial&&!m.transparent&&m.depthWrite!==false&&m.colorWrite!==false){const q=verde(o,m)?VERDE:rocha(o,m)?PEDRA:CAMADA;if(!(o.layers.mask>>>q&1)){o.layers.enable(q);L.push([o,q]);}}}for(const f of o.children)vai(f);};vai(scene);
    const o={t:renderer.getRenderTarget(),m:scene.overrideMaterial,b:scene.background,f:scene.onBeforeRender,s:renderer.shadowMap.autoUpdate,n:renderer.shadowMap.needsUpdate,c:renderer.getClearColor(new THREE.Color()).clone(),a:renderer.getClearAlpha(),q:renderer.autoClear};
    const passa=q=>{cam.layers.set(q);renderer.setRenderTarget(rt);renderer.clear();(V8.renderCru||renderer.render).call(renderer,scene,cam);renderer.readRenderTargetPixels(rt,0,0,nx,nz,px);const Y=new Float32Array(nx*nz);for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const k=((nz-1-j)*nx+i)*4;Y[j*nx+i]=px[k+3]?base+(px[k]+(px[k+1]+px[k+2]/255)/255)/255*300:-1e4;}return Y;};let Y,F,R;
    try{ALT.uniforms.b.value=base;scene.overrideMaterial=ALT;scene.background=null;scene.onBeforeRender=()=>{};renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=false;renderer.autoClear=true;renderer.setClearColor(0,0);Y=passa(CAMADA);F=passa(VERDE);R=passa(PEDRA);}
    finally{for(const[q,n]of L)q.layers.disable(n);inteira(false);scene.overrideMaterial=o.m;scene.background=o.b;scene.onBeforeRender=o.f;renderer.shadowMap.autoUpdate=o.s;renderer.shadowMap.needsUpdate=o.n;renderer.autoClear=o.q;renderer.setClearColor(o.c,o.a);renderer.setRenderTarget(o.t);rt.dispose();}
    M.pecas=L.length;return[Y,F,R];};
  function*mede(v){const c=.8,nx=Math.ceil(W/v.sc/c/2)*2+1,nz=Math.ceil(H/v.sc/c/2)*2+1,N=nx*nz,A={nx,nz,c,x0:v.x0,z0:v.z0,H:new Float32Array(N),T:new Uint8Array(N),U:new Float32Array(N),F:new Uint8Array(N)},CAM=/caminho|cal[çc]|laje|rua|estrada|pedra|t[áa]bua|ponte|batid|sirga|cais|seixo|assoalho|terra[çc]o|degrau|paralelo|madeira/i,PL=V8.cidadeRio&&V8.cidadeRio.ok&&V8.planta&&V8.planta.naVia?V8.planta:null,nm=new Map(),eh=n=>{let q=nm.get(n);if(q===undefined)nm.set(n,q=CAM.test(n||'')&&!/mata/i.test(n)?1:0);return q;};
    const t0=performance.now(),[Y,F,R]=deCima(v,nx,nz,c,groundH(...v.c));M.msCima=performance.now()-t0;yield;
    const meio=(F,j)=>{for(let i=1;i<nx;i+=2)F[j*nx+i]=(F[j*nx+i-1]+F[j*nx+i+1])/2;};
    for(let j=0;j<nz;j+=2){for(let i=0;i<nx;i+=2){const x=v.x0+i*c,z=v.z0+j*c,t=terrainAt('vila',x,z)||{};A.H[j*nx+i]=groundH(x,z);let w=t.water||t.vadeia?2:PL&&hyp(x,z)<330&&t.name!=='beira do rio'?(PL.naVia(x,z)>0||/laje|t[áa]bua|ponte/i.test(t.name||'')?1:0):eh(t.name);if(!w&&V8.leito){const l=V8.leito.de(x,z);if(l[1]&&l[0]<3)w=1;}for(let b=0;b<2&&j+b<nz;b++)for(let a=0;a<2&&i+a<nx;a++)A.T[(j+b)*nx+i+a]=w;if((i&31)===30)yield;}meio(A.H,j);}
    for(let j=1;j<nz;j+=2)for(let i=0;i<nx;i++)A.H[j*nx+i]=(A.H[(j-1)*nx+i]+A.H[(j+1)*nx+i])/2;
    for(let k=0;k<N;k++){A.U[k]=Y[k]<-9e3?0:Math.max(0,Y[k]-A.H[k]);if(R[k]>Y[k]&&R[k]-A.H[k]>1.7){A.F[k]=2;A.U[k]=R[k]-A.H[k];}}A.Y=Y;/* a folhagem é de quem estiver por cima */for(let k=0;k<N;k++)if(F[k]>Y[k]+.4&&F[k]-A.H[k]>1.7){A.F[k]=1;A.U[k]=F[k]-A.H[k];}return A;}
  const sinaisDe=v=>{const x1=v.x0+W/v.sc,z1=v.z0+H/v.sc,d=(x,z)=>x>v.x0&&z>v.z0&&x<x1&&z<z1,L=[],ja=(x,z,r)=>L.some(q=>hyp(q.x-x,q.z-z)<r);
    for(const p of PLACES)if(d(p.x,p.z)&&knownPlaces.has(p.id)&&!doCentro.has(p.id)&&!ja(p.x,p.z,5))L.push({t:TIPO[V8.lugarTipo&&V8.lugarTipo[p.id]]||'ponto',x:p.x,z:p.z,n:v.id==='local'&&p.name===v.nome?'':limpo(p.name)});/* o título já diz */
    for(const f of V8.fogueiras||[])if(d(f.x,f.z)&&!ja(f.x,f.z,14))L.push({t:'fogo',x:f.x,z:f.z,n:''});
    for(const q of V8.semGente&&V8.semGente.lojas||[])if(d(q[1],q[2])&&!ja(q[1],q[2],4))L.push({t:'ponto',x:q[1],z:q[2],n:typeof q[0]==='string'&&V8.LOJAS&&V8.LOJAS[q[0]]&&V8.LOJAS[q[0]].nome||''});
    for(const it of interactables){if(it.zone!=='vila'||it.used||!d(it.x,it.z)||ja(it.x,it.z,3))continue;const m=/^(?:Entrar|Abrir a porta)(?:\s*[—–-]\s*(.+))?/.exec(typeof it.label==='string'?it.label:'');if(m)L.push({t:'porta',x:it.x,z:it.z,n:m[1]?limpo(m[1]):''});}
    return L;};
  function*faz(v,g,f){if(v.id==='planta'){const i=new Image();let ok=0;i.onload=()=>ok=1;i.onerror=()=>ok=2;i.src='@DADOS@plantas/'+foco.id+'.jpg';while(!ok)yield 1;if(ok===2)throw new Error('falta a planta de '+foco.id);g.drawImage(i,0,0,W,H);return;}if(v.id==='local'){/* primeiro a folha com moldura e título; a tinta entra pronta */C.folha(g,v);yield;const G=mede(v);let r;while(!(r=G.next()).done)yield;const c=document.createElement('canvas');c.width=W;c.height=H;yield*C.planta(c.getContext('2d'),v,r.value,sinaisDe(v));f.c=c;}else if(v.id==='ceu')yield*C.celeste(g,v);else yield*C.pinta(g,v,{...dados(),...(v.id==='terra'?daTerra(v.nome):{}),regioes:REG.filter(q=>q.n!==v.nome),lugares:conhecidos(v.id==='ilha').filter(p=>!p.tn||v.id!=='terra'&&v.id!=='ilha'||v.id==='terra'&&p.tn!==quadro(v.nome).t.id)});}
  const pega=v=>{let f=folhas.get(v.k);if(f)return f;const pre=v.k.split('|')[0];for(const q of folhas.keys())if(q.split('|')[0]===pre||q!=='ilha'&&folhas.size>4&&!q.startsWith('ilha'))folhas.delete(q);
    const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle=C.PAP;g.fillRect(0,0,W,H);f={c,ms:0};f.G=faz(v,g,f);folhas.set(v.k,f);return f;};
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>folhas.clear());
  const dica=()=>{const h=document.getElementById('mapHint');if(!h)return;const t=V8.tecla?V8.tecla('mapa'):'M',s='<kbd>Q</kbd>'+NIV.map(n=>'<b class="'+(n===mapMode?'on':'')+'">'+NOME[n]+'</b>').join('·')+'<kbd>E</kbd><span>'+(mapMode==='provincia'?'roda do mouse sobre uma cidade ou região abre a folha dela':'roda do mouse '+(mapMode==='global'&&(foco&&PLT[foco.id])?'abre a planta da cidade':'aproxima'))+'</span><span>clique põe uma marca</span><span><kbd>'+t+'</kbd>fecha</span>';if(h.dataset.s!==s){h.dataset.s=s;h.innerHTML=s;}};
  drawMap=function(){if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}const v=atual=vista(),f=pega(v),g=cv.getContext('2d'),t=performance.now();
    if(f.G){const lim=v.id==='local'?24:ORC;try{for(;;){const n=f.G.next();if(n.done){f.G=null;f.pronta=performance.now();break;}if(n.value===1||performance.now()-t>lim)break;}}catch(e){f.G=null;M.erro=e.message;console.error('mapa',e);}f.ms+=performance.now()-t;}
    else if(v.id!=='local'&&v.id!=='planta'&&!(foco&&foco.id)&&aqui()){/* folha pronta na mesa: adianta a do local */const l=pega(vista('regional'));if(l.G)try{do{if(l.G.next().done){l.G=null;l.pronta=performance.now();break;}}while(performance.now()-t<8);}catch(e){l.G=null;M.erro=e.message;}l.ms+=performance.now()-t;}
    g.drawImage(f.c,0,0);const X=x=>(x-v.x0)*v.sc,Y=z=>(z-v.z0)*v.sc,s=t/1000,m=window.__marca;
    if(m){const x=X(m.x),y=Y(m.z);if(x>30&&y>30&&x<W-30&&y<H-30){g.lineCap='round';for(const[c,l]of[['#e4d5b1',11],[C.RED,5]]){g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.moveTo(x-12,y-12);g.lineTo(x+12,y+12);g.moveTo(x+12,y-12);g.lineTo(x-12,y+12);g.stroke();}}}
    const p=aqui();if(p){const x=X(p[0]),y=Y(p[1]);if(x>20&&y>20&&x<W-20&&y<H-20){g.save();g.translate(x,y);g.strokeStyle='rgba(140,43,29,.75)';g.lineWidth=2.6;g.beginPath();g.arc(0,0,33+Math.sin(s*3)*3,0,7);g.stroke();if(player.zone==='vila')g.rotate(Math.PI-camYaw);
      g.beginPath();g.moveTo(0,-23);g.lineTo(14,17);g.lineTo(0,8);g.lineTo(-14,17);g.closePath();g.lineJoin='round';g.lineWidth=8;g.strokeStyle='#efe3c4';g.stroke();g.fillStyle=C.RED;g.fill();g.lineWidth=2;g.strokeStyle=C.INK;g.stroke();g.restore();}}
    dica();};
  const _tm=toggleMap;toggleMap=function(f){if(f===false||f===undefined&&mapOpen){_tm(false);return;}foco=null;acha();for(const[k,q]of folhas)if(k.startsWith('regional')&&q.pronta&&performance.now()-q.pronta>45000)folhas.delete(k);/* a cidade monta ao chegar perto: o local não envelhece */mapMode=aqui()?ultimo:'provincia';_tm(true);mapMode=aqui()?ultimo:'provincia';drawMap();};
  const vai=n=>{if(n===mapMode)return;mapMode=ultimo=n;drawMap();if(V8.som)try{V8.som('pagina',player.pos.x,player.pos.z,{v:.2});}catch(e){}},nivel=d=>{const i=NIV.indexOf(mapMode)+d;if(i<1||i>2)foco=null;/* da região de uma cidade se vai à planta dela, e volta */vai(NIV[(NIV.indexOf(mapMode)+d+3)%3]);};
  addEventListener('keydown',e=>{if(!mapOpen||e.repeat)return;const d=e.code==='KeyQ'||e.code==='ArrowLeft'?-1:e.code==='KeyE'||e.code==='ArrowRight'?1:0;if(d){nivel(d);e.preventDefault();e.stopImmediatePropagation();}},true);
  const foca=c=>{foco=[c.x,c.z];foco.ceu=c.ceu;foco.id=c.id;CT.global=null;};
  const mundo=(nx,ny)=>atual?{x:atual.x0+(nx+.5)*W/atual.sc,z:atual.z0+(ny+.5)*H/atual.sc}:null;
  let tr=0;document.getElementById('map').addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();const t=performance.now();if(t-tr<350||Math.abs(e.deltaY)<4)return;tr=t;const i=NIV.indexOf(mapMode)+(e.deltaY<0?1:-1);if(i<0||i>2)return;
    if(mapMode==='provincia'){const r=cv.getBoundingClientRect(),q=mundo((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5);/* em cima de uma cidade, abre a folha dela */const c=q&&cidades.map(c=>[hyp(c.x-q.x,(c.z-(c.ceu?0:150))-q.z),c]).sort((a,b)=>a[0]-b[0])[0];if(c&&c[0]<(q&&terraNova(q.x,q.z)?430:750))foca(c[1]);else foco=q&&I.costa(q.x,q.z)>-900?[q.x,q.z]:null;}else if(mapMode==='global'&&i===2){/* sobre o retrato da cidade: a planta dela; no resto da folha, o local */const v=vista();if(!(foco&&foco.id)&&v.alvo&&PLT[v.alvo]){const r=cv.getBoundingClientRect(),q=mundo((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5),c=cidades.find(c=>c.id===v.alvo);if(q&&hyp(q.x-c.x,q.z-c.z+60)<480)foca(c);}}vai(NIV[i]);},{passive:false});
  /* a folha regional de uma cidade, centrada nela, de onde quer que se esteja */const cidade=id=>{acha();const c=cidades.find(c=>c.id===id);if(!c)return false;foca(c);mapMode=ultimo='global';if(mapOpen)drawMap();return c.n;};
  const M=V8.mapa={terra:n=>{acha();const q=TN&&TN.T.some(t=>t.n===n)&&quadro(n);if(!q)return false;const l=TN.L.find(l=>l.t===q.t.id&&terraNova(l.x,l.z)===n);foco=[l.x,l.z];CT.global=null;mapMode=ultimo='global';if(mapOpen)drawMap();return n;},mede,sinais:v=>sinaisDe(v),vista,nivel,mundo,dica,folhas,vai,cidade,planta:id=>{if(!cidade(id)||!PLT[id])return false;vai('regional');return true;},PLT,get cidades(){acha();return cidades.map(c=>c.id);},get lugares(){acha();return cidades;}};
}
