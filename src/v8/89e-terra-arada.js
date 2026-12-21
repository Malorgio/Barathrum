/* ---------- V8.29 — A TERRA ARADA DO SUDOESTE ----------
   Uma mancha de terra virada, de borda reta, fora do anel de sinos a sudoeste.
   Do chão se vê só uma faixa de sulcos entre as árvores. De cima (da torre, da encosta)
   aparece inteira, um retângulo de mão humana que ninguém na vila diz ter arado.
   O lugar é o mais livre de rua, casa, portão e árvore num leque a sudoeste. */
{
  const {ss,clamp,mix}=V8,hyp=Math.hypot,LX=36,LZ=19,R=V8.rnd(8821);
  const arvore=(x,z,m)=>obstacles.some(o=>!o.casa&&o.r<1.6&&hyp(o.x-x,o.z-z)<m+o.r);
  /* escolhe o lugar: leque de 200° a 250°, de 66 a 92 m do centro */
  let best=null;
  for(let a=200;a<=250;a+=5)for(let r=66;r<=92;r+=4){const t=a*Math.PI/180,cx=Math.cos(t)*r,cz=-Math.sin(t)*r,ry=-t+Math.PI/2+.12;
    const co=Math.cos(ry),si=Math.sin(ry);let ok=0,n=0,dh=[];
    for(let i=0;i<=8;i++)for(let j=0;j<=5;j++){const u=(i/8-.5)*LX,v=(j/5-.5)*LZ,x=cx+u*co+v*si,z=cz-u*si+v*co;n++;if(V8.livre(x,z,2.5)&&!arvore(x,z,1.2)&&!(x*x+z*z<62*62))ok++;dh.push(groundH(x,z));}
    const rel=Math.max(...dh)-Math.min(...dh),nota=ok/n-rel*.04;if(!best||nota>best.nota)best={cx,cz,ry,nota,ok:ok/n,rel};}
  const {cx:CX,cz:CZ,ry:RY}=best,co=Math.cos(RY),si=Math.sin(RY);V8.terraArada={x:CX,z:CZ,ry:RY,lx:LX,lz:LZ,livre:best.ok,desnivel:best.rel};
  const local=(x,z)=>{const a=x-CX,b=z-CZ;return[a*co-b*si,a*si+b*co];};
  /* a terra: sulcos ao comprido, leiva clara no lombo e sombra no fundo, um pouco de mato voltando nas pontas */
  const tela=document.createElement('canvas');tela.width=512;tela.height=512;const g=tela.getContext('2d'),img=g.createImageData(512,512),D=img.data;
  const bump=document.createElement('canvas');bump.width=bump.height=512;const gb=bump.getContext('2d'),ib=gb.createImageData(512,512),B=ib.data;
  for(let y=0;y<512;y++)for(let x=0;x<512;x++){const k=(y*512+x)*4,s=Math.sin((y/512)*Math.PI*2*16+V8.noise(x*.02,y*.02)*1.2),lomb=s*.5+.5,n=V8.fbm(x*.05,y*.05,3),n2=V8.noise(x*.3,y*.3),
      l=.55+lomb*.35+(n-.5)*.35+(n2-.5)*.12;D[k]=clamp(74*l,0,255);D[k+1]=clamp(56*l,0,255);D[k+2]=clamp(40*l,0,255);D[k+3]=255;B[k]=B[k+1]=B[k+2]=clamp(lomb*200+(n2-.5)*50,0,255);B[k+3]=255;}
  g.putImageData(img,0,0);gb.putImageData(ib,0,0);
  const T=new THREE.CanvasTexture(tela),TB=new THREE.CanvasTexture(bump);for(const t of[T,TB]){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(LX/12,LZ/12);t.anisotropy=8;}T.colorSpace=THREE.SRGBColorSpace;
  const m=new THREE.MeshStandardMaterial({map:T,bumpMap:TB,bumpScale:2.2,roughness:1,metalness:0,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,transparent:true});m.userData.v8a=true;
  /* a borda é reta, mas a terra se mistura com o chão nos últimos 60 cm */
  m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vQ;').replace('#include <uv_vertex>','#include <uv_vertex>\nvQ=uv;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vQ;').replace('#include <alphatest_fragment>',`#include <alphatest_fragment>
      {vec2 e=min(vQ,1.0-vQ)*vec2(${LX.toFixed(1)},${LZ.toFixed(1)});diffuseColor.a*=smoothstep(0.0,0.6,min(e.x,e.y));}`);};
  m.customProgramCacheKey=()=>'v8arada';
  const NX=72,NZ=38,geo=new THREE.PlaneGeometry(LX,LZ,NX,NZ);geo.rotateX(-Math.PI/2);const p=geo.attributes.position;
  for(let i=0;i<p.count;i++){const u=p.getX(i),v=p.getZ(i),x=CX+u*co+v*si,z=CZ-u*si+v*co;p.setXYZ(i,x,groundH(x,z)+.035,z);}
  geo.computeVertexNormals();geo.computeBoundingSphere();
  const mesh=new THREE.Mesh(geo,m);mesh.receiveShadow=true;mesh.userData.keep=true;mesh.userData.tag='arada';mesh.renderOrder=1;scene.add(mesh);
  /* capim não nasce na terra virada */
  {const sc=V8.semCapim;V8.semCapim=(x,z)=>{const[u,v]=local(x,z);if(Math.abs(u)<LX/2-.3&&Math.abs(v)<LZ/2-.3)return true;return!!(sc&&sc(x,z));};}
  /* touceira de trigo ou couve que caiu na mancha sai */
  {const m4=new THREE.Matrix4(),q=new THREE.Vector3(),z0=new THREE.Matrix4().makeScale(0,0,0);scene.traverse(o=>{if(!o.isInstancedMesh||!/^(trigo|couve)$/.test(o.userData.tag))return;let mx=false;for(let k=0;k<o.count;k++){o.getMatrixAt(k,m4);q.setFromMatrixPosition(m4).applyMatrix4(o.matrixWorld);const[u,v]=local(q.x,q.z);if(Math.abs(u)<LX/2&&Math.abs(v)<LZ/2){o.setMatrixAt(k,z0);mx=true;}}if(mx)o.instanceMatrix.needsUpdate=true;});}
  /* só na vila */
  const _tp=V8.tickPoderes;V8.tickPoderes=function(dt){_tp(dt);mesh.visible=player.zone==='vila';};
  /* quem pisa nela */
  addInteract('vila',CX,CZ,LZ/2,'Olhar a terra virada',()=>showDialogue('A terra virada','Sulcos retos, fundos, todos na mesma direção. Onde havia pedra grande, o sulco passa rente a ela sem desviar um palmo. Ninguém na vila tem arado com essa largura. No fim de cada sulco a terra está virada para fora, como se o arado tivesse saído do chão e não da borda.'));
}
