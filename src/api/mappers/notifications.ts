import type { NotificationDto, NotificationModel, NotificationType } from '@/api/types'
import { asBoolean, asDate, asId, asNullableId, asString, mapEnum } from './utils'

const TYPE_MAP: Record<string, NotificationType> = {
  INFO: 'info',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
}

export const mapNotification = (dto: NotificationDto): NotificationModel => ({
  id: asId(dto.id),
  type: mapEnum(TYPE_MAP, dto.type, 'info'),
  title: asString(dto.title),
  message: asString(dto.body),
  isRead: asBoolean(dto.read),
  requestId: asNullableId(dto.request_id),
  createdAt: asDate(dto.created_at),
})
