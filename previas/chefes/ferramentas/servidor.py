"""Servidor da prévia dos chefes. Só nesta máquina. GET serve o repositório; POST /grava/<nome>.jpg guarda a foto em previas/chefes/."""
import http.server, os, re, sys
RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
class S(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=RAIZ, **k)
    def end_headers(s): s.send_header('Cache-Control', 'no-store'); super().end_headers()
    def do_POST(s):
        m = re.fullmatch(r'/grava/((?:prova/)?[a-z0-9-]+\.jpg)', s.path); n = int(s.headers.get('Content-Length', 0))
        a = re.fullmatch(r'/assado/([a-z0-9-]+\.(?:bin|json))', s.path)
        if a and n < 40_000_000:  # corpo e câmara prontos, que ferramentas/gundar.py leva para assets/gundar
            d = os.path.join(RAIZ, 'ferramentas', 'assados'); os.makedirs(d, exist_ok=True)
            open(os.path.join(d, a[1]), 'wb').write(s.rfile.read(n)); s.send_response(200); s.end_headers(); s.wfile.write(b'ok'); return
        if not m or n > 20_000_000: s.send_error(400); return
        f = os.path.join(RAIZ, 'previas', 'chefes', m[1]); os.makedirs(os.path.dirname(f), exist_ok=True)
        open(f, 'wb').write(s.rfile.read(n)); s.send_response(200); s.end_headers(); s.wfile.write(b'ok')
    def log_message(s, *a): pass
class Fila(http.server.ThreadingHTTPServer): request_queue_size = 128  # texturas e módulos chegam todos juntos
Fila(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 8791), S).serve_forever()
