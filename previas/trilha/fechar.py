"""Fecha as peças gravadas por trilha.html: volume, recorte do laço e AAC. Uso: python3 fechar.py PASTA_F32 assets/trilha"""
import array, math, os, struct, subprocess, sys
SR, C = 44100, 2.4; LC, PAD = 16 * C, .5; DE, PARA = sys.argv[1:3]; os.makedirs(PARA, exist_ok=True)
def le(n):
    a = array.array('f'); a.frombytes(open(DE + '/' + n + '.f32', 'rb').read()); return a
def medida(a): return max(max(a), -min(a)), math.sqrt(sum(x * x for x in a[::14]) / (len(a) / 14))
def grava(n, a, taxa):
    w = PARA + '/' + n + '.wav'; b = array.array('h', (int(max(-1, min(1, x)) * 32767) for x in a)).tobytes()
    open(w, 'wb').write(b'RIFF' + struct.pack('<I', 36 + len(b)) + b'WAVEfmt ' + struct.pack('<IHHIIHH', 16, 1, 2, SR, SR * 4, 4, 16) + b'data' + struct.pack('<I', len(b)) + b)
    subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', str(taxa), '-q', '127', w, PARA + '/' + n + '.m4a'], check=True); os.remove(w)
quais = sys.argv[3].split(',') if len(sys.argv) > 3 else ['e1', 'e2', 'e3', 'e4', 'e5', 'c4', 'luta']
def linha(a, passo=2): return ' '.join('%3d' % round(10 * math.log10(sum(x * x for x in a[i:i + SR * 2 * passo:16]) / (SR * passo / 8) + 1e-9)) for i in range(0, len(a) - SR, SR * 2 * passo))
for n in quais:
    if n == 'luta':
        # as três camadas somam: o ganho sai da soma, e é o mesmo para as três
        i0 = round((1.2 + LC - PAD) * SR) * 2; m = round((LC + 2 * PAD) * SR) * 2; L = [le(k)[i0:i0 + m] for k in ('c1', 'c2', 'c3')]
        pico = max(abs(x + y + z) for x, y, z in zip(*L)); g = 1.25 / pico  # no jogo cada camada entra a 0,6
        for k, a in zip(('c1', 'c2', 'c3'), L):
            v = round(LC * SR) * 2; em = max(abs(a[i] - a[i + v]) for i in range(0, SR, 1)); p, r = medida(a)
            print(k, 'pico %.2f rms %.1f dB' % (p * g, 20 * math.log10(r * g)), 'emenda %.4f de %.2f' % (em, p)); print('   ', linha(a)); grava(k, array.array('f', (x * g for x in a)), 112000)
    else:
        a = le(n); p, r = medida(a); g = (.62 if n[0] == 'e' else .8) / p; f = SR * 2 * 2
        a = array.array('f', (x * g for x in a))
        for i in range(f): a[len(a) - 1 - i] *= i / f  # os dois últimos segundos apagam
        print(n, 'pico antes %.2f rms %.1f dB' % (p, 20 * math.log10(r * g))); print('   ', linha(a)); grava(n, a, 96000)
