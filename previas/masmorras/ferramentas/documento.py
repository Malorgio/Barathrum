#!/usr/bin/env python3
"""Refaz a parte das fichas de docs/MASMORRAS.md a partir de previas/masmorras/masmorras.json."""
import json,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..')
J=json.load(open(os.path.join(R,'previas/masmorras/masmorras.json'),encoding='utf-8'))
n=lambda v:str(v).replace('.',',')
o=['| Nº | Masmorra | Bioma | Lugar | x, z | Porte | Prova |','|---|---|---|---|---|---|---|']
for d in J['masmorras']:o.append(f"| {d['n']} | {d['nome']} | {d['bioma']} | {d['lugar']} | {d['p'][0]}, {d['p'][1]} | {d['porte']} | {d['prova'] or '–'} |")
for d in J['masmorras']:
    m=d['meta'];alvo=f"{n(m[0])} m de caminho, {n(m[1])} m de desnível" + (' (medidos no desenho)' if d['n']==1 else ' (alvo)') + f", uns {m[2]} min (alvo)"
    o+=['',f"### {d['n']}. {d['nome']}",'']
    for t,k in(('Entrada','entrada'),('Quem construiu','construiu'),('Para quê','uso'),('Quem abandonou, e por quê','abandono'),('Quem manda hoje','dono'),('Luta do lugar','chefe'),('O que se ganha','recompensa'),('Atalho','atalho'),('Como se foge','fuga'),('Sinais do perigo','sinal'),('O que o corpo sente','corpo'),('Depende de','depende')):o.append(f"- **{t}:** {d[k]}")
    o.append(f"- **Tamanho:** {alvo}.")
ex=['| Lugar | x, z | O que acontece |','|---|---|---|']+[f"| {a} | {n(p[0])}, {n(p[1])} | {t} |" for a,p,t in J['existentes']]
A=os.path.join(R,'docs/MASMORRAS.md');s=open(A,encoding='utf-8').read()
for tag,l in(('fichas',o),('existentes',ex)):
    a,b=f'<!-- {tag} -->',f'<!-- fim {tag} -->';i,j=s.index(a)+len(a),s.index(b);s=s[:i]+'\n'+'\n'.join(l)+'\n'+s[j:]
open(A,'w',encoding='utf-8').write(s)
