/* ---------- ROSTOS: as cabeças dos modelos de Felipe, com cabelo, barba e pele tingidos por máscara ----------
   Formato, nomes e ponto do pescoço: docs/ROSTOS.md. Feitas por ferramentas/rostos/. Nada aqui mexe no corpo (39 e 40).
   Máscara: R = fio (cabelo, sobrancelha, barba), G = quanto desse fio é barba, B = no fio, claro e escuro; na pele, quanto tinge. */
V8.rostos=(()=>{
  const lin=h=>{const c=new THREE.Color(h);return new THREE.Vector3(c.r,c.g,c.b);};
  const malha=(buf,d)=>{const g=new THREE.BufferGeometry(),n=d.v,P=new Uint16Array(buf,0,n*4),N=new Int8Array(buf,n*8,n*4),U=new Uint16Array(buf,n*12,n*2),I=new Uint16Array(buf,n*16,d.i),p=new Float32Array(n*3);
    for(let i=0;i<n;i++)for(let k=0;k<3;k++)p[i*3+k]=d.min[k]+(d.max[k]-d.min[k])*P[i*4+k]/65535;
    g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(N.slice(),4,true));g.setAttribute('uv',new THREE.BufferAttribute(U,2,true));g.setIndex(new THREE.BufferAttribute(I,1));g.computeBoundingSphere();g.userData={p:p.slice(),n:N.slice()};return g;};
  /* barba aparada: os fios encolhem para o queixo; a malha não é cortada, porque embaixo da barba não existe rosto. O peso de cada ponto vem no quarto byte da normal */
  const apara=(o,sim)=>{const g=o.geometry,P=g.attributes.position,N=g.attributes.normal,{p,n}=g.userData,Y=-.128,Z=-.035,lon=o.userData.longa,E=lon?.042:.030,T=lon?.10:.06;P.array.set(p);N.array.set(n);
    if(sim)for(let i=0;i<P.count;i++){const b=n[i*4+3]/127;if(b<.02)continue;let x=p[i*3],y=p[i*3+1],z=p[i*3+2];const e=Math.min(1,Math.max(0,(-.07-y)/.05)),q=1-.16*e;x*=q;z=Z+(z-Z)*(1-.10*e);
        if(y<Y){const f=Y-y;y=Y-E*(1-Math.exp(-f/E))-f*T;if(lon){const a=1-.42*(1-Math.exp(-f/.07));x*=a;z=.06+(z-.06)*a;}const k=Math.max(.2,Math.exp(-f/E)+T),v=[n[i*4],n[i*4+1]/k,n[i*4+2]],l=Math.hypot(...v)||1;for(let c=0;c<3;c++)N.array[i*4+c]=Math.round(v[c]/l*127);}
        P.array[i*3]+=(x-P.array[i*3])*b;P.array[i*3+1]+=(y-P.array[i*3+1])*b;P.array[i*3+2]+=(z-P.array[i*3+2])*b;}
    P.needsUpdate=N.needsUpdate=true;g.computeBoundingSphere();};
  const foto=(src,cor)=>new Promise((ok,ruim)=>{const i=new Image();i.onload=()=>{const t=new THREE.Texture(i);t.flipY=false;t.anisotropy=4;if(cor)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;ok(t);};i.onerror=()=>ruim(new Error('foto do rosto'));i.src=src;});
  /* d: {buf, cor, nor, mas, dados}; devolve a malha, com a origem entre os olhos, frente em +z e medida em metros */
  const monta=async d=>{const[map,nor,mas]=await Promise.all([foto(d.cor,1),foto(d.nor),foto(d.mas)]),D=d.dados,
      U={uMas:{value:mas},uCab:{value:lin(0x4a3220)},uBar:{value:lin(0x4a3220)},uPele:{value:new THREE.Vector3(1,1,1)}},
      m=new THREE.MeshStandardMaterial({map,normalMap:nor,normalScale:new THREE.Vector2(1,-1),roughness:.62,metalness:0});
    m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uMas;uniform vec3 uCab,uBar,uPele;float rFio;')
      .replace('#include <map_fragment>',`#include <map_fragment>
        {vec3 k=texture2D(uMas,vMapUv).rgb;rFio=smoothstep(.06,.94,k.r);float l=pow(k.b*2.,1.667);
         vec3 fio=mix(uCab,uBar,smoothstep(.15,.85,k.g))*l;fio=mix(fio,vec3(dot(fio,vec3(.3,.6,.1))),.18*smoothstep(1.2,2.6,l));
         diffuseColor.rgb=mix(diffuseColor.rgb*mix(vec3(1.),uPele,smoothstep(.08,.42,k.b)),fio,rFio);}`)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.5,rFio);');};
    m.customProgramCacheKey=()=>'rosto';
    const o=new THREE.Mesh(malha(d.buf,D),m);o.name='rosto';o.userData={pescoco:D.pescoco,U,longa:D.min[1]<-.23&&!!D.barba};return o;};
  const tinge=(o,cab,bar,pele)=>{const U=o.userData.U;U.uCab.value.copy(lin(cab));U.uBar.value.copy(lin(bar));
    const p=lin(pele),D=o.userData.pele;if(D)U.uPele.value.set(p.x/D[0],p.y/D[1],p.z/D[2]);};
  const solta=o=>{if(!o)return;if(o.parent)o.parent.remove(o);o.geometry.dispose();o.material.map.dispose();o.material.normalMap.dispose();o.userData.U.uMas.value.dispose();o.material.dispose();};
  const pronto=async d=>{const o=await monta(d);o.userData.pele=d.dados.pele.map(v=>v*1.55);return o;};
  /* um pacote por cabeça; só a que se olha fica na memória */
  const carrega=async n=>{const p=await __pacote('rosto-'+n),t=atob(p[n]),b=new Uint8Array(t.length);for(let i=0;i<t.length;i++)b[i]=t.charCodeAt(i);
    return pronto({buf:b.buffer,cor:p[n+'-cor'],nor:p[n+'-nor'],mas:p[n+'-mas'],dados:p.dados});};
  return{monta:pronto,carrega,tinge,apara,solta};
})();
