/* ---------- V8.62b — O SAVE DE ANTES DA ILHA NOVA ----------
   Quatro cidades mudaram de lugar (16a). Quem salvou numa delas acorda na mesma rua, no lugar novo; quem
   salvou no caminho, além de onde a estrada antiga foi mantida, acorda no último ponto dela que não mudou.
   O save novo leva a marca mapa:2 e nunca passa por aqui. */
{
  const hyp=Math.hypot,RS=()=>[V8.noroeste,V8.nordeste,V8.oeste,V8.sudeste];
  const muda=V8.saveIlha=(x,z)=>{const r=hyp(x,z);if(r<1500)return[x,z];for(const R of RS())if(hyp(x-R.F0.x,z-R.F0.z)<450)return[x-R.F0.x+R.F.x,z-R.F0.z+R.F.z];
    if(z>900&&x>-1700&&x<1400&&z<3000)return[x,z];/* a estrada de Salmoura e Salmoura não mudaram */
    let b=-2,B=null;for(const R of RS()){const c=(x*R.F0.x+z*R.F0.z)/(r*hyp(R.F0.x,R.F0.z));if(c>b){b=c;B=R;}}
    for(let i=0;i<=B.N;i++)if(hyp(B.PX[i],B.PZ[i])>1420)return[B.PX[i],B.PZ[i]];return[x,z];};
  const _p=V8.paraSave;V8.paraSave=(...a)=>({..._p(...a),mapa:2});
  const _as=applySave;applySave=function(d){if(!(d.v8&&d.v8.mapa===2)){d=JSON.parse(JSON.stringify(d));if(d.player&&d.player.zone==='vila')[d.player.x,d.player.z]=muda(d.player.x,d.player.z);if(d.respawn)[d.respawn.x,d.respawn.z]=muda(+d.respawn.x||0,+d.respawn.z||7);}return _as(d);};
}
