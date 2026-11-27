export type AssetCategory = 'equipment' | 'software' | 'other'

/** Активы тоже берутся из моков: отдельного эндпоинта в Swagger нет. */
export interface AssetDto {
  id: string
  name: string
  category: AssetCategory
  status: string
  issuedAt: string | null
}

export interface AssetModel {
  id: string
  name: string
  category: AssetCategory
  status: string
  issuedAt: Date | null
}

export interface GetAssetsParams {
  category?: AssetCategory | 'all'
  start?: number
  limit?: number
}

export interface AssetPage {
  items: AssetModel[]
  /** Количество после применения фильтра — используется для hasMore. */
  filteredTotal: number
  /** Количество всех активов — используется в счётчике кнопки. */
  total: number
  counts: Record<AssetCategory, number>
}
