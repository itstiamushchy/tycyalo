window.CARDS = window.CARDS || {};
const CARDS = window.CARDS;

CARDS['win-gpedit'] = [

  ['gp-01', 'Редактор групової політики — огляд', `
<p class="card-lead">gpedit.msc (Group Policy Editor) — потужний інструмент централізованого керування налаштуваннями Windows. Дозволяє змінювати сотні параметрів системи без редагування реєстру. Тільки Pro/Enterprise.</p>
<table class="card-table">
<tr><th>Секція</th><th>Призначення</th></tr>
<tr><td>Конфігурація комп'ютера</td><td>Параметри для всієї системи незалежно від юзера</td></tr>
<tr><td>Конфігурація користувача</td><td>Параметри для поточного профілю користувача</td></tr>
<tr><td>Конфігурація ПЗ</td><td>Встановлення програм через GPO</td></tr>
<tr><td>Конфігурація Windows</td><td>Скрипти, параметри безпеки, QoS</td></tr>
<tr><td>Адміністративні шаблони</td><td>Більшість видимих налаштувань (~3000+ параметрів)</td></tr>
</table>
<div class="card-note">⚠️ Відкрити: <code>Win+R</code> → <code>gpedit.msc</code>. Доступно тільки в Windows 10/11 Pro, Enterprise, Education. На Home — відсутній (аналог через реєстр regedit).</div>`, 'pro'],

  ['gp-02', 'Корисні налаштування через gpedit', `
<p class="card-lead">Найчастіші практичні застосування GPO: вимкнути нав'язливі функції Windows, заблокувати телеметрію, налаштувати безпеку паролів, обмежити доступ до налаштувань для інших користувачів.</p>
<table class="card-table">
<tr><th>Завдання</th><th>Шлях у gpedit</th></tr>
<tr><td>Вимкнути телеметрію</td><td>Конфігурація ком. → Адмін. шаблони → Windows → Збір даних → Allow Telemetry → Disabled</td></tr>
<tr><td>Вимкнути автозапуск USB</td><td>Конфігурація ком. → Адмін. шаблони → Windows → AutoPlay → Turn off AutoPlay → Enabled</td></tr>
<tr><td>Вимкнути Windows Store</td><td>Конфігурація ком. → Адмін. шаблони → Windows → Store → Turn off the Store → Enabled</td></tr>
<tr><td>Вимога складного пароля</td><td>Конфігурація ком. → Параметри Windows → Безпека → Політика паролів</td></tr>
<tr><td>Заблокувати Панель керування</td><td>Конфігурація кор. → Адмін. шаблони → Панель керування → Prohibit → Enabled</td></tr>
</table>
<div class="card-note">⚠️ Після зміни GPO застосуйте: <code>Win+R</code> → <code>cmd</code> → <code>gpupdate /force</code>. Або просто перезавантажте. Параметри комп'ютера застосовуються при завантаженні, користувача — при вході.</div>`, 'pro'],

  ['gp-03', 'gpupdate та діагностика GPO', `
<p class="card-lead">gpresult — інструмент для перевірки які саме політики застосовано до конкретного комп'ютера або користувача. Незамінний при діагностиці: «чому ця опція недоступна?»</p>
<table class="card-table">
<tr><th>Команда</th><th>Результат</th></tr>
<tr><td><code>gpupdate /force</code></td><td>Примусово застосувати всі GPO зараз</td></tr>
<tr><td><code>gpresult /r</code></td><td>Текстовий звіт про застосовані GPO</td></tr>
<tr><td><code>gpresult /h C:\gp.html</code></td><td>HTML-звіт з повними деталями — відкрити в браузері</td></tr>
<tr><td><code>rsop.msc</code></td><td>Resultant Set of Policy — графічний перегляд фінальних налаштувань</td></tr>
<tr><td><code>gpresult /scope computer /r</code></td><td>Тільки комп'ютерні GPO (без юзерських)</td></tr>
</table>
<div class="card-note">⚠️ У корпоративному середовищі GPO застосовуються по ієрархії: Локальні → Сайт → Домен → OU. Пізніші GPO перекривають ранніші. gpresult показує фінальний результат після всіх пріоритетів.</div>`, 'pro'],

];
