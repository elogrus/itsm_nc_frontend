import type { UserRole, UserRoleDto } from './admin'

export interface LoginPayload {
  login: string
  password: string
}

export interface ConfirmLoginPayload {
  code: string
}

export interface AuthUserDto {
  id: number
  login: string
  display_name: string
  role: UserRoleDto
}

export interface LoginDto {
  access_token: string
  token_type: string
  expires_in: number
  user: AuthUserDto
}

export interface AuthUserModel {
  id: string
  login: string
  displayName: string
  role: UserRole
}

export interface SessionModel {
  accessToken: string
  tokenType: string
  expiresAt: Date
  user: AuthUserModel
}
