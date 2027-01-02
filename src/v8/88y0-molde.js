/* ---------- V8.88y0 — O MOLDE: UMA LUTA, VÁRIOS LUGARES ----------
   Cada luta (88y5 a 88zf) é um molde. A primeira peça é a de sempre, no lugar dela, e guarda o que é dela no save.
   As cópias são do território (89zyb): não têm casa, não gravam nada, e só carregam corpo quando alguém as chama.
   A cópia recebe a cor da terra onde está: a mesma pele, com outra tinta por cima. Nenhuma malha nova. */
{
  const H=Math.hypot;
  /* a mesma foto não entra duas vezes na memória, seja quantos forem os bandos */
  const FT=new Map();V8.umaSo=(u,cor,rep=1)=>{const k=u.length+(cor?'c':'n')+(rep?'r':'')+u.slice(200,232)+u.slice(u.length>>1,(u.length>>1)+48)+u.slice(-40);let p=FT.get(k);if(!p){p=new THREE.TextureLoader().loadAsync(u);FT.set(k,p);}return p;};
  /* lugar de quem não tem lugar */
  V8.nenhures=(o={})=>({X:1e8,Z:1e8,yaw:0,mundo:(x,z)=>({x:1e8+x,z:1e8+z}),local:(x,z)=>({x:x-1e8,z:z-1e8}),monta(){},/* bando recolhido ainda pergunta pela água */seco:1,agua:()=>0,espirra:()=>false,onda(){},...o});
  /* ================= A COR DA TERRA ================= [vermelho, verde, azul, quanto pega]. Sem laranja: a areia é palha, a seca é barro velho */
  const COR=V8.corTerra={brejo:[.62,.68,.44,.50],gelo:[1.30,1.52,1.76,.74],areia:[1.78,1.52,1.08,.74],seco:[1.22,.96,.74,.64],cinza:[.82,.81,.83,.80],mata:[.54,.72,.38,.54],pinho:[.48,.64,.58,.58],capim:[1.16,1.08,.74,.48],costa:[.78,.94,.92,.50]};
  const DE={brejo:'do Charco',gelo:'do Gelo',areia:'das Areias',seco:'da Seca',cinza:'da Cinza',mata:'da Mata',pinho:'do Pinheiral',capim:'do Campo',costa:'da Costa'};
  const CURTO={'Caçador dos Bosques':'Caçador','Esqueleto de guarda':'Guarda morto','Esqueleto de aldeão':'Aldeão morto','Esqueleto de cavaleiro':'Cavaleiro morto','Esqueleto de monge':'Monge morto','Matilha Pestilenta':'Cão pestilento','A Desafinada':'Desafinada','Boca de fogo':'Boca de fogo','Javali atroz':'Javali atroz','Urso Faminto':'Urso faminto',
    'Brutamontes de machado':'Brutamontes','Duelista de cidade':'Duelista','Caçador de recompensa':'Caçador de recompensa','Escudeiro':'Escudeiro desertor','Lanceiro':'Lanceiro desertor','Mãe do Charco':'Mãe','Estranho na estrada':'Estranho na estrada'};
  V8.nomeTerra=(n,b,cru)=>b&&DE[b]&&!/^Estranho/.test(n)?(!cru&&CURTO[n]||n)+' '+DE[b]:n;
  /* a potência levanta o escuro: sem ela, pele preta na areia continua preta */
  /* tinta por cima de qualquer material de corpo: guarda o claro e escuro, troca a cor. fora = o que não se tinge (olho, brasa, pele de gente viva) */
  V8.tinge=(L,raiz,fora=/olho|brasa|fogo|chama/)=>{const U=L.uTerra||(L.uTerra={value:new THREE.Vector4(1,1,1,0)}),feito=new Set();raiz.traverse(o=>{if(!o.isMesh&&!o.isSkinnedMesh||fora.test(o.name||''))return;for(const m of Array.isArray(o.material)?o.material:[o.material]){if(!m||!m.isMeshStandardMaterial||feito.has(m)||m.userData.terra)continue;feito.add(m);m.userData.terra=1;const f=m.onBeforeCompile,k=m.customProgramCacheKey?m.customProgramCacheKey():'';
      m.onBeforeCompile=function(s,r){if(f)f.call(this,s,r);const q='#include <lights_physical_fragment>';if(!s.fragmentShader.includes(q))return;s.uniforms.uTerra=U;s.fragmentShader='uniform vec4 uTerra;\n'+s.fragmentShader.replace(q,'{float lt=dot(diffuseColor.rgb,vec3(.30,.55,.15));diffuseColor.rgb=mix(diffuseColor.rgb,uTerra.rgb*min(pow(max(lt,.004),.52)*.84,.58),uTerra.a);}\n'+q);};m.customProgramCacheKey=()=>k+'-terra';m.needsUpdate=true;}});return U;};
  /* ================= O MOLDE ================= */
  const M=V8.moldes={};
  V8.molde=(nome,f)=>{const m=M[nome]={nome,L:[],de:damageEnemy};m.casa=f(null);
    m.copia=q=>{const c={de:m.de,n:m.L.length,q},L=f(c);L.molde=m;L.livre=1;L.terra='';L.q=q;m.L.push(L);return L;};
    /* uma peça livre, ou uma nova enquanto couber; q = qual dos corpos, nos moldes que têm mais de um e só carregam o pedido */m.pega=(max,q)=>{const P=m.L.filter(L=>L.livre&&!L.erro&&(!L.pronta||L.ok));return P.find(L=>L.q===q)||(m.L.filter(L=>!L.erro).length<max?m.copia(q):P[0]||null);};return m;};
  /* a névoa não tem pele: muda o tom de cada pano */V8.tingeNevoa=(L,raiz)=>{L.nevoaTom=[];raiz.traverse(o=>{const u=o.material&&o.material.uniforms;if(u&&u.uTom&&!L.nevoaTom.some(q=>q[0]===u.uTom))L.nevoaTom.push([u.uTom,u.uTom.value.clone()]);});L.poeTom();};
  V8.vesteTerra=(L,b)=>{L.terra=b||'';const c=COR[b],U=L.uTerra||(L.uTerra={value:new THREE.Vector4(1,1,1,0)});if(c){U.value.set(...c);U.value.w*=L.tinta||1;}else U.value.set(1,1,1,0);L.poeTom=()=>{for(const[u,c0]of L.nevoaTom||[]){u.value.copy(c0);if(c){const l=c0.r*.3+c0.g*.55+c0.b*.15;u.value.lerp(new THREE.Color(c[0]*l,c[1]*l,c[2]*l),Math.min(1,c[3]*1.15));}}};L.poeTom();};
}
