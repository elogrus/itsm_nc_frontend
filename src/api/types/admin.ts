export type UserRoleDto = 'ADMIN' | 'OPERATOR' | 'USER'
export type UserRole = 'admin' | 'operator' | 'user'

export interface AdminUserDto {
  id: number
  login: string
  display_name: string
  email: string
  role: UserRoleDto
  is_active: boolean
  created_at: string
}

export interface AdminUserModel {
  id: string
  login: string
  displayName: string
  email: string
  role: UserRole
  isActive: boolean
  createdAt: Date
}

export interface AdminSummaryDto {
  total_users: number
  total_requests: number
  open_requests: number
  total_assets: number
}

export interface AdminSummaryModel {
  usersCount: number
  requestsCount: number
  openRequestsCount: number
  assetsCount: number
}
