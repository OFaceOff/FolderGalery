const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
function popHeart(el) {
    if (prefersReducedMotion || Store.perfMode || !el || !el.animate) return;
    el.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }],
        { duration: 260, easing: EASE_OUT }
    );
}

const i18n = {
    en: {
        searchPlaceholder: "Search...", sortName: "Name (A-Z)", sortPhotos: "Most Photos", sortVideos: "Most Videos", sortTotal: "Most Files",
        sortMediaNewest: "Newest First", sortMediaOldest: "Oldest First", sortMediaNameAsc: "Name (A-Z)", sortMediaNameDesc: "Name (Z-A)",
        sortMediaSizeDesc: "Largest Size", sortMediaSizeAsc: "Smallest Size", sortMediaRandom: "Random",
        filterAll: "All", filterPhoto: "Photos", filterVideo: "Videos", filterFavorite: "Favorites", filterDuplicate: "Duplicates", btnDiscover: "Discover",
        dateFrom: "From", dateTo: "To", btnFilters: "Filters", filterSortLabel: "Sort by", filterTypeLabel: "Type", filterDateLabel: "Date range", btnClearFilters: "Clear filters",
        splashWelcome: "Welcome to Folder Galery", splashDesc: "Select a main folder on your computer. Each subfolder will be automatically displayed as a gallery with its media. If the folder only has loose photos and videos, the folder itself becomes the gallery.",
        splashBtn: "Select Folder", splashDisclaimer: "Uses the File System Access API. No files are sent to the internet. Everything is processed locally in your browser.",
        splashLoadPrev: "Load {count} saved folder(s)",
        loadingText: "Analyzing folders...", homeTitle: "Found Folders", homeCount: "{count} Folders | {size} GBs",
        emptySearch: "No folders found with this search.", galleryPhotos: "photos", galleryVideos: "videos",
        emptyMedia: "No media found.", discoverMode: "Discover Mode", discoverProfile: "View full folder gallery",
        errBrowser: "Browser incompatible with folder reading.", errNoFolders: "No valid folders found.", errFS: "Failed to read the file system.",
        errNoMedia: "No media found in folders.", errLoad: "Error loading media.", msgAnalyzing: "Analyzing: {name}",
        msgAnalyzingProgress: "Analyzing ({current}/{total}): {name}",
        cardMedia: "{total} media", cardPhotos: "{photos} photos", cardVideos: "{videos} videos",
        tooltipSync: "Sync/Reload folder", tooltipSettings: "Settings", tooltipAddFolder: "Add a new root folder",
        settingsTitle: "Settings", settingsLang: "Language", langAuto: "Automatic (Browser)",
        settingsLayout: "Home Layout", layoutMixed: "Mix all folders", layoutGrouped: "Separate by root folder",
        settingsAnim: "Animated Thumbnails", settingsAnimHint: "Warning: Turning this on may cause lag on older PCs when scrolling with many videos.",
        settingsPerfMode: "Reduce lag", settingsPerfModeHint: "Makes the interface more instant: removes animations and transitions, and disables video hover previews. Turn it on if you notice stuttering.",
        loadingManyFoldersWarning: "Due to the high number of folders being loaded, you may experience stuttering. If that happens, go to Settings and turn on \"Reduce lag\" to help.",
        settingsConnected: "Connected Folders",
        settingsDisconnect: "Clear All Data", settingsDisconnectHint: "Resets the app completely: connected folders, favorites and settings are forgotten, and the browser cache is cleared. No files are deleted from your PC. Useful if the app is misbehaving after an update.",
        msgSyncSuccess: "Folders synchronized successfully!", errPerm: "Permission denied for some folders.", msgFolderAdded: "Folder added successfully!",
        msgFolderDuplicate: "Folder already added!", errSomeFoldersFailed: "{count} folder(s) could not be read (permission denied or removed).",
        errUnsupportedPreview: "Preview not supported for this format (e.g. HEIC).", btnDownloadOriginal: "Download original file",
        errUnsupportedVideo: "This device cannot play this video format.", settingsAnimTouch: "On phones thumbnails stay still, so they load faster and do not freeze.",
        favAdd: "Add to favorites", favRemove: "Remove from favorites",
        btnCancel: "Cancel", btnConfirmDelete: "Delete", btnDelete: "Delete file",
        confirmDeleteMsg: "Do you really want to delete this file? It will be deleted from your computer.",
        confirmClearAllMsg: "This will erase connected folders, favorites, settings and the browser cache. No files on your PC will be touched. Continue?",
        errDeletePermission: "Permission denied to delete this file.", errDeleteFailed: "Could not delete the file.",
        msgFileDeleted: "File deleted.",
        errRemoteConnect: "Could not connect to the local server.",
        pairingTitle: "Access from your phone", pairingHint: "Point your phone's camera at the code below. Your phone needs to be on the same Wi-Fi network as this computer.",
        pairingCopy: "Copy", pairingCopied: "Link copied!", pairingClose: "Got it",
        remoteConnectedLabel: "Connected to local server", remoteShowQr: "Show QR Code",
        remoteAddFolder: "Add folder", remoteRemoveFolder: "Stop sharing this folder", remoteUnavailable: "unavailable",
        msgPickOnComputer: "Choose the folder in the window that opened on this computer.", errAddFolder: "Could not add the folder.",
        errFolderDialog: "Could not open the folder window. Drag the folders onto iniciar.bat instead.",
        splashRemoteEmpty: "No photos or videos found in the shared folders.",
        pairingMoreFolders: "To share more folders, use the + button at the top of this screen.",
        settingsMobileAccess: "Access from Phone (optional)",
        settingsMobileAccessHint: "View your computer folders on your phone, over the same Wi-Fi network. No files leave your network.",
        settingsMobileAccessDownload: "How it works",
        promoTitle: "Your gallery on your phone", promoText: "View your computer folders on your phone over the same Wi-Fi, without sending anything to the internet.",
        promoMore: "How it works", promoLater: "Not now", promoClose: "Close",
        splashNoPicker: "This browser cannot open folders from the device. On a computer, use Chrome or Edge. To see your photos on a phone, use access over your Wi-Fi network.",
        splashMissingToken: "This access has expired or the address is missing its code. Scan the QR Code shown on the computer again.",
        splashNoPickerLink: "How to access from a phone",
        pairingTyping: "If you type the address, start with http:// and use the whole link. iPhone may not open just the numbers."
    },
    pt: {
        searchPlaceholder: "Pesquisar...", sortName: "Nome (A-Z)", sortPhotos: "Mais Fotos", sortVideos: "Mais Vídeos", sortTotal: "Mais Arquivos",
        sortMediaNewest: "Mais Recentes", sortMediaOldest: "Mais Antigas", sortMediaNameAsc: "Nome (A-Z)", sortMediaNameDesc: "Nome (Z-A)",
        sortMediaSizeDesc: "Maior Tamanho", sortMediaSizeAsc: "Menor Tamanho", sortMediaRandom: "Aleatório",
        filterAll: "Tudo", filterPhoto: "Fotos", filterVideo: "Vídeos", filterFavorite: "Favoritos", filterDuplicate: "Duplicatas", btnDiscover: "Descobrir",
        dateFrom: "De", dateTo: "Até", btnFilters: "Filtros", filterSortLabel: "Ordenar por", filterTypeLabel: "Tipo", filterDateLabel: "Período", btnClearFilters: "Limpar filtros",
        splashWelcome: "Bem-vindo ao Folder Galery", splashDesc: "Selecione uma pasta principal do seu computador. Cada subpasta será exibida automaticamente como uma galeria com suas mídias. Se a pasta só tiver fotos e vídeos soltos, ela mesma vira a galeria.",
        splashBtn: "Selecionar Pasta", splashDisclaimer: "Utiliza a File System Access API. Nenhum arquivo é enviado para a internet. Tudo é processado localmente no seu navegador.",
        splashLoadPrev: "Carregar {count} pasta(s) salva(s)",
        loadingText: "Analisando pastas...", homeTitle: "Pastas Encontradas", homeCount: "{count} Pastas | {size} GBs",
        emptySearch: "Nenhuma pasta encontrada com esta pesquisa.", galleryPhotos: "fotos", galleryVideos: "vídeos",
        emptyMedia: "Nenhuma mídia encontrada.", discoverMode: "Modo Descobrir", discoverProfile: "Ver galeria completa da pasta",
        errBrowser: "Navegador incompatível com leitura de pastas.", errNoFolders: "Nenhuma pasta válida encontrada.", errFS: "Falha ao ler o sistema de arquivos.",
        errNoMedia: "Nenhuma mídia encontrada nas pastas.", errLoad: "Erro ao carregar mídia.", msgAnalyzing: "Analisando: {name}",
        msgAnalyzingProgress: "Analisando ({current}/{total}): {name}",
        cardMedia: "{total} mídias", cardPhotos: "{photos} fotos", cardVideos: "{videos} vídeos",
        tooltipSync: "Sincronizar/Recarregar pastas", tooltipSettings: "Configurações", tooltipAddFolder: "Adicionar uma nova pasta raiz",
        settingsTitle: "Configurações", settingsLang: "Idioma", langAuto: "Automático (Navegador)",
        settingsLayout: "Organização da Tela Inicial", layoutMixed: "Misturar Todas as Pastas", layoutGrouped: "Separar por Pasta Raiz",
        settingsAnim: "Miniaturas Animadas", settingsAnimHint: "Aviso: Ligar isso pode causar lentidão em PCs antigos ao rolar a página com muitos vídeos.",
        settingsPerfMode: "Reduzir travamentos", settingsPerfModeHint: "Deixa a interface mais instantânea: remove animações e transições, e desativa a prévia dos vídeos ao passar o mouse. Ative se sentir travamentos.",
        loadingManyFoldersWarning: "Por causa do alto número de pastas sendo carregadas, podem ocorrer travamentos. Se isso acontecer, vá em Configurações e ative a opção \"Reduzir travamentos\" para ajudar.",
        settingsConnected: "Pastas Conectadas",
        settingsDisconnect: "Limpar Todos os Dados", settingsDisconnectHint: "Reseta o app por completo: pastas conectadas, favoritos e configurações são esquecidos, e o cache do navegador é limpo. Nenhum arquivo é apagado do seu PC. Útil se o app estiver se comportando mal depois de uma atualização.",
        msgSyncSuccess: "Pastas sincronizadas com sucesso!", errPerm: "Permissão negada para algumas pastas.", msgFolderAdded: "Pasta adicionada com sucesso!",
        msgFolderDuplicate: "Pasta já adicionada!", errSomeFoldersFailed: "{count} pasta(s) não puderam ser lidas (permissão negada ou removida).",
        errUnsupportedPreview: "Pré-visualização não suportada para este formato (ex: HEIC).", btnDownloadOriginal: "Baixar arquivo original",
        errUnsupportedVideo: "Este aparelho não reproduz este formato de vídeo.", settingsAnimTouch: "No celular as miniaturas ficam paradas, para carregar mais rápido e não travar.",
        favAdd: "Adicionar aos favoritos", favRemove: "Remover dos favoritos",
        btnCancel: "Cancelar", btnConfirmDelete: "Deletar", btnDelete: "Deletar arquivo",
        confirmDeleteMsg: "Você quer realmente deletar esse arquivo? Ele será deletado do seu computador.",
        confirmClearAllMsg: "Isso vai apagar pastas conectadas, favoritos, configurações e o cache do navegador. Nenhum arquivo do seu PC será tocado. Continuar?",
        errDeletePermission: "Permissão negada para deletar esse arquivo.", errDeleteFailed: "Não foi possível deletar o arquivo.",
        msgFileDeleted: "Arquivo deletado.",
        errRemoteConnect: "Não foi possível conectar ao servidor local.",
        pairingTitle: "Acessar pelo celular", pairingHint: "Aponte a câmera do celular para o código abaixo. O celular precisa estar na mesma rede Wi-Fi deste computador.",
        pairingCopy: "Copiar", pairingCopied: "Link copiado!", pairingClose: "Entendi",
        remoteConnectedLabel: "Conectado ao servidor local", remoteShowQr: "Ver QR Code",
        remoteAddFolder: "Adicionar pasta", remoteRemoveFolder: "Parar de compartilhar esta pasta", remoteUnavailable: "indisponível",
        msgPickOnComputer: "Escolha a pasta na janela que abriu neste computador.", errAddFolder: "Não foi possível adicionar a pasta.",
        errFolderDialog: "Não foi possível abrir a janela de pastas. Arraste as pastas para cima do iniciar.bat.",
        splashRemoteEmpty: "Nenhuma foto ou vídeo encontrado nas pastas compartilhadas.",
        pairingMoreFolders: "Para compartilhar mais pastas, use o botão + no topo desta tela.",
        settingsMobileAccess: "Acessar do Celular (opcional)",
        settingsMobileAccessHint: "Veja as pastas do seu computador no celular, pela mesma rede Wi-Fi. Nenhum arquivo sai da sua rede.",
        settingsMobileAccessDownload: "Como funciona",
        promoTitle: "Sua galeria no celular", promoText: "Veja as pastas do seu computador no celular, pela mesma rede Wi-Fi, sem enviar nada para a internet.",
        promoMore: "Como funciona", promoLater: "Agora não", promoClose: "Fechar",
        splashNoPicker: "Este navegador não consegue abrir pastas do aparelho. No computador, use o Chrome ou o Edge. Para ver as fotos no celular, use o acesso pela rede Wi-Fi.",
        splashMissingToken: "Este acesso expirou ou o endereço está sem o código. Escaneie de novo o QR Code que aparece no computador.",
        splashNoPickerLink: "Como acessar pelo celular",
        pairingTyping: "Se for digitar o endereço, comece com http:// e use o link inteiro. O iPhone pode não abrir só os números."
    }
};

