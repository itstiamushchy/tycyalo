// data/windows/win-vss.js — Тіньові копії (VSS / Previous Versions)
window.CARDS = window.CARDS || {};
window.CARDS['win-vss'] = [

  ['vs-01', 'VSS і «Попередні версії»',
   `<div class="card-lead">Volume Shadow Copy Service (VSS) автоматично створює знімки стану файлів (тіньові копії). «Попередні версії» у Провіднику — графічний інтерфейс для відновлення окремих файлів без резервної копії.</div>
   <table class="card-table">
     <tr><th>Доступ до попередніх версій</th><th></th></tr>
     <tr><td>ПКМ на файлі/папці → Властивості → Попередні версії</td><td>Показати доступні знімки</td></tr>
     <tr><td>Відновити</td><td>Вибрати версію → Відновити (замінить поточний) або Скопіювати (безпечніше)</td></tr>
     <tr><td>Відкрити</td><td>Відкрити архівну версію для перегляду без відновлення</td></tr>
     <tr><td>Вимога</td><td>Захист системи має бути увімкнений для диска (Властивості ПК → Захист системи)</td></tr>
   </table>
   <div class="card-note">⚠️ «Попередні версії» і «Точки відновлення» — різні речі. Точка відновлення — знімок реєстру та системних файлів. Попередні версії — знімок файлів користувача. Обидва використовують VSS.</div>`,
   'user'],

  ['vs-02', 'vssadmin і diskshadow: керування знімками',
   `<div class="card-lead">vssadmin і diskshadow дозволяють переглядати, створювати і видаляти тіньові копії з командного рядка. Використовуються при резервному копіюванні і відновленні.</div>
   <table class="card-table">
     <tr><th>Команда</th><th>Дія</th></tr>
     <tr><td>vssadmin list shadows</td><td>Показати всі тіньові копії</td></tr>
     <tr><td>vssadmin list shadowstorage</td><td>Використаний і максимальний простір VSS</td></tr>
     <tr><td>vssadmin resize shadowstorage /For=C: /On=C: /MaxSize=10GB</td><td>Змінити ліміт простору</td></tr>
     <tr><td>vssadmin delete shadows /For=C: /All</td><td>Видалити всі тіньові копії тому C:</td></tr>
     <tr><td>diskshadow /s script.txt</td><td>Пакетне виконання VSS-операцій</td></tr>
   </table>
   <div class="card-note">⚠️ Ransomware часто виконує vssadmin delete shadows /all /quiet або wmic shadowcopy delete при зараженні, щоб унеможливити відновлення. Захист: Windows Backup на зовнішній носій, недоступний онлайн.</div>`,
   'skilled'],

  ['vs-03', 'Монтування тіньових копій і відновлення окремих файлів',
   `<div class="card-lead">Тіньову копію можна підключити як окремий диск для перегляду і відновлення файлів без перезапису поточних. Це ефективніше, ніж повне відновлення системи.</div>
   <table class="card-table">
     <tr><th>Крок</th><th>Команда / дія</th></tr>
     <tr><td>Знайти ID знімку</td><td>vssadmin list shadows (скопіювати Shadow Copy ID)</td></tr>
     <tr><td>Підключити знімок</td><td>mklink /D C:\ShadowMount \\\\?\\GLOBALROOT\\Device\\HarddiskVolumeShadowCopy1\\</td></tr>
     <tr><td>Переглянути файли</td><td>dir C:\ShadowMount\Users\... (або через Провідник)</td></tr>
     <tr><td>Скопіювати файл</td><td>copy C:\ShadowMount\Users\file.txt C:\Recovered\</td></tr>
     <tr><td>Відключити</td><td>rmdir C:\ShadowMount</td></tr>
   </table>
   <div class="card-note">⚠️ Програма ShadowExplorer (безкоштовна) надає зручний GUI для перегляду і відновлення файлів з тіньових копій — рекомендується для не-технічних користувачів замість CLI.</div>`,
   'pro'],

];
