// data/windows/gmail.js — Картки Gmail (Windows / Chrome)
// Формат: CARDS['node-id'] = [ [id, title, html, role], ... ]
// Оновлено: 30.11.2026 — новий формат: card-lead + card-table + card-note

window.CARDS = window.CARDS || {};

// ─── ПОШУК ────────────────────────────────────────────────────────────────────

window.CARDS['gmail-search'] = [

  ['gs-01', 'Пошук: хто надіслав і кому',
   `<p class="card-lead">Оператори для точного фільтрування за відправником, отримувачем і списками розсилки. Можна поєднувати між собою через пробіл (AND).</p>
<table class="card-table">
<tr><th>Оператор</th><th>Значення</th></tr>
<tr><td><code>from:іван</code></td><td>Листи від відправника (ім'я або домен)</td></tr>
<tr><td><code>to:адреса</code></td><td>Листи до отримувача</td></tr>
<tr><td><code>cc:адреса</code></td><td>Є в полі «Копія» (Cc)</td></tr>
<tr><td><code>bcc:адреса</code></td><td>Є в полі «Прихована копія» (Bcc)</td></tr>
<tr><td><code>deliveredto:адреса</code></td><td>Доставлено на цю адресу (кілька скриньок)</td></tr>
<tr><td><code>list:адреса</code></td><td>Листи з конкретної поштової розсилки</td></tr>
<tr><td><code>subject:слово</code></td><td>Слово лише в темі листа</td></tr>
</table>
<div class="card-note">⚠️ <code>from:іван</code> знайде всіх Іванів (часткове співпадіння). Для точного збігу вкажи повну адресу: <code>from:"ivan@gmail.com"</code>. Оператор <code>bcc:</code> не знайде прихованих копій у чужих листах — лише в тих, де ти сам відправник. Приклад: <code>from:boss@company.com to:me</code> — листи від шефа особисто тобі.</div>`,
   'novice'],

  ['gs-02', 'Пошук: дата та розмір листа',
   `<p class="card-lead">Звужуй результати за часом або вагою листа. Корисно для очищення скриньки від старих важких повідомлень.</p>
<table class="card-table">
<tr><th>Оператор</th><th>Значення</th></tr>
<tr><td><code>older_than:1y</code></td><td>Старіші за період (d=дні, m=міс, y=роки)</td></tr>
<tr><td><code>newer_than:7d</code></td><td>Новіші за 7 днів</td></tr>
<tr><td><code>after:2026/01/31</code></td><td>Після дати (РРРР/ММ/ДД)</td></tr>
<tr><td><code>before:2026/05/01</code></td><td>До дати (РРРР/ММ/ДД)</td></tr>
<tr><td><code>larger:10M</code></td><td>Більше 10 МБ (K=КБ, M=МБ)</td></tr>
<tr><td><code>smaller:500K</code></td><td>Менше 500 КБ</td></tr>
<tr><td><code>size:1000000</code></td><td>Більше N байт (точне значення)</td></tr>
</table>
<div class="card-note">⚠️ Оператори <code>older_than:</code>/<code>newer_than:</code> розраховуються від поточного моменту і не підходять для фільтрів Gmail (фільтри не підтримують часові оператори — використовуй Google Apps Script). Приклад очищення: <code>older_than:1y larger:5M -is:starred</code> — знайде старі важкі листи без зірочки.</div>`,
   'skilled'],

  ['gs-03', 'Пошук: статус і місце зберігання',
   `<p class="card-lead">Оператори <code>is:</code> та <code>in:</code> фільтрують за станом листа і папкою. Незамінні для пошуку непрочитаного або того, що потрапило у спам.</p>
<table class="card-table">
<tr><th>Оператор</th><th>Значення</th></tr>
<tr><td><code>is:unread</code></td><td>Непрочитані</td></tr>
<tr><td><code>is:read</code></td><td>Прочитані</td></tr>
<tr><td><code>is:starred</code></td><td>Позначені зірочкою</td></tr>
<tr><td><code>is:important</code></td><td>Позначені системою як важливі</td></tr>
<tr><td><code>is:snoozed</code></td><td>Відкладені (snooze)</td></tr>
<tr><td><code>is:muted</code></td><td>Ігноровані ланцюжки</td></tr>
<tr><td><code>is:chat</code></td><td>Збережені чати (Google Chat)</td></tr>
<tr><td><code>in:inbox</code></td><td>У «Вхідних»</td></tr>
<tr><td><code>in:sent</code></td><td>У «Надісланих»</td></tr>
<tr><td><code>in:drafts</code></td><td>У «Чернетках»</td></tr>
<tr><td><code>in:spam</code></td><td>У «Спамі»</td></tr>
<tr><td><code>in:trash</code></td><td>У «Кошику»</td></tr>
<tr><td><code>in:anywhere</code></td><td>Скрізь: спам + кошик + архів</td></tr>
</table>
<div class="card-note">⚠️ Звичайний пошук не шукає у спамі і кошику — потрібен <code>in:spam</code> або <code>in:anywhere</code>. Оператор <code>is:important</code> залежить від автоматичного алгоритму Google і може не збігатись з твоїми очікуваннями. Приклад: <code>in:spam is:unread newer_than:30d</code> — свіжий непрочитаний спам за місяць.</div>`,
   'user'],

  ['gs-04', 'Пошук: категорії і мітки',
   `<p class="card-lead">Gmail автоматично розподіляє пошту по вкладках. Оператор <code>category:</code> дозволяє шукати в кожній з них, а <code>label:</code> — у власних папках.</p>
<table class="card-table">
<tr><th>Оператор</th><th>Значення</th></tr>
<tr><td><code>category:primary</code></td><td>Вкладка «Основні»</td></tr>
<tr><td><code>category:social</code></td><td>Вкладка «Соцмережі»</td></tr>
<tr><td><code>category:promotions</code></td><td>Вкладка «Промоакції»</td></tr>
<tr><td><code>category:updates</code></td><td>Вкладка «Оновлення»</td></tr>
<tr><td><code>category:forums</code></td><td>Вкладка «Форуми»</td></tr>
<tr><td><code>category:reservations</code></td><td>Автовизначені бронювання</td></tr>
<tr><td><code>category:purchases</code></td><td>Автовизначені чеки й покупки</td></tr>
<tr><td><code>label:назва</code></td><td>Листи з конкретною міткою</td></tr>
<tr><td><code>has:userlabels</code></td><td>Мають хоча б одну твою мітку</td></tr>
<tr><td><code>has:nouserlabels</code></td><td>Без жодної твоєї мітки</td></tr>
<tr><td><code>label:^unsub</code></td><td>Всі розсилки (недокументований оператор)</td></tr>
</table>
<div class="card-note">⚠️ Категорії (<code>primary</code>, <code>social</code> тощо) доступні лише якщо увімкнені вкладки в налаштуваннях. Кольорові зірочки шукай через <code>has:red-star</code>, <code>has:blue-star</code>, <code>has:yellow-bang</code> тощо. Мітки з пробілом беруться в дужки: <code>label:(моя мітка)</code>. Приклад: <code>category:promotions older_than:3m is:unread</code> — стара непрочитана реклама.</div>`,
   'user'],

  ['gs-05', 'Пошук: вкладення і Google-файли',
   `<p class="card-lead">Знаходь листи з прикріпленими файлами, посиланнями на Google Диск, Docs, Sheets або YouTube — навіть якщо не пам'ятаєш тему листа.</p>
<table class="card-table">
<tr><th>Оператор</th><th>Значення</th></tr>
<tr><td><code>has:attachment</code></td><td>Є будь-яке вкладення</td></tr>
<tr><td><code>filename:pdf</code></td><td>Тип файлу або точна назва вкладення</td></tr>
<tr><td><code>has:drive</code></td><td>Є посилання на Google Диск</td></tr>
<tr><td><code>has:document</code></td><td>Є Google Документ</td></tr>
<tr><td><code>has:spreadsheet</code></td><td>Є Google Таблиця</td></tr>
<tr><td><code>has:presentation</code></td><td>Є Google Презентація</td></tr>
<tr><td><code>has:youtube</code></td><td>Є посилання на YouTube</td></tr>
<tr><td><code>rfc822msgid:код</code></td><td>Пошук за технічним ID листа</td></tr>
</table>
<div class="card-note">⚠️ <code>filename:pdf</code> знаходить PDF-вкладення, але не PDF, що надіслані через посилання на Диск — для них потрібен <code>has:drive</code>. <code>rfc822msgid:</code> — технічний ідентифікатор зі заголовку листа, корисний при розборі скарг на доставку. Приклад: <code>has:attachment filename:xlsx from:boss@company.com</code> — Excel-файли від шефа.</div>`,
   'skilled'],

  ['gs-06', 'Пошук: логіка запитів та шпаргалка',
   `<p class="card-lead">Комбінуй оператори через AND (пробіл), OR і дужки. Тут зібрані готові запити для найчастіших завдань.</p>
<table class="card-table">
<tr><th>Синтаксис</th><th>Дія</th></tr>
<tr><td><code>"точна фраза"</code></td><td>Точний збіг тексту</td></tr>
<tr><td><code>-слово</code></td><td>Виключити слово або умову</td></tr>
<tr><td><code>A OR B</code> або <code>{A B}</code></td><td>Принаймні одна з умов</td></tr>
<tr><td><code>(A B)</code></td><td>Групування умов</td></tr>
<tr><td><code>+слово</code></td><td>Точний збіг без синонімів</td></tr>
<tr><td><code>A AROUND 5 B</code></td><td>Два слова на відстані ≤5 слів</td></tr>
</table>
<p style="margin:10px 0 4px;font-size:0.85em;font-weight:600">Готові запити:</p>
<table class="card-table">
<tr><td><code>older_than:1y -is:starred</code></td><td>Старі листи без зірочки (для видалення)</td></tr>
<tr><td><code>older_than:1y larger:5M</code></td><td>Старі важкі листи (звільнення місця)</td></tr>
<tr><td><code>older_than:6m category:promotions is:unread</code></td><td>Стара непрочитана реклама</td></tr>
<tr><td><code>-in:inbox -in:sent -in:drafts -in:spam -in:trash</code></td><td>Лише архів</td></tr>
</table>
<div class="card-note">⚠️ Пробіл між операторами — це AND, тобто обидві умови мають виконуватись. OR завжди пишеться великими літерами. Дужки важливі: <code>from:(ivan OR maria)</code> — правильно, <code>from:ivan OR maria</code> — знайде всі листи від ivan АБО будь-що зі словом maria. <code>AROUND</code> не працює у фільтрах.</div>`,
   'pro'],
];

