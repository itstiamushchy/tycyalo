window.CARDS = window.CARDS || {};
const CARDS = window.CARDS;

CARDS['win-rdp'] = [

  ['rd-01', 'Віддалений робочий стіл — основи', `
<p class="card-lead">RDP (Remote Desktop Protocol) дозволяє підключитись до іншого комп'ютера Windows через мережу і працювати з ним так само як сидячи за ним. Клієнт mstsc.exe — вбудований у всіх версіях Windows.</p>
<table class="card-table">
<tr><th>Роль</th><th>Вимоги</th></tr>
<tr><td>Комп'ютер-сервер (до якого підключаються)</td><td>Windows 10/11 Pro або Enterprise; RDP увімкнений; дозволений у брандмауері</td></tr>
<tr><td>Комп'ютер-клієнт (звідки підключаються)</td><td>Будь-яка версія Windows; або macOS/iOS/Android/Linux через Microsoft RDP клієнт</td></tr>
<tr><td>Мережа</td><td>Локальна мережа або VPN для корпоративного доступу</td></tr>
<tr><td>Порт за замовчуванням</td><td>TCP 3389 (не відкривайте назовні без VPN!)</td></tr>
</table>
<div class="card-note">⚠️ RDP сервер доступний тільки в Windows Pro/Enterprise/Education. Home — тільки клієнт (можна підключатись, але не прийняти підключення). Для Home-сервера є альтернативи: AnyDesk, TeamViewer, Chrome Remote Desktop.</div>`, 'user'],

  ['rd-02', 'Увімкнути RDP і підключитись', `
<p class="card-lead">Щоб прийняти підключення — треба увімкнути RDP на комп'ютері-сервері. Щоб підключитись — запустити mstsc.exe на клієнті і ввести IP або ім'я комп'ютера.</p>
<table class="card-table">
<tr><th>Крок</th><th>Дія (сервер)</th></tr>
<tr><td>Увімкнути RDP</td><td>Параметри → Система → Віддалений робочий стіл → Увімкнути</td></tr>
<tr><td>Або через Властивості системи</td><td>ПКМ на «Цей ПК» → Властивості → «Налаштування віддаленого доступу» → «Дозволити підключення»</td></tr>
<tr><td>Дізнатись IP комп'ютера</td><td>CMD: <code>ipconfig</code> → IPv4 Address</td></tr>
<tr><td>Підключитись (клієнт)</td><td><code>Win+R</code> → <code>mstsc</code> → ввести IP → Підключити → ввести логін/пароль</td></tr>
<tr><td>Зберегти підключення</td><td>mstsc → Показати параметри → заповнити → Зберегти як .rdp файл</td></tr>
</table>
<div class="card-note">⚠️ При першому підключенні буде попередження «Сертифікат не підтверджений» — це нормально для локальних підключень, натисніть «Так». Для підключень з інтернету — налаштуйте VPN або використовуйте NLA (Network Level Authentication).</div>`, 'skilled'],

  ['rd-03', 'Безпека RDP та альтернативи', `
<p class="card-lead">Відкритий RDP-порт назовні — одна з найчастіших причин зламу. Якщо потрібен доступ з інтернету — обов'язково VPN або змінити порт + сильний пароль + двофакторна аутентифікація.</p>
<table class="card-table">
<tr><th>Рекомендація</th><th>Деталі</th></tr>
<tr><td>Використовуйте VPN</td><td>RDP тільки у локальній мережі або через VPN — ніколи напряму з інтернету</td></tr>
<tr><td>Змінити порт RDP</td><td>regedit → <code>HKLM\SYSTEM\CurrentControlSet\Control\Terminal Server\WinStations\RDP-Tcp</code> → PortNumber</td></tr>
<tr><td>Увімкнути NLA</td><td>Властивості системи → Лише підключення NLA (ввімкнено за замовчуванням)</td></tr>
<tr><td>Windows Hello для RDP</td><td>Windows 11 — підтримує PIN/відбиток при RDP підключенні</td></tr>
<tr><td>Альтернативи для Home</td><td>AnyDesk, TeamViewer, Chrome Remote Desktop — не потребують RDP сервера</td></tr>
</table>
<div class="card-note">⚠️ Якщо ви бачите у Event Viewer (ID 4625) тисячі невдалих спроб входу — ваш RDP відкритий в інтернет і атакується ботами. Негайно закрийте порт 3389 у брандмауері або роутері і використовуйте VPN.</div>`, 'pro'],

];
