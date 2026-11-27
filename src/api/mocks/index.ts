import { mapAsset, mapComments, mapNotification, mapPage, mapRequest } from '@/api/mappers'
import type {
  AssetDto,
  AssetPage,
  CommentDto,
  CommentModel,
  GetAssetsParams,
  GetNotificationsParams,
  GetRequestsParams,
  NotificationDto,
  NotificationPage,
  Page,
  RequestDto,
  RequestModel,
  RequestStats,
} from '@/api/types'

/** Искусственная задержка, чтобы моковые запросы вели себя как реальные. */
const MOCK_DELAY_MS = 300
const delay = (): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, MOCK_DELAY_MS)
  })

/** Бекенд сейчас не запущен, поэтому источник данных для query — эти моковые DTO. */
const requestDtos: RequestDto[] = [
  {
    issueId: '102',
    issueKey: 'А-102',
    summary: 'Не работает VPN',
    requestType: { id: 'access', name: 'Доступ к ресурсам' },
    status: 'В работе',
    assignee: { name: 'Петров А.А.' },
    createdDate: '2026-10-10T18:26:00',
    updatedDate: '2026-10-11T09:10:00',
    requestFieldValues: {
      priority: 'Высокая',
      description: 'Прошу установить новый VPN на рабочий компьютер',
      resolution: 'Установлен VPN. Проверьте, пожалуйста, корректность работы',
      sla: '13.12.2026, 22:00',
    },
  },
  {
    issueId: '123',
    issueKey: 'А-123',
    summary: 'Не работает принтер',
    requestType: { id: 'incident', name: 'Инцидент' },
    status: 'В работе',
    createdDate: '2026-01-01T09:00:00',
    requestFieldValues: { priority: 'Высокая', sla: '02:15:40' },
  },
  {
    issueId: '124',
    issueKey: 'А-124',
    summary: 'Доступ к VPN',
    requestType: { id: 'request', name: 'Запрос' },
    status: 'На проверке',
    createdDate: '2026-01-02T11:30:00',
    requestFieldValues: { priority: 'Средняя', sla: '05:40:12' },
  },
  {
    issueId: '125',
    issueKey: 'А-125',
    summary: 'Замена монитора',
    requestType: { id: 'request', name: 'Запрос' },
    status: 'Закрыта',
    createdDate: '2026-01-03T14:10:00',
    requestFieldValues: { priority: 'Низкая', sla: '01:00:00' },
  },
  {
    issueId: '126',
    issueKey: 'А-126',
    summary: 'Доступ к 1С',
    requestType: { id: 'request', name: 'Запрос' },
    status: 'На проверке',
    createdDate: '2026-01-04T10:05:00',
    requestFieldValues: { priority: 'Средняя', sla: '03:20:00' },
  },
  {
    issueId: '127',
    issueKey: 'А-127',
    summary: 'Сбой подключения к 1С',
    requestType: { id: 'incident', name: 'Инцидент' },
    status: 'Закрыта',
    createdDate: '2026-01-05T16:45:00',
    requestFieldValues: { priority: 'Высокая', sla: '00:45:00' },
  },
  {
    issueId: '128',
    issueKey: 'А-128',
    summary: 'Истекает срок SLA',
    requestType: { id: 'incident', name: 'Инцидент' },
    status: 'В работе',
    createdDate: '2026-01-10T08:20:00',
    requestFieldValues: { priority: 'Критическая', sla: '00:10:00' },
  },
  {
    issueId: '129',
    issueKey: 'А-129',
    summary: 'Настройка почты',
    requestType: { id: 'request', name: 'Запрос' },
    status: 'Новая',
    createdDate: '2026-01-12T13:15:00',
    requestFieldValues: { priority: 'Средняя', sla: '04:00:00' },
  },
  {
    issueId: '130',
    issueKey: 'А-130',
    summary: 'Установка ПО',
    requestType: { id: 'request', name: 'Запрос' },
    status: 'Закрыта',
    createdDate: '2026-01-13T17:40:00',
    requestFieldValues: { priority: 'Низкая', sla: '06:00:00' },
  },
  {
    issueId: '131',
    issueKey: 'А-131',
    summary: 'Медленная работа сети',
    requestType: { id: 'incident', name: 'Инцидент' },
    status: 'Новая',
    createdDate: '2026-01-15T12:00:00',
    requestFieldValues: { priority: 'Критическая', sla: '00:30:00' },
  },
]