// ─── ГАРЯЧІ КЛАВІШІ ───────────────────────────────────────────────────────────

window.CARDS['gmail-hotkeys'] = [

  ['gh-01', 'Гарячі клавіші: навігація по пошті',
   `<p class="card-lead">Клавіатурна навігація по Gmail без миші. Перед використанням потрібно увімкнути гарячі клавіші в налаштуваннях.</p>
<table class="card-table">
<tr><th>Клавіша</th><th>Дія</th></tr>
<tr><td><kbd>/</kbd></td><td>Перейти у рядок пошуку</td></tr>
<tr><td><kbd>j / k</kbd></td><td>Наступний / попередній лист у списку</td></tr>
<tr><td><kbd>o</kbd> або <kbd>Enter</kbd></td><td>Відкрити виділений лист</td></tr>
<tr><td><kbd>u</kbd></td><td>Повернутись до списку листів</td></tr>
<tr><td><kbd>n / p</kbd></td><td>Наступне / попереднє повідомлення в ланцюжку</td></tr>
<tr><td><kbd>?</kbd></td><td>Показати всі гарячі клавіші</td></tr>
</table>
<div class="card-note">⚠️ Щоб увімкнути: Налаштування → Усі налаштування → Загальні → <strong>Швидкі клавіші → Увімкнути</strong> → Зберегти. Без цього жодна клавіша не спрацює. Гарячі клавіші не працюють, якщо курсор знаходиться в текстовому полі (рядок пошуку, тіло листа). Натисни <kbd>Escape</kbd>, щоб вийти з поля.</div>`,
   'novice'],

  ['gh-02', 'Гарячі клавіші: написання листа',
   `<p class="card-lead">Швидкий доступ до відповіді, пересилання і відправки без кліків мишею. Mac: <kbd>Cmd</kbd> замість <kbd>Ctrl</kbd>.</p>
<table class="card-table">
<tr><th>Клавіша</th><th>Дія</th></tr>
<tr><td><kbd>c</kbd></td><td>Написати новий лист (спливаюче вікно)</td></tr>
<tr><td><kbd>d</kbd></td><td>Новий лист у новій вкладці браузера</td></tr>
<tr><td><kbd>r</kbd></td><td>Відповісти відправнику</td></tr>
<tr><td><kbd>a</kbd></td><td>Відповісти всім учасникам</td></tr>
<tr><td><kbd>f</kbd></td><td>Переслати лист</td></tr>
<tr><td><kbd>Ctrl+Enter</kbd></td><td>Надіслати лист</td></tr>
<tr><td><kbd>Ctrl+Shift+C</kbd></td><td>Додати в «Копія» (Cc)</td></tr>
<tr><td><kbd>Ctrl+Shift+B</kbd></td><td>Додати в «Прихована» (Bcc)</td></tr>
</table>
<div class="card-note">⚠️ Клавіші <kbd>r</kbd>, <kbd>a</kbd>, <kbd>f</kbd> спрацьовують лише коли відкрито лист (не зі списку). <kbd>Ctrl+Enter</kbd> відправляє одразу без підтвердження — переконайся в правильності адресата перед натисканням. На Mac <kbd>Cmd+Enter</kbd>.</div>`,
   'skilled'],

  ['gh-03', 'Гарячі клавіші: дії з листами',
   `<p class="card-lead">Архівування, видалення, мітки і відкладення одним натисканням — прискорює обробку пошти в рази.</p>
<table class="card-table">
<tr><th>Клавіша</th><th>Дія</th></tr>
<tr><td><kbd>e</kbd></td><td>Архівувати (прибрати зі «Вхідних»)</td></tr>
<tr><td><kbd>#</kbd></td><td>Видалити в Кошик</td></tr>
<tr><td><kbd>!</kbd></td><td>Позначити як спам</td></tr>
<tr><td><kbd>s</kbd></td><td>Додати / зняти зірочку</td></tr>
<tr><td><kbd>Shift+I</kbd></td><td>Позначити як прочитане</td></tr>
<tr><td><kbd>Shift+U</kbd></td><td>Позначити як непрочитане</td></tr>
<tr><td><kbd>b</kbd></td><td>Відкласти (snooze) — вибір часу</td></tr>
<tr><td><kbd>m</kbd></td><td>Ігнорувати ланцюжок (mute)</td></tr>
<tr><td><kbd>v</kbd></td><td>Перемістити до папки / мітки</td></tr>
<tr><td><kbd>l</kbd></td><td>Присвоїти мітку</td></tr>
<tr><td><kbd>z</kbd></td><td>Скасувати останню дію (undo)</td></tr>
</table>
<div class="card-note">⚠️ <kbd>e</kbd> (архів) ≠ видалення: лист залишається у «Вся пошта» і знаходиться пошуком. <kbd>#</kbd> переміщує в Кошик, звідки лист видаляється автоматично через 30 днів. <kbd>m</kbd> (mute) ховає ланцюжок — нові відповіді не потраплять у Вхідні. Скасувати mute: знайди лист і натисни <kbd>Shift+M</kbd>.</div>`,
   'user'],

  ['gh-04', 'Гарячі клавіші: масовий вибір і переходи',
   `<p class="card-lead">Масовий вибір листів для групових дій та швидкі переходи між папками без навігаційної панелі.</p>
<table class="card-table">
<tr><th>Клавіша</th><th>Дія</th></tr>
<tr><td><kbd>*a</kbd></td><td>Вибрати всі листи на сторінці</td></tr>
<tr><td><kbd>*n</kbd></td><td>Скасувати вибір усіх</td></tr>
<tr><td><kbd>*r</kbd></td><td>Вибрати всі прочитані</td></tr>
<tr><td><kbd>*u</kbd></td><td>Вибрати всі непрочитані</td></tr>
<tr><td><kbd>*s</kbd></td><td>Вибрати зірочкові</td></tr>
<tr><td><kbd>gi</kbd></td><td>Перейти у «Вхідні»</td></tr>
<tr><td><kbd>gs</kbd></td><td>Перейти у «Із зірочкою»</td></tr>
<tr><td><kbd>gt</kbd></td><td>Перейти у «Надіслані»</td></tr>
<tr><td><kbd>gd</kbd></td><td>Перейти у «Чернетки»</td></tr>
<tr><td><kbd>ga</kbd></td><td>Перейти у «Уся пошта»</td></tr>
<tr><td><kbd>gl</kbd></td><td>Перейти до мітки (вводиш назву)</td></tr>
</table>
<div class="card-note">⚠️ <kbd>*</kbd> — це Shift+8. Масовий вибір (<kbd>*a</kbd> тощо) вибирає лише поточну сторінку (50–100 листів). Щоб вибрати більше — після <kbd>*a</kbd> з'явиться синє посилання «Вибрати всі бесіди». Переходи <kbd>g→літера</kbd>: натисни <kbd>g</kbd>, відпусти, потім одразу натисни літеру — не утримуй разом.</div>`,
   'pro'],
];

