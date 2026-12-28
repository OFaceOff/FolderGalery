import http.server
import json
import mimetypes
import os
import secrets
import socket
import socketserver
import sys
import threading
import time
import urllib.parse
import webbrowser
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
SITE_DIR = SCRIPT_DIR.parent
PORT_RANGE_START = 8923
PORT_RANGE_END = 8990

TOKEN = secrets.token_urlsafe(24)
SHARE_DIR = None

EXTRA_MIME_TYPES = {
    '.webp': 'image/webp',
    '.avif': 'image/avif',
    '.heic': 'image/heic',
    '.heif': 'image/heif',
    '.webm': 'video/webm',
    '.mov': 'video/quicktime',
    '.mkv': 'video/x-matroska',
    '.m4v': 'video/x-m4v',
    '.js': 'text/javascript',
    '.json': 'application/json',
    '.webmanifest': 'application/manifest+json',
}
for ext, mt in EXTRA_MIME_TYPES.items():
    mimetypes.add_type(mt, ext)


def escolher_pasta():
    try:
        import tkinter
        from tkinter import filedialog
        root = tkinter.Tk()
        root.withdraw()
        root.attributes('-topmost', True)
        caminho = filedialog.askdirectory(title='Escolha a pasta de fotos e vídeos para compartilhar')
        root.destroy()
        if caminho:
            return Path(caminho)
    except Exception:
        pass

    print()
    print('Nao foi possivel abrir a janela de selecao de pasta.')
    caminho = input('Cole aqui o caminho completo da pasta que deseja compartilhar: ').strip().strip('"')
    if not caminho:
        return None
    return Path(caminho)


def descobrir_ip_local():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(('10.255.255.255', 1))
        ip = s.getsockname()[0]
    except Exception:
        ip = '127.0.0.1'
    finally:
        s.close()
    return ip


def escolher_porta():
    for porta in range(PORT_RANGE_START, PORT_RANGE_END + 1):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            if os.name != 'nt':
                s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            try:
                s.bind(('0.0.0.0', porta))
                return porta
            except OSError:
                continue
    raise RuntimeError('Nenhuma porta livre encontrada.')


def caminho_seguro(base, rel_path):
    if rel_path is None:
        rel_path = ''
    rel_path = rel_path.replace('\\', '/').lstrip('/')
    partes = [p for p in rel_path.split('/') if p not in ('', '.')]
    if any(p == '..' for p in partes):
        return None
    destino = base.joinpath(*partes).resolve()
    base_resolvido = base.resolve()
    try:
        destino.relative_to(base_resolvido)
    except ValueError:
        return None
    return destino


