// data/tree.js — Тицяло: дерево екосистем
// Структура: Екосистема → Розділ → Інструмент → Програма → Функція → Картки
// Картки можуть з'являтися на будь-якому рівні гілки
// role: 'учень' | 'студент' | 'домогосподарка' | 'power_user'

const TREE = [

  // ═══════════════════════════════════════════
  // 🪟 WINDOWS
  // ═══════════════════════════════════════════
  {
    id: 'windows', label: 'Windows', icon: '🪟', type: 'ecosystem',
    children: [

      {
        id: 'win-os', label: 'ОС (Фундамент)', type: 'section',
        children: [
          { id: 'win-explorer',   label: 'Провідник (Windows Explorer)',         type: 'program', cards: [] },
          { id: 'win-taskbar',    label: 'Панель завдань / Меню «Пуск»',          type: 'program', cards: [] },
          { id: 'win-snap',       label: 'Snap Layouts',                          type: 'program', cards: [] },
          { id: 'win-settings',   label: 'Параметри Win+I',                       type: 'program', cards: [] },
          { id: 'win-defender',   label: 'Windows Defender',                      type: 'program', cards: [] },
          { id: 'win-taskmgr',    label: 'Диспетчер завдань Ctrl+Shift+Esc',      type: 'program', cards: [] },
          { id: 'win-clipboard',  label: 'Буфер обміну Win+V',                    type: 'program', cards: [] },
        ]
      },

      {
        id: 'win-builtin', label: 'Вбудовані програми', type: 'section',
        children: [
          { id: 'win-edge',       label: 'Microsoft Edge',                        type: 'program', cards: [] },
          { id: 'win-snipping',   label: 'Засіб захоплення Win+Shift+S',          type: 'program', cards: [] },
          { id: 'win-notepad',    label: 'Notepad',                               type: 'program', cards: [] },
          { id: 'win-paint',      label: 'Paint',                                 type: 'program', cards: [] },
          { id: 'win-photos',     label: 'Фотографії (Microsoft Photos)',          type: 'program', cards: [] },
          { id: 'win-calc',       label: 'Калькулятор',                           type: 'program', cards: [] },
          { id: 'win-clock',      label: 'Годинник',                              type: 'program', cards: [] },
          { id: 'win-recorder',   label: 'Звукозапис',                            type: 'program', cards: [] },
          { id: 'win-mediaplayer',label: 'Media Player',                          type: 'program', cards: [] },
        ]
      },

      {
        id: 'win-chrome', label: 'Google Chrome', type: 'section',
        children: [

          {
            id: 'win-google-eco', label: 'Екосистема Google', type: 'tool',
            children: [
              {
                id: 'gmail', label: 'Gmail', type: 'program',
                children: [
                  { id: 'gmail-search',  label: 'Оператори пошуку',    type: 'function' },
                  { id: 'gmail-hotkeys', label: 'Гарячі клавіші',      type: 'function' },
                  { id: 'gmail-format',  label: 'Форматування тексту', type: 'function' },
                  { id: 'gmail-filters', label: 'Фільтри (правила)',    type: 'function' },
                  { id: 'gmail-gas',     label: 'Google Apps Script',  type: 'function' },
                ]
              },
              { id: 'gdrive',      label: 'Google Диск',           type: 'program', cards: [] },
              { id: 'gdocs',       label: 'Google Документи',      type: 'program', cards: [] },
              { id: 'gsheets',     label: 'Google Таблиці',        type: 'program', cards: [] },
              { id: 'gslides',     label: 'Google Презентації',    type: 'program', cards: [] },
              { id: 'gcalendar',   label: 'Google Календар',       type: 'program', cards: [] },
              { id: 'gkeep',       label: 'Google Keep',           type: 'program', cards: [] },
              { id: 'gtranslate',  label: 'Google Перекладач',     type: 'program', cards: [] },
            ]
          },

          {
            id: 'win-pwa', label: 'PWA-додатки', type: 'tool',
            children: [
              { id: 'pwa-youtube',  label: 'YouTube',       type: 'program', cards: [] },
              { id: 'pwa-telegram', label: 'Telegram Web',  type: 'program', cards: [] },
              { id: 'pwa-notion',   label: 'Notion',        type: 'program', cards: [] },
              { id: 'pwa-canva',    label: 'Canva',         type: 'program', cards: [] },
              { id: 'pwa-spotify',  label: 'Spotify',       type: 'program', cards: [] },
            ]
          },

          {
            id: 'win-extensions', label: 'Розширення Chrome', type: 'tool',
            children: [
              { id: 'ext-ublock',       label: 'uBlock Origin',                    type: 'program', cards: [] },
              { id: 'ext-languagetool', label: 'LanguageTool',                     type: 'program', cards: [] },
              { id: 'ext-savedrive',    label: 'Save to Google Drive / SingleFile', type: 'program', cards: [] },
              { id: 'ext-passwords',    label: 'Менеджер паролів Google',           type: 'program', cards: [] },
              { id: 'ext-profiles',     label: 'Профілі користувачів',             type: 'program', cards: [] },
              { id: 'ext-devtools',     label: 'DevTools F12',                     type: 'program', cards: [] },
            ]
          },

        ]
      },

      {
        id: 'win-clusters', label: 'Кластери за ролями', type: 'section',
        children: [
          {
            id: 'win-cl-uchenj', label: 'Учень', type: 'cluster', role: 'учень',
            children: [
              { id: 'wcu-zoom',      label: 'Zoom',                            type: 'program', role: 'учень', cards: [] },
              { id: 'wcu-telegram',  label: 'Telegram Desktop',                type: 'program', role: 'учень', cards: [] },
              { id: 'wcu-viber',     label: 'Viber',                           type: 'program', role: 'учень', cards: [] },
              { id: 'wcu-discord',   label: 'Discord',                         type: 'program', role: 'учень', cards: [] },
              { id: 'wcu-gdocs',     label: 'Google Документи / Презентації',  type: 'program', role: 'учень', cards: [] },
              { id: 'wcu-canva',     label: 'Canva',                           type: 'program', role: 'учень', cards: [] },
              { id: 'wcu-deepl',     label: 'DeepL / Google Перекладач',       type: 'program', role: 'учень', cards: [] },
              { id: 'wcu-geogebra',  label: 'GeoGebra',                        type: 'program', role: 'учень', cards: [] },
              { id: 'wcu-7zip',      label: '7-Zip',                           type: 'program', role: 'учень', cards: [] },
            ]
          },
          {
            id: 'win-cl-student', label: 'Студент', type: 'cluster', role: 'студент',
            children: [
              { id: 'wcs-office',    label: 'Microsoft Office / OnlyOffice',   type: 'program', role: 'студент', cards: [] },
              { id: 'wcs-pdf24',     label: 'PDF24 / Adobe Acrobat Reader',    type: 'program', role: 'студент', cards: [] },
              { id: 'wcs-zotero',    label: 'Zotero / Mendeley',               type: 'program', role: 'студент', cards: [] },
              { id: 'wcs-notion',    label: 'Notion / Obsidian',               type: 'program', role: 'студент', cards: [] },
              { id: 'wcs-gcalendar', label: 'Google Календар',                 type: 'program', role: 'студент', cards: [] },
              { id: 'wcs-telegram',  label: 'Telegram Desktop',                type: 'program', role: 'студент', cards: [] },
              { id: 'wcs-teams',     label: 'Teams / Zoom / Meet',             type: 'program', role: 'студент', cards: [] },
              { id: 'wcs-vlc',       label: 'VLC Media Player',                type: 'program', role: 'студент', cards: [] },
            ]
          },
          {
            id: 'win-cl-homo', label: 'Домогосподарка', type: 'cluster', role: 'домогосподарка',
            children: [
              { id: 'wch-gkeep',     label: 'Google Keep',                     type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'wch-gcalendar', label: 'Google Календар',                 type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'wch-privat24',  label: 'Приват24 / Monobank',             type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'wch-portmone',  label: 'Portmone / EasyPay',              type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'wch-gsheets',   label: 'Google Таблиці',                  type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'wch-diia',      label: 'Дія',                             type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'wch-gphotos',   label: 'Google Фото',                     type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'wch-vlc',       label: 'VLC Media Player',                type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'wch-viber',     label: 'Viber / Telegram Desktop',        type: 'program', role: 'домогосподарка', cards: [] },
            ]
          },
          {
            id: 'win-cl-power', label: 'Power User', type: 'cluster', role: 'power_user',
            children: [
              { id: 'wcp-everything',  label: 'Everything',                      type: 'program', role: 'power_user', cards: [] },
              { id: 'wcp-totalcmd',    label: 'Total Commander',                 type: 'program', role: 'power_user', cards: [] },
              { id: 'wcp-powertoys',   label: 'Microsoft PowerToys',             type: 'program', role: 'power_user', cards: [] },
              { id: 'wcp-wiztree',     label: 'WizTree / TreeSize Free',         type: 'program', role: 'power_user', cards: [] },
              { id: 'wcp-revo',        label: 'Revo Uninstaller',                type: 'program', role: 'power_user', cards: [] },
              { id: 'wcp-terminal',    label: 'Windows Terminal (PowerShell/CMD)', type: 'program', role: 'power_user', cards: [] },
              { id: 'wcp-winget',      label: 'WinGet',                          type: 'program', role: 'power_user', cards: [] },
              { id: 'wcp-ahk',         label: 'AutoHotkey',                      type: 'program', role: 'power_user', cards: [] },
              { id: 'wcp-vscode',      label: 'VS Code / Notepad++',             type: 'program', role: 'power_user', cards: [] },
              { id: 'wcp-bitwarden',   label: 'Bitwarden / KeePassXC',           type: 'program', role: 'power_user', cards: [] },
              { id: 'wcp-wireguard',   label: 'WireGuard / OpenVPN',             type: 'program', role: 'power_user', cards: [] },
              { id: 'wcp-macrium',     label: 'Macrium Reflect / Veeam Agent',   type: 'program', role: 'power_user', cards: [] },
              { id: 'wcp-hyperv',      label: 'Hyper-V / VirtualBox / WSL2',     type: 'program', role: 'power_user', cards: [] },
            ]
          },
        ]
      },

    ]
  },

  // ═══════════════════════════════════════════
  // 🐧 LINUX
  // ═══════════════════════════════════════════
  {
    id: 'linux', label: 'Linux', icon: '🐧', type: 'ecosystem',
    children: [

      {
        id: 'lin-os', label: 'ОС (Фундамент)', type: 'section',
        children: [
          { id: 'lin-kernel',      label: 'Ядро Linux (Kernel)',                  type: 'program', cards: [] },
          { id: 'lin-distro',      label: 'Дистрибутив (Mint / Ubuntu / Fedora)', type: 'program', cards: [] },
          { id: 'lin-de',          label: 'Графічне середовище (GNOME / KDE / Cinnamon)', type: 'program', cards: [] },
          { id: 'lin-filemanager', label: 'Файловий менеджер (Nautilus / Dolphin / Nemo)', type: 'program', cards: [] },
          { id: 'lin-terminal',    label: 'Термінал (Bash/Zsh) + пакетні менеджери', type: 'program', cards: [] },
          { id: 'lin-permissions', label: 'Права (sudo) та оновлення',            type: 'program', cards: [] },
        ]
      },

      {
        id: 'lin-builtin', label: 'Вбудовані програми', type: 'section',
        children: [
          { id: 'lin-firefox',     label: 'Firefox / Falkon / Epiphany',          type: 'program', cards: [] },
          { id: 'lin-screenshot',  label: 'Знімки екрана (Spectacle / GNOME)',    type: 'program', cards: [] },
          { id: 'lin-editor',      label: 'Текстовий редактор (Kate / gedit / Xed)', type: 'program', cards: [] },
          { id: 'lin-viewer',      label: 'Переглядач зображень / PDF (Gwenview / Okular)', type: 'program', cards: [] },
          { id: 'lin-sysmon',      label: 'Системний монітор',                    type: 'program', cards: [] },
          { id: 'lin-utils',       label: 'Калькулятор / Годинник / Архіватор / Центр ПЗ', type: 'program', cards: [] },
        ]
      },

      {
        id: 'lin-chrome', label: 'Google Chrome', type: 'section',
        children: [

          {
            id: 'lin-chrome-install', label: 'Встановлення та синхронізація', type: 'tool',
            cards: []
          },

          {
            id: 'lin-google-eco', label: 'Екосистема Google', type: 'tool',
            children: [
              {
                id: 'lin-gmail', label: 'Gmail', type: 'program',
                ref: 'gmail',
                children: [
                  { id: 'lin-gmail-search',  label: 'Оператори пошуку',    type: 'function', ref: 'gmail-search',  cards: [] },
                  { id: 'lin-gmail-hotkeys', label: 'Гарячі клавіші',      type: 'function', ref: 'gmail-hotkeys', cards: [] },
                  { id: 'lin-gmail-format',  label: 'Форматування тексту', type: 'function', ref: 'gmail-format',  cards: [] },
                  { id: 'lin-gmail-filters', label: 'Фільтри (правила)',    type: 'function', ref: 'gmail-filters', cards: [] },
                  { id: 'lin-gmail-gas',     label: 'Google Apps Script',  type: 'function', ref: 'gmail-gas',     cards: [] },
                ]
              },
              { id: 'lin-gdrive',    label: 'Google Диск',        type: 'program', cards: [] },
              { id: 'lin-gdocs',     label: 'Google Документи',   type: 'program', cards: [] },
              { id: 'lin-gsheets',   label: 'Google Таблиці',     type: 'program', cards: [] },
              { id: 'lin-gslides',   label: 'Google Презентації', type: 'program', cards: [] },
              { id: 'lin-gcalendar', label: 'Google Календар',    type: 'program', cards: [] },
              { id: 'lin-gkeep',     label: 'Google Keep',        type: 'program', cards: [] },
            ]
          },

          {
            id: 'lin-pwa', label: 'PWA-додатки', type: 'tool',
            children: [
              { id: 'lin-pwa-youtube',  label: 'YouTube',      type: 'program', cards: [] },
              { id: 'lin-pwa-chat',     label: 'Google Chat',  type: 'program', cards: [] },
              { id: 'lin-pwa-notion',   label: 'Notion',       type: 'program', cards: [] },
              { id: 'lin-pwa-canva',    label: 'Canva',        type: 'program', cards: [] },
              { id: 'lin-pwa-spotify',  label: 'Spotify',      type: 'program', cards: [] },
            ]
          },

          {
            id: 'lin-extensions', label: 'Розширення та DevTools', type: 'tool',
            children: [
              { id: 'lin-ext-ublock',       label: 'uBlock Origin',         type: 'program', cards: [] },
              { id: 'lin-ext-languagetool', label: 'LanguageTool',          type: 'program', cards: [] },
              { id: 'lin-ext-bitwarden',    label: 'Bitwarden',             type: 'program', cards: [] },
              { id: 'lin-ext-singlefile',   label: 'SingleFile',            type: 'program', cards: [] },
              { id: 'lin-ext-devtools',     label: 'DevTools Ctrl+Shift+I', type: 'program', cards: [] },
            ]
          },

        ]
      },

      {
        id: 'lin-clusters', label: 'Кластери за ролями', type: 'section',
        children: [
          {
            id: 'lin-cl-uchenj', label: 'Учень', type: 'cluster', role: 'учень',
            children: [
              { id: 'lcu-telegram',  label: 'Telegram Desktop / Viber',           type: 'program', role: 'учень', cards: [] },
              { id: 'lcu-zoom',      label: 'Zoom',                               type: 'program', role: 'учень', cards: [] },
              { id: 'lcu-discord',   label: 'Discord',                            type: 'program', role: 'учень', cards: [] },
              { id: 'lcu-gdocs',     label: 'Google Документи / LibreOffice',     type: 'program', role: 'учень', cards: [] },
              { id: 'lcu-canva',     label: 'Canva / GIMP / Krita',               type: 'program', role: 'учень', cards: [] },
              { id: 'lcu-geogebra',  label: 'GeoGebra',                           type: 'program', role: 'учень', cards: [] },
              { id: 'lcu-deepl',     label: 'DeepL / Google Перекладач',          type: 'program', role: 'учень', cards: [] },
            ]
          },
          {
            id: 'lin-cl-student', label: 'Студент', type: 'cluster', role: 'студент',
            children: [
              { id: 'lcs-libreoffice', label: 'LibreOffice / OnlyOffice Desktop', type: 'program', role: 'студент', cards: [] },
              { id: 'lcs-okular',      label: 'Okular / Evince',                  type: 'program', role: 'студент', cards: [] },
              { id: 'lcs-pdfarranger', label: 'PDF Arranger / LibreOffice Draw',  type: 'program', role: 'студент', cards: [] },
              { id: 'lcs-zotero',      label: 'Zotero',                           type: 'program', role: 'студент', cards: [] },
              { id: 'lcs-obsidian',    label: 'Obsidian / Joplin',                type: 'program', role: 'студент', cards: [] },
              { id: 'lcs-notion',      label: 'Notion / Google Календар',         type: 'program', role: 'студент', cards: [] },
              { id: 'lcs-telegram',    label: 'Telegram Desktop',                 type: 'program', role: 'студент', cards: [] },
              { id: 'lcs-zoom',        label: 'Zoom / Jitsi / Meet',              type: 'program', role: 'студент', cards: [] },
              { id: 'lcs-vlc',         label: 'VLC Media Player',                 type: 'program', role: 'студент', cards: [] },
            ]
          },
          {
            id: 'lin-cl-homo', label: 'Домогосподарка', type: 'cluster', role: 'домогосподарка',
            children: [
              { id: 'lch-gkeep',     label: 'Google Keep / Nextcloud / Joplin',   type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'lch-gcalendar', label: 'Google Календар',                    type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'lch-privat24',  label: 'Приват24 / Monobank (Chrome)',        type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'lch-diia',      label: 'Дія (Chrome)',                        type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'lch-gsheets',   label: 'Google Таблиці / LibreOffice Calc',  type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'lch-gphotos',   label: 'Google Фото / digiKam / Shotwell',   type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'lch-vlc',       label: 'VLC / MPV',                          type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'lch-telegram',  label: 'Telegram Desktop / Signal',          type: 'program', role: 'домогосподарка', cards: [] },
            ]
          },
          {
            id: 'lin-cl-power', label: 'Power User', type: 'cluster', role: 'power_user',
            children: [
              { id: 'lcp-terminal',  label: 'Термінал (bash/zsh)',                type: 'program', role: 'power_user', cards: [] },
              { id: 'lcp-tmux',      label: 'tmux / ssh / cron / systemd',        type: 'program', role: 'power_user', cards: [] },
              { id: 'lcp-pkgmgr',    label: 'apt / dnf / pacman / flatpak',       type: 'program', role: 'power_user', cards: [] },
              { id: 'lcp-monitor',   label: 'htop / btop / fzf / ncdu',           type: 'program', role: 'power_user', cards: [] },
              { id: 'lcp-doublecmd', label: 'Double Commander / Midnight Commander', type: 'program', role: 'power_user', cards: [] },
              { id: 'lcp-vscode',    label: 'VS Code / Neovim / Kate',            type: 'program', role: 'power_user', cards: [] },
              { id: 'lcp-bitwarden', label: 'Bitwarden / KeePassXC',              type: 'program', role: 'power_user', cards: [] },
              { id: 'lcp-timeshift', label: 'Timeshift / BorgBackup / rsync',     type: 'program', role: 'power_user', cards: [] },
              { id: 'lcp-qemu',      label: 'QEMU / KVM (Virt-Manager) / Docker', type: 'program', role: 'power_user', cards: [] },
              { id: 'lcp-wine',      label: 'Wine / Bottles',                     type: 'program', role: 'power_user', cards: [] },
              { id: 'lcp-steam',     label: 'Steam (Proton) / Lutris',            type: 'program', role: 'power_user', cards: [] },
            ]
          },
        ]
      },

    ]
  },

  // ═══════════════════════════════════════════
  // 🤖 ANDROID
  // ═══════════════════════════════════════════
  {
    id: 'android', label: 'Android', icon: '🤖', type: 'ecosystem',
    children: [

      {
        id: 'and-os', label: 'ОС Android (Фундамент)', type: 'section',
        children: [
          { id: 'and-launcher',    label: 'Лаунчер / Панель сповіщень / Швидкі налаштування', type: 'program', cards: [] },
          { id: 'and-permissions', label: 'Диспетчер дозволів / Безпека / Конфіденційність',  type: 'program', cards: [] },
          { id: 'and-battery',     label: 'Батарея та керування пам\'яттю',                   type: 'program', cards: [] },
          { id: 'and-multitask',   label: 'Багатозадачність / Жести / Quick Share',           type: 'program', cards: [] },
        ]
      },

      {
        id: 'and-builtin', label: 'Вбудовані програми', type: 'section',
        children: [
          { id: 'and-phone',    label: 'Телефон / Повідомлення / Контакти',  type: 'program', cards: [] },
          { id: 'and-camera',   label: 'Камера / Галерея / Google Фото',     type: 'program', cards: [] },
          { id: 'and-files',    label: 'Файли (Files by Google)',             type: 'program', cards: [] },
          { id: 'and-clock',    label: 'Годинник / Калькулятор / Диктофон / Налаштування', type: 'program', cards: [] },
        ]
      },

      {
        id: 'and-chrome', label: 'Google Chrome', type: 'section',
        children: [
          { id: 'and-chrome-sync',  label: 'Синхронізація з акаунтом Google', type: 'tool', cards: [] },
          { id: 'and-pwa',          label: 'PWA / Ярлики сайтів',             type: 'tool', cards: [] },
          {
            id: 'and-chrome-tools', label: 'Вбудовані інструменти Chrome', type: 'tool',
            children: [
              { id: 'and-translate', label: 'Перекладач сторінок',                               type: 'program', cards: [] },
              { id: 'and-downloads', label: 'Завантаження / Безпечний перегляд / Дозволи',        type: 'program', cards: [] },
            ]
          },
        ]
      },

      {
        id: 'and-clusters', label: 'Кластери за ролями', type: 'section',
        children: [
          {
            id: 'and-cl-uchenj', label: 'Учень', type: 'cluster', role: 'учень',
            children: [
              { id: 'acu-telegram',  label: 'Telegram / Viber',                              type: 'program', role: 'учень', cards: [] },
              { id: 'acu-zoom',      label: 'Zoom / Google Meet',                            type: 'program', role: 'учень', cards: [] },
              { id: 'acu-discord',   label: 'Discord',                                       type: 'program', role: 'учень', cards: [] },
              { id: 'acu-gdocs',     label: 'Google Документи / Таблиці / Презентації',      type: 'program', role: 'учень', cards: [] },
              { id: 'acu-gdrive',    label: 'Google Диск / Фото',                            type: 'program', role: 'учень', cards: [] },
              { id: 'acu-youtube',   label: 'YouTube',                                       type: 'program', role: 'учень', cards: [] },
              { id: 'acu-translate', label: 'Google Перекладач / DeepL',                     type: 'program', role: 'учень', cards: [] },
              { id: 'acu-keep',      label: 'Google Keep',                                   type: 'program', role: 'учень', cards: [] },
            ]
          },
          {
            id: 'and-cl-student', label: 'Студент', type: 'cluster', role: 'студент',
            children: [
              { id: 'acs-gcalendar', label: 'Google Календар',                               type: 'program', role: 'студент', cards: [] },
              { id: 'acs-notion',    label: 'Notion / Obsidian / Keep',                      type: 'program', role: 'студент', cards: [] },
              { id: 'acs-gdrive',    label: 'Google Диск',                                   type: 'program', role: 'студент', cards: [] },
              { id: 'acs-pdfread',   label: 'Adobe / ReadEra / Librera',                     type: 'program', role: 'студент', cards: [] },
              { id: 'acs-gdocs',     label: 'Google Документи / Microsoft Office',           type: 'program', role: 'студент', cards: [] },
              { id: 'acs-telegram',  label: 'Telegram / Zoom / Meet / Teams',                type: 'program', role: 'студент', cards: [] },
              { id: 'acs-vlc',       label: 'Диктофон / VLC',                               type: 'program', role: 'студент', cards: [] },
            ]
          },
          {
            id: 'and-cl-homo', label: 'Домогосподарка', type: 'cluster', role: 'домогосподарка',
            children: [
              { id: 'ach-gkeep',     label: 'Google Keep',                                   type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'ach-gcalendar', label: 'Google Календар',                               type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'ach-privat24',  label: 'Приват24 / monobank / Portmone / EasyPay',      type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'ach-diia',      label: 'Дія',                                           type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'ach-gphotos',   label: 'Google Фото',                                   type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'ach-maps',      label: 'Google Карти / Waze',                           type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'ach-youtube',   label: 'YouTube / Music / Spotify',                     type: 'program', role: 'домогосподарка', cards: [] },
              { id: 'ach-viber',     label: 'Viber / Telegram / WhatsApp',                   type: 'program', role: 'домогосподарка', cards: [] },
            ]
          },
          {
            id: 'and-cl-power', label: 'Power User', type: 'cluster', role: 'power_user',
            children: [
              { id: 'acp-mixplorer',  label: 'MiXplorer / Solid Explorer / ZArchiver',       type: 'program', role: 'power_user', cards: [] },
              { id: 'acp-launcher',   label: 'Nova Launcher / Lawnchair',                    type: 'program', role: 'power_user', cards: [] },
              { id: 'acp-deviceinfo', label: 'Device Info HW / AccuBattery',                 type: 'program', role: 'power_user', cards: [] },
              { id: 'acp-macrodroid', label: 'MacroDroid / Tasker',                          type: 'program', role: 'power_user', cards: [] },
              { id: 'acp-termux',     label: 'Termux',                                       type: 'program', role: 'power_user', cards: [] },
              { id: 'acp-network',    label: 'Мережеві утиліти / WireGuard / OpenVPN',       type: 'program', role: 'power_user', cards: [] },
              { id: 'acp-bitwarden',  label: 'Bitwarden / KeePassDX',                        type: 'program', role: 'power_user', cards: [] },
              { id: 'acp-syncthing',  label: 'Syncthing / FolderSync',                       type: 'program', role: 'power_user', cards: [] },
              { id: 'acp-snapseed',   label: 'Snapseed / LR Mobile / CapCut / VN',          type: 'program', role: 'power_user', cards: [] },
              { id: 'acp-kdeconnect', label: 'KDE Connect',                                  type: 'program', role: 'power_user', cards: [] },
            ]
          },
        ]
      },

    ]
  },

];

// ───────────────────────────────────────────
// Схема вузла (довідково):
// {
//   id:       String   — унікальний slug
//   label:    String   — відображувана назва
//   icon:     String   — emoji (лише для екосистем)
//   type:     'ecosystem' | 'section' | 'tool' | 'cluster' | 'program' | 'function'
//   role:     'учень' | 'студент' | 'домогосподарка' | 'power_user'  (лише для cluster/program у кластері)
//   ref:      String   — id вузла з ідентичним контентом (для уникнення дублювання карток)
//   children: Array    — дочірні вузли
//   cards:    Array    — картки на цьому рівні (поки порожні)
// }
// ───────────────────────────────────────────

if (typeof module !== 'undefined') module.exports = TREE;
