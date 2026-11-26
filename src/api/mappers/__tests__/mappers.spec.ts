import type {
  BackendUserDto,
  CommentDto,
  CommentsDto,
  DeskSettingsDto,
  DeskUserDto,
  PageDto,
  RequestDto,
} from '@/api/types'
import { describe, expect, it } from 'vitest'
import { mapBackendUser, mapDeskUser } from '../auth'
import { mapPage } from '../common'
import { mapComment, mapComments, mapRequest, mapRequestForm } from '../requests'
import { mapSettings } from '../settings'

const requestDto: RequestDto = {
  issueId: '10001',
  issueKey: 'HELP-1',
  summary: 'Не работает принтер',
  requestType: { id: '10', name: 'Инцидент' },
  status: 'В работе',
  assignee: { name: 'support', displayName: 'Поддержка' },
  createdDate: '2026-01-01T10:00:00.000Z',
  updatedDate: '2026-01-02T11:30:00.000Z',
  requestFieldValues: { summary: 'Не работает принтер' },
}

describe('auth mappers', () => {
  it('маппит пользователя собственного backend', () => {
    const dto: BackendUserDto = {
      subject: 'sub-1',
      userName: 'desk-admin',
      roles: ['student-service:user'],
      teamSlug: 'team-1',
    }

    expect(mapBackendUser(dto)).toEqual(dto)
  })

  it('маппит роль Service Desk и подставляет дефолт для неизвестной', () => {
    const dto: DeskUserDto = {
      username: 'support',
      role: 'support-lead',
      roleName: 'Руководитель поддержки',
      teamId: 'team-uuid',
    }

    expect(mapDeskUser(dto)).toEqual(dto)
    expect(mapDeskUser({ ...dto, role: 'unknown' } as unknown as DeskUserDto).role).toBe('customer')
  })
})

describe('request mappers', () => {
  it('преобразует DTO заявки в доменную модель', () => {
    expect(mapRequest(requestDto)).toEqual({
      id: 'HELP-1',
      issueId: '10001',
      title: 'Не работает принтер',
      type: 'Инцидент',
      status: 'В работе',
      assignee: 'support',
      createdAt: new Date('2026-01-01T10:00:00.000Z'),
      updatedAt: new Date('2026-01-02T11:30:00.000Z'),
      fields: { summary: 'Не работает принтер' },
    })
  })

  it('подставляет дефолты для отсутствующих полей', () => {
    const broken = {
      issueKey: '',
      summary: null,
      assignee: null,
      createdDate: 'not-a-date',
      requestFieldValues: null,
    } as unknown as RequestDto

    expect(mapRequest(broken)).toMatchObject({
      id: '',
      issueId: '',
      title: '',
      type: '',
      status: '',
      assignee: null,
      createdAt: null,
      updatedAt: null,
      fields: {},
    })
  })

  it('маппит поля формы заявки', () => {
    expect(
      mapRequestForm({
        values: [
          {
            fieldId: 'summary',
            name: 'Тема',
            required: true,
            type: 'text',
            availableValues: [{ id: '1', value: 'Вариант' }],
          },
        ],
      }),
    ).toEqual({
      fields: [
        {
          id: 'summary',
          name: 'Тема',
          required: true,
          type: 'text',
          options: [{ id: '1', value: 'Вариант' }],
        },
      ],
    })
  })
})

describe('page mappers', () => {
  const pageDto: PageDto<RequestDto> = {
    values: [requestDto],
    size: 25,
    start: 0,
    limit: 25,
    isLastPage: true,
    _links: { next: 'https://desk.makar-star.space/next' },
  }

  it('маппит страницу и её ссылку на следующую страницу', () => {
    expect(mapPage(pageDto, mapRequest)).toMatchObject({
      items: [{ id: 'HELP-1' }],
      size: 25,
      start: 0,
      limit: 25,
      isLastPage: true,
      nextLink: 'https://desk.makar-star.space/next',
    })
  })

  it('читает комментарии и из values, и из comments', () => {
    const comment: CommentDto = {
      id: '1',
      body: 'Готово',
      public: true,
      created: '2026-01-01T10:00:00.000Z',
      author: { name: 'support' },
    }

    const expected = {
      id: '1',
      body: 'Готово',
      isPublic: true,
      createdAt: new Date('2026-01-01T10:00:00.000Z'),
      author: 'support',
    }

    expect(mapComments({ ...pageDto, values: [comment] } as CommentsDto).items).toEqual([expected])
    expect(
      mapComments({
        comments: [comment],
        size: 1,
        start: 0,
        limit: 25,
        isLastPage: true,
      } as unknown as CommentsDto).items,
    ).toEqual([expected])
  })

  it('маппит дату комментария как null, если она отсутствует', () => {
    expect(mapComment({ id: '2', body: 'Тест', public: false })).toEqual({
      id: '2',
      body: 'Тест',
      isPublic: false,
      createdAt: null,
      author: null,
    })
  })
})

describe('settings mapper', () => {
  it('преобразует createdAt вебхука в Date', () => {
    const dto: DeskSettingsDto = {
      version: 1,
      revision: 3,
      server: { host: '0.0.0.0', port: 8080, bodyLimit: 1048576 },
      database: { urlEnv: 'DATABASE_URL', poolMax: 10 },
      identity: {
        issuerUrlEnv: 'OIDC_ISSUER_URL',
        internalIssuerUrlEnv: 'OIDC_INTERNAL_ISSUER_URL',
        audience: 'service-desk',
        allowInsecureLocal: false,
        directoryClientId: 'directory',
        directoryClientSecretEnv: 'IDENTITY_DIRECTORY_CLIENT_SECRET',
        directoryTimeoutMs: 3000,
      },
      service: { name: 'Help Desk', projectKey: 'HELP', serviceDeskId: '3' },
      webhooks: { pollIntervalMs: 1000, timeoutMs: 3000, batchSize: 10, retryDelaysMs: [100] },
      ui: {
        enabled: true,
        publicClientId: 'client',
        realm: 'training',
        identityUrlEnv: 'IDENTITY_PUBLIC_URL',
      },
      security: { allowLegacyApiTokens: false },
      teams: {
        'team-1': {
          webhook: {
            id: 'webhook-1',
            url: 'https://example.com/hook',
            enabled: true,
            createdAt: '2026-01-01T10:00:00.000Z',
          },
        },
      },
    }

    const model = mapSettings(dto)

    expect(model.teams['team-1']?.webhook.createdAt).toEqual(new Date('2026-01-01T10:00:00.000Z'))
    expect(model.revision).toBe(3)
  })
})
