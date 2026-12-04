// data/windows/win-sandbox.js — Windows Sandbox
window.CARDS = window.CARDS || {};
window.CARDS['win-sandbox'] = [

  ['sb-01', 'Увімкнення і принцип роботи',
   `<div class="card-lead">Windows Sandbox — легковагове ізольоване середовище Windows для безпечного запуску підозрілих програм. Після закриття вікна ВСЕ видаляється без сліду на основній системі.</div>
   <table class="card-table">
     <tr><th>Крок</th><th>Дія</th></tr>
     <tr><td>Вимоги</td><td>Windows 10/11 Pro або Enterprise, апаратна віртуалізація увімкнена</td></tr>
     <tr><td>Увімкнення</td><td>Компоненти Windows → Windows Sandbox (потрібне перезавантаження)</td></tr>
     <tr><td>Або PowerShell</td><td>Enable-WindowsOptionalFeature -Online -FeatureName "Containers-DisposableClientVM"</td></tr>
     <tr><td>Запуск</td><td>Пуск → Windows Sandbox</td></tr>
   </table>
   <div class="card-note">⚠️ Sandbox використовує той самий образ Windows, що й хост — не потребує окремої ліцензії. Не підтримує звук (у деяких версіях), ARM-процесори і не зберігає стан між сесіями.</div>`,
   'user'],

  ['sb-02', 'Конфігурація через .wsb-файли',
   `<div class="card-lead">.wsb — XML-файл конфігурації Sandbox. Дозволяє ділитися папками, налаштовувати мережу, читати-лише режим і запускати команди при старті.</div>
   <table class="card-table">
     <tr><th>Параметр WSB</th><th>Призначення</th></tr>
     <tr><td>&lt;MappedFolder&gt;</td><td>Монтувати папку з хоста в Sandbox</td></tr>
     <tr><td>&lt;ReadOnly&gt;true&lt;/ReadOnly&gt;</td><td>Папка тільки для читання (безпечніше)</td></tr>
     <tr><td>&lt;Networking&gt;Disable&lt;/Networking&gt;</td><td>Вимкнути мережу (максимальна ізоляція)</td></tr>
     <tr><td>&lt;LogonCommand&gt;&lt;Command&gt;</td><td>Запустити команду/скрипт при вході</td></tr>
     <tr><td>&lt;VGpu&gt;Disable&lt;/VGpu&gt;</td><td>Вимкнути графічне прискорення</td></tr>
     <tr><td>&lt;MemoryInMB&gt;4096&lt;/MemoryInMB&gt;</td><td>Обмежити ОЗП для Sandbox</td></tr>
   </table>
   <div class="card-note">⚠️ Приклад: &lt;Networking&gt;Disable&lt;/Networking&gt; + &lt;MappedFolder HostFolder="C:\Suspicious" ReadOnly="true"&gt; — ідеально для аналізу підозрілих файлів без доступу до мережі.</div>`,
   'skilled'],

];
