import type {
  DeskSettingsDto,
  DeskSettingsModel,
  TeamsSettingsDto,
  TeamsSettingsModel,
  WebhookConfigDto,
  WebhookConfigModel,
} from '@/api/types'
import { asBoolean, asDate, asJsonObject, asString } from './utils'

const mapWebhook = (value: WebhookConfigDto | undefined): WebhookConfigModel => {
  const dto = asJsonObject(value)
  return {
    id: asString(dto.id),
    url: asString(dto.url),
    enabled: asBoolean(dto.enabled),
    createdAt: asDate(dto.createdAt),
  }
}

const mapTeams = (value: TeamsSettingsDto): TeamsSettingsModel => {
  const result: TeamsSettingsModel = {}

  for (const [teamId, entry] of Object.entries(asJsonObject(value))) {
    const webhook = asJsonObject(entry).webhook as WebhookConfigDto | undefined
    result[teamId] = { webhook: mapWebhook(webhook) }
  }

  return result
}

export const mapSettings = (dto: DeskSettingsDto): DeskSettingsModel => ({
  ...dto,
  teams: mapTeams(dto.teams),
})
