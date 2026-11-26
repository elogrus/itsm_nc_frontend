/** GET /api/auth/me собственного backend (C# CurrentUserResponse). */
export interface BackendUserDto {
  subject: string
  userName: string | null
  roles: string[]
  teamSlug: string | null
}

export interface BackendUserModel {
  subject: string
  userName: string | null
  roles: string[]
  teamSlug: string | null
}

/** GET /api/me Service Desk. */
export type DeskRoleDto = 'customer' | 'support' | 'support-lead' | 'admin'

export interface DeskUserDto {
  username: string
  role: DeskRoleDto
  roleName: string
  teamId: string
}

export interface DeskUserModel {
  username: string
  role: DeskRoleDto
  roleName: string
  teamId: string
}
