// data/windows/win-onedrive.js — OneDrive і Files On-Demand
window.CARDS = window.CARDS || {};
window.CARDS['win-onedrive'] = [

  ['od-01', 'OneDrive: синхронізація і Files On-Demand',
   `<div class="card-lead">OneDrive — хмарне сховище Microsoft, інтегроване в Windows 11. Files On-Demand дозволяє бачити всі файли в Провіднику, не завантажуючи їх фізично — файл завантажується тільки при відкритті.</div>
   <table class="card-table">
     <tr><th>Значок файлу</th><th>Статус</th></tr>
     <tr><td>☁️ Хмара</td><td>Тільки в хмарі (не завантажено). Займає 0 байт</td></tr>
     <tr><td>✅ Зелена галочка</td><td>Доступно офлайн (завантажено)</td></tr>
     <tr><td>🔄 Синхронізуються</td><td>Завантаження/вивантаження зараз</td></tr>
     <tr><td>🔒 Замок</td><td>Файл заблоковано іншим користувачем (Office)</td></tr>
     <tr><td>ПКМ → «Звільнити місце»</td><td>Видалити локальну копію, залишити в хмарі</td></tr>
     <tr><td>ПКМ → «Завжди зберігати»</td><td>Примусово зберігати локальну копію</td></tr>
   </table>
   <div class="card-note">⚠️ При відсутності інтернету файли зі статусом ☁️ недоступні. Перед відключенням від мережі зробіть «Завжди зберігати» для потрібних файлів або папок.</div>`,
   'user'],

  ['od-02', 'Керування синхронізацією і вибірковий вибір папок',
   `<div class="card-lead">OneDrive синхронізує тільки вибрані папки. Правильне налаштування запобігає витраті дискового простору і трафіку на непотрібні файли.</div>
   <table class="card-table">
     <tr><th>Налаштування</th><th>Шлях</th></tr>
     <tr><td>Вибрати папки для синхронізації</td><td>Іконка OneDrive в треї → Налаштування → Акаунт → Вибрати папки</td></tr>
     <tr><td>Пауза синхронізації</td><td>ПКМ на іконці OneDrive → Призупинити синхронізацію</td></tr>
     <tr><td>Відключити резервне копіювання робочого столу</td><td>Налаштування → Синхронізація та резервне копіювання → Керувати резервним копіюванням</td></tr>
     <tr><td>Локальна папка OneDrive</td><td>%USERPROFILE%\OneDrive (за замовч.)</td></tr>
     <tr><td>Змінити розташування папки</td><td>Налаштування акаунту → Скасувати зв'язок → повторний вхід → вибрати нову папку</td></tr>
   </table>
   <div class="card-note">⚠️ «Резервне копіювання робочого столу» переміщує папки Документи/Зображення/Робочий стіл у OneDrive. Якщо це ввімкнено — файли на Робочому столі знаходяться в C:\Users\User\OneDrive\Desktop, а не в C:\Users\User\Desktop.</div>`,
   'user'],

  ['od-03', 'OneDrive у корпоративному середовищі і SharePoint',
   `<div class="card-lead">OneDrive для бізнесу (Microsoft 365) і SharePoint Online інтегруються з Windows як мережеві локації. Знання різниці між «Мій OneDrive» і «Бібліотеки SharePoint» важливе для адмінів.</div>
   <table class="card-table">
     <tr><th>Параметр</th><th>Деталі</th></tr>
     <tr><td>OneDrive Personal</td><td>5 ГБ безкоштовно, прив'язаний до особистого Microsoft Account</td></tr>
     <tr><td>OneDrive for Business</td><td>1 ТБ+ на Microsoft 365, корпоративний акаунт</td></tr>
     <tr><td>Синхронізація SharePoint</td><td>Відкрити SharePoint сайт → Синхронізувати → з'явиться в Провіднику</td></tr>
     <tr><td>Відключити OneDrive повністю</td><td>GPO: Computer Conf → Admin Templates → OneDrive → «Prevent the usage of OneDrive»</td></tr>
     <tr><td>Known Folder Move (GPO)</td><td>Корпоративний переїзд Documents/Desktop/Pictures в OneDrive for Business</td></tr>
   </table>
   <div class="card-note">⚠️ Не плутайте: OneDrive Personal (для приватного MS Account) і OneDrive for Business (для корпоративного, Microsoft 365). Вони мають різні клієнти, квоти і можливості. Одночасна робота обох на одному ПК підтримується.</div>`,
   'skilled'],

];
