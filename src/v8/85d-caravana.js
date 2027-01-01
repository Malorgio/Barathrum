/* ---------- V8.36 — A CARAVANA DA ESTRADA VELHA (economia, fase 9) ----------
   MAPA-COLOSSAL: caravana e barco têm horário, frete, atraso e assalto; são a única
   viagem rápida, e o tempo passa. A caravana que às vezes chega pela estrada velha é
   feita de gente devolvida em outro lugar. Liga a vila a Salmoura pela estrada.
   Horário em ciclo de três dias: no primeiro sai da vila, no segundo volta de Salmoura,
   no terceiro descansa. Embarca-se da manhã até as 10h, na carroça da casa da caravana
   ou no alto da rampa de Salmoura. */
{
  const S=V8.salmoura,OX=S.OX,hyp=Math.hypot,R=Math.random;
  const C=CASAS_NOVAS.find(c=>c[0]==='caravana'),[,cx,cz,cry,cw]=C,co=Math.cos(cry),si=Math.sin(cry);
  const VILA={x:cx+(-cw/2-2.2)*co+1.0*si,z:cz-(-cw/2-2.2)*si+1.0*co},SAL={x:OX+.2,z:2197.5};
  const CHEGA_VILA={x:VILA.x+1.6,z:VILA.z+1.2,yaw:0},CHEGA_SAL={x:OX+.4,z:2204,yaw:0};
  const HORAS=9,SAI=[6,10],BASE=12;
  /* com o dia de 90 minutos (05b) a carroça sai todo dia, um dia de cada lado; antes descansava um dia em três */const CI=V8.ciclo&&V8.ciclo.ativo?2:3,ciclo=()=>((gameDay%CI)+CI)%CI,deOnde=()=>ciclo()===0?'vila':ciclo()===1?'sal':null;
  const proxima=()=>{for(let d=0;d<4;d++){const c=((gameDay+d)%CI+CI)%CI,h=dayCycle.hour;if(c===2)continue;if(d===0&&h>=SAI[1])continue;return[d,c===0?'da vila para Salmoura':'de Salmoura para a vila'];}return[0,''];};
  const frete=()=>BASE+Math.ceil(carryWeight());
  const aqui=lado=>deOnde()===lado&&dayCycle.hour>=SAI[0]&&dayCycle.hour<SAI[1];
  /* atraso: névoa fechada ou tempestade seguram a carroça */
  const atraso=()=>{const w=weather.cur;return w.storm>.4||weather.kind==='nevoa'&&w.fog>.0105?4+Math.floor(R()*5):0;};
  /* assalto: mais provável com carga pesada; leva parte do cobre e um pouco do que é mercadoria */
  const assalto=()=>{const p=.1+(carryWeight()>25?.1:0);if(R()>=p)return null;const c=Math.max(0,Math.min(player.coins,Math.max(5,Math.round(player.coins*.35))));player.coins-=c;
    const bens=Object.keys(player.goods||{}).filter(k=>player.goods[k]>0);let levou='';if(bens.length){const k=bens[Math.floor(R()*bens.length)],n=Math.max(1,Math.ceil(player.goods[k]/2));player.goods[k]-=n;levou=', e '+n+' de '+(GOODS[k]?GOODS[k].name.toLowerCase():k);}
    return'No meio da estrada, salteadores pararam a carroça. Levaram '+c+' Lume'+levou+'. Ninguém se feriu. Ninguém olhou para eles.';};
  const viaja=paraSal=>{const f=frete();if(player.coins<f){showDialogue('A caravana','São '+f+' Lume com o que você carrega. Conta outra vez.');return;}
    player.coins-=f;const a=atraso(),h=dayCycle.hour+HORAS+a,d=paraSal?CHEGA_SAL:CHEGA_VILA;
    teleport('vila',d.x,d.z,d.yaw);
    setTimeout(()=>{if(h>=24)lastHourSeen=23.9;setDayHour(h%24);player.fatigue=Math.min(100,player.fatigue+12);player.hunger=Math.max(0,player.hunger-14);player.thirst=Math.max(0,player.thirst-14);player.cold=Math.min(100,player.cold+(a?18:8));
      const roubo=assalto();showDialogue('A caravana',[a?'A névoa segurou a carroça '+a+' horas na beira da estrada.':'',paraSal?'Salmoura. O cheiro de peixe chega antes da cidade.':'A vila. Ninguém pergunta de onde a caravana veio.',roubo||''].filter(Boolean).join(' '));saveGame();},900);};
  const embarca=paraSal=>openChoice('A caravana da estrada velha','Três carroças e gente que não diz de onde é. A viagem leva umas '+HORAS+' horas'+(atraso()?' e, com este tempo, mais':'')+'. O frete pesa com a carga: '+frete()+' Lume.',[['Embarcar, '+frete()+' Lume',()=>setTimeout(()=>viaja(paraSal),0)],['Deixar para outro dia',null]]);
  const quadro=()=>{const[d,q]=proxima();showDialogue('A tábua da caravana','Sai '+q+(d===0?' hoje':d===1?' amanhã':' em '+d+' dias')+', da manhã até as dez. Frete conforme a carga. Com névoa ou tempestade, atrasa.');};
  addInteract('vila',VILA.x,VILA.z,2.4,'Embarcar na caravana',()=>embarca(true),{cond:()=>aqui('vila')});
  addInteract('vila',VILA.x,VILA.z,2.4,'Ler a tábua da caravana',quadro,{cond:()=>!aqui('vila')});
  addInteract('vila',SAL.x,SAL.z,2.4,'Embarcar na caravana',()=>embarca(false),{cond:()=>aqui('sal')});
  addInteract('vila',SAL.x,SAL.z,2.4,'Ler a tábua da caravana',quadro,{cond:()=>!aqui('sal')});
  V8.caravana={VILA,SAL,ciclo,deOnde,proxima,frete,aqui,atraso,assalto,viaja};
}
