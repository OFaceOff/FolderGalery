const TEXT = {
    pt: {
        title: "Folder Galery no celular",
        back: "Voltar à galeria",
        heading: "Sua galeria no celular",
        lead: "Veja no celular as fotos e vídeos das pastas do seu computador, pela mesma rede Wi-Fi. Seus arquivos não vão para a internet.",
        download: "Baixar para o computador",
        downloading: "Preparando arquivo...",
        downloaded: "Pronto. Agora extraia o .zip e siga o passo a passo.",
        failed: "Não foi possível montar o pacote aqui.",
        fallback: "Baixar o projeto completo pelo GitHub",
        caption: "Arquivo .zip pequeno, para Windows. Gratuito e de código aberto.",
        phoneHint: "Você está no celular. Abra esta página no computador para baixar o pacote.",
        needTitle: "Antes de começar",
        need1: "Computador com Windows e Python 3 instalado (python.org). Na instalação, marque \"Add Python to PATH\".",
        need2: "Computador e celular conectados na mesma rede Wi-Fi.",
        need3: "Internet nos dois aparelhos para carregar o visual do site. Suas fotos e vídeos ficam só na sua rede.",
        stepsTitle: "Passo a passo",
        s1t: "Baixe e extraia",
        s1d: "Clique com o botão direito no .zip e escolha \"Extrair tudo\". Não execute de dentro do .zip.",
        s2t: "Abra o iniciar.bat",
        s2d: "Entre na pasta FolderGal-LocalServer e dê dois cliques em iniciar.bat. Se o Windows mostrar um aviso, siga a orientação acima.",
        s3t: "Escolha a pasta",
        s3d: "Selecione a pasta com as fotos e vídeos que você quer ver no celular. Para compartilhar mais pastas, use o botão + no site que abre no computador.",
        s4t: "Libere no firewall",
        s4d: "Se o Windows perguntar sobre o Python, permita o acesso em redes privadas. Sem isso o celular não conecta.",
        s5t: "Leia o QR Code",
        s5d: "O navegador abre no computador com um QR Code. Aponte a câmera do celular e pronto.",
        iosTitle: "No iPhone, o endereço precisa do http://",
        iosQr: "O QR Code já leva o link completo, começando com http://. Se for digitar ou colar o endereço, use o link inteiro. Só os números (como 192.168.0.10) o Safari pode não abrir.",
        iosBlock: "Se o Safari disser que a navegação falhou porque só o HTTPS está ativado, abra o link no Chrome (permita o acesso à rede local se ele pedir). Outra opção é ir em Ajustes, Apps, Safari e desligar \"Aviso de Conexão Não Segura\", ligando de novo depois.",
        keepTitle: "O que fica no computador",
        keep1: "Nada é instalado: o servidor usa só o que já vem com o Python. A lista de pastas escolhidas fica guardada dentro da pasta do servidor.",
        keep2: "Atalho na Área de Trabalho apenas se você rodar criar_atalho.bat.",
        keep3: "O Firewall do Windows pode guardar a permissão dada ao Python. Você pode remover nas configurações do firewall.",
        keep4: "Para remover, rode desinstalar.bat (o mesmo aviso do Windows pode aparecer). Ele apaga toda a pasta baixada; arquivos que você colocar nela são mantidos.",
        safeTitle: "Segurança",
        safe1: "O link muda toda vez que o servidor é aberto.",
        safe2: "Quem tiver o link e estiver na mesma rede consegue ver e apagar arquivos das pastas compartilhadas.",
        safe3: "A conexão dentro da rede não é criptografada. Use só no Wi-Fi de casa e nunca em redes públicas.",
        safe4: "Fechou a janela do servidor, o acesso acaba na hora.",
        code: "Ver o código antes de executar",
        warnTitle: "O Windows pode mostrar um aviso. Isso é esperado.",
        warnText: "Ao abrir os arquivos .bat, como iniciar.bat e desinstalar.bat, o Windows pode dizer que são suspeitos ou de fornecedor desconhecido. Isso acontece com arquivos .bat baixados da internet sem assinatura digital. Eles são limpos, não têm código malicioso e o código está aberto no GitHub.",
        warnHow: "Se aparecer \"O Windows protegeu o computador\", clique em \"Mais informações\" e depois em \"Executar assim mesmo\". Se for um aviso de segurança com o botão \"Executar\", clique nele.",
        warnOnly: "Vale para o pacote baixado deste site ou do GitHub do projeto.",
        warnLink: "Conferir os arquivos no GitHub"
    },
    en: {
        title: "Folder Galery on your phone",
        back: "Back to gallery",
        heading: "Your gallery on your phone",
        lead: "See the photos and videos from your computer folders on your phone, over the same Wi-Fi network. Your files never go to the internet.",
        download: "Download for your computer",
        downloading: "Preparing file...",
        downloaded: "Done. Now extract the .zip and follow the steps.",
        failed: "Could not build the package here.",
        fallback: "Download the whole project from GitHub",
        caption: "Small .zip file, for Windows. Free and open source.",
        phoneHint: "You are on a phone. Open this page on your computer to download the package.",
        needTitle: "Before you start",
        need1: "A Windows computer with Python 3 installed (python.org). During setup, check \"Add Python to PATH\".",
        need2: "Computer and phone connected to the same Wi-Fi network.",
        need3: "Internet on both devices so the site styling can load. Your photos and videos stay on your network.",
        stepsTitle: "Step by step",
        s1t: "Download and extract",
        s1d: "Right-click the .zip and choose \"Extract all\". Do not run it from inside the .zip.",
        s2t: "Open iniciar.bat",
        s2d: "Go into the FolderGal-LocalServer folder and double-click iniciar.bat. If Windows shows a warning, follow the guidance above.",
        s3t: "Pick the folder",
        s3d: "Select the folder with the photos and videos you want to see on your phone. To share more folders, use the + button on the site that opens on your computer.",
        s4t: "Allow it in the firewall",
        s4d: "If Windows asks about Python, allow access on private networks. Without it the phone cannot connect.",
        s5t: "Scan the QR Code",
        s5d: "Your browser opens on the computer with a QR Code. Point your phone camera at it and you are done.",
        iosTitle: "On iPhone, the address needs http://",
        iosQr: "The QR Code already carries the full link, starting with http://. If you type or paste the address, use the whole link. Safari may not open just the numbers (such as 192.168.0.10).",
        iosBlock: "If Safari says navigation failed because only HTTPS is allowed, open the link in Chrome (allow local network access if it asks). Another option is Settings, Apps, Safari, then turn off \"Not Secure Connection Warning\" and turn it back on afterwards.",
        keepTitle: "What stays on your computer",
        keep1: "Nothing is installed: the server only uses what ships with Python. The list of chosen folders is kept inside the server folder.",
        keep2: "A Desktop shortcut only if you run criar_atalho.bat.",
        keep3: "Windows Firewall may keep the permission given to Python. You can remove it in the firewall settings.",
        keep4: "To remove it, run desinstalar.bat (the same Windows warning may appear). It deletes the whole downloaded folder; files you added to it are kept.",
        safeTitle: "Security",
        safe1: "The link changes every time the server is started.",
        safe2: "Anyone with the link on the same network can view and delete files in the shared folders.",
        safe3: "The connection inside your network is not encrypted. Use it on your home Wi-Fi only, never on public networks.",
        safe4: "Close the server window and access ends right away.",
        code: "Read the code before running it",
        warnTitle: "Windows may show a warning. That is expected.",
        warnText: "When you open the .bat files, such as iniciar.bat and desinstalar.bat, Windows may say they are suspicious or from an unknown publisher. This happens with unsigned .bat files downloaded from the internet. They are clean, contain no malicious code and the source is open on GitHub.",
        warnHow: "If you see \"Windows protected your PC\", click \"More info\" and then \"Run anyway\". If it is a security warning with a \"Run\" button, click it.",
        warnOnly: "This applies to the package downloaded from this site or from the project GitHub.",
        warnLink: "Check the files on GitHub"
    }
};

