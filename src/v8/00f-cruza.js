/* ---------- V8.00f — TROCA EM TRAMA (screen-door cross-fade) ----------
   Quando uma coisa passa de modelo a retrato (ou de uma versão a outra) numa distância, a troca seca se vê: a árvore "estala".
   Aqui os dois existem numa faixa de distância, e cada ponto da tela mostra um ou outro, numa trama 4×4 que muda com a distância:
   o modelo vai rareando enquanto o retrato vai enchendo. As duas tramas são complementares: a soma cobre a tela inteira sem pintar
   duas vezes, e não precisa de transparência nem de ordem de desenho.
   Custo: uma conta por vértice e duas por pixel; o descarte por pixel tira da placa do M1 o descarte antecipado só nesses materiais
   (as copas já recortavam folha, então para elas não muda nada).
   Uso: V8.cruzaFrio(material, ehRetrato). O retrato precisa do atributo aP (posição da árvore); o modelo, de instanceMatrix. */
{
  const R=V8.CRUZA_FRIO=[104,120];
  const BAYER='float czB4(vec2 a){a=floor(a);vec2 h=floor(a*.5);return fract(h.x*.5+h.y*h.y*.75)*.25+fract(a.x*.5+a.y*a.y*.75)+.03125;}\n';
  V8.cruzaFrio=(m,retrato)=>{const ob=m.onBeforeCompile,ck=m.customProgramCacheKey;
    m.onBeforeCompile=function(sh,r){if(ob&&ob!==THREE.Material.prototype.onBeforeCompile)ob.call(this,sh,r);
      const pos=retrato?'aP.xyz':'(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz';
      sh.vertexShader='varying float vCzH;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n'+(retrato?'':'#ifdef USE_INSTANCING\n')+'vCzH=length(cameraPosition.xz-'+pos+'.xz);'+(retrato?'':'\n#else\nvCzH=0.;\n#endif')+'\n');
      sh.fragmentShader='varying float vCzH;\n'+BAYER+sh.fragmentShader.replace('void main() {','void main() {\n{float czF=smoothstep('+R[0]+'.,'+R[1]+'.,vCzH),czB=czB4(gl_FragCoord.xy);if('+(retrato?'czB>=czF':'czB<czF')+')discard;}');};
    m.customProgramCacheKey=function(){return(ck?ck.call(this):'')+(retrato?'|czR':'|czM');};m.needsUpdate=true;return m;};

  /* ---- SOME AO LONGE (grow-out) ----
     Onde uma peça tem distância de corte seca (a pedra some a 260 m, o seixo a 90 m), ela encolhe nos últimos metros antes do corte
     e chega ao corte do tamanho de um ponto: ninguém vê ela sumir. Não precisa de descarte nem de trama, então não tira o descarte
     antecipado da placa. Custo: três contas por vértice, nenhuma por pixel.
     Uso: V8.someLonge(material, corte, faixa) devolve uma cópia do material; a cópia leva junto o onBeforeCompile do original. */
  const SL=new Map();
  V8.someLonge=(m0,g,W)=>{const k=m0.uuid+'|'+g+'|'+W;if(SL.has(k))return SL.get(k);
    const m=m0.clone(),ob=m0.onBeforeCompile,ck=m0.customProgramCacheKey;m.userData={...m0.userData};
    m.onBeforeCompile=function(sh,r){if(ob&&ob!==THREE.Material.prototype.onBeforeCompile)ob.call(this,sh,r);
      sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\n{vec3 slO=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;transformed*=1.-smoothstep('+(g-W).toFixed(1)+','+g.toFixed(1)+',length(cameraPosition.xz-slO.xz));}\n#endif');};
    m.customProgramCacheKey=function(){return(ck?ck.call(m0):'')+'|sl'+g+'-'+W;};m.userData.cresceEm=(x,z)=>1-V8.ss(g-W,g,Math.hypot(x-camera.position.x,z-camera.position.z));/* para o medidor surge() */SL.set(k,m);return m;};

  /* ---- CRESCE AO ENTRAR (grow-in no tempo) ----
     A mata e as pedras das estradas chegam numa célula inteira de uma vez, a 220–320 m: dezenas de árvores estalavam juntas na borda da névoa.
     Por distância não dá (encolheria a mata que já estava lá adiante); então cada peça nasce com tamanho quase zero e cresce do chão em 1,4 s,
     contados do primeiro quadro em que a célula é desenhada. Debaixo da tela de viagem a placa já desenha, então na chegada isso passa escondido.
     Custo: só na entrada da célula, uma composição de matriz por peça por quadro durante 1,4 s; depois, nada (a matriz original volta inteira). */
  V8.cresceAoEntrar=(o,ms=1400)=>{if(!o||!o.isInstancedMesh||!(o.count>0))return o;
    const n=o.count,A=o.instanceMatrix.array,ori=A.slice(0,n*16),M=new THREE.Matrix4(),S=new THREE.Vector3(),L=[];
    for(let i=0;i<n;i++){const p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();M.fromArray(ori,i*16).decompose(p,q,s);L.push([p,q,s]);}
    const poe=k=>{for(let i=0;i<n;i++){const[p,q,s]=L[i];M.compose(p,q,S.copy(s).multiplyScalar(k)).toArray(A,i*16);}o.instanceMatrix.needsUpdate=true;};
    poe(.001);let t0=0;const ob=o.onBeforeRender;
    o.onBeforeRender=function(){const t=performance.now();if(!t0)t0=t;const u=Math.min(1,(t-t0)/ms);
      if(u>=1){A.set(ori);o.instanceMatrix.needsUpdate=true;o.onBeforeRender=ob;return;}poe(.001+.999*u*u*(3-2*u));};
    return o;};
}
