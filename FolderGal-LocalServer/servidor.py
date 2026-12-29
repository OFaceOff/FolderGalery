import http.server
import itertools
import json
import mimetypes
import os
import secrets
import socket
import socketserver
import subprocess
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

CONFIG_FILE = SCRIPT_DIR / 'folders.json'
CONFIG_TEMP = SCRIPT_DIR / 'folders.tmp'
TITULO_JANELA = 'Escolha a pasta de fotos e vídeos para compartilhar'

TOKEN = secrets.token_urlsafe(24)
PASTAS = {}
NOVO_ID = itertools.count()
TRAVA = threading.Lock()
TRAVA_JANELA = threading.Lock()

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


def abrir_janela_de_pasta():
    import tkinter
    from tkinter import filedialog
    root = tkinter.Tk()
    root.withdraw()
    root.attributes('-topmost', True)
    root.lift()
    root.focus_force()
    caminho = filedialog.askdirectory(parent=root, title=TITULO_JANELA)
    root.destroy()
    return caminho or ''


def pedir_pasta_em_outro_processo():
    try:
        saida = subprocess.run(
            [sys.executable, '-B', str(Path(__file__).resolve()), '--pick-folder'],
            stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
        )
    except OSError:
        return False, None
    if saida.returncode != 0:
        return False, None
    caminho = saida.stdout.decode('utf-8', 'replace')
    return True, Path(caminho) if caminho else None


def mesma_pasta(a, b):
    return os.path.normcase(str(a)) == os.path.normcase(str(b))


def adicionar_pasta(pasta):
    try:
        pasta = Path(pasta).resolve()
    except OSError:
        pasta = Path(pasta).absolute()
    with TRAVA:
        if any(mesma_pasta(pasta, outra) for outra in PASTAS.values()):
            return False
        PASTAS[next(NOVO_ID)] = pasta
    return True


def remover_pasta(identificador):
    with TRAVA:
        if identificador not in PASTAS or len(PASTAS) <= 1:
            return False
        del PASTAS[identificador]
    return True


def listar_pastas(com_caminho):
    with TRAVA:
        pastas = list(PASTAS.items())
    nomes = set()
    lista = []
    for identificador, pasta in pastas:
        base = pasta.name or str(pasta).rstrip('\\/') or str(pasta)
        nome = base
        numero = 2
        while nome.lower() in nomes:
            nome = f'{base} ({numero})'
            numero += 1
        nomes.add(nome.lower())
        item = {'id': identificador, 'name': nome, 'available': pasta.is_dir()}
        if com_caminho:
            item['path'] = str(pasta)
        lista.append(item)
    return lista


def carregar_pastas():
    try:
        dados = json.loads(CONFIG_FILE.read_text(encoding='utf-8-sig'))
        return [Path(p) for p in dados['folders'] if isinstance(p, str) and p.strip()]
    except (OSError, ValueError, KeyError, TypeError):
        return []


def salvar_pastas():
    with TRAVA:
        lista = [str(pasta) for pasta in PASTAS.values()]
        try:
            CONFIG_TEMP.write_text(json.dumps({'folders': lista}, ensure_ascii=False, indent=2), encoding='utf-8')
            os.replace(CONFIG_TEMP, CONFIG_FILE)
        except OSError:
            pass


def eh_arquivo_de_configuracao(caminho):
    for protegido in (CONFIG_FILE, CONFIG_TEMP):
        try:
            if os.path.samefile(caminho, protegido):
                return True
        except OSError:
            continue
    return False


def escolher_pasta():
    try:
        caminho = abrir_janela_de_pasta()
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


