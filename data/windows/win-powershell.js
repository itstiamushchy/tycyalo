window.CARDS = window.CARDS || {};
const CARDS = window.CARDS;

CARDS['win-powershell'] = [

  ['ps-01', 'CMD — базові команди', `
<p class="card-lead">CMD (Command Prompt) — класичний командний рядок Windows. Старіший і простіший за PowerShell. Відкрити: Win+R → cmd, або Пошук → «cmd». Для адмін-прав: ПКМ → «Запустити від адміністратора».</p>
<table class="card-table">
<tr><th>Команда</th><th>Опис</th></tr>
<tr><td><code>dir</code></td><td>Список файлів у поточній папці</td></tr>
<tr><td><code>cd папка</code></td><td>Змінити директорію; <code>cd ..</code> — на рівень вище</td></tr>
<tr><td><code>mkdir назва</code></td><td>Створити папку</td></tr>
<tr><td><code>copy звідки куди</code></td><td>Копіювати файл</td></tr>
<tr><td><code>del файл</code></td><td>Видалити файл</td></tr>
<tr><td><code>ipconfig</code></td><td>Показати мережеві параметри (IP, маска, шлюз)</td></tr>
<tr><td><code>ping 8.8.8.8</code></td><td>Перевірити з'єднання з хостом</td></tr>
<tr><td><code>cls</code></td><td>Очистити екран</td></tr>
</table>
<div class="card-note">⚠️ Щоб зупинити виконання команди: Ctrl+C. Шлях з пробілами беріть у лапки: <code>cd "C:\Program Files"</code>. Автодоповнення Tab працює в CMD.</div>`, 'user'],

  ['ps-02', 'PowerShell — основи', `
<p class="card-lead">PowerShell — сучасна оболонка Windows. Команди (cmdlets) мають формат Дія-Об'єкт (Get-Process, Set-Item, Remove-Item). Набагато потужніший за CMD — підтримує об'єкти, конвеєр, скрипти.</p>
<table class="card-table">
<tr><th>Команда</th><th>Опис</th></tr>
<tr><td><code>Get-Process</code></td><td>Список запущених процесів</td></tr>
<tr><td><code>Get-Service</code></td><td>Список служб Windows</td></tr>
<tr><td><code>Get-ChildItem</code> (або <code>ls</code>, <code>dir</code>)</td><td>Вміст папки</td></tr>
<tr><td><code>Set-Location C:\</code> (або <code>cd C:\</code>)</td><td>Змінити директорію</td></tr>
<tr><td><code>Copy-Item</code></td><td>Копіювати файл або папку</td></tr>
<tr><td><code>Remove-Item</code></td><td>Видалити файл або папку (<code>-Recurse</code> для папок)</td></tr>
<tr><td><code>Get-Help Get-Process</code></td><td>Довідка по командлету</td></tr>
</table>
<div class="card-note">⚠️ PowerShell 5.1 вбудований у Windows 10/11. PowerShell 7+ (Core) — кросплатформений, встановлюється окремо. Для нових проектів рекомендується PS 7+. Перевірити версію: <code>$PSVersionTable</code>.</div>`, 'user'],

  ['ps-03', 'PowerShell — конвеєр і фільтрація', `
<p class="card-lead">Конвеєр (|) передає вивід однієї команди на вхід іншої. Where-Object фільтрує, Select-Object вибирає поля, Sort-Object сортує. Це основа роботи з даними в PowerShell.</p>
<table class="card-table">
<tr><th>Приклад</th><th>Що робить</th></tr>
<tr><td><code>Get-Process | Sort-Object CPU -Desc | Select-Object -First 10</code></td><td>Топ-10 процесів по CPU</td></tr>
<tr><td><code>Get-Service | Where-Object {$_.Status -eq "Running"}</code></td><td>Тільки запущені служби</td></tr>
<tr><td><code>Get-ChildItem C:\ -Recurse | Where-Object {$_.Length -gt 100MB}</code></td><td>Файли більше 100 МБ на диску C:</td></tr>
<tr><td><code>Get-EventLog -LogName System -EntryType Error -Newest 20</code></td><td>20 останніх помилок системи</td></tr>
<tr><td><code>command | Out-File C:\result.txt</code></td><td>Зберегти вивід у файл</td></tr>
</table>
<div class="card-note">⚠️ <code>$_</code> (або <code>$PSItem</code>) — поточний об'єкт у конвеєрі. <code>$_.Name</code>, <code>$_.Status</code> — властивості об'єкта. Дізнатись всі властивості: <code>command | Get-Member</code>.</div>`, 'skilled'],

  ['ps-04', 'PowerShell — скрипти і автоматизація', `
<p class="card-lead">Скрипти PowerShell (.ps1) — потужний засіб автоматизації. Дозволяють автоматизувати будь-яке адміністрування: масове перейменування, управління юзерами, налаштування системи.</p>
<table class="card-table">
<tr><th>Тема</th><th>Приклад</th></tr>
<tr><td>Перевірка прав адміна</td><td><code>([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole("Administrator")</code></td></tr>
<tr><td>Масове перейменування файлів</td><td><code>Get-ChildItem *.txt | Rename-Item -NewName {$_.Name -replace "old","new"}</code></td></tr>
<tr><td>Дозволити виконання скриптів</td><td><code>Set-ExecutionPolicy RemoteSigned -Scope CurrentUser</code></td></tr>
<tr><td>Запустити скрипт</td><td><code>.\script.ps1</code> або <code>& "C:\path\script.ps1"</code></td></tr>
<tr><td>Планувальник + PS скрипт</td><td>Аргументи: <code>-ExecutionPolicy Bypass -File "C:\script.ps1"</code></td></tr>
</table>
<div class="card-note">⚠️ ExecutionPolicy за замовчуванням — Restricted (скрипти заблоковано). RemoteSigned дозволяє локальні скрипти і підписані завантажені. Bypass — все дозволено (тільки для тестів). Перевірити: <code>Get-ExecutionPolicy</code>.</div>`, 'pro'],

];
