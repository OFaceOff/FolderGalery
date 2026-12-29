import sys
import time
from pathlib import Path

SERVER_DIR = Path(__file__).resolve().parent
ROOT = SERVER_DIR.parent
MANIFEST = SERVER_DIR / 'pacote.txt'
PACKAGE_NAME = 'foldergalery-celular'
JUNK = ('Thumbs.db', 'desktop.ini', '.DS_Store')
SERVER_FILES = (
    'iniciar.bat', 'criar_atalho.bat', 'desinstalar.bat', 'icone.ico',
    'servidor.py', 'LEIA-ME.md', 'remover.py', 'pacote.txt',
)
GENERATED_FILES = ('folders.json', 'folders.tmp')


def dentro_da_raiz(rel):
    partes = Path(rel.replace('\\', '/')).parts
    if not partes or Path(rel).is_absolute() or '..' in partes or ':' in partes[0]:
        return None
    destino = ROOT.joinpath(*partes)
    try:
        destino.parent.resolve().relative_to(ROOT)
    except ValueError:
        return None
    return destino


def apagar_arquivo(caminho):
    try:
        if caminho.is_file() or caminho.is_symlink():
            caminho.unlink()
    except OSError:
        pass


def apagar_pasta_vazia(caminho):
    try:
        caminho.rmdir()
    except OSError:
        pass


def main():
    if (ROOT / '.git').exists():
        for nome in GENERATED_FILES:
            apagar_arquivo(SERVER_DIR / nome)
        print('Esta e a pasta do projeto (Git). Os arquivos do projeto foram mantidos.')
        return 0

    pacote = MANIFEST.is_file()
    if pacote:
        lista = MANIFEST.read_text(encoding='utf-8').splitlines()
    else:
        lista = [f'{SERVER_DIR.name}/{nome}' for nome in SERVER_FILES]
    lista += [f'{SERVER_DIR.name}/{nome}' for nome in GENERATED_FILES]

    arquivos = [d for d in (dentro_da_raiz(linha.strip()) for linha in lista if linha.strip()) if d]
    pastas = {SERVER_DIR, SERVER_DIR / '__pycache__'}
    for arquivo in arquivos:
        pastas.update(p for p in arquivo.parents if ROOT in p.parents)

    for arquivo in arquivos:
        apagar_arquivo(arquivo)
    for compilado in (SERVER_DIR / '__pycache__').glob('*.pyc'):
        apagar_arquivo(compilado)

    for pasta in sorted(pastas, key=lambda p: len(p.parts), reverse=True):
        real = pasta.resolve()
        if real != ROOT and ROOT not in real.parents:
            continue
        for lixo in JUNK:
            apagar_arquivo(pasta / lixo)
        apagar_pasta_vazia(pasta)

    if not pacote:
        print('Os arquivos do servidor foram apagados.')
        print('Para remover o resto, apague manualmente a pasta:')
        print(f'  {ROOT}')
        return 0

    for lixo in JUNK:
        apagar_arquivo(ROOT / lixo)
    apagar_pasta_vazia(ROOT)

    if not ROOT.exists():
        externa = ROOT.parent
        if externa.name.lower().startswith(PACKAGE_NAME):
            apagar_pasta_vazia(externa)
        print('Pronto. O pacote do Folder Galery foi removido por completo.')
        print('Se o arquivo .zip ainda estiver em Downloads, pode apagar tambem.')
        return 0

    sobras = sorted(p.relative_to(ROOT).as_posix() for p in ROOT.rglob('*') if p.is_file())
    if sobras:
        print('Os arquivos do Folder Galery foram apagados.')
        print('Estes nao vieram no pacote (ou estao em uso) e foram mantidos:')
        for nome in sobras[:10]:
            print(f'  {nome}'.encode(sys.stdout.encoding or 'utf-8', 'replace').decode(sys.stdout.encoding or 'utf-8'))
        if len(sobras) > 10:
            print(f'  e mais {len(sobras) - 10}')
    else:
        print('Os arquivos foram apagados, mas sobraram pastas vazias.')
        print('Feche outras janelas abertas nessa pasta e apague:')
        print(f'  {ROOT}')
    return 0


if __name__ == '__main__':
    time.sleep(1.5)
    try:
        main()
    except Exception as erro:
        print('Nao foi possivel concluir a remocao:', erro)
    print()
    try:
        input('Pressione Enter para fechar...')
    except (EOFError, KeyboardInterrupt):
        pass
