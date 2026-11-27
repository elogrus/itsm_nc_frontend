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

export interface GetNotificationsParams {
  filter?: 'all' | 'unread'
  start?: number
  limit?: number
}

export interface NotificationPage {
  items: NotificationModel[]
  /** Количество после применения фильтра — используется для hasMore. */
  filteredTotal: number
  /** Количество всех уведомлений — используется в счётчике кнопки. */
  total: number
  unreadCount: number
}