// ─── ФОРМАТУВАННЯ ─────────────────────────────────────────────────────────────

window.CARDS['gmail-format'] = [

  ['gf-01', 'Форматування: базові стилі тексту',
   `<p class="card-lead">Клавіші для жирного, курсиву, посилань і скидання форматування у вікні написання листа. Mac: <kbd>Cmd</kbd> замість <kbd>Ctrl</kbd>.</p>
<table class="card-table">
<tr><th>Клавіша</th><th>Дія</th></tr>
<tr><td><kbd>Ctrl+B</kbd></td><td><strong>Жирний</strong></td></tr>
<tr><td><kbd>Ctrl+I</kbd></td><td><em>Курсив</em></td></tr>
<tr><td><kbd>Ctrl+U</kbd></td><td>Підкреслений</td></tr>
<tr><td><kbd>Alt+Shift+5</kbd></td><td>Закреслений (Mac: Cmd+Shift+X)</td></tr>
<tr><td><kbd>Ctrl+K</kbd></td><td>Вставити / змінити гіперпосилання</td></tr>
<tr><td><kbd>Ctrl+\</kbd></td><td>Прибрати все форматування</td></tr>
</table>
<div class="card-note">⚠️ Форматування відображається у HTML-листах, але одержувач з поштовим клієнтом без підтримки HTML побачить звичайний текст. <kbd>Ctrl+\</kbd> скидає весь стиль виділеного тексту — зручно при вставці з Word. <kbd>Ctrl+K</kbd> не працює на порожньому місці — спочатку виділи текст, який стане посиланням.</div>`,
   'novice'],

  ['gf-02', 'Форматування: списки, відступи, вирівнювання',
   `<p class="card-lead">Структурування тексту листа: маркери, нумерація, цитати, відступи. Mac: <kbd>Cmd</kbd> замість <kbd>Ctrl</kbd>.</p>
<table class="card-table">
<tr><th>Клавіша</th><th>Дія</th></tr>
<tr><td><kbd>Ctrl+Shift+7</kbd></td><td>Нумерований список</td></tr>
<tr><td><kbd>Ctrl+Shift+8</kbd></td><td>Маркований список</td></tr>
<tr><td><kbd>Ctrl+Shift+9</kbd></td><td>Цитата (blockquote)</td></tr>
<tr><td><kbd>Ctrl+[</kbd></td><td>Зменшити відступ</td></tr>
<tr><td><kbd>Ctrl+]</kbd></td><td>Збільшити відступ</td></tr>
<tr><td><kbd>Ctrl+Shift+L</kbd></td><td>Вирівняти за лівим краєм</td></tr>
<tr><td><kbd>Ctrl+Shift+E</kbd></td><td>По центру</td></tr>
<tr><td><kbd>Ctrl+Shift+R</kbd></td><td>За правим краєм</td></tr>
<tr><td><kbd>Ctrl+Shift++</kbd></td><td>Збільшити розмір шрифту</td></tr>
<tr><td><kbd>Ctrl+Shift+-</kbd></td><td>Зменшити розмір шрифту</td></tr>
</table>
<div class="card-note">⚠️ Деякі комбінації (<kbd>Ctrl+[</kbd>, <kbd>Ctrl+]</kbd>) можуть конфліктувати з комбінаціями браузера — якщо не спрацьовує, використовуй панель форматування (кнопка «А» під текстом). Вирівнювання і відступи можуть некоректно відображатись у деяких поштових клієнтах (Outlook 2016 і старіші).</div>`,
   'skilled'],
];

