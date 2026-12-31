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
}
