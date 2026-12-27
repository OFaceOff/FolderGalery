# Acesso pelo celular (opcional)

Este recurso deixa o Folder Galery acessível pelo celular, enquanto o
computador e o celular estiverem conectados na mesma rede Wi-Fi. Nenhum
arquivo é enviado para a internet ou para qualquer servidor de terceiros;
tudo acontece dentro da sua própria rede local.

## Como usar

1. Dê dois cliques em `iniciar.bat`.
2. Escolha a pasta com as fotos e vídeos que deseja compartilhar.
3. O navegador vai abrir sozinho no computador mostrando um QR Code dentro
   do próprio site.
4. Aponte a câmera do celular para o QR Code (celular na mesma Wi-Fi).
5. Pronto, a galeria abre no navegador do celular.

Enquanto a janela do `iniciar.bat` estiver aberta, o acesso pelo celular
funciona. Fechar a janela (ou apertar `Ctrl+C`) encerra tudo na hora.

Opcional: rode `criar_atalho.bat` uma vez para colocar um atalho com o
ícone do Folder Galery na Área de Trabalho, e assim não precisar abrir
esta pasta toda vez.

## O que isso instala no computador?

Nada fora desta pasta. Não é instalado nenhum programa, serviço do
Windows, item de inicialização automática ou pacote via `pip`. O
servidor usa só a biblioteca padrão do Python (é por isso que o Python
precisa estar instalado, mas nada além disso é baixado). Enquanto a
janela não está aberta, não existe nada rodando.

A única coisa gravada fora desta pasta é o atalho opcional na Área de
Trabalho, caso você rode `criar_atalho.bat`.

## Como remover tudo

Dê dois cliques em `desinstalar.bat`. Ele apaga esta pasta inteira
(`FolderGal-LocalServer`) e o atalho da Área de Trabalho, se existir. O
resto do Folder Galery (site, fotos) não é afetado.

## Sobre segurança

O acesso usa um código de link gerado toda vez que o servidor é aberto
(ele muda a cada execução). Isso impede que alguém de fora da sua rede
acesse os arquivos, mas qualquer outro dispositivo já conectado na mesma
Wi-Fi que descobrir o link também conseguiria acessar enquanto o
servidor estiver ligado — da mesma forma que acontece com qualquer
outro compartilhamento de arquivos dentro de uma rede doméstica. Por
isso, feche a janela do servidor quando terminar de usar.
