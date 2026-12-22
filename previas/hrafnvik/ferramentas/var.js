const g=rr.getContext(),px=new Uint8Array(4);const um=()=>{const t=performance.now();desenha(1);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);return performance.now()-t;};
const tx=['tMad','tRoc','tGra','tTer','tPed','tCas'];const ts=new Set();cena.traverse(o=>{});const am=n=>{if(ALVO.samples!==n){ALVO.samples=n;ALVO.dispose();}};
const V_={cheio:()=>{},am2:()=>am(2),am0:()=>am(0),semAgua:()=>{agua.visible=false;},semRefl:()=>refl(false),semSombraLida:()=>{rr.shadowMap.enabled=true;cena.traverse(o=>{if(o.isMesh)o.receiveShadow=false});},res75:()=>TAM(1200,675),res60:()=>TAM(960,540)};
const base=()=>{am(4);refl(true);TAM(1600,900);cena.traverse(o=>{if(o.isMesh)o.receiveShadow=true});};
const out={};for(const k in V_)out[k]=[];const T0=performance.now();let prim=1;while(performance.now()-T0<36e3){for(const k in V_){if(prim&&0)continue;base();V_[k]();arma('navio');um();um();for(let i=0;i<4;i++)out[k].push(um());await new Promise(z=>setTimeout(z,0));}prim=0;}
for(const k in out){const a=out[k].sort((x,y)=>x-y);console.log('VAR',k,'n',a.length,'min',a[0].toFixed(1),'q1',a[a.length>>2].toFixed(1),'med',a[a.length>>1].toFixed(1));}
