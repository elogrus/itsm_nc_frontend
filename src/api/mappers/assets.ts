import type { AssetCategory, AssetDto, AssetModel } from '@/api/types'
import { asNullableDate, asString, mapEnum } from './utils'

const CATEGORIES: Record<string, AssetCategory> = {
  equipment: 'equipment',
  software: 'software',
  other: 'other',
}

export const mapAsset = (dto: AssetDto): AssetModel => ({
  id: asString(dto.id),
  name: asString(dto.name),
  category: mapEnum(CATEGORIES, dto.category, 'other'),
  status: asString(dto.status),
  issuedAt: asNullableDate(dto.issuedAt),
})

export const mapAssets = (dto: AssetDto[]): AssetModel[] =>
  Array.isArray(dto) ? dto.map(mapAsset) : []
