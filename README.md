# DeRibas Group - Vercel Deployment Guide

## Переход на Vercel ✅

Ваш сайт успешно подготовлен для развертывания на Vercel!

### Что было сделано:

1. ✅ Создан `package.json` с необходимыми скриптами
2. ✅ Настроена конфигурация Vite (`vite.config.js`)
3. ✅ Создана папка `public/` со всеми статическими файлами
4. ✅ Добавлена конфигурация Vercel (`vercel.json`)
5. ✅ Все файлы проекта организованы для сборки

### Как развернуть на Vercel:

#### Вариант 1: Через Vercel CLI (рекомендуется)

```bash
# Установить Vercel CLI (если еще не установлен)
npm install -g vercel

# Развернуть проект
vercel

# Для production:
vercel --prod
```

#### Вариант 2: Через GitHub (если у вас есть GitHub репозиторий)

1. Закоммитьте код в GitHub:
```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

2. Откройте https://vercel.com/import
3. Выберите ваш репозиторий
4. Vercel автоматически обнаружит Vite и развернет ваш сайт

#### Вариант 3: Вручную через панель Vercel

1. Перейдите на https://vercel.com
2. Нажмите "New Project"
3. Загрузьте папку проекта
4. Используйте эти настройки:
   - **Framework**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### Для локального тестирования:

```bash
# Разработка
npm run dev
# Откроется http://localhost:5173

# Тестирование production сборки
npm run build
npm run preview
```

### Что изменилось в структуре:

```
www/
├── public/              (исходные файлы)
│   ├── index.html
│   ├── assets/
│   ├── favicon.*
│   └── ...
├── dist/                (скомпилированный вывод для Vercel)
├── package.json         (зависимости и скрипты)
├── vite.config.js       (конфигурация сборки)
├── vercel.json          (конфигурация Vercel)
└── .gitignore
```

### Важно:

- ✅ Дизайн и информация сайта **не изменилась**
- ✅ Все ассеты (CSS, JS, изображения) работают корректно
- ✅ SEO файлы сохранены (robots.txt, sitemap.xml)
- ✅ Привязки доменов можно настроить в Vercel

### Поддомены и домены:

После развертывания вы можете:
1. Подключить ваш домен deribasgrp.com
2. Настроить SSL сертификат (автоматическое)
3. Добавить редиректы в `vercel.json`

### Возникли вопросы?

Обратитесь в [Vercel документацию](https://vercel.com/docs)
