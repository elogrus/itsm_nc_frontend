type QueryValue = string | number | boolean | null | undefined

export interface RequestOptions extends Omit<RequestInit, 'body' | 'method'> {
  /** Query-параметры: undefined/null/пустая строка не попадают в URL. */
  query?: Record<string, QueryValue>
  /** Любой JSON-объект или массив — сериализуется автоматически. */
  body?: unknown
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
type TokenProvider = () => string | undefined | Promise<string | undefined>

let storedAccessToken: string | undefined
let tokenProvider: TokenProvider | undefined

/** Простой способ передать токен, пока не подключён Keycloak. */
export const setAccessToken = (token?: string): void => {
  storedAccessToken = token
}

/** Например, () => keycloak.token после keycloak.updateToken(30). */
export const setAccessTokenProvider = (provider?: TokenProvider): void => {
  tokenProvider = provider
}

const resolveAccessToken = async (): Promise<string | undefined> =>
  (await tokenProvider?.()) ?? storedAccessToken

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

const getErrorMessage = (details: unknown): string | undefined => {
  if (typeof details === 'string' && details) return details

  if (details && typeof details === 'object') {
    const record = details as Record<string, unknown>
    for (const key of ['message', 'error', 'detail', 'error_description'] as const) {
      const value = record[key]
      if (typeof value === 'string' && value) return value
    }
  }

  return undefined
}

export interface ApiClientConfig {
  baseUrl: string
  /** Добавлять Authorization: Bearer, если токен доступен. */
  authorize?: boolean
}

export interface ApiClient {
  get<T>(path: string, options?: RequestOptions): Promise<T>
  post<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T>
  put<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T>
  patch<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T>
  delete<T>(path: string, options?: RequestOptions): Promise<T>
}

export const createApiClient = ({ baseUrl, authorize = true }: ApiClientConfig): ApiClient => {
  const root = baseUrl.replace(/\/$/, '')

  const buildUrl = (path: string, query?: RequestOptions['query']): string => {
    const url = `${root}${path.startsWith('/') ? path : `/${path}`}`

    if (!query) return url

    const search = new URLSearchParams()
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null || value === '') continue
      search.set(key, String(value))
    }

    const queryString = search.toString()
    return queryString ? `${url}?${queryString}` : url
  }

  const request = async <T>(
    method: HttpMethod,
    path: string,
    options: RequestOptions = {},
  ): Promise<T> => {
    const { query, body, headers, ...rest } = options
    const finalHeaders = new Headers(headers)

    if (authorize) {
      const token = await resolveAccessToken()
      if (token) finalHeaders.set('Authorization', `Bearer ${token}`)
    }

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

  const withBody = (method: HttpMethod) =>
    <T>(path: string, body?: unknown, options?: RequestOptions) =>
      request<T>(method, path, { ...options, body })

  return {
    get: <T>(path: string, options?: RequestOptions) => request<T>('GET', path, options),
    post: withBody('POST'),
    put: withBody('PUT'),
    patch: withBody('PATCH'),
    delete: <T>(path: string, options?: RequestOptions) => request<T>('DELETE', path, options),
  }
}

/** Собственный backend команды: /api/auth/me и т.п. */
export const http = createApiClient({ baseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api' })

/** Внешний Service Desk через dev-proxy /desk-api. */
export const deskHttp = createApiClient({
  baseUrl: import.meta.env.VITE_DESK_API_BASE_URL ?? '/desk-api',
})
