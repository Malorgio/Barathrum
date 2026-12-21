(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));const a=window.__A,L=a.L,CW=360,CH=240,nc=4;const Ab=V8.abertura;if(Ab){Ab.f='';Ab.on=false;}
const cv=document.createElement('canvas');cv.width=CW*nc;cv.height=CH*Math.ceil(L.length/nc);const g=cv.getContext('2d');g.font='bold 13px sans-serif';
if(a.clima!==undefined){const W=WEATHERS.find(q=>q.kind===(a.clima||'calma'));Object.assign(weather,W);for(const k in weather.cur)if(k in weather)weather.cur[k]=weather[k]||0;}
setDayHour(a.h||12);P.g.traverse(o=>o.layers.set(31));let i=0,lx=1e9,lz=1e9;for(const q of L)if(q[1]==null)q[1]=pisoH(q[0],q[2])+.1;else if(a.rel)q[1]+=pisoH(q[0],q[2]);
for(const q of L){player.zone=a.zone||'vila';const az0=q[5]??0.7,ppx=a.perto?(q[7]??q[0]):q[0]-Math.sin(az0)*9,ppz=a.perto?(q[8]??q[2]):q[2]-Math.cos(az0)*9;if(Math.hypot(q[0]-lx,q[2]-lz)>20){player.pos.set(ppx,0,ppz);lx=q[0];lz=q[2];await w(1500);}else{player.pos.set(ppx,0,ppz);await w(300);}P.g.visible=false;
  if(q[9]){setDayHour(q[9]);}if(q[10]){const W=WEATHERS.find(k=>k.kind===q[10]);Object.assign(weather,W);for(const k in weather.cur)if(k in weather)weather.cur[k]=weather[k]||0;await w(400);}
  const d=Math.max(1.3,(q[3]||1)*1.7),az=q[5]??0.7,el=q[6]??0.28;const cam=new T3.PerspectiveCamera(a.fov||50,CW/CH,.03,600);
  cam.position.set(q[0]+Math.sin(az)*Math.cos(el)*d,q[1]+Math.sin(el)*d,q[2]+Math.cos(az)*Math.cos(el)*d);cam.lookAt(q[0],q[1],q[2]);cam.updateMatrixWorld();
  camera.position.copy(cam.position);camera.quaternion.copy(cam.quaternion);if(V8.tickShadow)V8.tickShadow();
  renderer.render(scene,cam);renderer.render(scene,cam);const X=(i%nc)*CW,Y=Math.floor(i/nc)*CH;g.drawImage(renderer.domElement,X,Y,CW,CH);
  g.fillStyle='#000a';g.fillRect(X,Y,CW,18);g.fillStyle='#ffef6a';g.fillText(q[4]||String(i+1),X+5,Y+14);i++;}
P.g.traverse(o=>o.layers.set(0));return cv.toDataURL('image/jpeg',.85);})()
