// data/windows/win-dirs.js — Системні каталоги Windows
window.CARDS = window.CARDS || {};
window.CARDS['win-dirs'] = [

  ['wd-01', 'Ключові системні каталоги',
   `<div class="card-lead">Windows має жорстку ієрархію директорій. Знання розташування системних файлів прискорює діагностику і допомагає уникнути помилок при роботі з файлами вручну.</div>
   <table class="card-table">
     <tr><th>Каталог</th><th>Призначення</th></tr>
     <tr><td>C:\Windows\System32</td><td>Системні файли та виконувані програми (64-біт)</td></tr>
     <tr><td>C:\Windows\SysWOW64</td><td>32-бітні системні файли на 64-бітній Windows</td></tr>
     <tr><td>C:\Windows\Temp</td><td>Тимчасові файли системи</td></tr>
     <tr><td>C:\Program Files</td><td>Програми (64-біт)</td></tr>
     <tr><td>C:\Program Files (x86)</td><td>32-бітні програми на 64-бітній Windows</td></tr>
     <tr><td>C:\Users\{User}\AppData</td><td>Дані програм (Local / Roaming / LocalLow)</td></tr>
   </table>
   <div class="card-note">⚠️ SysWOW64 — парадокс назви: WOW64 = «Windows on Windows 64», тобто це 32-бітна підсистема. System32 містить 64-бітні файли, SysWOW64 — 32-бітні. Плутанина через зворотну сумісність.</div>`,
   'user'],

  ['wd-02', 'AppData: Local, Roaming, LocalLow',
   `<div class="card-lead">AppData — прихована папка профілю користувача для зберігання налаштувань і кешу програм. Три підпапки мають різне призначення і поведінку при роуміngу.</div>
   <table class="card-table">
     <tr><th>Папка</th><th>Призначення і синхронізація</th></tr>
     <tr><td>%APPDATA% → AppData\Roaming</td><td>Налаштування, що синхронізуються при роумінгу (GPO). Напр.: Firefox профіль</td></tr>
     <tr><td>%LOCALAPPDATA% → AppData\Local</td><td>Кеш і дані лише цього ПК (не синхрон.). Напр.: Chrome кеш</td></tr>
     <tr><td>AppData\LocalLow</td><td>Для програм з низькими правами (захищений режим IE). Напр.: Flash</td></tr>
     <tr><td>Відкрити через Run</td><td>%appdata% або %localappdata% → Enter</td></tr>
   </table>
   <div class="card-note">⚠️ Більшість проблем з програмами вирішується видаленням їх папки з AppData (особливо Roaming) — налаштування скинуться до заводських. Завжди робіть резервну копію папки перед видаленням.</div>`,
   'user'],

  ['wd-03', 'Прихований зміст Windows: WinSxS і $Recycle.Bin',
   `<div class="card-lead">Windows містить важливі приховані каталоги — сховище компонентів WinSxS, кошик, точки відновлення і системні розділи. Знання їх функцій запобігає помилковому видаленню.</div>
   <table class="card-table">
     <tr><th>Каталог</th><th>Призначення</th></tr>
     <tr><td>C:\Windows\WinSxS</td><td>Компонентне сховище (SxS) — джерело для відновлення системи. НЕ видаляти вручну</td></tr>
     <tr><td>C:\$Recycle.Bin</td><td>Кошик для всіх користувачів (прихований)</td></tr>
     <tr><td>C:\System Volume Information</td><td>Точки відновлення системи і VSS-копії</td></tr>
     <tr><td>C:\Recovery</td><td>Дані відновлення Windows RE</td></tr>
     <tr><td>C:\ProgramData</td><td>Загальні дані програм (для всіх користувачів)</td></tr>
   </table>
   <div class="card-note">⚠️ WinSxS займає до 10 ГБ — це нормально. Безпечно очистити: DISM /Online /Cleanup-Image /StartComponentCleanup. НЕ видаляйте вручну — порушите механізм відновлення і оновлень.</div>`,
   'skilled'],

];
