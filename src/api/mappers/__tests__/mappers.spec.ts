import type { NotificationDto, QueueItemDto, RequestDto } from '@/api/types'
import { describe, expect, it } from 'vitest'
import { mapNotification } from '../notifications'
import { mapQueueItem, mapRequest } from '../requests'

const requestDto: RequestDto = {
  id: 42,
  title: 'Не работает принтер',
  description: null,
  status: 'IN_PROGRESS',
  priority: 'HIGH',
  author_id: 7,
  assignee_id: null,
  created_at: '2026-01-01T10:00:00.000Z',
  updated_at: '2026-01-02T11:30:00.000Z',
}

describe('api mappers', () => {
  it('преобразует DTO заявки в доменную модель', () => {
    expect(mapRequest(requestDto)).toEqual({
      id: '42',
      title: 'Не работает принтер',
      description: '',
      status: 'inProgress',
      priority: 'high',
      authorId: '7',
      assigneeId: null,
      createdAt: new Date('2026-01-01T10:00:00.000Z'),
      updatedAt: new Date('2026-01-02T11:30:00.000Z'),
    })
  })

  it('подставляет дефолты для неизвестных значений', () => {
    const broken = { ...requestDto, status: 'UNKNOWN', priority: null, created_at: 'not-a-date' }

    expect(mapRequest(broken as unknown as RequestDto)).toMatchObject({
      status: 'new',
      priority: 'medium',
    })
    expect(mapRequest(broken as unknown as RequestDto).createdAt).toEqual(new Date(0))
  })

  it('маппит дополнительные поля очереди', () => {
    const queueDto: QueueItemDto = {
      ...requestDto,
      queue_position: 3,
      sla_due_at: '2026-01-03T10:00:00.000Z',
    }

    expect(mapQueueItem(queueDto)).toMatchObject({
      id: '42',
      position: 3,
      slaDeadline: new Date('2026-01-03T10:00:00.000Z'),
    })
  })

  it('маппит уведомление', () => {
    const notificationDto: NotificationDto = {
      id: 9,
      type: 'WARNING',
      title: 'Скоро дедлайн',
      body: 'Заявка ждёт ответа',
      read: false,
      request_id: 42,
      created_at: '2026-01-01T10:00:00.000Z',
    }

    expect(mapNotification(notificationDto)).toEqual({
      id: '9',
      type: 'warning',
      title: 'Скоро дедлайн',
      message: 'Заявка ждёт ответа',
      isRead: false,
      requestId: '42',
      createdAt: new Date('2026-01-01T10:00:00.000Z'),
    })
  })
})
