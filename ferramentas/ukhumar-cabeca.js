/* ---------- V8.40b — UKHUMAR, A DO ZIGURATE: A OBRA ----------
   A praça babilônica das prévias, agora no terreno da ilha. A geometria é montada quando você
   chega perto, em fatias, e fica. Tudo é contado no referencial da cidade (x segue a estrada).
   Gerado uma vez por ferramentas/ukhumar.py. A planta (chão, passo, lugares) está em 16i. */
{
  const {ss}=V8,K=V8.ukhumar,{H0,mundo,local}=K,hyp=Math.hypot;
  const raiz=new THREE.Group();raiz.userData.keep=true;raiz.name='ukhumar';raiz.matrixAutoUpdate=true;
  {const[x,z]=mundo(0,0);raiz.position.set(x,H0,z);raiz.rotation.y=Math.atan2(-K.UZ,K.UX);raiz.visible=false;scene.add(raiz);raiz.updateMatrixWorld(true);}
  const folga=()=>new Promise(r=>setTimeout(r,0));
  let ATIVO=null;
