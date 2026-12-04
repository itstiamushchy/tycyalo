// data/windows/win-unc.js — UNC-шляхи і SMB (\\server\share)
window.CARDS = window.CARDS || {};
window.CARDS['win-unc'] = [

  ['un-01', 'UNC-шляхи: синтаксис і використання',
   `<div class="card-lead">UNC (Universal Naming Convention) — стандартний синтаксис для доступу до мережевих ресурсів Windows: \\\\сервер\\ресурс. SMB (Server Message Block) — протокол, що забезпечує доступ.</div>
   <table class="card-table">
     <tr><th>Синтаксис</th><th>Приклад</th></tr>
     <tr><td>\\\\сервер\\ресурс</td><td>\\\\fileserver\\documents</td></tr>
     <tr><td>\\\\сервер\\ресурс\\папка\\файл</td><td>\\\\NAS\\media\\movies\\film.mkv</td></tr>
     <tr><td>\\\\IP\\ресурс</td><td>\\\\192.168.1.100\\share</td></tr>
     <tr><td>\\\\localhost\\c$</td><td>Адміністративний ресурс диска C: цього ПК</td></tr>
     <tr><td>\\\\PC-NAME\\IPC$</td><td>Прихований ресурс для named pipes (не файловий)</td></tr>
   </table>
   <div class="card-note">⚠️ Адміністративні ресурси (C$, D$, ADMIN$, IPC$) існують на кожному ПК за замовчуванням і доступні для адміністраторів домену або локальних адмінів через мережу.</div>`,
   'user'],

  ['un-02', 'net use: підключення і керування ресурсами',
   `<div class="card-lead">net use — команда для підключення мережевих дисків і IPC$-з'єднань. Дозволяє зберігати облікові дані, підключати автоматично при вході і керувати активними сесіями.</div>
   <table class="card-table">
     <tr><th>Команда</th><th>Дія</th></tr>
     <tr><td>net use</td><td>Показати активні мережеві підключення</td></tr>
     <tr><td>net use Z: \\\\server\\share</td><td>Підключити диск Z:</td></tr>
     <tr><td>net use Z: \\\\server\\share /user:domain\\user Pass /persistent:yes</td><td>З обліковими даними, постійне</td></tr>
     <tr><td>net use Z: /delete</td><td>Відключити диск Z:</td></tr>
     <tr><td>net use * /delete</td><td>Відключити всі мережеві диски</td></tr>
     <tr><td>net share</td><td>Показати ресурси цього ПК</td></tr>
   </table>
   <div class="card-note">⚠️ /persistent:yes зберігає підключення між перезавантаженнями. Але якщо пароль змінено — з'єднання не відновиться і з'явиться запит пароля при вході. Для автоматизації краще використовувати Credential Manager.</div>`,
   'skilled'],

  ['un-03', 'SMB: версії, безпека і усунення проблем',
   `<div class="card-lead">SMBv1 — застарілий і небезпечний протокол (EternalBlue/WannaCry). Windows 10/11 мають SMBv1 вимкненим за замовчуванням. Знання версій SMB важливе для сумісності зі старим NAS і принтерами.</div>
   <table class="card-table">
     <tr><th>Команда</th><th>Дія</th></tr>
     <tr><td>Get-SmbClientConfiguration</td><td>Поточні SMB-налаштування клієнта</td></tr>
     <tr><td>Get-SmbConnection</td><td>Активні SMB-з'єднання</td></tr>
     <tr><td>Get-WindowsOptionalFeature -Online -FeatureName SMB1Protocol</td><td>Статус SMBv1</td></tr>
     <tr><td>Disable-WindowsOptionalFeature -Online -FeatureName SMB1Protocol</td><td>Вимкнути SMBv1 (рекомендується)</td></tr>
     <tr><td>net view \\\\server</td><td>Показати ресурси сервера</td></tr>
     <tr><td>Test-NetConnection -ComputerName server -Port 445</td><td>Перевірити доступність SMB-порту</td></tr>
   </table>
   <div class="card-note">⚠️ Порт SMB: 445 (TCP). Старий NetBIOS: 137-139. Якщо NAS або принтер не бачиться після оновлення Windows — спочатку перевірте версію SMB на пристрої та чи підтримується SMBv2/v3.</div>`,
   'pro'],

];