const commentsByRequest: Record<string, CommentDto[]> = {
  'А-102': [
    {
      id: 'c-1',
      body: 'Спасибо работает',
      public: true,
      created: '2026-09-13T10:12:00',
      author: { name: 'Иван Иванов' },
    },
    {
      id: 'c-2',
      body: 'VPN успешно установлен',
      public: true,
      created: '2026-09-13T08:46:00',
      author: { name: 'Петров А.А. (Исполнитель)' },
    },
  ],
}

const notificationDtos: NotificationDto[] = [
  {
    id: 1,
    title: 'Новая заявка А-132',
    body: 'Создана заявка на доступ к ресурсам',
    read: false,
    createdAt: '2026-11-27T09:15:00',
  },
  {
    id: 2,
    title: 'Заявка А-131 взята в работу',
    body: 'Исполнитель Петров А.А. начал работу',
    read: false,
    createdAt: '2026-11-27T08:42:00',
  },
  {
    id: 3,
    title: 'Истекает срок SLA',
    body: 'По заявке А-128 срок SLA истекает через час',
    read: false,
    createdAt: '2026-11-26T17:30:00',
  },
  {
    id: 4,
    title: 'Добавлен комментарий',
    body: 'Иван Иванов оставил комментарий к заявке А-102',
    read: false,
    createdAt: '2026-11-26T15:12:00',
  },
  {
    id: 5,
    title: 'Заявка А-127 закрыта',
    body: 'Сбой подключения к 1С устранён',
    read: true,
    createdAt: '2026-11-25T14:05:00',
  },
  {
    id: 6,
    title: 'Заявка А-126 на проверке',
    body: 'Замена монитора ожидает подтверждения',
    read: true,
    createdAt: '2026-11-25T11:20:00',
  },
  {
    id: 7,
    title: 'Новое уведомление',
    body: 'Обновлены настройки Service Desk',
    read: true,
    createdAt: '2026-11-24T18:00:00',
  },
  {
    id: 8,
    title: 'Заявка А-124 решена',
    body: 'Доступ к VPN предоставлен',
    read: true,
    createdAt: '2026-11-24T12:35:00',
  },
  {
    id: 9,
    title: 'Заявка А-123 в работе',
    body: 'Проблема с принтером передана исполнителю',
    read: true,
    createdAt: '2026-11-23T16:48:00',
  },
  {
    id: 10,
    title: 'Профиль обновлён',
    body: 'Изменены данные отдела',
    read: true,
    createdAt: '2026-11-22T10:10:00',
  },
  {
    id: 11,
    title: 'Системное сообщение',
    body: 'Плановые работы завершены',
    read: true,
    createdAt: '2026-11-21T09:00:00',
  },
]

const assetDtos: AssetDto[] = [
  {
    id: 'AST-1001',
    name: 'Ноутбук Lenovo ThinkPad T14',
    category: 'equipment',
    status: 'В работе',
    issuedAt: '2026-03-12T10:00:00',
  },
  {
    id: 'AST-1002',
    name: 'Монитор Dell UltraSharp',
    category: 'equipment',
    status: 'На проверке',
    issuedAt: '2026-05-20T10:00:00',
  },
  {
    id: 'AST-1003',
    name: 'Системный блок HP',
    category: 'equipment',
    status: 'В работе',
    issuedAt: '2026-01-15T10:00:00',
  },
  {
    id: 'AST-1004',
    name: 'Принтер HP LaserJet',
    category: 'equipment',
    status: 'Закрыта',
    issuedAt: '2025-11-02T10:00:00',
  },
  {
    id: 'AST-2001',
    name: 'Лицензия Microsoft Office',
    category: 'software',
    status: 'В работе',
    issuedAt: '2026-02-01T10:00:00',
  },
  {
    id: 'AST-2002',
    name: '1С:Предприятие 8',
    category: 'software',
    status: 'На проверке',
    issuedAt: '2026-04-18T10:00:00',
  },
  {
    id: 'AST-2003',
    name: 'AutoCAD',
    category: 'software',
    status: 'В работе',
    issuedAt: '2026-06-10T10:00:00',
  },
  {
    id: 'AST-2004',
    name: 'Антивирус Kaspersky',
    category: 'software',
    status: 'Закрыта',
    issuedAt: '2025-12-05T10:00:00',
  },
  {
    id: 'AST-3001',
    name: 'SIM-карта МТС',
    category: 'other',
    status: 'В работе',
    issuedAt: '2026-07-01T10:00:00',
  },
  {
    id: 'AST-3002',
    name: 'Ключ доступа',
    category: 'other',
    status: 'На проверке',
    issuedAt: '2026-07-14T10:00:00',
  },
  {
    id: 'AST-3003',
    name: 'Комплект кабелей',
    category: 'other',
    status: 'Закрыта',
    issuedAt: '2026-08-02T10:00:00',
  },
  {
    id: 'AST-3004',
    name: 'Настольная лампа',
    category: 'other',
    status: 'В работе',
    issuedAt: '2026-09-09T10:00:00',
  },
]

