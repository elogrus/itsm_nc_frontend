type QueryValue = string | number | boolean | null | undefined

export interface RequestOptions extends Omit<RequestInit, 'body' | 'method'> {
  /** Query-параметры: undefined/null/пустая строка не попадут в URL. */
  query?: Record<string, QueryValue>
  /** Любой JSON-объект или массив — сериализуется автоматически. */
  body?: unknown
}

type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE'

const baseUrl = (import.meta.env.VITE_API_BASE_URL ?? '/api').replace(/\/$/, '')

const buildUrl = (path: string, query?: RequestOptions['query']): string => {
  const url = `${baseUrl}${path.startsWith('/') ? path : `/${path}`}`

  if (!query) return url

  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null || value === '') continue
    search.set(key, String(value))
  }

  const queryString = search.toString()
  return queryString ? `${url}?${queryString}` : url
}

const getErrorMessage = (details: unknown): string | undefined => {
  if (typeof details === 'string' && details) return details

  if (details && typeof details === 'object') {
    const record = details as Record<string, unknown>
    for (const key of ['message', 'error', 'detail'] as const) {
      const value = record[key]
      if (typeof value === 'string' && value) return value
    }
  }

  return undefined
}

export class ApiError extends Error {
  readonly status: number
  readonly details: unknown

  constructor(status: number, details: unknown) {
    super(getErrorMessage(details) ?? `Ошибка API: HTTP ${status}`)
    this.name = 'ApiError'
    this.status = status
    this.details = details
  }
}

const request = async <T>(
  method: HttpMethod,
  path: string,
  options: RequestOptions = {},
): Promise<T> => {
  const { query, body, headers, ...rest } = options
  const finalHeaders = new Headers(headers)

  if (body !== undefined) finalHeaders.set('Content-Type', 'application/json')

  const response = await fetch(buildUrl(path, query), {
    ...rest,
    method,
    headers: finalHeaders,
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  if (!response.ok) {
    const details: unknown = await response.json().catch(() => null)
    throw new ApiError(response.status, details)
  }

  if (response.status === 204) return undefined as T

  return (await response.json()) as T
}

type BodyOptions = Omit<RequestOptions, 'body'>

export const http = {
  get: <T>(path: string, options?: RequestOptions) => request<T>('GET', path, options),
  post: <T>(path: string, body?: unknown, options?: BodyOptions) =>
    request<T>('POST', path, { ...options, body }),
  patch: <T>(path: string, body?: unknown, options?: BodyOptions) =>
    request<T>('PATCH', path, { ...options, body }),
  delete: <T>(path: string, options?: RequestOptions) => request<T>('DELETE', path, options),
}
