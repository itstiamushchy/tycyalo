window.CARDS = window.CARDS || {};

window.CARDS['win-snap'] = [

  ['sn-01', 'Snap Layouts — способи активації', `
<p class="card-lead">Snap Layouts (Windows 11) — швидке розміщення вікон за шаблоном. Три способи активації: мишею, клавіатурою або перетягуванням.</p>
<table class="card-table">
<tr><th>Спосіб</th><th>Дія</th></tr>
<tr><td>Мишею (меню шаблонів)</td><td>Навести на кнопку «Розгорнути» ⬜ у заголовку вікна → вибрати зону в меню</td></tr>
<tr><td>Клавіатура — відкрити меню</td><td><kbd>Win</kbd>+<kbd>Z</kbd> → цифра зони (1–6) або клік</td></tr>
<tr><td>Перетягнути до краю (50/50)</td><td>Потягнути заголовок до лівого або правого краю екрана</td></tr>
<tr><td>Перетягнути до кута (25%)</td><td>Потягнути заголовок до будь-якого кута екрана</td></tr>
<tr><td>Snap Assist</td><td>Після snap першого вікна — клікнути по мініатюрі другого зі списку</td></tr>
<tr><td>Прибрати snap</td><td><kbd>Win</kbd>+<kbd>↑</kbd> (розгорнути на весь екран) або потягнути заголовок геть</td></tr>
</table>
<div class="card-note">⚠️ Snap Layouts (меню шаблонів + Win+Z) — тільки Windows 11. У Windows 10 доступний лише базовий snap перетягуванням до краю/кута. Якщо меню не з'являється: Параметри → Система → Багатозадачність → Snap Windows → увімкнути.</div>`, 'novice'],

  ['sn-02', 'Snap Groups — групи вікон', `
<p class="card-lead">Snap Groups зберігають розташування кількох вікон як групу. При наведенні на програму в панелі завдань видно мініатюру всієї групи — відновити одним кліком.</p>
<table class="card-table">
<tr><th>Дія</th><th>Спосіб</th></tr>
<tr><td>Створити групу</td><td>Розмістити вікна через Snap Layouts — група створюється автоматично</td></tr>
<tr><td>Відновити всю групу</td><td>Навести на програму в панелі завдань → клікнути по мініатюрі групи</td></tr>
<tr><td>Мінімізувати всю групу</td><td>Клік по значку програми в панелі, коли група активна</td></tr>
<tr><td>Перемкнутися між групами</td><td><kbd>Alt</kbd>+<kbd>Tab</kbd> — snap-група відображається як один елемент</td></tr>
<tr><td>Розірвати групу</td><td>Перетягнути будь-яке вікно групи в інше місце</td></tr>
</table>
<div class="card-note">⚠️ Snap Groups — функція Windows 11, вмикається автоматично разом зі Snap Layouts. Якщо мініатюра групи не відображається в панелі завдань: Параметри → Система → Багатозадачність → Snap Windows → «Показувати застосунки Snap, якщо навести на значок на панелі завдань».</div>`, 'user'],

  ['sn-03', 'FancyZones (PowerToys) — базовий огляд', `
<p class="card-lead">FancyZones — інструмент з Microsoft PowerToys. Дозволяє створити власні зони розміщення будь-якої форми, далеко за межі 6 стандартних шаблонів Windows 11.</p>
<table class="card-table">
<tr><th>Дія</th><th>Комбінація / спосіб</th></tr>
<tr><td>Відкрити редактор зон</td><td><kbd>Win</kbd>+<kbd>Shift</kbd>+<kbd>&#96;</kbd> (backtick, над Tab)</td></tr>
<tr><td>Перетягнути вікно у зону</td><td>Утримати <kbd>Shift</kbd> + перетягнути мишею</td></tr>
<tr><td>Перемістити між зонами</td><td><kbd>Win</kbd>+<kbd>←</kbd>/<kbd>→</kbd> (потрібен Override Windows Snap)</td></tr>
<tr><td>Цикл вікон в одній зоні</td><td><kbd>Win</kbd>+<kbd>PgUp</kbd> / <kbd>PgDn</kbd></td></tr>
<tr><td>Застосувати layout за номером</td><td><kbd>Win</kbd>+<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+[цифра] (попередньо призначити в редакторі)</td></tr>
</table>
<div class="card-note">💡 FancyZones — частина Microsoft PowerToys (безкоштовно). Встановити: Microsoft Store або GitHub (microsoft/PowerToys). Незамінний для ultrawide-моніторів та роботи з кількома вікнами одночасно.</div>`, 'skilled'],

  ['sn-04', 'Snap Layouts — 6 шаблонів: що і коли', `
<p class="card-lead">Windows 11 пропонує 6 стандартних шаблонів розміщення вікон. Шаблон вибирається при наведенні на кнопку «Розгорнути» або через <kbd>Win</kbd>+<kbd>Z</kbd>.</p>
<table class="card-table">
<tr><th>Шаблон</th><th>Розподіл</th><th>Коли використовувати</th></tr>
<tr><td>50/50 горизонтально</td><td>2 рівні колонки</td><td>Порівняти два документи, браузер + редактор</td></tr>
<tr><td>70/30</td><td>Широка ліва + вузька права</td><td>Основна робота зліва, довідка / чат справа</td></tr>
<tr><td>3 рівні колонки</td><td>33/33/33</td><td>Три незалежні потоки: код + браузер + термінал</td></tr>
<tr><td>1 велике + 2 справа</td><td>50% ліво + 25%+25% право</td><td>Відео або основний редактор + два допоміжних вікна</td></tr>
<tr><td>Сітка 2×2</td><td>4 рівні квадранти</td><td>Одночасний нагляд за 4 вікнами</td></tr>
<tr><td>3 колонки, широка центральна</td><td>Вузька + широка + вузька</td><td>Основна задача в центрі, контекст по боках</td></tr>
</table>
<div class="card-note">💡 Набір шаблонів залежить від роздільної здатності та пропорцій монітора — на вузьких екранах частина шаблонів може не відображатися. На ширококутних (ultrawide) шаблонів більше. Для повністю кастомних зон — FancyZones.</div>`, 'skilled'],

  ['sn-05', 'Snap Layouts — повні клавіатурні скорочення', `
<p class="card-lead">Windows 11 має розширений набір клавіш для snap-розміщення вікон. Більшість з них перенесено з PowerToys у стандартний Windows.</p>
<table class="card-table">
<tr><th>Комбінація</th><th>Дія</th></tr>
<tr><td><kbd>Win</kbd>+<kbd>Z</kbd></td><td>Відкрити меню Snap Layouts для активного вікна</td></tr>
<tr><td><kbd>Win</kbd>+<kbd>←</kbd></td><td>Snap ліворуч (50%)</td></tr>
<tr><td><kbd>Win</kbd>+<kbd>→</kbd></td><td>Snap праворуч (50%)</td></tr>
<tr><td><kbd>Win</kbd>+<kbd>↑</kbd></td><td>Розгорнути на весь екран</td></tr>
<tr><td><kbd>Win</kbd>+<kbd>↓</kbd></td><td>Мінімізувати / відновити попередній розмір</td></tr>
<tr><td><kbd>Win</kbd>+<kbd>Alt</kbd>+<kbd>↑</kbd></td><td>Snap у верхню половину екрана (25%)</td></tr>
<tr><td><kbd>Win</kbd>+<kbd>Alt</kbd>+<kbd>↓</kbd></td><td>Snap у нижню половину екрана (25%)</td></tr>
<tr><td><kbd>Win</kbd>+<kbd>←</kbd> потім <kbd>Win</kbd>+<kbd>↑</kbd></td><td>Snap у верхній лівий кут (25%)</td></tr>
<tr><td><kbd>Win</kbd>+<kbd>Shift</kbd>+<kbd>←</kbd>/<kbd>→</kbd></td><td>Перемістити вікно на інший монітор</td></tr>
</table>
<div class="card-note">⚠️ <kbd>Win</kbd>+<kbd>Alt</kbd>+<kbd>↑</kbd>/<kbd>↓</kbd> (snap у половину) — тільки Windows 11. У Windows 10 ці комбінації не працюють. <kbd>Win</kbd>+<kbd>Z</kbd> — також тільки Windows 11.</div>`, 'skilled'],

  ['sn-06', 'Snap Layouts — налаштування та усунення проблем', `
<p class="card-lead">Snap можна гнучко налаштувати або вимкнути. Більшість параметрів — у Параметри → Система → Багатозадачність → Snap Windows.</p>
<table class="card-table">
<tr><th>Параметр</th><th>Що робить</th></tr>
<tr><td>Snap Windows (головний перемикач)</td><td>Вмикає / вимикає весь snap цілком</td></tr>
<tr><td>Показати snap-макети при наведенні</td><td>Меню шаблонів при наведенні на кнопку «Розгорнути»</td></tr>
<tr><td>Показати застосунки Snap на панелі завдань</td><td>Мініатюра Snap Group при наведенні на значок</td></tr>
<tr><td>Snap Assist після розміщення першого</td><td>Показати мініатюри для заповнення решти зон</td></tr>
<tr><td>Snap через перетягування</td><td>Дозволити snap потягом заголовка до краю</td></tr>
</table>
<div class="card-note">🔧 Часті проблеми: меню не з'являється — перевірити, що перемикач увімкнено; snap не працює в певному застосунку — деякі програми блокують snap (наприклад, Discord); конфлікт з FancyZones — якщо увімкнено «Override Windows Snap», стандартні гарячі клавіші snap передаються FancyZones.</div>`, 'user'],

  ['sn-07', 'FancyZones — встановлення та перший запуск', `
<p class="card-lead">FancyZones — частина безкоштовного пакету Microsoft PowerToys. Три хвилини на встановлення, і кастомні зони готові.</p>
<table class="card-table">
<tr><th>Крок</th><th>Дія</th></tr>
<tr><td>1. Встановити PowerToys</td><td>Microsoft Store: пошук «PowerToys» → Встановити; або <code>winget install Microsoft.PowerToys</code></td></tr>
<tr><td>2. Відкрити налаштування</td><td>Запустити PowerToys → лівий список → FancyZones</td></tr>
<tr><td>3. Увімкнути</td><td>Перемикач «Enable FancyZones» → On</td></tr>
<tr><td>4. Відкрити редактор зон</td><td>Кнопка «Launch layout editor» або <kbd>Win</kbd>+<kbd>Shift</kbd>+<kbd>&#96;</kbd></td></tr>
<tr><td>5. Вибрати або створити layout</td><td>Вибрати шаблон зі списку або натиснути «+» для кастомного</td></tr>
<tr><td>6. Snap вікна</td><td>Перетягнути вікно, утримуючи <kbd>Shift</kbd>, — зони підсвічуються</td></tr>
</table>
<div class="card-note">💡 Після встановлення PowerToys іконка з'являється в системному треї. FancyZones не замінює стандартний snap — вони працюють паралельно, якщо не увімкнено «Override Windows Snap». GitHub: <code>microsoft/PowerToys</code>.</div>`, 'novice'],

  ['sn-08', 'FancyZones — редактор зон: Grid і Canvas', `
<p class="card-lead">FancyZones має два типи кастомних layout: Grid (сітка) і Canvas (вільне розміщення). Відкрити редактор: <kbd>Win</kbd>+<kbd>Shift</kbd>+<kbd>&#96;</kbd>.</p>
<table class="card-table">
<tr><th>Тип / дія</th><th>Деталі</th></tr>
<tr><td><strong>Grid</strong> — сітка</td><td>Старт: 3 рівні колонки. Зони не перекриваються, заповнюють весь екран</td></tr>
<tr><td>Grid: розділити зону</td><td>Клік на межу зони або <kbd>S</kbd> / <kbd>Shift</kbd>+<kbd>S</kbd></td></tr>
<tr><td>Grid: повернути роздільник</td><td>Утримати <kbd>Shift</kbd> під час кліку на межу</td></tr>
<tr><td>Grid: об'єднати зони</td><td>Виділити кілька зон мишею → кнопка «Merge» або <kbd>Delete</kbd></td></tr>
<tr><td><strong>Canvas</strong> — вільне</td><td>Старт: одна зона. Зони можуть перекриватися, довільний розмір</td></tr>
<tr><td>Canvas: переміщення зони</td><td>Стрілки = 10 px; <kbd>Ctrl</kbd>+стрілки = 1 px</td></tr>
<tr><td>Canvas: зміна розміру</td><td><kbd>Shift</kbd>+стрілки = 10 px; <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+стрілки = 2 px</td></tr>
<tr><td>Відступи між зонами</td><td>Параметр «Space around zones» в Settings</td></tr>
<tr><td>Файл кастомних layout</td><td><code>%LocalAppData%\Microsoft\PowerToys\FancyZones\custom-layouts.json</code></td></tr>
</table>
<div class="card-note">💡 Grid — для більшості випадків: стабільна сітка без перекриттів. Canvas — для нестандартних сценаріїв: кілька вікон в одному «регіоні» або зони різної висоти. Редактор зон кольори, прозорість і відступи зон налаштовуються в PowerToys Settings → FancyZones → Zone appearance.</div>`, 'skilled'],

  ['sn-09', 'FancyZones — Override Windows Snap', `
<p class="card-lead">Режим Override дозволяє використовувати стандартні клавіші <kbd>Win</kbd>+стрілки для переміщення між зонами FancyZones замість стандартного snap Windows.</p>
<table class="card-table">
<tr><th>Параметр / дія</th><th>Результат</th></tr>
<tr><td>Override Windows Snap: увімкнено</td><td><kbd>Win</kbd>+<kbd>←</kbd>/<kbd>→</kbd> переміщують вікно між зонами FancyZones</td></tr>
<tr><td>Режим «Zone index»</td><td><kbd>Win</kbd>+<kbd>←</kbd>/<kbd>→</kbd> — перехід до попередньої/наступної зони за номером</td></tr>
<tr><td>Режим «Relative position»</td><td><kbd>Win</kbd>+<kbd>←</kbd>/<kbd>→</kbd>/<kbd>↑</kbd>/<kbd>↓</kbd> — перехід у відносному напрямку на екрані</td></tr>
<tr><td>НЕ перекривається завжди</td><td><kbd>Win</kbd>+<kbd>Shift</kbd>+<kbd>←</kbd>/<kbd>→</kbd> — переміщення між моніторами (завжди стандартне)</td></tr>
<tr><td>Цикл вікон у зоні</td><td><kbd>Win</kbd>+<kbd>PgUp</kbd>/<kbd>PgDn</kbd> — перемикання між вікнами в одній зоні</td></tr>
<tr><td>Швидке застосування layout</td><td><kbd>Win</kbd>+<kbd>Ctrl</kbd>+<kbd>Alt</kbd>+[цифра] — призначити в редакторі → перемикати без відкриття редактора</td></tr>
</table>
<div class="card-note">⚠️ При увімкненому Override стандартний snap Windows (50/50 через Win+←/→) більше не працює для FancyZones-моніторів. Якщо потрібен і стандартний snap, і FancyZones — залишити Override вимкненим, snap у зони робити через Shift+перетягування.</div>`, 'user'],

  ['sn-10', 'FancyZones — мульти-монітор', `
<p class="card-lead">FancyZones підтримує різні layout на кожному моніторі незалежно. Є кілька режимів взаємодії між моніторами.</p>
<table class="card-table">
<tr><th>Параметр</th><th>Що робить</th></tr>
<tr><td>Show zones on all monitors</td><td>Під час перетягування зони підсвічуються на всіх моніторах (не тільки активному). Може знизити продуктивність</td></tr>
<tr><td>Allow zones to span across monitors</td><td>Одна зона може охоплювати кілька моніторів. Вимагає однакового DPI-масштабування на всіх</td></tr>
<tr><td>Move windows between zones across monitors</td><td>Win+стрілки переміщують вікно між зонами різних моніторів (за Override). Вимкнено = цикл лише по поточному монітору</td></tr>
<tr><td>Rotate windows across monitors</td><td>Перенести вікно на наступний монітор: <kbd>Alt</kbd>+<kbd>X</kbd> потім <kbd>←</kbd>/<kbd>→</kbd></td></tr>
<tr><td>Open editor on the display</td><td>На якому моніторі відкривається редактор зон</td></tr>
<tr><td>Різний DPI на моніторах</td><td>Вікно може зсунутися на кілька пікселів від краю зони — це відоме обмеження для DPI-несумісних застосунків</td></tr>
</table>
<div class="card-note">💡 Найкраща практика для мульти-монітора: не вмикати «span across monitors» якщо монітори з різним DPI. Кожному монітору можна призначити свій layout в редакторі — зони на кожному екрані незалежні.</div>`, 'pro'],

  ['sn-11', 'FancyZones — виключення застосунків', `
<p class="card-lead">Деякі програми несумісні з FancyZones або їх небажано snap-ати в зони. Є список виключень і відомі несумісні застосунки.</p>
<table class="card-table">
<tr><th>Дія / програма</th><th>Деталі</th></tr>
<tr><td>Додати виключення</td><td>PowerToys Settings → FancyZones → «Exclude applications» → ввести ім'я файлу (по одному на рядок). <code>Notepad</code> виключає і <code>Notepad.exe</code>, і <code>Notepad++.exe</code></td></tr>
<tr><td>Snap elevated-застосунків</td><td>Не працює за замовчуванням. Вирішення: запустити PowerToys від адміністратора</td></tr>
<tr><td>Програми, що потребують адмін</td><td><code>HWiNFO64</code>, <code>TeamSpeak 3</code> — потрібен PowerToys від адміна</td></tr>
<tr><td>Несумісні (не snap-ляться)</td><td>Hyper-V Connection, VMware Workstation Player, TeamViewer, Parsec, RemoteApp, GoToWebinar, Origin, UPlay</td></tr>
<tr><td>Проблеми зі скріншот-програмами</td><td><code>ShareX</code> — додати у виключення; <code>Screenpresso</code> — немає вирішення; <code>Greenshot</code> — виправлено в нових версіях</td></tr>
<tr><td>Редактор не відкривається</td><td>Конфлікт з <code>RivaTunerStatisticsServer</code> (MSI Afterburner) — закрити перед роботою</td></tr>
</table>
<div class="card-note">⚠️ Якщо програма не snap-ляється в зону — спочатку перевірити, чи не в списку несумісних. Якщо там немає — додати у виключення, перезапустити PowerToys. Snap elevated-застосунків (Task Manager, Windows Terminal від адміна) потребує PowerToys від адміністратора.</div>`, 'user'],

  ['sn-12', 'FancyZones — CLI-інтерфейс', `
<p class="card-lead">FancyZones має командний рядок для керування layout без відкриття редактора. Корисно для скриптів та автоматизації зміни розкладки.</p>
<table class="card-table">
<tr><th>Команда</th><th>Дія</th></tr>
<tr><td><code>ls</code></td><td>Список усіх доступних layout (ID + назва)</td></tr>
<tr><td><code>active</code></td><td>Показати активний layout поточного монітора</td></tr>
<tr><td><code>s &lt;layout&gt;</code></td><td>Застосувати layout за назвою або UUID на поточному моніторі</td></tr>
<tr><td><code>s &lt;layout&gt; --all</code></td><td>Застосувати layout на всіх моніторах</td></tr>
<tr><td><code>s &lt;layout&gt; --monitor 2</code></td><td>Застосувати layout на конкретному моніторі (номер з <code>m</code>)</td></tr>
<tr><td><code>m</code></td><td>Список моніторів</td></tr>
<tr><td><code>e</code></td><td>Відкрити редактор зон</td></tr>
<tr><td><code>hk</code></td><td>Показати призначені гарячі клавіші</td></tr>
<tr><td><code>shk &lt;key&gt; &lt;layout-UUID&gt;</code></td><td>Призначити гарячу клавішу для layout</td></tr>
<tr><td><code>rhk &lt;key&gt;</code></td><td>Видалити гарячу клавішу</td></tr>
</table>
<div class="card-note">⚠️ CLI-виконуваний файл: <code>PowerToys.FancyZones.CLI.exe</code> (в папці встановлення PowerToys). Вимагає запущеного <code>PowerToys.FancyZones.exe</code>. Відомий баг: <code>ls</code> може повертати «Error: File not found: layout-templates.json» — зміна PATH не допомагає (issue #52186).</div>`, 'pro'],

];
