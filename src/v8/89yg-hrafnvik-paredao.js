/* ---------- V8.89yg — HRAFNVIK: O PAREDÃO ----------
   Felipe, 27/12: "os paredoes e os arredores de Hrafnvik estao monotonos e com texturas magneticas".
   A rocha da cidade era uma névoa lisa com risco preto de cima a baixo. Agora é a mesma função do chão da ilha em volta (89x, `paredao`). */
if(V8.hrafnvik&&V8.paredaoGL){
  /* o sorteio da rocha (pfH do 89x) numa tabela de 4 KB: uma leitura no lugar de oito contas por ruído */
  {const N=16,D=new Uint8Array(N*N*N),fr=v=>v-Math.floor(v);let k=0;
   for(let z=0;z<N;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++){let a=fr(x*.1031),b=fr(y*.1030),c=fr(z*.0973);const d=a*(b+33.33)+b*(a+33.33)+c*(c+33.33);a+=d;b+=d;c+=d;D[k++]=Math.round(fr((a+b)*c)*255);}
   const t=new THREE.Data3DTexture(D,N,N,N);t.format=THREE.RedFormat;t.minFilter=t.magFilter=THREE.LinearFilter;t.wrapS=t.wrapT=t.wrapR=THREE.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true;V8.hrafnvik.mais={tPf:{value:t}};}
  V8.hrafnvik.pele=H=>{const a='vec3 rochaR(vec3 p,vec3 n,float D,out float H,out float mol){';if(!H.TX.includes(a))throw new Error('Hrafnvik: a rocha do pacote mudou');
    /* a distância saía errada: posição na régua da cidade, câmera na do mundo. Tudo ali se achava a 3 km, e fratura, neve e detalhe se apagavam até de perto */
    const cd='distance(vP,cameraPosition)';if(!H.F.chao.g.includes(cd))throw new Error('Hrafnvik: a distância do chão mudou');H.F.chao.g=H.F.chao.g.replace(cd,'length(vViewPosition)');
    H.TX=H.TX.replace(a,'vec3 rochaV(vec3 p,vec3 n,float D,out float H,out float mol){')+'vec3 pfT=vec3(0.);\n#define PF_TAB\nuniform highp sampler3D tPf;\n'+V8.paredaoGL+`
    vec3 rochaR(vec3 p,vec3 n,float D,out float H,out float mol){float r=triL(p,abs(n),.11,D),r2=D<70.?triL(p+9.,abs(n),.62,99.):r;vec3 K,T;float ne;paredao(p,n,D,K,T,ne,mol);
      /* a foto da rocha tem média .011: a soma dá perto de 1, a mesma pedra do chão da ilha ao lado. Com .6 o tratamento de imagem a afundava em preto */vec3 c=K*(.72+22.*r+9.*mix(r,r2,.6))*mix(1.,.55,smoothstep(150.,380.,D))/* a rocha da ilha escurece de longe; esta vai junto */;c=mix(c,PF_NEVE*(.86+1.2*r),ne);c=mix(c,PF_GELO*(.85+1.5*r),mol);H=(r*.8+r2*.14)*(1.-.7*max(ne,mol)); /* a inclinação do bloco vai direto para a normal (88v): pela altura ela estourava em cada emenda, em pontinhos brancos */pfT=vec3((T.x-T.z)*.7071,T.y,(T.x+T.z)*.7071);return c;}`;};
}
