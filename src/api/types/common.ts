/** Схемы ответов в Swagger Service Desk пустые, поэтому типы ниже сверены с документацией стенда. */
export interface PageDto<T> {
  values: T[]
  size: number
  start: number
  limit: number
  isLastPage: boolean
  _links?: { next?: string }
}

export interface Page<T> {
  items: T[]
  size: number
  start: number
  limit: number
  isLastPage: boolean
  nextLink?: string
}

export type JsonObject = Record<string, unknown>
