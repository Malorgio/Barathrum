"""Monta o jogo com os módulos da prévia por cima, SEM tocar em src, index.html ou mac/app. uso: monta.py pasta-de-trabalho"""
import base64, os, pathlib, shutil, subprocess, sys
R = pathlib.Path(__file__).resolve().parent; B = R.parent.parent; D = pathlib.Path(sys.argv[1])
shutil.rmtree(D, ignore_errors=True); (D / 'mac/app').mkdir(parents=True); (D / 'src').mkdir()
for n in ('game-source.html', 'three.module.js', 'assets'): os.symlink(B / n, D / n)
shutil.copytree(B / 'src/v8', D / 'src/v8')
os.symlink(B / 'src/telas', D / 'src/telas')
for p in (R / 'v8').glob('*.js'): shutil.copy(p, D / 'src/v8')
s = (B / 'build.py').read_text(encoding='utf8'); a = "v8 = 'const ILHA_TEX='"
assert s.count(a) == 1
dado = 'const ILHA_MAPA="' + base64.b64encode((R / 'ilha-mapa.bin').read_bytes()).decode() + '";\n'
(D / 'dado.txt').write_text(dado); s = s.replace(a, "v8 = open('dado.txt').read() + 'const ILHA_TEX='")
(D / 'build.py').write_text(s, encoding='utf8'); subprocess.run([sys.executable, 'build.py'], cwd=D, check=True)
