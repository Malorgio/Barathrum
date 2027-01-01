/* medidores visuais (nuvem): piscar entre dois quadros com a câmera meio ponto ao lado, e o que surge do nada andando em frente */
window.__vis=window.__vis||{};
{
const R=renderer,gl=R.getContext(),V=__vis;
const rend0=V.rend0||(V.rend0=R.render);
R.render=function(s,c){const r=rend0.apply(this,arguments);if(V.ler&&s===scene&&c===camera&&!R.getRenderTarget()){const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;const b=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,b);V.img={w,h,b};V.ler=0;}return r;};
const raf=()=>new Promise(r=>requestAnimationFrame(r));
const grab=async()=>{for(let i=0;i<2;i++)await raf();V.ler=1;for(let i=0;i<30&&V.ler;i++)await raf();return V.img;};
const lum=(b,i)=>(.2126*b[i]+.7152*b[i+1]+.0722*b[i+2])/255;
/* piscar: n pares de quadros, câmera ε rad para o lado e de volta; conta pontos que mudam mais que lim */
window.pisca=async(n=3,lim=.18,e=.0005)=>{const p0=window.__v8.pausa;window.__v8.pausa=1;const y0=camYaw;/* espera a cena assentar: dois quadros parados iguais */let assenta=0;for(const t0=performance.now();performance.now()-t0<90000;){const a0=await grab(),b0=await grab();let c=0;for(let i=0;i<a0.b.length;i+=16)if(Math.abs(lum(a0.b,i)-lum(b0.b,i))>lim)c++;assenta=c;if(c<5)break;await new Promise(r=>setTimeout(r,3000));}let tot=0,px=0;let mask=null;
  for(let k=0;k<n;k++){camYaw=y0;const a=await grab();camYaw=y0+e;const b=await grab();const {w,h}=a;if(!mask)mask=new Uint8Array(w*h);let c=0;
    for(let i=0,j=0;i<a.b.length;i+=4,j++){if(Math.abs(lum(a.b,i)-lum(b.b,i))>lim){c++;mask[j]++;}}tot+=c;px=w*h;}
  camYaw=y0;window.__v8.pausa=p0;V.mask=mask;
  /* onde: terços da tela (em cima = longe) */const {w,h}=V.img;const faixa=[0,0,0];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(mask[y*w+x])faixa[Math.min(2,Math.floor((h-1-y)/h*3))]++;
  return{assentou:assenta<5,pct:+(100*tot/n/px).toFixed(3),pontos:Math.round(tot/n),emCima:faixa[0],meio:faixa[1],embaixo:faixa[2]};};
