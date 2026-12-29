/* ---------- V8.88w2 — VILA DO NEVOEIRO: PORTAS ADENTRO ----------
   Igreja, scriptorium, Torre dos Livros, salão e quarto da estalagem. Zona própria sob a ilha, assada uma vez da prévia
   (previas/nevoeiro-mosteiro/salas/assar.html) e aberta com as fotos e os materiais da vila (88w). Os livros estão em 88w1.
   O canal 0 da luz assada é o fogo; o canal 1 é o dia que entra pelas janelas e segue a hora. */
{
  const N=V8.nevoeiro,PL=N.P,FE=V8.ferrugal,{ss,mix,clamp}=V8,hyp=Math.hypot,PI=Math.PI,abs=Math.abs,Z='salasnevoeiro',cx=1900,cz=-420,fy=-60;
  /* o = origem na obra, c = caixa, d = lado de dentro da porta, y = para onde se olha ao entrar, t = teto da câmera, k = distância dela */
  const S={
    igreja:{o:[0,0],c:[-14,14,-24.2,23.6],d:[0,20.6],y:PI,t:5.2,k:4.6,n:'Igreja dos Escribas',sub:'copie o que ouviu, não o que entendeu'},
    scriptorium:{o:[40,-10],c:[-13.4,13.4,-3.8,3.8],d:[-11.6,0],y:PI/2,t:3.7,k:3.4,n:'O Scriptorium',sub:'catorze mesas, uma janela para cada uma'},
    torre:{o:[40,14],c:[-5.1,5.1,-5.1,5.1],d:[0,3.95],y:PI,t:4.0,k:2.7,n:'Torre dos Livros',sub:'aqui não se acende vela solta'},
    salao:{o:[70,-10],c:[-8.3,8.3,-4,4],d:[-1.5,2.7],y:PI,t:3.0,k:3.3,n:'Estalagem da Passagem',sub:'sopa, cama e nenhuma pergunta'},
    quarto:{o:[70,12],c:[-2.7,2.7,-2.4,2.4],d:[-1.5,1.35],y:PI,t:2.45,k:2.6,n:'Um quarto na estalagem',sub:'o do fim do corredor, sobre o arco'}};
  ZONES[Z]={name:'Mosteiro dos Escribas',sub:'',fy,cx,cz};wallsByZone[Z]=[];V8_TELAS.fotos[Z]=V8_TELAS.fotos.nevoeiro;
  const em=(k,x,z)=>[cx+S[k].o[0]+x,cz+S[k].o[1]+z],loc=(s,x,z)=>[x-cx-s.o[0],z-cz-s.o[1]];
  const onde=(X,Y)=>{for(const k in S){const s=S[k],[x,z]=loc(s,X,Y);if(x>s.c[0]-.8&&x<s.c[1]+.8&&z>s.c[2]-.8&&z<s.c[3]+.8)return k;}return null;},sala=()=>onde(player.pos.x,player.pos.z);
  /* ================= A TORRE ================= dois lances de caracol e duas galerias no mesmo lugar do mapa: a altura é estado.
     k = andar; na escada, t = volta acumulada (0 no térreo, 2π no primeiro, 4π no segundo). A porta e as pontes ficam em +z */
  const T={k:0,esc:false,t:0,ar:0,rr:3.95,y:0,h:4.4},wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
  const MESAS=[[3.2*Math.cos(PI/2+1.9),3.2*Math.sin(PI/2+1.9)],[3.2*Math.cos(PI/2-1.9),3.2*Math.sin(PI/2-1.9)]];
  const torre=(pos,eu)=>{const s=S.torre;let[x,z]=loc(s,pos.x,pos.z),r=hyp(x,z)||.01,a=wrap(Math.atan2(z,x)-PI/2);const poe=()=>{const g=a+PI/2;pos.x=cx+s.o[0]+Math.cos(g)*r;pos.z=cz+s.o[1]+Math.sin(g)*r;};
    if(!eu){r=clamp(r,1.7,4.05);poe();return;}
    if(T.esc){let d=wrap(a-T.ar);T.t+=d;const p=Math.round(T.t/(2*PI)),q=T.t-p*2*PI,ponte=abs(q)<.5;if(T.t<-.12){T.esc=false;T.k=0;T.t=0;}else{if(T.t>4*PI+.12){T.t=4*PI+.12;a=.12;}r=Math.max(r,.42);if(!ponte)r=Math.min(r,.98);else if(r>1.3){T.esc=false;T.k=p;}T.y=clamp(T.t/(2*PI),0,2)*T.h;}}
    else if(!T.k){r=Math.min(r,4.05);const dentro=T.rr<1.62&&T.ar>-1.15&&T.ar<.5;if(r<1.6){if(a>-1.1&&a<.45){r=Math.max(r,.42);if(r<1.22&&a>0){T.esc=true;T.t=a;}}else if(dentro)a=clamp(a,-1.1,.45);else r=1.6;}T.y=0;
      for(const m of MESAS){const X=Math.cos(a+PI/2)*r-m[0],W=Math.sin(a+PI/2)*r-m[1],l=hyp(X,W);if(l<1.05&&l>.01){const nx=m[0]+X/l*1.05,nz=m[1]+W/l*1.05;r=Math.min(4.05,hyp(nx,nz));a=wrap(Math.atan2(nz,nx)-PI/2);}}}
    else{r=Math.min(r,4.05);T.y=T.k*T.h;if(r<2.98){const l=r*Math.sin(a),na=T.rr<2.97;if(abs(a)<1&&(na||abs(l)<.36)){const L=clamp(l,-.3,.3);a=Math.asin(clamp(L/r,-1,1));if(r<1.2){T.esc=true;T.t=T.k*2*PI+a;}}else r=2.98;}}
    T.ar=a;T.rr=r;poe();};
  {const _f=floorYAt;floorYAt=function(zone,x,z){return zone===Z?fy+(player.zone===Z&&T.y&&onde(x,z)==='torre'?T.y:0):_f(zone,x,z);};}
  let campo=null;{const _c=collide;collide=function(pos,r,zone='vila'){_c(pos,r,zone);if(zone!==Z)return;const eu=pos===player.pos;if(onde(pos.x,pos.z)==='torre')return torre(pos,eu);if(eu){T.k=T.y=T.t=0;T.esc=false;T.rr=3.95;T.ar=0;}if(!campo)return;const q=campo.bate(pos.x-cx,pos.z-cz,r);if(q){pos.x=cx+q[0];pos.z=cz+q[1];}};}
  /* câmera: fica dentro das paredes; na igreja, também fora dos pilares */
  const PIL=[...[0,1,2,3,4,5].map(i=>[10.1-(-13.3+26.6*i/5),1.0]),[-12.5,1.0]];
  (V8.camZ=V8.camZ||{})[Z]=(X,Y)=>{const k=sala();if(!k)return false;const[a,b]=loc(S[k],X,Y);if(k==='torre')return hyp(a,b)>4.45;if(k==='igreja'){const l=abs(a);if(!(l<8.4&&b>-3.6&&b<22.9||l<13.5&&b>-12.2&&b<-3.4||l<3.95&&b>-23&&b<-12))return true;return b>-13.5&&l>4.2&&l<5.6&&PIL.some(p=>abs(b-p[0])<p[1]);}const c=S[k].c;return a<c[0]+.45||a>c[1]-.45||b<c[2]+.45||b>c[3]-.45;};
  (V8.camTeto=V8.camTeto||{})[Z]=()=>(S[sala()]||S.quarto).t;Object.defineProperty(V8.camDist=V8.camDist||{},Z,{get:()=>Math.min(cfgDist(),(S[sala()]||S.salao).k)});const cfgDist=()=>6;
  /* ================= A OBRA ================= */
  const raiz=new THREE.Group();raiz.name='salasnevoeiro';raiz.userData.keep=true;raiz.position.set(cx,fy,cz);raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);
  const uDia={value:new THREE.Vector3(1,1,1)},uVid={value:new THREE.Vector3(1,1,1)};let O=null,fase=0,erro=null,feixe=null;
  const materiais=()=>{const M={};for(const k in N.M){if(['solo','rocha','neve','gelo','queda'].includes(k))continue;const v=N.M[k],m=v.clone();m.onBeforeCompile=(s,r)=>{v.onBeforeCompile.call(v,s,r);s.uniforms.uDia=uDia;s.uniforms.uVid=uVid;let f=s.fragmentShader;const a='vec3(1.,.52,.20)*vL.y*tr*mix(1.2,10.*uLuz,uNoite)',b='vec3(1.5,.48,.09)';if(f.includes(a))f='uniform vec3 uDia;\n'+f.replace(a,'uDia*vL.y');if(k==='vidro')f='uniform vec3 uVid;\n'+f.replace(b,'uVid');s.fragmentShader=f;};m.customProgramCacheKey=()=>'nevs-'+k;m.name=k;m.userData={v8a:true,leve:1};M[k]=m;}return M;};
  /* o sol entra pelas janelas do lado dele: lâminas de luz com poeira, só onde o dia as acende */
  const feixes=J=>{const P=[],U=[],I=[];for(const[x,y,z,dx,dz,w,h]of J){const sul=x<20?dx<-.5&&y>3:x<55?dz<-.5:dz<-.5||x>66&&z>9;if(!sul)continue;const ax=-dz,az=dx,L=Math.min(9,(y+h*.3)*1.25),c=.78,s=.62;for(let q=-1;q<=1;q++){const o=P.length/3,e=q*w*.30;for(const[t,v]of[[0,-1],[1,-1],[1,1],[0,1]]){P.push(x+ax*(e*(1+t*.25))+dx*t*L*c,y+v*h*.5*(1+t*.12)-t*L*s,z+az*(e*(1+t*.25))+dz*t*L*c);U.push(t,v);}I.push(o,o+1,o+2,o,o+2,o+3);}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,fog:false,toneMapped:false,uniforms:{c:{value:new THREE.Vector3()},t:N.U.t},vertexShader:'varying vec2 u;varying vec3 p,n;void main(){u=uv;p=position;vec4 e=modelViewMatrix*vec4(position,1.);n=e.xyz;gl_Position=projectionMatrix*e;}',
      fragmentShader:'varying vec2 u;varying vec3 p,n;uniform vec3 c;uniform float t;float h(vec3 q){q=fract(q*.31+.1);q*=17.;return fract(q.x*q.y*q.z*(q.x+q.y+q.z));}float r(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}void main(){vec3 g=normalize(cross(dFdx(n),dFdy(n)));float b=abs(dot(g,normalize(n))),a=smoothstep(0.,.05,u.x)*pow(1.-u.x,1.3)*smoothstep(1.,.35,abs(u.y))*smoothstep(.04,.5,b)*smoothstep(.4,1.6,length(n))*(.55+.75*r(p*1.3+vec3(t*.05,-t*.04,0.)));gl_FragColor=vec4(c*a,1.);}'});
    feixe=new THREE.Mesh(g,m);feixe.renderOrder=5;feixe.frustumCulled=false;feixe.userData.keep=true;raiz.add(feixe);};
  /* a chama da lareira: línguas cruzadas, sem partícula */
  const chamas=F=>{const P=[],U=[],I=[];for(const[,x,y,z]of F)for(let k=0;k<5;k++){const a=k*.63-1.25,w=.34+.12*(k%2),h=.62+.22*((k*7)%3)/2,X=x+(k-2)*.22,Q=z+((k%2)-.5)*.16,o=P.length/3;for(const[s,t]of[[-1,0],[1,0],[1,1],[-1,1]]){P.push(X+Math.cos(a*.4)*s*w,y-.08+t*h,Q+Math.sin(a*.4)*s*w);U.push(s,t+k*10);}I.push(o,o+1,o+2,o,o+2,o+3);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);const o=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,fog:false,uniforms:{t:N.U.t},vertexShader:'varying vec2 u;varying float k;void main(){k=floor(uv.y/10.+.01);u=vec2(uv.x,uv.y-k*10.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec2 u;varying float k;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float s=t*1.9+k*7.,a=n(vec2(u.x*2.2+k*5.,u.y*2.6-s))*.65+n(vec2(u.x*5.,u.y*6.-s*1.8+k))*.35,x=abs(u.x+(a-.5)*.7*u.y),w=(1.-u.y)*(.35+.65*smoothstep(0.,.22,u.y)),f=smoothstep(w,w*.25,x)*smoothstep(0.,.10,u.y)*smoothstep(.12,.55,a+.35*(1.-u.y));gl_FragColor=vec4(mix(vec3(.75,.16,.02),vec3(1.5,.75,.22),f*(1.-u.y*.7))*f*.85,1.);}'}));o.renderOrder=6;o.frustumCulled=false;o.userData.keep=true;raiz.add(o);};
  const monta=()=>{if(fase)return N.salasPronta;fase=1;return N.salasPronta=(async()=>{await N.monta();if(N.erro)throw Error('sem a vila');const A=await __pacote('nevoeiro-salas'),M=materiais();campo=FE.campoDe(A.grade,485,265,-16,-27);campo.sd(0,0);const q=await FE.abre(A.obra,M,raiz);for(const o of q.L){const m=o.geometry;m.computeBoundingBox();o.castShadow=false;}feixes(q.H.jan.filter(j=>j[0]!=='fogo'));chamas(q.H.jan.filter(j=>j[0]==='fogo'));
      const v=raiz.visible;raiz.visible=true;try{await renderer.compileAsync(raiz,camera,scene);}catch(e){}raiz.visible=v;O=q;})().catch(e=>{console.error('Salas do Nevoeiro',e);erro=String(e&&e.stack||e);fase=0;});};
  V8.obras.push({zona:Z,perto:()=>true,monta,pronta:()=>!!O||!!erro});
  const luzes=[0,1,2].map(()=>{const l=new THREE.PointLight(0xffb06a,0,10,1.6);l.userData.keep=true;raiz.add(l);return l;});
  N.salas={S,Z,sala,em,monta,T,uDia,uVid,get obra(){return O;},get erro(){return erro;},get campo(){return campo;}};
  /* ================= PORTAS ================= */
  const vai=async(k,d,y)=>{await monta();if(!O||player.dead||transitioning)return;const s=S[k];ZONES[Z].name=s.n;ZONES[Z].sub=s.sub;const[a,b]=em(k,...(d||s.d));teleport(Z,a,b,y??s.y);};
  const vila=(x,z,g)=>teleport('vila',N.O[0]+x,N.O[2]+z,g),it=(k,x,z,r,l,f,o)=>{const[a,b]=em(k,x,z);addInteract(Z,a,b,r,l,f,o);};
  const cg=PL.M.g*PI/180,oeste=Math.atan2(-Math.cos(cg),Math.sin(cg));{const p=PL.doM(-25.2,0),q=PL.doM(-29.5,0);addInteract('vila',N.O[0]+p[0],N.O[2]+p[1],2.8,'Entrar na igreja',()=>vai('igreja'));it('igreja',0,22.1,2,'Sair para o adro',()=>vila(q[0],q[1],oeste));N.salas.adro=q;}
  const EST=PL.CASAS.find(c=>c.id==='estalagem'),ge=EST.g*PI/180,doE=(x,z)=>[EST.c[0]+x*Math.cos(ge)+z*Math.sin(ge),EST.c[1]-x*Math.sin(ge)+z*Math.cos(ge)];{const p=doE(1.4,EST.d/2+.5),q=doE(1.4,EST.d/2+2.4);addInteract('vila',N.O[0]+p[0],N.O[2]+p[1],2.2,'Entrar na estalagem',()=>vai('salao'));it('salao',-1.5,3.3,1.6,'Sair para o largo',()=>vila(q[0],q[1],ge));N.salas.largo=q;}
  it('igreja',13.05,-3.9,1.9,'Subir ao scriptorium',()=>vai('scriptorium'));it('scriptorium',-12.6,0,1.5,'Descer à igreja',()=>vai('igreja',[11.6,-3.9],-PI/2));
  it('scriptorium',12.6,0,1.5,'Entrar na Torre dos Livros',()=>vai('torre'));it('torre',0,4.4,1.3,'Voltar ao scriptorium',()=>vai('scriptorium',[11.4,0],-PI/2),{cond:()=>!T.k&&!T.esc});
  /* ================= O QUE SE LÊ ================= */
  const abre=(k,x,z,r,id)=>it(k,x,z,r,'Ler: '+V8.livros[id][0],()=>V8.livro(id));
  abre('scriptorium',-6.9,0,1.5,'regra');abre('scriptorium',-3.7,0,1.5,'agua');abre('scriptorium',3.7,0,1.5,'mapas');abre('scriptorium',6.9,0,1.5,'data');abre('igreja',0,-10.9,2.6,'voltaram');
  /* estantes: [andar, face de doze em doze a partir da porta, nome, livros] */
  for(const[a,f,n,ids]of[[0,2,'Aldermere',['tabua','covas','torres']],[0,10,'Ferrugal',['martelo','pao']],[1,2,'Aurelia',['cadeira','via','bairros']],[1,10,'Derradeira',['costas']],[1,5,'Ukhumar',['tijolos','palmo','verao']],[2,3,'Salmoura',['riscos','pontes']],[2,9,'As estradas',['leguas','faca']]]){const g=PI/2+f*PI/6;it('torre',Math.cos(g)*4.2,Math.sin(g)*4.2,1.25,'Procurar na estante: '+n,()=>V8.estante(n,ids,'estante de '+(n==='As estradas'?'viagem':n)+(a?', '+(a>1?'segunda':'primeira')+' galeria':', térreo')),{cond:()=>T.k===a&&!T.esc});}
  {const c={c:[58.5,127],d:7,g:212},/* a portaria da planta */g=c.g*PI/180,z=c.d/2+.9,x=2.9,p=[c.c[0]+x*Math.cos(g)+z*Math.sin(g),c.c[1]-x*Math.sin(g)+z*Math.cos(g)];addInteract('vila',N.O[0]+p[0],N.O[2]+p[1],2.2,'Ler: Livro da Portaria',()=>V8.livro('portaria'));N.salas.portaria=p;}
  it('igreja',6.9,18.6,1.6,'Olhar a mesa da cera',()=>showDialogue('A mesa da cera','Quem chega leva uma vela e, quando parte, deixa outra. Ninguém confere. As velas nunca são do mesmo tamanho, e a caixa nunca esteve vazia.'));
  it('igreja',0,-17.6,2,'Olhar o altar',()=>showDialogue('O altar','A arca da ordem fica atrás, fechada com três ferrolhos e nenhum cadeado. Em cima do altar há um livro aberto. As duas folhas estão em branco, e o pano por baixo gastou-se no lugar das mãos.'));
  it('igreja',-7,5.7,1.8,'Olhar as campas',()=>showDialogue('As campas','Três pedras sem nome. Em cada uma, a cruz e uma frase curta, copiada do último dia. “Hoje a sopa estava boa.” “Perguntem ao carroceiro.” A terceira foi deixada do tamanho do silêncio.'));
  /* ================= A CASA DE PASSAGEM ================= */
  let pago=0;const PRATA=12,paga=(n,f)=>{if(player.coins<n)return flashPrompt('Falta Lume. São '+n+'.');player.coins-=n;f();};
  it('salao',5.1,-.7,1.7,'Deixar '+PRATA+' Lume e pegar uma chave',()=>paga(PRATA,()=>{pago=1;flashPrompt('A chave é a do fim do corredor. A cama fica lá em cima.');}),{cond:()=>!pago});
  it('salao',-7.4,1.2,1.7,'Subir ao quarto',()=>pago?vai('quarto'):flashPrompt('As portas lá de cima estão trancadas. As chaves ficam atrás do balcão.'));
  it('salao',-5.4,.1,1.6,'Tomar sopa com pão, 4 Lume',()=>paga(4,()=>{player.hunger=Math.min(100,player.hunger+45);player.cold=Math.max(0,player.cold-20);flashPrompt('Cevada, osso e cebola. A tigela é funda e o pão é de hoje.');}));
  /* a folha da porta fica em x=+1,52 na parede sul (vão espelhado pela rotação da parede) */
  it('quarto',1.52,2.05,1.4,'Descer ao salão',()=>vai('salao',[-6.2,1.7],PI/2));
  it('quarto',-1,-.7,1.5,'Dormir até de manhã',()=>{if(!pago)return flashPrompt('A cama está feita para outra pessoa. As chaves ficam no balcão.');const h=dayCycle.hour,n=dayCycle.hour<6?6.6-h:30.6-h,b=document.getElementById('fade');pago=0;b.style.opacity=1;setTimeout(()=>{if(h+n>=24)lastHourSeen=23.9;setDayHour((h+n)%24);player.fatigue=0;player.cold=0;player.wet=0;player.hp=Math.min(player.maxHp,player.hp+40);player.hunger=Math.max(8,player.hunger-18);saveGame();b.style.opacity=0;flashPrompt('Amanheceu. Alguém varreu o corredor sem fazer barulho.');},900);});
  {const _p=V8.paraSave;V8.paraSave=(...a)=>({..._p(...a),quarto:pago});const _a=applySave;applySave=function(d){_a(d);pago=d&&d.v8&&d.v8.quarto?1:0;};}
  /* ================= TEMPO ================= */
  let tt=0,ult=null;const lc=new THREE.Vector3(),C3=(a,b,k)=>[0,1,2].map(i=>mix(a[i],b[i],k));
  /* o véu preto dos lugares fechados sai: aqui o escuro é o da própria sala */
  {const q=document.createElement('style');q.textContent='body.naSala #dark{opacity:.04!important}';document.head.appendChild(q);}let naSala=false;
  {const _u=updateSky;updateSky=function(dt){_u(dt);const on=player.zone===Z;if(on!==naSala){naSala=on;document.body.classList.toggle('naSala',on);}if(!on)return;const d=dayCycle.daylight||0,k=sala(),e=k==='igreja'?1:k==='salao'||k==='quarto'?.8:.9;hemi.color.setHex(0x8b93a0);hemi.groundColor.setHex(0x33291f);hemi.intensity=(.28+.34*d)*e;scene.fog.color.setHex(0x0f0e0e);scene.background.setHex(0x060606);scene.fog.density=.005;renderer.toneMappingExposure=1.4;};}
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const dentro=player.zone===Z;raiz.visible=dentro&&!!O;if(dentro&&!O&&!fase&&!erro)monta();
    if(!dentro){ult=null;if(!fase&&!erro&&V8.nevoeiroPronta&&player.zone==='vila'&&hyp(player.pos.x-N.O[0]-20,player.pos.z-N.O[2]-30)<170)monta();return;}
    if(!O)return;tt+=dt;const k=sala();if(k&&k!==ult){ult=k;ZONES[Z].name=S[k].n;ZONES[Z].sub=S[k].sub;/* só a sala em que se está vai para a placa de vídeo */for(const o of O.L){const c=o.geometry.boundingBox;const q=S[k].o,b=S[k].c;o.visible=c.max.x>q[0]+b[0]-.7&&c.min.x<q[0]+b[1]+.7&&c.max.z>q[1]+b[2]-.7&&c.min.z<q[1]+b[3]+.7;}}
    const U=N.U;U.t.value=tt;U.noite.value=1;U.luz.value=.62;camera.updateMatrixWorld();raiz.worldToLocal(lc.setFromMatrixPosition(camera.matrixWorld));U.cam.value.copy(lc);
    const d=dayCycle.daylight||0,h=dayCycle.hour,cr=ss(4.8,6,h)*ss(9,7,h)+ss(16,18,h)*ss(20.5,19,h),c=C3([.05,.075,.13],C3([.98,1,1],[1.35,.92,.56],cr),clamp(d*1.15,0,1));uDia.value.set(...c).multiplyScalar(1.35);uVid.value.set(...c).multiplyScalar(1.25);if(feixe)feixe.material.uniforms.c.value.set(...C3([.02,.03,.05],[1.0,.86,.62],clamp(d*1.1,0,1))).multiplyScalar(.085);
    const px=player.pos.x-cx,pz=player.pos.z-cz,py=T.y+1.4,L=O.H.luz.map(l=>[l,hyp(l[0]-px,(l[1]-py)*1.4,l[2]-pz)]).filter(l=>l[1]<13&&onde(cx+l[0][0],cz+l[0][2])===k).sort((a,b)=>a[1]-b[1]);
    luzes.forEach((q,i)=>{const l=L[i]&&L[i][0];if(!l){q.intensity=0;return;}q.position.set(l[0],l[1],l[2]);q.distance=5+l[3]*2.6;q.intensity=5.2*l[3]*ss(13,9,L[i][1])*(.95+.05*Math.sin(tt*7+l[0]*3));});};
}