const Lang = {
    current: 'en',
    init() {
        const savedLang = localStorage.getItem('fg_lang');
        if (savedLang && ['pt', 'en'].includes(savedLang)) {
            this.current = savedLang;
        } else {
            const userLang = navigator.language || navigator.userLanguage;
            this.current = userLang.toLowerCase().startsWith('pt') ? 'pt' : 'en';
        }
        document.documentElement.lang = this.current;
        const langSelect = document.getElementById('lang-select');
        if (langSelect) langSelect.value = localStorage.getItem('fg_lang') || 'auto';
        this.applyToDOM();
    },
    t(key, params = {}) {
        let str = i18n[this.current][key] || key;
        for (const [k, v] of Object.entries(params)) str = str.replace(`{${k}}`, v);
        return str;
    },
    applyToDOM() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            if (el.tagName === 'INPUT' && el.type === 'text') el.placeholder = this.t(key);
            else el.textContent = this.t(key);
        });
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            el.title = this.t(el.dataset.i18nTitle);
        });
    }
};

function showNotif(msg) {
    const area = document.getElementById('notification-area');
    const notif = document.createElement('div');
    notif.className = 'bg-panel text-white px-4 py-3 rounded-xl shadow-2xl border border-white/10 flex items-center gap-3 transform translate-x-full transition-transform duration-300 pointer-events-auto text-sm font-medium';
    notif.innerHTML = `<svg class="w-5 h-5 flex-shrink-0 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> <span class="min-w-0 [overflow-wrap:anywhere]">${msg}</span>`;
    area.appendChild(notif);
    requestAnimationFrame(() => notif.classList.remove('translate-x-full'));
    setTimeout(() => { notif.classList.add('translate-x-full'); setTimeout(() => notif.remove(), 300); }, 3000);
}

function favoriteIconSVG(isFav) {
    return isFav
        ? `<svg class="w-4 h-4 text-pink-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21s-6.716-4.35-9.428-7.062a6 6 0 118.485-8.485L12 6.343l.943-.89a6 6 0 118.485 8.485C18.716 16.65 12 21 12 21z"/></svg>`
        : `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>`;
}

function syncGridFavoriteIcon(itemId, isFav) {
    const btn = document.querySelector(`[data-fav-btn="${itemId}"]`);
    if (!btn) return;
    btn.innerHTML = favoriteIconSVG(isFav);
    btn.title = isFav ? Lang.t('favRemove') : Lang.t('favAdd');
}

function releaseVideo(video) {
    video.onerror = null;
    video.pause();
    video.removeAttribute('src');
    video.load();
}

function releaseVideos(box) {
    box.querySelectorAll('video').forEach(releaseVideo);
}

function renderUnsupportedPreview(container, filename, url, messageKey = 'errUnsupportedPreview') {
    container.innerHTML = `
        <div class="flex flex-col items-center justify-center gap-2 text-gray-400 p-6 text-center h-full w-full">
            <svg class="w-10 h-10 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"
                    d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293H19a2 2 0 012 2v11a2 2 0 01-2 2z">
                </path>
            </svg>
            <span class="text-xs max-w-full line-clamp-2 [overflow-wrap:anywhere]">${filename}</span>
            <span class="text-[11px] text-gray-500">${Lang.t(messageKey)}</span>
            <a href="${url}" download="${filename}" class="text-xs text-accent hover:underline">${Lang.t('btnDownloadOriginal')}</a>
        </div>`;
}

const DB = {
    dbName: 'FolderGaleryDB',
    storeName: 'handles',
    favStoreName: 'favorites',
    dimStoreName: 'dimensions',
    _dbPromise: null,
    async getDB() {
        if (this._dbPromise) return this._dbPromise;
        this._dbPromise = new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, 4);
            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(this.storeName)) {
                    db.createObjectStore(this.storeName);
                }
                if (!db.objectStoreNames.contains(this.favStoreName)) {
                    db.createObjectStore(this.favStoreName);
                }
                if (!db.objectStoreNames.contains(this.dimStoreName)) {
                    db.createObjectStore(this.dimStoreName);
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => { console.error('Erro ao abrir IndexedDB', request.error); this._dbPromise = null; reject(request.error); };
        });
        return this._dbPromise;
    },
    async getAllDimensions() {
        const map = new Map();
        try {
            const db = await this.getDB();
            return await new Promise((resolve) => {
                const tx = db.transaction(this.dimStoreName, 'readonly');
                const req = tx.objectStore(this.dimStoreName).openCursor();
                req.onsuccess = (e) => {
                    const cursor = e.target.result;
                    if (cursor) { map.set(cursor.key, cursor.value); cursor.continue(); }
                    else resolve(map);
                };
                req.onerror = () => resolve(map);
            });
        } catch (e) { console.error('Erro ao carregar cache de dimensões', e); return map; }
    },
    saveDimension(key, ratio) {
        this.getDB().then(db => {
            try {
                const tx = db.transaction(this.dimStoreName, 'readwrite');
                tx.objectStore(this.dimStoreName).put(ratio, key);
            } catch (e) { }
        }).catch(() => {});
    },
    async saveHandles(handles) {
        const db = await this.getDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.storeName, 'readwrite');
            tx.objectStore(this.storeName).put(handles, 'rootDirectories');
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    },
    async getHandles() {
        const db = await this.getDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.storeName, 'readwrite');
            const store = tx.objectStore(this.storeName);
            const reqArray = store.get('rootDirectories');
            reqArray.onsuccess = () => {
                if (reqArray.result) resolve(reqArray.result);
                else {
                    const reqSingle = store.get('rootDirectory');
                    reqSingle.onsuccess = () => {
                        if (reqSingle.result) {
                            const arr = [reqSingle.result];
                            store.put(arr, 'rootDirectories');
                            store.delete('rootDirectory');
                            resolve(arr);
                        } else resolve([]);
                    };
                }
            };
            reqArray.onerror = () => reject(tx.error);
        });
    },
    async clearAll() {
        try {
            const db = await this.getDB();
            db.close();
        } catch (e) { }
        this._dbPromise = null;
        return new Promise((resolve) => {
            const req = indexedDB.deleteDatabase(this.dbName);
            req.onsuccess = () => resolve();
            req.onerror = () => resolve();
            req.onblocked = () => resolve();
        });
    },
    async clearHandles() {
        const db = await this.getDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.storeName, 'readwrite');
            tx.objectStore(this.storeName).clear();
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    },
    async getFavorites() {
        const db = await this.getDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.favStoreName, 'readonly');
            const req = tx.objectStore(this.favStoreName).get('keys');
            req.onsuccess = () => resolve(req.result || []);
            req.onerror = () => { console.error('Erro ao carregar favoritos', req.error); reject(req.error); };
        });
    },
    async saveFavorites(favArray) {
        const db = await this.getDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(this.favStoreName, 'readwrite');
            tx.objectStore(this.favStoreName).put(favArray, 'keys');
            tx.oncomplete = () => resolve();
            tx.onerror = () => { console.error('Erro ao salvar favoritos', tx.error); reject(tx.error); };
        });
    }
};

const Config = {
    photoExts: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'avif', 'heic', 'heif'],
    videoExts: ['mp4', 'webm', 'mov', 'mkv', 'avi', 'm4v'],
    isFileSupported(filename) {
        const ext = filename.split('.').pop().toLowerCase();
        if (this.photoExts.includes(ext)) return 'photo';
        if (this.videoExts.includes(ext)) return 'video';
        return null;
    }
};

function uid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    return Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
}

const RemoteFS = {
    token: null,
    apiUrl(kind, relPath) {
        return `/api/${kind}?path=${encodeURIComponent(relPath)}&token=${encodeURIComponent(this.token)}`;
    },
    async request(kind, method = 'GET', extra = '') {
        const res = await fetch(`/api/${kind}?token=${encodeURIComponent(this.token)}${extra}`, { method, cache: 'no-store' });
        if (!res.ok) throw new Error(`remote-${kind}-failed`);
        return res.json();
    }
};

class RemoteFileHandle {
    constructor(name, relPath, size, date) {
        this.kind = 'file';
        this.name = name;
        this._path = relPath;
        this._size = size;
        this._date = date;
    }
    async getMeta() { return { size: this._size, lastModified: this._date }; }
    directUrl() { return RemoteFS.apiUrl('file', this._path); }
    async getFile() {
        const res = await fetch(RemoteFS.apiUrl('file', this._path));
        if (!res.ok) throw new Error('remote-file-fetch-failed');
        const blob = await res.blob();
        return new File([blob], this.name, { type: blob.type, lastModified: this._date });
    }
    async queryPermission() { return 'granted'; }
    async requestPermission() { return 'granted'; }
    async isSameEntry(other) { return !!other && other.kind === 'file' && other._path === this._path; }
    async remove() {
        const res = await fetch(RemoteFS.apiUrl('file', this._path), { method: 'DELETE' });
        if (!res.ok) throw new Error('remote-file-delete-failed');
    }
}

class RemoteDirectoryHandle {
    constructor(name, relPath) {
        this.kind = 'directory';
        this.name = name;
        this._path = relPath;
    }
    async *values() {
        const res = await fetch(RemoteFS.apiUrl('list', this._path));
        if (!res.ok) throw new Error('remote-list-failed');
        const data = await res.json();
        for (const entry of (data.entries || [])) {
            const childPath = this._path ? `${this._path}/${entry.name}` : entry.name;
            if (entry.kind === 'directory') yield new RemoteDirectoryHandle(entry.name, childPath);
            else yield new RemoteFileHandle(entry.name, childPath, entry.size, entry.date);
        }
    }
    async queryPermission() { return 'granted'; }
    async requestPermission() { return 'granted'; }
    async isSameEntry(other) { return !!other && other.kind === 'directory' && other._path === this._path; }
}

