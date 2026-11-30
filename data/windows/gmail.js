// data/windows/gmail.js — Картки Gmail (Windows / Chrome)
// Формат: CARDS['node-id'] = [ [id, title, html, role], ... ]
// Оновлено: 30.11.2026 — новий формат: card-lead + card-table + card-note

window.CARDS = window.CARDS || {};
const CARDS = window.CARDS;

// ─── ПОШУК ────────────────────────────────────────────────────────────────────

CARDS['gmail-search'] = [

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

CARDS['gmail-hotkeys'] = [

  ['gh-01', 'Гарячі клавіші: навігація по пошті',
   `<p class="card-lead">Клавіатурна навігація по Gmail без миші. Перед використанням потрібно увімкнути гарячі клавіші в налаштуваннях.</p>
<table class="card-table">
<tr><th>Клавіша</th><th>Дія</th></tr>
<tr><td><code>/</code></td><td>Перейти у рядок пошуку</td></tr>
<tr><td><code>j / k</code></td><td>Наступний / попередній лист у списку</td></tr>
<tr><td><code>o</code> або <code>Enter</code></td><td>Відкрити виділений лист</td></tr>
<tr><td><code>u</code></td><td>Повернутись до списку листів</td></tr>
<tr><td><code>n / p</code></td><td>Наступне / попереднє повідомлення в ланцюжку</td></tr>
<tr><td><code>?</code></td><td>Показати всі гарячі клавіші</td></tr>
</table>
<div class="card-note">⚠️ Щоб увімкнути: Налаштування → Усі налаштування → Загальні → <strong>Швидкі клавіші → Увімкнути</strong> → Зберегти. Без цього жодна клавіша не спрацює. Гарячі клавіші не працюють, якщо курсор знаходиться в текстовому полі (рядок пошуку, тіло листа). Натисни <code>Escape</code>, щоб вийти з поля.</div>`,
   'novice'],

  ['gh-02', 'Гарячі клавіші: написання листа',
   `<p class="card-lead">Швидкий доступ до відповіді, пересилання і відправки без кліків мишею. Mac: <code>Cmd</code> замість <code>Ctrl</code>.</p>
<table class="card-table">
<tr><th>Клавіша</th><th>Дія</th></tr>
<tr><td><code>c</code></td><td>Написати новий лист (спливаюче вікно)</td></tr>
<tr><td><code>d</code></td><td>Новий лист у новій вкладці браузера</td></tr>
<tr><td><code>r</code></td><td>Відповісти відправнику</td></tr>
<tr><td><code>a</code></td><td>Відповісти всім учасникам</td></tr>
<tr><td><code>f</code></td><td>Переслати лист</td></tr>
<tr><td><code>Ctrl+Enter</code></td><td>Надіслати лист</td></tr>
<tr><td><code>Ctrl+Shift+C</code></td><td>Додати в «Копія» (Cc)</td></tr>
<tr><td><code>Ctrl+Shift+B</code></td><td>Додати в «Прихована» (Bcc)</td></tr>
</table>
<div class="card-note">⚠️ Клавіші <code>r</code>, <code>a</code>, <code>f</code> спрацьовують лише коли відкрито лист (не зі списку). <code>Ctrl+Enter</code> відправляє одразу без підтвердження — переконайся в правильності адресата перед натисканням. На Mac <code>Cmd+Enter</code>.</div>`,
   'skilled'],

  ['gh-03', 'Гарячі клавіші: дії з листами',
   `<p class="card-lead">Архівування, видалення, мітки і відкладення одним натисканням — прискорює обробку пошти в рази.</p>
<table class="card-table">
<tr><th>Клавіша</th><th>Дія</th></tr>
<tr><td><code>e</code></td><td>Архівувати (прибрати зі «Вхідних»)</td></tr>
<tr><td><code>#</code></td><td>Видалити в Кошик</td></tr>
<tr><td><code>!</code></td><td>Позначити як спам</td></tr>
<tr><td><code>s</code></td><td>Додати / зняти зірочку</td></tr>
<tr><td><code>Shift+I</code></td><td>Позначити як прочитане</td></tr>
<tr><td><code>Shift+U</code></td><td>Позначити як непрочитане</td></tr>
<tr><td><code>b</code></td><td>Відкласти (snooze) — вибір часу</td></tr>
<tr><td><code>m</code></td><td>Ігнорувати ланцюжок (mute)</td></tr>
<tr><td><code>v</code></td><td>Перемістити до папки / мітки</td></tr>
<tr><td><code>l</code></td><td>Присвоїти мітку</td></tr>
<tr><td><code>z</code></td><td>Скасувати останню дію (undo)</td></tr>
</table>
<div class="card-note">⚠️ <code>e</code> (архів) ≠ видалення: лист залишається у «Вся пошта» і знаходиться пошуком. <code>#</code> переміщує в Кошик, звідки лист видаляється автоматично через 30 днів. <code>m</code> (mute) ховає ланцюжок — нові відповіді не потраплять у Вхідні. Скасувати mute: знайди лист і натисни <code>Shift+M</code>.</div>`,
   'user'],

  ['gh-04', 'Гарячі клавіші: масовий вибір і переходи',
   `<p class="card-lead">Масовий вибір листів для групових дій та швидкі переходи між папками без навігаційної панелі.</p>
<table class="card-table">
<tr><th>Клавіша</th><th>Дія</th></tr>
<tr><td><code>*a</code></td><td>Вибрати всі листи на сторінці</td></tr>
<tr><td><code>*n</code></td><td>Скасувати вибір усіх</td></tr>
<tr><td><code>*r</code></td><td>Вибрати всі прочитані</td></tr>
<tr><td><code>*u</code></td><td>Вибрати всі непрочитані</td></tr>
<tr><td><code>*s</code></td><td>Вибрати зірочкові</td></tr>
<tr><td><code>gi</code></td><td>Перейти у «Вхідні»</td></tr>
<tr><td><code>gs</code></td><td>Перейти у «Із зірочкою»</td></tr>
<tr><td><code>gt</code></td><td>Перейти у «Надіслані»</td></tr>
<tr><td><code>gd</code></td><td>Перейти у «Чернетки»</td></tr>
<tr><td><code>ga</code></td><td>Перейти у «Уся пошта»</td></tr>
<tr><td><code>gl</code></td><td>Перейти до мітки (вводиш назву)</td></tr>
</table>
<div class="card-note">⚠️ <code>*</code> — це Shift+8. Масовий вибір (<code>*a</code> тощо) вибирає лише поточну сторінку (50–100 листів). Щоб вибрати більше — після <code>*a</code> з'явиться синє посилання «Вибрати всі бесіди». Переходи <code>g→літера</code>: натисни <code>g</code>, відпусти, потім одразу натисни літеру — не утримуй разом.</div>`,
   'pro'],
];

// ─── ФОРМАТУВАННЯ ─────────────────────────────────────────────────────────────

CARDS['gmail-format'] = [

  ['gf-01', 'Форматування: базові стилі тексту',
   `<p class="card-lead">Клавіші для жирного, курсиву, посилань і скидання форматування у вікні написання листа. Mac: <code>Cmd</code> замість <code>Ctrl</code>.</p>
<table class="card-table">
<tr><th>Клавіша</th><th>Дія</th></tr>
<tr><td><code>Ctrl+B</code></td><td><strong>Жирний</strong></td></tr>
<tr><td><code>Ctrl+I</code></td><td><em>Курсив</em></td></tr>
<tr><td><code>Ctrl+U</code></td><td>Підкреслений</td></tr>
<tr><td><code>Alt+Shift+5</code></td><td>Закреслений (Mac: Cmd+Shift+X)</td></tr>
<tr><td><code>Ctrl+K</code></td><td>Вставити / змінити гіперпосилання</td></tr>
<tr><td><code>Ctrl+\</code></td><td>Прибрати все форматування</td></tr>
</table>
<div class="card-note">⚠️ Форматування відображається у HTML-листах, але одержувач з поштовим клієнтом без підтримки HTML побачить звичайний текст. <code>Ctrl+\</code> скидає весь стиль виділеного тексту — зручно при вставці з Word. <code>Ctrl+K</code> не працює на порожньому місці — спочатку виділи текст, який стане посиланням.</div>`,
   'novice'],

  ['gf-02', 'Форматування: списки, відступи, вирівнювання',
   `<p class="card-lead">Структурування тексту листа: маркери, нумерація, цитати, відступи. Mac: <code>Cmd</code> замість <code>Ctrl</code>.</p>
<table class="card-table">
<tr><th>Клавіша</th><th>Дія</th></tr>
<tr><td><code>Ctrl+Shift+7</code></td><td>Нумерований список</td></tr>
<tr><td><code>Ctrl+Shift+8</code></td><td>Маркований список</td></tr>
<tr><td><code>Ctrl+Shift+9</code></td><td>Цитата (blockquote)</td></tr>
<tr><td><code>Ctrl+[</code></td><td>Зменшити відступ</td></tr>
<tr><td><code>Ctrl+]</code></td><td>Збільшити відступ</td></tr>
<tr><td><code>Ctrl+Shift+L</code></td><td>Вирівняти за лівим краєм</td></tr>
<tr><td><code>Ctrl+Shift+E</code></td><td>По центру</td></tr>
<tr><td><code>Ctrl+Shift+R</code></td><td>За правим краєм</td></tr>
<tr><td><code>Ctrl+Shift++</code></td><td>Збільшити розмір шрифту</td></tr>
<tr><td><code>Ctrl+Shift+-</code></td><td>Зменшити розмір шрифту</td></tr>
</table>
<div class="card-note">⚠️ Деякі комбінації (<code>Ctrl+[</code>, <code>Ctrl+]</code>) можуть конфліктувати з комбінаціями браузера — якщо не спрацьовує, використовуй панель форматування (кнопка «А» під текстом). Вирівнювання і відступи можуть некоректно відображатись у деяких поштових клієнтах (Outlook 2016 і старіші).</div>`,
   'skilled'],
];

// ─── ФІЛЬТРИ ──────────────────────────────────────────────────────────────────

CARDS['gmail-filters'] = [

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

CARDS['gmail-gas'] = [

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
