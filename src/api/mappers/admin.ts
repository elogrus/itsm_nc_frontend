import type {
  AdminSummaryDto,
  AdminSummaryModel,
  AdminUserDto,
  AdminUserModel,
  UserRole,
} from '@/api/types'
import { asBoolean, asDate, asId, asNumber, asString, mapEnum } from './utils'

const ROLE_MAP: Record<string, UserRole> = {
  ADMIN: 'admin',
  OPERATOR: 'operator',
  USER: 'user',
}

export const mapAdminUser = (dto: AdminUserDto): AdminUserModel => ({
  id: asId(dto.id),
  login: asString(dto.login),
  displayName: asString(dto.display_name),
  email: asString(dto.email),
  role: mapEnum(ROLE_MAP, dto.role, 'user'),
  isActive: asBoolean(dto.is_active),
  createdAt: asDate(dto.created_at),
})

export const mapAdminSummary = (dto: AdminSummaryDto): AdminSummaryModel => ({
  usersCount: asNumber(dto.total_users),
  requestsCount: asNumber(dto.total_requests),
  openRequestsCount: asNumber(dto.open_requests),
  assetsCount: asNumber(dto.total_assets),
})
