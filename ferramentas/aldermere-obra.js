/* ---------- V8.89zh — ALDERMERE NOVA: A OBRA ----------
   GERADO por ferramentas/aldermere.py (molde: ferramentas/aldermere-obra.js). A cidade da prévia
   (previas/vila-nevoeiro/cidade), assada por cidade/assar.html. Em montagem: só abre com ?aldermere=nova.
   Sem o parâmetro nada carrega e o jogo segue com a vila antiga. */
if(/[?&]aldermere=nova/.test(location.search)){
  const FE=V8.ferrugal,{ss}=V8,max=Math.max,abs=Math.abs,hyp=Math.hypot,THR=T3,M={},AL=V8.aldermere={M};
  const raiz=new THREE.Group();raiz.name='aldermere';raiz.userData.keep=true;raiz.visible=false;scene.add(raiz);AL.raiz=raiz;
/*VESTE*/
  const materiais=async A=>{const N=['rough_plaster_brick_04','damaged_plaster','weathered_brown_planks','castle_brick_02_red','sandstone_blocks_05','rock_wall_08','brown_mud_leaves_01'],T={},L=new THREE.TextureLoader(),le=async(u,c)=>{const x=await L.loadAsync(u);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=8;if(c)x.colorSpace=THREE.SRGBColorSpace;return x;};
    await Promise.all(N.map(async n=>{const t={map:await le(A[n+'_c'],1),normalMap:await le(A[n+'_n'])};if(A[n+'_r'])t.roughnessMap=await le(A[n+'_r']);T[n]=t;}));const[cim,reb,tab,tij,can,mur,lam]=N.map(n=>T[n]);
/*MATERIAIS*/
    /* peças sem foto: a cor já vem no vértice */
    const liso=(cor,o={},r=.8)=>veste(new THREE.MeshStandardMaterial({color:cor,roughness:r,...o.m}),{musgo:0,escorre:0,pe:0,molha:0,...o.o});
    M.pano=liso(0xffffff,{o:{escorre:.6,pe:.4}},.95);M.folha=liso(0x6a7050,{m:{side:THREE.DoubleSide},o:{lampiao:.35}},.8);M.cera=liso(0xe8dcc0);M.abob=liso(0x8c887c,{},.95);M.agua=liso(0x0a0c0b,{m:{envMapIntensity:.2}},.2);
    M.vidroU=liso(0x4a3a28,{m:{emissive:0xff9a48,emissiveIntensity:.35,side:THREE.DoubleSide}},.2);M.vidroEU=liso(0x39423f,{m:{side:THREE.DoubleSide}},.2);M.vitral=M.vidroEU;M.vitralD=liso(0x3a4660,{m:{emissive:0x2a3a55,emissiveIntensity:.3,side:THREE.DoubleSide}},.3);M.chama=new THREE.MeshBasicMaterial({color:0xffb050});M.brasa=new THREE.MeshBasicMaterial({color:0xff6a20});
    Object.assign(M.terra,{polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
    for(const k in M){M[k].name=k;M[k].userData.v8a=true;if(M[k].vertexColors)M[k].color.multiplyScalar(2);}};
  let O=null,fase=0;const lc=new THREE.Vector3(),olho=new THREE.Vector3(1e9,0,0),dq=(p,c,r)=>hyp(max(0,abs(p.x-c[0])-r),max(0,abs(p.z-c[1])-r));
  const DET=AL.DET={perto:18,meio:50},detalhe=p=>{for(const o of O.L){const d=o.userData,lg=dq(p,[(Math.floor(d.c[0]/32)+.5)*32,(Math.floor(d.c[1]/32)+.5)*32],16)>DET.meio;o.visible=d.lod===3?lg:!lg&&(d.lod===0)===(dq(p,d.c,8)<DET.perto);}};
  /* a vila antiga some do desenho: etiquetas de 88b, 89 e 89d */
  const VELHA=new Set(['casa','casas','sombraCasas','vilaDentro','vila','stCuthbert','trigo','couve','arada','lama','a Igreja de St. Cuthbert']),velhos=[];AL.esconde=()=>{const c=new THREE.Vector3();scene.traverse(o=>{if(!(VELHA.has(o.userData.tag)||VELHA.has(o.name)))return;if(o.isMesh&&!o.isInstancedMesh){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();c.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld);}else c.setFromMatrixPosition(o.matrixWorld);if(hyp(c.x,c.z+20)<170)velhos.push(o);});for(const o of velhos)o.visible=false;return velhos.length;};
  AL.monta=()=>{if(fase)return AL.pronta;fase=1;return AL.pronta=(async()=>{const t0=performance.now(),A=await __pacote('aldermere');await materiais(A);O=await FE.abre(A.obra,M,raiz);for(const o of O.L){o.castShadow=o.userData.lod===1&&!['agua','chama','brasa','folha'].includes(o.name);}
    try{await renderer.compileAsync(raiz,camera,scene);}catch(e){}AL.esconde();raiz.visible=true;AL.ms=performance.now()-t0;V8.aldermerePronta=1;})().catch(e=>{console.error('Aldermere',e);AL.erro=String(e&&e.stack||e);});};
  (V8.obras=V8.obras||[]).push({perto:(x,z)=>hyp(x,z+20)<300,monta:()=>AL.monta(),pronta:()=>!!V8.aldermerePronta||!!AL.erro});
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const on=player.zone==='vila'&&hyp(player.pos.x,player.pos.z+20)<900;if(on&&!fase)AL.monta();raiz.visible=on&&!!O&&!!V8.aldermerePronta;if(!raiz.visible)return;for(const o of velhos)o.visible=false;lc.setFromMatrixPosition(camera.matrixWorld);if(olho.distanceTo(lc)>.7){olho.copy(lc);detalhe(lc);}};
}
