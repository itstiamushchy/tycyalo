// data/windows/win-sysinternals.js — Sysinternals Suite
window.CARDS = window.CARDS || {};
window.CARDS['win-sysinternals'] = [

  ['si-01', 'Огляд та отримання Sysinternals',
   `<div class="card-lead">Sysinternals Suite — колекція утиліт Microsoft для глибокої діагностики Windows. Охоплює процеси, реєстр, мережу, безпеку. Запуск без встановлення, пряме з live.sysinternals.com.</div>
   <table class="card-table">
     <tr><th>Спосіб отримання</th><th></th></tr>
     <tr><td>Скачати набір</td><td>https://docs.microsoft.com/sysinternals/downloads/sysinternals-suite</td></tr>
     <tr><td>Live (без скачування)</td><td>\\\\live.sysinternals.com\tools\procexp.exe</td></tr>
     <tr><td>Windows Store</td><td>Sysinternals Suite у Microsoft Store</td></tr>
     <tr><td>winget</td><td>winget install Microsoft.Sysinternals.Suite</td></tr>
   </table>
   <div class="card-note">⚠️ При першому запуску з \\live.sysinternals.com Windows завантажить інструмент через WebDAV. Потрібен WebClient сервіс (Автоматично в Windows 10+). Може бути заблокований корпоративним проксі.</div>`,
   'user'],

  ['si-02', 'Process Explorer і Process Monitor',
   `<div class="card-lead">procexp.exe — розширена заміна Диспетчера завдань із деревом процесів, DLL і хендлами. procmon.exe — реєстратор усіх дій файлової системи, реєстру і мережі в реальному часі.</div>
   <table class="card-table">
     <tr><th>Інструмент</th><th>Ключові можливості</th></tr>
     <tr><td>Process Explorer</td><td>Дерево батьківських процесів, пошук відкритих файлів, перевірка VirusTotal (ПКМ)</td></tr>
     <tr><td>Process Explorer → Options</td><td>Replace Task Manager — замінити штатний Диспетчер</td></tr>
     <tr><td>Process Monitor</td><td>Фільтр: Process Name + Path + Result → записати активність будь-якої програми</td></tr>
     <tr><td>ProcMon фільтр</td><td>Ctrl+L → додати: Process Name / contains / chrome.exe → Include</td></tr>
     <tr><td>ProcMon → Boot Log</td><td>Options → Enable Boot Logging — захопити активність при завантаженні</td></tr>
   </table>
   <div class="card-note">⚠️ Process Monitor за 5 хвилин роботи може записати мільйони подій. Завжди запускайте з активним фільтром або зупиняйте запис (Ctrl+E) відразу після відтворення проблеми.</div>`,
   'skilled'],

  ['si-03', 'Autoruns, TCPView та інші ключові утиліти',
   `<div class="card-lead">Autoruns показує ВСЕ, що автозапускається в Windows — від реєстру до COM-об'єктів. TCPView — мережеві з'єднання в реальному часі (як netstat, але з GUI і оновленням).</div>
   <table class="card-table">
     <tr><th>Утиліта</th><th>Призначення</th></tr>
     <tr><td>Autoruns</td><td>Повний список автозапуску: реєстр, служби, драйвери, планувальник, розширення Shell</td></tr>
     <tr><td>Autoruns → Options → Scan Options</td><td>Перевірка кожного запису на VirusTotal</td></tr>
     <tr><td>TCPView</td><td>Всі TCP/UDP з'єднання + PID + ім'я процесу + географія</td></tr>
     <tr><td>Sigcheck</td><td>sigcheck -u -e C:\Windows\System32 → несигновані файли</td></tr>
     <tr><td>Strings</td><td>strings malware.exe → читабельні рядки в бінарному файлі</td></tr>
     <tr><td>PsExec</td><td>Запустити команду на віддаленому ПК: psexec \\server cmd</td></tr>
   </table>
   <div class="card-note">⚠️ Autoruns — найефективніший інструмент пошуку зловмисного ПЗ після SFC/Defender. Шукайте записи без цифрового підпису (жовта підсвітка) або з підозрілим шляхом у %TEMP%.</div>`,
   'pro'],

];
