# AIRFAN — Коммерческий интернет-магазин промышленной вентиляции + Admin CRM

Полноценная B2B/B2C платформа для продажи промышленного вентиляционного оборудования в Узбекистане (UZS, НДС 12%).

## Стек технологий

- **Frontend**: React 19, Vite 8, TypeScript 7, Tailwind CSS 3.4, shadcn/ui (Radix UI), Lucide React, React Router v7, Framer Motion, Recharts, React Hook Form + Zod, Sonner
- **Backend / DB / Auth**: Supabase (PostgreSQL + Row Level Security + Supabase Auth + Realtime + Edge Functions)
- **Уведомления**: Серверная интеграция Telegram Bot API через Supabase Edge Function (`supabase/functions/telegram-notify`)

## Быстрый старт (локальный режим)

```bash
npm install
npm run dev
```

Приложение откроется на `http://localhost:5173`.
- Публичный сайт: `/`
- Каталог: `/catalog`
- Админ-панель: `/admin` (в локальном демо-режиме без `.env`: **логин `admin` / пароль `0000`**)

## Переменные окружения (`.env`)

Скопируйте `.env.example` в `.env`:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY

VITE_APP_NAME=AIRFAN
VITE_SUPPORT_PHONE=+998 71 200 45 80
VITE_SUPPORT_EMAIL=sales@airfan.uz
```

> **Безопасность**: никогда не добавляйте `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` или `SUPABASE_SERVICE_ROLE_KEY` в `.env` с префиксом `VITE_`. Эти ключи хранятся **только на сервере**.

## Подключение Supabase

1. Создайте проект на [supabase.com](https://supabase.com).
2. Откройте **SQL Editor** и выполните полностью файл `supabase/schema.sql` (создаст 7 таблиц: `profiles`, `categories`, `products`, `orders`, `order_items`, `inquiries`, `settings`, индексы, триггеры, RLS-политики, RPC `get_order_by_number` и включит Realtime).
3. Выполните `supabase/seed.sql` (добавит 6 категорий, 12 товаров и настройки витрины по умолчанию).
4. Создайте администратора в **Authentication → Users** (например, `admin@airfan.uz`), затем назначьте роль `admin` через SQL Editor:
   ```sql
   update public.profiles
   set role = 'admin'
   where email = 'admin@airfan.uz';
   ```
5. Вставьте `VITE_SUPABASE_URL` и `VITE_SUPABASE_ANON_KEY` в `.env` и перезапустите `npm run dev`.

После подключения `.env`:
- локальный вход `admin / 0000` автоматически отключается — работает только **Supabase Auth** с проверкой `profiles.role = 'admin'`;
- товары, заказы, заявки и настройки синхронизируются с PostgreSQL и Supabase Realtime.

## Настройка серверной интеграции Telegram

1. Создайте бота через `@BotFather` и получите `TELEGRAM_BOT_TOKEN`.
2. Узнайте `TELEGRAM_CHAT_ID` (ваш ID или ID группы менеджеров, например через `@userinfobot` или `getUpdates`).
3. Установите Supabase CLI, авторизуйтесь и задеплойте Edge Function:
   ```bash
   supabase login
   supabase link --project-ref YOUR_PROJECT_ID
   supabase secrets set TELEGRAM_BOT_TOKEN=YOUR_BOT_TOKEN TELEGRAM_CHAT_ID=YOUR_CHAT_ID
   supabase functions deploy telegram-notify
   ```
4. В админ-панели (`/admin/settings`) включите переключатель Telegram и нажмите **«Отправить тест в Telegram»**.

## Проверка и сборка Production

```bash
npm run typecheck
npm run build
npm run preview
```

## Деплой в интернет

### Вариант 1 — Netlify
В корне уже настроен `netlify.toml` (сборка `npm run build`, папка `dist`, SPA-редирект `/* -> /index.html` и security headers).
1. Подключите репозиторий на Netlify.
2. Добавьте `VITE_SUPABASE_URL` и `VITE_SUPABASE_ANON_KEY` в **Site configuration → Environment variables**.
3. Нажмите **Deploy**.

### Вариант 2 — Vercel
1. Импортируйте репозиторий в Vercel (Framework Preset: **Vite**).
2. Добавьте переменные окружения `VITE_SUPABASE_URL` и `VITE_SUPABASE_ANON_KEY`.
3. Добавьте `vercel.json` с rewrite `/(.*) -> /index.html` при необходимости и нажмите **Deploy**.

