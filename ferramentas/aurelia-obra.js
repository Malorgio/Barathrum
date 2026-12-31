/* ---------- V8.41b — AURELIA, A IMPERIAL: A OBRA ----------
   A cidade aprovada na prévia, assada uma vez (previas/sete-selos-roma/assar) e carregada pronta
   quando você chega perto: 74 casas, via, fórum, basílica, claustro, muralha e aqueduto.
   Gerado por ferramentas/aurelia.py a partir de ferramentas/aurelia-obra.js. A planta está em 16e. */
{
  const {ss,mix}=V8,S=V8.aurelia,{H0,mundo,local,ang,G,LUG,PORTA,BAS,ATR,N}=S,hyp=Math.hypot,V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const raiz=new THREE.Group();raiz.name='aurelia';raiz.userData.keep=true;raiz.position.set(S.F.x,H0,S.F.z);raiz.rotation.y=Math.atan2(-S.UZ,S.UX);raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);S.obra=raiz;
  const folga=()=>new Promise(r=>setTimeout(r,0));let ATIVO=null;
  const VENTO={value:0},uDia={value:1};
/*MATERIAIS*/
  S.matLeve=matLeve;S.aguaM=()=>aguaM();/* os arredores (88j2) usam os mesmos materiais */
  S.fotos={FT,TX,lado,ruido:()=>RUIDO};/* os interiores (88l2) usam as mesmas fotos */
  /* água: escura, com o céu no rasante */
  const aguaM=()=>{const m=new THREE.MeshStandardMaterial({color:0x0b1110,roughness:.12});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tt:VENTO,tN:{value:RUIDO},dia:uDia});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vQ;uniform float tt,dia;uniform sampler2D tN;')
     .replace('#include <normal_fragment_maps>','{vec2 q=vQ.xz*.32;vec2 a=texture2D(tN,q+vec2(tt*.021,tt*.013)).rb-.5,b=texture2D(tN,q.yx*1.7-vec2(tt*.017,-tt*.02)).br-.5;normal=normalize(normal+(viewMatrix*vec4(a.x+b.x,0.,a.y+b.y,0.)).xyz*.16);}')
     .replace('#include <opaque_fragment>','{vec3 e=normalize(vViewPosition);float f=.03+.97*pow(1.-max(dot(normal,e),0.),5.);outgoingLight+=vec3(.12,.125,.12)*f*dia;}\n#include <opaque_fragment>');};m.customProgramCacheKey=()=>'aurelia-agua';return m;};
  /* o escuro das janelas: à noite, em parte delas há gente acordada */
  const uNoite={value:0},janela=m=>{const f=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{f(s,r);s.uniforms.nte=uNoite;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float nte;').replace('#include <opaque_fragment>','{vec3 q=floor(vQ/vec3(2.6,2.9,2.6));float a=fract(sin(dot(q,vec3(12.9,78.2,37.7)))*4375.5);float casa=step(vQ.x,20.)+step(26.,abs(vQ.z));outgoingLight+=vec3(1.,.46,.16)*step(.52,a)*(.35+.6*a)*nte*min(1.,casa);}\n#include <opaque_fragment>');};m.customProgramCacheKey=()=>'aurelia-janela';};
  /* ================= ABRIR O PACOTE ================= */
  const bytes=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;};
  async function abre(){const b=bytes(ATIVO.obra);await folga();const n=new DataView(b.buffer).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n)));let q=4+n;
    const tex=await Promise.all(H.im.map(async k=>{const bl=new Blob([b.subarray(q,q+=k.l)],{type:'image/webp'}),u=URL.createObjectURL(bl),i=new Image();i.src=u;await i.decode();URL.revokeObjectURL(u);return[i,k];}));
    const geo=new Uint8Array(await new Response(new Blob([b.subarray(q,q+H.gz)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());return{H,tex,geo};}
  let O=null,fase=0;
  async function obra(){const{H,tex,geo}=await abre(),rr=renderer;
    await assa(rr);await folga();
    const T_=(i,cor)=>{if(i<0)return null;const[im,k]=tex[i];if(k.t&&k.t[+cor])return k.t[+cor];const t=new THREE.Texture(im);t.flipY=!!k.f;t.wrapS=t.wrapT=k.p?THREE.RepeatWrapping:THREE.ClampToEdgeWrapping;t.anisotropy=8;if(cor)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;(k.t=k.t||{})[+cor]=t;return t;};
    const ag=aguaM(),M=H.mats.map(m=>{let o;if(m.k==='agua')o=ag;else if(m.k){o=matLeve(m.k);if(m.k==='breu')janela(o);}
      else if(m.t){o=new THREE.MeshStandardMaterial({color:new THREE.Color(...m.c),roughness:m.r,transparent:true,opacity:m.t,depthWrite:false});}
      else if(m.b)o=null;
      else{o=new THREE.MeshStandardMaterial({map:T_(m.m,true),normalMap:T_(m.nm,false),color:new THREE.Color(...m.c),roughness:m.n==='marmore'?.42:m.r,alphaTest:m.a,side:m.d});o=m.n==='folha'?folha(o):gancho(o,null);}
      if(o){o.userData.v8a=true;if(!o.name)o.name=m.k||m.n;}return o;});
    const VT=H.V,IT=H.I;let q=0;const L=[];let vo=0,io=0,t0=performance.now();
    const pP=q;q+=VT*6;const pN=q;q+=VT*3;const pU=q;q+=VT*4;const pC=q;q+=VT*4;const pI=q;
    for(const b of H.B){const n=b.V,P=new Float32Array(n*3),N=new Int8Array(n*4),U=new Float32Array(n*2),C=new Uint8Array(n*4),X=n>65535?new Uint32Array(b.I):new Uint16Array(b.I);
      for(let k=0;k<3;k++){const lo=pP+k*2*VT+vo,hi=lo+VT,nn=pN+k*VT+vo,o=b.o[k],s=b.s;let a=0,c=0;for(let i=0;i<n;i++){const z=geo[lo+i]|geo[hi+i]<<8;a=(a+((z>>>1)^-(z&1)))&65535;P[i*3+k]=o+a*s;c=(c+geo[nn+i])<<24>>24;N[i*4+k]=c;}}
      for(let k=0;k<2;k++){const lo=pU+k*2*VT+vo,hi=lo+VT,o=b.uo[k],s=b.us;let a=0;for(let i=0;i<n;i++){const z=geo[lo+i]|geo[hi+i]<<8;a=(a+((z>>>1)^-(z&1)))&65535;U[i*2+k]=o+a*s;}}
      for(let k=0;k<4;k++){const p=pC+k*VT+vo;let a=0;for(let i=0;i<n;i++){a=(a+geo[p+i])&255;C[i*4+k]=a;}}
      {let a=0;const A=pI+io,B=A+IT,D=B+IT,E=D+IT;for(let i=0;i<b.I;i++){const z=geo[A+i]|geo[B+i]<<8|geo[D+i]<<16|geo[E+i]<<24;a+=(z>>>1)^-(z&1);X[i]=a;}}
      vo+=n;io+=b.I;const m=M[b.m];if(!m)continue;
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,4,true));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('color',new THREE.BufferAttribute(C,4,true));g.setIndex(new THREE.BufferAttribute(X,1));g.computeBoundingSphere();g.computeBoundingBox();
      const o=new THREE.Mesh(g,m);o.name=b.n;o.userData={keep:true,nv:b.nv,cu:b.cu,cw:b.cw};o.matrixAutoUpdate=false;o.castShadow=!(m.transparent||b.n==='agua'||b.n==='terra'||b.n==='calcada'||b.nv==='a'||b.nv==='b'||b.nv==='i');o.receiveShadow=true;raiz.add(o);L.push(o);
      if(performance.now()-t0>14){await folga();t0=performance.now();}}
    /* a sétima boca (31/12): a obra traz os seis jatos da prévia aprovada, que correm desde o começo; o sétimo é a cópia do jato vizinho,
       um passo adiante, e só aparece com o sétimo selo quebrado (S.fonteCorre). O lado sai do tanque: o meio das sete bocas é o meio dele. */
    try{const J=L.find(o=>o.userData.nv==='w'&&/^jato/.test(o.name)),A=L.find(o=>o.userData.nv==='w'&&o.name==='agua');
      if(J&&A){const g=J.geometry,P=g.attributes.position.array,n=P.length/3;let mx=0,mz=0;for(let i=0;i<n;i++){mx+=P[i*3];mz+=P[i*3+2];}mx/=n;mz/=n;
        let a=0,b=0,c=0;for(let i=0;i<n;i++){const dx=P[i*3]-mx,dz=P[i*3+2]-mz;a+=dx*dx;b+=dx*dz;c+=dz*dz;}const th=.5*Math.atan2(2*b,a-c),ax=Math.cos(th),az=Math.sin(th),pr=i=>(P[i*3]-mx)*ax+(P[i*3+2]-mz)*az;
        const ord=[...Array(n).keys()].sort((p,q)=>pr(p)-pr(q)),gaps=[];for(let k=1;k<n;k++)gaps.push([pr(ord[k])-pr(ord[k-1]),k]);gaps.sort((p,q)=>q[0]-p[0]);
        const cortes=gaps.slice(0,5).map(x=>x[1]).sort((p,q)=>p-q),G=[];let s0=0;for(const k of[...cortes,n]){G.push(ord.slice(s0,k));s0=k;}
        const cs=G.map(gr=>gr.reduce((t,i)=>t+pr(i),0)/gr.length),passo=(cs[5]-cs[0])/5,Q=A.geometry.attributes.position.array,m=Q.length/3;let bx=0,bz=0;for(let i=0;i<m;i++){bx+=Q[i*3];bz+=Q[i*3+2];}
        const pb=(bx/m-mx)*ax+(bz/m-mz)*az,meio=(cs[0]+cs[5])/2,folga_=Math.abs(pb-meio)/Math.abs(passo);
        if(gaps.length>5&&gaps[4][0]>.25&&folga_>.2&&folga_<.8){const lado=Math.sign(pb-meio),base=lado>0?G[5]:G[0],d=lado*Math.abs(passo),novo=new Map(base.map((v,i)=>[v,i]));
          const h=new THREE.BufferGeometry();for(const nm in g.attributes){const at=g.attributes[nm],k=at.itemSize,arr=new at.array.constructor(base.length*k);base.forEach((v,i)=>{for(let j=0;j<k;j++)arr[i*k+j]=at.array[v*k+j];});if(nm==='position')for(let i=0;i<base.length;i++){arr[i*3]+=d*ax;arr[i*3+2]+=d*az;}h.setAttribute(nm,new THREE.BufferAttribute(arr,k,at.normalized));}
          const X=g.index.array,ix=[];for(let i=0;i<X.length;i+=3)if(novo.has(X[i])&&novo.has(X[i+1])&&novo.has(X[i+2]))ix.push(novo.get(X[i]),novo.get(X[i+1]),novo.get(X[i+2]));h.setIndex(ix);h.computeBoundingSphere();h.computeBoundingBox();
          const o=new THREE.Mesh(h,J.material);o.name='jato7';o.userData={keep:true,nv:'w7',cu:J.userData.cu,cw:J.userData.cw};o.matrixAutoUpdate=false;o.matrix.copy(J.matrix);o.receiveShadow=true;o.visible=!!S.fonteCorre;raiz.add(o);L.push(o);
          console.log('aurelia fonte: seis jatos correm, a setima boca espera o selo ('+ix.length/3+' tri, passo '+Math.abs(passo).toFixed(2)+' m, meio '+folga_.toFixed(2)+')');}
        else console.warn('aurelia fonte: sétima boca não achada',gaps.length>4?gaps[4][0].toFixed(2):gaps.length,folga_.toFixed(2));}}catch(e){console.warn('aurelia fonte',e);}
    return{L};}
  /* perto: miúdo até 48 m, pequeno até 80, estátua e capitel de perto até 40; dentro da nave e do claustro só para quem está lá ou à porta */
  const nivel=(L,c)=>{const nave=c.x>57&&c.x<153&&Math.abs(c.z-BAS.v)<34&&c.y<24,cla=c.y>20||c.x>70&&c.x<130&&c.z>-1&&c.z<50;
    for(const o of L){const d=o.userData,n=d.nv;let v=true;if(n==='w')v=true;else if(n==='w7')v=!!S.fonteCorre;else if(n==='i')v=nave;else if(n==='c')v=cla;else if(n){const r=hyp(d.cu-c.x,d.cw-c.z);v=n==='a'?r<48:n==='b'?r<80:n==='p'?r<40:r>=40;}o.visible=v;
      if(v&&!o.material.transparent)o.renderOrder=-500+Math.min(300,o.geometry.boundingBox.distanceToPoint(c));}};
  (V8.obras=V8.obras||[]).push({perto:(x,z)=>hyp(x-S.F.x,z-S.F.z)<420,monta:()=>S.monta(),pronta:()=>!!V8.aureliaPronta||!!S.erro});
  S.monta=()=>{if(fase)return S.pronta;fase=1;return S.pronta=(async()=>{const t0=performance.now();ATIVO=await __pacote('aurelia');const q=await obra();ATIVO=null;S.aqueceMs=await V8.aquece(raiz);raiz.visible=true;O=q;S.ms=performance.now()-t0;V8.aureliaPronta=1;})().catch(e=>{console.error('Aurelia',e);S.erro=String(e&&e.stack||e);});};
  /* ================= LUGARES ================= */
  const em=(n,r,t,f,o)=>{const[x,z]=mundo(...LUG[n]);addInteract('vila',x,z,r,t,f,o);};
  em('banco',3,'Ler a tábua dos devedores',()=>showDialogue('A tábua dos devedores','Nomes a giz, cada um com um número ao lado. Os riscados pagaram. Os outros dormem aqui, do lado de fora, até pagar ou até a névoa cobrar antes. Embaixo, pintado e não a giz: «A cidade não fecha a porta para ninguém. Fecha às dez e meia.»'));
  em('selos',3,'Ler os sete selos',()=>showDialogue('Os sete selos','Seis matrizes de bronze em pedestais de pórfiro: uma chave, um barco, uma balança, uma espiga, um sino, uma mão aberta. Seis famílias, seis cadeiras. A sétima fica longe das outras, é de mármore liso, sem sinal, e alguém jogou um pano cinza por cima. O bronze das seis está gasto, como se fosse polido toda manhã. A sétima, ninguém toca.'));
  {const troca=(...q)=>V8.sis?V8.sis.trocarMoeda(...q):'O câmbio ainda não abriu.',dia=()=>dayCycle.hour>=7.5&&dayCycle.hour<19.5;
   em('cambio',2.6,'Comprar 5 créditos de Aurelia',()=>flashPrompt(troca('credito',5,true)),{cond:dia});
   em('cambio',2.6,'Vender os créditos',()=>flashPrompt(troca('credito',player.moedas.credito||0,false)),{cond:()=>dia()&&(player.moedas.credito||0)>0});}
  /* ================= O PORTÃO À NOITE: a grade desce ================= */
  const grade=new THREE.Group();grade.userData.keep=true;{const fe=new THREE.MeshStandardMaterial({color:0x1a1715,roughness:.7,metalness:.5});fe.userData.v8a=true;const ra=PORTA.v-.15,ad=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),fe);m.position.set(x,y,z);m.castShadow=true;grade.add(m);};
   for(let i=0;i<11;i++)ad(.075,3.75,.075,PORTA.u-1.75,1.9,-ra+.25+i*(2*ra-.5)/10);for(let k=0;k<6;k++)ad(.08,.07,2*ra-.1,PORTA.u-1.75,.45+k*.62,0);grade.position.y=3.8;grade.visible=false;raiz.add(grade);}
  {const[x,z]=mundo(PORTA.u-4.2,0);addInteract('vila',x,z,3.4,'Bater no portão',()=>{S.divida=(S.divida||0)+1;G.abre=14;showDialogue('A guarda da noite','Uma lanterna sobe atrás da grade. Capa cinza, a mesma de todos eles. «Depois do sino das dez e meia, quem entra assina.» Ele anota seu nome num livro grosso, com um número ao lado, e a grade sobe o suficiente para um.');bellTone(320,.3,.15);},{cond:()=>G.fechado&&G.abre<=0&&local(player.pos.x,player.pos.z)[0]<PORTA.u-1.9});}
  /* ================= SONS: gravações (Freesound CC0) em laço ================= */
  const LACOS={bazar:{},fonte:{}};
  const laco=(n,alvo)=>{const L=LACOS[n];if(!L.g){if(alvo<=.001||typeof audioCtx==='undefined'||!audioCtx||!realAudio.ready||!started||!realAudio.buffers[n+'1'])return;const ac=audioCtx,s=ac.createBufferSource();s.buffer=V8.semEmenda(realAudio.buffers[n+'1']);s.loop=true;L.g=ac.createGain();L.g.gain.value=0;s.connect(L.g);L.g.connect(typeof ambMaster!=='undefined'&&ambMaster?ambMaster:ac.destination);s.start(0,Math.random()*s.buffer.duration*.8);L.s=s;}L.g.gain.setTargetAtTime(alvo,audioCtx.currentTime,.6);};
  /* ================= TEMPO ================= */
  const luz=new THREE.PointLight(0xffa860,0,38,1.3);raiz.add(luz);
  let tt=0,horaV=-1,un=0;const sino=[],olho=V(1e9,0,0),oq=new THREE.Quaternion(),lc=V(0,0,0);
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,d=hyp(p.x-S.F.x,p.z-S.F.z),on=player.zone==='vila'&&d<1500;if(on&&d<900&&!fase)S.monta();
    raiz.visible=on&&!!O;const[u,v]=local(p.x,p.z);
    {const f=hyp(Math.max(-14-u,u-56,0),Math.max(Math.abs(v)-36,0)),dia=1-ss(.3,.75,dayCycle.darkness||0);try{laco('bazar',on&&d<300?.36*dia*ss(40,3,f):0);laco('fonte',on&&d<300?(S.fonteCorre?.34:.29)*ss(26,3,hyp(u-22,v+19)):0);}catch(e){}}
    if(!on)return;tt+=dt;VENTO.value=tt;uDia.value=Math.max(.04,1-(dayCycle.darkness||0));uNoite.value=ss(.3,.75,dayCycle.darkness||0)*(dayCycle.hour>1&&dayCycle.hour<5?.45:1);
    const h=dayCycle.hour;G.fechado=h>=22.5||h<5.5;if(G.abre>0)G.abre-=dt;{const alvo=G.fechado&&G.abre<=0?0:3.8;grade.position.y+=(alvo-grade.position.y)*Math.min(1,dt*1.6);grade.visible=grade.position.y<3.7;}
    if(O){camera.updateMatrixWorld();raiz.worldToLocal(lc.setFromMatrixPosition(camera.matrixWorld));un-=dt;if(un<=0||olho.distanceTo(lc)>.7){un=.5;olho.copy(lc);nivel(O.L,lc);}}
    {const nave=u>BAS.u0&&u<BAS.u2+5&&Math.abs(v-BAS.v)<BAS.b,cla=u>ATR.u0&&u<ATR.u1&&v>ATR.v0&&v<ATR.v1;const e=nave?16:cla?2.2:0;S.coberto=(S.coberto||0)+((nave?1:0)-(S.coberto||0))*Math.min(1,dt*2.5);luz.intensity+=(e*(1+.06*Math.sin(tt*8))-luz.intensity)*Math.min(1,dt*2);if(nave||cla)luz.position.set(u+2,nave?N.bas+4.5:14,nave?BAS.v:22);}
    /* a hora certa: o sino da torre bate as horas cheias, ouvido até 900 m */
    const hi=Math.floor(h);if(horaV<0)horaV=hi;if(hi!==horaV){horaV=hi;if(d<900)for(let k=0;k<(hi%12||12);k++)sino.push(k*1.7);}
    for(let i=sino.length-1;i>=0;i--){sino[i]-=dt;if(sino[i]<=0){sino.splice(i,1);bellTone(146,2.6,.32*Math.max(.06,1-d/900));}}};
  /* ================= GUARDAR ================= */
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),aurelia:{divida:S.divida||0}});
  const _ax=V8.applyExtra;V8.applyExtra=dd=>{_ax(dd);S.divida=+(dd&&dd.aurelia&&dd.aurelia.divida)||0;};
}
