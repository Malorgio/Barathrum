"""Servidor da prévia dos inimigos. Só nesta máquina. GET serve o repositório; POST /grava/<nome>.jpg guarda a foto em previas/inimigos/fotos/ (ou em SAIDA, se dada)."""
import http.server, os, re, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.dirname(os.path.dirname(AQUI))
SAIDA = sys.argv[2] if len(sys.argv) > 2 else os.path.join(AQUI, 'fotos')
class S(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=RAIZ, **k)
    def end_headers(s): s.send_header('Cache-Control', 'no-store'); super().end_headers()
    def do_POST(s):
        m = re.fullmatch(r'/grava/([a-z0-9-]+\.jpg)', s.path); n = int(s.headers.get('Content-Length', 0))
        a = re.fullmatch(r'/assado/([a-z0-9-]+\.(?:bin|json|jpg))', s.path)
        if a and n < 20_000_000:  # corpo leve e texturas prontas, que ferramentas/cavaleiro.py leva para assets/cavaleiro
            d = os.path.join(RAIZ, 'ferramentas', 'assados', 'cavaleiro'); os.makedirs(d, exist_ok=True)
            open(os.path.join(d, a[1]), 'wb').write(s.rfile.read(n)); s.send_response(200); s.end_headers(); s.wfile.write(b'ok'); return
        v = re.fullmatch(r'/assado/(vazio|destacamento|cacador|emboscada|mercenarios|nevoa|cavalo|caes|feras|mortos|mae|carmesim|ogro|negro|par|montarias)/([a-z0-9-]+\.(?:bin|jpg))', s.path)
        if v and n < 40_000_000:  # corpos prontos dos Vazios e do Destacamento
            d = os.path.join(AQUI, v[1], 'pronto'); os.makedirs(d, exist_ok=True)
            open(os.path.join(d, v[2]), 'wb').write(s.rfile.read(n)); s.send_response(200); s.end_headers(); s.wfile.write(b'ok'); return
        z = re.fullmatch(r'/assado/(vazios|guardas|cacador-jogo|emboscada-jogo|mercenarios-jogo|nevoa-jogo|cavalo-jogo|esqueletos-jogo|caes-jogo|feras-jogo|mortos-jogo|mae-jogo|carmesim-jogo|ogro-jogo|negro-jogo|fantasmas-jogo|par-jogo|montarias-jogo)/([a-z0-9-]+\.(?:bin|jpg|json))', s.path)
        if z and n < 20_000_000:  # corpos leves, que ferramentas/vazios.py e guardas.py levam para assets
            d = os.path.join(RAIZ, 'ferramentas', 'assados', z[1]); os.makedirs(d, exist_ok=True)
            open(os.path.join(d, z[2]), 'wb').write(s.rfile.read(n)); s.send_response(200); s.end_headers(); s.wfile.write(b'ok'); return
        if not m or n > 20_000_000: s.send_error(400); return
        os.makedirs(SAIDA, exist_ok=True); open(os.path.join(SAIDA, m[1]), 'wb').write(s.rfile.read(n)); s.send_response(200); s.end_headers(); s.wfile.write(b'ok')
    def log_message(s, *a): pass
class Fila(http.server.ThreadingHTTPServer): request_queue_size = 128
Fila(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 8961), S).serve_forever()
