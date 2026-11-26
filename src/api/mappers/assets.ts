import type {
  AssetDto,
  AssetKind,
  AssetModel,
  AssetStatus,
} from '@/api/types'
import {
  asId,
  asNullableDate,
  asNullableId,
  asNullableString,
  asString,
  mapEnum,
} from './utils'

const KIND_MAP: Record<string, AssetKind> = {
  LAPTOP: 'laptop',
  MONITOR: 'monitor',
  PHONE: 'phone',
  SERVER: 'server',
  OTHER: 'other',
}

const STATUS_MAP: Record<string, AssetStatus> = {
  IN_USE: 'inUse',
  AVAILABLE: 'available',
  MAINTENANCE: 'maintenance',
  RETIRED: 'retired',
}

export const mapAsset = (dto: AssetDto): AssetModel => ({
  id: asId(dto.id),
  inventoryNumber: asString(dto.inventory_no),
  name: asString(dto.name),
  kind: mapEnum(KIND_MAP, dto.kind, 'other'),
  status: mapEnum(STATUS_MAP, dto.status, 'available'),
  assigneeId: asNullableId(dto.assignee_id),
  location: asNullableString(dto.location),
  purchasedAt: asNullableDate(dto.purchased_at),
})
