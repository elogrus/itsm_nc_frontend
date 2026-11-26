/** Полностью совпадает с inline-схемой GET/PUT/PATCH /api/settings из OpenAPI. */
export interface ServerSettingsDto {
  host: string
  port: number
  bodyLimit: number
}

export interface DatabaseSettingsDto {
  urlEnv: 'DATABASE_URL'
  poolMax: number
}

export interface IdentitySettingsDto {
  issuerUrlEnv: 'OIDC_ISSUER_URL'
  internalIssuerUrlEnv: 'OIDC_INTERNAL_ISSUER_URL'
  audience: string
  allowInsecureLocal: boolean
  directoryClientId: string
  directoryClientSecretEnv: 'IDENTITY_DIRECTORY_CLIENT_SECRET'
  directoryTimeoutMs: number
}

export interface ServiceSettingsDto {
  name: string
  projectKey: 'HELP'
  serviceDeskId: '3'
}

export interface WebhooksSettingsDto {
  pollIntervalMs: number
  timeoutMs: number
  batchSize: number
  retryDelaysMs: number[]
}

export interface UiSettingsDto {
  enabled: boolean
  publicClientId: string
  realm: string
  identityUrlEnv: 'IDENTITY_PUBLIC_URL'
}

export interface SecuritySettingsDto {
  allowLegacyApiTokens: boolean
}

export interface WebhookConfigDto {
  id: string
  url: string
  enabled: boolean
  createdAt: string
}

export type TeamsSettingsDto = Record<string, { webhook: WebhookConfigDto }>

export interface DeskSettingsDto {
  version: 1
  revision: number
  server: ServerSettingsDto
  database: DatabaseSettingsDto
  identity: IdentitySettingsDto
  service: ServiceSettingsDto
  webhooks: WebhooksSettingsDto
  ui: UiSettingsDto
  security: SecuritySettingsDto
  teams: TeamsSettingsDto
}

export interface WebhookConfigModel {
  id: string
  url: string
  enabled: boolean
  createdAt: Date
}

export type TeamsSettingsModel = Record<string, { webhook: WebhookConfigModel }>

export interface DeskSettingsModel extends Omit<DeskSettingsDto, 'teams'> {
  teams: TeamsSettingsModel
}

/** PATCH: только изменённые поля, минимум одно. */
export interface DeskSettingsPatchDto {
  server?: Partial<ServerSettingsDto>
  database?: Partial<DatabaseSettingsDto>
  identity?: Partial<IdentitySettingsDto>
  service?: Partial<ServiceSettingsDto>
  webhooks?: Partial<WebhooksSettingsDto>
  ui?: Partial<UiSettingsDto>
  security?: Partial<SecuritySettingsDto>
  teams?: Record<string, { webhook?: Partial<WebhookConfigDto> }>
}
