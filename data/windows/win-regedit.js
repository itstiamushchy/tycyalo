window.CARDS = window.CARDS || {};
const CARDS = window.CARDS;

CARDS['win-regedit'] = [

  ['re-01', 'Реєстр Windows — що це', `
<p class="card-lead">Реєстр Windows (Registry) — централізована база даних конфігурації ОС і програм. Містить мільйони параметрів. Редагувати обережно — помилки можуть зробити систему незапускуваною.</p>
<table class="card-table">
<tr><th>Корінь (Hive)</th><th>Призначення</th></tr>
<tr><td>HKEY_LOCAL_MACHINE (HKLM)</td><td>Параметри системи та програм для всіх юзерів</td></tr>
<tr><td>HKEY_CURRENT_USER (HKCU)</td><td>Параметри для поточного користувача</td></tr>
<tr><td>HKEY_CLASSES_ROOT (HKCR)</td><td>Асоціації файлів і COM-об'єкти</td></tr>
<tr><td>HKEY_USERS (HKU)</td><td>Профілі всіх користувачів</td></tr>
<tr><td>HKEY_CURRENT_CONFIG (HKCC)</td><td>Поточна апаратна конфігурація</td></tr>
</table>
<div class="card-note">⚠️ Відкрити: <code>Win+R</code> → <code>regedit</code>. ЗАВЖДИ робіть резервну копію перед змінами: Файл → Експорт (зберегти .reg файл). Відновити: двічі клік на .reg файл.</div>`, 'skilled'],

  ['re-02', 'Навігація та редагування', `
<p class="card-lead">regedit має деревоподібну структуру. Шляхи виглядають як HKLM\SOFTWARE\Microsoft\Windows. Значення бувають рядкові (REG_SZ), числові (DWORD/QWORD), бінарні (REG_BINARY).</p>
<table class="card-table">
<tr><th>Дія</th><th>Шлях</th></tr>
<tr><td>Перейти за адресою</td><td>Ctrl+G → вставити шлях → Enter (або вставити в адресний рядок)</td></tr>
<tr><td>Пошук по реєстру</td><td>Ctrl+F → ввести назву параметра або значення</td></tr>
<tr><td>Створити значення</td><td>ПКМ у правій панелі → Створити → вибрати тип → назвати → задати дані</td></tr>
<tr><td>Змінити значення</td><td>Двічі клік на параметрі → змінити</td></tr>
<tr><td>Видалити параметр</td><td>ПКМ → Видалити (ОБЕРЕЖНО — без кошика!)</td></tr>
<tr><td>Додати до вибраного</td><td>ПКМ на гілці → «Додати до вибраного» — швидкий доступ</td></tr>
</table>
<div class="card-note">⚠️ DWORD (32-bit) і QWORD (64-bit) — числові значення. Вводяться в hex (шістнадцяткова) або decimal. Значення 1 = ввімкнено, 0 = вимкнено — типовий патерн.</div>`, 'skilled'],

  ['re-03', 'Корисні ключі реєстру', `
<p class="card-lead">Декілька часто потрібних адрес реєстру. Знання цих шляхів дозволяє вирішити задачі яких немає в інтерфейсі Windows або прискорити настройку нових ПК через .reg-файли.</p>
<table class="card-table">
<tr><th>Завдання</th><th>Шлях у реєстрі</th></tr>
<tr><td>Програми автозапуску (юзер)</td><td><code>HKCU\SOFTWARE\Microsoft\Windows\CurrentVersion\Run</code></td></tr>
<tr><td>Програми автозапуску (система)</td><td><code>HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Run</code></td></tr>
<tr><td>Встановлені програми</td><td><code>HKLM\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall</code></td></tr>
<tr><td>Асоціації розширень</td><td><code>HKCR\.розширення</code> (напр. <code>HKCR\.pdf</code>)</td></tr>
<tr><td>Часовий пояс</td><td><code>HKLM\SYSTEM\CurrentControlSet\Control\TimeZoneInformation</code></td></tr>
</table>
<div class="card-note">⚠️ .reg файл — текстовий файл з ключами і значеннями. Windows Registry Editor Version 5.00 на першому рядку. Корисний для масового застосування однакових змін на кількох ПК.</div>`, 'pro'],

];
