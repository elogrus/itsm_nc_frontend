import { http } from './client'
import { mapQueueItem } from './mappers'
import { asArray } from './mappers/utils'
import type { QueueItemDto, QueueItemModel } from './types'

export const getRequestQueue = async (): Promise<QueueItemModel[]> => {
  const dto = await http.get<QueueItemDto[]>('/requests/queue')
  return asArray<QueueItemDto>(dto).map(mapQueueItem)
}
