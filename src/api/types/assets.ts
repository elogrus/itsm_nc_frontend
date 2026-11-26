export type AssetKindDto = 'LAPTOP' | 'MONITOR' | 'PHONE' | 'SERVER' | 'OTHER'
export type AssetKind = 'laptop' | 'monitor' | 'phone' | 'server' | 'other'

export type AssetStatusDto = 'IN_USE' | 'AVAILABLE' | 'MAINTENANCE' | 'RETIRED'
export type AssetStatus = 'inUse' | 'available' | 'maintenance' | 'retired'

export interface AssetDto {
  id: number
  inventory_no: string
  name: string
  kind: AssetKindDto
  status: AssetStatusDto
  assignee_id: number | null
  location: string | null
  purchased_at: string | null
}

export interface AssetModel {
  id: string
  inventoryNumber: string
  name: string
  kind: AssetKind
  status: AssetStatus
  assigneeId: string | null
  location: string | null
  purchasedAt: Date | null
}
