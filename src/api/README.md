# API-слой

- `types/` — DTO (поля как от бекенда, `snake_case`) и доменные модели (`camelCase`, `Date`, union-типы).
- `mappers/` — преобразование `DTO → модель`, а также `модель → DTO` для исходящих payload.
- `client.ts` — тонкая обёртка над `fetch`: base URL, query-параметры, JSON body, `ApiError`.
- `*.ts` — функции-запросы по доменам. Каждая функция типизирована DTO на входе и возвращает уже замапленную модель.

Базовый URL берётся из `VITE_API_BASE_URL`, по умолчанию `/api`.

## Пример использования

```ts
import { getRequestById } from '@/api'

const request = await getRequestById('42')
// request: RequestModel — id: string, createdAt: Date, status: 'new' | ...
```

## Как добавить новый запрос

1. Описать `XxxDto` и `XxxModel` в `types/`.
2. Написать `mapXxx(dto: XxxDto): XxxModel` в `mappers/`.
3. В модуле домена вызвать `http.get<XxxDto>(...)` (или `post`/`patch`) и прогнать результат через `mapXxx`.
4. Экспортировать функцию из `index.ts`.

Мапперы устойчивы к некорректным значениям: неизвестный enum падает на дефолт, невалидная дата — на `new Date(0)` (или `null` для необязательных полей), `null` в строковых полях заменяется на `''`.
