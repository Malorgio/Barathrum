"""SVG para JPG no Mac: python3 ver.py. O quicklook corta em quadrado, então o desenho vai centrado num quadrado e o sips recorta."""
import re, subprocess, os, tempfile
T = tempfile.mkdtemp()
for c in('teropolitata', 'elysum', 'morviel'):
    s = open(c+'.svg', encoding='utf8').read(); W, H = map(int, re.search(r'width="(\d+)" height="(\d+)"', s).groups()); L = max(W, H); N = 2400
    open(f'{T}/{c}.svg', 'w', encoding='utf8').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{L}" height="{L}" viewBox="0 {(H-L)/2} {L} {L}">'+s[s.index('>')+1:])
    subprocess.run(['qlmanage', '-t', '-s', str(N), '-o', T, f'{T}/{c}.svg'], capture_output=True)
    subprocess.run(['sips', '-c', str(round(N*H/L)), str(round(N*W/L)), '-s', 'format', 'jpeg', '-s', 'formatOptions', '82', f'{T}/{c}.svg.png', '--out', c+'.jpg'], capture_output=True)
