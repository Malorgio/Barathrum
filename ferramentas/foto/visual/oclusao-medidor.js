window.oclu=async()=>{const R=renderer,gl=R.getContext(),rbd=R.renderBufferDirect,Q=[],A=gl.ANY_SAMPLES_PASSED_CONSERVATIVE;
  const tag=o=>(o.userData.tag||o.name||(o.parent&&(o.parent.userData.tag||o.parent.name))||'?')+(o.isInstancedMesh?' inst':'');
  R.render(scene,camera);const ac=R.autoClear;R.autoClear=false;
  R.renderBufferDirect=function(c,s,g,mat,o,gr){if(c!==camera)return rbd.apply(this,arguments);const q=gl.createQuery();gl.beginQuery(A,q);const r=rbd.apply(this,arguments);gl.endQuery(A);
    const ix=g.index?g.index.count:(g.attributes.position?g.attributes.position.count:0);let dc=isFinite(g.drawRange.count)?Math.min(g.drawRange.count,ix):ix;if(gr)dc=Math.min(dc,gr.count);
    const n=o.isInstancedMesh?o.count:(g.isInstancedBufferGeometry?Math.min(g.instanceCount,1e7):1);Q.push({q,t:dc/3*n,tag:tag(o),tr:!!mat.transparent});return r;};
  try{R.render(scene,camera);}finally{R.renderBufferDirect=rbd;R.autoClear=ac;}
  for(let k=0;k<200&&Q.some(e=>!gl.getQueryParameter(e.q,gl.QUERY_RESULT_AVAILABLE));k++)await new Promise(r=>requestAnimationFrame(r));
  let T=0,H=0,D=0,DH=0;const S={};for(const e of Q){const v=gl.getQueryParameter(e.q,gl.QUERY_RESULT);gl.deleteQuery(e.q);T+=e.t;D++;if(!v){H+=e.t;DH++;S[e.tag]=(S[e.tag]||0)+e.t;}}
  return{chamadas:D,escondidas:DH,mtri:+(T/1e6).toFixed(3),mtriEscondidos:+(H/1e6).toFixed(3),pct:+(100*H/Math.max(T,1)).toFixed(1),quem:Object.entries(S).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k,v])=>k+' '+(v/1e3|0)+'k')};};
window.ruas=(n=5)=>{const P=V8.planta,L=[];for(let i=0;i<4000&&L.length<n;i++){const x=(Math.random()-.5)*420,z=(Math.random()-.5)*420;if(P.cidade(x,z)&&P.sdAgua(x,z)>=2&&P.naVia(x,z)>0&&L.every(p=>Math.hypot(p[0]-x,p[1]-z)>60))L.push([x|0,z|0]);}return L;};