const Store = {
    rootHandles: [], profiles: [], currentProfile: null, mediaFilter: 'all', sortMode: 'name', mediaSortMode: 'date-desc', searchTerm: '',
    objectURLs: new Map(), maxCachedURLs: 400, globalMedia: [], animatedThumbs: true, perfMode: false, displayMode: 'grouped',
    isTouch: window.matchMedia('(hover: none) and (pointer: coarse)').matches,
    favorites: new Set(),
    isRemote: false, remoteToken: null, remoteRoots: [], canManage: false, remoteShareUrl: null,

    thumbURLs: new Map(), maxCachedThumbs: 400,

    dimCache: new Map(),
    async loadDimCache() {
        this.dimCache = await DB.getAllDimensions();
    },
    dimKey(profile, item) {
        return `${profile.rootName}/${profile.name}/${item.path}|${item.size}|${item.date}`;
    },
    cacheDimension(key, ratio) {
        this.dimCache.set(key, ratio);
        DB.saveDimension(key, ratio);
    },

    thumbSafeExts: new Set(['jpg', 'jpeg', 'png', 'bmp', 'avif']),
    _lruGet(map, key) {
        if (!map.has(key)) return null;
        const url = map.get(key);

        map.delete(key);
        map.set(key, url);
        return url;
    },
    _lruSet(map, maxSize, key, url) {
        map.set(key, url);
        if (map.size > maxSize) {
            const oldestKey = map.keys().next().value;
            URL.revokeObjectURL(map.get(oldestKey));
            map.delete(oldestKey);
        }
    },
    async getObjectURL(fileHandle) {
        const cached = this._lruGet(this.objectURLs, fileHandle);
        if (cached) return cached;
        if (fileHandle.directUrl) return fileHandle.directUrl();
        const file = await fileHandle.getFile();
        const url = URL.createObjectURL(file);
        this._lruSet(this.objectURLs, this.maxCachedURLs, fileHandle, url);
        return url;
    },

    async getThumbURL(fileHandle) {
        const cached = this._lruGet(this.thumbURLs, fileHandle);
        if (cached) return cached;
        if (fileHandle.directUrl && fileHandle._size <= 300 * 1024) return fileHandle.directUrl();
        const ext = (fileHandle.name.split('.').pop() || '').toLowerCase();
        if (this.thumbSafeExts.has(ext) && 'createImageBitmap' in window) {
            try {
                const file = await fileHandle.getFile();

                if (file.size > 300 * 1024) {
                    const bitmap = await createImageBitmap(file);
                    const maxDim = 480;
                    const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
                    const w = Math.max(1, Math.round(bitmap.width * scale));
                    const h = Math.max(1, Math.round(bitmap.height * scale));
                    const canvas = document.createElement('canvas');
                    canvas.width = w; canvas.height = h;
                    canvas.getContext('2d').drawImage(bitmap, 0, 0, w, h);
                    if (bitmap.close) bitmap.close();
                    const thumbBlob = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', 0.82));
                    if (thumbBlob) {
                        const url = URL.createObjectURL(thumbBlob);
                        this._lruSet(this.thumbURLs, this.maxCachedThumbs, fileHandle, url);
                        return url;
                    }
                }
            } catch (e) {

            }
        }
        return this.getObjectURL(fileHandle);
    },
    clearObjectURLs() {
        this.objectURLs.forEach(url => URL.revokeObjectURL(url));
        this.objectURLs.clear();
        this.thumbURLs.forEach(url => URL.revokeObjectURL(url));
        this.thumbURLs.clear();
    },
    buildGlobalMedia() {
        let allMedia = [];
        this.profiles.forEach(profile => { profile.files.forEach(file => allMedia.push({ profile: profile, file: file })); });
        for (let i = allMedia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [allMedia[i], allMedia[j]] = [allMedia[j], allMedia[i]];
        }
        this.globalMedia = allMedia;
    },

    favKey(profile, item) {
        return `${profile.rootName}::${profile.name}::${item.path}`;
    },
    async migrateRemoteFavorites() {
        const oldRoots = ['Servidor Local', 'Local Server'];
        if (![...this.favorites].some(key => oldRoots.some(root => key.startsWith(`${root}::`)))) return;
        let changed = false;
        for (const profile of this.profiles) {
            for (const item of profile.files) {
                for (const root of oldRoots) {
                    const oldKey = `${root}::${profile.name}::${item.path}`;
                    if (!this.favorites.has(oldKey)) continue;
                    this.favorites.delete(oldKey);
                    this.favorites.add(this.favKey(profile, item));
                    changed = true;
                }
            }
        }
        if (!changed) return;
        try { await DB.saveFavorites([...this.favorites]); } catch (e) { console.error('Erro ao salvar favorito', e); }
    },
    isFavorite(profile, item) {
        return this.favorites.has(this.favKey(profile, item));
    },
    async toggleFavorite(profile, item) {
        const key = this.favKey(profile, item);
        if (this.favorites.has(key)) this.favorites.delete(key);
        else this.favorites.add(key);
        try { await DB.saveFavorites([...this.favorites]); } catch (e) { console.error('Erro ao salvar favorito', e); }
    }
};

const FS = {
    async selectDirectory() {
        try {
            if (!window.showDirectoryPicker) { showNotif(Lang.t('errBrowser')); return null; }
            return await window.showDirectoryPicker();
        } catch (err) { return null; }
    },
    async verifyPermission(fileHandle) {
        const options = { mode: 'read' };
        if ((await fileHandle.queryPermission(options)) === 'granted') return true;
        if ((await fileHandle.requestPermission(options)) === 'granted') return true;
        return false;
    },

    async requestReadWrite(fileHandle) {
        const options = { mode: 'readwrite' };
        if ((await fileHandle.queryPermission(options)) === 'granted') return true;
        if ((await fileHandle.requestPermission(options)) === 'granted') return true;
        return false;
    },
    async analyzeProfiles(rootHandle, progressCallback, onCount) {
        const profiles = [];
        const dirEntries = [];
        for await (const entry of rootHandle.values()) {
            if (entry.kind === 'directory') dirEntries.push(entry);
        }
        if (onCount) onCount(dirEntries.length);
        let i = 0;
        for (const entry of dirEntries) {
            i++;
            progressCallback(Lang.t('msgAnalyzingProgress', { current: i, total: dirEntries.length, name: entry.name }));
            const profile = await this.readProfileFolder(entry, rootHandle.name);
            if (profile.files.length > 0) profiles.push(profile);
        }
        if (profiles.length === 0) {
            const own = await this.readProfileFolder(rootHandle, rootHandle.name, false);
            if (own.files.length > 0) profiles.push(own);
        }
        return profiles;
    },
    async readProfileFolder(dirHandle, rootName, includeSubfolders = true) {
        const profile = { id: uid(), name: dirHandle.name, rootName: rootName, files: [], photos: 0, videos: 0, sizeBytes: 0, avatarHandle: null, bannerHandle: null };
        const mediaHandles = [];
        const promises = [];

        async function scanFolder(handle, relPath = '') {
            const subPromises = [];
            for await (const entry of handle.values()) {
                if (entry.kind === 'file') {
                    const type = Config.isFileSupported(entry.name);
                    if (type) {
                        const itemPath = relPath ? `${relPath}/${entry.name}` : entry.name;
                        promises.push(
                            (entry.getMeta ? entry.getMeta() : entry.getFile()).then(file => {

                                mediaHandles.push({ id: uid(), handle: entry, type: type, name: entry.name, path: itemPath, date: file.lastModified, size: file.size });
                                profile.sizeBytes += file.size;
                                if (type === 'photo') profile.photos++;
                                if (type === 'video') profile.videos++;
                            }).catch((e) => { console.error('Erro ao ler arquivo', entry.name, e); })
                        );
                    }
                } else if (includeSubfolders && entry.kind === 'directory') {
                    const subPath = relPath ? `${relPath}/${entry.name}` : entry.name;
                    subPromises.push(scanFolder(entry, subPath).catch((e) => { console.error('Erro ao ler subpasta', entry.name, e); }));
                }
            }
            await Promise.all(subPromises);
        }
        await scanFolder(dirHandle);
        await Promise.all(promises);
        mediaHandles.sort((a, b) => b.date - a.date);
        profile.files = mediaHandles;

        const sizeTypeGroups = new Map();
        mediaHandles.forEach(m => {
            const key = `${m.size}_${m.type}`;
            if (!sizeTypeGroups.has(key)) sizeTypeGroups.set(key, []);
            sizeTypeGroups.get(key).push(m.id);
        });
        profile.duplicateIds = new Set();
        for (const ids of sizeTypeGroups.values()) {
            if (ids.length > 1) ids.forEach(id => profile.duplicateIds.add(id));
        }
        const photoHandles = mediaHandles.filter(m => m.type === 'photo').map(m => m.handle);
        if (photoHandles.length > 0) {
            const r1 = Math.floor(Math.random() * photoHandles.length);
            profile.avatarHandle = photoHandles[r1];
            let r2 = r1;
            if (photoHandles.length > 1) { while (r2 === r1) r2 = Math.floor(Math.random() * photoHandles.length); }
            profile.bannerHandle = photoHandles[r2];
        }
        return profile;
    }
};

const VideoPoster = {
    queue: [], active: 0, limit: 2,
    async show(img, handle, name) {
        const url = await this.get(handle, img);
        if (url === undefined || !img.isConnected) return;
        const box = img.parentElement;
        const fallback = () => {
            const tile = document.createElement('div');
            tile.className = 'video-fallback w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center p-4';
            const label = document.createElement('span');
            label.className = 'text-xs text-gray-400 text-center line-clamp-3 [overflow-wrap:anywhere]';
            label.textContent = name;
            tile.appendChild(label);
            box.classList.remove('skeleton');
            img.replaceWith(tile);
        };
        if (!url) { fallback(); return; }
        img.onerror = fallback;
        img.addEventListener('load', () => {
            img.classList.remove('lazy-hidden');
            img.classList.add('lazy-loaded');
            box.classList.remove('skeleton');
        }, { once: true });
        img.src = url;
    },
    get(handle, owner) {
        const cached = Store._lruGet(Store.thumbURLs, handle);
        if (cached) return Promise.resolve(cached);
        return new Promise(resolve => {
            this.queue.push({ handle, owner, resolve });
            this.pump();
        });
    },
    takeNearest() {
        const distance = job => Math.abs(job.owner.getBoundingClientRect().top - window.innerHeight / 3);
        let best = 0;
        for (let i = 1; i < this.queue.length; i++) {
            if (distance(this.queue[i]) < distance(this.queue[best])) best = i;
        }
        return this.queue.splice(best, 1)[0];
    },
    pump() {
        if (Viewer.isOpen || DiscoverMode.isOpen) return;
        while (this.active < this.limit && this.queue.length) {
            const job = this.takeNearest();
            if (!job.owner.isConnected || !job.owner.offsetParent) { job.resolve(undefined); continue; }
            this.active++;
            this.capture(job.handle).catch(() => null).then(url => {
                this.active--;
                job.resolve(url);
                this.pump();
            });
        }
    },
    async capture(handle) {
        const source = await Store.getObjectURL(handle);
        return new Promise(resolve => {
            const video = document.createElement('video');
            let done = false;
            const finish = (url) => {
                if (done) return;
                done = true;
                clearTimeout(timer);
                releaseVideo(video);
                video.remove();
                resolve(url);
            };
            const timer = setTimeout(() => finish(null), 8000);
            const draw = () => {
                if (done || !video.videoWidth) { finish(null); return; }
                const scale = Math.min(1, 480 / Math.max(video.videoWidth, video.videoHeight));
                const canvas = document.createElement('canvas');
                canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
                canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
                try {
                    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
                    canvas.toBlob(blob => {
                        if (!blob || done) { finish(null); return; }
                        const url = URL.createObjectURL(blob);
                        Store._lruSet(Store.thumbURLs, Store.maxCachedThumbs, handle, url);
                        finish(url);
                    }, 'image/jpeg', 0.8);
                } catch (e) { finish(null); }
            };
            video.muted = true;
            video.playsInline = true;
            video.preload = 'auto';
            video.setAttribute('muted', '');
            video.setAttribute('playsinline', '');
            video.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:0.01;pointer-events:none;z-index:-1';
            video.addEventListener('error', () => finish(null), { once: true });
            video.addEventListener('loadedmetadata', () => { video.currentTime = Math.min(0.1, (video.duration || 0.2) / 2); }, { once: true });
            video.addEventListener('seeked', () => setTimeout(draw, 50), { once: true });
            document.body.appendChild(video);
            video.src = source;
            const playing = video.play();
            if (playing) playing.then(() => video.pause()).catch(() => {});
        });
    }
};

const LazyLoader = {
    observer: null,
    init() {
        this.observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(async entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    obs.unobserve(el);
                    if (el.dataset.handleId) {
                        let handle, mediaItem, profileRef;
                        if (el.dataset.context === 'profile') {
                            profileRef = Store.profiles.find(p => p.id === el.dataset.profileId);
                            if (profileRef) handle = el.dataset.type === 'avatar' ? profileRef.avatarHandle : profileRef.bannerHandle;
                        } else {
                            mediaItem = Store.currentProfile.files.find(f => f.id === el.dataset.handleId);
                            if (mediaItem) handle = mediaItem.handle;
                        }
                        if (handle) {
                            if (el.dataset.poster) { VideoPoster.show(el, handle, mediaItem.name); return; }
                            try {

                                const url = el.tagName === 'IMG' ? await Store.getThumbURL(handle) : await Store.getObjectURL(handle);
                                const onError = () => {
                                    if (el.dataset.context === 'profile' && profileRef) {

                                        el.parentElement.classList.remove('skeleton');
                                        el.parentElement.innerHTML = `<div class="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-base font-bold text-gray-500">${profileRef.name.charAt(0)}</div>`;
                                    } else if (mediaItem) {
                                        el.parentElement.classList.remove('skeleton');
                                        renderUnsupportedPreview(el.parentElement, mediaItem.name, url);
                                    }
                                };
                                const reveal = () => { el.classList.remove('lazy-hidden'); el.classList.add('lazy-loaded'); el.parentElement.classList.remove('skeleton'); };
                                el.onerror = onError;
                                el.src = el.tagName === 'VIDEO' && handle.directUrl ? `${url}#t=0.001` : url;
                                if (el.tagName === 'IMG') {
                                    el.addEventListener('load', reveal, { once: true });
                                } else {
                                    el.addEventListener('loadeddata', reveal, { once: true });
                                    el.addEventListener('loadedmetadata', reveal, { once: true });
                                }
                            } catch (e) { console.error('Erro ao carregar mídia', e); }
                        }
                    }
                }
            });
        }, { rootMargin: '200px 0px' });
    },
    observe(element) { if (this.observer) this.observer.observe(element); }
};

