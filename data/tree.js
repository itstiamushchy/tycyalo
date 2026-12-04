// data/tree.js — Тицяло: дерево екосистем
// Структура: Екосистема → Розділ → Інструмент → Програма → Функція → Картки
// Картки можуть з'являтися на будь-якому рівні гілки
// role: 'novice' | 'студент' | 'домогосподарка' | 'просунутий'

const TREE = [

  // ═══════════════════════════════════════════
  // 🪟 WINDOWS
  // ═══════════════════════════════════════════
  {
    id: 'windows', label: 'Windows', icon: '🪟', type: 'ecosystem',
    children: [

      {
        id: 'win-os', label: 'ОС (Фундамент)', icon: '⚙️', type: 'section',
        children: [

          // ── Підгрупа 1: Оболонка ──────────────────────────────
          { id: 'win-shell', label: 'Оболонка (Shell / Навігація)', icon: '🖥️', type: 'tool',
            children: [
              { id: 'win-explorer', label: 'Провідник (Windows Explorer)', icon: '📁', type: 'program',
                children: [
                  { id: 'explorer-basics',   label: 'Базова навігація',      type: 'function', role: 'novice'  },
                  { id: 'explorer-files',    label: 'Файлові операції',      type: 'function', role: 'user'    },
                  { id: 'explorer-settings', label: 'Пошук і система',       type: 'function', role: 'skilled' },
                  { id: 'explorer-advanced', label: 'Автоматизація і межі',  type: 'function', role: 'pro'     },
                ]
              },
              { id: 'win-taskbar',       label: 'Панель завдань + Меню «Пуск»',      icon: '🗂️', type: 'program', cards: [] },
              { id: 'win-search',        label: 'Windows Search (Win+S)',             icon: '🔍', type: 'program', cards: [] },
              { id: 'win-snap',          label: 'Snap Layouts',                       icon: '⬛', type: 'program', cards: [] },
              { id: 'win-desktops',      label: 'Віртуальні робочі столи (Win+Tab)', icon: '🗃️', type: 'program', cards: [] },
              { id: 'win-notifications', label: 'Центр сповіщень (Win+N/A)',          icon: '🔔', type: 'program', cards: [] },
            ]
          },

          // ── Підгрупа 2: Системний контроль ───────────────────
          { id: 'win-sysctl', label: 'Системний контроль', icon: '🖥️', type: 'tool',
            children: [
              { id: 'win-settings',      label: 'Параметри (Win+I)',                  icon: '⚙️',  type: 'program', cards: [] },
              { id: 'win-taskmgr',       label: 'Диспетчер завдань (Ctrl+Shift+Esc)', icon: '📊',  type: 'program', cards: [] },
              { id: 'win-perfmon',       label: 'Монітор ресурсів / Perfmon',         icon: '📈',  type: 'program', cards: [] },
              { id: 'win-eventvwr',      label: 'Перегляд подій (eventvwr.msc)',       icon: '📋',  type: 'program', cards: [] },
              { id: 'win-taskscheduler', label: 'Планувальник завдань (taskschd.msc)', icon: '⏱️',  type: 'program', cards: [] },
              { id: 'win-sysinfo',       label: 'Відомості про систему (msinfo32)',    icon: '🖥️',  type: 'program', cards: [] },
              { id: 'win-compgmt',       label: 'Керування комп\'ютером (compmgmt)',   icon: '🗂️',  type: 'program', cards: [] },
            ]
          },

          // ── Підгрупа 3: Безпека та обслуговування ────────────
          { id: 'win-security', label: 'Безпека та обслуговування', icon: '🛡️', type: 'tool',
            children: [
              { id: 'win-defender',  label: 'Windows Defender + Firewall',          icon: '🛡️',  type: 'program', cards: [] },
              { id: 'win-update',    label: 'Windows Update',                       icon: '🔄',  type: 'program', cards: [] },
              { id: 'win-backup',    label: 'Відновлення системи / Backup',         icon: '💾',  type: 'program', cards: [] },
              { id: 'win-bitlocker', label: 'BitLocker + Windows Hello',            icon: '🔑',  type: 'program', cards: [] },
              { id: 'win-gpedit',    label: 'Редактор групової політики (gpedit)',   icon: '📜',  type: 'program', cards: [] },
              { id: 'win-msconfig',  label: 'Конфігурація системи (msconfig)',       icon: '🔧',  type: 'program', cards: [] },
            ]
          },

          // ── Підгрупа 4: Утиліти ОС ────────────────────────────
          { id: 'win-utils', label: 'Утиліти ОС', icon: '🔧', type: 'tool',
            children: [
              { id: 'win-clipboard',  label: 'Буфер обміну (Win+V)',                icon: '📋',  type: 'program', cards: [] },
              { id: 'win-powershell', label: 'PowerShell + CMD',                    icon: '💻',  type: 'program', cards: [] },
              { id: 'win-terminal',   label: 'Windows Terminal',                    icon: '⬛',  type: 'program', cards: [] },
              { id: 'win-regedit',    label: 'Редактор реєстру (regedit)',           icon: '🗝️',  type: 'program', cards: [] },
              { id: 'win-diskmgmt',   label: 'Керування дисками (diskmgmt.msc)',    icon: '💿',  type: 'program', cards: [] },
              { id: 'win-rdp',        label: 'Віддалений робочий стіл (mstsc)',     icon: '🖥️',  type: 'program', cards: [] },
              { id: 'win-services',   label: 'Служби (services.msc)',               icon: '⚙️',  type: 'program', cards: [] },
            ]
          },

          // ── Підгрупа 5: Про-інструменти ───────────────────────
          { id: 'win-pro', label: 'Про-інструменти', icon: '🔬', type: 'tool',
            children: [
              { id: 'win-devmgmt',      label: 'Диспетчер пристроїв (devmgmt.msc)',     icon: '🔌', type: 'program', cards: [] },
              { id: 'win-nettools',     label: 'Мережеві утиліти (netsh / netstat)',      icon: '🌐', type: 'program', cards: [] },
              { id: 'win-netconnect',   label: 'Мережеві підключення (ncpa.cpl)',         icon: '🔗', type: 'program', cards: [] },
              { id: 'win-sfc',          label: 'SFC + DISM (відновлення системи)',        icon: '🔧', type: 'program', cards: [] },
              { id: 'win-diskpart',     label: 'DiskPart (CLI дисків)',                   icon: '💿', type: 'program', cards: [] },
              { id: 'win-certmgr',      label: 'Менеджер сертифікатів (certmgr.msc)',     icon: '📜', type: 'program', cards: [] },
              { id: 'win-secpol',       label: 'Локальна політика безпеки (secpol.msc)', icon: '🔒', type: 'program', cards: [] },
              { id: 'win-wsl',          label: 'WSL (Windows Subsystem for Linux)',       icon: '🐧', type: 'program', cards: [] },
              { id: 'win-hyperv',       label: 'Hyper-V (вбудована віртуалізація)',       icon: '🖥️', type: 'program', cards: [] },
              { id: 'win-sandbox',      label: 'Windows Sandbox',                         icon: '📦', type: 'program', cards: [] },
              { id: 'win-sysinternals', label: 'Sysinternals Suite',                      icon: '🔬', type: 'program', cards: [] },
            ]
          },

        ]
      },

      {
        id: 'win-fs', label: 'Файлова система', icon: '📁', type: 'section',
        children: [
          { id: 'win-fs-basics', label: 'Структура і навігація', icon: '🗂️', type: 'tool',
            children: [
              { id: 'win-dirs',      label: 'Системні каталоги Windows',           icon: '📁', type: 'program', cards: [] },
              { id: 'win-envvars',   label: 'Змінні середовища (%PATH%, %TEMP%…)', icon: '📋', type: 'program', cards: [] },
              { id: 'win-filetypes', label: 'Розширення і асоціації файлів',        icon: '📄', type: 'program', cards: [] },
              { id: 'win-longpath',  label: 'Шляхи, іменування, обмеження',         icon: '🔤', type: 'program', cards: [] },
            ]
          },
          { id: 'win-fs-ntfs', label: 'NTFS-можливості', icon: '⚙️', type: 'tool',
            children: [
              { id: 'win-acl',   label: 'Права доступу (ACL / icacls)',            icon: '🔐', type: 'program', cards: [] },
              { id: 'win-links', label: 'Символічні посилання і Junction Points',  icon: '🔗', type: 'program', cards: [] },
              { id: 'win-vss',   label: 'Тіньові копії (VSS / Previous Versions)', icon: '🕐', type: 'program', cards: [] },
              { id: 'win-ads',   label: 'Alternate Data Streams (ADS)',             icon: '📎', type: 'program', cards: [] },
              { id: 'win-efs',   label: 'Шифрування EFS (Encrypting File System)', icon: '🔑', type: 'program', cards: [] },
            ]
          },
          { id: 'win-fs-network', label: 'Мережеві ресурси', icon: '🌐', type: 'tool',
            children: [
              { id: 'win-unc',       label: 'UNC-шляхи і SMB (\\\\server\\share)', icon: '🌐', type: 'program', cards: [] },
              { id: 'win-netdrives', label: 'Мережеві диски і підключення',         icon: '💾', type: 'program', cards: [] },
              { id: 'win-onedrive',  label: 'OneDrive і Files On-Demand',           icon: '☁️', type: 'program', cards: [] },
            ]
          },
        ]
      },

      {
        id: 'win-builtin', label: 'Вбудовані програми', icon: '📦', type: 'section',
        children: [
          { id: 'win-edge',       label: 'Microsoft Edge',                        icon: '🌐', type: 'program', cards: [] },
          { id: 'win-snipping',   label: 'Засіб захоплення Win+Shift+S',          icon: '✂️', type: 'program', cards: [] },
          { id: 'win-notepad',    label: 'Notepad',                               icon: '📝', type: 'program',
            children: [
              { id: 'notepad-basics',   label: 'Базові операції',       type: 'function', role: 'novice'  },
              { id: 'notepad-files',    label: 'Робота з файлами',      type: 'function', role: 'user'    },
              { id: 'notepad-settings', label: 'Параметри і навігація', type: 'function', role: 'skilled' },
              { id: 'notepad-advanced', label: 'Розширені можливості',  type: 'function', role: 'pro'     },
            ]
          },
          { id: 'win-paint',      label: 'Paint',                                 icon: '🎨', type: 'program', cards: [] },
          { id: 'win-photos',     label: 'Фотографії (Microsoft Photos)',          icon: '🖼️', type: 'program', cards: [] },
          { id: 'win-calc',       label: 'Калькулятор',                           icon: '🧮', type: 'program', cards: [] },
          { id: 'win-clock',      label: 'Годинник',                              icon: '⏰', type: 'program', cards: [] },
          { id: 'win-recorder',   label: 'Звукозапис',                            icon: '🎙️', type: 'program', cards: [] },
          { id: 'win-mediaplayer',label: 'Media Player',                          icon: '▶️', type: 'program', cards: [] },
        ]
      },

      {
        id: 'win-chrome', label: 'Google Chrome', icon: '🌐', type: 'section',
        children: [

          {
            id: 'win-google-eco', label: 'Екосистема Google', icon: '🔵', type: 'tool',
            children: [
              {
                id: 'gmail', label: 'Gmail', icon: '✉️', type: 'program',
                children: [
                  { id: 'gmail-search',  label: 'Оператори пошуку',    type: 'function' },
                  { id: 'gmail-hotkeys', label: 'Гарячі клавіші',      type: 'function' },
                  { id: 'gmail-format',  label: 'Форматування тексту', type: 'function' },
                  { id: 'gmail-filters', label: 'Фільтри (правила)',    type: 'function' },
                  { id: 'gmail-gas',     label: 'Google Apps Script',  type: 'function' },
                ]
              },
              { id: 'gdrive',      label: 'Google Диск',           icon: '☁️', type: 'program', cards: [] },
              { id: 'gdocs',       label: 'Google Документи',      icon: '📄', type: 'program', cards: [] },
              { id: 'gsheets',     label: 'Google Таблиці',        icon: '📊', type: 'program', cards: [] },
              { id: 'gslides',     label: 'Google Презентації',    icon: '🖥️', type: 'program', cards: [] },
              { id: 'gcalendar',   label: 'Google Календар',       icon: '📅', type: 'program', cards: [] },
              { id: 'gkeep',       label: 'Google Keep',           icon: '🗒️', type: 'program', cards: [] },
              { id: 'gtranslate',  label: 'Google Перекладач',     icon: '🌍', type: 'program', cards: [] },
            ]
          },

          {
            id: 'win-pwa', label: 'PWA-додатки', icon: '📱', type: 'tool',
            children: [
              { id: 'pwa-youtube',  label: 'YouTube',       icon: '📺', type: 'program', cards: [] },
              { id: 'pwa-telegram', label: 'Telegram Web',  icon: '✈️', type: 'program', cards: [] },
              { id: 'pwa-notion',   label: 'Notion',        icon: '📓', type: 'program', cards: [] },
              { id: 'pwa-canva',    label: 'Canva',         icon: '🎨', type: 'program', cards: [] },
              { id: 'pwa-spotify',  label: 'Spotify',       icon: '🎵', type: 'program', cards: [] },
            ]
          },

          {
            id: 'win-extensions', label: 'Розширення Chrome', icon: '🧩', type: 'tool',
            children: [
              { id: 'ext-ublock',       label: 'uBlock Origin',                    icon: '🚫', type: 'program', cards: [] },
              { id: 'ext-languagetool', label: 'LanguageTool',                     icon: '✍️', type: 'program', cards: [] },
              { id: 'ext-savedrive',    label: 'Save to Google Drive / SingleFile', icon: '💾', type: 'program', cards: [] },
              { id: 'ext-passwords',    label: 'Менеджер паролів Google',           icon: '🔑', type: 'program', cards: [] },
              { id: 'ext-profiles',     label: 'Профілі користувачів',             icon: '👤', type: 'program', cards: [] },
              { id: 'ext-devtools',     label: 'DevTools F12',                     icon: '🔧', type: 'program', cards: [] },
            ]
          },

        ]
      },

      {
        id: 'win-clusters', label: 'Toolkit', icon: '👥', type: 'section',
        children: [
          {
            id: 'win-cl-uchenj', label: 'Початківець', icon: '🎒', type: 'cluster', role: 'novice',
            children: [
              { id: 'wcu-zoom',      label: 'Zoom',                            icon: '📹', type: 'program', role: 'novice', cards: [] },
              { id: 'wcu-telegram',  label: 'Telegram Desktop',                icon: '✈️', type: 'program', role: 'novice', cards: [] },
              { id: 'wcu-viber',     label: 'Viber',                           icon: '💬', type: 'program', role: 'novice', cards: [] },
              { id: 'wcu-discord',   label: 'Discord',                         icon: '🎮', type: 'program', role: 'novice', cards: [] },
              { id: 'wcu-gdocs',     label: 'Google Документи / Презентації',  icon: '📄', type: 'program', role: 'novice', cards: [] },
              { id: 'wcu-canva',     label: 'Canva',                           icon: '🎨', type: 'program', role: 'novice', cards: [] },
              { id: 'wcu-deepl',     label: 'DeepL / Google Перекладач',       icon: '🌍', type: 'program', role: 'novice', cards: [] },
              { id: 'wcu-geogebra',  label: 'GeoGebra',                        icon: '📐', type: 'program', role: 'novice', cards: [] },
              { id: 'wcu-7zip',      label: '7-Zip',                           icon: '🗜️', type: 'program', role: 'novice', cards: [] },
            ]
          },
          {
            id: 'win-cl-student', label: 'Досвідчений', icon: '🎓', type: 'cluster', role: 'skilled',
            children: [
              { id: 'wcs-office',    label: 'Microsoft Office / OnlyOffice',   icon: '📝', type: 'program', role: 'skilled', cards: [] },
              { id: 'wcs-pdf24',     label: 'PDF24 / Adobe Acrobat Reader',    icon: '📕', type: 'program', role: 'skilled', cards: [] },
              { id: 'wcs-zotero',    label: 'Zotero / Mendeley',               icon: '📚', type: 'program', role: 'skilled', cards: [] },
              { id: 'wcs-notion',    label: 'Notion / Obsidian',               icon: '📓', type: 'program', role: 'skilled', cards: [] },
              { id: 'wcs-gcalendar', label: 'Google Календар',                 icon: '📅', type: 'program', role: 'skilled', cards: [] },
              { id: 'wcs-telegram',  label: 'Telegram Desktop',                icon: '✈️', type: 'program', role: 'skilled', cards: [] },
              { id: 'wcs-teams',     label: 'Teams / Zoom / Meet',             icon: '📹', type: 'program', role: 'skilled', cards: [] },
              { id: 'wcs-vlc',       label: 'VLC Media Player',                icon: '🎬', type: 'program', role: 'skilled', cards: [] },
            ]
          },
          {
            id: 'win-cl-homo', label: 'Користувач', icon: '🏠', type: 'cluster', role: 'user',
            children: [
              { id: 'wch-gkeep',     label: 'Google Keep',                     icon: '🗒️', type: 'program', role: 'user', cards: [] },
              { id: 'wch-gcalendar', label: 'Google Календар',                 icon: '📅', type: 'program', role: 'user', cards: [] },
              { id: 'wch-privat24',  label: 'Приват24 / Monobank',             icon: '💳', type: 'program', role: 'user', cards: [] },
              { id: 'wch-portmone',  label: 'Portmone / EasyPay',              icon: '💰', type: 'program', role: 'user', cards: [] },
              { id: 'wch-gsheets',   label: 'Google Таблиці',                  icon: '📊', type: 'program', role: 'user', cards: [] },
              { id: 'wch-diia',      label: 'Дія',                             icon: '🇺🇦', type: 'program', role: 'user', cards: [] },
              { id: 'wch-gphotos',   label: 'Google Фото',                     icon: '🖼️', type: 'program', role: 'user', cards: [] },
              { id: 'wch-vlc',       label: 'VLC Media Player',                icon: '▶️', type: 'program', role: 'user', cards: [] },
              { id: 'wch-viber',     label: 'Viber / Telegram Desktop',        icon: '💬', type: 'program', role: 'user', cards: [] },
            ]
          },
          {
            id: 'win-cl-power', label: 'Просунутий', icon: '⚡', type: 'cluster', role: 'pro',
            children: [
              { id: 'wcp-everything',  label: 'Everything',                      icon: '🔍', type: 'program', role: 'pro', cards: [] },
              { id: 'wcp-totalcmd',    label: 'Total Commander',                 icon: '📂', type: 'program', role: 'pro', cards: [] },
              { id: 'wcp-powertoys',   label: 'Microsoft PowerToys',             icon: '🛠️', type: 'program', role: 'pro', cards: [] },
              { id: 'wcp-wiztree',     label: 'WizTree / TreeSize Free',         icon: '🗂️', type: 'program', role: 'pro', cards: [] },
              { id: 'wcp-revo',        label: 'Revo Uninstaller',                icon: '🗑️', type: 'program', role: 'pro', cards: [] },
              { id: 'wcp-terminal',    label: 'Windows Terminal (PowerShell/CMD)', icon: '💻', type: 'program', role: 'pro', cards: [] },
              { id: 'wcp-winget',      label: 'WinGet',                          icon: '📦', type: 'program', role: 'pro', cards: [] },
              { id: 'wcp-ahk',         label: 'AutoHotkey',                      icon: '⌨️', type: 'program', role: 'pro', cards: [] },
              { id: 'wcp-vscode',      label: 'VS Code / Notepad++',             icon: '💻', type: 'program', role: 'pro', cards: [] },
              { id: 'wcp-bitwarden',   label: 'Bitwarden / KeePassXC',           icon: '🔑', type: 'program', role: 'pro', cards: [] },
              { id: 'wcp-wireguard',   label: 'WireGuard / OpenVPN',             icon: '🔐', type: 'program', role: 'pro', cards: [] },
              { id: 'wcp-macrium',     label: 'Macrium Reflect / Veeam Agent',   icon: '⏱️', type: 'program', role: 'pro', cards: [] },
              { id: 'wcp-hyperv',      label: 'Hyper-V / VirtualBox / WSL2',     icon: '🖥️', type: 'program', role: 'pro', cards: [] },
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
        id: 'lin-os', label: 'ОС (Фундамент)', icon: '⚙️', type: 'section',
        children: [
          { id: 'lin-kernel',      label: 'Ядро Linux (Kernel)',                  icon: '🐧', type: 'program', cards: [] },
          { id: 'lin-distro',      label: 'Дистрибутив (Mint / Ubuntu / Fedora)', icon: '📦', type: 'program', cards: [] },
          { id: 'lin-de',          label: 'Графічне середовище (GNOME / KDE / Cinnamon)', icon: '🖥️', type: 'program', cards: [] },
          { id: 'lin-filemanager', label: 'Файловий менеджер (Nautilus / Dolphin / Nemo)', icon: '📁', type: 'program', cards: [] },
          { id: 'lin-terminal',    label: 'Термінал (Bash/Zsh) + пакетні менеджери', icon: '💻', type: 'program', cards: [] },
          { id: 'lin-permissions', label: 'Права (sudo) та оновлення',            icon: '🔑', type: 'program', cards: [] },
        ]
      },

      {
        id: 'lin-builtin', label: 'Вбудовані програми', icon: '📦', type: 'section',
        children: [
          { id: 'lin-firefox',     label: 'Firefox / Falkon / Epiphany',          icon: '🦊', type: 'program', cards: [] },
          { id: 'lin-screenshot',  label: 'Знімки екрана (Spectacle / GNOME)',    icon: '✂️', type: 'program', cards: [] },
          { id: 'lin-editor',      label: 'Текстовий редактор (Kate / gedit / Xed)', icon: '📝', type: 'program', cards: [] },
          { id: 'lin-viewer',      label: 'Переглядач зображень / PDF (Gwenview / Okular)', icon: '👁️', type: 'program', cards: [] },
          { id: 'lin-sysmon',      label: 'Системний монітор',                    icon: '📊', type: 'program', cards: [] },
          { id: 'lin-utils',       label: 'Калькулятор / Годинник / Архіватор / Центр ПЗ', icon: '🧰', type: 'program', cards: [] },
        ]
      },

      {
        id: 'lin-chrome', label: 'Google Chrome', icon: '🌐', type: 'section',
        children: [

          {
            id: 'lin-chrome-install', label: 'Встановлення та синхронізація', icon: '🔄', type: 'tool',
            cards: []
          },

          {
            id: 'lin-google-eco', label: 'Екосистема Google', icon: '🔵', type: 'tool',
            children: [
              {
                id: 'lin-gmail', label: 'Gmail', icon: '✉️', type: 'program',
                ref: 'gmail',
                children: [
                  { id: 'lin-gmail-search',  label: 'Оператори пошуку',    type: 'function', ref: 'gmail-search',  cards: [] },
                  { id: 'lin-gmail-hotkeys', label: 'Гарячі клавіші',      type: 'function', ref: 'gmail-hotkeys', cards: [] },
                  { id: 'lin-gmail-format',  label: 'Форматування тексту', type: 'function', ref: 'gmail-format',  cards: [] },
                  { id: 'lin-gmail-filters', label: 'Фільтри (правила)',    type: 'function', ref: 'gmail-filters', cards: [] },
                  { id: 'lin-gmail-gas',     label: 'Google Apps Script',  type: 'function', ref: 'gmail-gas',     cards: [] },
                ]
              },
              { id: 'lin-gdrive',    label: 'Google Диск',        icon: '☁️', type: 'program', cards: [] },
              { id: 'lin-gdocs',     label: 'Google Документи',   icon: '📄', type: 'program', cards: [] },
              { id: 'lin-gsheets',   label: 'Google Таблиці',     icon: '📊', type: 'program', cards: [] },
              { id: 'lin-gslides',   label: 'Google Презентації', icon: '🖥️', type: 'program', cards: [] },
              { id: 'lin-gcalendar', label: 'Google Календар',    icon: '📅', type: 'program', cards: [] },
              { id: 'lin-gkeep',     label: 'Google Keep',        icon: '🗒️', type: 'program', cards: [] },
              { id: 'lin-gtranslate',label: 'Google Перекладач',  icon: '🌍', type: 'program', cards: [] },
            ]
          },

          {
            id: 'lin-pwa', label: 'PWA-додатки', icon: '📱', type: 'tool',
            children: [
              { id: 'lin-pwa-youtube',  label: 'YouTube',      icon: '📺', type: 'program', cards: [] },
              { id: 'lin-pwa-chat',     label: 'Google Chat',  icon: '💬', type: 'program', cards: [] },
              { id: 'lin-pwa-notion',   label: 'Notion',       icon: '📓', type: 'program', cards: [] },
              { id: 'lin-pwa-canva',    label: 'Canva',        icon: '🎨', type: 'program', cards: [] },
              { id: 'lin-pwa-spotify',  label: 'Spotify',      icon: '🎵', type: 'program', cards: [] },
            ]
          },

          {
            id: 'lin-extensions', label: 'Розширення та DevTools', icon: '🧩', type: 'tool',
            children: [
              { id: 'lin-ext-ublock',       label: 'uBlock Origin',         icon: '🚫', type: 'program', cards: [] },
              { id: 'lin-ext-languagetool', label: 'LanguageTool',          icon: '✍️', type: 'program', cards: [] },
              { id: 'lin-ext-bitwarden',    label: 'Bitwarden',             icon: '🔑', type: 'program', cards: [] },
              { id: 'lin-ext-singlefile',   label: 'SingleFile',            icon: '💾', type: 'program', cards: [] },
              { id: 'lin-ext-devtools',     label: 'DevTools Ctrl+Shift+I', icon: '🔧', type: 'program', cards: [] },
            ]
          },

        ]
      },

      {
        id: 'lin-clusters', label: 'Toolkit', icon: '👥', type: 'section',
        children: [
          {
            id: 'lin-cl-uchenj', label: 'Початківець', icon: '🎒', type: 'cluster', role: 'novice',
            children: [
              { id: 'lcu-telegram',  label: 'Telegram Desktop / Viber',           icon: '✈️', type: 'program', role: 'novice', cards: [] },
              { id: 'lcu-zoom',      label: 'Zoom',                               icon: '📹', type: 'program', role: 'novice', cards: [] },
              { id: 'lcu-discord',   label: 'Discord',                            icon: '🎮', type: 'program', role: 'novice', cards: [] },
              { id: 'lcu-gdocs',     label: 'Google Документи / LibreOffice',     icon: '📄', type: 'program', role: 'novice', cards: [] },
              { id: 'lcu-canva',     label: 'Canva / GIMP / Krita',               icon: '🎨', type: 'program', role: 'novice', cards: [] },
              { id: 'lcu-geogebra',  label: 'GeoGebra',                           icon: '📐', type: 'program', role: 'novice', cards: [] },
              { id: 'lcu-deepl',     label: 'DeepL / Google Перекладач',          icon: '🌍', type: 'program', role: 'novice', cards: [] },
            ]
          },
          {
            id: 'lin-cl-student', label: 'Досвідчений', icon: '🎓', type: 'cluster', role: 'skilled',
            children: [
              { id: 'lcs-libreoffice', label: 'LibreOffice / OnlyOffice Desktop', icon: '📝', type: 'program', role: 'skilled', cards: [] },
              { id: 'lcs-okular',      label: 'Okular / Evince',                  icon: '📖', type: 'program', role: 'skilled', cards: [] },
              { id: 'lcs-pdfarranger', label: 'PDF Arranger / LibreOffice Draw',  icon: '📕', type: 'program', role: 'skilled', cards: [] },
              { id: 'lcs-zotero',      label: 'Zotero',                           icon: '📚', type: 'program', role: 'skilled', cards: [] },
              { id: 'lcs-obsidian',    label: 'Obsidian / Joplin',                icon: '📓', type: 'program', role: 'skilled', cards: [] },
              { id: 'lcs-notion',      label: 'Notion / Google Календар',         icon: '📅', type: 'program', role: 'skilled', cards: [] },
              { id: 'lcs-telegram',    label: 'Telegram Desktop',                 icon: '✈️', type: 'program', role: 'skilled', cards: [] },
              { id: 'lcs-zoom',        label: 'Zoom / Jitsi / Meet',              icon: '📹', type: 'program', role: 'skilled', cards: [] },
              { id: 'lcs-vlc',         label: 'VLC Media Player',                 icon: '🎬', type: 'program', role: 'skilled', cards: [] },
            ]
          },
          {
            id: 'lin-cl-homo', label: 'Користувач', icon: '🏠', type: 'cluster', role: 'user',
            children: [
              { id: 'lch-gkeep',     label: 'Google Keep / Nextcloud / Joplin',   icon: '🗒️', type: 'program', role: 'user', cards: [] },
              { id: 'lch-gcalendar', label: 'Google Календар',                    icon: '📅', type: 'program', role: 'user', cards: [] },
              { id: 'lch-privat24',  label: 'Приват24 / Monobank (Chrome)',        icon: '💳', type: 'program', role: 'user', cards: [] },
              { id: 'lch-diia',      label: 'Дія (Chrome)',                        icon: '🇺🇦', type: 'program', role: 'user', cards: [] },
              { id: 'lch-gsheets',   label: 'Google Таблиці / LibreOffice Calc',  icon: '📊', type: 'program', role: 'user', cards: [] },
              { id: 'lch-gphotos',   label: 'Google Фото / digiKam / Shotwell',   icon: '🖼️', type: 'program', role: 'user', cards: [] },
              { id: 'lch-vlc',       label: 'VLC / MPV',                          icon: '▶️', type: 'program', role: 'user', cards: [] },
              { id: 'lch-telegram',  label: 'Telegram Desktop / Signal',          icon: '💬', type: 'program', role: 'user', cards: [] },
            ]
          },
          {
            id: 'lin-cl-power', label: 'Просунутий', icon: '⚡', type: 'cluster', role: 'pro',
            children: [
              { id: 'lcp-terminal',  label: 'Термінал (bash/zsh)',                icon: '💻', type: 'program', role: 'pro', cards: [] },
              { id: 'lcp-tmux',      label: 'tmux / ssh / cron / systemd',        icon: '🔗', type: 'program', role: 'pro', cards: [] },
              { id: 'lcp-pkgmgr',    label: 'apt / dnf / pacman / flatpak',       icon: '📦', type: 'program', role: 'pro', cards: [] },
              { id: 'lcp-monitor',   label: 'htop / btop / fzf / ncdu',           icon: '📊', type: 'program', role: 'pro', cards: [] },
              { id: 'lcp-doublecmd', label: 'Double Commander / Midnight Commander', icon: '📂', type: 'program', role: 'pro', cards: [] },
              { id: 'lcp-vscode',    label: 'VS Code / Neovim / Kate',            icon: '💻', type: 'program', role: 'pro', cards: [] },
              { id: 'lcp-bitwarden', label: 'Bitwarden / KeePassXC',              icon: '🔑', type: 'program', role: 'pro', cards: [] },
              { id: 'lcp-timeshift', label: 'Timeshift / BorgBackup / rsync',     icon: '⏱️', type: 'program', role: 'pro', cards: [] },
              { id: 'lcp-qemu',      label: 'QEMU / KVM (Virt-Manager) / Docker', icon: '🐳', type: 'program', role: 'pro', cards: [] },
              { id: 'lcp-wine',      label: 'Wine / Bottles',                     icon: '🍷', type: 'program', role: 'pro', cards: [] },
              { id: 'lcp-steam',     label: 'Steam (Proton) / Lutris',            icon: '🎮', type: 'program', role: 'pro', cards: [] },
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
        id: 'and-os', label: 'ОС Android (Фундамент)', icon: '⚙️', type: 'section',
        children: [
          { id: 'and-launcher',    label: 'Лаунчер / Панель сповіщень / Швидкі налаштування', icon: '📱', type: 'program', cards: [] },
          { id: 'and-permissions', label: 'Диспетчер дозволів / Безпека / Конфіденційність',  icon: '🛡️', type: 'program', cards: [] },
          { id: 'and-battery',     label: 'Батарея та керування пам\'яттю',                   icon: '🔋', type: 'program', cards: [] },
          { id: 'and-multitask',   label: 'Багатозадачність / Жести / Quick Share',           icon: '⬛', type: 'program', cards: [] },
        ]
      },

      {
        id: 'and-builtin', label: 'Вбудовані програми', icon: '📦', type: 'section',
        children: [
          { id: 'and-phone',    label: 'Телефон / Повідомлення / Контакти',  icon: '📞', type: 'program', cards: [] },
          { id: 'and-camera',   label: 'Камера / Галерея / Google Фото',     icon: '📷', type: 'program', cards: [] },
          { id: 'and-files',    label: 'Файли (Files by Google)',             icon: '📁', type: 'program', cards: [] },
          { id: 'and-clock',    label: 'Годинник / Калькулятор / Диктофон / Налаштування', icon: '⏰', type: 'program', cards: [] },
        ]
      },

      {
        id: 'and-chrome', label: 'Google Chrome', icon: '🌐', type: 'section',
        children: [
          { id: 'and-chrome-sync',      label: 'Синхронізація з акаунтом Google', icon: '🔄', type: 'tool', cards: [] },
          { id: 'and-chrome-passwords', label: 'Збережені паролі / Автозаповнення', icon: '🔑', type: 'tool', cards: [] },
          { id: 'and-pwa',              label: 'PWA / Ярлики сайтів',             icon: '📱', type: 'tool', cards: [] },
          {
            id: 'and-chrome-tools', label: 'Вбудовані інструменти Chrome', icon: '🛠️', type: 'tool',
            children: [
              { id: 'and-translate', label: 'Перекладач сторінок',                               icon: '🌍', type: 'program', cards: [] },
              { id: 'and-downloads', label: 'Завантаження / Безпечний перегляд / Дозволи',        icon: '⬇️', type: 'program', cards: [] },
            ]
          },
        ]
      },

      {
        id: 'and-clusters', label: 'Toolkit', icon: '👥', type: 'section',
        children: [
          {
            id: 'and-cl-uchenj', label: 'Початківець', icon: '🎒', type: 'cluster', role: 'novice',
            children: [
              { id: 'acu-telegram',  label: 'Telegram / Viber',                              icon: '✈️', type: 'program', role: 'novice', cards: [] },
              { id: 'acu-zoom',      label: 'Zoom / Google Meet',                            icon: '📹', type: 'program', role: 'novice', cards: [] },
              { id: 'acu-discord',   label: 'Discord',                                       icon: '🎮', type: 'program', role: 'novice', cards: [] },
              { id: 'acu-gdocs',     label: 'Google Документи / Таблиці / Презентації',      icon: '📄', type: 'program', role: 'novice', cards: [] },
              { id: 'acu-gdrive',    label: 'Google Диск / Фото',                            icon: '☁️', type: 'program', role: 'novice', cards: [] },
              { id: 'acu-youtube',   label: 'YouTube',                                       icon: '📺', type: 'program', role: 'novice', cards: [] },
              { id: 'acu-translate', label: 'Google Перекладач / DeepL',                     icon: '🌍', type: 'program', role: 'novice', cards: [] },
              { id: 'acu-keep',      label: 'Google Keep',                                   icon: '🗒️', type: 'program', role: 'novice', cards: [] },
            ]
          },
          {
            id: 'and-cl-student', label: 'Досвідчений', icon: '🎓', type: 'cluster', role: 'skilled',
            children: [
              { id: 'acs-gcalendar', label: 'Google Календар',                               icon: '📅', type: 'program', role: 'skilled', cards: [] },
              { id: 'acs-notion',    label: 'Notion / Obsidian / Keep',                      icon: '📓', type: 'program', role: 'skilled', cards: [] },
              { id: 'acs-gdrive',    label: 'Google Диск',                                   icon: '☁️', type: 'program', role: 'skilled', cards: [] },
              { id: 'acs-pdfread',   label: 'Adobe / ReadEra / Librera',                     icon: '📖', type: 'program', role: 'skilled', cards: [] },
              { id: 'acs-gdocs',     label: 'Google Документи / Microsoft Office',           icon: '📄', type: 'program', role: 'skilled', cards: [] },
              { id: 'acs-telegram',  label: 'Telegram / Zoom / Meet / Teams',                icon: '📹', type: 'program', role: 'skilled', cards: [] },
              { id: 'acs-vlc',       label: 'Диктофон / VLC',                               icon: '🎙️', type: 'program', role: 'skilled', cards: [] },
            ]
          },
          {
            id: 'and-cl-homo', label: 'Користувач', icon: '🏠', type: 'cluster', role: 'user',
            children: [
              { id: 'ach-gkeep',     label: 'Google Keep',                                   icon: '🗒️', type: 'program', role: 'user', cards: [] },
              { id: 'ach-gcalendar', label: 'Google Календар',                               icon: '📅', type: 'program', role: 'user', cards: [] },
              { id: 'ach-privat24',  label: 'Приват24 / monobank / Portmone / EasyPay',      icon: '💳', type: 'program', role: 'user', cards: [] },
              { id: 'ach-diia',      label: 'Дія',                                           icon: '🇺🇦', type: 'program', role: 'user', cards: [] },
              { id: 'ach-gphotos',   label: 'Google Фото',                                   icon: '🖼️', type: 'program', role: 'user', cards: [] },
              { id: 'ach-maps',      label: 'Google Карти / Waze',                           icon: '🗺️', type: 'program', role: 'user', cards: [] },
              { id: 'ach-youtube',   label: 'YouTube / Music / Spotify',                     icon: '🎵', type: 'program', role: 'user', cards: [] },
              { id: 'ach-viber',     label: 'Viber / Telegram / WhatsApp',                   icon: '💬', type: 'program', role: 'user', cards: [] },
            ]
          },
          {
            id: 'and-cl-power', label: 'Просунутий', icon: '⚡', type: 'cluster', role: 'pro',
            children: [
              { id: 'acp-mixplorer',  label: 'MiXplorer / Solid Explorer / ZArchiver',       icon: '📂', type: 'program', role: 'pro', cards: [] },
              { id: 'acp-launcher',   label: 'Nova Launcher / Lawnchair',                    icon: '🚀', type: 'program', role: 'pro', cards: [] },
              { id: 'acp-deviceinfo', label: 'Device Info HW / AccuBattery',                 icon: '🔋', type: 'program', role: 'pro', cards: [] },
              { id: 'acp-macrodroid', label: 'MacroDroid / Tasker',                          icon: '🤖', type: 'program', role: 'pro', cards: [] },
              { id: 'acp-termux',     label: 'Termux',                                       icon: '💻', type: 'program', role: 'pro', cards: [] },
              { id: 'acp-network',    label: 'Мережеві утиліти / WireGuard / OpenVPN',       icon: '🔐', type: 'program', role: 'pro', cards: [] },
              { id: 'acp-bitwarden',  label: 'Bitwarden / KeePassDX',                        icon: '🔑', type: 'program', role: 'pro', cards: [] },
              { id: 'acp-syncthing',  label: 'Syncthing / FolderSync',                       icon: '🔄', type: 'program', role: 'pro', cards: [] },
              { id: 'acp-snapseed',   label: 'Snapseed / LR Mobile / CapCut / VN',          icon: '📸', type: 'program', role: 'pro', cards: [] },
              { id: 'acp-kdeconnect', label: 'KDE Connect',                                  icon: '🔗', type: 'program', role: 'pro', cards: [] },
            ]
          },
        ]
      },

    ]
  },

  // ═══════════════════════════════════════════
  // 🌐 ВЕБ-СЕРВІСИ
  // ═══════════════════════════════════════════
  {
    id: 'web', label: 'Веб-сервіси', icon: '🌐', type: 'ecosystem',
    children: [

      {
        id: 'web-google', label: 'Google', icon: '🔵', type: 'section',
        children: [

          {
            id: 'web-gmail', label: 'Gmail', icon: '✉️', type: 'program',
            children: [
              { id: 'web-gmail-search',  label: 'Оператори пошуку',    type: 'function', ref: 'gmail-search'  },
              { id: 'web-gmail-hotkeys', label: 'Гарячі клавіші',      type: 'function', ref: 'gmail-hotkeys' },
              { id: 'web-gmail-format',  label: 'Форматування тексту', type: 'function', ref: 'gmail-format'  },
              { id: 'web-gmail-filters', label: 'Фільтри (правила)',    type: 'function', ref: 'gmail-filters' },
              { id: 'web-gmail-gas',     label: 'Google Apps Script',  type: 'function', ref: 'gmail-gas'     },
            ]
          },

          {
            id: 'gdrive', label: 'Google Диск', icon: '☁️', type: 'program',
            children: [
              { id: 'gdrive-upload',    label: 'Завантаження і зберігання', type: 'function' },
              { id: 'gdrive-organize',  label: 'Організація файлів',        type: 'function' },
              { id: 'gdrive-share',     label: 'Спільний доступ і права',   type: 'function' },
              { id: 'gdrive-offline',   label: 'Офлайн-режим',              type: 'function' },
              { id: 'gdrive-shortcuts', label: 'Гарячі клавіші',            type: 'function' },
            ]
          },

          {
            id: 'gdocs', label: 'Google Документи', icon: '📄', type: 'program',
            children: [
              { id: 'gdocs-edit',      label: 'Редагування тексту',        type: 'function' },
              { id: 'gdocs-format',    label: 'Стилі і форматування',      type: 'function' },
              { id: 'gdocs-comments',  label: 'Коментарі і перегляд',      type: 'function' },
              { id: 'gdocs-collab',    label: 'Спільна робота',            type: 'function' },
              { id: 'gdocs-shortcuts', label: 'Гарячі клавіші',            type: 'function' },
            ]
          },

          {
            id: 'gsheets', label: 'Google Таблиці', icon: '📊', type: 'program',
            children: [
              { id: 'gsheets-data',      label: 'Введення даних',           type: 'function' },
              { id: 'gsheets-formulas',  label: 'Формули і функції',        type: 'function' },
              { id: 'gsheets-charts',    label: 'Діаграми',                 type: 'function' },
              { id: 'gsheets-filter',    label: 'Фільтри і сортування',     type: 'function' },
              { id: 'gsheets-shortcuts', label: 'Гарячі клавіші',           type: 'function' },
            ]
          },

          {
            id: 'gslides', label: 'Google Презентації', icon: '📽️', type: 'program',
            children: [
              { id: 'gslides-slides',    label: 'Слайди і макети',          type: 'function' },
              { id: 'gslides-animate',   label: 'Анімація і переходи',      type: 'function' },
              { id: 'gslides-present',   label: 'Режим презентації',        type: 'function' },
              { id: 'gslides-shortcuts', label: 'Гарячі клавіші',           type: 'function' },
            ]
          },

          {
            id: 'gforms', label: 'Google Форми', icon: '📋', type: 'program',
            children: [
              { id: 'gforms-create',   label: 'Створення форми',            type: 'function' },
              { id: 'gforms-types',    label: 'Типи питань',                type: 'function' },
              { id: 'gforms-answers',  label: 'Відповіді і таблиця',        type: 'function' },
              { id: 'gforms-access',   label: 'Налаштування доступу',       type: 'function' },
            ]
          },

          {
            id: 'gcalendar', label: 'Google Календар', icon: '📅', type: 'program',
            children: [
              { id: 'gcalendar-events',    label: 'Події і нагадування',    type: 'function' },
              { id: 'gcalendar-recurring', label: 'Повторювані події',      type: 'function' },
              { id: 'gcalendar-share',     label: 'Спільні календарі',      type: 'function' },
              { id: 'gcalendar-shortcuts', label: 'Гарячі клавіші',         type: 'function' },
            ]
          },

          {
            id: 'gmeet', label: 'Google Meet', icon: '📹', type: 'program',
            children: [
              { id: 'gmeet-join',      label: 'Приєднання до зустрічі',    type: 'function' },
              { id: 'gmeet-during',    label: 'Під час зустрічі',          type: 'function' },
              { id: 'gmeet-settings',  label: 'Налаштування і якість',     type: 'function' },
              { id: 'gmeet-shortcuts', label: 'Гарячі клавіші',            type: 'function' },
            ]
          },

          {
            id: 'gkeep', label: 'Google Keep', icon: '🗒️', type: 'program',
            children: [
              { id: 'gkeep-notes',   label: 'Нотатки',                     type: 'function' },
              { id: 'gkeep-labels',  label: 'Мітки і кольори',             type: 'function' },
              { id: 'gkeep-remind',  label: 'Нагадування',                 type: 'function' },
              { id: 'gkeep-share',   label: 'Спільний доступ',             type: 'function' },
            ]
          },

          {
            id: 'gtasks', label: 'Google Завдання', icon: '✅', type: 'program',
            children: [
              { id: 'gtasks-tasks',   label: 'Завдання',                   type: 'function' },
              { id: 'gtasks-lists',   label: 'Списки',                     type: 'function' },
              { id: 'gtasks-cal',     label: 'Інтеграція з Calendar',      type: 'function' },
            ]
          },

          {
            id: 'gcontacts', label: 'Google Контакти', icon: '👤', type: 'program',
            children: [
              { id: 'gcontacts-contacts', label: 'Контакти',               type: 'function' },
              { id: 'gcontacts-groups',   label: 'Групи',                  type: 'function' },
              { id: 'gcontacts-import',   label: 'Імпорт / Експорт',       type: 'function' },
            ]
          },

          {
            id: 'gphotos', label: 'Google Фото', icon: '🖼️', type: 'program',
            children: [
              { id: 'gphotos-upload', label: 'Завантаження',               type: 'function' },
              { id: 'gphotos-albums', label: 'Альбоми',                    type: 'function' },
              { id: 'gphotos-search', label: 'Пошук',                      type: 'function' },
              { id: 'gphotos-edit',   label: 'Редагування',                type: 'function' },
            ]
          },

          {
            id: 'gmaps', label: 'Google Карти', icon: '🗺️', type: 'program',
            children: [
              { id: 'gmaps-search',   label: 'Пошук місць',                type: 'function' },
              { id: 'gmaps-route',    label: 'Маршрути',                   type: 'function' },
              { id: 'gmaps-offline',  label: 'Офлайн-карти',              type: 'function' },
              { id: 'gmaps-street',   label: 'Street View',                type: 'function' },
            ]
          },

          {
            id: 'gtranslate', label: 'Google Перекладач', icon: '🌍', type: 'program',
            children: [
              { id: 'gtranslate-text',  label: 'Переклад тексту',          type: 'function' },
              { id: 'gtranslate-doc',   label: 'Переклад документів',      type: 'function' },
              { id: 'gtranslate-page',  label: 'Переклад сторінок',        type: 'function' },
              { id: 'gtranslate-conv',  label: 'Розмова',                  type: 'function' },
            ]
          },

          {
            id: 'gclassroom', label: 'Google Classroom', icon: '🏫', type: 'program',
            children: [
              { id: 'gclassroom-courses', label: 'Курси',                  type: 'function' },
              { id: 'gclassroom-tasks',   label: 'Завдання',               type: 'function' },
              { id: 'gclassroom-grades',  label: 'Оцінювання',             type: 'function' },
              { id: 'gclassroom-comm',    label: 'Комунікація',            type: 'function' },
            ]
          },

          {
            id: 'gemini', label: 'Gemini', icon: '✨', type: 'program',
            children: [
              { id: 'gemini-prompts', label: 'Запити і підказки',          type: 'function' },
              { id: 'gemini-files',   label: 'Робота з файлами',           type: 'function' },
              { id: 'gemini-google',  label: 'Інтеграція з Google',        type: 'function' },
              { id: 'gemini-ext',     label: 'Розширення',                 type: 'function' },
            ]
          },

          {
            id: 'youtube', label: 'YouTube', icon: '📺', type: 'program',
            children: [
              { id: 'youtube-search',    label: 'Пошук і перегляд',        type: 'function' },
              { id: 'youtube-playlists', label: 'Плейлисти',               type: 'function' },
              { id: 'youtube-channel',   label: 'Канал',                   type: 'function' },
              { id: 'youtube-shortcuts', label: 'Гарячі клавіші',          type: 'function' },
            ]
          },

          {
            id: 'gsearch', label: 'Google Пошук', icon: '🔍', type: 'program',
            children: [
              { id: 'gsearch-operators', label: 'Оператори пошуку',        type: 'function' },
              { id: 'gsearch-advanced',  label: 'Розширений пошук',        type: 'function' },
              { id: 'gsearch-tools',     label: 'Інструменти',             type: 'function' },
              { id: 'gsearch-shortcuts', label: 'Гарячі клавіші',          type: 'function' },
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
//   icon:     String   — emoji вузла
//   type:     'ecosystem' | 'section' | 'tool' | 'cluster' | 'program' | 'function'
//   role:     'учень' | 'студент' | 'домогосподарка' | 'просунутий'  (лише для cluster/program у кластері)
//   ref:      String   — id вузла з ідентичним контентом (для уникнення дублювання карток)
//   children: Array    — дочірні вузли
//   cards:    Array    — картки на цьому рівні (поки порожні)
// }
// ───────────────────────────────────────────

if (typeof module !== 'undefined') module.exports = TREE;
