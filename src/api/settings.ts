import { deskHttp } from './client'
import { mapSettings } from './mappers'
import type { DeskSettingsDto, DeskSettingsModel, DeskSettingsPatchDto } from './types'

const ifMatchHeaders = (ifMatch?: string): HeadersInit | undefined =>
  ifMatch ? { 'if-match': ifMatch } : undefined

export const getSettings = async (): Promise<DeskSettingsModel> => {
  const dto = await deskHttp.get<DeskSettingsDto>('/api/settings')
  return mapSettings(dto)
}

export const saveSettings = async (
  settings: DeskSettingsDto,
  ifMatch?: string,
): Promise<DeskSettingsModel> => {
  const dto = await deskHttp.put<DeskSettingsDto>('/api/settings', settings, {
    headers: ifMatchHeaders(ifMatch),
  })

  return mapSettings(dto)
}

export const patchSettings = async (
  patch: DeskSettingsPatchDto,
  ifMatch?: string,
): Promise<DeskSettingsModel> => {
  const dto = await deskHttp.patch<DeskSettingsDto>('/api/settings', patch, {
    headers: ifMatchHeaders(ifMatch),
  })

  return mapSettings(dto)
}
