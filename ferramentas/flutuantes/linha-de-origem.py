# mapa.py "1234:56 ..." -> arquivo:linha
import sys,glob,re,os
R='/Users/macbook/Library/Application Support/Claude/scratch-workspaces/39cfe309-2afd-497a-bfc2-49a6c8640a28/0dc772bd-22d2-4072-b2fb-a19f473bad45/scratch-2026-12-20-88d3c7/Barathrum-flutuantes/'
IX=open('/private/tmp/claude-501/s/573497607102/scratchpad/tf/Barathrum.app/Contents/Resources/app/app/index.html').read().split('\n')
F=[(R+'game-source.html')]+sorted(glob.glob(R+'src/v8/*.js'))
SRC={f:open(f).read().split('\n') for f in F}
cache={}
def mp(tok):
  n,c=map(int,tok.split(':'))
  if n in cache: return cache[n]
  t=IX[n-1].replace('T3.','THREE.').strip()
  r='?'
  for f,L in SRC.items():
    for i,l in enumerate(L):
      if l.strip()==t: r=os.path.relpath(f,R)+':'+str(i+1);break
    if r!='?':break
  cache[n]=r;return r
def conv(s): return ' < '.join(mp(t) for t in s.split()) if s else ''
if __name__=='__main__':
  for a in sys.argv[1:]: print(conv(a))