const ConfirmDialog = {
    els: {
        modal: document.getElementById('confirm-modal'),
        message: document.getElementById('confirm-modal-message'),
        btnOk: document.getElementById('confirm-modal-ok'),
        btnCancel: document.getElementById('confirm-modal-cancel')
    },
    onConfirm: null,
    init() {
        this.els.btnCancel.addEventListener('click', () => this.hide());
        this.els.btnOk.addEventListener('click', () => {
            const cb = this.onConfirm;
            this.onConfirm = null;
            this.hide();
            if (cb) cb();
        });
        this.els.modal.addEventListener('click', (e) => { if (e.target === this.els.modal) this.hide(); });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !this.els.modal.classList.contains('hidden')) this.hide();
        });
    },
    show(message, onConfirm) {
        this.els.message.textContent = message;
        this.onConfirm = onConfirm;
        this.els.modal.classList.remove('hidden');
        this.els.modal.classList.add('flex');
        void this.els.modal.offsetWidth;
        this.els.modal.classList.remove('opacity-0');
        this.els.modal.querySelector('div').classList.remove('scale-95');
    },
    hide() {
        this.els.modal.classList.add('opacity-0');
        this.els.modal.querySelector('div').classList.add('scale-95');
        setTimeout(() => {
            this.els.modal.classList.add('hidden');
            this.els.modal.classList.remove('flex');
        }, 300);
    }
};

async function copyText(text) {
    if (navigator.clipboard) return navigator.clipboard.writeText(text);
    const area = document.createElement('textarea');
    area.value = text;
    area.readOnly = true;
    area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    area.remove();
    if (!ok) throw new Error('copy-failed');
}

const MobilePromo = {
    key: 'fg_mobile_promo_seen',
    init() {
        const el = document.getElementById('mobile-promo');
        if (!el || Store.isRemote || !window.showDirectoryPicker || localStorage.getItem(this.key)) return;
        const hidden = ['opacity-0', 'translate-y-4', 'pointer-events-none'];
        const remember = () => localStorage.setItem(this.key, '1');
        const close = () => {
            remember();
            el.classList.add(...hidden);
            setTimeout(() => el.classList.add('hidden'), 300);
        };
        el.querySelectorAll('[data-promo-close]').forEach(btn => btn.addEventListener('click', close));
        document.getElementById('mobile-promo-link').addEventListener('click', close);
        setTimeout(() => {
            el.classList.remove('hidden');
            void el.offsetWidth;
            el.classList.remove(...hidden);
        }, 2000);
    }
};

const PairingPanel = {
    els: {
        modal: document.getElementById('pairing-modal'),
        qr: document.getElementById('pairing-qr'),
        urlText: document.getElementById('pairing-url-text'),
        btnCopy: document.getElementById('btn-pairing-copy'),
        btnClose: document.getElementById('btn-pairing-close')
    },
    libPromise: null,
    init() {
        if (!this.els.modal) return;
        this.els.btnClose.addEventListener('click', () => this.hide());
        this.els.btnCopy.addEventListener('click', async () => {
            try {
                await copyText(this.els.urlText.textContent || '');
                showNotif(Lang.t('pairingCopied'));
            } catch (e) { console.error('Erro ao copiar link', e); }
        });
        this.els.modal.addEventListener('click', (e) => { if (e.target === this.els.modal) this.hide(); });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !this.els.modal.classList.contains('hidden')) this.hide();
        });
    },
    loadLib() {
        if (window.qrcode) return Promise.resolve();
        if (!this.libPromise) {
            this.libPromise = new Promise((resolve, reject) => {
                const s = document.createElement('script');
                s.src = 'assets/js/vendor/qrcode.min.js';
                s.onload = resolve;
                s.onerror = () => { this.libPromise = null; reject(new Error('qr-lib-load-failed')); };
                document.head.appendChild(s);
            });
        }
        return this.libPromise;
    },
    async show(url) {
        if (!this.els.modal || !url) return;
        this.els.urlText.textContent = url;
        this.els.qr.innerHTML = '';
        const manageHint = document.getElementById('pairing-manage-hint');
        if (manageHint) manageHint.classList.toggle('hidden', !Store.canManage);
        try {
            await this.loadLib();
            const qr = window.qrcode(0, 'M');
            qr.addData(url);
            qr.make();
            this.els.qr.innerHTML = qr.createSvgTag({ cellSize: 5 });
        } catch (e) {
            console.error('Erro ao gerar QR Code', e);
        }
        this.els.modal.classList.remove('hidden');
        this.els.modal.classList.add('flex');
        void this.els.modal.offsetWidth;
        this.els.modal.classList.remove('opacity-0');
        this.els.modal.querySelector('div').classList.remove('scale-95');
    },
    hide() {
        if (!this.els.modal) return;
        this.els.modal.classList.add('opacity-0');
        this.els.modal.querySelector('div').classList.add('scale-95');
        setTimeout(() => {
            this.els.modal.classList.add('hidden');
            this.els.modal.classList.remove('flex');
        }, 300);
    }
};

function confirmAndDeleteMedia(profile, item, onDeleted) {
    ConfirmDialog.show(Lang.t('confirmDeleteMsg'), async () => {
        const granted = await FS.requestReadWrite(item.handle);
        if (!granted) { showNotif(Lang.t('errDeletePermission')); return; }
        try {
            await item.handle.remove();
        } catch (e) {
            console.error('Erro ao deletar arquivo', item.name, e);
            showNotif(Lang.t('errDeleteFailed'));
            return;
        }
        const idx = profile.files.findIndex(f => f.id === item.id);
        if (idx !== -1) profile.files.splice(idx, 1);
        if (item.type === 'photo') profile.photos = Math.max(0, profile.photos - 1);
        else profile.videos = Math.max(0, profile.videos - 1);
        profile.sizeBytes = Math.max(0, profile.sizeBytes - item.size);
        if (profile.duplicateIds) profile.duplicateIds.delete(item.id);
        if (Store.objectURLs.has(item.handle)) {
            URL.revokeObjectURL(Store.objectURLs.get(item.handle));
            Store.objectURLs.delete(item.handle);
        }
        if (Store.thumbURLs.has(item.handle)) {
            URL.revokeObjectURL(Store.thumbURLs.get(item.handle));
            Store.thumbURLs.delete(item.handle);
        }
        const favKey = Store.favKey(profile, item);
        if (Store.favorites.has(favKey)) {
            Store.favorites.delete(favKey);
            DB.saveFavorites([...Store.favorites]).catch(e => console.error('Erro ao atualizar favoritos', e));
        }
        if (profile.avatarHandle === item.handle) profile.avatarHandle = null;
        if (profile.bannerHandle === item.handle) profile.bannerHandle = null;
        showNotif(Lang.t('msgFileDeleted'));
        if (onDeleted) onDeleted();
    });
}

