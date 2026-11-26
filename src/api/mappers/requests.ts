import type {
  QueueItemDto,
  QueueItemModel,
  RequestDto,
  RequestModel,
  RequestPriority,
  RequestPriorityDto,
  RequestStatus,
  RequestStatusDto,
} from '@/api/types'
import {
  asDate,
  asId,
  asNullableDate,
  asNullableId,
  asNullableString,
  asNumber,
  asString,
  mapEnum,
} from './utils'

const STATUS_MAP: Record<string, RequestStatus> = {
  NEW: 'new',
  IN_PROGRESS: 'inProgress',
  ON_HOLD: 'onHold',
  RESOLVED: 'resolved',
  CLOSED: 'closed',
}

const PRIORITY_MAP: Record<string, RequestPriority> = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical',
}

const STATUS_TO_DTO: Record<RequestStatus, RequestStatusDto> = {
  new: 'NEW',
  inProgress: 'IN_PROGRESS',
  onHold: 'ON_HOLD',
  resolved: 'RESOLVED',
  closed: 'CLOSED',
}

const PRIORITY_TO_DTO: Record<RequestPriority, RequestPriorityDto> = {
  low: 'LOW',
  medium: 'MEDIUM',
  high: 'HIGH',
  critical: 'CRITICAL',
}

export const toRequestStatusDto = (status: RequestStatus): RequestStatusDto => STATUS_TO_DTO[status]

export const toRequestPriorityDto = (priority: RequestPriority): RequestPriorityDto =>
  PRIORITY_TO_DTO[priority]

export const mapRequest = (dto: RequestDto): RequestModel => ({
  id: asId(dto.id),
  title: asString(dto.title),
  description: asNullableString(dto.description) ?? '',
  status: mapEnum(STATUS_MAP, dto.status, 'new'),
  priority: mapEnum(PRIORITY_MAP, dto.priority, 'medium'),
  authorId: asId(dto.author_id),
  assigneeId: asNullableId(dto.assignee_id),
  createdAt: asDate(dto.created_at),
  updatedAt: asDate(dto.updated_at),
})

export const mapQueueItem = (dto: QueueItemDto): QueueItemModel => ({
  ...mapRequest(dto),
  position: asNumber(dto.queue_position),
  slaDeadline: asNullableDate(dto.sla_due_at),
})
