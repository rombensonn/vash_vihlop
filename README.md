# Ваш Выхлоп — production-ready сайт автосервиса

React + TypeScript + Vite frontend и чистый PHP 8.2+ backend для заявок. Проект рассчитан на обычный хостинг: статическая сборка сайта лежит в публичной директории, а `/api/lead.php` обрабатывает формы.

## Установка и запуск frontend

```bash
npm install
npm run dev
```

Сборка:

```bash
npm run build
```

Проверка TypeScript:

```bash
npm run lint
```

## Деплой

1. Соберите frontend командой `npm run build`.
2. Содержимое `dist/` загрузите в публичную директорию сайта.
3. Папку `api/` загрузите рядом с frontend так, чтобы endpoint был доступен по `/api/lead.php`.
4. Убедитесь, что PHP версии 8.2 или новее.
5. Дайте PHP права на запись в `api/storage/`, чтобы заявки сохранялись в `api/storage/leads.csv`.

## Настройка backend

Скопируйте пример конфигурации:

```bash
cp api/config.example.php api/config.php
```

Заполните:

- `ADMIN_EMAIL` — email для заявок.
- `SITE_NAME` — название сайта.
- `ALLOWED_ORIGIN` — ваш реальный домен, например `https://example.ru`.
- `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` — опционально, если нужна отправка в Telegram.

Email отправляется через стандартную функцию PHP `mail()`. На хостинге должен быть настроен почтовый транспорт. Если письма не приходят, проверьте SPF/DKIM домена и настройки отправителя у хостинг-провайдера.

## Telegram

1. Создайте бота через BotFather.
2. Получите токен и вставьте в `TELEGRAM_BOT_TOKEN`.
3. Узнайте `chat_id` нужного чата или пользователя.
4. Вставьте значение в `TELEGRAM_CHAT_ID`.

Если оба значения пустые, сайт продолжит сохранять заявки в CSV и отправлять email.

## SEO и домен

Замените `https://vash-vyhlop.example` на реальный домен в файлах:

- `src/data/business.ts`
- `public/sitemap.xml`
- `public/robots.txt`

После замены домена пересоберите проект. Canonical, OpenGraph и JSON-LD берут базовый URL из `src/data/business.ts`.

## Фото и placeholders

Плейсхолдеры лежат в `public/images/`:

- `hero-exhaust-placeholder.svg`
- `repair-placeholder.svg`
- `welding-placeholder.svg`
- `exhaust-before-after-placeholder.svg`

Замените их на реальные фото сервиса и работ, сохранив имена файлов, или обновите пути в компонентах. Для фото работ лучше использовать WebP/AVIF, задавать понятный `alt` и не загружать тяжёлые изображения без сжатия.

## Яндекс.Метрика и Google Analytics

В `index.html` оставлены места для счетчиков. Подключайте скрипты с `async` или `defer`.

События уже отправляются в `dataLayer`, `gtag` и Яндекс.Метрику, если задан `VITE_YANDEX_METRIKA_ID`:

- `lead_submit`
- `phone_click`
- `whatsapp_click`
- `map_click`
- `price_click`
- `service_card_click`
- `quiz_start`
- `quiz_submit`

Для Яндекс.Метрики можно создать `.env`:

```bash
VITE_YANDEX_METRIKA_ID=12345678
```

## Страницы

- `/` — главный лендинг.
- `/services/remont-vyhlopnoy-sistemy`
- `/services/zamena-gofry-glushitelya`
- `/services/katalizator`
- `/services/glushitel-i-rezonator`
- `/services/argonnaya-svarka`
- `/services/chip-tyuning-euro-2`
- `/services/diagnostika-avto`
- `/services/zamena-masla-i-zhidkostey`
- `/services/zapravka-konditsionerov`
- `/services/shinomontazh`
- `/prices`
- `/works`
- `/reviews`
- `/contacts`
- `/privacy`
- `/thanks`

## Заявки

Все формы отправляются в `/api/lead.php`. Backend:

- принимает JSON и form-data;
- проверяет honeypot;
- ограничивает частоту заявок по IP;
- валидирует телефон;
- запрещает HTML в полях;
- сохраняет заявки в `api/storage/leads.csv`;
- отправляет email;
- опционально отправляет Telegram-сообщение.

Файл `api/.htaccess` и `api/storage/.htaccess` запрещают доступ к служебным файлам и хранилищу на Apache.
