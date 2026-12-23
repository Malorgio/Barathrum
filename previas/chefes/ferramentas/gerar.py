# Gera docs/CHEFES.md e previas/chefes/chefes.json. Uso: python3 previas/chefes/ferramentas/gerar.py
import json,os,sys
A=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,A)
from fichas_a import CIDADES
from fichas_b import ILHA
RAIZ=os.path.join(A,'..','..','..');JOG,NPC=1.78,1.90
v=lambda n,c=1:(f'{n:.{c}f}').replace('.',',')
q=lambda s:round(s*30)
ESP=.46 # golpe de espada, do jogo
def ficha(i,b):
    o=[];w=o.append
    w(f"\n## {i}. {b['nome']}, {b['alc']}\n");w(f"**{b['lugar']}** · {b['onde']}\n");w(b['forma']+'\n')
    w('| Medida | Valor |\n|---|---|')
    quad='comp' in b
    w(f"| Altura {'no dorso ou na postura de luta' if quad else 'em postura de luta'} | {v(b['alt'])} m, {v(b['alt']/JOG)} vezes o jogador |")
    w(f"| Altura máxima | {v(b['pe'])} m, {v(b['pe']/JOG)} vezes o jogador e {v(b['pe']/NPC)} vezes o morador mais alto |")
    if quad: w(f"| Comprimento | {v(b['comp'])} m |")
    w(f"| Envergadura | {b['env']} |\n| Massa aparente | {b['massa']} |\n")
    w(f"**Com o que já existe.** {b['liga']}\n");w(f"**História.** {b['hist']}\n");w(f"**Território.** {b['terr']} **Sinais antes da luta:** {'; '.join(b['sinais'])}.\n")
    w(f"**O que o povo faz.** {b['gente']}\n");w(f"**Arena.** {b['arena']} **Entrada:** {b['entra']} **Apresentação:** {b['apres']}\n")
    w('| Golpe | Tipo | Distância | Antecipação | Acerto | Recuperação | Total | Alcance | Dano | Fôlego ao bloquear | Punição | Resposta |\n|---|---|---|---|---|---|---|---|---|---|---|---|')
    for n,t,f,a,h,r,al,d,s,x in b['golpes']:
        w(f"| {n} | {t} | {f} | {v(a,2)} s ({q(a)} q) | q {q(a)+1} a {q(a)+max(1,q(h))} | {v(r,2)} s ({q(r)} q) | {v(a+h+r,2)} s | {v(al)} m | {d}% | {'não bloqueia' if t=='agarrão' else str(s)+'%'} | {int(r/ESP) or 'nenhum'} {'golpe' if int(r/ESP)<2 else 'golpes'} | {x} |")
    m=1+(b['pe']-3.5)*.12
    w(f"\n**Reações:** dano leve {v(.3*m)} s, só na região, sem parar o golpe · dano pesado {v(.7*m)} s · quebra de postura {v(1.1*m)} s de queda e {v(4.5)} s no chão · levantar {v(1.6*m)} s, com empurrão no fim · troca de fase {v(3.2*m)} s, perigosa e vulnerável · morte {v(3.6*m)} s.\n")
    w('| Vida | Fase | O que muda |\n|---|---|---|')
    for a,n,t in b['fases']: w(f'| {a} | {n} | {t} |')
    w(f"\n**Pontos fracos.** {b['fraco']} **Dano por região.** {b['regiao']}\n");w(f"**Golpe crítico.** {b['critico']}\n");w(f"**Arena depois.** {b['muda']}\n")
    w(f"**Corpo no mundo.** {b['chao']} **Física secundária:** {b['fisica']}\n");w(f"**Som de leitura.** {b['som']} **Trilha.** {b['trilha']}\n");w(f"**Morte e carcaça.** {b['morte']} **Recompensa.** {b['ganho']}\n")
    return '\n'.join(o)
T=CIDADES+ILHA
faltam=[(b['id'],t) for b in T for t in('frontal pesado','varredura','área ao redor','avanço','à distância','atrás','agarrão','rápido') if t not in[g[1] for g in b['golpes']]]
assert not faltam,faltam
for b in CIDADES+[x for x in ILHA if 'comp' not in x and x['id']!='remador']: assert b['pe']/JOG>=2.2,b['id']
corpo=open(os.path.join(A,'abre.md')).read()
corpo+='\n## Os treze\n\n| | Chefe | Lugar | Altura de luta | Altura máxima | Vezes o jogador | Arena hoje |\n|---|---|---|---|---|---|---|\n'
AR={'gundar':'nova, no jogo nesta branch','damiao':'em obra (mosteiro)','cassio':'arredores em prévia','urgal':'no jogo','ambrosio':'cripta no jogo; pátio no jogo','funda':'no jogo; falta maré','hallvard':'cidade em prévia','viuva':'só ficha','padroeiro':'só ficha','rufo':'só ficha','galhada':'ruína no jogo','quilha':'só ficha','remador':'só ficha'}
for i,b in enumerate(T,1): corpo+=f"| {i} | {b['nome']}, {b['alc']} | {b['lugar']} | {v(b['alt'])} m | {v(b['pe'])} m | {v(b['pe']/JOG)} | {AR[b['id']]} |\n"
corpo+='\n# As fichas\n'+''.join(ficha(i,b) for i,b in enumerate(T,1))
open(os.path.join(RAIZ,'docs','CHEFES.md'),'w').write(corpo)
json.dump([{**b,'golpes':[dict(zip(('nome','tipo','faixa','ant','ativo','rec','alcance','dano','folego','resposta'),g)) for g in b['golpes']]} for b in T],open(os.path.join(A,'..','chefes.json'),'w'),ensure_ascii=False,indent=1)
print(len(T),'chefes,',sum(len(b['golpes']) for b in T),'golpes')