const pageMeta = { size: requestDtos.length, start: 0, limit: 25, isLastPage: true }

export const getMockRequests = async (
  params: GetRequestsParams = {},
): Promise<Page<RequestModel>> => {
  await delay()

  const { start = 0, limit = 10, search } = params
  const query = search?.trim().toLocaleLowerCase('ru-RU')
  const filtered = query
    ? requestDtos.filter(
        (dto) =>
          dto.issueKey.toLocaleLowerCase('ru-RU').includes(query) ||
          dto.summary.toLocaleLowerCase('ru-RU').includes(query),
      )
    : requestDtos

  return mapPage(
    {
      ...pageMeta,
      values: filtered.slice(start, start + limit),
      size: filtered.length,
      start,
      limit,
      isLastPage: start + limit >= filtered.length,
    },
    mapRequest,
  )
}

export const getMockRequestStats = async (): Promise<RequestStats> => {
  await delay()
  return {
    total: requestDtos.length,
    inProgress: requestDtos.filter((dto) => dto.status === 'В работе').length,
    review: requestDtos.filter((dto) => dto.status === 'На проверке').length,
    closed: requestDtos.filter((dto) => dto.status === 'Закрыта').length,
  }
}

export const getMockRequest = async (key: string): Promise<RequestModel> => {
  await delay()
  const dto = requestDtos.find((item) => item.issueKey === key)
  if (!dto) throw new Error(`Заявка ${key} не найдена`)
  return mapRequest(dto)
}

export const getMockComments = async (key: string): Promise<Page<CommentModel>> => {
  await delay()
  const values = commentsByRequest[key] ?? []
  return mapComments({
    values,
    size: values.length,
    start: 0,
    limit: 25,
    isLastPage: true,
  })
}

export const getMockNotifications = async (
  params: GetNotificationsParams = {},
): Promise<NotificationPage> => {
  await delay()

  const { filter = 'all', start = 0, limit = 10 } = params
  const filtered =
    filter === 'unread'
      ? notificationDtos.filter((dto) => !dto.read)
      : notificationDtos

  return {
    items: filtered.slice(start, start + limit).map(mapNotification),
    filteredTotal: filtered.length,
    total: notificationDtos.length,
    unreadCount: notificationDtos.filter((dto) => !dto.read).length,
  }
}

export const getMockAssets = async (params: GetAssetsParams = {}): Promise<AssetPage> => {
  await delay()

  const { category = 'all', start = 0, limit = 10 } = params
  const filtered =
    category === 'all'
      ? assetDtos
      : assetDtos.filter((asset) => asset.category === category)

  return {
    items: filtered.slice(start, start + limit).map(mapAsset),
    filteredTotal: filtered.length,
    total: assetDtos.length,
    counts: {
      equipment: assetDtos.filter((asset) => asset.category === 'equipment').length,
      software: assetDtos.filter((asset) => asset.category === 'software').length,
      other: assetDtos.filter((asset) => asset.category === 'other').length,
    },
  }
}
