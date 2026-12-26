/* ---------- V8.88w — VILA DO NEVOEIRO E MOSTEIRO DOS ESCRIBAS: A OBRA ----------
   GERADO por ferramentas/nevoeiro.py (molde: ferramentas/nevoeiro-obra.js). A vila da prévia, assada uma vez
   (previas/nevoeiro-mosteiro/leve/assar.html) e aberta com o código e as fotos de Ferrugal. A planta está em 16n. */
{
  const N=V8.nevoeiro,PL=N.P,[OX,OY,OZ]=N.O,FE=V8.ferrugal,{ss,mix,clamp}=V8,hyp=Math.hypot,PI=Math.PI,abs=Math.abs,max=Math.max,min=Math.min,V3=(x,y,z)=>new THREE.Vector3(x,y,z);
  const raiz=new THREE.Group();raiz.name='nevoeiro';raiz.userData.keep=true;raiz.position.set(OX,OY,OZ);raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);N.obra=raiz;
  const folga=()=>new Promise(r=>setTimeout(r,0)),vn=(x,y,s)=>V8.noise(x+s*17.3,y+s*5.1);
  let sem=5;const R=()=>{sem=(Math.imul(sem,1664525)+1013904223)>>>0;return sem/4294967296;},r_=(a,b)=>a+(b-a)*R();
  const U=FE.novoU(0),M={};N.U=U;N.M=M;
