// data/windows/win-ads.js — Alternate Data Streams (ADS) NTFS
window.CARDS = window.CARDS || {};
window.CARDS['win-ads'] = [

  ['ad-01', 'Що таке ADS і де вони використовуються',
   `<div class="card-lead">Alternate Data Streams (ADS) — прихована функція NTFS, що дозволяє прикріпляти додаткові потоки даних до файлу під іншими іменами. Основне застосування — мітки Zone.Identifier для файлів з інтернету.</div>
   <table class="card-table">
     <tr><th>Використання ADS</th><th>Деталі</th></tr>
     <tr><td>Zone.Identifier</td><td>Windows записує Zone=3 (Internet) для завантажених файлів → «Цей файл з інтернету» в Провіднику</td></tr>
     <tr><td>SmartScreen</td><td>Зберігає інформацію про джерело завантаження у ADS</td></tr>
     <tr><td>Відображення в Explorer</td><td>Файл виглядає одного розміру — ADS не враховується у стандартному розмірі</td></tr>
   </table>
   <div class="card-note">⚠️ ADS існують ТІЛЬКИ на NTFS-розділах. При копіюванні на FAT32, exFAT або передачі через ZIP/email/більшість мережевих шляхів — ADS ВТРАЧАЮТЬСЯ. Це нормально для Zone.Identifier (захист знімається).</div>`,
   'user'],

  ['ad-02', 'Команди для роботи з ADS',
   `<div class="card-lead">ADS невидимі в стандартному Провіднику. Для перегляду, читання і видалення потоків потрібен спеціалізований доступ через CMD, PowerShell або Streams.exe від Sysinternals.</div>
   <table class="card-table">
     <tr><th>Команда</th><th>Дія</th></tr>
     <tr><td>dir /R file.txt</td><td>Показати всі потоки файлу (включаючи ADS)</td></tr>
     <tr><td>more &lt; file.txt:stream</td><td>Прочитати вміст потоку «stream»</td></tr>
     <tr><td>echo data &gt; file.txt:hidden</td><td>Записати ADS з іменем «hidden»</td></tr>
     <tr><td>Get-Item -Path file.txt -Stream *</td><td>PowerShell: список усіх потоків</td></tr>
     <tr><td>Get-Content file.txt -Stream Zone.Identifier</td><td>Прочитати Zone.Identifier</td></tr>
     <tr><td>Remove-Item file.txt -Stream Zone.Identifier</td><td>Видалити мітку «з інтернету»</td></tr>
     <tr><td>streams.exe -d file.txt</td><td>Sysinternals: видалити всі ADS</td></tr>
   </table>
   <div class="card-note">⚠️ Правою кнопкою на завантажений файл → Властивості → кнопка «Розблокувати» → видаляє Zone.Identifier ADS. Це те саме, що Remove-Item ... -Stream Zone.Identifier через PowerShell.</div>`,
   'skilled'],

];
