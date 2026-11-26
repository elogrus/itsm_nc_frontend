import type { Paginated, PaginationDto } from '@/api/types'
import { asArray, asNumber } from './utils'

export const mapPaginated = <TDto, TModel>(
  dto: PaginationDto<TDto>,
  mapItem: (item: TDto) => TModel,
): Paginated<TModel> => ({
  items: asArray<TDto>(dto.items).map(mapItem),
  total: asNumber(dto.total),
  page: asNumber(dto.page, 1),
  perPage: asNumber(dto.per_page, 20),
})
