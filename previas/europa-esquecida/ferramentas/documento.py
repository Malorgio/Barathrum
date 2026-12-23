# Monta docs/EUROPA-ESQUECIDA.md: prosa.md com as fichas de lugares.json no lugar de {{FICHAS}} e {{TABELA}}. Rodar da raiz.
import json,urllib.parse
D='previas/europa-esquecida/';L=json.load(open(D+'lugares.json'))['lugares'];t=open(D+'ferramentas/prosa.md').read()
wiki=lambda r:f"[{r}](https://en.wikipedia.org/wiki/{urllib.parse.quote(r.replace(' ','_'),safe='()_,')})"
bio=lambda b:' e '.join(''.join(c for c in p if not c.isdigit()) for p in b.split())
est=lambda n:n.replace('Aldermere a ','estrada de Aldermere a ')
F='';n={1:'primeira',2:'segunda',3:'terceira'}
for f in L:
  F+=f"### {f['id']}. {f['nome']}\n\n{f['regiao']}, {n[f['leva']]} leva. Ponto x {f['p'][0]}, z {f['p'][1]}; {bio(f['bioma'])}; {f['altura']} m de altura; {f['estrada'][1]} m da {est(f['estrada'][0])}.\n\n"
  for k,v in [('Referência',', '.join(map(wiki,f['refs']))),('Material',f['material']),('Dono',f['dono']),('Uso',f['uso']),('Perigo',f['perigo']),('História',f['historia']),('Recompensa',f['recompensa']),('Cidade mais próxima',f"{f['cidade']} ({f['perto'][1]} m)")]:F+=f"- **{k}:** {v}.\n".replace('..\n','.\n')
  F+='\n'
T='| Nº | Lugar | Região | Bioma | Leva |\n|---|---|---|---|---|\n'+''.join(f"| {f['id']} | {f['nome']} | {f['regiao']} | {bio(f['bioma'])} | {f['leva']} |\n" for f in L)
open('docs/EUROPA-ESQUECIDA.md','w').write(t.replace('{{FICHAS}}',F.strip()).replace('{{TABELA}}',T.strip()));print(len(L),'fichas')
