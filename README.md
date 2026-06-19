# LOGO — лендинг с админкой (Decap CMS)

Статичный сайт + админка по адресу `/admin`, в которой можно менять все тексты и картинки.
Правки сохраняются в GitHub, Netlify публикует их автоматически (1–2 минуты).

## Структура

```
index.html          — страница
css/styles.css      — стили (включая мобильную версию)
js/app.js           — логика страницы (собранный React)
js/vendor/          — React (локально, без CDN)
fonts/              — шрифты
content/content.json — ВЕСЬ редактируемый контент
images/uploads/     — сюда админка загружает картинки
admin/              — админка (Decap CMS)
_src/app.jsx        — исходник js/app.js (нужен только разработчику)
```

## Как развернуть (один раз, ~15 минут)

1. **GitHub**: создайте репозиторий и загрузите в него все файлы этой папки
   (на github.com: New repository → uploading an existing file → перетащите файлы).
   Ветка должна называться `main`.

2. **Netlify**: зарегистрируйтесь на netlify.com через GitHub →
   Add new site → Import an existing project → выберите ваш репозиторий.
   Build command и Publish directory оставьте пустыми (сайт уже собран). Deploy.

3. **Включите вход в админку**:
   - В панели сайта: Site configuration → Identity → Enable Identity.
   - Там же: Identity → Registration → выберите **Invite only**.
   - Identity → Services → **Enable Git Gateway**.
   - Identity → нажмите **Invite users** → введите свою почту → по письму задайте пароль.

4. **Готово**: откройте `https://ваш-сайт.netlify.app/admin/` — войдите и редактируйте.
   Кнопка «Publish» сохраняет правки; сайт обновится через минуту-две.

## Заявки с формы

Форма уже подключена к Netlify Forms: заявки видны в панели Netlify → Forms.
Чтобы получать их на почту: Forms → Form notifications → Email notification.

## Локальный просмотр

Файл `index.html` можно открыть и просто двойным кликом — страница покажет
встроенную копию контента. Правки из админки видны только на опубликованном сайте.

## Если нужно поменять то, чего нет в админке

Пункты меню, подписи кнопок и колонки подвала зашиты в `_src/app.jsx`.
После правки пересоберите: `npx babel --presets @babel/preset-react _src/app.jsx -o js/app.js`
(и перенесите блок `__DEFAULT_CONTENT` из старого `js/app.js`, либо просто удалите его).
