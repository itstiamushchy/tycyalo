// data/windows/win-filetypes.js — Розширення і асоціації файлів Windows
window.CARDS = window.CARDS || {};
window.CARDS['win-filetypes'] = [

  ['ft-01', 'Показ розширень і асоціації',
   `<div class="card-lead">За замовчуванням Windows приховує відомі розширення файлів. Це небезпечно: «photo.jpg.exe» виглядає як «photo.jpg». Перший крок безпеки — увімкнути відображення розширень.</div>
   <table class="card-table">
     <tr><th>Дія</th><th>Шлях</th></tr>
     <tr><td>Показати розширення файлів</td><td>Провідник → Вид → Показати → Розширення імен файлів</td></tr>
     <tr><td>Показати приховані файли</td><td>Провідник → Вид → Показати → Приховані елементи</td></tr>
     <tr><td>Змінити програму за замовч.</td><td>ПКМ на файлі → Відкрити за допомогою → Вибрати іншу програму → Завжди</td></tr>
     <tr><td>Через Параметри</td><td>Параметри → Програми → Програми за замовчуванням → За типом файлу</td></tr>
   </table>
   <div class="card-note">⚠️ Небезпечні розширення, які маскуються: .exe, .scr, .bat, .cmd, .vbs, .js, .ps1, .pif, .com. Файл «invoice.pdf.exe» — це виконуваний файл, НЕ PDF. Завжди перевіряйте справжнє розширення.</div>`,
   'user'],

  ['ft-02', 'Реєстр асоціацій: HKCR і FileExts',
   `<div class="card-lead">Асоціації файлів зберігаються в реєстрі: HKEY_CLASSES_ROOT (системні) та HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Explorer\FileExts (користувацькі, мають пріоритет).</div>
   <table class="card-table">
     <tr><th>Ключ реєстру</th><th>Призначення</th></tr>
     <tr><td>HKCR\.pdf</td><td>Асоціація розширення .pdf → ProgID</td></tr>
     <tr><td>HKCR\AcroExch.Document.DC</td><td>ProgID → команда відкриття</td></tr>
     <tr><td>HKCU\...\FileExts\.pdf\UserChoice</td><td>Вибір користувача (пріоритет над HKCR)</td></tr>
     <tr><td>assoc .txt</td><td>CMD: показати асоціацію розширення</td></tr>
     <tr><td>ftype txtfile</td><td>CMD: показати команду відкриття для txtfile</td></tr>
   </table>
   <div class="card-note">⚠️ Якщо асоціацію «відібрала» програма і не повертає — видаліть ключ HKCU\...\FileExts\.ext\UserChoice (потрібен TrustedInstaller або спеціальний скрипт). Простіше через «Параметри → Програми за замовчуванням».</div>`,
   'skilled'],

];
