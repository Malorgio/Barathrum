/* ---------- V8.89zzc0 — A POSE SOBE ANTES DA PINTURA ----------
   Medido em 27/12 (M1, chegada de Salmoura): 16 corpos de 77 mil triângulos custavam 9,5 ms de um quadro de 38.
   O motor manda a textura dos ossos de cada corpo no meio da pintura; na placa da Apple isso interrompe a tela, guarda, manda e retoma, uma vez por corpo.
   Aqui todas sobem de uma vez, antes do primeiro traço. A pose, o corpo e a gente são os mesmos. V8.poseAntes.liga=false volta ao que era, para comparar. */
{
  const P=V8.poseAntes={liga:true,n:0},pr=THREE.Skeleton.prototype,up=pr.update;let pintando=false,vistos=new Set(),antes=new Set(),prontos=new Set();
  pr.update=function(){if(pintando){vistos.add(this);if(prontos.has(this))return;}up.call(this);};
  const a=scene.onBeforeRender,d=scene.onAfterRender;
  /* quem foi pintado no quadro passado quase sempre é pintado neste; quem acabou de aparecer segue pelo caminho antigo, uma vez só */
  scene.onBeforeRender=function(r,...q){a.call(this,r,...q);const t=antes;antes=vistos;vistos=t;vistos.clear();prontos.clear();
    if(P.liga)for(const s of antes){if(!s.boneTexture)continue;up.call(s);r.initTexture(s.boneTexture);prontos.add(s);}P.n=prontos.size;pintando=true;};
  scene.onAfterRender=function(...q){pintando=false;d.apply(this,q);};
}
