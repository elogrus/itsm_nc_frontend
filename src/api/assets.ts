import { http } from './client'
import { mapAsset } from './mappers'
import { asArray } from './mappers/utils'
import type { AssetDto, AssetModel } from './types'

export const getAssets = async (): Promise<AssetModel[]> => {
  const dto = await http.get<AssetDto[]>('/assets')
  return asArray<AssetDto>(dto).map(mapAsset)
}

export const getAssetById = async (id: string): Promise<AssetModel> => {
  const dto = await http.get<AssetDto>(`/assets/${encodeURIComponent(id)}`)
  return mapAsset(dto)
}
