// data/windows/win-nettools.js — Мережеві утиліти (netsh / netstat / ping / nslookup)
window.CARDS = window.CARDS || {};
window.CARDS['win-nettools'] = [

  ['nt-01', 'Базова діагностика мережі',
   `<div class="card-lead">Набір CLI-команд для первинної діагностики мережі: перевірка зв'язку, маршрутів, DNS і відкритих портів прямо з командного рядка.</div>
   <table class="card-table">
     <tr><th>Команда</th><th>Призначення</th></tr>
     <tr><td>ping 8.8.8.8</td><td>Перевірка зв'язку з хостом</td></tr>
     <tr><td>ping -t 8.8.8.8</td><td>Безперервний ping (Ctrl+C зупинити)</td></tr>
     <tr><td>tracert 8.8.8.8</td><td>Трасування маршруту до хоста</td></tr>
     <tr><td>nslookup google.com</td><td>Запит DNS-розпізнавання</td></tr>
     <tr><td>ipconfig /all</td><td>Деталі всіх мережевих адаптерів</td></tr>
     <tr><td>ipconfig /flushdns</td><td>Очистити кеш DNS</td></tr>
   </table>
   <div class="card-note">⚠️ ipconfig /release та /renew перезапускають отримання IP через DHCP. При відсутності зв'язку перевіряйте послідовно: ping 127.0.0.1 → шлюз → 8.8.8.8 → google.com.</div>`,
   'user'],

  ['nt-02', 'netstat — активні з'єднання і порти',
   `<div class="card-lead">netstat показує всі активні TCP/UDP з'єднання і слухаючі порти. Незамінний для виявлення підозрілих з'єднань і конфліктів портів.</div>
   <table class="card-table">
     <tr><th>Команда</th><th>Результат</th></tr>
     <tr><td>netstat -an</td><td>Усі з'єднання і порти (числові адреси)</td></tr>
     <tr><td>netstat -b</td><td>Яка програма займає кожне з'єднання (адмін)</td></tr>
     <tr><td>netstat -o</td><td>PID процесу для кожного з'єднання</td></tr>
     <tr><td>netstat -rn</td><td>Таблиця маршрутизації</td></tr>
     <tr><td>netstat -an | findstr :80</td><td>Пошук з'єднань на порт 80</td></tr>
   </table>
   <div class="card-note">⚠️ Статус LISTENING — порт відкритий і чекає з'єднань. ESTABLISHED — активне з'єднання. TIME_WAIT — з'єднання закривається (нормально). CLOSE_WAIT — чекає закриття з боку програми (можлива зависання).</div>`,
   'skilled'],

  ['nt-03', 'netsh — конфігурація мережевого стека',
   `<div class="card-lead">netsh (Network Shell) — потужний CLI-інструмент конфігурації всіх мережевих компонентів Windows: IP, WiFi, Firewall, проксі, TCP-налаштування.</div>
   <table class="card-table">
     <tr><th>Команда</th><th>Дія</th></tr>
     <tr><td>netsh wlan show profiles</td><td>Список збережених WiFi-мереж</td></tr>
     <tr><td>netsh wlan show profile name="Мережа" key=clear</td><td>Показати пароль WiFi</td></tr>
     <tr><td>netsh int ip reset</td><td>Скидання TCP/IP стека (потрібне перезавантаження)</td></tr>
     <tr><td>netsh winsock reset</td><td>Скидання Winsock (потрібне перезавантаження)</td></tr>
     <tr><td>netsh advfirewall show allprofiles</td><td>Стан брандмауера всіх профілів</td></tr>
     <tr><td>netsh interface show interface</td><td>Список мережевих інтерфейсів</td></tr>
   </table>
   <div class="card-note">⚠️ netsh int ip reset + netsh winsock reset — класичне лікування «є підключення до роутера, але немає інтернету». Після виконання обов'язково перезавантажити ПК.</div>`,
   'pro'],

];
