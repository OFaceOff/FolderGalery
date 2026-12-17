# Folder Galery

Visualizador de galeria de mídia que roda inteiramente no navegador. Você aponta para uma pasta no seu computador e cada subpasta vira uma galeria navegável de fotos e vídeos, sem upload, sem servidor e sem conta.

## Destaques

- **100% local**: lê os arquivos direto do disco através da File System Access API. Nenhuma mídia é enviada para a internet em nenhum momento.
- **Sem backend e sem instalação**: é um site estático (HTML, CSS e JavaScript puro). Basta abrir no navegador.
- **Organização automática**: cada subpasta da raiz selecionada vira um "perfil" com capa, avatar e contagem de fotos/vídeos.
- **Busca, ordenação e filtros**: por nome, data, tamanho, tipo de mídia, favoritos e possíveis duplicatas, reunidos em um painel compacto.
- **Favoritos e exclusão**: marque arquivos como favoritos ou delete-os diretamente da galeria, com confirmação antes de qualquer exclusão permanente.
- **Modo Descobrir**: navegação em tela cheia no estilo *stories*, misturando mídias de todas as pastas.
- **Visualizador em tela cheia**: zoom, apresentação de slides automática e atalhos de teclado.
- **Internacionalização**: interface em Português e Inglês, com detecção automática do idioma do navegador.
- **Instalável (PWA)**: pode ser adicionado à tela inicial/área de trabalho e abre como um app independente.
- **Desempenho pensado para galerias grandes**: miniaturas otimizadas, carregamento preguiçoso (*lazy loading*) e renderização incremental ao rolar a página.

## Como usar

1. Abra o `index.html` em um navegador compatível (veja [Requisitos](#requisitos)) ou publique a pasta em qualquer servidor estático (GitHub Pages, por exemplo).
2. Clique em **Selecionar Pasta** e escolha a pasta raiz que contém suas subpastas de mídia.
3. Pronto: cada subpasta aparece como uma galeria própria, pronta para navegar.

Nenhum dado é enviado a servidores externos: o acesso à pasta e o cache de preferências (pastas conectadas, favoritos) ficam apenas no seu navegador.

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

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](LICENSE) para mais detalhes.
