// data/windows/win-diskpart.js — DiskPart (CLI керування дисками)
window.CARDS = window.CARDS || {};
window.CARDS['win-diskpart'] = [

  ['dp-01', 'Основи DiskPart',
   `<div class="card-lead">DiskPart — командний інтерпретатор для керування дисками, розділами та томами. Запускається з прав адміністратора. Потужніший за графічний Диспетчер дисків.</div>
   <table class="card-table">
     <tr><th>Команда</th><th>Дія</th></tr>
     <tr><td>diskpart</td><td>Запустити інтерпретатор (CMD від адміна)</td></tr>
     <tr><td>list disk</td><td>Показати всі фізичні диски</td></tr>
     <tr><td>select disk 1</td><td>Вибрати диск 1</td></tr>
     <tr><td>list partition</td><td>Розділи вибраного диска</td></tr>
     <tr><td>select partition 2</td><td>Вибрати розділ 2</td></tr>
     <tr><td>list volume</td><td>Показати всі томи (з літерами дисків)</td></tr>
   </table>
   <div class="card-note">⚠️ DiskPart виконує команди МИТТЄВО без підтвердження. Перед будь-якою деструктивною командою (clean, delete) тричі перевірте, що вибрано правильний диск/розділ.</div>`,
   'skilled'],

  ['dp-02', 'Операції з розділами і форматування',
   `<div class="card-lead">DiskPart дозволяє створювати, видаляти, форматувати розділи і призначати літери дисків — навіть для системних і прихованих розділів.</div>
   <table class="card-table">
     <tr><th>Команда</th><th>Дія</th></tr>
     <tr><td>create partition primary size=51200</td><td>Створити розділ 50 ГБ (МБ)</td></tr>
     <tr><td>format fs=ntfs quick label="Data"</td><td>Швидке форматування NTFS</td></tr>
     <tr><td>assign letter=D</td><td>Призначити літеру D:</td></tr>
     <tr><td>remove letter=D</td><td>Зняти літеру</td></tr>
     <tr><td>delete partition override</td><td>Видалити розділ (override — системні)</td></tr>
     <tr><td>active</td><td>Позначити розділ активним (для завантаження MBR)</td></tr>
   </table>
   <div class="card-note">⚠️ clean — ПОВНІСТЮ очищає вибраний диск (всі дані знищуються). clean all — перезаписує всі сектори нулями (повільно, але безпечно для продажу диска).</div>`,
   'pro'],

  ['dp-03', 'Усунення проблем: відновлення завантаження і конвертація',
   `<div class="card-lead">DiskPart незамінний при відновленні завантажувальних записів, конвертації MBR↔GPT і усуненні проблем з розпізнаванням дисків у WinPE.</div>
   <table class="card-table">
     <tr><th>Сценарій</th><th>Команди</th></tr>
     <tr><td>Конвертувати MBR → GPT</td><td>list disk → select disk X → clean → convert gpt</td></tr>
     <tr><td>Прихований розділ не видно</td><td>select partition X → assign letter=Z</td></tr>
     <tr><td>Диск «Offline»</td><td>select disk X → online disk → attributes disk clear readonly</td></tr>
     <tr><td>USB «Захищений від запису»</td><td>select disk X → attributes disk clear readonly</td></tr>
     <tr><td>Сценарій із файлу</td><td>diskpart /s script.txt</td></tr>
   </table>
   <div class="card-note">⚠️ Конвертація MBR → GPT через DiskPart вимагає clean (стирання всіх даних). Для конвертації без втрати даних використовуйте mbr2gpt.exe /convert /disk:0 (Windows 10+).</div>`,
   'pro'],

];
