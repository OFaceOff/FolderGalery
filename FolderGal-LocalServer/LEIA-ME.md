# Acesso pelo celular (opcional)

Este recurso deixa o Folder Galery acessível pelo celular, enquanto o
computador e o celular estiverem conectados na mesma rede Wi-Fi. Nenhum
arquivo é enviado para a internet ou para qualquer servidor de terceiros;
tudo acontece dentro da sua própria rede local.

## Como usar

1. Dê dois cliques em `iniciar.bat`.
2. Na primeira vez, escolha a pasta com as fotos e vídeos que deseja
   compartilhar.
3. O navegador vai abrir sozinho no computador mostrando um QR Code dentro
   do próprio site.
4. Aponte a câmera do celular para o QR Code (celular na mesma Wi-Fi).
5. Pronto, a galeria abre no navegador do celular.

Enquanto a janela do `iniciar.bat` estiver aberta, o acesso pelo celular
funciona. Fechar a janela (ou apertar `Ctrl+C`) encerra tudo na hora.

Opcional: rode `criar_atalho.bat` uma vez para colocar um atalho com o
ícone do Folder Galery na Área de Trabalho, e assim não precisar abrir
esta pasta toda vez.

## Mais de uma pasta

No site que abre no computador, clique no botão **+** no topo (ou em
Configurações, "Adicionar pasta"). A janela de escolha abre no próprio
computador. Para parar de compartilhar uma pasta, clique no **X** ao lado dela
nas Configurações; nenhum arquivo é apagado, e pelo menos uma pasta continua na
lista.

No celular, atualize a página para ver as mudanças. Só o computador consegue
adicionar ou remover pastas.

O servidor lembra a lista e abre as mesmas pastas na próxima vez, sem perguntar.
Outra forma de escolher é arrastar uma ou várias pastas para cima do
`iniciar.bat` (ou do atalho): a lista passa a ser a das pastas arrastadas.

## No iPhone, o endereço precisa do `http://`

O QR Code já leva o link completo, começando com `http://`. Se for digitar ou
colar o endereço, use o link inteiro que aparece no computador. Só os números
(como `192.168.0.10`) o Safari pode não abrir.

Se o Safari disser que a navegação falhou porque só o HTTPS está ativado, abra o
link no Chrome (permita o acesso à rede local se ele pedir). Outra opção é ir em
Ajustes, Apps, Safari e desligar "Aviso de Conexão Não Segura", ligando de novo
depois.

## O Windows mostrou um aviso?

É esperado. O Windows pode dizer que os arquivos `.bat` (como `iniciar.bat` e
`desinstalar.bat`) são suspeitos ou de fornecedor desconhecido, porque foram
baixados da internet e não têm assinatura digital. Eles são limpos, sem código
malicioso, e o código está aberto no
[GitHub](https://github.com/OFaceOff/FolderGalery/tree/main/FolderGal-LocalServer).

Para continuar, clique em "Mais informações" e depois em "Executar assim mesmo",
ou no botão "Executar", conforme o aviso que aparecer. Isso vale para o pacote
baixado do site ou do GitHub do projeto.

## O que isso instala no computador?

Nenhum programa, serviço, item de inicialização ou pacote via `pip`. O
servidor usa só a biblioteca padrão do Python, que precisa estar instalado.

A lista de pastas compartilhadas é salva no arquivo `folders.json`, aqui
dentro, e é apagada pelo `desinstalar.bat`.

Duas coisas podem ficar fora desta pasta:

- o atalho na Área de Trabalho, se você rodar `criar_atalho.bat`;
- uma regra no Firewall do Windows, se você clicar em "Permitir" quando ele
  perguntar sobre o Python. Ela pode ser removida em "Permitir um aplicativo
  pelo Firewall do Windows".

## Como remover

Feche a janela do servidor e dê dois cliques em `desinstalar.bat`. Ele apaga o
atalho da Área de Trabalho e, no pacote baixado pelo site, a pasta
`FolderGalery-Celular` inteira. Só são apagados os arquivos que vieram no
pacote: se você colocou algo seu dentro da pasta, isso é mantido. Se baixou o
projeto direto do GitHub, ele apaga só esta pasta do servidor. O arquivo `.zip`
em Downloads e a regra do firewall, se existir, são removidos manualmente.

## Sobre segurança

O link de acesso tem um código novo a cada vez que o servidor é aberto. Quem
não tiver o link não consegue ver os arquivos. Qualquer aparelho na mesma
rede que obtiver o link consegue acessar e apagar arquivos das pastas
compartilhadas enquanto o servidor estiver ligado, e o tráfego dentro da rede não é
criptografado. Use apenas em uma rede de sua confiança e feche a janela do
servidor quando terminar.
