// data/windows/win-envvars.js — Змінні середовища Windows
window.CARDS = window.CARDS || {};
window.CARDS['win-envvars'] = [

  ['ev-01', 'Ключові змінні та їх використання',
   `<div class="card-lead">Змінні середовища (Environment Variables) — іменовані рядки, що зберігають системні шляхи, імена та параметри. Дозволяють писати скрипти без прив'язки до конкретного імені користувача або диска.</div>
   <table class="card-table">
     <tr><th>Змінна</th><th>Значення (приклад)</th></tr>
     <tr><td>%USERPROFILE%</td><td>C:\Users\Olexey</td></tr>
     <tr><td>%APPDATA%</td><td>C:\Users\Olexey\AppData\Roaming</td></tr>
     <tr><td>%TEMP% / %TMP%</td><td>C:\Users\Olexey\AppData\Local\Temp</td></tr>
     <tr><td>%WINDIR%</td><td>C:\Windows</td></tr>
     <tr><td>%SYSTEMROOT%</td><td>C:\Windows (ідентично WINDIR)</td></tr>
     <tr><td>%ProgramFiles%</td><td>C:\Program Files</td></tr>
     <tr><td>%COMPUTERNAME%</td><td>DESKTOP-ABC123</td></tr>
     <tr><td>%USERNAME%</td><td>Olexey</td></tr>
   </table>
   <div class="card-note">⚠️ Використовуйте змінні в скриптах замість жорстких шляхів: cd %USERPROFILE%\Documents — спрацює на будь-якому ПК, незалежно від імені користувача або диска.</div>`,
   'user'],

  ['ev-02', 'Редагування: PATH та власні змінні',
   `<div class="card-lead">PATH — найважливіша змінна: список папок, де Windows шукає виконувані файли. Правильне налаштування PATH = команди python, git, node без вказання повного шляху.</div>
   <table class="card-table">
     <tr><th>Спосіб редагування</th><th></th></tr>
     <tr><td>Графічно</td><td>Win+R → sysdm.cpl → Додатково → Змінні середовища</td></tr>
     <tr><td>PowerShell (сесія)</td><td>$env:MY_VAR = "value" (тільки поточна сесія)</td></tr>
     <tr><td>PowerShell (постійно, користувач)</td><td>[Environment]::SetEnvironmentVariable("MY_VAR","value","User")</td></tr>
     <tr><td>PowerShell (постійно, система)</td><td>[Environment]::SetEnvironmentVariable("MY_VAR","value","Machine") — адмін</td></tr>
     <tr><td>CMD (сесія)</td><td>set MY_VAR=value</td></tr>
     <tr><td>Показати в CMD</td><td>echo %PATH% або set (всі змінні)</td></tr>
   </table>
   <div class="card-note">⚠️ Зміни в «Змінні середовища» набирають чинності для НОВИХ процесів. Вже відкриті CMD/PowerShell/Explorer не оновлюються — потрібно перезапустити або відкрити новий термінал.</div>`,
   'skilled'],

  ['ev-03', 'PATH: пріоритет, конфлікти і діагностика',
   `<div class="card-lead">Якщо одна і та сама команда визначається в системному і користувацькому PATH — виграє та, що йде першою. Порядок важливий, особливо при наявності кількох версій Python чи Node.</div>
   <table class="card-table">
     <tr><th>Команда</th><th>Результат</th></tr>
     <tr><td>where python</td><td>Показати ВСІ знайдені шляхи до python.exe</td></tr>
     <tr><td>where git</td><td>Перший рядок — той, що буде виконано</td></tr>
     <tr><td>echo %PATH%</td><td>Повний PATH (системний + користувацький)</td></tr>
     <tr><td>$env:PATH -split ";"</td><td>PowerShell: PATH по одному рядку</td></tr>
     <tr><td>Get-Command python</td><td>PowerShell: де знайдена команда</td></tr>
   </table>
   <div class="card-note">⚠️ Системні змінні (Machine) обробляються перед користувацькими (User) в PATH. Але при об'єднанні порядок: User PATH іде ПІСЛЯ System PATH. Щоб ваша версія Python мала пріоритет — додайте її в початок System PATH або використовуйте venv.</div>`,
   'pro'],

];
