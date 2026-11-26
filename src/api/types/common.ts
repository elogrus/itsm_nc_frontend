/** Требуется только для типизации. Полезно, если бекенд отдаёт массив вместо объекта. */
export interface PaginationDto<T> {
  items: T[]
  total: number
  page: number
  per_page: number
}

/** Уже в доменном виде — то, что получают компоненты. */
export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  perPage: number
}