def localizar(rel_path):
    raiz, _, resto = (rel_path or '').replace('\\', '/').partition('/')
    try:
        identificador = int(raiz)
    except ValueError:
        return None
    with TRAVA:
        base = PASTAS.get(identificador)
    if base is None:
        return None
    return caminho_seguro(base, resto)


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

    def _do_computador(self):
        ip = self.client_address[0]
        return ip.startswith('127.') or ip == self.connection.getsockname()[0]

    def _estado_das_pastas(self, **extras):
        local = self._do_computador()
        return {'roots': listar_pastas(local), 'manage': local, **extras}

    def _tratar_api_roots(self, query):
        if not self._token_valido(query):
            self._enviar_json(401, {'erro': 'token invalido'})
            return
        self._enviar_json(200, self._estado_das_pastas())

    def _pode_gerenciar(self, query):
        if not self._token_valido(query):
            self._enviar_json(401, {'erro': 'token invalido'})
            return False
        if not self._do_computador():
            self._enviar_json(403, {'erro': 'disponivel apenas no computador'})
            return False
        return True

    def _tratar_api_roots_add(self, query):
        if not self._pode_gerenciar(query):
            return
        if not TRAVA_JANELA.acquire(blocking=False):
            self._enviar_json(409, {'erro': 'a janela de pastas ja esta aberta'})
            return
        try:
            abriu, pasta = pedir_pasta_em_outro_processo()
        finally:
            TRAVA_JANELA.release()
        adicionada = bool(pasta and pasta.is_dir() and adicionar_pasta(pasta))
        if adicionada:
            salvar_pastas()
            print(f'Pasta adicionada: {pasta}', flush=True)
        self._enviar_json(200, self._estado_das_pastas(
            dialog=abriu, added=adicionada, duplicate=bool(pasta) and pasta.is_dir() and not adicionada))

    def _tratar_api_roots_remove(self, query):
        if not self._pode_gerenciar(query):
            return
        try:
            identificador = int(query.get('id', [''])[0])
        except ValueError:
            identificador = -1
        removida = remover_pasta(identificador)
        if removida:
            salvar_pastas()
            print('Pasta removida do compartilhamento.', flush=True)
        self._enviar_json(200, self._estado_das_pastas(removed=removida))

    def _tratar_api_list(self, query):
        if not self._token_valido(query):
            self._enviar_json(401, {'erro': 'token invalido'})
            return
        rel = query.get('path', [''])[0]
        destino = localizar(rel)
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
        destino = localizar(rel)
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
        destino = localizar(rel)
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
        if destino is not None and (eh_arquivo_de_configuracao(destino) or any(
                p.startswith('.') for p in destino.relative_to(SITE_DIR.resolve()).parts)):
            destino = None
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
        if partes.path == '/api/roots':
            self._tratar_api_roots(query)
        elif partes.path == '/api/list':
            self._tratar_api_list(query)
        elif partes.path == '/api/file':
            self._tratar_api_file_get(query)
        else:
            self._servir_estatico(partes.path)

    def do_POST(self):
        try:
            tamanho = int(self.headers.get('Content-Length') or 0)
        except ValueError:
            tamanho = -1
        if 0 < tamanho <= 65536:
            self.rfile.read(tamanho)
        elif tamanho:
            self.close_connection = True
        partes = urllib.parse.urlsplit(self.path)
        query = urllib.parse.parse_qs(partes.query)
        if partes.path == '/api/roots/add':
            self._tratar_api_roots_add(query)
        elif partes.path == '/api/roots/remove':
            self._tratar_api_roots_remove(query)
        else:
            self._enviar_json(404, {'erro': 'rota nao encontrada'})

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
    print('=' * 60)
    print(' Folder Galery - Acesso pelo celular')
    print('=' * 60)

    informadas = [Path(a) for a in sys.argv[1:] if Path(a).is_dir()]
    for pasta in informadas or carregar_pastas():
        adicionar_pasta(pasta)
    if not any(item['available'] for item in listar_pastas(False)):
        pasta = escolher_pasta()
        if not pasta or not pasta.is_dir():
            print('Nenhuma pasta valida foi escolhida. Encerrando.')
            input('Pressione Enter para sair...')
            return
        adicionar_pasta(pasta)
    salvar_pastas()

    ip = descobrir_ip_local()
    porta = escolher_porta()
    url = f'http://{ip}:{porta}/?token={TOKEN}&pair=1'

    print()
    print('Pastas compartilhadas:')
    for item in listar_pastas(True):
        aviso = '' if item['available'] else '  (nao encontrada)'
        print(f'  - {item["path"]}{aviso}')
    print('Para adicionar ou remover pastas, use o botao + ou as Configuracoes')
    print('no navegador deste computador.')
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
    if sys.argv[1:] == ['--pick-folder']:
        try:
            sys.stdout.buffer.write(abrir_janela_de_pasta().encode('utf-8'))
        except Exception:
            sys.exit(1)
    else:
        main()