// ─── ФІЛЬТРИ ──────────────────────────────────────────────────────────────────

window.CARDS['gmail-filters'] = [

  ['gfl-01', 'Фільтри Gmail: що це і для чого',
   `<p class="card-lead">Фільтр — автоматичне правило, яке Gmail застосовує до кожного нового листа: сортує, архівує, мітить або видаляє без твоєї участі.</p>
<table class="card-table">
<tr><th>Можливість</th><th>Деталі</th></tr>
<tr><td>Умови</td><td>Відправник, тема, слова, розмір, наявність вкладення</td></tr>
<tr><td>Дії</td><td>Архів, мітка, зірочка, переслати, видалити, «ніколи в спам»</td></tr>
<tr><td>Застосування</td><td>До нових листів; одноразово — до старих через галочку</td></tr>
<tr><td>Ліміт</td><td>До 1000 фільтрів на акаунт</td></tr>
</table>
<div class="card-note">⚠️ Фільтри не підтримують часові оператори (<code>older_than:</code>, <code>after:</code> тощо) — умова часу в полі пошуку при створенні фільтра просто ігнорується. Для автоматичного видалення за датою потрібен Google Apps Script. Фільтри обробляють листи в момент надходження, а не ретроспективно.</div>`,
   'novice'],

  ['gfl-02', 'Фільтри Gmail: як створити',
   `<p class="card-lead">Два способи створення фільтра: через рядок пошуку (рекомендовано — відразу бачиш що потрапляє під умову) або через налаштування.</p>
<table class="card-table">
<tr><th>Крок</th><th>Дія</th></tr>
<tr><td>1</td><td>Введи умову в рядок пошуку → натисни іконку ⚙ «Показати параметри пошуку» (праворуч)</td></tr>
<tr><td>2</td><td>Перевір результати пошуку — переконайся що під умову потрапляють потрібні листи</td></tr>
<tr><td>3</td><td>Натисни <strong>«Створити фільтр»</strong> у нижньому куті панелі</td></tr>
<tr><td>4</td><td>Вибери дії: архівувати, мітка, переслати тощо</td></tr>
<tr><td>5</td><td>За потреби — «Також застосувати до відповідних бесід» (для старих листів)</td></tr>
<tr><td>6</td><td>Натисни <strong>«Створити фільтр»</strong></td></tr>
</table>
<div class="card-note">⚠️ Альтернативний шлях: Налаштування → Усі налаштування → <strong>Фільтри та заблоковані адреси</strong> → Створити новий фільтр. Якщо вибрати «Також застосувати до відповідних бесід» — дія виконається одноразово для всіх наявних листів негайно. Відредагувати фільтр можна лише через Налаштування → Фільтри.</div>`,
   'skilled'],

  ['gfl-03', 'Фільтри Gmail: доступні дії',
   `<p class="card-lead">Перелік усіх дій, які можна задати у фільтрі. Можна поєднувати кілька дій для одного фільтра.</p>
<table class="card-table">
<tr><th>Дія</th><th>Результат</th></tr>
<tr><td>Пропустити вхідні</td><td>Автоматичний архів (не у «Вхідних»)</td></tr>
<tr><td>Позначити як прочитане</td><td>Без лічильника і сповіщення</td></tr>
<tr><td>Позначити зірочкою</td><td>Одразу у «Зірочкових»</td></tr>
<tr><td>Застосувати мітку</td><td>Сортування по папках-мітках</td></tr>
<tr><td>Переслати на</td><td>Копія на іншу пошту (адресу потрібно підтвердити)</td></tr>
<tr><td>Видалити</td><td>Одразу у «Кошик» (через 30 днів — безповоротно)</td></tr>
<tr><td>Ніколи не надсилати в спам</td><td>Довіряти відправнику назавжди</td></tr>
<tr><td>Завжди позначати як важливе</td><td>Алгоритм пріоритету ігнорується</td></tr>
<tr><td>Ніколи не позначати як важливе</td><td>Розсилки не займають місця у «Важливих»</td></tr>
</table>
<div class="card-note">⚠️ «Пересилання» у фільтрі — лише на заздалегідь підтверджені адреси (Налаштування → Пересилання). Дія «Видалити» не обходить Кошик — для безповоротного видалення потрібен Gmail API (GAS). Поєднуй «Пропустити вхідні» + «Позначити як прочитане» для безшумного архівування розсилок.</div>`,
   'user'],

  ['gfl-04', 'Фільтри Gmail: практичні приклади',
   `<p class="card-lead">Готові фільтри для типових задач: зачистка розсилок, сортування рахунків, захист важливих відправників від спаму.</p>
<table class="card-table">
<tr><th>Завдання</th><th>Умова фільтра</th><th>Дії</th></tr>
<tr><td>Всі розсилки → архів</td><td><code>category:promotions</code></td><td>Пропустити вхідні + Прочитане + мітка «Розсилки»</td></tr>
<tr><td>Листи від шефа → зірочка</td><td><code>from:boss@company.com</code></td><td>Зірочка + Ніколи в спам + Завжди важливе</td></tr>
<tr><td>Рахунки → папка «Бухгалтерія»</td><td><code>subject:(рахунок OR інвойс OR чек OR акт) has:attachment</code></td><td>Мітка «Бухгалтерія» + Ніколи в спам</td></tr>
<tr><td>GitHub сповіщення → архів</td><td><code>from:notifications@github.com</code></td><td>Пропустити вхідні + Прочитане + мітка «GitHub»</td></tr>
<tr><td>Стоп-розсилки → кошик</td><td><code>"відписатися" -is:important -from:company.com</code></td><td>Видалити</td></tr>
</table>
<div class="card-note">⚠️ Перед активацією «Видалити» — протестуй умову пошуком: переконайся що під неї не потрапляють важливі листи. Фільтр з <code>-from:company.com</code> як виняток не захищає від підробки адреси (спуфінг). Для критично важливих відправників краще використовувати «Ніколи в спам» і «Завжди важливе».</div>`,
   'pro'],

  ['gfl-05', 'Масове видалення: 50+ листів одразу',
   `<p class="card-lead">Стандартний вибір у Gmail обмежений однією сторінкою. Ось як видалити тисячі листів за один раз через браузер.</p>
<table class="card-table">
<tr><th>Крок</th><th>Дія</th></tr>
<tr><td>1</td><td>Введи пошуковий запит (напр. <code>older_than:1y -is:starred</code>) → Enter</td></tr>
<tr><td>2</td><td>Натисни квадратик <strong>«Вибрати»</strong> у верхньому лівому куті (виділить ~50 листів)</td></tr>
<tr><td>3</td><td>Натисни синє посилання <strong>«Вибрати всі бесіди, що відповідають запиту»</strong></td></tr>
<tr><td>4</td><td>Натисни іконку 🗑️ <strong>«Видалити»</strong> → підтвердити</td></tr>
<tr><td>5</td><td>Щоб очистити Кошик: перейди у Кошик → «Очистити кошик»</td></tr>
</table>
<div class="card-note">⚠️ Працює лише у браузері на ПК (або «Версія для ПК» на смартфоні). Мобільний застосунок Gmail не підтримує масовий вибір усіх бесід. Листи після «Видалити» потрапляють у Кошик і остаточно зникають через 30 днів — або негайно через «Очистити кошик». При великій кількості листів (10 000+) операція може тривати кілька хвилин — не закривай вкладку.</div>`,
   'user'],
];