const UI = {
    els: {
        splash: document.getElementById('splash-screen'),
        loading: document.getElementById('loading-view'),
        loadingText: document.getElementById('loading-text'),
        loadingWarning: document.getElementById('loading-warning'),
        home: document.getElementById('home-view'),
        gallery: document.getElementById('gallery-view'),
        profilesContainer: document.getElementById('profiles-container'),
        mediaContainer: document.getElementById('media-container'),
        search: document.getElementById('search-container'),
        searchInput: document.getElementById('search-input'),
        btnMobileSearch: document.getElementById('btn-mobile-search'),
        mobileSearchBar: document.getElementById('mobile-search-bar'),
        mobileSearchInput: document.getElementById('mobile-search-input'),
        sort: document.getElementById('sort-select'),
        mediaSort: document.getElementById('media-sort-select'),
        filtersDropdown: document.getElementById('filters-dropdown'),
        btnFiltersToggle: document.getElementById('btn-filters-toggle'),
        filtersPanel: document.getElementById('filters-panel'),
        filtersChevron: document.getElementById('filters-chevron'),
        filtersActiveDot: document.getElementById('filters-active-dot'),
        btnClearFilters: document.getElementById('btn-clear-filters'),
        dateFrom: document.getElementById('date-filter-from'),
        dateTo: document.getElementById('date-filter-to'),
        btnBack: document.getElementById('btn-back'),
        btnDiscover: document.getElementById('btn-discover'),
        btnAddFolder: document.getElementById('btn-add-folder-header'),
        btnReload: document.getElementById('btn-reload'),
        btnSettings: document.getElementById('btn-settings'),
        btnTop: document.getElementById('btn-top'),
        btnTopIcon: document.getElementById('btn-top-icon'),
        profilesCount: document.getElementById('profiles-count'),
        settingsModal: document.getElementById('settings-modal')
    },

    showLoading(text) {
        this.homeScroll = 0;
        this.els.splash.classList.add('hidden');
        this.els.home.classList.add('hidden');
        this.els.gallery.classList.add('hidden');
        this.els.loading.classList.remove('hidden');
        this.els.loading.classList.add('flex');
        this.els.loadingText.textContent = text;
        this.els.loadingWarning.classList.add('hidden');
        this.els.search.classList.remove('md:flex');
        this.els.btnMobileSearch.classList.add('hidden');
        this.els.mobileSearchBar.classList.add('hidden');
        this.els.sort.classList.add('hidden');
        this.els.filtersDropdown.classList.add('hidden');
        this.els.btnBack.classList.add('hidden');
        this.els.btnDiscover.classList.add('hidden');
        this.els.btnAddFolder.classList.add('hidden');
        this.els.btnReload.classList.add('hidden');
        this.els.btnSettings.classList.add('hidden');
    },
    updateLoadingWarning(folderCount) {
        const show = folderCount >= 8;
        this.els.loadingWarning.classList.toggle('hidden', !show);
        if (show) this.els.loadingWarning.textContent = Lang.t('loadingManyFoldersWarning');
    },
    showHome() {
        this.els.loading.classList.add('hidden');
        this.els.loading.classList.remove('flex');
        this.els.gallery.classList.add('hidden');
        this.els.splash.classList.add('hidden');
        this.els.home.classList.remove('hidden');
        this.els.search.classList.add('md:flex');
        this.els.btnMobileSearch.classList.remove('hidden');
        this.els.sort.classList.remove('hidden');
        this.els.filtersDropdown.classList.add('hidden');
        this.closeFiltersPanel();
        this.els.btnBack.classList.add('hidden');
        this.els.btnDiscover.classList.remove('hidden');
        if (!Store.isRemote || Store.canManage) {
            this.els.btnAddFolder.classList.remove('hidden');
            this.els.btnReload.classList.remove('hidden');
        }
        this.els.btnSettings.classList.remove('hidden');
        this.renderProfiles();
        window.scrollTo(0, this.homeScroll);
        this.homeScroll = 0;
    },
    homeScroll: 0,
    showGallery(profile) {
        if (!this.els.home.classList.contains('hidden')) this.homeScroll = window.scrollY;
        Store.currentProfile = profile;
        Store.mediaFilter = 'all';
        Store.mediaSortMode = 'date-desc';
        Store.dateFrom = null;
        Store.dateTo = null;
        this.els.dateFrom.value = '';
        this.els.dateTo.value = '';
        document.getElementById('media-sort-select').value = 'date-desc';
        this.els.home.classList.add('hidden');
        this.els.gallery.classList.remove('hidden');
        this.els.search.classList.remove('md:flex');
        this.els.btnMobileSearch.classList.add('hidden');
        this.els.mobileSearchBar.classList.add('hidden');
        this.els.sort.classList.add('hidden');
        this.els.filtersDropdown.classList.remove('hidden');
        this.closeFiltersPanel();
        this.updateFiltersIndicator();
        this.els.btnBack.classList.remove('hidden');
        this.els.btnDiscover.classList.add('hidden');
        this.els.btnAddFolder.classList.add('hidden');
        this.els.btnReload.classList.add('hidden');

        document.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.remove('bg-white/10');
            if (b.dataset.filter === 'all') b.classList.add('bg-white/10');
        });
        document.getElementById('gallery-title').textContent = profile.name;
        document.getElementById('gallery-photos-count').textContent = profile.photos;
        document.getElementById('gallery-videos-count').textContent = profile.videos;

        const avatarContainer = document.getElementById('gallery-avatar');
        avatarContainer.innerHTML = '';
        avatarContainer.classList.add('skeleton');
        if (profile.avatarHandle) {
            const img = document.createElement('img');
            img.className = 'w-full h-full object-cover lazy-hidden';
            img.dataset.handleId = 'avatar';
            img.dataset.context = 'profile';
            img.dataset.profileId = profile.id;
            img.dataset.type = 'avatar';
            avatarContainer.appendChild(img);
            LazyLoader.observe(img);
        } else {
            avatarContainer.classList.remove('skeleton');
            avatarContainer.innerHTML = `<div class="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-3xl font-bold text-gray-500">${profile.name.charAt(0)}</div>`;
        }
        this.renderMedia();
        window.scrollTo(0, 0);
    },
    createProfileCard(profile) {
        const card = document.createElement('div');
        card.className = 'bg-panel rounded-2xl overflow-hidden shadow-lg border border-white/5 hover:border-white/20 transition-[border-color,transform] hover:-translate-y-1 cursor-pointer group flex flex-col';
        card.onclick = () => this.showGallery(profile);

        const bannerHTML = profile.bannerHandle
            ? `<div class="h-28 w-full skeleton relative overflow-hidden"><img data-context="profile" data-profile-id="${profile.id}" data-type="banner" data-handle-id="banner" class="w-full h-full object-cover lazy-hidden group-hover:scale-105 transition-transform duration-300"><div class="absolute inset-0 bg-gradient-to-t from-panel to-transparent"></div></div>`
            : `<div class="h-28 w-full bg-gradient-to-br from-indigo-900/50 to-purple-900/50 relative"><div class="absolute inset-0 bg-gradient-to-t from-panel to-transparent"></div></div>`;
        const avatarHTML = profile.avatarHandle
            ? `<div class="w-14 h-14 rounded-full border-[3px] border-panel skeleton absolute -bottom-7 left-4 overflow-hidden z-10 shadow-lg"><img data-context="profile" data-profile-id="${profile.id}" data-type="avatar" data-handle-id="avatar" class="w-full h-full object-cover lazy-hidden"></div>`
            : `<div class="w-14 h-14 rounded-full border-[3px] border-panel bg-gray-800 flex items-center justify-center text-base font-bold absolute -bottom-7 left-4 z-10 shadow-lg">${profile.name.charAt(0)}</div>`;

        card.innerHTML = `
            <div class="relative mb-9">${bannerHTML}${avatarHTML}</div>
            <div class="p-4 pt-0">
                <h3 class="font-bold text-base mb-1.5 line-clamp-2 [overflow-wrap:anywhere] group-hover:text-accent transition-colors">${profile.name}</h3>
                <div class="text-xs text-gray-400 font-medium flex flex-wrap gap-x-3 gap-y-1">
                    <span>${Lang.t('cardMedia', { total: profile.files.length })}</span>
                    <span>${Lang.t('cardPhotos', { photos: profile.photos })}</span>
                    <span>${Lang.t('cardVideos', { videos: profile.videos })}</span>
                </div>
            </div>`;
        card.querySelectorAll('img').forEach(img => LazyLoader.observe(img));
        return card;
    },
    renderProfiles() {
        let profiles = [...Store.profiles];
        if (Store.searchTerm) {
            const term = Store.searchTerm.toLowerCase();
            profiles = profiles.filter(p => p.name.toLowerCase().includes(term));
        }
        profiles.sort((a, b) => {
            if (Store.sortMode === 'name') return a.name.localeCompare(b.name);
            if (Store.sortMode === 'photos') return b.photos - a.photos;
            if (Store.sortMode === 'videos') return b.videos - a.videos;
            if (Store.sortMode === 'total') return b.files.length - a.files.length;
            return 0;
        });

        const totalBytes = profiles.reduce((sum, p) => sum + p.sizeBytes, 0);
        const totalGB = (totalBytes / (1024 * 1024 * 1024)).toFixed(2);
        this.els.profilesCount.textContent = Lang.t('homeCount', { count: profiles.length, size: totalGB });

        const emptyState = document.getElementById('profiles-empty-state');
        if (profiles.length === 0) {
            emptyState.classList.remove('hidden');
            emptyState.classList.add('flex');
            this.els.profilesContainer.innerHTML = '';
            return;
        } else {
            emptyState.classList.add('hidden');
            emptyState.classList.remove('flex');
        }

        this.els.profilesContainer.innerHTML = '';

        if (Store.displayMode === 'grouped') {
            this.els.profilesContainer.className = 'flex flex-col gap-10';
            const groups = {};
            profiles.forEach(p => {
                if (!groups[p.rootName]) groups[p.rootName] = [];
                groups[p.rootName].push(p);
            });
            for (const [rootName, groupProfiles] of Object.entries(groups)) {
                const wrap = document.createElement('div');
                wrap.innerHTML = `
                    <h3 class="text-xl font-bold text-accent mb-4 flex items-center gap-2 cursor-pointer hover:text-purple-400 transition-colors select-none group" title="Mostrar/Ocultar pasta">
                        <svg class="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M4 6a2 2 0 012-2h5.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293H18a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V6z"></path></svg>
                        <span class="truncate">${rootName}</span> 
                        <span class="text-xs text-gray-500 font-medium bg-white/5 px-2 py-1 rounded-md ml-2">${groupProfiles.length}</span>
                        <div class="ml-auto p-1 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                            <svg class="w-5 h-5 text-gray-400 transform transition-transform duration-300 chevron-icon rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </h3>
                    <div class="profile-grid"></div>
                `;

                const header = wrap.querySelector('h3');
                const grid = wrap.querySelector('.profile-grid');
                const chevron = wrap.querySelector('.chevron-icon');

                header.onclick = () => {
                    grid.classList.toggle('hidden');
                    chevron.classList.toggle('-rotate-180');
                };

                groupProfiles.forEach(p => grid.appendChild(this.createProfileCard(p)));
                this.els.profilesContainer.appendChild(wrap);
            }
        } else {
            this.els.profilesContainer.className = 'profile-grid';
            profiles.forEach(p => this.els.profilesContainer.appendChild(this.createProfileCard(p)));
        }
    },
    renderMedia() {
        const profile = Store.currentProfile;
        if (!profile) return;
        this.updateFiltersIndicator();
        let media = [...profile.files];
        if (Store.mediaSortMode === 'date-desc') media.sort((a, b) => b.date - a.date);
        else if (Store.mediaSortMode === 'date-asc') media.sort((a, b) => a.date - b.date);
        else if (Store.mediaSortMode === 'name-asc') media.sort((a, b) => a.name.localeCompare(b.name));
        else if (Store.mediaSortMode === 'name-desc') media.sort((a, b) => b.name.localeCompare(a.name));
        else if (Store.mediaSortMode === 'size-desc') media.sort((a, b) => b.size - a.size);
        else if (Store.mediaSortMode === 'size-asc') media.sort((a, b) => a.size - b.size);
        else if (Store.mediaSortMode === 'random') media.sort(() => Math.random() - 0.5);

        if (Store.mediaFilter === 'photo') media = media.filter(m => m.type === 'photo');
        if (Store.mediaFilter === 'video') media = media.filter(m => m.type === 'video');
        if (Store.mediaFilter === 'favorite') media = media.filter(m => Store.isFavorite(profile, m));
        if (Store.mediaFilter === 'duplicate') media = media.filter(m => profile.duplicateIds && profile.duplicateIds.has(m.id));
        if (Store.dateFrom) media = media.filter(m => m.date >= Store.dateFrom);
        if (Store.dateTo) media = media.filter(m => m.date <= Store.dateTo);

        Store.filteredMedia = media;
        releaseVideos(this.els.mediaContainer);
        this.els.mediaContainer.innerHTML = '';
        const emptyState = document.getElementById('empty-state');
        if (media.length === 0) { emptyState.classList.remove('hidden'); return; }
        else emptyState.classList.add('hidden');

        this._mediaBatchSize = 60;
        this._mediaRenderIndex = 0;
        if (this._mediaScrollObserver) { this._mediaScrollObserver.disconnect(); this._mediaScrollObserver = null; }
        this._renderMediaBatch(profile);
    },
    _renderMediaItem(profile, item, index) {
        const el = document.createElement('div');
        el.className = 'masonry-item rounded-xl overflow-hidden bg-panel skeleton relative group cursor-pointer shadow-md';
        el.onclick = () => Viewer.open(index);

        const randomHeights = ['h-48', 'h-64', 'h-72'];
        const dimKey = Store.dimKey(profile, item);
        const cachedRatio = Store.dimCache.get(dimKey);
        if (cachedRatio) {
            el.style.aspectRatio = cachedRatio;
        } else {
            el.classList.add(randomHeights[index % randomHeights.length]);
        }
        const videoHoverActive = Store.animatedThumbs && !Store.perfMode && !Store.isTouch;
        const dynamicClasses = videoHoverActive ? 'hover:scale-105 transition-transform duration-300' : '';

        if (item.type === 'photo') {
            el.innerHTML = `<img data-handle-id="${item.id}" data-context="media" class="w-full h-full object-cover lazy-hidden hover:scale-105 transition-transform duration-300 block">`;
        } else if (Store.isTouch) {
            el.innerHTML = `<img data-handle-id="${item.id}" data-context="media" data-poster="1" alt="" class="w-full h-full object-cover lazy-hidden block"><div class="absolute top-2 right-2 bg-black/60 p-1.5 rounded-full text-white backdrop-blur-sm z-10 pointer-events-none"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>`;
        } else {
            const hoverEvents = videoHoverActive ? 'onmouseover="this.play()" onmouseout="this.pause()"' : '';
            el.innerHTML = `<video data-handle-id="${item.id}" data-context="media" preload="metadata" playsinline class="w-full h-full object-cover lazy-hidden block ${dynamicClasses}" muted loop ${hoverEvents}></video><div class="absolute top-2 right-2 bg-black/60 p-1.5 rounded-full text-white backdrop-blur-sm z-10 pointer-events-none"><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>`;
        }
        const overlay = document.createElement('div');
        overlay.className = 'absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3 pointer-events-none z-10';
        overlay.innerHTML = `<span class="text-sm font-medium truncate text-white/90 drop-shadow-md">${item.name}</span>`;
        el.appendChild(overlay);

        const isFav = Store.isFavorite(profile, item);
        const favBtn = document.createElement('button');
        favBtn.className = 'absolute top-2 left-2 z-20 p-1.5 rounded-full bg-black/50 hover:bg-black/70 text-white transition-colors';
        favBtn.dataset.favBtn = item.id;
        favBtn.innerHTML = favoriteIconSVG(isFav);
        favBtn.title = isFav ? Lang.t('favRemove') : Lang.t('favAdd');
        favBtn.onclick = async (e) => {
            e.stopPropagation();
            await Store.toggleFavorite(profile, item);
            const nowFav = Store.isFavorite(profile, item);
            if (nowFav) popHeart(favBtn);
            if (Store.mediaFilter === 'favorite' && !nowFav) this.renderMedia();
            else {
                favBtn.innerHTML = favoriteIconSVG(nowFav);
                favBtn.title = nowFav ? Lang.t('favRemove') : Lang.t('favAdd');
            }
        };
        el.appendChild(favBtn);

        const delBtn = document.createElement('button');
        delBtn.className = 'absolute bottom-2 right-2 z-20 p-1.5 rounded-full bg-black/50 hover:bg-red-500/80 text-white transition-colors';
        delBtn.title = Lang.t('btnDelete');
        delBtn.innerHTML = `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>`;
        delBtn.onclick = (e) => {
            e.stopPropagation();
            confirmAndDeleteMedia(profile, item, () => this.renderMedia());
        };
        el.appendChild(delBtn);

        const mediaTag = el.querySelector('img, video');
        if (!cachedRatio) {
            const applyRealRatio = () => {
                const ratio = mediaTag.tagName === 'IMG'
                    ? (mediaTag.naturalWidth && mediaTag.naturalHeight ? mediaTag.naturalWidth / mediaTag.naturalHeight : null)
                    : (mediaTag.videoWidth && mediaTag.videoHeight ? mediaTag.videoWidth / mediaTag.videoHeight : null);
                if (!ratio) return;
                el.classList.remove(...randomHeights);
                el.style.aspectRatio = ratio;
                Store.cacheDimension(dimKey, ratio);
            };
            if (mediaTag.tagName === 'IMG') {
                mediaTag.addEventListener('load', applyRealRatio, { once: true });
            } else {
                mediaTag.addEventListener('loadeddata', applyRealRatio, { once: true });
                mediaTag.addEventListener('loadedmetadata', applyRealRatio, { once: true });
            }
        }
        LazyLoader.observe(mediaTag);
        return el;
    },
    _renderMediaBatch(profile) {
        const media = Store.filteredMedia;
        const start = this._mediaRenderIndex;
        const end = Math.min(start + this._mediaBatchSize, media.length);
        const fragment = document.createDocumentFragment();
        for (let index = start; index < end; index++) {
            fragment.appendChild(this._renderMediaItem(profile, media[index], index));
        }
        this.els.mediaContainer.appendChild(fragment);
        this._mediaRenderIndex = end;

        const oldSentinel = document.getElementById('media-scroll-sentinel');
        if (oldSentinel) oldSentinel.remove();

        if (end < media.length) {
            const sentinel = document.createElement('div');
            sentinel.id = 'media-scroll-sentinel';
            sentinel.style.cssText = 'height:1px;width:100%;';
            this.els.mediaContainer.appendChild(sentinel);
            if (!this._mediaScrollObserver) {
                this._mediaScrollObserver = new IntersectionObserver((entries) => {
                    entries.forEach(e => {
                        if (e.isIntersecting) {
                            this._mediaScrollObserver.unobserve(e.target);
                            this._renderMediaBatch(profile);
                        }
                    });
                }, { rootMargin: '800px 0px' });
            }
            this._mediaScrollObserver.observe(sentinel);
        }
    },
    openFiltersPanel() {
        const panel = this.els.filtersPanel;
        if (!panel.classList.contains('invisible')) return;
        panel.classList.remove('invisible', 'opacity-0', 'scale-95', 'pointer-events-none');
        this.els.filtersChevron.classList.add('rotate-180');
    },
    closeFiltersPanel() {
        const panel = this.els.filtersPanel;
        if (panel.classList.contains('invisible')) return;
        panel.classList.add('opacity-0', 'scale-95', 'pointer-events-none');
        this.els.filtersChevron.classList.remove('rotate-180');
        setTimeout(() => panel.classList.add('invisible'), 200);
    },
    toggleFiltersPanel() {
        this.els.filtersPanel.classList.contains('invisible') ? this.openFiltersPanel() : this.closeFiltersPanel();
    },
    updateFiltersIndicator() {
        const active = Store.mediaFilter !== 'all' || !!Store.dateFrom || !!Store.dateTo;
        this.els.filtersActiveDot.classList.toggle('hidden', !active);
    },
    settingsTimer: null,
    toggleSettings(show) {
        clearTimeout(this.settingsTimer);
        if (show) {
            this.els.settingsModal.classList.remove('hidden');
            this.els.settingsModal.classList.add('flex');
            void this.els.settingsModal.offsetWidth;
            this.els.settingsModal.classList.remove('opacity-0');
            this.els.settingsModal.querySelector('div').classList.remove('scale-95');
        } else {
            this.els.settingsModal.classList.add('opacity-0');
            this.els.settingsModal.querySelector('div').classList.add('scale-95');
            this.settingsTimer = setTimeout(() => {
                this.els.settingsModal.classList.add('hidden');
                this.els.settingsModal.classList.remove('flex');
            }, 300);
        }
    }
};

