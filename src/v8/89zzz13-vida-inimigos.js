/* ---------- VIDA DOS INIMIGOS 3x (Felipe, 30/12, branch Muse) ----------
   A vida efetiva do comum/elite é a da tabela PERIGO (vidaDe em 89zz9
   escala o dano por interno/alvo); a do chefe/grande é o maxHp dele.
   Triplicar só um lado quebraria a conta: aqui a tabela e o hp/maxHp de
   quem nasce sobem juntos, então o golpe tira o mesmo número de sempre
   e o inimigo aguenta três vezes mais golpes. Povo da vila e presa de
   caça não são inimigos: ficam como estão. */
{
  const X = 3;
  if (V8.prog && V8.prog.PERIGO && !V8.prog.PERIGO.__x3) {
    for (const faixa of V8.prog.PERIGO) faixa[0] *= X;
    V8.prog.PERIGO.__x3 = true;
  }
  const triplica = e => {
    if (!e || e.__vidaX3 || e.isVillager || e.prey) return e;
    e.__vidaX3 = true;
    if (e.maxHp) e.maxHp *= X;
    if (e.hp) e.hp *= X;
    return e;
  };
  if (typeof enemies !== 'undefined') for (const e of enemies) triplica(e);
  const _me = makeEnemy;
  makeEnemy = function () { return triplica(_me.apply(this, arguments)); };
  const _sa = spawnAnimal;
  spawnAnimal = function () { return triplica(_sa.apply(this, arguments)); };
  console.log('vida inimigos x3: PERIGO ' +
    (V8.prog ? V8.prog.PERIGO.map(f => f[0]).join('/') : '?'));
}
