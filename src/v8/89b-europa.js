/* ---------- V8.60b — EUROPA ESQUECIDA: A OBRA ----------
   Cada lugar tem o seu pacote (assets/europa/*.bin), que só abre quando o jogador chega perto. A maior parte é pedra repetida,
   desenhada em cópias; de longe a pedra vira caixa simples. O chão, o passo e o esbarrão estão em 16v. */
{
  const E=V8.europa,V=(x,y,z)=>new THREE.Vector3(x,y,z),folga=()=>new Promise(r=>setTimeout(r,0)),FT={},MT=new Map(),D=E.dados={};let fp=null;
  const abreFoto=async(s,cor)=>{const i=new Image();i.src=/^data:/.test(s)?s:'data:image/jpeg;base64,'+s;await i.decode();const t=new THREE.Texture(i);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;if(cor)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t;};
  const fotos=async L=>{const P=await(fp||(fp=__pacote('europa-fotos')));for(const n of L)if(!FT[n]){FT[n]=[await abreFoto(P['f_'+n+'_c'],1),await abreFoto(P['f_'+n+'_n'],0)];await folga();}};
  /* a mesma conta de musgo, líquen e escorrido da prévia, com ruído lido de foto e uma leitura por pedra em vez de três */
  const material=([nome,o],sol)=>{const k=nome+JSON.stringify(o)+(sol?'s':'');if(MT.has(k))return MT.get(k);const{esc=1,tri=1,cor=[1,1,1],rug=.92,rel=1,musgo=0,liquen=0,escorre=.3,molha=0,sat=1,neve=0,lado,metal=0}=o,f=v=>(+v).toFixed(3),[c,n]=FT[nome];
    const m=new THREE.MeshStandardMaterial({roughness:rug,metalness:metal,vertexColors:!!sol,envMapIntensity:.7});if(lado)m.side=THREE.DoubleSide;m.userData.v8a=true;m.name='europa '+nome;
    m.onBeforeCompile=s=>{s.uniforms.tC={value:c};s.uniforms.tN={value:n};s.uniforms.nz={value:V8.noiseTex};
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vN;varying vec2 vQ;varying vec3 vOf;'+(tri?'':'\nattribute vec2 aUv;')).replace('#include <begin_vertex>',`#include <begin_vertex>
        {vec3 wn=objectNormal;vec4 wq=vec4(transformed,1.);vOf=vec3(0.);
        #ifdef USE_INSTANCING
          mat3 im=mat3(instanceMatrix);wn/=vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2]));wn=im*wn;wq=instanceMatrix*wq;vOf=fract(sin(vec3(dot(instanceMatrix[3].xyz,vec3(12.9,78.2,37.7)),dot(instanceMatrix[3].xyz,vec3(39.3,11.1,63.7)),dot(instanceMatrix[3].xyz,vec3(73.1,52.2,9.1))))*437.5);
        #endif
        vW=wq.xyz;vN=normalize(wn);vQ=${tri?'vec2(0.)':'aUv+vOf.xy'};}`);
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vN;varying vec2 vQ;varying vec3 vOf;uniform sampler2D tC,tN,nz;vec3 euN;float euB;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=2.55;').replace('#include <map_fragment>',`
        {${tri?`vec3 pw=vW/${f(esc)}+vOf*7.,an=abs(vN),gx=dFdx(vW)/${f(esc)},gy=dFdy(vW)/${f(esc)};vec2 q=pw.xz,a_=gx.xz,b_=gy.xz;int e=1;if(an.x>an.y&&an.x>=an.z){q=pw.zy;a_=gx.zy;b_=gy.zy;e=0;}else if(an.z>an.y){q=pw.xy;a_=gx.xy;b_=gy.xy;e=2;}
          vec3 t=textureGrad(tC,q,a_,b_).rgb;vec3 k=textureGrad(tN,q,a_,b_).xyz*2.-1.;euN=e==0?vec3(0.,k.y,k.x):e==1?vec3(k.x,0.,k.y):vec3(k.x,k.y,0.);`:`vec3 t=texture2D(tC,vQ).rgb;vec3 k=texture2D(tN,vQ).xyz*2.-1.;euN=k;`}
        vec2 r1=texture2D(nz,vec2(vW.x+vW.z*.31,vW.y+vW.z*.73)*.021).rg;float a=r1.r,b=texture2D(nz,vec2(vW.x-vW.y*.42,vW.z+vW.y*.61)*.115+.3).r,d=texture2D(nz,vec2((vW.x+vW.z)*.21,vW.y*.017)).r,up=vN.y;euB=b;
        vec3 q3=t;q3=mix(vec3(dot(q3,vec3(.3,.55,.15))),q3,${f(sat)})*vec3(${cor.map(f)});q3*=mix(.76,1.2,a)*mix(.86,1.13,b);q3*=1.-${f(escorre)}*(1.-abs(up))*smoothstep(.45,.85,d);float l=dot(q3,vec3(.3,.55,.15));
        ${liquen?`{float s1=texture2D(nz,vec2(vW.x+vW.y*.8,vW.z-vW.y*.55)*.42+.7).r,li=smoothstep(.60,.72,s1)*smoothstep(.35,.6,a);q3=mix(q3,mix(vec3(.42,.43,.36),vec3(.45,.34,.13),step(.62,b))*(.55+l*1.6),li*${f(liquen)});}`:''}
        ${musgo?`{float mu=smoothstep(.62,.30,b+(.34-up*.42)-${f(musgo*.34)});q3=mix(q3,vec3(.075,.088,.030)*(.5+l*3.2),mu*.88);}`:''}
        ${molha?`q3*=mix(1.,.46,${f(molha)}*smoothstep(.7,.3,b));`:''}${neve?`{float ne=smoothstep(.42,.68,up+(b-.5)*.55)*${f(neve)};q3=mix(q3,vec3(.70,.74,.80),ne);}`:''}
        diffuseColor.rgb*=q3*1.55;}`)
       .replace('#include <normal_fragment_maps>',tri?`{vec3 w=normalize(normalize(vN)*(gl_FrontFacing?1.:-1.)+${f(rel)}*euN);normal=normalize((viewMatrix*vec4(w,0.)).xyz);}`:`{vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vQ),s1=dFdy(vQ);vec3 N=normal,A=cross(q1,N),B=cross(N,q0),T=A*s0.x+B*s1.x,U=A*s0.y+B*s1.y;float dt=max(dot(T,T),dot(U,U)),es=dt==0.?0.:inversesqrt(dt);normal=normalize(T*(euN.x*${f(rel)}*es)+U*(euN.y*${f(rel)}*es)+N*euN.z);}`)
       .replace('#include <roughnessmap_fragment>',`float roughnessFactor=roughness;${molha?`roughnessFactor=mix(roughness,.34,${f(molha)}*smoothstep(.55,.3,euB));`:''}`);};
    m.customProgramCacheKey=()=>'europa'+k;MT.set(k,m);return m;};
  const MIUDO=/^(fio|fio2|colmo|malha|corda|peixe)$/,caixa=(()=>{let g=null;return()=>{if(g)return g;g=new THREE.BoxGeometry(.97,.97,.97);g.setAttribute('aUv',g.attributes.uv);return g;};})();
  async function monta(P){const t0=performance.now(),R=await __pacote('europa-'+P.id),s=atob(R.obra),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);await folga();
    const n0=new DataView(b.buffer).getUint32(0,true),J=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n0))),B=await new Response(new Blob([b.subarray(4+n0)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    await fotos([...new Set(J.mats.map(m=>m[0]))]);
    const raiz=new THREE.Group();raiz.name='europa '+P.id;raiz.position.set(P.x,J.y0,P.z);raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);P.raiz=raiz;P.pecas=[];P.notas=J.notas;P.agua=J.agua;P.y0=J.y0;
    /* onde a estrada manda, a peça desce ou sobe com o chão; em cima da estrada não fica peça */
    const dy=(x,z)=>E.peso(P,x,z)>.995?0:groundH(P.x+x,P.z+z)-E.alt(P,x,z),naVia=(x,z)=>E.peso(P,x,z)<.3&&E.via(P.x+x,P.z+z)<3.4;
    let o=0;const pega=(T,n)=>{const a=new T(B,o,n);o+=a.byteLength;o+=(4-o%4)%4;return a;},M4=new THREE.Matrix4(),p=V(0,0,0),q=new THREE.Quaternion(),e=V(0,0,0);let t1=performance.now(),tri=0;
    for(const c of J.cop){const K=pega(Int16Array,c.n*10),C=pega(Uint8Array,c.n*3),A=pega(Int16Array,c.v*3),N=pega(Int8Array,c.v*3),U=pega(Float32Array,c.v*2),I=pega(Uint16Array,c.i),g=new THREE.BufferGeometry(),X=new Float32Array(A.length);for(let i=0;i<A.length;i++)X[i]=A[i]/8000;
      g.setAttribute('position',new THREE.BufferAttribute(X,3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(N),3,true));g.setAttribute('aUv',new THREE.BufferAttribute(new Float32Array(U),2));g.setIndex(new THREE.BufferAttribute(new Uint16Array(I),1));
      const h=new THREE.InstancedMesh(g,material(J.mats[c.m]),c.n),cor=new Uint8Array(c.n*3);let k=0;for(let i=0;i<c.n;i++){const a=i*10;p.set(K[a]/300,K[a+1]/300,K[a+2]/300);if(naVia(p.x,p.z))continue;p.y+=dy(p.x,p.z);M4.compose(p,q.set(K[a+3]/32767,K[a+4]/32767,K[a+5]/32767,K[a+6]/32767),e.set(K[a+7]/2000,K[a+8]/2000,K[a+9]/2000)).toArray(h.instanceMatrix.array,k*16);cor.set(C.subarray(i*3,i*3+3),k*3);k++;}
      h.count=k;h.instanceColor=new THREE.InstancedBufferAttribute(cor,3,true);h.computeBoundingSphere();const mi=MIUDO.test(c.nome);h.castShadow=!mi&&!/^(barro|tl|ag)/.test(c.nome);h.receiveShadow=true;h.name=c.nome;h.userData.keep=true;raiz.add(h);tri+=k*c.i/3;P.pecas.push({o:h,mi,g,pedra:c.i===144&&!mi});if(performance.now()-t1>9){await folga();t1=performance.now();}}
    for(const c of J.sol){const A=pega(Int16Array,c.v*3),N=pega(Int8Array,c.v*4),U=pega(Float32Array,c.v*2),C=pega(Uint8Array,c.v*4),I=pega(Uint32Array,c.i),g=new THREE.BufferGeometry(),X=new Float32Array(A.length);for(let i=0;i<c.v;i++){const x=A[i*3]/300,z=A[i*3+2]/300;X[i*3]=x;X[i*3+1]=A[i*3+1]/300+dy(x,z);X[i*3+2]=z;}
      g.setAttribute('position',new THREE.BufferAttribute(X,3));g.setAttribute('normal',new THREE.BufferAttribute(new Int8Array(N),4,true));g.setAttribute('aUv',new THREE.BufferAttribute(new Float32Array(U),2));g.setAttribute('color',new THREE.BufferAttribute(new Uint8Array(C),4,true));g.setIndex(new THREE.BufferAttribute(new Uint32Array(I),1));g.computeBoundingSphere();
      const h=new THREE.Mesh(g,material(J.mats[c.m],1));h.castShadow=h.receiveShadow=true;h.name='solto '+J.mats[c.m][0];h.userData.keep=true;raiz.add(h);tri+=c.i/3;P.pecas.push({o:h});await folga();t1=performance.now();}
    if(E.POCA[P.id]!==undefined)poca(P);P.G=J.G;P.CEL=J.CEL;P.GW=J.W;P.gr=new Uint8Array(pega(Uint8Array,J.W*J.W));await V8.aquece(raiz);P.ok=1;D[P.id]={ms:Math.round(performance.now()-t0),tri:Math.round(tri),pecas:P.pecas.length};}
  /* água do brejo: um disco no nível das poças; a terra mais alta o recorta. As do lago de Salmoura já têm a água do jogo */
  const uV={value:0},poca=P=>{const m=new THREE.MeshStandardMaterial({color:0x17120b,roughness:.14,transparent:true,opacity:.93,envMapIntensity:.7});m.userData.v8a=true;m.onBeforeCompile=s=>{s.uniforms.tV=uV;s.uniforms.nz={value:V8.noiseTex};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float tV;uniform sampler2D nz;varying vec3 vW;').replace('#include <normal_fragment_maps>','{vec2 p=vW.xz*.09+tV*.006,e=vec2(.012,0.);float a=texture2D(nz,p).r;vec2 g=vec2(texture2D(nz,p+e.xy).r-a,texture2D(nz,p+e.yx).r-a);normal=normalize(normal+(viewMatrix*vec4(-g.x,0.,-g.y,0.)).xyz*.5*exp(length(vViewPosition)*-.02));}');};m.customProgramCacheKey=()=>'europaPoca';
    const o=new THREE.Mesh(new THREE.CircleGeometry(E.POCAR&&E.POCAR[P.id]||33,48).rotateX(-Math.PI/2),m);o.position.y=E.POCA[P.id];o.receiveShadow=true;o.renderOrder=2;o.userData.keep=true;P.raiz.add(o);};
  E.monta=P=>P.vai||(P.vai=monta(P).catch(e=>{console.error('Europa esquecida: '+P.id,e);P.erro=String(e&&e.stack||e);}));
  /* ---- nome, e o que se lê ---- */
  const NOME={torre:'Torre do Sino Torto',horreos:'Aldeia dos Celeiros Altos',oratorio:'Capela do Barco Virado',lacustre:'Povoado da Estaca Baixa',turfa:'Estrada de Tábua',casaturfa:'Casa da Fumaça Baixa',anel:'O Anel Vazio',igreja:'Igreja do Machado',kulla:'Kulla dos Dremi',stecci:'Campo dos Sem-Povo',
    torrec:'Torre dos Corvos',celas:'Celas da Ilhota',cruz:'Cruz das Três Estradas',broch:'Torre Sem Porta',espelho:'Pedra do Espelho',filas:'As Filas e o Corredor',colunas:'Igreja das Colunas Emprestadas',cisterna:'Aldeia da Cisterna',estaca:'Morro da Estaca',pavilhao:'Pavilhão do Rei Nenhum',debaixo:'Aldeia Debaixo da Pedra',ermida:'Ermida dos Dois Lados',
    torrep:'Torre Partida',garran:'Anel dos Garran',banidos:'Ilha dos Banidos',laje:'A Laje',patio:'Pátio dos Mortos',juizo:'Parede do Juízo',salina:'Salina do Fundo',desertor:'Degraus do Desertor',sede:'Celas do Vale da Sede',cavaleiro:'O Cavaleiro',cavada:'Cidade Cavada',cincotorres:'As Cinco Torres',tora:'Aldeia da Tora',gadofora:'Igreja do Gado Fora',imposto:'Praça do Imposto',
    janelas:'Encosta das Janelas',rocha:'Rocha do Império',ferrolhos:'Aldeia dos Treze Ferrolhos',cones:'Fazenda dos Cones',cai:'Aldeia que Cai',hortafria:'Mosteiro da Horta Fria'};
  /* x, z, alcance, convite, título, texto */
  const LER={
    torre:[[9.4,7.6,2.6,'Ler a cruz','A cruz alta','Quatro cenas. Os três que trouxeram o sino. O ano da febre. Dois homens jurando. Um cavaleiro que vai embora.'],
      [4,9.9,2.2,'Olhar a cova','Cova aberta','Mais uma do mesmo lado da torre. Foi assim que ela começou a pender.'],
      [-2.9,4.0,2.4,'Olhar a porta','Porta alta','A porta fica a quatro metros e meio do chão. Quem sobe primeiro puxa a escada.']],
    horreos:[[11.6,3.4,2.4,'Ler o nome riscado','Celeiro sem dono','Riscaram o nome na trave. O grão continua lá dentro, e ninguém da aldeia chega perto.'],
      [-6.3,10.4,2.4,'Olhar o cruzeiro','A cruz da encruzilhada','Tocos de vela no degrau. De um lado, um homem de braços abertos. Do outro, uma mulher de mãos juntas.'],
      [-3.0,-6.0,2.2,'Olhar os pilares','Roda de pedra','Cada pilar tem uma roda de pedra em cima. O rato sobe até ali e volta.']],
    oratorio:[[-4.4,1.6,2.4,'Olhar a porta','Pedra sem cal','Cada pedra foi trazida por um barco. A de cima falta: é do barco que não voltou.'],
      [-3.2,-6.2,2.8,'Olhar os remos','Remos de pé','Remo no lugar de lápide. O lago não devolveu quem remava.']],
    lacustre:[[12.6,1.5,3,'Olhar a rua','Rua de tronco','A rua dá a volta e termina onde começa, para ninguém ser o último.']],
    turfa:[[7.2,-.4,2.6,'Olhar o corte','O homem da turfa','A turfa guardou a roupa e o rosto. A corda no pescoço é nova demais para ele.'],
      [1.0,7.5,2.4,'Olhar as tábuas','Tábua sobre lama','Carvalho rachado, posto por gente que já não passa aqui. Fora dela, o pé afunda.']],
    casaturfa:[[1.35,6.0,2.2,'Olhar a porta','A casa baixa','Pedra embaixo, turfa em cima, capim no telhado. A fumaça sai devagar e fica.'],
      [8.6,9.0,2.8,'Contar as ovelhas','O curral','O marido saiu para contar as ovelhas. Eram cinco.']],
    anel:[[-13.6,10.0,3,'Olhar o chão','Pregos de barco','Pregos no capim, catorze, na linha de uma casa que não está mais aqui. Ninguém os arrancou à pressa.'],
      [0,58,3,'Olhar a porta','Uma das quatro','As quatro portas são iguais. Coube um exército aqui dentro, e não há osso, nem cinza, nem ferro.']],
    igreja:[[-9.4,.8,2.4,'Olhar o encaixe','A igreja de madeira','Proibiram pedra ao povo da mata. Fizeram em madeira a torre mais alta do vale, sem um prego.'],
      [-9.0,-9.8,2.8,'Olhar as cruzes','O cemitério','Cada cruz tem o ofício do morto. A mais nova tem um machado, e o nome ainda está por entalhar.']],
    kulla:[[1.2,7.6,2.4,'Olhar a janela','A torre dos Dremi','Janelas de um palmo. Os homens da casa não saem de dia há dois anos.'],
      [11.2,12.6,2.8,'Olhar a horta','A horta','As mulheres lavram e carregam a água. Ninguém atira em quem lavra. Ainda.']],
    stecci:[[1.35,3.0,2.2,'Olhar a mão','A mão erguida','A palma aberta tem o tamanho da minha. Não sei se chama ou se manda parar.'],
      [3.4,.4,2.2,'Olhar a roda','A roda','Seis pessoas de mãos dadas. Um povo inteiro enterrado, e nenhuma casa dele em toda a ilha.'],
      [7.4,3.4,2.2,'Olhar a pedra virada','A pedra do lado errado','Todas olham para o mesmo lado. Esta foi virada.']],
    /* terceira leva (31/12/2026) */
    torrec:[[-2.5,3.5,2.4,'Olhar a escada','Escada de gelo','A escada está presa com corda nova. Alguém sobe uma vez por mês, conta os corvos e desce sem dizer o número.'],
      [0,6.2,2.8,'Olhar o alto','A coroa dos corvos','Os corvos guardam lá em cima o que acham: anel, chave, moeda. Quem mexe no ninho desce arranhado.']],
    celas:[[6.0,-3.5,2.2,'Olhar a porta murada','A cela fechada','A porta foi murada por fora, com pedra miúda e cuidado. De dentro, alguém pediu que fosse assim.'],
      [9.9,-4.3,2.4,'Ler a parede','A parede dos nomes','Uma linha por barco que não voltou. Alguns nomes foram riscados de novo, por cima, para não apagarem.']],
    cruz:[[2.5,1.0,2.6,'Ler as faces','Três povos','Três faces contam três povos fazendo as pazes, e cada braço aponta uma estrada. A quarta face está lisa, e ninguém diz de quem é.']],
    broch:[[-2.7,-7.8,2.4,'Olhar a entrada','Meio metro','Para entrar é preciso passar de joelhos e de cabeça baixa. Quem fez sabia de quem fugia, e não deixou escrito.'],
      [-11,-9.5,2.6,'Olhar o varal','Peixe seco','Peixe aberto ao vento e fogo baixo embaixo. Neste inverno é uma família de Hrafnvik; no outro, foi a loba.']],
    espelho:[[-.8,-1.4,2.2,'Olhar a pedra','A Pedra do Espelho','Um bicho que não existe na ilha, uma árvore de raiz para cima e um espelho virado para o mar. Os pastores não encostam.']],
    filas:[[9.2,-19.7,2.6,'Olhar a soleira','A árvore deitada','Na pedra da soleira, uma árvore deitada e catorze riscos. O pastor conta as pedras uma vez por ano, e a conta sobe.'],
      [-14,10,2.6,'Contar as pedras','As filas','Você conta uma fila inteira. Na volta, dá uma pedra a mais.']],
    colunas:[[1.4,5.4,2.4,'Ler a porta','O nome de cabeça para baixo','Um nome imperial, de cabeça para baixo, sobre a porta. Ninguém aqui sabe ler, e todos sabem que está errado.'],
      [6.5,14,2.6,'Olhar as colunas','A pedreira','As colunas esperam no capim. A igreja também é pedreira: cada conserto leva um pedaço do império.']],
    cisterna:[[6.2,.2,2.2,'Ler a tábua','A tábua da água','Um risco por balde, por casa. Dezessete colunas. A décima oitava está em branco.']],
    estaca:[[0,3.2,2.4,'Olhar o fogo','Fogo de caçador','Cinza de ontem e osso de lebre. Quem acampa aqui vigia o brejo e não dorme de costas para ele.']],
    pavilhao:[[-1.2,-2.2,2.4,'Olhar o trono','O trono','Um trono de pedra virado para as duas estradas. Não há porta de palácio nem lugar de guarda. Fizeram para olhar.'],
      [4.8,-.4,2.4,'Olhar o feno','O feno','Um pastor guarda feno embaixo. A vila diz que o de cima é de Aurelia, e Aurelia diz que é da vila.']],
    debaixo:[[.9,4.9,2.2,'Olhar o palito','O palito partido','Medem com um palito se a pedra desce. O palito está partido no meio, e ninguém quis pôr outro.']],
    ermida:[[-1.5,4.8,2.4,'Olhar a porta','Duas fechaduras','Metade do arco de um jeito, metade de outro. Cada povo guarda uma chave; o casal guarda as duas.'],
      [4.5,9.5,2.2,'Olhar o poço','A água','O balde está sempre cheio. Ninguém pergunta de onde você vem.']],
    /* segunda leva (31/12/2026) */
    torrep:[[1.5,-2.5,2.6,'Olhar o toco','O toco','Cinza de fogo e uma manta dobrada. Quem dorme aqui foge de alguém, e escolheu o único lugar de onde se vê a estrada inteira.'],
      [16.5,14.5,2.8,'Olhar o sino','O sino debaixo da pedra','Só a boca aparece, verde. Quando venta forte, ele toca uma vez, debaixo da torre que caiu em cima dele.']],
    garran:[[-7.7,-19.5,3,'Olhar a soleira','A soleira','Todos pisam a laje da entrada. Embaixo está o vizinho a quem o avô fechou o portão numa noite de lobo.']],
    banidos:[[-14,0,2.8,'Olhar a passarela','O vão','Falta um pedaço da passarela, de propósito, e uma tábua está solta. Quem mora na ilha sabe onde pisar. Quem vem atrás, não.']],
    laje:[[-8,5.6,2.4,'Olhar a fenda','O poço da fenda','A água fica escondida numa rachadura da pedra. Só acha quem já sabe, ou quem segue os panos.'],
      [3,-1,2.8,'Olhar o portal','Mais velho que a estrada','Três pedras de pé e uma deitada por cima. Ninguém lembra quem fez, e todo mundo desvia a estrada dele.']],
    patio:[[2.4,13.3,3,'Olhar o arco','A vila mudou','A vila se mudou para perto da estrada. Os mortos ficaram aqui, e alguém ainda escreve o nome deles nas caixas.']],
    janelas:[[4,6,4,'Olhar o lago','As casas de baixo','As pontas dos telhados ainda aparecem na água. Cada casa aqui em cima tem uma janela fechada com cal, virada para elas.']],
    rocha:[[-64,-2,3.5,'Olhar a subida','A Rocha do Império','Uma passagem só, setenta e tantos degraus e uma porta lá no alto. O comandante ainda guarda o selo de um império que acabou sem ninguém avisar.']],
    ferrolhos:[[0,22,3,'Contar os ferrolhos','O portão de carvalho','Treze línguas de ferro, treze famílias, treze chaves. Doze ainda estão aqui.']],
    cones:[[13,-5,3,'Olhar o cone caído','A casa que deixou de existir','Tiraram a pedra-chave antes do fiscal chegar. Sem argamassa, a casa virou monte de pedra, e monte de pedra não paga imposto.']],
    cai:[[0,-9.5,3,'Olhar a fenda','A corda da borda','Estacas e corda onde o chão já rachou. Até aqui ainda se pisa. Depois da corda fica a casa do próximo inverno.']],
    hortafria:[[-5.4,2.9,3,'Ler a porta','A regra da casa','Quem se abriga paga em silêncio, trabalho e confissão. A confissão é escrita, e o livro fica do lado de dentro.']],
    juizo:[[-9.4,-3.4,3.5,'Olhar a fachada','O Juízo','A árvore no alto julga, o rio de fogo desce. No meio dos condenados, três rostos de Aurelia cobertos de cal, cada vez de um tom.']],
    salina:[[0,-11,3,'Olhar a boca','A boca da salina','Lá dentro, numa capela cavada no sal, o turno de sessenta anos atrás ainda está sentado. O sal não deixa apodrecer.']],
    desertor:[[1.2,18,3,'Olhar a cancela','O pedágio','A cancela ainda fecha a estrada. O pano vermelho era bandeira; agora é só pano.'],
      [-1,-24,3,'Olhar o posto','O último','Braseiro, tábua de dormir, a lança encostada. Um ainda monta guarda lá em cima, para um reino que já acabou.']],
    sede:[[5,-6,3,'Olhar os potes','Onde pinga','Potes de barro onde pinga a água do paredão. Ao anoitecer as escadas sobem, e quem ficou embaixo dorme com os potes.']],
    cavaleiro:[[0,-6,4,'Olhar o paredão','O Cavaleiro','Lá no alto, um homem a cavalo ergue um galho de três pontas, com o cão na frente e um corvo em cima. O rosto foi tirado a talhadeira.']],
    cavada:[[0,-2,4,'Olhar o paredão','A cidade cavada','Cinco andares abertos na pedra. Metade da frente caiu num tremor. Em cada andar mora um tipo de gente, e nenhum desce.']],
    cincotorres:[[-7.4,11.5,2.6,'Olhar a porta murada','A quinta torre','A porta foi murada. Quem morre no inverno espera lá em cima até o degelo, quando a terra amolece para a cova.']],
    tora:[[0,4,2.8,'Olhar a casa queimada','A casa do meio','A casa do meio queimou e nunca foi refeita. Quem começou o fogo dorme ali, debaixo de uma lona, e toca o sino quando vê fumaça.']],
    gadofora:[[22,-7.1,3,'Olhar o curral','O gado fora','Na planície não há onde esconder. A gente entra na igreja; o gado fica no curral de varas, e o ladrão sabe.']],
    imposto:[[2.5,0,2.8,'Olhar o peso','O peso público','Quarenta lotes riscados no chão e vinte casas em pé. A cidade grande cobra pelos quarenta.']]};
  for(const P of E.L){const q={id:'eu_'+P.id,name:NOME[P.id],x:P.x,z:P.z,r:34};PLACES.push(q);V8.lugarTipo[q.id]=['torre','kulla','torrec','broch','pavilhao','torrep','cincotorres','rocha'].includes(P.id)?'torre':['igreja','oratorio','colunas','ermida','celas','juizo','gadofora','patio','ferrolhos','hortafria'].includes(P.id)?'igreja':'fogo';V8.lugaresBussola.push({id:q.id,x:q.x,z:q.z});
    for(const[x,z,r,t,h,s]of LER[P.id]||[])addInteract('vila',P.x+x,P.z+z,r,t,()=>{if(!(E.acha&&E.acha(P.id,t,h,s)))showDialogue(h,s);});}
  /* ---- a obra entra quando se chega perto ---- */
  const VER={torre:900};(V8.obras=V8.obras||[]).push({perto:(x,z)=>E.L.some(P=>Math.hypot(x-P.x,z-P.z)<90),monta:()=>Promise.all(E.L.filter(P=>Math.hypot(player.pos.x-P.x,player.pos.z-P.z)<90).map(E.monta)),pronta:()=>E.L.every(P=>P.ok||P.erro||Math.hypot(player.pos.x-P.x,player.pos.z-P.z)>=90)});
  let un=0;const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);uV.value+=dt;un-=dt;if(un>0)return;un=.4;const na=player.zone==='vila',c=camera.position;
    for(const P of E.L){const d=Math.hypot(c.x-P.x,c.z-P.z),ver=VER[P.id]||560;if(na&&!P.vai&&d<ver)E.monta(P);if(!P.ok)continue;const v=na&&d<ver;P.raiz.visible=v;if(!v)continue;const longe=d>62;if(P.lg===longe)continue;P.lg=longe;for(const q of P.pecas){if(q.mi)q.o.visible=!longe;if(q.pedra)q.o.geometry=longe?caixa():q.g;}}};
}
