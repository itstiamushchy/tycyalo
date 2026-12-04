window.CARDS = window.CARDS || {};
const CARDS = window.CARDS;

CARDS['win-terminal'] = [

  ['wt-01', 'Windows Terminal — огляд', `
<p class="card-lead">Windows Terminal — сучасний термінал від Microsoft, що об'єднує CMD, PowerShell, WSL та інші оболонки в одному вікні з вкладками. Вбудований у Windows 11, для Windows 10 встановлюється з Store.</p>
<table class="card-table">
<tr><th>Функція</th><th>Деталі</th></tr>
<tr><td>Вкладки</td><td>Ctrl+Shift+T — нова вкладка; Ctrl+W — закрити; Ctrl+Tab — перемкнутись</td></tr>
<tr><td>Вибір оболонки</td><td>Натиснути «˅» поруч з «+» → вибрати CMD / PowerShell / WSL / Azure</td></tr>
<tr><td>Розділення екрану</td><td>Alt+Shift+D — розділити горизонтально; Alt+Shift+Plus — вертикально</td></tr>
<tr><td>Пошук у терміналі</td><td>Ctrl+Shift+F</td></tr>
<tr><td>Збільшити/зменшити</td><td>Ctrl+Колесо миші або Ctrl+= / Ctrl+–</td></tr>
</table>
<div class="card-note">⚠️ Відкрити: Пошук → «Terminal» або «Windows Terminal». Або ПКМ на робочому столі → «Відкрити в терміналі» (Windows 11). Встановити з Microsoft Store якщо відсутній.</div>`, 'user'],

  ['wt-02', 'Налаштування та теми', `
<p class="card-lead">Windows Terminal налаштовується через JSON-файл або графічний інтерфейс. Можна змінити шрифт, колірну схему, фонове зображення, прозорість, курсор, а також задати профіль за замовчуванням.</p>
<table class="card-table">
<tr><th>Налаштування</th><th>Шлях</th></tr>
<tr><td>Відкрити налаштування</td><td>Ctrl+, або «˅» → Параметри</td></tr>
<tr><td>Змінити кольорову схему</td><td>Параметри → Профіль → Вигляд → Кольорова схема (One Half Dark, Solarized…)</td></tr>
<tr><td>Змінити шрифт</td><td>Параметри → Профіль → Вигляд → Гарнітура шрифту (рекомендовано: Cascadia Code)</td></tr>
<tr><td>Прозорість фону</td><td>Параметри → Профіль → Вигляд → Прозорість → Acrylic або задати %</td></tr>
<tr><td>Пряме редагування JSON</td><td>Параметри → лівий нижній кут «Відкрити JSON-файл»</td></tr>
</table>
<div class="card-note">⚠️ Шрифти з лігатурами (Cascadia Code, JetBrains Mono, Fira Code) роблять код читабельнішим: → відображається як стрілка, >= як ≥. Встановити: Microsoft Store → «Cascadia Code».</div>`, 'user'],

  ['wt-03', 'Профілі та WSL', `
<p class="card-lead">Профілі Windows Terminal — це збережені конфігурації оболонок. Можна мати профілі для PowerShell, CMD, WSL Ubuntu, SSH-підключень — кожен з власними кольорами і налаштуваннями.</p>
<table class="card-table">
<tr><th>Завдання</th><th>Дія</th></tr>
<tr><td>Створити новий профіль</td><td>Параметри → Профілі → Додати новий профіль → вибрати оболонку</td></tr>
<tr><td>Профіль SSH</td><td>Новий профіль → Командний рядок: <code>ssh user@host</code></td></tr>
<tr><td>Встановити WSL</td><td>PowerShell (адмін): <code>wsl --install</code> → перезавантаження → вибрати дистрибутив</td></tr>
<tr><td>Відкрити WSL у Terminal</td><td>«˅» → вибрати «Ubuntu» або дистрибутив</td></tr>
<tr><td>Профіль за замовчуванням</td><td>Параметри → Запуск → «Профіль за замовчуванням» → вибрати</td></tr>
</table>
<div class="card-note">⚠️ WSL 2 (Windows Subsystem for Linux) дозволяє запускати повноцінний Linux всередині Windows. Файли Windows доступні в Linux як /mnt/c/. Файли Linux — через \\\\wsl$\\ у Провіднику.</div>`, 'skilled'],

];
