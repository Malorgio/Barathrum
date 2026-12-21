(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));const a=window.__A;const Ab=V8.abertura;if(Ab){Ab.f='';Ab.on=false;}
setDayHour(a.h||12);player.zone=a.zone||'vila';player.pos.set(a.px??a.x,0,a.pz??a.z);await w(a.wait||2500);
camera.position.set(a.x,300,a.z+.01);camera.lookAt(a.x,0,a.z);camera.updateMatrixWorld();if(V8.tickShadow)V8.tickShadow();
const r=__F.mede(a.x,a.z,a.R,a.zone||'vila');const ig=q=>!(q.x>-15&&q.x<15&&q.z>-80&&q.z<-25);
const cl=(L,k)=>{const o=[];for(const q of L.filter(ig)){if(Math.max(...q.tam)<.02)continue;if(q.tam[1]<.005&&q[k]<.07)continue;if(o.some(p=>Math.hypot(p.x-q.x,p.z-q.z)<1.2&&Math.abs(p.y-q.y)<1)){continue;}o.push(q);}return o;};
const res={a,n:r.n,comp:r.comp,voa:cl(r.voa,'vao').filter(q=>q.vao>.03),pes:cl(r.pes,'vao'),canto:r.canto.filter(ig).slice(0,30),dif:__F.difChao(a.x,a.z,Math.min(a.R,25),.5)};
window.__R=window.__R||{};window.__R[a.nome]=res;return res;})()
