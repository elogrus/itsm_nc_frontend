import { http } from './client'
import { mapNotification } from './mappers'
import { asArray } from './mappers/utils'
import type { NotificationDto, NotificationModel } from './types'

export const getNotifications = async (): Promise<NotificationModel[]> => {
  const dto = await http.get<NotificationDto[]>('/notifications')
  return asArray<NotificationDto>(dto).map(mapNotification)
}

export const markNotificationAsRead = async (id: string): Promise<NotificationModel> => {
  const dto = await http.patch<NotificationDto>(
    `/notifications/${encodeURIComponent(id)}/read`,
    { read: true },
  )

  return mapNotification(dto)
}

export const markAllNotificationsAsRead = async (): Promise<void> => {
  await http.patch<void>('/notifications/read-all', { read: true })
}
