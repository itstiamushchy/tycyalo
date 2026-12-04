// data/windows/win-hyperv.js — Hyper-V (вбудована віртуалізація Windows)
window.CARDS = window.CARDS || {};
window.CARDS['win-hyperv'] = [

  ['hv-01', 'Увімкнення та перший запуск',
   `<div class="card-lead">Hyper-V — гіпервізор першого типу, вбудований у Windows Pro/Enterprise/Education. Дозволяє запускати повноцінні ВМ без стороннього ПЗ. Потрібна процесорна підтримка VT-x/AMD-V.</div>
   <table class="card-table">
     <tr><th>Спосіб увімкнення</th><th></th></tr>
     <tr><td>Програми і компоненти → Компоненти Windows → Hyper-V</td><td>Графічний (потрібне перезавантаження)</td></tr>
     <tr><td>Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All</td><td>PowerShell (адмін)</td></tr>
     <tr><td>DISM /Online /Enable-Feature /All /FeatureName:Microsoft-Hyper-V</td><td>CMD (адмін)</td></tr>
   </table>
   <div class="card-note">⚠️ Hyper-V несумісний із деякими іншими гіпервізорами (VirtualBox до v6.x). Перевірте підтримку: systeminfo | findstr /i "Hyper-V". Hyper-V недоступний у Windows Home.</div>`,
   'user'],

  ['hv-02', 'Створення і керування віртуальними машинами',
   `<div class="card-lead">Hyper-V Manager (virtmgmt.msc) — графічний інтерфейс керування ВМ. PowerShell-команди (Hyper-V module) дозволяють автоматизувати всі операції.</div>
   <table class="card-table">
     <tr><th>Дія</th><th>PowerShell</th></tr>
     <tr><td>Список ВМ</td><td>Get-VM</td></tr>
     <tr><td>Запустити ВМ</td><td>Start-VM -Name "Ubuntu"</td></tr>
     <tr><td>Зупинити ВМ</td><td>Stop-VM -Name "Ubuntu" -Force</td></tr>
     <tr><td>Знімок стану</td><td>Checkpoint-VM -Name "Ubuntu" -SnapshotName "Before update"</td></tr>
     <tr><td>Відновити знімок</td><td>Restore-VMCheckpoint -VMName "Ubuntu" -Name "Before update"</td></tr>
     <tr><td>Новий диск</td><td>New-VHD -Path D:\VMs\disk.vhdx -SizeBytes 50GB -Dynamic</td></tr>
   </table>
   <div class="card-note">⚠️ Generation 2 ВМ підтримує UEFI Secure Boot і швидше завантажується, але не підтримує старі ОС (Windows XP, Server 2003, деякі Linux). Generation 1 — ширша сумісність.</div>`,
   'skilled'],

  ['hv-03', 'Мережа, Enhanced Session і продуктивність',
   `<div class="card-lead">Hyper-V Virtual Switch визначає мережеву топологію ВМ. Enhanced Session Mode дозволяє буфер обміну, аудіо і USB-переспрямування між ВМ і хостом.</div>
   <table class="card-table">
     <tr><th>Параметр</th><th>Пояснення</th></tr>
     <tr><td>External Virtual Switch</td><td>ВМ підключена до фізичної мережі (свій IP)</td></tr>
     <tr><td>Internal Virtual Switch</td><td>ВМ ↔ хост (ізоляція від зовнішньої мережі)</td></tr>
     <tr><td>Private Virtual Switch</td><td>Тільки між ВМ (хост не має доступу)</td></tr>
     <tr><td>Enhanced Session Mode</td><td>Налаштування ВМ → Integration Services → Enhanced Session</td></tr>
     <tr><td>Динамична пам'ять</td><td>ВМ автоматично отримує RAM за потребою (мінімум/максимум)</td></tr>
     <tr><td>Nested virtualization</td><td>Set-VMProcessor -VMName "VM" -ExposeVirtualizationExtensions $true</td></tr>
   </table>
   <div class="card-note">⚠️ Nested virtualization (Hyper-V всередині Hyper-V ВМ) потрібна для запуску Docker або WSL 2 всередині ВМ. Знижує продуктивність і доступна лише на AMD Ryzen 2xxx+ або Intel 2017+.</div>`,
   'pro'],

];