const PACKAGE_ROOT = 'FolderGalery-Celular';

const PACKAGE_FILES = [
    'index.html',
    'celular.html',
    'manifest.json',
    'sw.js',
    'LICENSE',
    'assets/css/style.css',
    'assets/js/script.js',
    'assets/js/celular.js',
    'assets/js/vendor/qrcode.min.js',
    'assets/icons/icon-192.png',
    'assets/icons/icon-512.png',
    'FolderGal-LocalServer/iniciar.bat',
    'FolderGal-LocalServer/criar_atalho.bat',
    'FolderGal-LocalServer/desinstalar.bat',
    'FolderGal-LocalServer/icone.ico',
    'FolderGal-LocalServer/servidor.py',
    'FolderGal-LocalServer/remover.py',
    'FolderGal-LocalServer/LEIA-ME.md'
];

const START_HERE = {
    pt: ['Folder Galery no celular', '', '1. Extraia esta pasta do .zip.', '2. Abra a pasta FolderGal-LocalServer.', '3. Dê dois cliques em iniciar.bat.', '4. Escolha a pasta de fotos e vídeos.', '   Para compartilhar mais pastas, use o botão + no site que abre no computador.', '5. Se o Windows perguntar, permita o Python em redes privadas.', '6. Leia o QR Code com o celular, na mesma rede Wi-Fi.', '', 'NO IPHONE', 'O QR Code já leva o link completo. Se for digitar o endereço, comece com http:// e use o link inteiro.', 'Só os números o Safari pode não abrir. Se ele bloquear por causa do HTTPS, use o Chrome.', '', 'Para remover: feche a janela do servidor e rode desinstalar.bat. Ele apaga esta pasta; arquivos que você colocou aqui são mantidos.', '', 'AVISO DO WINDOWS', 'O Windows pode dizer que os arquivos .bat (como iniciar.bat e desinstalar.bat) são suspeitos.', 'Isso é esperado: foram baixados da internet e não têm assinatura digital.', 'Eles são limpos, sem código malicioso, e o código está no GitHub:', 'https://github.com/OFaceOff/FolderGalery/tree/main/FolderGal-LocalServer', 'Para continuar: "Mais informações" e "Executar assim mesmo", ou o botão "Executar".'],
    en: ['Folder Galery on your phone', '', '1. Extract this folder from the .zip.', '2. Open the FolderGal-LocalServer folder.', '3. Double-click iniciar.bat.', '4. Pick your photos and videos folder.', '   To share more folders, use the + button on the site that opens on your computer.', '5. If Windows asks, allow Python on private networks.', '6. Scan the QR Code with your phone, on the same Wi-Fi.', '', 'ON IPHONE', 'The QR Code already carries the full link. If you type the address, start with http:// and use the whole link.', 'Safari may not open just the numbers. If it blocks it because of HTTPS, use Chrome.', '', 'To remove: close the server window and run desinstalar.bat. It deletes this folder; files you added here are kept.', '', 'WINDOWS WARNING', 'Windows may say the .bat files (such as iniciar.bat and desinstalar.bat) are suspicious.', 'This is expected: they were downloaded from the internet and are not digitally signed.', 'They are clean, with no malicious code, and the source is on GitHub:', 'https://github.com/OFaceOff/FolderGalery/tree/main/FolderGal-LocalServer', 'To continue: "More info" then "Run anyway", or the "Run" button.']
};

