export type NotificationTypeDto = 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR'
export type NotificationType = 'info' | 'success' | 'warning' | 'error'

export interface NotificationDto {
  id: number
  type: NotificationTypeDto
  title: string
  body: string
  read: boolean
  request_id: number | null
  created_at: string
}

export interface NotificationModel {
  id: string
  type: NotificationType
  title: string
  message: string
  isRead: boolean
  requestId: string | null
  createdAt: Date
}
