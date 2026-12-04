// data/windows/win-links.js — Символічні посилання і Junction Points NTFS
window.CARDS = window.CARDS || {};
window.CARDS['win-links'] = [

  ['ln-01', 'Типи посилань у Windows',
   `<div class="card-lead">Windows підтримує кілька типів «посилань» між файлами і папками. Вибір правильного типу залежить від завдання — переміщення профілів, перелінкування папок або дублювання файлів без копій.</div>
   <table class="card-table">
     <tr><th>Тип</th><th>Для чого</th><th>Потреба адміна</th></tr>
     <tr><td>Символічне посилання (symlink)</td><td>Файл або папка, вказує на будь-який шлях (також мережевий)</td><td>Так (або Developer Mode)</td></tr>
     <tr><td>Junction Point</td><td>Лише папки, тільки локальні NTFS-томи</td><td>Так</td></tr>
     <tr><td>Hard Link</td><td>Лише файли, тільки один том. Справжній другий запис у MFT</td><td>Ні</td></tr>
     <tr><td>Shortcut (.lnk)</td><td>Файл ярлика, обробляється Shell (не NTFS)</td><td>Ні</td></tr>
   </table>
   <div class="card-note">⚠️ Junction Points — найстабільніший спосіб «перенести» системну папку (Documents, AppData) на інший диск. Symlink гнучкіший, але вимагає адміна або Developer Mode (Параметри → Для розробників).</div>`,
   'skilled'],

  ['ln-02', 'Команди mklink — створення посилань',
   `<div class="card-lead">mklink — вбудована команда CMD для створення символічних посилань і Junction. PowerShell: New-Item -ItemType SymbolicLink.</div>
   <table class="card-table">
     <tr><th>Команда</th><th>Результат</th></tr>
     <tr><td>mklink link.txt C:\target\file.txt</td><td>Symlink на файл</td></tr>
     <tr><td>mklink /D C:\LinkDir C:\TargetDir</td><td>Symlink на папку</td></tr>
     <tr><td>mklink /J C:\Junction C:\TargetDir</td><td>Junction Point (папка)</td></tr>
     <tr><td>mklink /H C:\hard.txt C:\original.txt</td><td>Hard Link (файл, той самий том)</td></tr>
     <tr><td>New-Item -ItemType SymbolicLink -Path "C:\Link" -Target "C:\Target"</td><td>PowerShell symlink</td></tr>
   </table>
   <div class="card-note">⚠️ Видалення Junction Point через Провідник НЕ видаляє цільову папку — видаляється лише посилання. Але mklink /D (справжній symlink на папку) при видаленні через Explorer може видалити вміст цілі! Використовуйте rmdir для безпечного видалення посилань.</div>`,
   'skilled'],

  ['ln-03', 'Практичні сценарії: перенесення AppData і SteamLibrary',
   `<div class="card-lead">Junction Points вирішують задачу «перенести важку папку на інший диск без зміни шляху» — ігрові бібліотеки, AppData кеш, npm-пакети.</div>
   <table class="card-table">
     <tr><th>Сценарій</th><th>Команди (CMD адмін)</th></tr>
     <tr><td>Перенести Steam на D:</td><td>robocopy "C:\Steam" "D:\Steam" /E /COPYALL /R:1 → rmdir /S /Q C:\Steam → mklink /J C:\Steam D:\Steam</td></tr>
     <tr><td>npm cache на D:</td><td>mkdir D:\npmcache → rmdir /S /Q "%APPDATA%\npm-cache" → mklink /J "%APPDATA%\npm-cache" D:\npmcache</td></tr>
     <tr><td>Перевірити посилання</td><td>dir C:\ | findstr JUNCTION або fsutil reparsepoint query C:\LinkDir</td></tr>
     <tr><td>Developer Mode (без адміна)</td><td>Параметри → Конфіденційність → Для розробників → Режим розробника → mklink без адміна</td></tr>
   </table>
   <div class="card-note">⚠️ При копіюванні папки з Junction через Robocopy використовуйте /XJ (виключити Junction) — інакше Robocopy рекурсивно скопіює весь вміст цілі. Це особливо важливо для C:\Users і C:\Windows.</div>`,
   'pro'],

];