function currentLang() {
    let saved = null;
    try { saved = localStorage.getItem('fg_lang'); } catch (e) { }
    if (saved === 'pt' || saved === 'en') return saved;
    return (navigator.language || 'en').toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

const CRC_TABLE = new Uint32Array(256).map((_, n) => {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    return c;
});

function crc32(data) {
    let c = 0xffffffff;
    for (let i = 0; i < data.length; i++) c = CRC_TABLE[(c ^ data[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
}

function buildZip(entries) {
    const encoder = new TextEncoder();
    const now = new Date();
    const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
    const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    const body = [];
    const central = [];
    let offset = 0;
    for (const { name, data } of entries) {
        const nameBytes = encoder.encode(name);
        const crc = crc32(data);
        const local = new DataView(new ArrayBuffer(30));
        local.setUint32(0, 0x04034b50, true);
        local.setUint16(4, 20, true);
        local.setUint16(6, 0x0800, true);
        local.setUint16(10, time, true);
        local.setUint16(12, date, true);
        local.setUint32(14, crc, true);
        local.setUint32(18, data.length, true);
        local.setUint32(22, data.length, true);
        local.setUint16(26, nameBytes.length, true);
        const record = new DataView(new ArrayBuffer(46));
        record.setUint32(0, 0x02014b50, true);
        record.setUint16(4, 20, true);
        record.setUint16(6, 20, true);
        record.setUint16(8, 0x0800, true);
        record.setUint16(12, time, true);
        record.setUint16(14, date, true);
        record.setUint32(16, crc, true);
        record.setUint32(20, data.length, true);
        record.setUint32(24, data.length, true);
        record.setUint16(28, nameBytes.length, true);
        record.setUint32(42, offset, true);
        body.push(local, nameBytes, data);
        central.push(record, nameBytes);
        offset += 30 + nameBytes.length + data.length;
    }
    const centralSize = central.reduce((total, part) => total + part.byteLength, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, entries.length, true);
    end.setUint16(10, entries.length, true);
    end.setUint32(12, centralSize, true);
    end.setUint32(16, offset, true);
    return new Blob([...body, ...central, end], { type: 'application/zip' });
}

function toCRLF(text) {
    return new TextEncoder().encode(text.replace(/\r?\n/g, '\r\n'));
}

async function readFile(path) {
    const res = await fetch(path, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`${res.status} ${path}`);
    if (path.endsWith('.bat')) return toCRLF(await res.text());
    return new Uint8Array(await res.arrayBuffer());
}

try { document.documentElement.classList.toggle('perf-mode', localStorage.getItem('fg_perf_mode') === 'true'); } catch (e) { }

const lang = currentLang();
const text = TEXT[lang];
document.documentElement.lang = lang;
document.title = text.title;
document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = text[el.dataset.i18n] || el.textContent; });

if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    document.getElementById('phone-hint').classList.remove('hidden');
}

document.getElementById('btn-download').addEventListener('click', async (event) => {
    const button = event.currentTarget;
    const label = document.getElementById('btn-download-text');
    const status = document.getElementById('download-status');
    const fallback = document.getElementById('download-fallback');
    button.disabled = true;
    label.textContent = text.downloading;
    status.textContent = '';
    fallback.classList.add('hidden');
    try {
        const entries = await Promise.all(PACKAGE_FILES.map(async path => ({ name: `${PACKAGE_ROOT}/${path}`, data: await readFile(path) })));
        entries.unshift({ name: `${PACKAGE_ROOT}/${lang === 'pt' ? 'COMECE AQUI' : 'START HERE'}.txt`, data: toCRLF(START_HERE[lang].join('\n')) });
        const manifest = [...entries.map(entry => entry.name.slice(PACKAGE_ROOT.length + 1)), 'FolderGal-LocalServer/pacote.txt'];
        entries.push({ name: `${PACKAGE_ROOT}/FolderGal-LocalServer/pacote.txt`, data: toCRLF(manifest.join('\n')) });
        const url = URL.createObjectURL(buildZip(entries));
        const link = document.createElement('a');
        link.href = url;
        link.download = `${PACKAGE_ROOT}.zip`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
        status.textContent = text.downloaded;
    } catch (e) {
        console.error(e);
        status.textContent = text.failed;
        fallback.classList.remove('hidden');
    } finally {
        button.disabled = false;
        label.textContent = text.download;
    }
});
