"""Servidor local da prévia: python3 previas/lago-da-revelacao/servidor.py [porta]
Serve a raiz do repositório e guarda as fotos e o vídeo que a página manda para /salva?n=nome.jpg."""
import http.server,os,re,sys
from urllib.parse import urlparse,parse_qs
AQ=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(AQ,'..','..'))
class S(http.server.SimpleHTTPRequestHandler):
    def end_headers(s):s.send_header('Cache-Control','no-store');super().end_headers()
    def log_message(s,*a):pass
    def do_POST(s):
        n=parse_qs(urlparse(s.path).query).get('n',[''])[0]
        if not re.fullmatch(r'[a-z0-9-]+\.(jpg|mp4)',n):return s.send_error(400)
        d=os.path.join(AQ,'imagens');os.makedirs(d,exist_ok=True)
        open(os.path.join(d,n),'wb').write(s.rfile.read(int(s.headers['Content-Length'])));s.send_response(200);s.end_headers()
S.extensions_map['.js']='text/javascript'
http.server.ThreadingHTTPServer.request_queue_size=128  # a página pede dezenas de arquivos de uma vez; com a fila padrão de 5, alguns eram recusados
http.server.ThreadingHTTPServer(('127.0.0.1',int(sys.argv[1]) if len(sys.argv)>1 else 8791),S).serve_forever()
