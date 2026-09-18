## User Dashboard

Next.js 15 dashboard for browsing and searching users from [DummyJSON API](https://dummyjson.com).

## Об архитектуре

### 1. Next.js 15 App Router + Server Components

- Маршрутизация через App Router с локалями (`/en/users`, `/ru/users`)
- **Server Component** `UsersContent` загружает данные на сервере (SEO, быстрый first paint)
- **Client Component** `UsersDashboardShell` — интерактивность (поиск, модалка, тема, язык)
- `Suspense` + skeleton при смене `?q` / `?skip` — header остаётся на месте
- Смена локали не показывает route-level loading: текущий экран остаётся до готовности новой страницы
- ISR: `revalidate: 60` для API-запросов

### 2. TypeScript

- Полная типизация пропсов, API-ответов и пользовательских данных
- Strict mode включён

### 3. SCSS Modules

- Изолированные стили компонентов
- Общие `_variables.scss` и `_mixins.scss` для breakpoints и spacing

### 4. Тема через `data-theme`

- Переключение light/dark через React Context
- Сохранение выбора в `localStorage`
- Inline-скрипт в `<head>` предотвращает мигание темы при загрузке

### 5. Интернационализация (next-intl)

- Локали: `en`, `ru`
- Переводы в `messages/`
- Переключатель языка без полной перезагрузки страницы, с сохранением `?q` / `?skip`

### 6. SRP (Single Responsibility Principle)

- Компоненты: `UserTableHeader`, `UserTableRow`, `Pagination`, `SearchFilter` и др.
- Утилиты: `userMetrics`, `searchParams`
- Хуки: `useDebounce`, `useTransitionSearchParams`

### 7. Состояние в URL

- `skip` — смещение пагинации (выравнивается по размеру страницы, не уходит за `total`)
- `q` — поисковый запрос (можно делиться ссылками)

### 8. Тестирование и CI

- Unit-тесты на **Vitest** + Testing Library (utils, API, компоненты)
- `npm run test:coverage` — порог покрытия 90% для core-модулей
- GitHub Actions: lint → typecheck → test:coverage → build

### 9. Безопасность данных

- Тип `UserListItem` — только поля для UI (без password, SSN, bank)
- Санитизация на сервере через `toUserListItem()` перед передачей клиенту
- `API_BASE_URL` настраивается через `.env` (см. `.env.example`)

---

**Запуск проекта**

```bash
npm install
npm run dev
```

http://localhost:3000

**Скрипты**

| Команда | Описание |
|---------|----------|
| `npm run dev` | Dev-сервер |
| `npm run build` | Production-сборка |
| `npm run start` | Запуск production |
| `npm run lint` | ESLint |
| `npm run typecheck` | Проверка типов |
| `npm run test` | Unit-тесты (Vitest) |
| `npm run test:watch` | Тесты в watch-режиме |
| `npm run test:coverage` | Тесты + coverage report |

> P.S.: Доступ к API может требовать VPN
