// data/windows/win-acl.js — Права доступу NTFS (ACL / icacls)
window.CARDS = window.CARDS || {};
window.CARDS['win-acl'] = [

  ['ac-01', 'Структура прав NTFS',
   `<div class="card-lead">NTFS ACL (Access Control List) — список правил доступу для кожного файлу/папки. Кожен запис (ACE) прив'язаний до обліковника і визначає дозволені та заборонені дії.</div>
   <table class="card-table">
     <tr><th>Право NTFS</th><th>Що дозволяє</th></tr>
     <tr><td>Читання (R)</td><td>Переглянути вміст файлу/папки</td></tr>
     <tr><td>Запис (W)</td><td>Змінити або створити файл/папку</td></tr>
     <tr><td>Виконання (X)</td><td>Запустити файл або відкрити папку</td></tr>
     <tr><td>Видалення (D)</td><td>Видалити файл/папку</td></tr>
     <tr><td>Зміна прав (P)</td><td>Змінити ACL</td></tr>
     <tr><td>Повний доступ (F)</td><td>Усі права + зміна власника</td></tr>
   </table>
   <div class="card-note">⚠️ Явна ЗАБОРОНА (Deny) завжди перекриває дозвіл (Allow), навіть якщо користувач входить до групи з дозволом. При конфлікті Allow/Deny → Deny завжди виграє.</div>`,
   'user'],

  ['ac-02', 'icacls — перегляд і зміна прав',
   `<div class="card-lead">icacls.exe — основна CLI-утиліта для керування правами NTFS. Замінила cacls і xcacls у сучасних версіях Windows. Підтримує рекурсію і збереження/відновлення ACL.</div>
   <table class="card-table">
     <tr><th>Команда</th><th>Дія</th></tr>
     <tr><td>icacls C:\Folder</td><td>Показати права папки</td></tr>
     <tr><td>icacls C:\File.txt /grant User:(R)</td><td>Додати право читання</td></tr>
     <tr><td>icacls C:\Folder /grant:r Admin:(F)</td><td>Замінити (не додати) права для Admin на Full</td></tr>
     <tr><td>icacls C:\Folder /deny Everyone:(W)</td><td>Заборонити запис для всіх</td></tr>
     <tr><td>icacls C:\Folder /remove User</td><td>Видалити всі права для User</td></tr>
     <tr><td>icacls C:\Folder /T /Q</td><td>Рекурсивно (/T), без зайвих повідомлень (/Q)</td></tr>
     <tr><td>icacls C:\Folder /save acl.txt</td><td>Зберегти ACL у файл</td></tr>
     <tr><td>icacls C:\Folder /restore acl.txt</td><td>Відновити ACL з файлу</td></tr>
   </table>
   <div class="card-note">⚠️ /grant додає права до існуючих. /grant:r замінює всі існуючі права для цього користувача. Для скидання до успадкованих прав: icacls C:\Folder /reset /T</div>`,
   'skilled'],

  ['ac-03', 'Успадкування, власник і особливі права',
   `<div class="card-lead">NTFS-права можуть успадковуватися від батьківської папки або задаватися явно. Власник файлу може відновити доступ, навіть якщо права забороняють — через зміну прав власника.</div>
   <table class="card-table">
     <tr><th>Концепція</th><th>Деталі</th></tr>
     <tr><td>Успадкування (Inheritance)</td><td>Дочірні об'єкти автоматично отримують права батька. (OI) = об'єкти, (CI) = контейнери</td></tr>
     <tr><td>Відключити успадкування</td><td>ПКМ → Безпека → Додатково → Вимкнути успадкування</td></tr>
     <tr><td>Власник файлу</td><td>Завжди може взяти собі право зміни прав доступу</td></tr>
     <tr><td>takeown</td><td>takeown /F C:\Folder /R — взяти у власність рекурсивно</td></tr>
     <tr><td>icacls + takeown</td><td>takeown /F file → icacls file /grant Admin:F — стандарт відновлення доступу</td></tr>
   </table>
   <div class="card-note">⚠️ При відключенні успадкування вибирайте «Перетворити успадковані дозволи в явні» — інакше об'єкт втрачає ВСІ права. Відновити можна через адміністративний доступ до батьківської папки.</div>`,
   'pro'],

];
