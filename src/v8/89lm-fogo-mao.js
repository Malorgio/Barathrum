/* ---------- FOGO NA MÃO: ISQUEIRO, CAIXA DE FOGO E LENHA MOLHADA ----------
   Itens em 89ld. Sem nada na bolsa acende-se como sempre; o isqueiro encurta a demora, a caixa a tira.
   A brasa da caixa vive um dia por sopro. Lenha cortada na chuva vem molhada e seca ao pé de um fogo em doze horas. */
{
  const n=k=>player.kit['con_'+k]||0,fe=t=>flashPrompt(t),hoje=()=>V8.agoraR()/* esperas no ritmo do dia antigo (05b) */,E={brasa:0,seca:0,ult:0,teve:0,aviso:0};
  const fogo=()=>V8.pertoFogo&&V8.pertoFogo(),viva=()=>n('caixaFogo')>0&&E.brasa>hoje();
  V8.fogoMao={E,viva,
    demora:()=>viva()?0:n('isqueiro')>0&&player.wet<45?.4:1,
    sopra(){if(viva()){E.brasa=hoje()+1;E.aviso=0;fe('A brasa abre o olho. Mais um dia.');}else if(fogo()){E.brasa=hoje()+1;E.aviso=0;fe('Brasa nova, cinza por cima. Um dia de fogo no cinto.');}else fe('Só cinza fria. Precisa de um fogo para renascer.');},
    /* cortar na chuva: devolve verdadeiro se a lenha veio molhada */
    chove(){if(player.zone!=='vila'||weather.cur.rainAmt<.35)return false;player.kit.con_lenhaMolhada=n('lenhaMolhada')+1;fe('+1 lenha molhada. Ao pé do fogo, seca em meio dia.');return true;},
    verde(){const f=player.zone==='vila'&&V8.fogoDe&&V8.fogoDe(player.pos.x,player.pos.z,1);if(!f){fe('Molhada assim, não pega nem com reza.');return false;}
      f.u=Math.min(f.max,Math.max(0,f.u)+.8);let q=0;for(const e of enemies)if(!e.dead&&e.zone===player.zone&&hyp(e.pos.x-f.x,e.pos.z-f.z)<60){e.alert=Math.max(e.alert||0,.6);q++;}
      V8.som&&V8.som('apaga',f.x,f.z,{v:.4,legenda:'a lenha chia'});fe('Chia, cospe e enche o céu de fumaça. Quem olhar, vê.');return true;},
    passa(){const t=hoje();let d=t-E.ult;E.ult=t;if(!(d>0&&d<2))d=0;const m=n('lenhaMolhada');
      if(m>0&&fogo()){E.seca+=d;if(E.seca>=.5){E.seca=0;player.kit.con_lenhaMolhada=0;player.goods.lenha=(player.goods.lenha||0)+m;fe(m>1?'A lenha secou. Já estala.':'A acha secou. Já estala.');}}else if(!m)E.seca=0;
      const c=n('caixaFogo');if(c>E.teve)E.brasa=Math.max(E.brasa,t+1);E.teve=c;
      if(c>0&&E.brasa&&!viva()&&!E.aviso){E.aviso=1;fe('A brasa da caixa morreu. Ninguém soprou.');}}};
  const hyp=Math.hypot;let q=0;
  const _us=updateSurvival;updateSurvival=function(dt){_us(dt);if(!started||player.dead||(q+=dt)<.5)return;q=0;V8.fogoMao.passa();};
  const _se=V8.saveExtra;V8.saveExtra=()=>({..._se(),fogoMao:[+E.brasa.toFixed(3),+E.seca.toFixed(3),E.aviso]});
  const _ax=V8.applyExtra;V8.applyExtra=v=>{_ax(v);const a=Array.isArray(v.fogoMao)&&v.fogoMao.every(Number.isFinite)?v.fogoMao:[0,0,0];E.brasa=a[0];E.seca=Math.max(0,Math.min(.5,a[1]));E.aviso=a[2]?1:0;E.ult=hoje();E.teve=n('caixaFogo');};
}
