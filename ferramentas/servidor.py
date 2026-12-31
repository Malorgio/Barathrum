"""Servidor local do repositório: o jogo, as prévias e a gravação das cidades assadas em ferramentas/assados/.
Uso: python3 ferramentas/servidor.py [porta]. Só atende este computador. Nada fica guardado no navegador (no-store):
com `python3 -m http.server` os dados pesados ficavam no cache e a tela mostrava versão velha.
Prévia já trocada pelo que está no jogo abre com uma faixa avisando (previas/substituidas.json)."""
import http.server, json, os, re, sys
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
class H(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        c, _, q = self.path.partition('?')
        # a faixa não entra nas páginas de assar nem quando há parâmetros (fotos de prova)
        if c.startswith('/previas/') and c.endswith(('/', '.html')) and not q and 'assar' not in c:
            f = '.' + c + ('index.html' if c.endswith('/') else '')
            v = next((x for x in json.load(open('previas/substituidas.json', encoding='utf8')) if c.startswith('/previas/' + x['pasta'] + '/')), None)
            if v and '..' not in f and os.path.isfile(f):
                b = open(f, 'rb').read() + ('<div style="position:fixed;top:0;left:0;right:0;z-index:99999;padding:7px 14px;background:#2a1512;color:#e6d9bd;font:15px Georgia,serif;text-align:center">Prévia antiga: %s <a style="color:#f0b070" href="/previas/">Ver o que é atual</a></div>' % v['aviso']).encode()
                self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b); return
        super().do_GET()
    def do_POST(self):
        m = re.fullmatch(r'/salva/([a-z0-9-]+\.(?:bin|json|jpg))', self.path)
        if not m: return self.send_error(404)
        open(os.path.join('ferramentas/assados', m.group(1)), 'wb').write(self.rfile.read(int(self.headers['Content-Length'])))
        self.send_response(204); self.end_headers()
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def log_message(self, *a): pass
os.makedirs('ferramentas/assados', exist_ok=True)
http.server.ThreadingHTTPServer(('127.0.0.1', int(sys.argv[1]) if len(sys.argv) > 1 else 8796), H).serve_forever()
