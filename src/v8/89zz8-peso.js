/* ---------- O PESO DO QUE SE VESTE (Felipe, 26/12) ----------
   Antes a armadura pesada cobrava cinco vezes: corrida, golpe, fôlego, rolamento e carga, e até a roupa de reserva na mochila freava.
   Agora há uma conta só: armadura, peças, armas nas mãos e escudo, contra o que o corpo aguenta. Dela saem três passos, leve, média e pesada.
   A mochila tem limite próprio (carryCap) e só freia quando passa dele. */
peso:{
  const KG={placa:28,placaEnferrujada:26,armaduraBispo:26,couracaOgro:27,malha:13,malhaSineiro:14,couroRef:9,quinto:26};
  for(const k in KG)if(ARMORS[k]&&!ARMORS[k].kg)ARMORS[k].kg=KG[k];
  /* corrida, golpe, gasto, volta do fôlego, rolamento (roll, W), nado */
  const T=[{i:0,n:'leve',move:1,atk:1,stam:1,volta:1,roll:1,W:.08,nado:1},{i:1,n:'média',move:.955,atk:.97,stam:1.1,volta:.94,roll:.88,W:.46,nado:.92},{i:2,n:'pesada',move:.90,atk:.92,stam:1.25,volta:.84,roll:.74,W:.80,nado:.80}];
  const cap=()=>30+2.5*player.special.E;
  const resto=()=>{let k=weaponKg(player.weapon);if(V8.maoE)k+=weaponKg(V8.maoE);const e=V8.escudos&&V8.escudos.F[player.shieldType];if(e&&player.shieldType!=='nenhum')k+=e[1]||0;for(const s in V8.eq){const p=V8.PECAS&&V8.PECAS[V8.eq[s]];if(p&&s!=='reserva')k+=p[2]||0;}return k;};
  const veste=id=>armorKg(id)+resto(),de=id=>{const f=veste(id)/cap();return T[f<=.40?0:f<=.70?1:2];};
  let q=null,qt=-1;const agora=()=>{const n=performance.now();if(!q||n-qt>200||q.a!==player.armor){q={a:player.armor,v:de(player.armor)};qt=n;}return q.v;};
  /* cada armadura responde pelo passo que daria se vestida: a comparação na mochila e o corpo leem o mesmo número */
  for(const id in ARMORS)for(const c of['move','atk','stam','roll'])Object.defineProperty(ARMORS[id],c,{configurable:true,enumerable:true,get(){return(id===player.armor?agora():de(id))[c];},set(){}});
  const N1=v=>v.toLocaleString('pt-BR',{maximumFractionDigits:1});
  V8.peso={T,cap,de,agora,kg:()=>veste(player.armor),corre:()=>N1(6.5*agora().move),nada:()=>N1(4*.62*agora().move*agora().nado),texto:()=>agora().n+', '+N1(veste(player.armor))+' de '+N1(cap())+' kg'};
}
