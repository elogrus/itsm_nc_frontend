import type { NotificationDto, NotificationModel } from '@/api/types'
import { asBoolean, asId, asString } from './utils'

export const mapNotification = (dto: NotificationDto): NotificationModel => ({
  id: asId(dto.id),
  title: asString(dto.title),
  description: asString(dto.body),
  read: asBoolean(dto.read),
  createdAt: new Date(dto.createdAt),
})

export const mapNotifications = (dto: NotificationDto[]): NotificationModel[] =>
  Array.isArray(dto) ? dto.map(mapNotification) : []
