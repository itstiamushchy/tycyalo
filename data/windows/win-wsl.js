// data/windows/win-wsl.js — WSL (Windows Subsystem for Linux)
window.CARDS = window.CARDS || {};
window.CARDS['win-wsl'] = [

  ['wl-01', 'Встановлення та базове використання',
   `<div class="card-lead">WSL дозволяє запускати Linux-середовище безпосередньо в Windows без віртуальної машини. WSL 2 використовує повноцінне ядро Linux із підтримкою Docker, GPU та системних викликів.</div>
   <table class="card-table">
     <tr><th>Команда / дія</th><th>Результат</th></tr>
     <tr><td>wsl --install</td><td>Встановити WSL + Ubuntu (потрібне перезавантаження)</td></tr>
     <tr><td>wsl --install -d Debian</td><td>Встановити конкретний дистрибутив</td></tr>
     <tr><td>wsl --list --online</td><td>Список доступних дистрибутивів</td></tr>
     <tr><td>wsl</td><td>Запустити дистрибутив за замовчуванням</td></tr>
     <tr><td>wsl --list --verbose</td><td>Показати встановлені дистрибутиви + версія WSL</td></tr>
     <tr><td>wsl --set-default Ubuntu</td><td>Змінити дистрибутив за замовчуванням</td></tr>
   </table>
   <div class="card-note">⚠️ WSL 2 вимагає Windows 10 version 2004+ або Windows 11. Увімкніть Hyper-V та Virtual Machine Platform у Windows: wsl --install робить це автоматично.</div>`,
   'user'],

  ['wl-02', 'Файлова система і інтеграція з Windows',
   `<div class="card-lead">WSL і Windows мають двобічний доступ до файлів. Розуміння шляхів і монтування — ключ до ефективної роботи в гібридному середовищі.</div>
   <table class="card-table">
     <tr><th>Доступ</th><th>Шлях</th></tr>
     <tr><td>Диски Windows у Linux</td><td>/mnt/c/ (C:), /mnt/d/ (D:) тощо</td></tr>
     <tr><td>Файли Linux у Windows (Explorer)</td><td>\\\\wsl$\\Ubuntu\\home\\user\\</td></tr>
     <tr><td>Відкрити Linux папку у Explorer</td><td>explorer.exe . (з Linux-терміналу)</td></tr>
     <tr><td>Відкрити файл у VS Code</td><td>code . (з Linux-терміналу)</td></tr>
     <tr><td>Запустити Linux-команду з Windows</td><td>wsl ls -la /home/user</td></tr>
     <tr><td>Запустити Windows EXE з Linux</td><td>cmd.exe /c dir або notepad.exe /mnt/c/file.txt</td></tr>
   </table>
   <div class="card-note">⚠️ Продуктивність файлових операцій: файли Linux (ext4) → швидко. Файли Windows (NTFS через /mnt/c/) → до 10× повільніше. Зберігайте проекти у файловій системі Linux, не на /mnt/c/.</div>`,
   'skilled'],

  ['wl-03', 'Мережа, Docker і адміністрування WSL',
   `<div class="card-lead">WSL 2 має власний мережевий стек і віртуальний IP. Розуміння цього критично для налаштування Docker, доступу до localhost і port forwarding.</div>
   <table class="card-table">
     <tr><th>Завдання</th><th>Команда</th></tr>
     <tr><td>Зупинити всі дистрибутиви</td><td>wsl --shutdown</td></tr>
     <tr><td>Зупинити конкретний</td><td>wsl --terminate Ubuntu</td></tr>
     <tr><td>Експортувати дистрибутив</td><td>wsl --export Ubuntu ubuntu-backup.tar</td></tr>
     <tr><td>Імпортувати</td><td>wsl --import Ubuntu2 C:\WSL\Ubuntu ubuntu.tar</td></tr>
     <tr><td>Оновити ядро WSL</td><td>wsl --update</td></tr>
     <tr><td>IP-адреса WSL</td><td>hostname -I (у Linux) або cat /etc/resolv.conf</td></tr>
   </table>
   <div class="card-note">⚠️ Docker Desktop у режимі WSL 2 Backend запускає контейнери безпосередньо в WSL — це набагато ефективніше, ніж Hyper-V режим. Встановіть WSL 2 перед Docker Desktop.</div>`,
   'pro'],

];
