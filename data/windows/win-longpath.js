// data/windows/win-longpath.js — Шляхи, іменування, обмеження Windows
window.CARDS = window.CARDS || {};
window.CARDS['win-longpath'] = [

  ['lp-01', 'Обмеження MAX_PATH і правила іменування',
   `<div class="card-lead">Windows має обмеження 260 символів на повний шлях файлу (MAX_PATH), успадковане від DOS. Порушення цього ліміту призводить до помилок копіювання, архівування і розробки.</div>
   <table class="card-table">
     <tr><th>Обмеження</th><th>Деталі</th></tr>
     <tr><td>MAX_PATH</td><td>260 символів (включаючи диск, шлях, ім'я, нульовий символ)</td></tr>
     <tr><td>Заборонені символи у назві</td><td>\ / : * ? " &lt; &gt; |</td></tr>
     <tr><td>Зарезервовані імена</td><td>CON, PRN, AUX, NUL, COM1-9, LPT1-9 (навіть з розширенням)</td></tr>
     <tr><td>Пробіли в кінці/на початку</td><td>Недозволені (обрізаються автоматично)</td></tr>
     <tr><td>Крапки в кінці назви</td><td>Видаляються автоматично (file. → file)</td></tr>
   </table>
   <div class="card-note">⚠️ Файл «NUL» або «COM1» неможливо створити через Провідник або CMD. Якщо шкідливе ПЗ створило такий файл — видалити можна тільки через \\\\.\\ префікс або Robocopy.</div>`,
   'user'],

  ['lp-02', 'Увімкнення довгих шляхів (Windows 10 1607+)',
   `<div class="card-lead">Windows 10 version 1607 і новіші підтримують шляхи до 32 767 символів, але функцію потрібно явно увімкнути через реєстр або GPO.</div>
   <table class="card-table">
     <tr><th>Метод</th><th>Дія</th></tr>
     <tr><td>Реєстр</td><td>HKLM\SYSTEM\CurrentControlSet\Control\FileSystem → LongPathsEnabled = 1</td></tr>
     <tr><td>PowerShell</td><td>Set-ItemProperty -Path "HKLM:\SYSTEM\..." -Name LongPathsEnabled -Value 1</td></tr>
     <tr><td>GPO</td><td>Конфігурація комп'ютера → Адм. шаблони → Система → ФС → Увімкнути довгі шляхи Win32</td></tr>
     <tr><td>Python pip / npm</td><td>Часто вимагають довгих шляхів на глибоко вкладених проектах</td></tr>
   </table>
   <div class="card-note">⚠️ Програма також має бути скомпільована з підтримкою довгих шляхів (маніфест longPathAware=true). Навіть після увімкнення реєстру — старі програми без маніфесту все одно обмежені 260 символами.</div>`,
   'skilled'],

  ['lp-03', 'UNC-префікси і обхід обмежень',
   `<div class="card-lead">Розширений UNC-префікс \\\\?\\ дозволяє API-функціям Windows обробляти шляхи до 32 767 символів, минаючи обмеження MAX_PATH. Критично для DevOps і роботи з глибокими деревами node_modules.</div>
   <table class="card-table">
     <tr><th>Префікс</th><th>Призначення</th></tr>
     <tr><td>\\\\?\\C:\very\long\path\file.txt</td><td>Локальний розширений шлях (до 32767 симв.)</td></tr>
     <tr><td>\\\\?\\UNC\\server\\share\\path</td><td>Мережевий розширений шлях</td></tr>
     <tr><td>Robocopy /256</td><td>Копіювання файлів з довгими шляхами</td></tr>
     <tr><td>xcopy /e /h /k</td><td>Альтернатива для копіювання (обмеження 260 симв.)</td></tr>
     <tr><td>7-Zip</td><td>Підтримує довгі шляхи при архівуванні</td></tr>
   </table>
   <div class="card-note">⚠️ Префікс \\\\?\\ забороняє автоматичну обробку «.» і «..» у шляху — шлях має бути абсолютним і нормалізованим. Remove-Item у PowerShell не підтримує \\\\?\\ — використовуйте cmd /c del або Robocopy.</div>`,
   'pro'],

];
