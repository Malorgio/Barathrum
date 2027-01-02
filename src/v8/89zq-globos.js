/* ---------- V8.89zq — GLOBO DE LUZ ----------
   Todo loot do chão é um globo de luz com a cor da raridade, visível na névoa. Ao pegar, a luz sobe para quem pegou.
   O globo de quem morreu guarda o Lume; cair de novo antes de buscar apaga o que ficou. */
{
  const G=V8.globos={L:[],COR:{comum:0xb9ad94,incomum:0x2f9a55,raro:0x2f6fe0,epico:0xe07a10,unico:0xb8001c,lume:0xe8b64a}},LU=V8.lume;
  const tex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.10,'rgba(255,255,255,.95)');q.addColorStop(.22,'rgba(255,255,255,.42)');q.addColorStop(.5,'rgba(255,255,255,.11)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
  const MAT={};const mat=r=>MAT[r]||(MAT[r]=[new THREE.SpriteMaterial({map:tex,color:G.COR[r],blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}),new THREE.SpriteMaterial({map:tex,color:0xffffff,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:.30,fog:false})]);
  const ORD=['comum','incomum','raro','epico','unico'];
  /* a raridade sai do próprio item: o único tem nome próprio; o resto, do preço */
  const preco=o=>+(o&&(o.price??o.cost??o.valor)||0);
  G.raridade=label=>{if(/\bLume\b/.test(label))return'lume';if(/[Rr]el[ií]quia|[Ss]angue de drag|[Cc]oração d/.test(label))return'unico';let r=0;for(const T of[typeof WEAPONS!=='undefined'?WEAPONS:{},typeof ARMORS!=='undefined'?ARMORS:{}])for(const id in T){const o=T[id];if(!o||!o.name||!label.includes(o.name))continue;const p=preco(o),q=String(o.rarity||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),k={comum:0,incomum:1,raro:2,epico:3,lendario:3,unico:4,reliquia:4}[q];r=Math.max(r,o.unico?4:k!==undefined?k:p>=1400?3:p>=500?2:1);}
    if(!r&&/[Aa]nel|[Aa]muleto|[Pp]eriapto|[Dd]iadema|[Mm]apa|[Cc]have/.test(label))r=2;else if(!r&&/[Mm]inério|[Pp]rata|[Vv]irote|[Ff]lecha|[Pp]ele|[Cc]ouro/.test(label))r=1;return ORD[r];};
  const luz=(r)=>{const g=new THREE.Group(),[a,b]=mat(r),h=new THREE.Sprite(a),n=new THREE.Sprite(b);h.scale.setScalar(r==='unico'||r==='lume'?1.25:.95);n.scale.setScalar(.26);g.add(h,n);g.userData.keep=true;return g;};
  G.luz=luz;/* tira da cena o modelo que cairia: sem queda, sem som de metal, sem desenho */G.apaga=it=>{const m=it.mesh;if(!m)return;scene.remove(m);m.visible=false;m.userData.fundido=true;if(m.userData.q)m.userData.q.ok=true;};
  const _dl=dropLoot;dropLoot=function(zone,x,z,label,fn,cor,ttl=240){const r=G.raridade(label),imp=r==='epico'||r==='unico';let it=null;
    it=_dl(zone,x,z,label,function(){sobe(it);return fn&&fn.apply(this,arguments);},cor,imp?Infinity:ttl);if(!it)return it;
    it.raro=r;G.apaga(it);const g=luz(r);/* no ponto de pegar, que não é bem onde a coisa caiu */g.position.set(it.x,floorYAt(zone,it.x,it.z)+.62,it.z);scene.add(g);it.globo=g;G.L.push(it);return it;};
  const VOO=[];const sobe=it=>{if(!it||!it.globo)return;VOO.push([it.globo,0,it.globo.position.clone()]);it.globo=null;V8.som&&V8.som('moeda',it.x,it.z,{v:.35,ref:3,max:20});};
  const alvo=new THREE.Vector3();
  const _tw=V8.tickWorld;let t=0;V8.tickWorld=function(dt){_tw(dt);t+=dt;
    for(let i=G.L.length-1;i>=0;i--){const it=G.L[i];if(!it.globo){G.L.splice(i,1);continue;}if(lootDrops.indexOf(it)<0){scene.remove(it.globo);G.L.splice(i,1);continue;}
      const v=it.zone===player.zone&&Math.hypot(it.x-player.pos.x,it.z-player.pos.z)<90;it.globo.visible=v;if(!v)continue;const p=1+.10*Math.sin(t*2.6+it.x*3);it.globo.scale.setScalar(p);it.globo.position.y=floorYAt(it.zone,it.x,it.z)+.62+.07*Math.sin(t*1.5+it.z);}
    for(let i=VOO.length-1;i>=0;i--){const q=VOO[i];q[1]+=dt/.6;const k=Math.min(1,q[1]);alvo.set(player.pos.x,floorYAt(player.zone,player.pos.x,player.pos.z)+1.25,player.pos.z);q[0].position.lerpVectors(q[2],alvo,k*k);q[0].position.y+=.7*Math.sin(k*Math.PI);q[0].scale.setScalar(Math.max(.05,1-k*.85));if(k>=1){scene.remove(q[0]);VOO.splice(i,1);}}};
  /* ---- o Lume de quem caiu ---- */
  const some=()=>{if(LU.it&&lootDrops.includes(LU.it))removeLoot(LU.it);LU.it=null;};
  const poe=q=>{some();LU.queda=q;if(!q)return;LU.it=dropLoot(q.zone,q.x,q.z,'Lume que você deixou: '+q.v,()=>{player.souls+=q.v;LU.queda=null;LU.it=null;soulEl.textContent=player.souls;flashPrompt('O seu Lume voltou: '+q.v+'.');},0xf0d596,Infinity);};
  const _di=die;die=function(){const v=Math.floor(player.souls||0),q={zone:player.zone,x:+player.pos.x.toFixed(2),z:+player.pos.z.toFixed(2),v};_di.apply(this,arguments);poe(v>0?q:null);};
  const _as=applySave;applySave=function(d){const r=_as.apply(this,arguments),q=d&&d.queda;poe(q&&typeof q.zone==='string'&&[q.x,q.z,q.v].every(Number.isFinite)&&q.v>0&&q.v<1e7&&Math.abs(q.x)<9000&&Math.abs(q.z)<9000&&(q.zone==='vila'||ZONES[q.zone])?{zone:q.zone,x:q.x,z:q.z,v:Math.floor(q.v)}:null);return r;};
}
