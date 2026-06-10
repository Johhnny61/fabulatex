# Fabula Tex — B2B Landing

Премиальный лендинг и оптовый каталог фабрики одежды Fabula Tex (React + TypeScript + Tailwind CSS).

## Запуск локально

```bash
npm install
npm run dev        # фронт + API (для теста Telegram локально)
npm run dev:client # только фронт (Telegram не работает)
```

> Отдельный сервер **не нужен на продакшене** — только для локальной разработки.

## Переменные окружения

Скопируйте `.env.example` в `.env`:

| Переменная | Описание |
|---|---|
| `VITE_WHATSAPP_NUMBER` | Номер WhatsApp |
| `VITE_TELEGRAM_USERNAME` | Username Telegram |
| `VITE_PHONE` | Телефон для звонков |
| `VITE_ADDRESS` | Адрес фабрики |
| `VITE_CITY` | Город |
| `VITE_COUNTRY` | Страна |
| `VITE_COMPANY_NAME` | Название компании |
| `TELEGRAM_BOT_TOKEN` | Токен бота (только сервер) |
| `TELEGRAM_CHAT_ID` | ID группы |
| `TELEGRAM_TOPIC_ID` | ID ветки (топика) в группе |

> `TELEGRAM_*` переменные не попадают во фронтенд — используются только API.

### Telegram-бот

1. Добавьте бота в группу как администратора
2. Убедитесь, что у бота есть право отправлять сообщения
3. Для форум-групп укажите `TELEGRAM_TOPIC_ID` нужной ветки

## Деплой на Vercel (без отдельного сервера)

Форма уже шлёт `fetch('/api/send-order')`. На Vercel файл `api/send-order.ts` автоматически становится **serverless-функцией** — она запускается только в момент отправки заявки.

1. Импортируйте репозиторий в [vercel.com](https://vercel.com)
2. **Settings → Environment Variables** — добавьте все переменные из `.env` (и `VITE_*`, и `TELEGRAM_*`)
3. Deploy — готово. Никаких скриптов, VPS или cron не нужно.

> Деплоить нужно **весь проект** (корень репозитория), а не только папку `dist`.

### Почему нельзя чисто с фронта?

Токен бота нельзя вшивать в React-код — его увидит любой в DevTools. Поэтому запрос идёт на `/api/send-order`, а токен живёт только в env на сервере Vercel.

## Сборка

```bash
npm run build
```