/* desenha a máscara por cima da tela, para a foto */
window.mascara=(on=true)=>{let cv=document.getElementById('__mask');if(!on){if(cv)cv.remove();return 0;}const {w,h}=V.img,m=V.mask;if(!cv){cv=document.createElement('canvas');cv.id='__mask';cv.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:99999;pointer-events:none';document.body.appendChild(cv);}cv.width=w;cv.height=h;const x=cv.getContext('2d'),d=x.createImageData(w,h);
  for(let y=0;y<h;y++)for(let i=0;i<w;i++){const s=((h-1-y)*w+i),t=(y*w+i)*4,b=V.img.b,v=m[s];d.data[t]=v?255:b[s*4]*.45;d.data[t+1]=v?40:b[s*4+1]*.45;d.data[t+2]=v?40:b[s*4+2]*.45;d.data[t+3]=255;}x.putImageData(d,0,0);return 1;};
/* surgir do nada: anda em frente em passos; conta o que aparece no miolo da tela (não entrou pelo lado) e a que distância */
window.surge=async(passos=30,m=2)=>{const rbd=R.renderBufferDirect,vis=new Map();let on=false;const T=new (camera.position.constructor)();
  const K=(x,z)=>Math.round(x*2)+','+Math.round(z*2);
  R.renderBufferDirect=function(c,s,g,mat,o,gr){if(on&&c===camera&&!vis.has(o.id)){const L=[];
      if(o.isInstancedMesh){const a=o.instanceMatrix.array,n=o.count,e=o.matrixWorld.elements;for(let i=0;i<n;i++){const x=a[i*16+12],y=a[i*16+13],z=a[i*16+14];L.push([e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14],0,Math.hypot(a[i*16],a[i*16+1],a[i*16+2])]);}}
      else if(g.isInstancedBufferGeometry){let at=null;for(const k in g.attributes){const q=g.attributes[k];if(q.isInstancedBufferAttribute&&q.itemSize>=3){at=q;break;}}if(at){const n=Math.min(g.instanceCount,at.count);for(let i=0;i<n;i++)L.push([at.getX(i),at.getY(i),at.getZ(i)]);}}
      else{if(!g.boundingSphere)try{g.computeBoundingSphere();}catch(x){}const bs=g.boundingSphere;if(bs){T.copy(bs.center).applyMatrix4(o.matrixWorld);const r=bs.radius*o.matrixWorld.getMaxScaleOnAxis();if(r>=.3&&r<=400)L.push([T.x,T.y,T.z,r]);}}
      vis.set(o.id,{o,L});}return rbd.apply(this,arguments);};
  const tag=o=>(o.userData.tag||o.name||(o.parent&&(o.parent.userData.tag||o.parent.name))||'?')+(o.isInstancedMesh?' inst':'');
  const fv=new (camera.position.constructor)();camera.getWorldDirection(fv);const dx=fv.x/Math.hypot(fv.x,fv.z),dz=fv.z/Math.hypot(fv.x,fv.z);
  const proj=(x,y,z)=>{T.set(x,y,z).project(camera);return T;};
  let prev=null,prev2=null;const S={},B=[0,0,0,0];let total=0,trocas=0;
  for(let k=0;k<=passos;k++){vis.clear();on=true;await raf();await raf();on=false;const glob=new Set(),items=[];
    for(const[id,e]of vis)for(const p of e.L){const kk=K(p[0],p[2]);glob.add(kk);items.push([e.o,p,kk]);}
    if(prev){for(const[o,p,kk]of items){if(prev.has(kk)||prev2&&prev2.has(kk))continue;const[x,y,z]=p;
        /* o mesmo objeto, com força de surgir: o fator que o próprio material usa (V8.cresce) */const f=o.material&&o.material.userData&&o.material.userData.cresceEm?o.material.userData.cresceEm(x,z):1;if(f<.05||p[4]!==undefined&&p[4]<.05){trocas++;continue;}/* p[4]: escala da peça (V8.cresceAoEntrar nasce com .001) */
        const d=Math.hypot(x-camera.position.x,z-camera.position.z);if(d>420)continue;const q=proj(x,y,z);if(q.z>1||Math.abs(q.x)>.55||Math.abs(q.y)>.7)continue;
        const b=d<50?0:d<100?1:d<200?2:3;B[b]++;total++;const t=tag(o);S[t]=S[t]||[0,0,1e9];S[t][0]++;S[t][1]+=d;S[t][2]=Math.min(S[t][2],d);}}
    prev2=prev;prev=glob;player.pos.x+=dx*m;player.pos.z+=dz*m;}
  R.renderBufferDirect=rbd;
  return{andou:passos*m,total,invisiveis:trocas,ate50:B[0],a100:B[1],a200:B[2],a420:B[3],quem:Object.entries(S).sort((a,b)=>b[1][0]-a[1][0]).slice(0,10).map(([t,v])=>t+': '+v[0]+' (media '+Math.round(v[1]/v[0])+' m, mais perto '+Math.round(v[2])+' m)')};};
}
window.assenta=(R=150)=>{const cp=player.pos,V=camera.position.constructor,M=new camera.matrixWorld.constructor(),v=new V(),out={},mal=[];
scene.updateMatrixWorld(true);
scene.traverse(o=>{if(!o.visible)return;let p=o;while(p){if(!p.visible)return;p=p.parent;}
 const nm=(o.name||(o.material&&o.material.name)||o.geometry&&o.geometry.type||'?').slice(0,18);
 if(o.isInstancedMesh){const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const y0=g.boundingBox.min.y;
  for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);M.premultiply(o.matrixWorld);v.set(0,y0,0).applyMatrix4(M);const dx=v.x-cp.x,dz=v.z-cp.z;if(dx*dx+dz*dz>R*R)continue;
   const sy=Math.hypot(M.elements[4],M.elements[5],M.elements[6]),h=groundH(v.x,v.z),d=v.y-h,k=out[nm]||(out[nm]={n:0,flut:0,enterra:0,pior:0});k.n++;
   if(d>.25){k.flut++;if(d>k.pior){k.pior=+d.toFixed(2);k.onde=[v.x|0,v.z|0];}}if(d<-1.5*Math.max(sy,.3))k.enterra++;}}
 else if(o.isMesh&&!o.isSkinnedMesh&&o.geometry&&o.geometry.attributes.position&&o.geometry.attributes.position.count>40){const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();
  const b=g.boundingBox,cs=[[b.min.x,b.min.z],[b.max.x,b.min.z],[b.min.x,b.max.z],[b.max.x,b.max.z]];let ymin=1e9,hmax=-1e9,hmin=1e9,cx=0,cz=0;
  for(const[x,z]of cs){v.set(x,b.min.y,z).applyMatrix4(o.matrixWorld);ymin=Math.min(ymin,v.y);const h=groundH(v.x,v.z);hmax=Math.max(hmax,h);hmin=Math.min(hmin,h);cx+=v.x/4;cz+=v.z/4;}
  const dx=cx-cp.x,dz=cz-cp.z,sz=Math.hypot(b.max.x-b.min.x,b.max.z-b.min.z);if(dx*dx+dz*dz>R*R||sz>60||sz<.5)return;
  const k=out['M:'+nm]||(out['M:'+nm]={n:0,flut:0,enterra:0,pior:0});k.n++;const d=ymin-hmax;if(d>.25){k.flut++;if(d>k.pior){k.pior=+d.toFixed(2);k.onde=[cx|0,cz|0];}}}});
const L=Object.entries(out).filter(([k,o])=>o.flut>0).sort((a,b)=>b[1].flut-a[1].flut).slice(0,14).map(([k,o])=>k+' '+o.flut+'/'+o.n+' pior '+o.pior+'@'+(o.onde||''));
const tot=Object.values(out).reduce((s,o)=>[s[0]+o.n,s[1]+o.flut,s[2]+o.enterra],[0,0,0]);return {tot,L};};
