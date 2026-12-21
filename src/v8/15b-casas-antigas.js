/* ---------- V8.15b — AS CASAS ANTIGAS ABREM NO LUGAR ----------
   A do moleiro, a do ferreiro, a casa vazia, a taverna e a sua cabana passavam por tela preta para uma sala
   igual às outras, maior que a casa por fora. Agora abrem como as casas novas:
   parede de dentro, porta com dobradiça, móveis do ofício (88f) e o morador lá dentro
   (88fa). Vêm antes do 16-terreiro, que baixa o chão sob toda casa que abre. */
{
  for(const[id,x,z]of[['moleiro',15,-15],['ferreiro',21,4],['vazia',-13,17],['taverna',31,24],['cabana',-8,27]]){const c=CASAS.find(q=>q.x===x&&q.z===z&&!q.id);if(c){c.id=id;c.aberta=1;c.antiga=1;if(id==='taverna'||id==='cabana')c.sempre=1;/* taverna e cabana não trancam no sino */}}
}
