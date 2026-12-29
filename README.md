# Folder Galery

Visualizador de galeria de mídia que roda inteiramente no navegador. Você aponta para uma pasta no seu computador e cada subpasta vira uma galeria navegável de fotos e vídeos — sem upload, sem servidor, sem conta.

## Destaques

- **100% local** — lê os arquivos direto do disco através da File System Access API. Nenhuma mídia é enviada para a internet em nenhum momento.
- **Sem backend e sem instalação** — é um site estático (HTML, CSS e JavaScript puro). Basta abrir no navegador.
- **Organização automática** — cada subpasta da raiz selecionada vira um "perfil" com capa, avatar e contagem de fotos/vídeos. Se a pasta não tiver subpastas com mídia, mas tiver fotos ou vídeos soltos, ela mesma vira a galeria.
- **Busca, ordenação e filtros** — por nome, data, tamanho, tipo de mídia, favoritos e possíveis duplicatas.
- **Favoritos e exclusão** — marque arquivos como favoritos ou delete-os diretamente da galeria, com confirmação antes de qualquer exclusão permanente.
- **Modo Descobrir** — navegação em tela cheia no estilo *stories*, misturando mídias de todas as pastas.
- **Visualizador em tela cheia** — zoom, apresentação de slides automática e atalhos de teclado.
- **Internacionalização** — interface em Português e Inglês, com detecção automática do idioma do navegador.
- **Instalável (PWA)** — pode ser adicionado à tela inicial/área de trabalho e abre como um app independente.
- **Desempenho pensado para galerias grandes** — miniaturas otimizadas, carregamento preguiçoso (*lazy loading*) e renderização incremental ao rolar a página.
- **Acesso pelo celular (opcional)** — rode o servidor local incluso em [`FolderGal-LocalServer`](FolderGal-LocalServer) para ver a galeria também pelo celular, na mesma rede Wi-Fi, sem enviar nada para a internet.

## Como usar

1. Abra o `index.html` em um navegador compatível (veja [Requisitos](#requisitos)) ou publique a pasta em qualquer servidor estático (GitHub Pages, por exemplo).
2. Clique em **Selecionar Pasta** e escolha a pasta raiz que contém suas subpastas de mídia.
3. Pronto — cada subpasta aparece como uma galeria própria, pronta para navegar.

Nenhum dado é enviado a servidores externos: o acesso à pasta e o cache de preferências (pastas conectadas, favoritos) ficam apenas no seu navegador.

### Acessando pelo celular (opcional)

A File System Access API não existe em navegadores de celular, então o celular não consegue abrir uma pasta local diretamente. Para contornar isso sem enviar seus arquivos para fora da sua rede, o projeto inclui um pequeno servidor local opcional em [`FolderGal-LocalServer`](FolderGal-LocalServer). A página [`celular.html`](celular.html) explica o passo a passo e gera o pacote para download. Rode o servidor no computador (Windows com Python 3), escaneie o QR Code que aparece no próprio site e acesse a galeria pelo celular, na mesma rede Wi-Fi. Dá para compartilhar várias pastas ao mesmo tempo. Veja o [LEIA-ME](FolderGal-LocalServer/LEIA-ME.md) para detalhes, incluindo como remover tudo.

## Requisitos

Depende da **File System Access API**, disponível atualmente em navegadores baseados em Chromium:

- Google Chrome
- Microsoft Edge
- Opera / Brave e similares

## Tecnologias

- HTML5 + CSS3 ([Tailwind CSS](https://tailwindcss.com/) via CDN)
- JavaScript puro (sem frameworks e sem etapa de build)
- File System Access API
- IndexedDB (persistência local de pastas conectadas e favoritos)
- Service Worker (instalação como PWA)
- Python (biblioteca padrão, sem dependências) para o servidor local opcional de acesso pelo celular

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](LICENSE) para mais detalhes.