// ─── GOOGLE APPS SCRIPT ───────────────────────────────────────────────────────

window.CARDS['gmail-gas'] = [

  ['gg-01', 'Google Apps Script: що це і як почати',
   `<p class="card-lead">Google Apps Script (GAS) — безкоштовна хмарна платформа на базі JavaScript для автоматизації Gmail. Дозволяє те, чого не вміють фільтри: видалення за датою, збереження вкладень, авторозсилки за розкладом.</p>
<table class="card-table">
<tr><th>Крок</th><th>Дія</th></tr>
<tr><td>1</td><td>Перейди на <strong>script.google.com</strong> → «Новий проєкт»</td></tr>
<tr><td>2</td><td>Встав скрипт у редактор (замінюй функцію <code>myFunction</code>)</td></tr>
<tr><td>3</td><td>Натисни <strong>Зберегти (Ctrl+S)</strong></td></tr>
<tr><td>4</td><td>Натисни <strong>Виконати</strong> → при першому запуску: «Переглянути дозволи → Дозволити»</td></tr>
<tr><td>5</td><td>Перевір «Журнал виконання» (Ctrl+Enter) на наявність помилок</td></tr>
</table>
<div class="card-note">⚠️ При першому запуску з'явиться попередження «Цей застосунок не перевірено Google» — це нормально для власних скриптів. Натисни «Розширені» → «Перейти до [назва проєкту]». GAS має ліміти: безкоштовний акаунт — 100 листів/добу надсилань, час виконання — до 6 хвилин. Скрипт виконується на серверах Google, а не на твоєму комп'ютері.</div>`,
   'novice'],

  ['gg-02', 'Google Apps Script: основні команди GmailApp',
   `<p class="card-lead">Базові методи для читання, пошуку, переміщення листів і роботи з мітками через JavaScript-код.</p>
<table class="card-table">
<tr><th>Команда</th><th>Результат</th></tr>
<tr><td><code>GmailApp.search('запит')</code></td><td>Знайти ланцюжки (до 500 за раз)</td></tr>
<tr><td><code>GmailApp.search('запит', 0, 100)</code></td><td>З пагінацією: 100 з позиції 0</td></tr>
<tr><td><code>thread.moveToTrash()</code></td><td>Перемістити у «Кошик»</td></tr>
<tr><td><code>thread.moveToArchive()</code></td><td>Архівувати (прибрати зі Вхідних)</td></tr>
<tr><td><code>thread.markRead()</code></td><td>Позначити прочитаним</td></tr>
<tr><td><code>GmailApp.sendEmail(кому, тема, текст)</code></td><td>Надіслати лист</td></tr>
<tr><td><code>message.getAttachments()</code></td><td>Масив вкладень повідомлення</td></tr>
<tr><td><code>GmailApp.createLabel('Мітка')</code></td><td>Створити нову мітку</td></tr>
<tr><td><code>thread.addLabel(label)</code></td><td>Присвоїти мітку ланцюжку</td></tr>
</table>
<div class="card-note">⚠️ <code>GmailApp.search()</code> повертає масив <em>ланцюжків</em> (GmailThread), а не окремих листів. Щоб дістатися листів: <code>thread.getMessages()</code>. Максимум 500 ланцюжків за один виклик — для більших обсягів використовуй пагінацію в циклі. Метод <code>moveToTrash()</code> не видаляє безповоротно — лише в Кошик.</div>`,
   'skilled'],

  ['gg-03', 'Google Apps Script: готові скрипти',
   `<p class="card-lead">Два найпоширеніших сценарії: автовидалення старих листів і збереження вкладень на Google Диск. Копіюй і адаптуй під свої потреби.</p>
<table class="card-table">
<tr><th>Скрипт</th><th>Призначення</th></tr>
<tr><td>deleteOldEmails</td><td>Видалити листи старіші 1 року без зірочки (порціями по 100)</td></tr>
<tr><td>saveAttachmentsToDrive</td><td>Зберегти вкладення непрочитаних листів у папку на Диску</td></tr>
</table>
<pre style="background:#1e1e2e;color:#cdd6f4;padding:8px;border-radius:6px;overflow:auto;font-size:0.82em;margin:8px 0">function deleteOldEmails() {
  var threads = GmailApp.search(
    'older_than:1y -is:starred', 0, 100);
  for (var i = 0; i &lt; threads.length; i++)
    threads[i].moveToTrash();
  Logger.log('Видалено: ' + threads.length);
}</pre>
<pre style="background:#1e1e2e;color:#cdd6f4;padding:8px;border-radius:6px;overflow:auto;font-size:0.82em;margin:0">function saveAttachmentsToDrive() {
  var folder = DriveApp
    .getFoldersByName('Рахунки з пошти').next();
  var threads = GmailApp.search('has:attachment is:unread');
  threads.forEach(function(t) {
    t.getMessages().forEach(function(msg) {
      msg.getAttachments().forEach(function(att) {
        folder.createFile(att);
      });
    });
    t.markRead();
  });
}</pre>
<div class="card-note">⚠️ Перед запуском <code>saveAttachmentsToDrive</code> — переконайся що папка «Рахунки з пошти» існує на Google Диску, інакше скрипт впаде з помилкою <code>StopIteration</code>. Скрипт <code>deleteOldEmails</code> обробляє лише 100 ланцюжків за раз — для видалення тисяч листів запусти кілька разів або додай зовнішній цикл з лічильником.</div>`,
   'user'],

  ['gg-05', 'GAS: написання і відправка листів',
   `<p class="card-lead">Методи для надсилання листів, створення чернеток і відповідей прямо зі скрипта. Підходить для авторозсилок, сповіщень і персоналізованих повідомлень.</p>
<table class="card-table">
<tr><th>Команда</th><th>Результат</th></tr>
<tr><td><code>GmailApp.sendEmail('кому', 'Тема', 'Текст')</code></td><td>Звичайний текстовий лист</td></tr>
<tr><td><code>sendEmail(..., {htmlBody: '&lt;b&gt;HTML&lt;/b&gt;'})</code></td><td>Лист з HTML-розміткою</td></tr>
<tr><td><code>sendEmail(..., {attachments: [файл]})</code></td><td>Лист з вкладенням</td></tr>
<tr><td><code>GmailApp.createDraft('кому', 'Тема', 'Текст')</code></td><td>Створити чернетку (не відправляти)</td></tr>
<tr><td><code>message.reply('Текст')</code></td><td>Відповісти відправнику конкретного листа</td></tr>
<tr><td><code>message.replyAll('Текст')</code></td><td>Відповісти всім учасникам</td></tr>
<tr><td><code>message.forward('інший@gmail.com')</code></td><td>Переслати лист на іншу адресу</td></tr>
</table>
<div class="card-note">⚠️ Ліміт надсилань: 100 листів/добу (безкоштовний акаунт), 1500 (Google Workspace). <code>sendEmail</code> з <code>htmlBody</code>: третій аргумент (plain text) обов'язковий навіть якщо порожній — передай <code>''</code>. Вкладення — масив об'єктів Blob; отримати через <code>message.getAttachments()</code> або <code>DriveApp.getFileById(id).getBlob()</code>. Приклад: <code>GmailApp.sendEmail('boss@co.ua', 'Звіт', '', {htmlBody: '&lt;b&gt;Готово&lt;/b&gt;'})</code>.</div>`,
   'skilled'],

  ['gg-06', 'GAS: читання даних із листа',
   `<p class="card-lead">Методи для отримання метаданих і контенту листа: тема, відправник, дата, текст, вкладення. Використовуються у скриптах обробки пошти.</p>
<table class="card-table">
<tr><th>Команда</th><th>Результат</th></tr>
<tr><td><code>message.getSubject()</code></td><td>Тема листа (рядок)</td></tr>
<tr><td><code>message.getFrom()</code></td><td>Адреса і ім'я відправника</td></tr>
<tr><td><code>message.getTo()</code></td><td>Адреса отримувача</td></tr>
<tr><td><code>message.getDate()</code></td><td>Дата і час отримання (об'єкт Date)</td></tr>
<tr><td><code>message.getPlainBody()</code></td><td>Чистий текст без HTML-тегів</td></tr>
<tr><td><code>message.getBody()</code></td><td>Повний HTML-код листа</td></tr>
<tr><td><code>message.getAttachments()</code></td><td>Масив вкладень (Blob[])</td></tr>
<tr><td><code>message.isUnread()</code></td><td>true якщо непрочитаний</td></tr>
<tr><td><code>message.getId()</code></td><td>Унікальний ID листа (для Gmail API)</td></tr>
</table>
<div class="card-note">⚠️ <code>GmailApp.search()</code> повертає Thread, а не Message. Щоб дістатися листів: <code>var msgs = thread.getMessages()</code> — масив; <code>msgs[0]</code> — перший лист, <code>msgs[msgs.length-1]</code> — останній. <code>getBody()</code> містить HTML — для аналізу тексту краще <code>getPlainBody()</code>. Приклад: <code>if (msg.getFrom().includes('bank.ua') &amp;&amp; msg.isUnread()) { ... }</code>.</div>`,
   'skilled'],

  ['gg-07', 'GAS: керування мітками',
   `<p class="card-lead">Програмне створення, присвоєння і видалення міток у Gmail через GAS. Дозволяє автоматично сортувати листи по папках-мітках.</p>
<table class="card-table">
<tr><th>Команда</th><th>Результат</th></tr>
<tr><td><code>GmailApp.getUserLabelByName('Назва')</code></td><td>Знайти існуючу мітку за назвою</td></tr>
<tr><td><code>GmailApp.createLabel('Нова мітка')</code></td><td>Створити нову мітку</td></tr>
<tr><td><code>thread.addLabel(label)</code></td><td>Присвоїти мітку ланцюжку</td></tr>
<tr><td><code>thread.removeLabel(label)</code></td><td>Зняти мітку з ланцюжка</td></tr>
<tr><td><code>label.deleteLabel()</code></td><td>Видалити мітку (листи залишаються)</td></tr>
<tr><td><code>GmailApp.getUserLabels()</code></td><td>Отримати всі мітки акаунту</td></tr>
</table>
<div class="card-note">⚠️ <code>getUserLabelByName()</code> повертає <code>null</code> якщо мітка не існує — перевіряй перед використанням: <code>var label = GmailApp.getUserLabelByName('Назва') || GmailApp.createLabel('Назва')</code>. Мітка з вкладеністю: <code>'Батьківська/Дочірня'</code> (через слеш). <code>deleteLabel()</code> видаляє лише мітку, але не листи — вони залишаються у «Вся пошта».</div>`,
   'user'],

  ['gg-08', 'GAS: скрипт — видалення за міткою через 7 днів',
   `<p class="card-lead">Автоматичне очищення листів з міткою «Видалити через тиждень». Зручно для розсилок і кодів підтвердження — помітив → через 7 днів зникне само.</p>
<table class="card-table">
<tr><th>Параметр</th><th>Значення</th></tr>
<tr><td>Мітка</td><td><code>Видалити через тиждень</code></td></tr>
<tr><td>Умова</td><td>Старіші за 7 днів</td></tr>
<tr><td>Дія</td><td>moveToTrash()</td></tr>
<tr><td>Рекомендований тригер</td><td>Щодня, наприклад о 03:00</td></tr>
</table>
<pre style="background:#1e1e2e;color:#cdd6f4;padding:8px;border-radius:6px;overflow:auto;font-size:0.82em;margin:8px 0">function autoCleanTempLabel() {
  var threads = GmailApp.search(
    'label:"Видалити через тиждень" older_than:7d');
  for (var i = 0; i &lt; threads.length; i++) {
    threads[i].moveToTrash();
  }
  Logger.log('Видалено: ' + threads.length);
}</pre>
<div class="card-note">⚠️ Мітку <code>Видалити через тиждень</code> потрібно створити вручну в Gmail і присвоювати листам самостійно — скрипт лише чистить. Лист іде в Кошик, а не видаляється одразу — через 30 днів Gmail видалить автоматично. Для негайного видалення потрібен <code>Gmail.Users.Threads.remove('me', thread.getId())</code> + Gmail API.</div>`,
   'user'],

  ['gg-09', 'GAS: скрипт — масова персоналізована розсилка',
   `<p class="card-lead">Відправка окремого листа кожному отримувачу зі списку з підстановкою імені. Замінює ручне копіювання без зовнішніх сервісів.</p>
<table class="card-table">
<tr><th>Параметр</th><th>Значення</th></tr>
<tr><td>Дані</td><td>Масив об'єктів <code>{email, name}</code> у скрипті або Google Sheets</td></tr>
<tr><td>Метод</td><td><code>GmailApp.sendEmail(email, subject, body)</code></td></tr>
<tr><td>Ліміт</td><td>100 листів/добу (безкоштовно)</td></tr>
</table>
<pre style="background:#1e1e2e;color:#cdd6f4;padding:8px;border-radius:6px;overflow:auto;font-size:0.82em;margin:8px 0">function sendBulkEmails() {
  var recipients = [
    {email: 'ivan@example.com', name: 'Іване'},
    {email: 'olena@example.com', name: 'Олено'}
  ];
  recipients.forEach(function(p) {
    var body = 'Вітаю, ' + p.name +
      '!\n\nНагадую про зустріч завтра о 10:00.';
    GmailApp.sendEmail(p.email, 'Нагадування', body);
  });
}</pre>
<div class="card-note">⚠️ При перевищенні ліміту 100 листів/добу скрипт впаде з помилкою — додай перевірку залишку через <code>MailApp.getRemainingDailyQuota()</code>. Дані отримувачів краще тягнути з Google Sheets через <code>SpreadsheetApp</code> — зручніше редагувати без змін коду. Не використовуй для спаму — Google може заблокувати акаунт.</div>`,
   'pro'],

  ['gg-10', 'GAS: тригери — автозапуск за розкладом',
   `<p class="card-lead">Налаштування автоматичного запуску скрипта без ручного втручання — щогодини, щодня або за подією. Скрипт виконується на серверах Google навіть коли комп'ютер вимкнений.</p>
<table class="card-table">
<tr><th>Крок</th><th>Дія</th></tr>
<tr><td>1</td><td>Редактор скриптів → іконка ⏱ <strong>«Тригери»</strong> на лівій панелі</td></tr>
<tr><td>2</td><td>Натисни <strong>+ Додати тригер</strong> (праворуч знизу)</td></tr>
<tr><td>3</td><td>Вибери функцію → «За часом» → інтервал → час доби</td></tr>
<tr><td>4</td><td>Натисни <strong>Зберегти</strong></td></tr>
</table>
<table class="card-table" style="margin-top:8px">
<tr><th>Тип тригера</th><th>Коли спрацьовує</th></tr>
<tr><td>Щохвилини / щогодини</td><td>Кожну N хвилин/годин</td></tr>
<tr><td>Щодня</td><td>У вказаний часовий діапазон (напр. 03:00–04:00)</td></tr>
<tr><td>Щотижня</td><td>У вказаний день тижня</td></tr>
<tr><td>При відкритті/редагуванні</td><td>Для Sheets-скриптів</td></tr>
</table>
<div class="card-note">⚠️ Максимум 20 активних тригерів на проєкт. Тригер запускає скрипт незалежно від стану браузера і комп'ютера. Якщо скрипт впаде з помилкою — Google надішле сповіщення на пошту (можна налаштувати або вимкнути у параметрах тригера). Для масового видалення рекомендується запуск вночі (03:00–04:00) щоб не заважати роботі.</div>`,
   'skilled'],

  ['gg-11', 'GAS: обмеження і квоти Google',
   `<p class="card-lead">Жорсткі ліміти Google Apps Script для безкоштовних і корпоративних акаунтів. Порушення лімітів — помилка або тимчасове блокування скрипта.</p>
<table class="card-table">
<tr><th>Параметр</th><th>Безкоштовно</th><th>Workspace</th></tr>
<tr><td>Час виконання скрипта</td><td colspan="2"><strong>6 хвилин</strong> (однаково)</td></tr>
<tr><td>Листів/добу (sendEmail)</td><td><strong>100</strong></td><td><strong>1 500</strong></td></tr>
<tr><td>Викликів UrlFetch/добу</td><td colspan="2">20 000</td></tr>
<tr><td>Тригерів на проєкт</td><td colspan="2">До 20 активних</td></tr>
<tr><td>Пам'ять PropertiesService</td><td colspan="2">9 KB на властивість, 500 KB всього</td></tr>
<tr><td>Безповоротне видалення</td><td colspan="2">Gmail API + <code>Gmail.Users.Threads.remove()</code></td></tr>
</table>
<div class="card-note">⚠️ При перевищенні часу (6 хв) скрипт зупиняється з <code>Exceeded maximum execution time</code> — обробляй порціями по 50–100 і зберігай позицію в <code>PropertiesService.getScriptProperties()</code>. Перевір залишок квоти листів: <code>MailApp.getRemainingDailyQuota()</code>. Безповоротне видалення без Кошика: Сервіси → <strong>Gmail API</strong> → <code>Gmail.Users.Threads.remove('me', thread.getId())</code>.</div>`,
   'pro'],

  ['gg-04', 'Google Apps Script: тригери та обмеження',
   `<p class="card-lead">Автозапуск скриптів за розкладом без ручного запуску. Плюс жорсткі ліміти Google, які потрібно враховувати при проєктуванні автоматизації.</p>
<table class="card-table">
<tr><th>Параметр</th><th>Значення</th></tr>
<tr><td>Час виконання скрипта</td><td>Максимум <strong>6 хвилин</strong> за один запуск</td></tr>
<tr><td>Листів на добу (безкоштовно)</td><td><strong>100</strong> (надсилань через <code>sendEmail</code>)</td></tr>
<tr><td>Листів на добу (Workspace)</td><td><strong>1500</strong></td></tr>
<tr><td>Викликів UrlFetch на добу</td><td>20 000</td></tr>
<tr><td>Тригерів на проєкт</td><td>До 20 активних</td></tr>
<tr><td>Безповоротне видалення</td><td>Потрібен Gmail API: <code>Gmail.Users.Threads.remove()</code></td></tr>
</table>
<p style="margin:8px 0 4px;font-size:0.85em;font-weight:600">Як налаштувати автозапуск:</p>
<table class="card-table">
<tr><td>1</td><td>Редактор скриптів → іконка ⏱ <strong>«Тригери»</strong> (або Правка → Тригери поточного проєкту)</td></tr>
<tr><td>2</td><td>Натисни <strong>+ Додати тригер</strong></td></tr>
<tr><td>3</td><td>Вибери функцію → «За часом» → інтервал (щогодини, щодня тощо) → Зберегти</td></tr>
</table>
<div class="card-note">⚠️ Якщо скрипт перевищує 6 хвилин — він примусово зупиняється з помилкою <code>Exceeded maximum execution time</code>. Рішення: обробляй порціями по 50–100 ланцюжків і зберігай позицію в <code>PropertiesService</code>. Безповоротне видалення (<code>Gmail.Users.Threads.remove()</code>) потребує увімкнення «Gmail API» у Сервісах проєкту і додаткових дозволів OAuth.</div>`,
   'pro'],
];
