// data/windows/win-netdrives.js — Мережеві диски і підключення
window.CARDS = window.CARDS || {};
window.CARDS['win-netdrives'] = [

  ['nd-01', 'Підключення мережевого диска',
   `<div class="card-lead">Мережевий диск — постійне підключення UNC-ресурсу під літерою диска. Доступний у Провіднику як звичайний диск. Зручний для домашніх NAS і корпоративних файлових серверів.</div>
   <table class="card-table">
     <tr><th>Спосіб підключення</th><th></th></tr>
     <tr><td>Провідник → Цей комп'ютер → ПКМ → Підключити мережевий диск</td><td>Графічний майстер</td></tr>
     <tr><td>net use Z: \\\\server\\share /persistent:yes</td><td>CMD</td></tr>
     <tr><td>New-PSDrive -Name Z -PSProvider FileSystem -Root \\\\server\\share -Persist</td><td>PowerShell</td></tr>
     <tr><td>Відключити</td><td>ПКМ на диску → Відключити або net use Z: /delete</td></tr>
   </table>
   <div class="card-note">⚠️ «Підключити з іншими обліковими даними» дозволяє використати інший акаунт для з'єднання, відмінний від поточного. Корисно при роботі в домені + підключенні до домашнього NAS.</div>`,
   'user'],

  ['nd-02', 'Credential Manager і автентифікація',
   `<div class="card-lead">Windows Credential Manager зберігає паролі мережевих ресурсів, щоб не вводити їх щоразу. Проблеми з автентифікацією найчастіше вирішуються очищенням збережених облікових даних.</div>
   <table class="card-table">
     <tr><th>Дія</th><th>Шлях</th></tr>
     <tr><td>Відкрити Credential Manager</td><td>Панель керування → Менеджер облікових даних → Облікові дані Windows</td></tr>
     <tr><td>Або Run</td><td>control /name Microsoft.CredentialManager</td></tr>
     <tr><td>Додати обліковий запис</td><td>Додати обліковий запис Windows → ввести UNC, логін, пароль</td></tr>
     <tr><td>Видалити кешовані дані</td><td>Натиснути на запис → Видалити (якщо пароль змінено)</td></tr>
     <tr><td>cmdkey /list</td><td>CMD: список збережених облікових даних</td></tr>
     <tr><td>cmdkey /add:server /user:domain\\user /pass:Password</td><td>Додати через CMD</td></tr>
   </table>
   <div class="card-note">⚠️ Якщо мережевий диск запитує пароль після зміни пароля облікового запису — видаліть старий запис з Credential Manager і підключіться заново. Windows кешує стару автентифікацію навіть після зміни.</div>`,
   'skilled'],

];
