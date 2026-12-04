# Тицяло — Довідник програм

**Тицяло** — інтерактивний довідник програм і веб-сервісів, організований як дерево навігації.  
Замість пошуку по інтернету — чітка ієрархія: **Екосистема → Програма → Функція → Картка**.

## Мета

Дати користувачу швидку відповідь на питання «як зробити X у програмі Y» без зайвих кроків.  
Не навчальний курс, не відеоурок — стислий практичний довідник із таблицями, командами і прикладами.

Охоплення: **Windows · Linux · Android · Веб-сервіси Google**  
Аудиторія: від новачка до просунутого користувача (система ролей).

## Технології

PWA · Vanilla HTML + CSS + JS · Zero dependencies · GitHub Pages ready  
Нуль фреймворків, нуль npm. Один файл `index.html` + JS-модулі з картками.

## Структура проєкту

```
tycyalo/
├── index.html              # PWA-оболонка: весь UI, CSS, JS (inline)
├── README.md
└── data/
    ├── tree.js             # Дерево навігації (структура без карток)
    ├── windows/
    │   └── gmail.js        # Картки Gmail (28 карток, 5 функцій)
    └── web/
        ├── gdrive.js       # Google Диск
        ├── gdocs.js        # Google Документи
        ├── gsheets.js      # Google Таблиці
        ├── gslides.js      # Google Презентації
        ├── gforms.js       # Google Форми
        ├── gcalendar.js    # Google Календар
        ├── gmeet.js        # Google Meet
        ├── gkeep.js        # Google Keep
        ├── gtasks.js       # Google Завдання
        ├── gcontacts.js    # Google Контакти
        ├── gphotos.js      # Google Фото
        ├── gmaps.js        # Google Карти
        ├── gtranslate.js   # Google Перекладач
        ├── gclassroom.js   # Google Classroom
        ├── gemini.js       # Gemini
        ├── youtube.js      # YouTube
        └── gsearch.js      # Google Пошук
```

## Дерево навігації

**6 рівнів:** Екосистема → Розділ → Інструмент → Програма → Функція → Картки

| Екосистема | Розділи |
|---|---|
| 🪟 Windows | ОС (Фундамент) · Вбудовані програми · Google Chrome · Toolkit |
| 🐧 Linux | ОС (Фундамент) · Вбудовані програми · Google Chrome · Toolkit |
| 🤖 Android | ОС Android · Вбудовані програми · Google Chrome · Toolkit |
| 🌐 Веб-сервіси | Google (18 програм) |

## Система ролей

Кожна картка позначена роллю — для якого рівня підготовки вона призначена:

| Ключ | Назва | Колір |
|---|---|---|
| `novice` | Новачок | 🟢 #22c55e |
| `skilled` | Досвідчений | 🟡 #eab308 |
| `user` | Користувач | 🔵 #38bdf8 |
| `pro` | Pro | 🔴 #ef4444 |

## Формат картки

```js
['id-string', 'Заголовок', '<html-вміст>', 'role']
```

HTML-вміст містить три обов'язкові елементи:
- `<p class="card-lead">` — 1–2 речення: що на картці і коли застосовувати
- `<table class="card-table">` — таблиця оператор/команда/крок → значення
- `<div class="card-note">` — обмеження, рекомендація, реальний приклад

## Як додати нові картки

1. Створити файл `data/<екосистема>/<програма>.js`
2. Заповнити за патерном:

```js
window.CARDS = window.CARDS || {};
const CARDS = window.CARDS;

CARDS['node-id'] = [
  ['id-01', 'Заголовок', '<p class="card-lead">...</p><table class="card-table">...</table><div class="card-note">...</div>', 'novice'],
];
```

3. Підключити `<script src="data/...">` в `index.html` **перед** `data/tree.js`
4. Додати функції-вузли в `data/tree.js`

> **Важливо:** `window.CARDS = window.CARDS || {}` перед `const CARDS = window.CARDS` — обов'язково.  
> Без цього картки не потраплять у глобальний об'єкт і не відобразяться.

## Запуск локально

```bash
python3 -m http.server 8787
```
→ [http://localhost:8787](http://localhost:8787)

> Файли карток завантажуються через `<script src="">` — на `file://` не працює.  
> Завжди запускати через HTTP-сервер або GitHub Pages.

## Розгортання на GitHub Pages

1. Створити репозиторій на GitHub
2. Завантажити всі файли (`index.html`, `data/`)
3. Settings → Pages → Branch: `main` / `root`
4. Сайт доступний за адресою `https://<username>.github.io/<repo>/`

## Поточний стан наповнення

| Файл | Функцій | Карток |
|---|---|---|
| `data/windows/gmail.js` | 5 | 28 |
| `data/web/gdrive.js` | 5 | — |
| `data/web/gdocs.js` | 5 | — |
| `data/web/gsheets.js` | 5 | — |
| `data/web/gslides.js` | 4 | — |
| `data/web/gforms.js` | 4 | — |
| `data/web/gcalendar.js` | 4 | — |
| `data/web/gmeet.js` | 4 | — |
| `data/web/gkeep.js` | 4 | — |
| `data/web/gtasks.js` | 3 | — |
| `data/web/gcontacts.js` | 3 | — |
| `data/web/gphotos.js` | 4 | — |
| `data/web/gmaps.js` | 4 | — |
| `data/web/gtranslate.js` | 4 | — |
| `data/web/gclassroom.js` | 4 | — |
| `data/web/gemini.js` | 4 | — |
| `data/web/youtube.js` | 4 | — |
| `data/web/gsearch.js` | 4 | — |

---

*Проєкт ITS\_tiamushchy · [GitHub](https://github.com/itstiamushchy)*
