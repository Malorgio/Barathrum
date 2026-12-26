/* ---------- AS SERRAS NOVAS (aprovadas em 25/12; ?serra=velha volta às antigas, só para comparar) ----------
   Tira do horizonte os marcos chapados da V7 (torre, vigia, aqueduto e portal sem textura), que nenhum texto cita e que o céu novo denunciava. */
if(V8.serraNova){
  const some=V8.marcosVelhos=[],velhoM=m=>m.isMeshBasicMaterial&&m.fog===false&&m.blending===THREE.NormalBlending;
  for(const o of[...scene.children]){if(o.isInstancedMesh||o===skyGroup||o===celestialGroup||o.userData.keep||Math.hypot(o.position.x,o.position.z)<120)continue;
    const L=o.isMesh?[o]:o.isGroup?o.children:[];if(L.length&&L.every(c=>c.isMesh&&!Array.isArray(c.material)&&velhoM(c.material))){some.push(o);scene.remove(o);}}
  /* a escultura: anel fino com o chão de verdade, mais o quanto a pedra muda de longe */
  const S=V8.serras={},NA=1080,NR=88,NV=(NA+1)*(NR+1);
  S.pronta=(async()=>{const t0=performance.now(),D=await __pacote('serras'),b=Uint8Array.from(atob(D.relevo),c=>c.charCodeAt(0)).buffer,H=new Uint16Array(b,0,NV),DR=new Int16Array(b,NV*2,NV),D2=new Int16Array(b,NV*4,65536),D3=new Int16Array(Uint8Array.from(atob(D.relevo2),c=>c.charCodeAt(0)).buffer);
    const foto=u=>new Promise((ok,ruim)=>new THREE.TextureLoader().load(u,t=>{t.flipY=false;t.colorSpace=THREE.NoColorSpace;t.anisotropy=8;t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.needsUpdate=true;ok(t);},undefined,ruim));
    const[pe,ve,pe2,ve2]=await Promise.all([foto(D.pele),foto(D.veio),foto(D.pele2),foto(D.veio2)]);
    const um=(D2,x,z)=>{const a=(x+1100)/2200*256-.5,b=(z+1100)/2200*256-.5;if(a<0||b<0||a>=255||b>=255)return 0;const i=a|0,j=b|0,u=a-i,v=b-j,k=j*256+i;return((D2[k]*(1-u)+D2[k+1]*u)*(1-v)+(D2[k+256]*(1-u)+D2[k+257]*u)*v)/80;},del=S.del=(x,z)=>um(D2,x,z)+um(D3,x+300,z-1700);
    const P=new Float32Array(NV*3),N=new Float32Array(NV*3),C=new Float32Array(NV*3),E=new Float32Array(NV),A=new Float32Array(NV).fill(1),I=[];
    for(let j=0;j<=NR;j++){const r=V8.mix(196,1050,Math.pow(j/NR,1.35));for(let i=0;i<=NA;i++){const a=i/NA*Math.PI*2,k=j*(NA+1)+i;P[k*3]=Math.cos(a)*r;P[k*3+1]=H[k]/80-60-(j?0:5);P[k*3+2]=Math.sin(a)*r;N[k*3+1]=1;const q=.8+.4*V8.noise(P[k*3]*.03,P[k*3+2]*.03);C[k*3]=.090*q;C[k*3+1]=.092*q;C[k*3+2]=.050*q;E[k]=DR[k]/80;}}
    for(let j=0;j<NR;j++)for(let i=0;i<NA;i++){const a=j*(NA+1)+i;if(P[a*3+2]>240&&P[a*3+5]>240&&P[(a+NA+1)*3+2]>240&&P[(a+NA+2)*3+2]>240)continue;I.push(a,a+NA+2,a+1,a,a+NA+1,a+NA+2);}
    const g=new THREE.BufferGeometry(),at=(n,v,s)=>g.setAttribute(n,new THREE.BufferAttribute(v,s));at('position',P,3);at('normal',N,3);at('color',C,3);at('aDel',E,1);at('aNeve',A,1);g.setIndex(I);
    /* as outras malhas de longe ganham a mesma mudança */
    const muda=m=>{if(!m)return;const p=m.geometry.attributes.position,d=new Float32Array(p.count);for(let k=0;k<p.count;k++)d[k]=del(p.getX(k),p.getZ(k));m.geometry.setAttribute('aDel',new THREE.BufferAttribute(d,1));};
    for(const m of[V8.longeM,V8.longeNO,V8.longeNE,V8.longeW,V8.longeU])muda(m);
    V8.valeG.traverse(m=>{if(!m.isMesh)return;if(m.isInstancedMesh){const d=new Float32Array(m.count),a=m.instanceMatrix.array;for(let k=0;k<m.count;k++)d[k]=del(a[k*16+12],a[k*16+14]);m.geometry.setAttribute('aDel',new THREE.InstancedBufferAttribute(d,1));}else if(m.geometry.attributes.aMix)muda(m);});
    const velha=V8.range.geometry;V8.range.geometry=g;velha.dispose();V8.serraU.tPele.value=pe;V8.serraU.tVeio.value=ve;V8.serraU.tPele2.value=pe2;V8.serraU.tVeio2.value=ve2;V8.serraU.serOk.value=1;S.ok=1;S.tri=I.length/3;S.ms=Math.round(performance.now()-t0);
  })().catch(e=>{console.error('Serras',e);S.erro=String(e&&e.stack||e);});
  /* céu fechado: a montanha não pode ser mais clara que a nuvem atrás dela; escurece com a altura, e o pé continua na cor da névoa */
  const _us=updateSky;updateSky=function(dt){_us(dt);const n=V8.nuvens;V8.serraU.uFecha.value=n?1-.50*n.cl.w*Math.min(1,n.cm.x*1.2):1;V8.serraU.uFn.value=V8.ss(.0085,.015,scene.fog.density);/* tempo virando: a névoa do pé da serra some junto com a do chão */};
}
