/* Poses-chave. Mesmos nomes da ficha em docs/CHEFES.md. Espaço do corpo: olha para +z, esquerda dele = +x. Ângulos em graus. */
export const POSES={
 /* em guarda, malho plantado: escala */
 guarda:{bacia:[0,2.28,0],rb:[0,-6,0],lomba:[6,2,0],dorso:[7,2,0],peito:[8,2,0],nuca:[4,0,0],cabeca:[-8,4,0],peE:[.72,0,.30,18],peD:[-.66,0,-.16,-20],
  malho:{p:[-1.55,2.35,.95],d:[.05,1,-.04],f:[.2,0,1],h:2.55},maoD:{cabo:2.55,polo:[-1,-.3,-.5]},maoE:{p:[1.66,2.35,.45],dedos:[.12,-1,.12],polegar:[-.1,.1,1],polo:[1,-.1,-.6],fecha:[30,38,10]}},
 /* sai do ramal e se levanta: mão no chão, um joelho em terra, só então vira a cabeça */
 levanta:{bacia:[0,1.30,-.30],rb:[36,4,3],lomba:[15,3,2],dorso:[13,4,3],peito:[9,4,4],nuca:[-26,8,0],cabeca:[-34,14,0],peE:[.80,0,.95,14],peD:[-.62,.16,-1.0,-10,52,0,-46],
  malho:{p:[-1.50,2.02,1.75],d:[-.12,1,.10],f:[-.3,0,1],h:2.15},maoD:{cabo:2.15,polo:[-1,.1,-.4]},maoE:{p:[1.40,.13,1.85],dedos:[.25,-.12,1],polegar:[-1,0,.2],polo:[1,.2,-.5],fecha:[10,8,20]},balanco:[4,7]},
 /* Malho de turno, antecipação (1,30 s): o alto do arco, peso todo atrás */
 antecipa:{bacia:[-.12,2.22,-.22],rb:[-6,-20,0],lomba:[-5,-6,-2],dorso:[-6,-6,-3],peito:[-6,-5,-4],nuca:[10,12,0],cabeca:[8,18,0],peE:[.78,0,.72,16],peD:[-.80,0,-.62,-38],
  malho:{p:[-1.15,5.35,.55],d:[-.22,.86,-.46],f:[0,.4,.9],h:2.25},maoD:{cabo:2.25,polo:[-1,-.1,-.3]},maoE:{cabo:1.05,polo:[.8,-.6,.1]},balanco:[-10,-6],saia:-4},
 /* Malho de turno, impacto (0,17 s): sino cravado no chão */
 impacto:{bacia:[-.05,1.80,.10],rb:[22,10,0],lomba:[13,4,0],dorso:[14,3,0],peito:[12,2,0],nuca:[-14,0,0],cabeca:[-22,0,0],peE:[.86,0,.98,14],peD:[-.74,.05,-.86,-24,16,0,-14],
  malho:{p:[-.10,1.12,2.32],d:[.04,-.22,.97],f:[0,-1,-.1],h:2.05},maoD:{cabo:2.05,polo:[-1,.3,-.3]},maoE:{cabo:.95,polo:[1,.3,-.3]},balanco:[24,5]},
 /* fase 3, Brasa aberta: sem trave, em pé, grelha escancarada, avivando a brasa */
 brasa:{bacia:[0,2.40,0],rb:[-2,14,0],lomba:[2,3,0],dorso:[1,3,0],peito:[0,3,0],nuca:[4,0,0],cabeca:[2,-4,0],semTrave:1,grade:128,peE:[.84,0,.52,20],peD:[-.82,0,-.46,-26],
  malho:{p:[-1.98,2.28,.10],d:[-.52,-.50,-.62],f:[-.2,-1,.2],h:.75},maoD:{cabo:.75,polo:[-1,.2,-.6]},maoE:{p:[2.10,3.85,.95],dedos:[.55,.45,.75],polegar:[-.3,.9,-.3],polo:[.7,-.7,-.4],fecha:[26,34,10]}},
};
export const POSES_H={
 parado:{bacia:[0,.955,0],peito:[2,0,0],peE:[.11,0,.05,12],peD:[-.12,0,-.04,-14],maoE:{p:[.34,.92,.10],dedos:[.1,-1,.15],polegar:[-.3,.1,1],escudo:[1,0,.35]},maoD:{p:[-.33,.90,.06],dedos:[-.05,-1,.05],polegar:[-.15,-.35,1]},capa:[2,4,6]},
 olha:{bacia:[0,.945,0],lomba:[-2,0,0],peito:[-4,0,0],nuca:[-10,0,0],cabeca:[-16,0,0],peE:[.13,0,.16,12],peD:[-.15,0,-.12,-24],maoE:{p:[.33,1.02,.20],dedos:[-.2,-.7,.6],polegar:[-.6,.5,.5],escudo:[.5,0,1]},maoD:{p:[-.36,.88,.04],dedos:[-.05,-1,.05],polegar:[-.25,-.55,.8]},capa:[2,3,5]},
 defende:{bacia:[0,.80,-.02],rb:[8,-18,0],lomba:[6,0,0],peito:[6,0,0],nuca:[-10,8,0],cabeca:[-18,8,0],peE:[.17,0,.34,6],peD:[-.17,.03,-.30,-40,18],maoE:{p:[.12,1.30,.46],dedos:[-.75,.35,.4],polegar:[0,1,.2],polo:[.8,-.6,0],escudo:[.1,.55,1]},maoD:{p:[-.46,.98,-.02],dedos:[-.3,-.8,.3],polegar:[-.2,.15,1]},capa:[10,16,22]},
 esquiva:{bacia:[0,.60,0],rb:[34,-6,-16],lomba:[14,0,0],peito:[12,0,0],nuca:[-12,10,0],cabeca:[-16,14,0],peE:[.20,0,.42,8],peD:[-.24,.10,-.62,-16,46],maoE:{p:[.44,.74,.62],dedos:[.2,-.4,.9],polegar:[-.6,.7,.2],escudo:[1,.3,-.2]},maoD:{p:[-.52,.62,.02],dedos:[-.5,-.7,.1],polegar:[-.3,.0,.95]},capa:[52,66,74]},
};
