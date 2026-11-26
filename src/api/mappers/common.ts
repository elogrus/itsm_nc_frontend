import type { Page, PageDto } from '@/api/types'
import { asArray, asBoolean, asNumber, asString } from './utils'

export const mapPage = <TDto, TModel>(
  dto: PageDto<TDto>,
  mapItem: (item: TDto) => TModel,
): Page<TModel> => ({
  items: asArray<TDto>(dto.values).map(mapItem),
  size: asNumber(dto.size),
  start: asNumber(dto.start),
  limit: asNumber(dto.limit, 25),
  isLastPage: asBoolean(dto.isLastPage),
  nextLink: asString(dto._links?.next) || undefined,
})