const Viewer = {
    currentIndex: 0, isOpen: false, scale: 1, posX: 0, posY: 0, isDragging: false, startX: 0, startY: 0,
    slideshowActive: false, slideshowInterval: null,
    pointers: new Map(), pinch: null, swipeStart: null, lastTap: 0, lastPointerType: 'mouse',
    els: {
        container: document.getElementById('viewer'), mediaBox: document.getElementById('viewer-media-container'),
        counter: document.getElementById('viewer-counter'), btnClose: document.getElementById('viewer-close'),
        btnPrev: document.getElementById('viewer-prev'), btnNext: document.getElementById('viewer-next'),
        btnFavorite: document.getElementById('viewer-favorite'), btnSlideshow: document.getElementById('viewer-slideshow'),
        btnDelete: document.getElementById('viewer-delete'),
        areaLeft: document.getElementById('viewer-area-left'), areaRight: document.getElementById('viewer-area-right')
    },
    init() {
        this.els.btnClose.addEventListener('click', () => this.close());
        this.els.btnPrev.addEventListener('click', (e) => { e.stopPropagation(); this.prev(); });
        this.els.btnNext.addEventListener('click', (e) => { e.stopPropagation(); this.next(); });
        this.els.btnFavorite.addEventListener('click', async (e) => {
            e.stopPropagation();
            const media = Store.filteredMedia[this.currentIndex];
            if (!media) return;
            await Store.toggleFavorite(Store.currentProfile, media);
            const nowFav = Store.isFavorite(Store.currentProfile, media);
            if (nowFav) popHeart(this.els.btnFavorite);
            if (Store.mediaFilter === 'favorite' && !nowFav) {
                Store.filteredMedia.splice(this.currentIndex, 1);
                if (Store.filteredMedia.length === 0) { this.close(); UI.renderMedia(); return; }
                if (this.currentIndex >= Store.filteredMedia.length) this.currentIndex = Store.filteredMedia.length - 1;
                this.renderCurrent();
                UI.renderMedia();
            } else {
                this.updateFavoriteIcon();
                syncGridFavoriteIcon(media.id, nowFav);
            }
        });
        this.els.btnSlideshow.addEventListener('click', (e) => { e.stopPropagation(); this.toggleSlideshow(); });
        this.els.btnDelete.addEventListener('click', (e) => {
            e.stopPropagation();
            const profile = Store.currentProfile;
            const media = Store.filteredMedia[this.currentIndex];
            if (!profile || !media) return;
            this.stopSlideshow();
            confirmAndDeleteMedia(profile, media, () => {
                Store.filteredMedia.splice(this.currentIndex, 1);
                if (Store.filteredMedia.length === 0) { this.close(); UI.renderMedia(); return; }
                if (this.currentIndex >= Store.filteredMedia.length) this.currentIndex = Store.filteredMedia.length - 1;
                this.renderCurrent();
                UI.renderMedia();
            });
        });
        this.els.areaLeft.addEventListener('click', () => this.prev());
        this.els.areaRight.addEventListener('click', () => this.next());
        this.els.container.addEventListener('click', (e) => { if (e.target === this.els.container || e.target === this.els.mediaBox) this.close(); });
        document.addEventListener('keydown', (e) => {
            if (!this.isOpen) return;
            if (e.key === 'Escape') this.close();
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });
        this.els.mediaBox.addEventListener('wheel', (e) => { e.preventDefault(); this.zoom(e.deltaY > 0 ? -0.1 : 0.1); }, { passive: false });
        const isZoomable = (target) => target.tagName === 'IMG' || target.tagName === 'VIDEO';
        this.els.mediaBox.addEventListener('dblclick', (e) => {
            if (!isZoomable(e.target) || this.lastPointerType === 'touch') return;
            this.toggleZoom();
        });
        this.els.mediaBox.addEventListener('pointerdown', (e) => {
            if (this.scale <= 1 || !isZoomable(e.target)) return;
            this.isDragging = true;
            this.startX = e.clientX - this.posX;
            this.startY = e.clientY - this.posY;
            this.els.mediaBox.style.cursor = 'grabbing';
            if (e.target.setPointerCapture) e.target.setPointerCapture(e.pointerId);
        });
        window.addEventListener('pointermove', (e) => {
            if (!this.isDragging) return;
            this.posX = e.clientX - this.startX;
            this.posY = e.clientY - this.startY;
            this.updateTransform();
        });
        window.addEventListener('pointerup', () => { this.isDragging = false; this.els.mediaBox.style.cursor = 'move'; });
        window.addEventListener('pointercancel', () => { this.isDragging = false; this.els.mediaBox.style.cursor = 'move'; });
        this.initGestures();
    },
    initGestures() {
        const measure = () => {
            const [a, b] = [...this.pointers.values()];
            return { dist: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        };
        this.els.container.addEventListener('pointerdown', (e) => {
            this.lastPointerType = e.pointerType;
            if (e.pointerType === 'mouse' || e.target.closest('button')) return;
            if (e.isPrimary) this.pointers.clear();
            this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
            if (this.pointers.size === 2) {
                this.isDragging = false;
                this.swipeStart = null;
                this.lastTap = 0;
                this.pinch = { ...measure(), scale: this.scale, posX: this.posX, posY: this.posY };
                return;
            }
            const onVideoControls = e.target.tagName === 'VIDEO' && e.clientY > e.target.getBoundingClientRect().bottom - 70;
            this.swipeStart = this.pointers.size === 1 && !onVideoControls ? { x: e.clientX, y: e.clientY, target: e.target } : null;
        });
        window.addEventListener('pointermove', (e) => {
            if (!this.isOpen || !this.pointers.has(e.pointerId)) return;
            this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
            if (!this.pinch || this.pointers.size !== 2) return;
            const now = measure();
            this.scale = Math.min(5, Math.max(1, this.pinch.scale * now.dist / (this.pinch.dist || 1)));
            this.posX = this.scale === 1 ? 0 : this.pinch.posX + now.x - this.pinch.x;
            this.posY = this.scale === 1 ? 0 : this.pinch.posY + now.y - this.pinch.y;
            this.updateTransform();
        });
        const release = (e) => {
            if (!this.pointers.delete(e.pointerId)) return;
            this.pinch = null;
            const start = this.swipeStart;
            this.swipeStart = null;
            if (e.type === 'pointercancel' || !start || this.pointers.size || this.scale > 1) {
                if (e.type === 'pointerup' && start && start.target.tagName === 'IMG') this.registerTap(e, start);
                return;
            }
            const dx = e.clientX - start.x;
            const dy = e.clientY - start.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
                if (dx < 0) this.next(); else this.prev();
            } else if (start.target.tagName === 'IMG') this.registerTap(e, start);
        };
        window.addEventListener('pointerup', release);
        window.addEventListener('pointercancel', release);
    },
    registerTap(e, start) {
        if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 10) return;
        const now = Date.now();
        if (now - this.lastTap < 300) { this.lastTap = 0; this.toggleZoom(); }
        else this.lastTap = now;
    },
    toggleZoom() {
        if (this.scale > 1) { this.scale = 1; this.posX = 0; this.posY = 0; } else this.scale = 2;
        this.updateTransform();
    },
    updateTapAreas() {
        const media = Store.filteredMedia[this.currentIndex];
        const off = this.scale > 1 || (!!media && media.type === 'video');
        this.els.areaLeft.classList.toggle('hidden', off);
        this.els.areaRight.classList.toggle('hidden', off);
    },
    async open(index) {
        this.currentIndex = index; this.isOpen = true;
        this.els.container.classList.remove('hidden');
        void this.els.container.offsetWidth;
        this.els.container.classList.add('active');
        document.body.style.overflow = 'hidden';
        this.renderCurrent();
    },
    close() {
        this.isOpen = false;
        this.stopSlideshow();
        this.els.container.classList.remove('active');
        setTimeout(() => {
            this.els.container.classList.add('hidden');
            releaseVideos(this.els.mediaBox);
            this.els.mediaBox.innerHTML = '';
            document.body.style.overflow = 'auto';
            VideoPoster.pump();
        }, 300);
    },
    prev() { if (this.currentIndex > 0) { this.currentIndex--; this.renderCurrent(); } },
    next() {
        if (this.currentIndex < Store.filteredMedia.length - 1) { this.currentIndex++; this.renderCurrent(); }
        else if (this.slideshowActive) { this.currentIndex = 0; this.renderCurrent(); }
    },
    updateFavoriteIcon() {
        const media = Store.filteredMedia[this.currentIndex];
        const isFav = media && Store.isFavorite(Store.currentProfile, media);
        this.els.btnFavorite.classList.toggle('text-pink-500', !!isFav);
        this.els.btnFavorite.querySelector('path').setAttribute('fill', isFav ? 'currentColor' : 'none');
    },
    toggleSlideshow() {
        if (this.slideshowActive) { this.stopSlideshow(); return; }
        this.slideshowActive = true;
        this.els.btnSlideshow.classList.add('bg-accent');
        this.slideshowInterval = setInterval(() => this.next(), 4000);
    },
    stopSlideshow() {
        if (!this.slideshowActive) return;
        this.slideshowActive = false;
        this.els.btnSlideshow.classList.remove('bg-accent');
        clearInterval(this.slideshowInterval);
    },
    zoom(delta) {
        this.scale += delta;
        if (this.scale < 1) { this.scale = 1; this.posX = 0; this.posY = 0; }
        if (this.scale > 5) this.scale = 5;
        this.updateTransform();
    },
    updateTransform() {
        const el = this.els.mediaBox.firstElementChild;
        if (el) el.style.transform = `translate(${this.posX}px, ${this.posY}px) scale(${this.scale})`;
        this.updateTapAreas();
    },
    async renderCurrent() {
        const media = Store.filteredMedia[this.currentIndex];
        if (!media) return;
        this.scale = 1; this.posX = 0; this.posY = 0;
        this.updateTapAreas();
        this.els.counter.textContent = `${this.currentIndex + 1} / ${Store.filteredMedia.length}`;
        this.updateFavoriteIcon();
        releaseVideos(this.els.mediaBox);
        this.els.mediaBox.innerHTML = `<div class="w-10 h-10 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>`;
        try {
            const url = await Store.getObjectURL(media.handle);
            this.els.mediaBox.innerHTML = '';
            let el;
            if (media.type === 'photo') {
                el = document.createElement('img');
                el.onerror = () => renderUnsupportedPreview(this.els.mediaBox, media.name, url);
                el.src = url;
                el.className = 'max-w-full max-h-full object-contain viewer-content shadow-2xl';
                el.draggable = false;
            } else {
                el = document.createElement('video');
                const player = el;
                el.onerror = () => { if (player.isConnected) renderUnsupportedPreview(this.els.mediaBox, media.name, url, 'errUnsupportedVideo'); };
                el.src = url;
                el.controls = true; el.autoplay = true; el.playsInline = true;
                el.draggable = false;
                el.className = 'max-w-full max-h-full object-contain viewer-content shadow-2xl rounded-lg';
            }
            this.els.mediaBox.appendChild(el);
            this.els.btnPrev.style.display = this.currentIndex === 0 ? 'none' : '';
            this.els.btnNext.style.display = this.currentIndex === Store.filteredMedia.length - 1 ? 'none' : '';
        } catch (e) { console.error('Erro ao abrir mídia no viewer', e); this.els.mediaBox.innerHTML = `<div class="text-red-400">${Lang.t('errLoad')}</div>`; }
    }
};

