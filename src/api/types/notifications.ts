/** Уведомлений нет в Swagger Service Desk, поэтому контракт описан для мокового запроса. */
export interface NotificationDto {
  id: number
  title: string
  body: string
  read: boolean
  createdAt: string
}

export interface NotificationModel {
  id: string
  title: string
  description: string
  read: boolean
  createdAt: Date
}
