# API-слой

Слои:

- `types/` — DTO (поля как в ответе сервера) и доменные модели (`camelCase`, `Date`, union-типы).
- `mappers/` — преобразование `DTO → модель`. Устойчивы к некорректным данным: неизвестная роль падает на дефолт, невалидная дата — на `null` (обязательная дата — на `new Date(0)`), `null` в строковых полях — на `''`.
- `client.ts` — тонкая обёртка над `fetch`: query-параметры, JSON body, `Authorization: Bearer`, `ApiError`.
- `auth.ts` — `GET /api/auth/me` собственного backend команды.
- `serviceDesk.ts` — заявки, комментарии, переходы, пользователи Service Desk.
- `settings.ts` — `GET/PUT/PATCH /api/settings` с поддержкой заголовка `if-match`.

## Источники контракта

- Собственный backend: `https://github.com/Alomas228/ITSM_NC_backend` — `GET /api/auth/me` (`CurrentUserResponse`), Swagger генерируется в рантайме и доступен только в Development.
- Service Desk: публичный OpenAPI `https://desk.makar-star.space/docs/json` (3.0.3, 14 операций). У спецификации пустой `components.schemas` и нет схем у большинства ответов, поэтому состав полей для заявок, комментариев и переходов сверен с документацией стенда `docs/students/03-service-desk.md`.

## Базовые URL

| Клиент | Переменная | Значение по умолчанию |
| --- | --- | --- |
| Собственный backend (`http`) | `VITE_API_BASE_URL` | `/api` |
| Service Desk (`deskHttp`) | `VITE_DESK_API_BASE_URL` | `/desk-api` |

В dev-режиме `/desk-api` проксируется на `https://desk.makar-star.space` (префикс убирается). Для продакшена можно задать `VITE_DESK_API_BASE_URL=https://desk.makar-star.space` явно.

## Авторизация

Токен Keycloak пока не подключён. Передайте его вручную через `setAccessToken(token)` или задайте провайдер `setAccessTokenProvider(() => keycloak.token)`; обёртка сама добавит `Authorization: Bearer ...`.

## Пример использования

```ts
import { getRequest, setAccessToken } from '@/api'

setAccessToken('...')

const request = await getRequest('HELP-1')
// request: RequestModel — id: string, createdAt: Date | null, fields: JsonObject
```

## Как добавить новый запрос

1. Описать `XxxDto` и `XxxModel` в `types/`.
2. Написать `mapXxx(dto: XxxDto): XxxModel` в `mappers/`.
3. В модуле домена вызвать `http.get<XxxDto>(...)` / `deskHttp.get<XxxDto>(...)` и прогнать результат через `mapXxx`.
4. Экспортировать функцию из `index.ts`.