const DiscoverMode = {
    currentIndex: 0, isOpen: false, touchStartX: 0, isMuted: true,
    els: {
        container: document.getElementById('discover-view'), mediaBox: document.getElementById('discover-media-container'),
        bgMap: document.getElementById('discover-bg'), btnClose: document.getElementById('discover-close'),
        btnPrev: document.getElementById('discover-prev'), btnNext: document.getElementById('discover-next'),
        areaLeft: document.getElementById('discover-area-left'), areaRight: document.getElementById('discover-area-right'),
        btnProfile: document.getElementById('discover-profile-btn'), avatarBox: document.getElementById('discover-avatar'),
        nameText: document.getElementById('discover-name-text'), btnVolume: document.getElementById('discover-volume')
    },
    init() {
        this.els.btnClose.addEventListener('click', () => this.close());
        this.els.btnPrev.addEventListener('click', () => this.prev());
        this.els.btnNext.addEventListener('click', () => this.next());
        this.els.areaLeft.addEventListener('click', () => this.prev());
        this.els.areaRight.addEventListener('click', () => this.next());
        this.els.container.addEventListener('touchstart', e => this.touchStartX = e.changedTouches[0].screenX, { passive: true });
        this.els.container.addEventListener('touchend', e => {
            if (!this.isOpen) return;
            const diff = this.touchStartX - e.changedTouches[0].screenX;
            if (diff > 50) this.next();
            if (diff < -50) this.prev();
        }, { passive: true });
        document.addEventListener('keydown', (e) => {
            if (!this.isOpen) return;
            if (e.key === 'Escape') this.close();
            if (e.key === 'ArrowLeft') this.prev();
            if (e.key === 'ArrowRight') this.next();
        });
        this.els.btnVolume.addEventListener('click', () => {
            this.isMuted = !this.isMuted;
            this.updateVolumeIcon();
            const video = this.els.mediaBox.querySelector('video');
            if (video) video.muted = this.isMuted;
        });
        this.els.btnProfile.addEventListener('click', () => {
            const currentItem = Store.globalMedia[this.currentIndex];
            if (currentItem) { this.close(); UI.showGallery(currentItem.profile); }
        });
    },
    updateVolumeIcon() {
        if (this.isMuted) {
            this.els.btnVolume.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"></path></svg>`;
        } else {
            this.els.btnVolume.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path></svg>`;
        }
    },
    open() {
        if (Store.profiles.length === 0) return;
        Store.buildGlobalMedia();
        if (Store.globalMedia.length === 0) { showNotif(Lang.t('errNoMedia')); return; }
        this.currentIndex = 0;
        this.isOpen = true;
        this.els.container.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        this.renderCurrent();
    },
    close() {
        this.isOpen = false;
        this.els.container.classList.add('hidden');
        releaseVideos(this.els.mediaBox);
        this.els.mediaBox.innerHTML = '';
        document.body.style.overflow = 'auto';
        VideoPoster.pump();
    },
    prev() { if (this.currentIndex > 0) { this.currentIndex--; this.renderCurrent(); } },
    next() { if (this.currentIndex < Store.globalMedia.length - 1) { this.currentIndex++; this.renderCurrent(); } },
    async renderCurrent() {
        const item = Store.globalMedia[this.currentIndex];
        if (!item) return;
        this.els.mediaBox.classList.remove('scale-100', 'opacity-100');
        this.els.mediaBox.classList.add('scale-95', 'opacity-0');
        releaseVideos(this.els.mediaBox);
        this.els.mediaBox.innerHTML = `<div class="w-10 h-10 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin"></div>`;
        this.els.btnVolume.classList.add('hidden');
        this.els.nameText.textContent = item.profile.name;
        this.els.avatarBox.innerHTML = '';
        this.els.avatarBox.classList.add('skeleton');

        try {
            const url = await Store.getObjectURL(item.file.handle);
            this.els.mediaBox.innerHTML = '';
            this.els.mediaBox.classList.remove('scale-95', 'opacity-0');
            this.els.mediaBox.classList.add('scale-100', 'opacity-100', 'transition-[opacity,transform]', 'duration-300');
            this.els.bgMap.style.backgroundImage = `url('${url}')`;
            let el;
            if (item.file.type === 'photo') {
                el = document.createElement('img'); el.onerror = () => renderUnsupportedPreview(this.els.mediaBox, item.file.name, url); el.src = url; el.className = 'w-full h-full object-contain pointer-events-none drop-shadow-2xl';
            } else {
                el = document.createElement('video'); el.src = url; el.loop = true; el.autoplay = true; el.muted = this.isMuted; el.playsInline = true; el.className = 'w-full h-full object-contain pointer-events-none drop-shadow-2xl';
                this.els.btnVolume.classList.remove('hidden');
            }
            this.els.mediaBox.appendChild(el);
            if (item.profile.avatarHandle) {
                const avatarUrl = await Store.getThumbURL(item.profile.avatarHandle);
                this.els.avatarBox.innerHTML = `<img src="${avatarUrl}" class="w-full h-full object-cover">`;
                this.els.avatarBox.classList.remove('skeleton');
            } else {
                this.els.avatarBox.classList.remove('skeleton');
                this.els.avatarBox.innerHTML = `<div class="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-lg font-bold text-gray-400">${item.profile.name.charAt(0)}</div>`;
            }
            this.els.btnPrev.style.display = this.currentIndex === 0 ? 'none' : '';
            this.els.btnNext.style.display = this.currentIndex === Store.globalMedia.length - 1 ? 'none' : '';
        } catch (e) { console.error('Erro ao abrir mídia no Discover Mode', e); this.els.mediaBox.innerHTML = `<div class="text-red-400">${Lang.t('errLoad')}</div>`; }
    }
};

const App = {
    async init() {
        Lang.init(); LazyLoader.init(); Viewer.init(); DiscoverMode.init();
        Store.loadDimCache();

        const urlParams = new URLSearchParams(window.location.search);
        const tokenFromUrl = urlParams.get('token') || sessionStorage.getItem('fg_remote_token');
        const wantsPairing = urlParams.get('pair') === '1';
        let remoteShareUrl = null;
        if (tokenFromUrl) {
            Store.isRemote = true;
            Store.remoteToken = tokenFromUrl;
            RemoteFS.token = tokenFromUrl;
            sessionStorage.setItem('fg_remote_token', tokenFromUrl);
            remoteShareUrl = `${window.location.origin}${window.location.pathname}?token=${encodeURIComponent(tokenFromUrl)}`;
            Store.remoteShareUrl = remoteShareUrl;
            history.replaceState(null, '', window.location.pathname + window.location.hash);
        }

        if ('serviceWorker' in navigator && !Store.isRemote) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('sw.js').catch(e => console.error('Falha ao registrar service worker', e));
            });
        }

        const savedAnim = localStorage.getItem('fg_animated_thumbs');
        if (savedAnim !== null) Store.animatedThumbs = savedAnim === 'true';

        const savedPerfMode = localStorage.getItem('fg_perf_mode');
        if (savedPerfMode !== null) Store.perfMode = savedPerfMode === 'true';
        document.getElementById('perf-mode-toggle').checked = Store.perfMode;
        document.documentElement.classList.toggle('perf-mode', Store.perfMode);

        if (Store.isTouch) {
            const hint = document.querySelector('#anim-toggle-block p');
            hint.dataset.i18n = 'settingsAnimTouch';
            hint.textContent = Lang.t('settingsAnimTouch');
            document.getElementById('anim-toggle').disabled = true;
        }

        const syncAnimToggleVisual = () => {
            const animToggle = document.getElementById('anim-toggle');
            const animBlock = document.getElementById('anim-toggle-block');
            if (Store.perfMode || Store.isTouch) {
                animToggle.checked = false;
                animBlock.classList.add('opacity-50', 'pointer-events-none');
            } else {
                animToggle.checked = Store.animatedThumbs;
                animBlock.classList.remove('opacity-50', 'pointer-events-none');
            }
        };
        syncAnimToggleVisual();

        const savedDisplay = localStorage.getItem('fg_display_mode');
        if (savedDisplay) {
            Store.displayMode = savedDisplay;
        }

        const layoutSelect = document.getElementById('layout-select');
        if (layoutSelect) layoutSelect.value = Store.displayMode;

        document.getElementById('btn-splash-select').addEventListener('click', () => this.handleFolderSelection(true));
        document.getElementById('btn-splash-load').addEventListener('click', () => this.loadExistingFolders());
        UI.els.btnDiscover.addEventListener('click', () => DiscoverMode.open());
        UI.els.btnBack.addEventListener('click', () => UI.showHome());
        UI.els.btnAddFolder.addEventListener('click', () => this.handleFolderSelection());
        UI.els.btnReload.addEventListener('click', () => this.syncFolder());
        UI.els.btnSettings.addEventListener('click', () => UI.toggleSettings(true));
        document.getElementById('btn-close-settings').addEventListener('click', () => UI.toggleSettings(false));

        UI.els.settingsModal.addEventListener('click', (e) => {
            if (e.target === UI.els.settingsModal) {
                UI.toggleSettings(false);
            }
        });

        document.getElementById('brand-logo').addEventListener('click', () => { if (Store.profiles.length > 0) UI.showHome(); });
        UI.els.searchInput.addEventListener('input', (e) => { Store.searchTerm = e.target.value; UI.renderProfiles(); });
        UI.els.btnMobileSearch.addEventListener('click', () => {
            UI.els.mobileSearchBar.classList.toggle('hidden');
            if (!UI.els.mobileSearchBar.classList.contains('hidden')) UI.els.mobileSearchInput.focus();
        });
        UI.els.mobileSearchInput.addEventListener('input', (e) => {
            Store.searchTerm = e.target.value;
            UI.els.searchInput.value = e.target.value;
            UI.renderProfiles();
        });
        UI.els.sort.addEventListener('change', (e) => { Store.sortMode = e.target.value; UI.renderProfiles(); });
        UI.els.mediaSort.addEventListener('change', (e) => { Store.mediaSortMode = e.target.value; UI.renderMedia(); });

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('bg-white/10'));
                e.target.classList.add('bg-white/10');
                Store.mediaFilter = e.target.dataset.filter;
                UI.renderMedia();
            });
        });

        UI.els.dateFrom.addEventListener('change', (e) => {
            Store.dateFrom = e.target.value ? new Date(e.target.value + 'T00:00:00').getTime() : null;
            UI.renderMedia();
        });
        UI.els.dateTo.addEventListener('change', (e) => {
            Store.dateTo = e.target.value ? new Date(e.target.value + 'T23:59:59').getTime() : null;
            UI.renderMedia();
        });

        UI.els.btnFiltersToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            UI.toggleFiltersPanel();
        });
        UI.els.filtersPanel.addEventListener('click', (e) => e.stopPropagation());
        document.addEventListener('click', () => UI.closeFiltersPanel());
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') UI.closeFiltersPanel(); });
        UI.els.btnClearFilters.addEventListener('click', () => {
            Store.mediaFilter = 'all';
            Store.dateFrom = null;
            Store.dateTo = null;
            UI.els.dateFrom.value = '';
            UI.els.dateTo.value = '';
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.remove('bg-white/10');
                if (b.dataset.filter === 'all') b.classList.add('bg-white/10');
            });
            UI.renderMedia();
            UI.closeFiltersPanel();
        });

        ConfirmDialog.init();
        PairingPanel.init();
        MobilePromo.init();

        let scrollBtnGoesUp = true;
        const updateScrollBtn = () => {
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            if (scrollable <= 300) {
                UI.els.btnTop.classList.add('opacity-0', 'pointer-events-none');
                return;
            }
            UI.els.btnTop.classList.remove('opacity-0', 'pointer-events-none');
            scrollBtnGoesUp = window.scrollY > 300;
            UI.els.btnTopIcon.classList.toggle('rotate-180', !scrollBtnGoesUp);
        };
        window.addEventListener('scroll', updateScrollBtn);
        window.addEventListener('resize', updateScrollBtn);
        updateScrollBtn();
        UI.els.btnTop.addEventListener('click', () => {
            if (scrollBtnGoesUp) window.scrollTo({ top: 0, behavior: 'smooth' });
            else window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
        });

        document.getElementById('lang-select').addEventListener('change', (e) => {
            const val = e.target.value;
            if (val === 'auto') localStorage.removeItem('fg_lang');
            else localStorage.setItem('fg_lang', val);
            window.location.reload();
        });

        document.getElementById('layout-select').addEventListener('change', (e) => {
            Store.displayMode = e.target.value;
            localStorage.setItem('fg_display_mode', Store.displayMode);
            if (Store.profiles.length > 0) UI.renderProfiles();
        });

        document.getElementById('anim-toggle').addEventListener('change', (e) => {
            Store.animatedThumbs = e.target.checked;
            localStorage.setItem('fg_animated_thumbs', Store.animatedThumbs);
            if (Store.currentProfile) UI.renderMedia();
        });

        document.getElementById('perf-mode-toggle').addEventListener('change', (e) => {
            Store.perfMode = e.target.checked;
            localStorage.setItem('fg_perf_mode', Store.perfMode);
            document.documentElement.classList.toggle('perf-mode', Store.perfMode);
            syncAnimToggleVisual();
            if (Store.currentProfile) UI.renderMedia();
        });

        document.getElementById('btn-disconnect').addEventListener('click', () => {
            ConfirmDialog.show(Lang.t('confirmClearAllMsg'), async () => {
                try { await DB.clearAll(); } catch (e) { console.error('Erro ao limpar IndexedDB', e); }
                try { localStorage.clear(); } catch (e) { console.error('Erro ao limpar localStorage', e); }
                try {
                    const token = sessionStorage.getItem('fg_remote_token');
                    sessionStorage.clear();
                    if (token && Store.isRemote) sessionStorage.setItem('fg_remote_token', token);
                } catch (e) { }
                if ('caches' in window) {
                    try {
                        const keys = await caches.keys();
                        await Promise.all(keys.map(k => caches.delete(k)));
                    } catch (e) { console.error('Erro ao limpar caches', e); }
                }
                if ('serviceWorker' in navigator) {
                    try {
                        const regs = await navigator.serviceWorker.getRegistrations();
                        await Promise.all(regs.map(r => r.unregister()));
                    } catch (e) { console.error('Erro ao remover service worker', e); }
                }
                window.location.reload();
            });
        });

        try {
            const favs = await DB.getFavorites();
            Store.favorites = new Set(favs);
        } catch (e) { console.error('Erro ao carregar favoritos salvos', e); }

        if (Store.isRemote) {
            await this.connectRemote(wantsPairing);
            return;
        }

        if (!window.showDirectoryPicker) {
            await this.showUnsupportedSplash();
            return;
        }

        try {
            const handles = await DB.getHandles();
            if (handles && handles.length > 0) {
                Store.rootHandles = handles;
                document.getElementById('btn-splash-load').classList.remove('hidden');
                document.getElementById('splash-load-text').textContent = Lang.t('splashLoadPrev', { count: handles.length });
            }
        } catch (e) { console.error('Erro ao carregar pastas salvas', e); }
    },

    async showUnsupportedSplash(textKey) {
        ['splash-desc', 'splash-disclaimer', 'btn-splash-select'].forEach(id => document.getElementById(id).classList.add('hidden'));
        const box = document.getElementById('splash-unsupported');
        const text = document.getElementById('splash-unsupported-text');
        box.classList.remove('hidden');
        box.classList.add('flex');
        text.textContent = Lang.t(textKey || 'splashNoPicker');
        if (textKey || window.location.protocol !== 'http:') return;
        try {
            const res = await fetch('api/list', { cache: 'no-store' });
            if (res.status === 401) text.textContent = Lang.t('splashMissingToken');
        } catch (e) { console.error('Erro ao verificar o servidor local', e); }
    },

    applyRemoteState(data) {
        Store.remoteRoots = data.roots || [];
        Store.canManage = !!data.manage;
    },

    async connectRemote(showPairing) {
        UI.showLoading(Lang.t('loadingText'));
        UI.toggleSettings(false);
        try {
            this.applyRemoteState(await RemoteFS.request('roots'));
            Store.clearObjectURLs();
            Store.profiles = [];
            let profiles = [];
            let failedCount = 0;
            let totalFolderCount = 0;
            for (const root of Store.remoteRoots) {
                if (!root.available) { failedCount++; continue; }
                const prefix = Store.remoteRoots.length > 1 ? `${root.name}: ` : '';
                try {
                    const found = await FS.analyzeProfiles(new RemoteDirectoryHandle(root.name, String(root.id)), (msg) => {
                        UI.els.loadingText.textContent = prefix + msg;
                    }, (count) => {
                        totalFolderCount += count;
                        UI.updateLoadingWarning(totalFolderCount);
                    });
                    profiles = profiles.concat(found);
                } catch (e) { console.error('Erro ao ler pasta compartilhada', root.name, e); failedCount++; }
            }
            Store.profiles = profiles;
            await Store.migrateRemoteFavorites();
            if (failedCount > 0) showNotif(Lang.t('errSomeFoldersFailed', { count: failedCount }));

            if (Store.profiles.length > 0) {
                UI.showHome();
                this.updateSettingsFolderList();
            } else {
                showNotif(Lang.t('errNoFolders'));
                UI.els.loading.classList.add('hidden');
                UI.els.splash.classList.remove('hidden');
                if (Store.canManage) this.showManageSplash();
                else if (!window.showDirectoryPicker) this.showUnsupportedSplash('errNoFolders');
            }
            if (showPairing && Store.remoteShareUrl) PairingPanel.show(Store.remoteShareUrl);
        } catch (e) {
            console.error('Erro ao conectar ao servidor local', e);
            showNotif(Lang.t('errRemoteConnect'));
            UI.els.loading.classList.add('hidden');
            UI.els.splash.classList.remove('hidden');
            if (!window.showDirectoryPicker) this.showUnsupportedSplash();
        }
    },

    showManageSplash() {
        const desc = document.getElementById('splash-desc');
        desc.dataset.i18n = 'splashRemoteEmpty';
        desc.textContent = Lang.t('splashRemoteEmpty');
        const button = document.getElementById('btn-splash-select');
        button.dataset.i18n = 'remoteAddFolder';
        button.textContent = Lang.t('remoteAddFolder');
        document.getElementById('splash-disclaimer').classList.add('hidden');
    },

    async addRemoteFolder() {
        if (this.addingFolder) return;
        this.addingFolder = true;
        UI.toggleSettings(false);
        showNotif(Lang.t('msgPickOnComputer'));
        try {
            const data = await RemoteFS.request('roots/add', 'POST');
            if (!data.dialog) showNotif(Lang.t('errFolderDialog'));
            else if (data.duplicate) showNotif(Lang.t('msgFolderDuplicate'));
            else if (data.added) {
                showNotif(Lang.t('msgFolderAdded'));
                await this.connectRemote(false);
            }
        } catch (e) {
            console.error('Erro ao adicionar pasta no servidor local', e);
            showNotif(Lang.t('errAddFolder'));
        } finally {
            this.addingFolder = false;
        }
    },

    async removeRemoteFolder(root) {
        try {
            await RemoteFS.request('roots/remove', 'POST', `&id=${encodeURIComponent(root.id)}`);
            await this.connectRemote(false);
        } catch (e) {
            console.error('Erro ao remover pasta do servidor local', e);
            showNotif(Lang.t('errRemoteConnect'));
        }
    },

    appendRemoteFolderList(list) {
        const canRemove = Store.canManage && Store.remoteRoots.length > 1;
        Store.remoteRoots.forEach((root) => {
            const item = document.createElement('div');
            item.className = 'flex items-center justify-between bg-darker border border-white/5 px-3 py-2 rounded-lg';
            const name = document.createElement('span');
            name.className = 'text-xs text-gray-300 font-medium truncate flex-1 pr-2';
            name.textContent = root.available ? root.name : `${root.name} (${Lang.t('remoteUnavailable')})`;
            name.title = root.path || root.name;
            item.appendChild(name);
            if (canRemove) {
                const button = document.createElement('button');
                button.className = 'text-red-400 hover:text-red-300 p-1 flex-shrink-0';
                button.title = Lang.t('remoteRemoveFolder');
                button.setAttribute('aria-label', Lang.t('remoteRemoveFolder'));
                button.innerHTML = `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>`;
                button.onclick = () => this.removeRemoteFolder(root);
                item.appendChild(button);
            }
            list.appendChild(item);
        });
        if (!Store.canManage) return;
        const add = document.createElement('button');
        add.className = 'w-full border border-dashed border-white/15 hover:border-accent/60 text-accent rounded-lg px-3 py-2 text-xs font-semibold transition-colors';
        add.textContent = `+ ${Lang.t('remoteAddFolder')}`;
        add.onclick = () => this.addRemoteFolder();
        list.appendChild(add);
    },

    updateSettingsFolderList() {
        const list = document.getElementById('settings-folders-list');
        list.innerHTML = '';
        const mobileBlock = document.getElementById('settings-mobile-access-block');
        if (mobileBlock) mobileBlock.classList.toggle('hidden', Store.isRemote);
        if (Store.isRemote) {
            const row = document.createElement('div');
            row.className = 'flex items-center justify-between bg-darker border border-white/5 px-3 py-2 rounded-lg';
            row.innerHTML = `
                <span class="text-xs text-gray-300 font-medium truncate flex-1 pr-2">${Lang.t('remoteConnectedLabel')}</span>
                <button class="text-accent hover:text-white p-1 flex-shrink-0 text-xs font-semibold whitespace-nowrap">${Lang.t('remoteShowQr')}</button>`;
            row.querySelector('button').onclick = () => PairingPanel.show(Store.remoteShareUrl);
            list.appendChild(row);
            this.appendRemoteFolderList(list);
            return;
        }
        if (Store.rootHandles.length === 0) {
            list.innerHTML = `<span class="text-xs text-gray-500">Nenhuma pasta</span>`;
            return;
        }
        Store.rootHandles.forEach((handle, index) => {
            const item = document.createElement('div');
            item.className = 'flex items-center justify-between bg-darker border border-white/5 px-3 py-2 rounded-lg';
            item.innerHTML = `
                <span class="text-xs text-gray-300 font-medium truncate flex-1 pr-2">${handle.name}</span>
                <button class="text-red-400 hover:text-red-300 p-1 flex-shrink-0" title="Remover pasta">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>`;
            item.querySelector('button').onclick = async () => {
                Store.rootHandles.splice(index, 1);
                await DB.saveHandles(Store.rootHandles);
                if (Store.rootHandles.length === 0) window.location.reload();
                else await this.processAllFolders();
            };
            list.appendChild(item);
        });
    },

    async loadExistingFolders() {
        if (Store.rootHandles.length === 0) return;
        let anyGranted = false;
        for (let i = 0; i < Store.rootHandles.length; i++) {
            const hasPerm = await FS.verifyPermission(Store.rootHandles[i]);
            if (hasPerm) anyGranted = true;
        }
        if (!anyGranted) {
            showNotif(Lang.t('errPerm'));
            document.getElementById('btn-splash-load').classList.add('hidden');
            return;
        }
        await this.processAllFolders();
    },

    async handleFolderSelection(isFirstLoad = false) {
        if (Store.isRemote) return this.addRemoteFolder();
        const dirHandle = await FS.selectDirectory();
        if (!dirHandle) return;

        for (const h of Store.rootHandles) {
            try {
                if (await h.isSameEntry(dirHandle)) {
                    showNotif(Lang.t('msgFolderDuplicate'));
                    return;
                }
            } catch (e) { console.error('Erro ao comparar pastas', e); }
        }

        Store.rootHandles.push(dirHandle);
        await DB.saveHandles(Store.rootHandles);
        showNotif(Lang.t('msgFolderAdded'));
        await this.processAllFolders();
    },

    async syncFolder() {
        if (Store.isRemote) {
            await this.connectRemote(false);
            return showNotif(Lang.t('msgSyncSuccess'));
        }
        if (Store.rootHandles.length === 0) return;
        await this.processAllFolders();
        showNotif(Lang.t('msgSyncSuccess'));
    },

    async processAllFolders() {
        UI.showLoading(Lang.t('loadingText'));
        UI.toggleSettings(false);
        Store.clearObjectURLs();
        Store.profiles = [];

        try {
            let validHandles = [];
            let failedCount = 0;
            let totalFolderCount = 0;
            for (const handle of Store.rootHandles) {
                try {
                    const hasPerm = await FS.verifyPermission(handle);
                    if (!hasPerm) { failedCount++; continue; }
                    const subProfiles = await FS.analyzeProfiles(handle, (msg) => {
                        UI.els.loadingText.textContent = `${handle.name}: ${msg}`;
                    }, (count) => {
                        totalFolderCount += count;
                        UI.updateLoadingWarning(totalFolderCount);
                    });
                    Store.profiles = Store.profiles.concat(subProfiles);
                    validHandles.push(handle);
                } catch (e) { console.error('Erro ao processar pasta', handle.name, e); failedCount++; }
            }

            Store.rootHandles = validHandles;
            await DB.saveHandles(Store.rootHandles);

            if (failedCount > 0) showNotif(Lang.t('errSomeFoldersFailed', { count: failedCount }));

            if (Store.profiles.length > 0) {
                UI.showHome();
                this.updateSettingsFolderList();
            } else {
                showNotif(Lang.t('errNoFolders'));
                UI.els.loading.classList.add('hidden');
                UI.els.splash.classList.remove('hidden');
            }
        } catch (error) {
            console.error('Erro geral ao processar pastas', error);
            showNotif(Lang.t('errFS'));
            UI.els.loading.classList.add('hidden');
            UI.els.splash.classList.remove('hidden');
        }
    }
};

window.addEventListener('DOMContentLoaded', () => App.init());