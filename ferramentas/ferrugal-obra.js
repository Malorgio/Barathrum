/* ---------- V8.42b — FERRUGAL, A CIDADE DOS FERREIROS: A OBRA ----------
   A cidade da prévia, assada uma vez (previas/ferrugal/trecho/assar.html) e carregada pronta quando você
   chega perto: fundição, casa do martelo, três rodas d'água, mercado, guilda, igreja e a boca da mina.
   Gerado por ferramentas/ferrugal.py a partir de ferramentas/ferrugal-obra.js. A planta está em 16c. */
{
  const {ss,mix}=V8,C=V8.ferrugal,{H0,mundo,local,LUG}=C,hyp=Math.hypot,PI=Math.PI;
  const giroR=Math.atan2(-C.UZ,C.UX)-Math.PI/2;
  const raiz=new THREE.Group();raiz.name='ferrugal';raiz.userData.keep=true;raiz.position.set(C.F.x,H0,C.F.z);raiz.rotation.y=giroR;raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);C.obra=raiz;
  const folga=()=>new Promise(r=>setTimeout(r,0)),T={};
  const R=V8.rnd(4721),r_=(a,b)=>a+(b-a)*R();
/*MATERIAIS*/
/*AR*/
  /* ================= ABRIR O PACOTE ================= */
  const bytes=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;};
  async function abre(b64,M,pai){const b=bytes(b64);await folga();const n=new DataView(b.buffer).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(b.subarray(4,4+n)));
    const geo=new Uint8Array(await new Response(new Blob([b.subarray(4+n,4+n+H.gz)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    const VT=H.V,IT=H.I;let q=0,vo=0,io=0,t0=performance.now();const pP=q;q+=VT*6;const pN=q;q+=VT*3;const pU=q;q+=VT*4;const pC=q;q+=VT*6;const pI=q,L=[];
    const G=H.gira.map(g=>{const o=new THREE.Group();o.position.fromArray(g.p);pai.add(o);return[o,g.w,g.f,g.k];});
    for(const b of H.B){const n=b.V,P=new Float32Array(n*3),N=new Int8Array(n*4),U=new Float32Array(n*2),A=new Uint8Array(n*8),X=n>65535?new Uint32Array(b.I):new Uint16Array(b.I);
      for(let k=0;k<3;k++){const lo=pP+k*2*VT+vo,hi=lo+VT,nn=pN+k*VT+vo,o=b.o[k],s=b.s;let a=0,c=0;for(let i=0;i<n;i++){const z=geo[lo+i]|geo[hi+i]<<8;a=(a+((z>>>1)^-(z&1)))&65535;P[i*3+k]=o+a*s;c=(c+geo[nn+i])<<24>>24;N[i*4+k]=c;}}
      for(let k=0;k<2;k++){const lo=pU+k*2*VT+vo,hi=lo+VT,o=b.uo[k],s=b.us;let a=0;for(let i=0;i<n;i++){const z=geo[lo+i]|geo[hi+i]<<8;a=(a+((z>>>1)^-(z&1)))&65535;U[i*2+k]=o+a*s;}}
      for(let k=0;k<6;k++){const p=pC+k*VT+vo;let a=0;for(let i=0;i<n;i++){a=(a+geo[p+i])&255;A[i*8+k]=a;}}
      {let a=0;const A=pI+io,B=A+IT,D=B+IT,E=D+IT;for(let i=0;i<b.I;i++){const z=geo[A+i]|geo[B+i]<<8|geo[D+i]<<16|geo[E+i]<<24;a+=(z>>>1)^-(z&1);X[i]=a;}}
      vo+=n;io+=b.I;const m=M[b.m];if(!m)continue;
      const g=new THREE.BufferGeometry(),ib=new THREE.InterleavedBuffer(A,8);g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,4,true));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setAttribute('aA',new THREE.InterleavedBufferAttribute(ib,4,0,true));g.setAttribute('aL',new THREE.InterleavedBufferAttribute(ib,2,4,true));g.setIndex(new THREE.BufferAttribute(X,1));g.computeBoundingSphere();g.computeBoundingBox();
      const o=new THREE.Mesh(g,m);o.name=b.m;o.userData={keep:true,lod:b.l,c:b.c};o.castShadow=!SEMSOMBRA.has(b.m)&&b.l!==1;o.receiveShadow=true;if(b.g>=0)G[b.g][0].add(o);else{o.matrixAutoUpdate=false;pai.add(o);L.push(o);}
      if(performance.now()-t0>14){await folga();t0=performance.now();}}
    return{L,G,H};}
  const SEMSOMBRA=new Set(['agua','queda','vidro','brasa','vela','gelo','neve','chao','preto']);
  /* rodas e engrenagens giram; o martelo sobe em quatro cames e cai de uma vez */
  const gira=(G,t)=>{for(const[g,w,f,k]of G){if(k!=='martelo'){g.rotation.x=-(t*w+f);continue;}const a=((t*w+f)*4/(2*PI)%1+1)%1;g.rotation.x=a<.72?-.21*ss(0,.72,a):a<.80?-.21*(1-((a-.72)/.08)**2):0;}};
  Object.assign(C,{abre,gira,materiais,fotos,novoU,FT:T});
  /* ================= CARREGAR ================= */
  const U=novoU();C.U=U;let O=null,fase=0;
  (V8.obras=V8.obras||[]).push({perto:(x,z)=>hyp(x-C.F.x,z-C.F.z)<430,monta:()=>C.monta(),pronta:()=>!!V8.ferrugalPronta||!!C.erro});
  C.monta=()=>{if(fase)return C.pronta;fase=1;return C.pronta=(async()=>{const t0=performance.now(),A=await __pacote('ferrugal');await fotos(A);const M=materiais(U);const q=await abre(A.obra,M,raiz);q.ar=new THREE.Group();raiz.add(q.ar);ar(q.H,U,q.ar);
      for(const o of q.L)if(o.userData.lod===0)o.visible=false;/* sem isto o aquecimento desenharia as duas versões */
      try{await renderer.compileAsync(raiz,camera,scene);}catch(e){}raiz.visible=true;O=q;C.ms=performance.now()-t0;V8.ferrugalPronta=1;})().catch(e=>{console.error('Ferrugal',e);C.erro=String(e&&e.stack||e);});};
  /* de perto a peça inteira, de longe a simples; com folga para não piscar */
  const detalhe=(L,p)=>{for(const o of L){const d=o.userData;if(d.lod<2){const r=hyp(Math.max(0,Math.abs(p.x-d.c[0])-8),Math.max(0,Math.abs(p.z-d.c[1])-8));d.on=d.on?r<27:r<24;o.visible=d.lod===0?d.on:!d.on;}
      if(o.visible&&!o.material.transparent)o.renderOrder=-500+Math.min(300,o.geometry.boundingBox.distanceToPoint(p));}};
  /* ================= LUGARES ================= */
  const em=(n,r,t,f,o)=>{const[x,z]=mundo(...LUG[n]);addInteract('vila',x,z,r,t,f,o);};
  em('quadro',2.4,'Ler o quadro dos turnos',()=>showDialogue('O quadro dos turnos','Seis filas cheias de riscos de giz, de quatro em quatro, cortados pelo quinto: os turnos que desceram e voltaram. A sétima fila, embaixo, está cercada de vermelho. Tem quatro riscos e nenhum corte. Ao lado, cinco nomes que ninguém apaga, e a letra não é do Agostinho. O giz no parapeito está gasto de um lado só, como se alguém riscasse de baixo para cima.'));
  em('cantina',2.6,'As cinco tigelas',()=>showDialogue('As cinco tigelas','Cinco tigelas no balcão da cantina, separadas das outras. Estão limpas e ainda mornas, de boca para cima. No fundo de cada uma alguém riscou quatro traços com a ponta da faca, sem o quinto.'));
  em('portal',3,'Ouvir atrás do portal',()=>showDialogue('A mina velha','A porta está fechada por fora, com barras novas em ferro velho. Do outro lado não vem som nenhum. É isso que incomoda: em Ferrugal, até a pedra bate.'));
  /* ================= TEMPO ================= */
  let tt=0,un=0;const olho=new THREE.Vector3(1e9,0,0),lc=new THREE.Vector3();
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,d=hyp(p.x-C.F.x,p.z-C.F.z),on=player.zone==='vila'&&d<1500;if(on&&d<900&&!fase)C.monta();
    raiz.visible=on&&!!O;C.yJ=on&&d<200?floorYAt('vila',p.x,p.z):undefined;if(!raiz.visible)return;tt+=dt;U.t.value=tt;U.noite.value=ss(.3,.75,dayCycle.darkness||0);U.dens.value=scene.fog?scene.fog.density:0;
    camera.updateMatrixWorld();raiz.worldToLocal(lc.setFromMatrixPosition(camera.matrixWorld));U.cam.value.copy(lc);un-=dt;if(un<=0||olho.distanceTo(lc)>.7){un=.5;olho.copy(lc);detalhe(O.L,lc);}
    O.ar.visible=d<650;if(d<260)gira(O.G,tt);};
}
