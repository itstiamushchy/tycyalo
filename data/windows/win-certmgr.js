// data/windows/win-certmgr.js — Менеджер сертифікатів (certmgr.msc)
window.CARDS = window.CARDS || {};
window.CARDS['win-certmgr'] = [

  ['cm-01', 'Сховища сертифікатів Windows',
   `<div class="card-lead">Windows має ієрархічну систему сховищ сертифікатів. certmgr.msc — сховище поточного користувача; certlm.msc — сховище комп'ютера (потрібен адмін).</div>
   <table class="card-table">
     <tr><th>Сховище</th><th>Призначення</th></tr>
     <tr><td>Особисті (Personal)</td><td>Ваші сертифікати з приватними ключами</td></tr>
     <tr><td>Довірені кореневі ЦС</td><td>Корені, яким Windows довіряє беззаперечно</td></tr>
     <tr><td>Проміжні ЦС</td><td>Ланцюг довіри між коренем і кінцевим сертифікатом</td></tr>
     <tr><td>Довірені видавці</td><td>Для підписаного коду (AppLocker)</td></tr>
     <tr><td>Недовірені</td><td>Явно заблоковані сертифікати</td></tr>
   </table>
   <div class="card-note">⚠️ certmgr.msc (без адміна) — сховище користувача. certlm.msc (адмін) — сховище комп'ютера. Браузери (Chrome, Edge) використовують сховище Windows; Firefox має власне.</div>`,
   'skilled'],

  ['cm-02', 'Імпорт, експорт і перевірка сертифікатів',
   `<div class="card-lead">Операції з сертифікатами: додавання корпоративних CA, експорт для резервної копії, перевірка ланцюга довіри і терміну дії.</div>
   <table class="card-table">
     <tr><th>Дія</th><th>Спосіб</th></tr>
     <tr><td>Імпорт сертифіката</td><td>ПКМ на сховищі → Всі завдання → Імпорт → вибрати .cer/.pfx</td></tr>
     <tr><td>Експорт із ключем</td><td>ПКМ → Всі завдання → Експорт → .pfx (з паролем!)</td></tr>
     <tr><td>Переглянути деталі</td><td>Двічі клік → вкладки Загальні, Деталі, Шлях сертифікації</td></tr>
     <tr><td>Перевірити через CMD</td><td>certutil -verify certificate.cer</td></tr>
     <tr><td>Показати всі сертифікати</td><td>certutil -store My (особисті)</td></tr>
   </table>
   <div class="card-note">⚠️ .pfx (PKCS#12) містить сертифікат + приватний ключ — захищайте паролем. .cer/.crt — тільки публічна частина. Втрачений приватний ключ = сертифікат непридатний.</div>`,
   'skilled'],

  ['cm-03', 'certutil — діагностика і автоматизація',
   `<div class="card-lead">certutil.exe — потужна CLI-утиліта для роботи з PKI: декодування, хешування, тестування запитів і розгортання сертифікатів через скрипти.</div>
   <table class="card-table">
     <tr><th>Команда</th><th>Дія</th></tr>
     <tr><td>certutil -hashfile file.iso SHA256</td><td>Хеш SHA256 файлу (перевірка цілісності)</td></tr>
     <tr><td>certutil -decode input.b64 output.bin</td><td>Декодування Base64</td></tr>
     <tr><td>certutil -addstore Root ca.cer</td><td>Додати CA в довірені корені (адмін)</td></tr>
     <tr><td>certutil -delstore Root "Subject"</td><td>Видалити сертифікат зі сховища</td></tr>
     <tr><td>certutil -ping ADCSServer</td><td>Перевірити доступність CA-сервера</td></tr>
   </table>
   <div class="card-note">⚠️ certutil -hashfile — зручна заміна Get-FileHash у PowerShell для перевірки завантажених файлів. Порівняйте хеш з офіційного сайту перед запуском.</div>`,
   'pro'],

];
