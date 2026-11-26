/** Формат полей, который приходит с бекенда. */
export type RequestStatusDto = 'NEW' | 'IN_PROGRESS' | 'ON_HOLD' | 'RESOLVED' | 'CLOSED'
export type RequestPriorityDto = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

/** Формат, с которым работает приложение. */
export type RequestStatus = 'new' | 'inProgress' | 'onHold' | 'resolved' | 'closed'
export type RequestPriority = 'low' | 'medium' | 'high' | 'critical'

export interface RequestDto {
  id: number
  title: string
  description: string | null
  status: RequestStatusDto
  priority: RequestPriorityDto
  author_id: number
  assignee_id: number | null
  created_at: string
  updated_at: string
}

export interface RequestModel {
  id: string
  title: string
  description: string
  status: RequestStatus
  priority: RequestPriority
  authorId: string
  assigneeId: string | null
  createdAt: Date
  updatedAt: Date
}

export interface QueueItemDto extends RequestDto {
  queue_position: number
  sla_due_at: string | null
}

export interface QueueItemModel extends RequestModel {
  position: number
  slaDeadline: Date | null
}

export interface GetRequestsParams {
  page?: number
  perPage?: number
  status?: RequestStatus
  search?: string
}

export interface CreateRequestPayload {
  title: string
  description?: string
  priority: RequestPriority
}
