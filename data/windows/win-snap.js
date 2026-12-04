window.CARDS = window.CARDS || {};
const CARDS = window.CARDS;

CARDS['win-snap'] = [

  ['sn-01', 'Snap Layouts — швидке розміщення вікон', `
<p class="card-lead">Snap Layouts (Windows 11) дозволяє швидко розмістити кілька вікон на екрані за шаблоном: 2 вікна поруч, 3 колонки, сітка 2×2 тощо.</p>
<table class="card-table">
<tr><th>Дія</th><th>Комбінація / спосіб</th></tr>
<tr><td>Розгорнути вліво/вправо (50/50)</td><td><code>Win+←</code> або <code>Win+→</code></td></tr>
<tr><td>Розгорнути у кут (25%)</td><td><code>Win+←</code> потім <code>Win+↑</code></td></tr>
<tr><td>Показати шаблони Snap</td><td>Навести на кнопку «Розгорнути» ⬜ вікна</td></tr>
<tr><td>Вибрати шаблон з меню</td><td>Клік по зоні у спливаючому меню шаблонів</td></tr>
<tr><td>Snap Assist (вибрати суміжне)</td><td>Після snap одного вікна — клік по другому із запропонованих</td></tr>
<tr><td>Прибрати snap</td><td><code>Win+↑</code> (розгорнути) або потягнути заголовок</td></tr>
</table>
<div class="card-note">⚠️ Snap Layouts доступні у Windows 11. У Windows 10 є тільки базовий snap через Win+←/→ без шаблонів. Увімкнути/вимкнути: Параметри → Система → Багатозадачність → Snap Windows.</div>`, 'novice'],

  ['sn-02', 'Snap Groups — групи вікон', `
<p class="card-lead">Snap Groups зберігають розташування кількох вікон як групу. При наведенні на програму в панелі завдань видно мініатюру всієї групи — можна відновити одним кліком.</p>
<table class="card-table">
<tr><th>Дія</th><th>Спосіб</th></tr>
<tr><td>Створити групу</td><td>Розмістити вікна через Snap Layouts</td></tr>
<tr><td>Відновити групу</td><td>Навести на програму в панелі → клік по мініатюрі групи</td></tr>
<tr><td>Мінімізувати групу</td><td><code>Win+↓</code> або клік по значку в панелі</td></tr>
<tr><td>Перемкнутися між групами</td><td><code>Alt+Tab</code> — групи відображаються як один елемент</td></tr>
</table>
<div class="card-note">⚠️ Snap Groups — функція Windows 11. Вмикається автоматично при використанні Snap Layouts. Якщо не відображається: Параметри → Система → Багатозадачність → Snap Windows → «Показувати застосунки Snap».</div>`, 'user'],

  ['sn-03', 'FancyZones (PowerToys) — розширений snap', `
<p class="card-lead">FancyZones — інструмент Microsoft PowerToys. Дозволяє створити власні зони розміщення будь-якої форми і розміру, далеко виходячи за межі стандартних 6 шаблонів.</p>
<table class="card-table">
<tr><th>Дія</th><th>Комбінація</th></tr>
<tr><td>Редактор зон</td><td><code>Win+Shift+\`</code> (backtick)</td></tr>
<tr><td>Перетягнути вікно у зону</td><td>Утримати <code>Shift</code> + перетягнути</td></tr>
<tr><td>Перемістити між зонами</td><td><code>Win+Alt+←/→</code></td></tr>
<tr><td>Вибрати шаблон / кастомну сітку</td><td>Редактор → Шаблони або «Кастом»</td></tr>
</table>
<div class="card-note">⚠️ FancyZones вимагає встановлення Microsoft PowerToys (безкоштовно, з Microsoft Store або GitHub). Незамінний для роботи на великих або ultrawide моніторах.</div>`, 'skilled'],

];