class FGHandler(http.server.BaseHTTPRequestHandler):
    server_version = 'FolderGaleryLocalServer/1.0'
    protocol_version = 'HTTP/1.1'

    def log_message(self, fmt, *args):
        pass

    def _enviar_json(self, status, payload):
        corpo = json.dumps(payload).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(corpo)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(corpo)

    def _token_valido(self, query):
        token_recebido = query.get('token', [''])[0]
        return secrets.compare_digest(token_recebido, TOKEN)

    def _tratar_api_list(self, query):
        if not self._token_valido(query):
            self._enviar_json(401, {'erro': 'token invalido'})
            return
        rel = query.get('path', [''])[0]
        destino = caminho_seguro(SHARE_DIR, rel)
        if destino is None or not destino.is_dir():
            self._enviar_json(404, {'erro': 'pasta nao encontrada'})
            return
        entradas = []
        try:
            with os.scandir(destino) as it:
                for entry in it:
                    try:
                        if entry.is_dir(follow_symlinks=False):
                            entradas.append({'kind': 'directory', 'name': entry.name})
                        elif entry.is_file(follow_symlinks=False):
                            stat = entry.stat()
                            entradas.append({
                                'kind': 'file',
                                'name': entry.name,
                                'size': stat.st_size,
                                'date': int(stat.st_mtime * 1000),
                            })
                    except OSError:
                        continue
        except OSError:
            self._enviar_json(404, {'erro': 'pasta nao encontrada'})
            return
        self._enviar_json(200, {'entries': entradas})

    def _tratar_api_file_get(self, query):
        if not self._token_valido(query):
            self._enviar_json(401, {'erro': 'token invalido'})
            return
        rel = query.get('path', [''])[0]
        destino = caminho_seguro(SHARE_DIR, rel)
        if destino is None or not destino.is_file():
            self._enviar_json(404, {'erro': 'arquivo nao encontrado'})
            return

        tamanho = destino.stat().st_size
        tipo, _ = mimetypes.guess_type(destino.name)
        if not tipo:
            tipo = 'application/octet-stream'

        intervalo = self.headers.get('Range')
        inicio, fim = 0, tamanho - 1
        parcial = False
        if intervalo and intervalo.startswith('bytes='):
            parcial = True
            valores = intervalo[6:].split('-', 1)
            try:
                if valores[0]:
                    inicio = int(valores[0])
                if len(valores) > 1 and valores[1]:
                    fim = int(valores[1])
            except ValueError:
                inicio, fim = 0, tamanho - 1
            inicio = max(0, inicio)
            fim = min(tamanho - 1, fim)
            if inicio > fim:
                self.send_response(416)
                self.send_header('Content-Range', f'bytes */{tamanho}')
                self.send_header('Content-Length', '0')
                self.end_headers()
                return

        tamanho_envio = fim - inicio + 1
        self.send_response(206 if parcial else 200)
        self.send_header('Content-Type', tipo)
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Content-Length', str(tamanho_envio))
        self.send_header('Cache-Control', 'no-store')
        if parcial:
            self.send_header('Content-Range', f'bytes {inicio}-{fim}/{tamanho}')
        self.end_headers()

        with open(destino, 'rb') as f:
            f.seek(inicio)
            restante = tamanho_envio
            bloco = 256 * 1024
            while restante > 0:
                dados = f.read(min(bloco, restante))
                if not dados:
                    break
                try:
                    self.wfile.write(dados)
                except (BrokenPipeError, ConnectionAbortedError, ConnectionResetError):
                    return
                restante -= len(dados)

    def _tratar_api_file_delete(self, query):
        if not self._token_valido(query):
            self._enviar_json(401, {'erro': 'token invalido'})
            return
        rel = query.get('path', [''])[0]
        destino = caminho_seguro(SHARE_DIR, rel)
        if destino is None or not destino.is_file():
            self._enviar_json(404, {'erro': 'arquivo nao encontrado'})
            return
        try:
            os.remove(destino)
        except OSError:
            self._enviar_json(500, {'erro': 'falha ao apagar arquivo'})
            return
        self._enviar_json(200, {'ok': True})

    def _servir_estatico(self, caminho_url):
        rel = caminho_url.lstrip('/')
        if rel == '':
            rel = 'index.html'
        oculto = any(p.startswith('.') for p in rel.replace('\\', '/').split('/'))
        destino = None if oculto else caminho_seguro(SITE_DIR, rel)
        if destino is None or not destino.is_file():
            self.send_response(404)
            self.send_header('Content-Type', 'text/plain; charset=utf-8')
            self.send_header('Content-Length', '23')
            self.end_headers()
            self.wfile.write(b'Arquivo nao encontrado.')
            return
        tipo, _ = mimetypes.guess_type(destino.name)
        if not tipo:
            tipo = 'application/octet-stream'
        dados = destino.read_bytes()
        self.send_response(200)
        self.send_header('Content-Type', tipo)
        self.send_header('Content-Length', str(len(dados)))
        if destino.name == 'sw.js':
            self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(dados)

    def do_GET(self):
        partes = urllib.parse.urlsplit(self.path)
        query = urllib.parse.parse_qs(partes.query)
        if partes.path == '/api/list':
            self._tratar_api_list(query)
        elif partes.path == '/api/file':
            self._tratar_api_file_get(query)
        else:
            self._servir_estatico(partes.path)

    def do_DELETE(self):
        partes = urllib.parse.urlsplit(self.path)
        query = urllib.parse.parse_qs(partes.query)
        if partes.path == '/api/file':
            self._tratar_api_file_delete(query)
        else:
            self._enviar_json(404, {'erro': 'rota nao encontrada'})


class FGServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = os.name != 'nt'
    request_queue_size = 64

    def handle_error(self, request, client_address):
        if isinstance(sys.exc_info()[1], (ConnectionError, TimeoutError)):
            return
        super().handle_error(request, client_address)


def main():
    global SHARE_DIR

    print('=' * 60)
    print(' Folder Galery - Acesso pelo celular')
    print('=' * 60)

    if len(sys.argv) > 1 and Path(sys.argv[1]).is_dir():
        pasta = Path(sys.argv[1])
    else:
        pasta = escolher_pasta()
    if not pasta or not pasta.is_dir():
        print('Nenhuma pasta valida foi escolhida. Encerrando.')
        input('Pressione Enter para sair...')
        return

    SHARE_DIR = pasta.resolve()

    ip = descobrir_ip_local()
    porta = escolher_porta()
    url = f'http://{ip}:{porta}/?token={TOKEN}&pair=1'

    print()
    print(f'Compartilhando a pasta: {SHARE_DIR}')
    print()
    print('Deixe esta janela aberta enquanto estiver usando pelo celular.')
    print('Para encerrar, feche esta janela ou pressione Ctrl+C.')
    print()
    print('Endereco para conectar (o navegador deve abrir sozinho):')
    print(f'  {url}')
    print()
    print('O celular precisa estar conectado a mesma rede Wi-Fi deste computador.')
    print('Se for digitar no celular, use o endereco inteiro, comecando com http://')
    print('=' * 60)

    servidor = FGServer(('0.0.0.0', porta), FGHandler)

    def abrir_navegador():
        time.sleep(0.6)
        try:
            webbrowser.open(url)
        except Exception:
            pass

    threading.Thread(target=abrir_navegador, daemon=True).start()

    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        servidor.server_close()
        print()
        print('Servidor encerrado.')


if __name__ == '__main__':
    main()
