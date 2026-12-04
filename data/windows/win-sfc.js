// data/windows/win-sfc.js — SFC + DISM (відновлення системних файлів)
window.CARDS = window.CARDS || {};
window.CARDS['win-sfc'] = [

  ['sf-01', 'SFC — перевірка цілісності системи',
   `<div class="card-lead">System File Checker (sfc) сканує і відновлює пошкоджені або замінені системні файли Windows зі схованого кешу або образу ОС.</div>
   <table class="card-table">
     <tr><th>Команда</th><th>Призначення</th></tr>
     <tr><td>sfc /scannow</td><td>Сканування і автовідновлення (потрібен адмін)</td></tr>
     <tr><td>sfc /verifyonly</td><td>Тільки перевірка без відновлення</td></tr>
     <tr><td>sfc /scanfile=C:\Windows\system32\kernel32.dll</td><td>Перевірка конкретного файлу</td></tr>
     <tr><td>sfc /offbootdir=C:\ /offwindir=C:\Windows</td><td>Офлайн-сканування (з WinPE)</td></tr>
   </table>
   <div class="card-note">⚠️ Результати зберігаються в C:\Windows\Logs\CBS\CBS.log. Якщо sfc повідомляє «знайдено пошкодження, не вдалося відновити» — спочатку запустіть DISM, потім повторіть sfc.</div>`,
   'skilled'],

  ['sf-02', 'DISM — відновлення образу Windows',
   `<div class="card-lead">DISM (Deployment Image Servicing and Management) відновлює компонентний сховище Windows, з якого SFC бере файли для відновлення.</div>
   <table class="card-table">
     <tr><th>Команда</th><th>Дія</th></tr>
     <tr><td>DISM /Online /Cleanup-Image /CheckHealth</td><td>Швидка перевірка прапорців пошкодження</td></tr>
     <tr><td>DISM /Online /Cleanup-Image /ScanHealth</td><td>Повне сканування (10–30 хв)</td></tr>
     <tr><td>DISM /Online /Cleanup-Image /RestoreHealth</td><td>Відновлення через Windows Update</td></tr>
     <tr><td>DISM /Online /Cleanup-Image /StartComponentCleanup</td><td>Очистити застарілі компоненти</td></tr>
   </table>
   <div class="card-note">⚠️ Правильна послідовність при серйозному пошкодженні ОС: 1) DISM /RestoreHealth → 2) sfc /scannow → 3) перезавантаження. DISM потребує інтернету або підключеного ISO-образу.</div>`,
   'skilled'],

  ['sf-03', 'DISM з ISO та офлайн-відновлення',
   `<div class="card-lead">Якщо інтернет недоступний або Windows Update не відповідає — DISM можна направити на локальний ISO-образ як джерело відновлення.</div>
   <table class="card-table">
     <tr><th>Крок</th><th>Команда / дія</th></tr>
     <tr><td>Підключити ISO</td><td>ПКМ на ISO → Підключити (литера диска, напр. E:)</td></tr>
     <tr><td>Відновлення з ISO</td><td>DISM /Online /Cleanup-Image /RestoreHealth /Source:E:\sources\install.wim /LimitAccess</td></tr>
     <tr><td>Показати версію образу</td><td>DISM /Get-WimInfo /WimFile:E:\sources\install.wim</td></tr>
     <tr><td>Журнал DISM</td><td>C:\Windows\Logs\DISM\dism.log</td></tr>
   </table>
   <div class="card-note">⚠️ Версія ISO має збігатися з версією та редакцією встановленої Windows (напр. 22H2 Pro). Невідповідність призведе до помилки або неповного відновлення.</div>`,
   'pro'],

];