/*MATERIAIS*/
/*RUIDO*/
/*ARVORES*/
  const desgz=async s=>{const t=atob(s),u=new Uint8Array(t.length);for(let i=0;i<t.length;i++)u[i]=t.charCodeAt(i);return new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());};
  /* ================= O CHÃO DA VILA ================= um ponto por metro; quadras de 32 com passo 1, 2 ou 4 por dentro e a borda inteira, para não abrir fresta */
  const CHAO=[];async function chao(D){const X0=-180,Z0=-280,W=381,H=561,NN=W*H,P=new Float32Array(NN*3),Nn=new Int8Array(NN*4),G=new Uint8Array(NN*4),A=new Uint8Array(NN*4),Lz=new Uint8Array(NN*2),B=new Uint8Array(NN),T=32;let t0=performance.now();/* com a tela de carga aberta, cada passada trabalha mais */const vez=async()=>{if(performance.now()-t0>(V8.montaChao?45:12)){await folga();t0=performance.now();}},ha=(k,x,z)=>P[k*3+1]>-90?P[k*3+1]-.035:N.alt(x,z);
    for(let j=0,k=0;j<H;j++){for(let i=0;i<W;i++,k++){const x=X0+i,z=Z0+j,d=N.lado(x,z);P[k*3]=x;P[k*3+2]=z;if(d>4){P[k*3+1]=-99;continue;}P[k*3+1]=N.alt(x,z)+.035;B[k]=clamp(-d/8,0,1)*255;}await vez();}
    for(let j=1,k;j<H-1;j++){await vez();for(let i=1;i<W-1;i++){k=j*W+i;if(P[k*3+1]<-90)continue;const x=X0+i,z=Z0+j,a=ha(k-1,x-1,z)-ha(k+1,x+1,z),b=ha(k-W,x,z-1)-ha(k+W,x,z+1),l=hyp(a,2,b);Nn[k*4]=a/l*127;Nn[k*4+1]=254/l;Nn[k*4+2]=b/l*127;for(let q=0;q<4;q++)G[k*4+q]=D[q*NN+k];A[k*4]=127;A[k*4+1]=B[k];A[k*4+2]=60;A[k*4+3]=D[4*NN+k];Lz[k*2]=D[5*NN+k];Lz[k*2+1]=D[6*NN+k];}}
    await folga();const at={position:new THREE.BufferAttribute(P,3),normal:new THREE.BufferAttribute(Nn,4,true),aG:new THREE.BufferAttribute(G,4,true),aA:new THREE.BufferAttribute(A,4,true),aL:new THREE.BufferAttribute(Lz,2,true)},tem=k=>P[k*3+1]>-90&&P[k*3+4]>-90&&P[(k+W)*3+1]>-90&&P[(k+W+1)*3+1]>-90&&(B[k]||B[k+1]||B[k+W]||B[k+W+1]);
    for(let b=0;b<H-1;b+=T)for(let a=0;a<W-1;a+=T){const x1=min(a+T,W-1),z1=min(b+T,H-1),ts=[];for(const s of[1,2,4]){const I=[];for(let j=b;j<z1;j+=s)for(let i=a;i<x1;i+=s){const ie=min(i+s,x1),je=min(j+s,z1);let todo=1,al=0;for(let v=j;v<je;v++)for(let u=i;u<ie;u++)tem(v*W+u)?al=1:todo=0;if(!al)continue;if(s===1||!todo||ie-i<s||je-j<s){for(let v=j;v<je;v++)for(let u=i;u<ie;u++){const q=v*W+u;if(tem(q))I.push(q,q+W,q+1,q+1,q+W,q+W+1);}continue;}
       const c=(j+s/2)*W+i+s/2,V=[],bz=i===a,bd=ie===x1,bc=j===b,bb=je===z1;for(let v=j;v<je;v+=bz?1:s)V.push(v*W+i);for(let u=i;u<ie;u+=bb?1:s)V.push(je*W+u);for(let v=je;v>j;v-=bd?1:s)V.push(v*W+ie);for(let u=ie;u>i;u-=bc?1:s)V.push(j*W+u);for(let q=0;q<V.length;q++)I.push(c,V[q],V[(q+1)%V.length]);}
      if(!I.length)continue;const g=new THREE.BufferGeometry();for(const n in at)g.setAttribute(n,at[n]);g.setIndex(I);const bx=new THREE.Box3(),v=V3();for(const i of I)bx.expandByPoint(v.fromArray(P,i*3));g.boundingBox=bx;g.boundingSphere=bx.getBoundingSphere(new THREE.Sphere());const o=new THREE.Mesh(g,M.solo);o.name='solo';o.receiveShadow=true;o.matrixAutoUpdate=false;o.userData={keep:true};o.visible=false;raiz.add(o);ts.push(o);}
     if(ts.length)CHAO.push([ts,[X0+(a+x1)/2,Z0+(b+z1)/2],(x1-a)/2]);await vez();}}
  /* ================= CARREGAR ================= */
  let O=null,fase=0;const perto=(x,z)=>hyp(x-OX-20,z-OZ-30)<430;
  (V8.obras=V8.obras||[]).push({perto,monta:()=>N.monta(),pronta:()=>!!V8.nevoeiroPronta||!!N.erro});
  N.monta=()=>{if(fase)return N.pronta;fase=1;return N.pronta=(async()=>{const t0=performance.now(),mk=n=>N.passos.push([n,performance.now()-t0|0]);N.passos=[];const[A,F]=await Promise.all([__pacote('nevoeiro'),__pacote('ferrugal-fotos')]);mk('pacote');
      N.grade(await desgz(A.grade));mk('grade');await FE.fotos(F);mk('fotos');await materiais(A);mk('materiais');const q=await FE.abre(A.obra,M,raiz);mk('obra');for(const o of q.L){const l=o.userData.lod;if(l!==1&&l!==2)o.visible=false;o.castShadow=o.castShadow||l===1;if(l===3)o.castShadow=false;}
      await chao(await desgz(A.chao));mk('chao');arvores();mk('arvores');const ms=[];raiz.traverse(o=>o.isMesh&&ms.push(o.material));ruidoLeve(ms);for(const m in M)M[m].userData.v8a=true;
      N.aqueceMs=await V8.aquece(raiz);mk('aquece');O=q;raiz.visible=true;detalhe(lc.setFromMatrixPosition(camera.matrixWorld).sub(raiz.position));N.ms=performance.now()-t0;V8.nevoeiroPronta=1;})().catch(e=>{console.error('Nevoeiro',e);N.erro=String(e&&e.stack||e);});};
  /* três níveis por quadra: placa por placa até 26 m, simples até 60 m, bloco de 32 m daí em diante */
  const DET=N.DET={perto:26,meio:60},dq=(p,c,r)=>hyp(max(0,abs(p.x-c[0])-r),max(0,abs(p.z-c[1])-r));
  const detalhe=p=>{for(const[ts,c,r]of CHAO){const d=dq(p,c,r),k=d<30?0:d<110?1:2;ts.forEach((o,i)=>o.visible=i===min(k,ts.length-1));}
    for(const o of O.L){const d=o.userData;if(d.lod!==2){const lg=dq(p,[(Math.floor(d.c[0]/32)+.5)*32,(Math.floor(d.c[1]/32)+.5)*32],16)>DET.meio;if(d.lod===3)o.visible=lg;else{const pt=dq(p,d.c,8)<DET.perto;o.visible=!lg&&(d.lod===0?pt:!pt);}}
      if(o.visible&&!o.material.transparent)o.renderOrder=-500+min(300,o.geometry.boundingBox.distanceToPoint(p));}};
  /* ================= O QUE JÁ ESTAVA LÁ ================= a fita da estrada velha e a serra de longe descem sob o chão da vila */
  scene.getObjectByName('v8oeste').traverse(o=>{const t=o.userData.tag;if(!o.isMesh||o.isInstancedMesh||t!=='estrada'&&t!=='serra')return;const p=o.geometry.attributes.position;let m=0;for(let i=0;i<p.count;i++){const d=-N.lado(p.getX(i)-OX,p.getZ(i)-OZ);if(d>(t==='serra'?14:5)){p.setY(i,p.getY(i)-(t==='serra'?7:1.5));m=1;}}if(m)p.needsUpdate=true;});
  {const s=V8.semCapim;V8.semCapim=(x,z)=>N.semCapim(x,z)||!!(s&&s(x,z));}
  const lugar={id:'nevoeiro',name:'Vila do Nevoeiro',x:OX+13,z:OZ-28,r:130};PLACES.push(lugar);V8.lugarTipo.nevoeiro='igreja';V8.lugaresBussola.push({id:lugar.id,x:lugar.x,z:lugar.z});
  /* ================= TEMPO ================= */
  let tt=0,un=0;const olho=V3(1e9,0,0),lc=V3();
  const _tw=V8.tickWorld;V8.tickWorld=function(dt){_tw(dt);const p=player.pos,d=hyp(p.x-OX-20,p.z-OZ-30),on=player.zone==='vila'&&d<1500;if(on&&d<800&&!fase)N.monta();
    raiz.visible=on&&!!O;if(!raiz.visible)return;tt+=dt;U.t.value=tt;U.noite.value=ss(.3,.75,dayCycle.darkness||0);
    lc.setFromMatrixPosition(camera.matrixWorld).sub(raiz.position);U.cam.value.copy(lc);un-=dt;if(un<=0||olho.distanceTo(lc)>.7){un=.5;olho.copy(lc);detalhe(lc);}};
}
